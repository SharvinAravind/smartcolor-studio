// OpenRouter API integration for SmartColor Studio
import {
  buildExclusionHint,
  getMemory,
  recordGeneration,
} from "./diversityMemory";
import {
  blockUrl,
  buildPromptFingerprint,
  isFingerprintUsed,
  isUrlBlocked,
  isUrlUsedInBook,
  recordFingerprint,
  recordUrlForBook,
  resetWithinBookDedup,
} from "./imageDeduplicationPool";

const OPENROUTER_API_KEY =
  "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";
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
const MODEL = "google/gemini-2.0-flash-001";

export interface PageMetadata {
  title: string;
  story: string;
  instruction: string;
  colors: Array<{ name: string; hex: string }>;
  referenceLabel: string;
}

export interface PageImageRequest {
  subject: string;
  title: string;
  story: string;
  pageIndex: number;
  theme: string;
  // Structured diversity fields (optional — auto-generated if omitted)
  pose?: string;
  composition?: string;
  environment?: string;
  interaction?: string;
  // Pre-built illustration prompts (from scene spec pipeline)
  illustrationPrompt?: string;
  referencePrompt?: string;
}

export interface PageImageResult {
  mainUrl: string;
  referenceUrl: string;
}

// ─── Scene Spec (the single source of truth for each page) ────────────────────

export interface PageSceneSpec {
  pageIndex: number;
  subject: string;
  theme: string;
  ageLabel: string;
  pose: string;
  composition: string;
  environment: string;
  interaction: string;
  supportingElements: string[];
  illustrationPrompt: string;
  referencePrompt: string;
}

// ─── Diversity Pools ───────────────────────────────────────────────────────────

export const POSE_TYPES = [
  "jumping with excitement, mid-air",
  "running forward dynamically",
  "sitting and interacting with surroundings",
  "flying or soaring through the air",
  "bending down to examine something",
  "reaching out to interact with an object",
  "looking sideways with curiosity",
  "seen from a top-down bird's-eye view",
  "peeking around a corner",
  "balancing on one leg",
  "spinning in a circle",
  "hiding behind an object",
];

export const COMPOSITION_TYPES = [
  "centered close-up portrait filling the frame",
  "wide establishing scene showing full environment",
  "diagonal composition with strong leading lines",
  "side perspective profile view",
  "dynamic action scene with motion lines",
  "multi-character layout with subject and companions",
  "foreground subject with richly detailed background depth",
  "worm's-eye view looking up at the subject",
  "overhead bird's-eye view looking down",
  "split panel showing before and after",
];

export const ENVIRONMENT_TYPES = [
  "lush forest with tall trees and undergrowth",
  "sunny beach with waves and sand dunes",
  "underwater world with coral and sea creatures",
  "open sky with clouds, sun, and birds",
  "dramatic mountain landscape with peaks",
  "colourful playground with equipment",
  "magical fantasy world with glowing elements",
  "cosy garden with flowers and a stone path",
  "snowy winter landscape with icicles",
  "desert with cacti, sand dunes, and a sunset",
  "rainy city street with puddles and umbrellas",
  "inside a cosy treehouse with a rope ladder",
];

export const INTERACTION_TYPES = [
  "find the hidden objects scattered in the scene",
  "count all the small items hidden in the illustration",
  "trace the dotted path through the scene",
  "follow the maze to reach the destination",
  "colour each section according to the pattern",
  "spot the differences between elements",
  "connect the dots to reveal the hidden picture",
  "find and circle all the stars in the scene",
];

const SUPPORTING_ELEMENTS: Record<string, string[][]> = {
  animals: [
    [
      "butterflies",
      "flowers",
      "tall grass",
      "a river",
      "birds in the sky",
      "mushrooms",
    ],
    [
      "bananas",
      "jungle vines",
      "parrots",
      "tropical flowers",
      "waterfall",
      "fireflies",
    ],
    [
      "pine trees",
      "snow flakes",
      "a frozen pond",
      "owls",
      "deer tracks",
      "moon",
    ],
    [
      "sand dunes",
      "palm trees",
      "crabs",
      "sea shells",
      "beach umbrellas",
      "seagulls",
    ],
    ["clouds", "rainbows", "bee hives", "apple trees", "hedgehogs", "ladybugs"],
    [
      "coral reef",
      "sea stars",
      "bubbles",
      "kelp forest",
      "clown fish",
      "treasure chest",
    ],
    [
      "tall sunflowers",
      "honey bees",
      "garden fence",
      "watering can",
      "butterflies",
      "berry bushes",
    ],
    [
      "mountain peaks",
      "eagles",
      "rocky cliffs",
      "pine cones",
      "a stream",
      "wild berries",
    ],
  ],
  vehicles: [
    [
      "traffic cones",
      "road signs",
      "cheering crowd",
      "finish line banner",
      "tyre tracks",
      "pit crew",
    ],
    [
      "launch pad",
      "stars",
      "planets",
      "astronaut helmets",
      "rocket booster flames",
      "satellites",
    ],
    [
      "bus stops",
      "passengers",
      "tall buildings",
      "traffic lights",
      "pigeons",
      "street lamps",
    ],
    [
      "railway tracks",
      "station platform",
      "signal flags",
      "steam clouds",
      "passengers waving",
      "hills",
    ],
    [
      "ocean waves",
      "seagulls",
      "lighthouse",
      "anchors",
      "life rings",
      "dock ropes",
    ],
    [
      "fire hydrant",
      "rescue hose",
      "smoke clouds",
      "rescue ladder",
      "firefighters",
      "dalmatian dog",
    ],
    [
      "airport runway",
      "clouds",
      "control tower",
      "luggage trolleys",
      "wind socks",
      "birds",
    ],
    [
      "underwater creatures",
      "bubbles",
      "coral",
      "periscope",
      "torpedo tubes",
      "treasure",
    ],
  ],
  nature: [
    [
      "butterflies",
      "bumble bees",
      "dew drops",
      "ladybugs",
      "a garden fence",
      "sunlight rays",
    ],
    [
      "clouds",
      "sunbeams",
      "raindrops",
      "birds in flight",
      "a kite",
      "wind-blown leaves",
    ],
    [
      "fallen acorns",
      "squirrels",
      "red leaves",
      "a wheelbarrow",
      "mushrooms",
      "spiderwebs",
    ],
    [
      "snowflakes",
      "icicles",
      "a robin",
      "holly berries",
      "frozen puddles",
      "bare branches",
    ],
    [
      "nesting birds",
      "apple blossoms",
      "a caterpillar",
      "beehive",
      "roots",
      "woodland creatures",
    ],
    [
      "a pot of gold",
      "raindrops",
      "puffy clouds",
      "prism light beams",
      "butterflies",
      "flowers",
    ],
    [
      "hay bales",
      "a scarecrow",
      "pumpkins",
      "crows",
      "sunflowers",
      "farm tools",
    ],
    [
      "tide pools",
      "sea glass",
      "crabs",
      "seaweed",
      "footprints",
      "distant sailboat",
    ],
  ],
  fantasy: [
    [
      "glowing runes",
      "crystal towers",
      "flying dragons",
      "magic scrolls",
      "enchanted lanterns",
      "spell books",
    ],
    [
      "mushroom houses",
      "fireflies",
      "tiny fairy doors",
      "mossy stones",
      "glowing flowers",
      "fairy rings",
    ],
    [
      "bubbling potion cauldron",
      "spell ingredients",
      "dusty books",
      "crystal ball",
      "hourglasses",
      "a phoenix",
    ],
    [
      "golden coins",
      "jewels",
      "treasure map",
      "a compass",
      "torches",
      "stone archways",
    ],
    [
      "rainbow bridges",
      "floating islands",
      "cloud castles",
      "pegasi",
      "shooting stars",
      "auroras",
    ],
    [
      "fairy dust trails",
      "enchanted flowers",
      "tiny bridges",
      "glowing wells",
      "magic mirrors",
      "lanterns",
    ],
    [
      "dragon eggs",
      "lava rocks",
      "fiery gems",
      "cave crystals",
      "ancient carvings",
      "treasure",
    ],
    [
      "cloud stairs",
      "rainbow colours",
      "star dust",
      "magical creatures",
      "castle spires",
      "moonbeams",
    ],
  ],
  plants: [
    [
      "bees collecting pollen",
      "sun rays",
      "blue sky",
      "butterflies",
      "garden tools",
      "watering can",
    ],
    [
      "dew drops",
      "spider webs",
      "garden path",
      "garden gate",
      "a bee",
      "raindrops",
    ],
    [
      "woodland animals",
      "mushrooms",
      "acorns",
      "a fallen log",
      "ivy",
      "a robin",
    ],
    [
      "a roadrunner",
      "desert rocks",
      "lizard",
      "sand ripples",
      "dry brush",
      "a scorpion",
    ],
    [
      "tropical birds",
      "large ferns",
      "falling raindrops",
      "a stream",
      "exotic flowers",
      "a tree frog",
    ],
    [
      "tulip fields",
      "picnic blanket",
      "wicker basket",
      "butterflies",
      "bees",
      "a windmill",
    ],
    [
      "woodland creatures",
      "fairy lights",
      "a fox",
      "toadstools",
      "a badger",
      "stars",
    ],
    [
      "giant pandas",
      "birds",
      "wind chimes",
      "a stone lantern",
      "koi fish pond",
      "cherry blossoms",
    ],
  ],
  space: [
    [
      "moons",
      "rings of ice",
      "tiny spacecraft",
      "distant stars",
      "nebula clouds",
      "asteroids",
    ],
    [
      "Earth below",
      "stars",
      "a tether cable",
      "solar panels",
      "space gloves",
      "distant planets",
    ],
    [
      "lunar dust footprints",
      "American flag",
      "Earth rise",
      "craters",
      "space module",
      "moon rocks",
    ],
    [
      "swirling gas",
      "orbiting stars",
      "a spacecraft being pulled",
      "time-bending light",
      "galaxies",
      "stardust",
    ],
    [
      "an icy tail",
      "the Sun",
      "Earth",
      "telescope on Earth",
      "star field",
      "frozen gases",
    ],
    [
      "spiral arms",
      "star clusters",
      "dust lanes",
      "nebulae",
      "tiny solar systems",
      "cosmic light",
    ],
    [
      "docking modules",
      "astronauts floating",
      "Earth below",
      "solar panels",
      "supply shuttle",
      "stars",
    ],
    [
      "Martian rocks",
      "red soil",
      "distant mountains",
      "a drill",
      "solar panels",
      "craters",
    ],
  ],
  ocean: [
    ["waves", "sea birds", "a beach ball", "coral", "small fish", "sea foam"],
    [
      "ink cloud",
      "coral reef",
      "small fish",
      "sea urchins",
      "bubbles",
      "a sunken ship",
    ],
    [
      "clownfish",
      "parrot fish",
      "sea turtles",
      "starfish",
      "sea fans",
      "tube worms",
    ],
    [
      "anemones",
      "small shrimp",
      "tiny fish",
      "coral branches",
      "bubbles",
      "a sea cucumber",
    ],
    [
      "seaweed forest",
      "small jellyfish",
      "a ray",
      "fish shoal",
      "coral",
      "barnacles",
    ],
    [
      "distant ship",
      "underwater canyon",
      "squid",
      "sperm whale",
      "plankton glow",
      "deep sea fish",
    ],
    [
      "pebbles",
      "a hermit crab",
      "seaweed",
      "tiny fish",
      "a pearl",
      "sun rays through water",
    ],
    [
      "bubble columns",
      "sea horses",
      "floating jellyfish",
      "a treasure chest",
      "sea grass",
      "distant whale",
    ],
  ],
  dinosaurs: [
    [
      "palm trees",
      "volcanoes erupting",
      "pterodactyls",
      "a river",
      "jungle plants",
      "giant ferns",
    ],
    [
      "a volcano",
      "other dinosaurs",
      "tropical trees",
      "a watering hole",
      "flying insects",
      "lava rocks",
    ],
    [
      "giant ferns",
      "small dinosaurs",
      "a lake",
      "dragonflies",
      "palm trees",
      "distant mountains",
    ],
    [
      "a pack of raptors",
      "jungle undergrowth",
      "fern fronds",
      "a stream",
      "insects",
      "moonlight",
    ],
    [
      "ocean below",
      "fish",
      "stormy sky",
      "other pterosaurs",
      "cliff face",
      "crashing waves",
    ],
    [
      "a predator",
      "baby stegosaurs",
      "tall ferns",
      "prehistoric flowers",
      "rocky boulders",
      "a stream",
    ],
    [
      "T-Rex shadow",
      "rocky terrain",
      "dust clouds",
      "prehistoric birds",
      "giant trees",
      "boulders",
    ],
    [
      "prehistoric swamp",
      "large insects",
      "a herd",
      "tree ferns",
      "misty mountains",
      "a river",
    ],
  ],
  bugs: [
    [
      "flower petals",
      "pollen grains",
      "a hive",
      "other bees",
      "sunflowers",
      "leaves",
    ],
    [
      "aphids",
      "a leaf",
      "morning dew",
      "garden plants",
      "a butterfly",
      "a twig",
    ],
    [
      "lily pads",
      "dragonfly nymphs",
      "reeds",
      "fish below",
      "reflections",
      "dragonflies",
    ],
    [
      "tall grass blades",
      "a cricket",
      "daisies",
      "a log",
      "sunflowers",
      "seed pods",
    ],
    [
      "leaf veins",
      "tiny eggs",
      "a bird above",
      "dewdrops",
      "a twig",
      "caterpillar siblings",
    ],
    [
      "a chrysalis",
      "flowers",
      "other butterflies",
      "a garden",
      "sunlight",
      "leaves",
    ],
    [
      "a cricket",
      "tropical leaves",
      "a spider web",
      "camouflage plants",
      "dew",
      "bark texture",
    ],
    [
      "a night sky",
      "tall grasses",
      "a pond",
      "other fireflies",
      "moths",
      "moon",
    ],
  ],
  fairytales: [
    [
      "pumpkin carriage wheels",
      "glass slippers",
      "a ballroom entrance",
      "stars",
      "flower garlands",
      "palace spires",
    ],
    [
      "forest path",
      "wildflowers",
      "a bird",
      "trees",
      "a cottage in distance",
      "mushrooms",
    ],
    [
      "rose vines",
      "castle turrets",
      "a spinning wheel",
      "woodland animals",
      "moonbeams",
      "stained glass",
    ],
    [
      "giant beanstalk leaves",
      "clouds",
      "a goose",
      "golden eggs",
      "a harp",
      "castle doors",
    ],
    [
      "sweets and lollipops",
      "a gingerbread fence",
      "a forest path",
      "candy flowers",
      "breadcrumbs",
      "owls",
    ],
    [
      "a magic mirror",
      "an apple",
      "woodland animals",
      "dwarfs' cottage",
      "a well",
      "flowers",
    ],
    [
      "a window",
      "long golden hair",
      "tower stones",
      "birds perching",
      "a prince below",
      "ivy",
    ],
    [
      "a golden crown",
      "lily pads",
      "a pond",
      "cattails",
      "a frog family",
      "dragonflies",
    ],
  ],
};

// ─── Non-repeating selector ────────────────────────────────────────────────────

function selectNonRepeating(pool: string[], recentlyUsed: string[]): string {
  const preferred = pool.filter((item) => !recentlyUsed.includes(item));
  const candidates = preferred.length > 0 ? preferred : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export interface StructuredVariant {
  pose: string;
  composition: string;
  environment: string;
  interaction: string;
}

export function buildStructuredVariant(
  pageIndex: number,
  bookVariants?: StructuredVariant[],
): StructuredVariant {
  const mem = getMemory();
  const bookPoses = bookVariants?.map((v) => v.pose) ?? [];
  const bookCompositions = bookVariants?.map((v) => v.composition) ?? [];
  const bookEnvironments = bookVariants?.map((v) => v.environment) ?? [];

  const usedPoses = [...new Set([...mem.poses, ...bookPoses])];
  const usedCompositions = [
    ...new Set([...mem.compositions, ...bookCompositions]),
  ];
  const usedEnvironments = [
    ...new Set([...mem.environments, ...bookEnvironments]),
  ];

  return {
    pose: selectNonRepeating(POSE_TYPES, usedPoses),
    composition: selectNonRepeating(COMPOSITION_TYPES, usedCompositions),
    environment: selectNonRepeating(ENVIRONMENT_TYPES, usedEnvironments),
    interaction: INTERACTION_TYPES[pageIndex % INTERACTION_TYPES.length],
  };
}

export function buildBookVariants(pageCount: number): StructuredVariant[] {
  const variants: StructuredVariant[] = [];
  for (let i = 0; i < pageCount; i++) {
    variants.push(buildStructuredVariant(i, variants));
  }
  return variants;
}

// ─── Build complete scene spec for one page ────────────────────────────────────

export function buildPageSceneSpec(
  pageIndex: number,
  subject: string,
  theme: string,
  ageLabel: string,
  variant: StructuredVariant,
  entropyToken?: string,
): PageSceneSpec {
  const themeElements =
    SUPPORTING_ELEMENTS[theme] ?? SUPPORTING_ELEMENTS.animals;
  // Use a hash of pageIndex + subject to deterministically vary element sets
  const elementSetIdx = (pageIndex + subject.length) % themeElements.length;
  const elementSet = themeElements[elementSetIdx];
  const mem = getMemory();
  const exclusionHint = buildExclusionHint(mem);
  // Entropy token ensures DALL-E does not return a cached response
  const token =
    entropyToken ??
    `${Date.now().toString(36)}-p${pageIndex}-${Math.random().toString(36).slice(2, 6)}`;

  const illustrationPrompt = `High detail kids coloring book page. Unique composition. Dynamic pose. Detailed environment. Multiple objects. Interactive elements. No shading. Vector line art. [ID:${token}]

THIS PAGE IS EXCLUSIVELY ABOUT: "${subject}" — draw ONLY this specific subject, nothing else as the main focus.
THEME: ${theme}
AGE GROUP: ${ageLabel}
POSE TYPE: ${variant.pose}
COMPOSITION TYPE: ${variant.composition}
ENVIRONMENT: ${variant.environment}
INTERACTION: ${variant.interaction}
SUPPORTING ELEMENTS (include all): ${elementSet.join(", ")}

${exclusionHint ? `ANTI-REPETITION — ${exclusionHint}.` : ""}
CRITICAL: This illustration MUST be visually distinct from every other page. The subject "${subject}" must be the unmistakeable central focus.

VISUAL RULES (CRITICAL):
- Black and white line art ONLY — thick outer lines, medium inner detail lines
- NO shading, NO grayscale, NO color fill — pure clean outlines only
- Subject MUST fill the frame using a ${variant.composition}
- Subject MUST be in a ${variant.pose} pose — NOT static, NOT centered standing
- Scene MUST be set in a ${variant.environment} with foreground + midground + background
- Include ALL supporting elements: ${elementSet.join(", ")}
- Show emotion on the subject's face (happy, excited, or curious)
- Add texture details: fur/scales/feathers, leaves, patterns, fabric
- Include the instruction text "${variant.interaction.toUpperCase()}" in a small banner or speech bubble within the scene
- 60% large coloring areas, 40% detailed small sections
- NO single centered character only. NO empty background. NO minimal objects.
- Style: clean children's coloring book vector illustration, professional quality`;

  const referencePrompt = `Vibrant full-color flat illustration for children's coloring book reference guide. [ID:${token}-ref]
THIS IS EXCLUSIVELY: "${subject}" — the subject must be unmistakeable and central.
THEME: ${theme}
POSE: ${variant.pose}
ENVIRONMENT: ${variant.environment}
SUPPORTING ELEMENTS: ${elementSet.join(", ")}
Style: Flat bright colors, no gradients, cheerful children's picture book art, highly detailed, cute friendly cartoon style.
Subject "${subject}" must be instantly recognizable and the clear focal point. White background. No shading. Colorful and vibrant.
Same scene composition as the B&W main image.`;

  return {
    pageIndex,
    subject,
    theme,
    ageLabel,
    pose: variant.pose,
    composition: variant.composition,
    environment: variant.environment,
    interaction: variant.interaction,
    supportingElements: elementSet,
    illustrationPrompt,
    referencePrompt,
  };
}

// ─── Age-tier line complexity directive ─────────────────────────────────────────

function getAgeLineComplexity(ageLabel: string): string {
  // Determine numeric age range from ageLabel (e.g. "Ages 3-4", "7-9 years", etc.)
  const nums = ageLabel.match(/(\d+)/g);
  const minAge = nums ? Number.parseInt(nums[0], 10) : 5;
  if (minAge <= 6) {
    return "ultra-simple bold line-art, thick uniform strokes 4-6px, minimal detail, only 2-3 large objects, very large open coloring areas, no fine detail, no cross-hatching, child-friendly shapes";
  }
  if (minAge <= 9) {
    return "medium complexity line-art, clear outlines 2-4px, moderate interior detail, 5-8 distinct elements, some texture lines in clothing or fur";
  }
  if (minAge <= 12) {
    return "detailed intricate line-art, fine lines 1-2px, complex patterns, 8-12 elements in scene, texture details, cross-hatching guide areas";
  }
  return "advanced detailed line-art, professional line weight variation 0.5-3px, intricate cross-hatching and stippling areas, complex multi-plane composition, 12+ scene elements, architectural or natural detail";
}

// ─── Expand story to a rich DALL-E scene description ─────────────────────────

function expandStoryToScene(
  story: string,
  subject: string,
  theme: string,
  ageLabel: string,
  variant: StructuredVariant,
  supportingElements: string[],
): string {
  const lineComplexity = getAgeLineComplexity(ageLabel);
  const mem = getMemory();
  const exclusionHint = buildExclusionHint(mem);
  // Extract key scene nouns/actions from story for richer prompting
  const storySnippet = story.slice(0, 200);
  return `Story: "${storySnippet}"
Subject: ${subject} (THEME: ${theme})
Line complexity: ${lineComplexity}.
Illustrate exactly what happens in this story. The main character is ${subject}.
Composition: ${variant.composition}.
Pose/action: ${variant.pose}.
Environment/setting: ${variant.environment}.
Lighting: warm diffused natural light with clear shadow-less outlines.
Emotional tone: joyful, curious, and adventurous — show it on the character's face.
Supporting visual elements drawn from the story: ${supportingElements.join(", ")}.
Foreground: the main character ${subject} in the story action. Midground: 3-4 supporting elements. Background: ${variant.environment} with depth and context.${
    exclusionHint
      ? `
${exclusionHint}.`
      : ""
  }`;
}

// ─── STORY-FIRST PIPELINE ─────────────────────────────────────────────────────

const MAX_RETRY_ATTEMPTS = 3;

/**
 * Fetch a single DALL-E image, returning the URL or empty string on failure.
 */
async function fetchDalleImage(prompt: string): Promise<string> {
  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "SmartColor Studio",
      },
      body: JSON.stringify({
        model: "openai/dall-e-3",
        prompt,
        n: 1,
        size: "1024x1024",
      }),
    });
    if (!res.ok) {
      console.warn("DALL-E request failed:", res.status);
      return "";
    }
    const data = await res.json();
    return (data?.data?.[0]?.url as string) ?? "";
  } catch (err) {
    console.warn("DALL-E fetch error:", err);
    return "";
  }
}

/**
 * Generate a unique main image for one spec, retrying with increasing entropy
 * if the returned URL has already been seen in this book or is globally blocked.
 */
async function generateUniqueMainImage(
  spec: PageSceneSpec,
  allSpecs: PageSceneSpec[],
): Promise<string> {
  for (let attempt = 0; attempt < MAX_RETRY_ATTEMPTS; attempt++) {
    // Build a fresh entropy token on every attempt to force DALL-E uniqueness
    const entropy = `${Date.now().toString(36)}-a${attempt}-p${spec.pageIndex}-${Math.random().toString(36).slice(2, 8)}`;

    // Check if this prompt fingerprint has been used before
    const fingerprint = buildPromptFingerprint(
      spec.subject,
      spec.pose,
      spec.environment,
      spec.composition,
    );

    // On retry attempts, build a completely fresh spec variant to maximise difference
    let promptToUse = spec.illustrationPrompt;
    if (attempt > 0) {
      // Pick a different pose/composition/environment for retry to force divergence
      const posePool = POSE_TYPES.filter((p) => p !== spec.pose);
      const compPool = COMPOSITION_TYPES.filter((c) => c !== spec.composition);
      const envPool = ENVIRONMENT_TYPES.filter((e) => e !== spec.environment);
      const usedPoses = allSpecs.map((s) => s.pose);
      const usedComps = allSpecs.map((s) => s.composition);
      const usedEnvs = allSpecs.map((s) => s.environment);

      const newPose =
        posePool.filter((p) => !usedPoses.includes(p))[0] ??
        posePool[attempt % posePool.length];
      const newComp =
        compPool.filter((c) => !usedComps.includes(c))[0] ??
        compPool[attempt % compPool.length];
      const newEnv =
        envPool.filter((e) => !usedEnvs.includes(e))[0] ??
        envPool[attempt % envPool.length];

      const retryVariant = {
        pose: newPose,
        composition: newComp,
        environment: newEnv,
        interaction: spec.interaction,
      };
      const retrySpec = buildPageSceneSpec(
        spec.pageIndex,
        spec.subject,
        spec.theme,
        spec.ageLabel,
        retryVariant,
        entropy,
      );
      promptToUse = retrySpec.illustrationPrompt;
      console.info(
        `Page ${spec.pageIndex}: retry attempt ${attempt + 1} with new variant — pose: ${newPose}`,
      );
    } else if (isFingerprintUsed(fingerprint)) {
      // First attempt but fingerprint is known — inject stronger differentiation
      promptToUse = spec.illustrationPrompt.replace(
        `[ID:${entropy.split("-a")[0]}`,
        `[ID:${entropy}`,
      );
      promptToUse = `[UNIQUE GENERATION ${entropy}] ${promptToUse}`;
    }

    const url = await fetchDalleImage(promptToUse);

    if (!url) continue; // API error, retry

    if (isUrlUsedInBook(url) || isUrlBlocked(url)) {
      console.warn(
        `Page ${spec.pageIndex}: duplicate URL detected on attempt ${attempt + 1}, retrying...`,
      );
      continue; // Duplicate, retry
    }

    // URL is unique — record it
    recordUrlForBook(url);
    recordFingerprint(fingerprint);
    recordGeneration(spec.pose, spec.composition, spec.environment);
    return url;
  }

  // All retries exhausted — return empty (will show fallback)
  console.warn(
    `Page ${spec.pageIndex}: could not generate unique image after ${MAX_RETRY_ATTEMPTS} attempts`,
  );
  return "";
}

/**
 * Generate a unique reference (color) image for one spec.
 * Reference images are generated independently of main images.
 */
async function generateUniqueReferenceImage(
  spec: PageSceneSpec,
): Promise<string> {
  for (let attempt = 0; attempt < MAX_RETRY_ATTEMPTS; attempt++) {
    const entropy = `${Date.now().toString(36)}-ref-a${attempt}-${Math.random().toString(36).slice(2, 8)}`;
    const promptToUse =
      attempt === 0
        ? spec.referencePrompt
        : `[UNIQUE REFERENCE ${entropy}] ${spec.referencePrompt}`;

    const url = await fetchDalleImage(promptToUse);
    if (!url) continue;

    if (isUrlUsedInBook(url) || isUrlBlocked(url)) {
      console.warn(
        `Page ${spec.pageIndex} ref: duplicate URL on attempt ${attempt + 1}, retrying...`,
      );
      continue;
    }

    recordUrlForBook(url);
    return url;
  }
  return "";
}

/**
 * Step 1: Generate DALL-E illustrations for all pages SEQUENTIALLY.
 * Sequential generation is critical — DALL-E 3 returns cached/similar results
 * under parallel load when prompts are semantically similar. Sequential calls
 * force the model to generate genuinely different content for each page.
 *
 * Each page is also protected by:
 * 1. A unique entropy token baked into the prompt
 * 2. URL deduplication — if a URL is seen again, it retries with a new variant
 * 3. Prompt fingerprint tracking — avoids reusing the same semantic prompt
 */
export async function generateImagesFromSpecs(
  specs: PageSceneSpec[],
  onPageGenerated?: (
    pageIndex: number,
    result: { mainUrl: string; referenceUrl: string },
  ) => void,
): Promise<Array<{ mainUrl: string; referenceUrl: string }>> {
  // Reset within-book dedup at the start of each new generation run
  resetWithinBookDedup();

  const results: Array<{ mainUrl: string; referenceUrl: string }> = [];

  // Process pages SEQUENTIALLY to prevent DALL-E from returning cached/similar results
  for (let i = 0; i < specs.length; i++) {
    const spec = specs[i];
    try {
      // Generate main (B&W coloring) image first
      const mainUrl = await generateUniqueMainImage(spec, specs);

      // Generate reference (color thumbnail) image independently
      const referenceUrl = await generateUniqueReferenceImage(spec);

      const result = { mainUrl, referenceUrl };
      results.push(result);

      // Notify caller so UI can update progressively as each image arrives
      if (onPageGenerated) {
        onPageGenerated(i, result);
      }
    } catch (err) {
      console.warn(`Image generation error for page ${i}:`, err);
      results.push({ mainUrl: "", referenceUrl: "" });
    }
  }

  return results;
}

/**
 * Step 2: Generate text content derived from the actual scene specs.
 * Title, story, instruction, and colors all describe the SPECIFIC scene
 * defined by the illustration prompt — guaranteeing text-image alignment.
 */
export async function generateTextFromSpecs(
  specs: PageSceneSpec[],
): Promise<PageMetadata[]> {
  if (specs.length === 0) return [];

  // Build a compact scene description for each page to pass to Gemini
  const sceneDescriptions = specs.map((spec, i) => ({
    index: i + 1,
    subject: spec.subject,
    pose: spec.pose,
    environment: spec.environment,
    composition: spec.composition,
    interaction: spec.interaction,
    elements: spec.supportingElements.join(", "),
    theme: spec.theme,
    ageLabel: spec.ageLabel,
  }));

  const prompt = `You are a professional children's book writer. For each scene below, write creative content that EXCLUSIVELY describes that specific scene. The title, story, and instruction MUST match the scene exactly — if the scene shows a lion jumping in a forest, the story must be about THAT lion jumping in THAT forest. Never write generic content.

For each scene, output a JSON object with:
- "title": Creative title (max 7 words) that names the subject and its action/location in this scene
- "story": 2-3 sentences vividly describing THIS scene: what the ${"subject"} is doing, in THIS environment, with THESE elements. First-person or third-person, imaginative and age-appropriate.
- "instruction": Short fun coloring instruction referencing the ${"interaction"} activity for this scene
- "colors": Array of exactly 5 objects {"name": "...", "hex": "..."} — colors that would appear in THIS specific scene
- "referenceLabel": 2-4 words describing this specific scene (e.g. "Lion in Forest")

SCENES:
${JSON.stringify(sceneDescriptions, null, 2)}

RETURN ONLY a valid JSON array of ${specs.length} objects in the same order. No markdown. No explanation.
Example: [{"title":"Leo Jumps in the Sunny Forest","story":"Leo the lion leaps between the tall trees...","instruction":"Find 5 hidden butterflies and colour them bright yellow!","colors":[{"name":"Forest Green","hex":"#228B22"},...],"referenceLabel":"Lion in Forest"}]`;

  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "SmartColor Studio",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.9,
        max_tokens: 8000,
      }),
    });

    if (!res.ok) {
      console.warn("OpenRouter text error:", await res.text());
      return [];
    }

    const data = await res.json();
    const raw: string = data?.choices?.[0]?.message?.content ?? "";

    let parsed: PageMetadata[] = [];
    try {
      const attempt = JSON.parse(raw);
      if (Array.isArray(attempt)) {
        parsed = attempt;
      } else {
        const firstArray = Object.values(attempt).find((v) =>
          Array.isArray(v),
        ) as PageMetadata[] | undefined;
        if (firstArray) parsed = firstArray;
      }
    } catch {
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          parsed = JSON.parse(match[0]);
        } catch {
          /* ignore */
        }
      }
    }
    return parsed;
  } catch (err) {
    console.warn("OpenRouter text fetch failed:", err);
    return [];
  }
}

// ─── Story-first single-page content generation ────────────────────────────────

interface StoryPageContent {
  title: string;
  story: string;
  instruction: string;
  colors: Array<{ name: string; hex: string }>;
  referenceLabel: string;
}

async function generateUniqueStoryForPage(
  pageIndex: number,
  subject: string,
  theme: string,
  ageLabel: string,
  usedSubjectScenes: string[],
): Promise<StoryPageContent | null> {
  const exclusionList =
    usedSubjectScenes.length > 0
      ? `\nPREVIOUSLY USED (DO NOT REPEAT any of these characters, settings, or main actions):\n${usedSubjectScenes.map((s, i) => `${i + 1}. ${s}`).join("\n")}`
      : "";

  const prompt = `You are a creative children's book writer. Write content for coloring book page ${pageIndex + 1}.
Theme: "${theme}" | Subject: "${subject}" | Age group: ${ageLabel}
${exclusionList}

RULES:
- The story must describe a UNIQUE scene with unique characters, settings, and action not found in the previously used list above.
- Story must be vivid and visual so it can be directly illustrated.
- Title must name the subject and its unique action/location on this page.
- Instruction references a fun interactive activity.
- Colors should reflect what actually appears in this specific scene.

Return ONLY valid JSON (no markdown, no explanation):
{"title":"...","story":"2-3 sentences vividly describing this specific scene","instruction":"fun coloring/activity instruction","colors":[{"name":"...","hex":"..."},×5],"referenceLabel":"2-4 word scene label","sceneKey":"short unique scene identifier for deduplication (subject + action + location)"}`;

  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "SmartColor Studio",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.95,
        max_tokens: 600,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const raw: string = data?.choices?.[0]?.message?.content ?? "";
    try {
      const cleaned = raw
        .replace(/^```json\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();
      return JSON.parse(cleaned) as StoryPageContent;
    } catch {
      const match = raw.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          return JSON.parse(match[0]) as StoryPageContent;
        } catch {
          /* ignore */
        }
      }
    }
  } catch (err) {
    console.warn(`Story generation error for page ${pageIndex}:`, err);
  }
  return null;
}

export interface StoryFirstPageResult {
  pageIndex: number;
  title: string;
  story: string;
  instruction: string;
  colors: Array<{ name: string; hex: string }>;
  referenceLabel: string;
  mainUrl: string;
  referenceUrl: string;
  sceneSpec: PageSceneSpec;
}

/**
 * STORY-FIRST pipeline:
 * 1. Generate unique story + title for each page via Gemini (sequential, with uniqueness tracking).
 * 2. Expand each story into a rich scene description.
 * 3. Build DALL-E prompt from expanded scene + age-adaptive line complexity.
 * 4. Generate B&W main coloring image from the story-scene prompt.
 * 5. Generate color reference image from the same scene.
 * Steps 2-5 run per-page sequentially; onPageGenerated fires after each page.
 */
export async function generateStoryFirstPages(
  coloringPages: Array<{
    page: { title: string; referenceLabel?: string };
    idx: number;
  }>,
  theme: string,
  ageLabel: string,
  onPageGenerated: (specIndex: number, result: StoryFirstPageResult) => void,
): Promise<StoryFirstPageResult[]> {
  resetWithinBookDedup();
  const results: StoryFirstPageResult[] = [];
  // Session-level uniqueness tracking: accumulate used scene keys so each
  // Gemini call knows what NOT to repeat.
  const usedSubjectScenes: string[] = [];
  // Build a full-book variant pool upfront for diversity
  const bookVariants = buildBookVariants(coloringPages.length);

  for (let i = 0; i < coloringPages.length; i++) {
    const { page, idx } = coloringPages[i];
    const subject = page.referenceLabel ?? page.title;

    // ── Step 1: Generate unique story for this page ──────────────────────────
    const storyContent = await generateUniqueStoryForPage(
      i,
      subject,
      theme,
      ageLabel,
      usedSubjectScenes,
    );

    const title = storyContent?.title ?? page.title;
    const story =
      storyContent?.story ??
      `A delightful ${subject} adventure in a ${theme} world.`;
    const instruction =
      storyContent?.instruction ??
      "Colour this page using your favourite colours!";
    const colors = storyContent?.colors ?? [
      { name: "Sky Blue", hex: "#87CEEB" },
      { name: "Leaf Green", hex: "#4CAF50" },
      { name: "Sunshine Yellow", hex: "#FFD700" },
      { name: "Coral Pink", hex: "#FF7F7F" },
      { name: "Earth Brown", hex: "#8B4513" },
    ];
    const referenceLabel = storyContent?.referenceLabel ?? subject;
    // Record this scene so subsequent pages don't repeat it
    if (storyContent && "sceneKey" in storyContent) {
      usedSubjectScenes.push(
        (storyContent as StoryPageContent & { sceneKey: string }).sceneKey,
      );
    } else {
      usedSubjectScenes.push(`${subject} - ${story.slice(0, 60)}`);
    }

    // ── Step 2: Expand story into rich scene + build DALL-E prompt ───────────
    const variant = bookVariants[i];
    const themeElements =
      SUPPORTING_ELEMENTS[theme] ?? SUPPORTING_ELEMENTS.animals;
    const elementSetIdx = (i + subject.length) % themeElements.length;
    const supportingElements = themeElements[elementSetIdx];

    const richScene = expandStoryToScene(
      story,
      subject,
      theme,
      ageLabel,
      variant,
      supportingElements,
    );

    const lineComplexity = getAgeLineComplexity(ageLabel);
    const entropy = `${Date.now().toString(36)}-p${i}-${Math.random().toString(36).slice(2, 8)}`;
    const mem = getMemory();
    const exclusionHint = buildExclusionHint(mem);

    const storyBasedIllustrationPrompt = `Children's coloring book illustration. STYLE: ${lineComplexity}. Black and white line art ONLY — NO shading, NO grayscale, NO color fill.
[ID:${entropy}]

${richScene}

DRAWING RULES:
- Pure clean outlines only — thick outer contours, thinner interior detail lines.
- Subject "${subject}" must be the unmistakeable central focus of the scene.
- The illustration must visually show exactly what the story describes: "${story.slice(0, 150)}"
- Include ALL these supporting elements in the scene: ${supportingElements.join(", ")}.
- Emotion: show ${subject} with a joyful/curious/adventurous expression.
- Add texture: fur/scales/feathers, leaf veins, fabric patterns as appropriate.
- 60% large open coloring areas, 40% detailed fine sections.
- NO single centered character on blank background. ALWAYS include a rich environment.
- Include instruction "${instruction.toUpperCase()}" in a small banner or speech bubble.
${exclusionHint ? `ANTI-REPETITION: ${exclusionHint}.` : ""}
Style: professional children's coloring book vector line art, print-ready quality.`;

    const storyBasedReferencePrompt = `Vibrant full-color children's illustration for coloring reference. [ID:${entropy}-ref]
Subject: ${subject}. Scene: ${story.slice(0, 120)}
Environment: ${variant.environment}. Supporting elements: ${supportingElements.join(", ")}.
Style: flat bright colors, no gradients, cheerful picture-book art, cute cartoon style.
Subject "${subject}" must be the clear focal point. White background. Colorful and vibrant.`;

    // Build a scene spec (for compatibility with callers that expect PageSceneSpec)
    const sceneSpec: PageSceneSpec = {
      pageIndex: idx,
      subject,
      theme,
      ageLabel,
      pose: variant.pose,
      composition: variant.composition,
      environment: variant.environment,
      interaction: variant.interaction,
      supportingElements,
      illustrationPrompt: storyBasedIllustrationPrompt,
      referencePrompt: storyBasedReferencePrompt,
    };

    // ── Step 3: Generate B&W main image from story-scene prompt ──────────────
    let mainUrl = "";
    for (let attempt = 0; attempt < MAX_RETRY_ATTEMPTS; attempt++) {
      const attemptEntropy = `${Date.now().toString(36)}-a${attempt}-p${i}-${Math.random().toString(36).slice(2, 8)}`;
      const promptToUse =
        attempt === 0
          ? storyBasedIllustrationPrompt
          : `[UNIQUE GENERATION ${attemptEntropy}] ${storyBasedIllustrationPrompt.replace(entropy, attemptEntropy)}`;
      const fingerprint = buildPromptFingerprint(
        subject,
        variant.pose,
        variant.environment,
        variant.composition,
      );
      const url = await fetchDalleImage(promptToUse);
      if (!url) continue;
      if (isUrlUsedInBook(url) || isUrlBlocked(url)) {
        console.warn(
          `Page ${i}: story-first duplicate on attempt ${attempt + 1}, retrying...`,
        );
        continue;
      }
      recordUrlForBook(url);
      recordFingerprint(fingerprint);
      recordGeneration(variant.pose, variant.composition, variant.environment);
      mainUrl = url;
      break;
    }

    // ── Step 4: Generate color reference image ──────────────────────────────
    let referenceUrl = "";
    for (let attempt = 0; attempt < MAX_RETRY_ATTEMPTS; attempt++) {
      const refEntropy = `${Date.now().toString(36)}-ref-a${attempt}-${Math.random().toString(36).slice(2, 8)}`;
      const promptToUse =
        attempt === 0
          ? storyBasedReferencePrompt
          : `[UNIQUE REFERENCE ${refEntropy}] ${storyBasedReferencePrompt}`;
      const url = await fetchDalleImage(promptToUse);
      if (!url) continue;
      if (isUrlUsedInBook(url) || isUrlBlocked(url)) continue;
      recordUrlForBook(url);
      referenceUrl = url;
      break;
    }

    const result: StoryFirstPageResult = {
      pageIndex: idx,
      title,
      story,
      instruction,
      colors,
      referenceLabel,
      mainUrl,
      referenceUrl,
      sceneSpec,
    };
    results.push(result);
    onPageGenerated(i, result);
  }

  return results;
}

// ─── Legacy function kept for backward compat (used by older code paths) ────────

export interface GenerateBookPagesRequest {
  theme: string;
  ageLabel: string;
  subjects: string[];
  seriesLabel: string;
}

export async function generateAllPageMetadata(
  req: GenerateBookPagesRequest,
): Promise<PageMetadata[]> {
  const { theme, ageLabel, subjects, seriesLabel } = req;

  const prompt = `You are a professional children's book editor creating a "${theme}" coloring book for ${ageLabel} children (series: "${seriesLabel}").

For each subject below, generate a JSON object with:
- "title": Creative page title (unique per subject)
- "story": 2-3 sentence engaging story about the subject
- "instruction": Short encouraging instruction for coloring
- "colors": Array of exactly 5 objects {"name": "...", "hex": "..."}
- "referenceLabel": Short 1-3 word label

Subjects:
${subjects.map((s, i) => `${i + 1}. ${s}`).join("\n")}

Return ONLY a valid JSON array of ${subjects.length} objects. No markdown.`;

  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "SmartColor Studio",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.85,
        max_tokens: 6000,
      }),
    });

    if (!res.ok) return [];
    const data = await res.json();
    const raw: string = data?.choices?.[0]?.message?.content ?? "";
    let parsed: PageMetadata[] = [];
    try {
      const attempt = JSON.parse(raw);
      if (Array.isArray(attempt)) parsed = attempt;
    } catch {
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          parsed = JSON.parse(match[0]);
        } catch {
          /**/
        }
      }
    }
    return parsed;
  } catch (err) {
    console.warn("OpenRouter fetch failed:", err);
    return [];
  }
}

/**
 * Legacy image generation (kept for backward compat)
 */
export async function generatePageImages(
  pages: PageImageRequest[],
): Promise<PageImageResult[]> {
  const variants: StructuredVariant[] = [];
  for (let i = 0; i < pages.length; i++) {
    const req = pages[i];
    if (req.pose && req.composition && req.environment && req.interaction) {
      variants.push({
        pose: req.pose,
        composition: req.composition,
        environment: req.environment,
        interaction: req.interaction,
      });
    } else {
      variants.push(buildStructuredVariant(i, variants));
    }
  }

  const mem = getMemory();
  const exclusionHint = buildExclusionHint(mem);

  const results = await Promise.allSettled(
    pages.map(async (req, i) => {
      const { subject, title, story, theme } = req;
      const variant = variants[i];
      const storySnippet = story.slice(0, 100);

      // If pre-built prompts are available, use them directly
      if (req.illustrationPrompt && req.referencePrompt) {
        try {
          const [mainRes, refRes] = await Promise.allSettled([
            fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": window.location.origin,
                "X-Title": "SmartColor Studio",
              },
              body: JSON.stringify({
                model: "openai/dall-e-3",
                prompt: req.illustrationPrompt,
                n: 1,
                size: "1024x1024",
              }),
            }),
            fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": window.location.origin,
                "X-Title": "SmartColor Studio",
              },
              body: JSON.stringify({
                model: "openai/dall-e-3",
                prompt: req.referencePrompt,
                n: 1,
                size: "1024x1024",
              }),
            }),
          ]);
          let mainUrl = "";
          let referenceUrl = "";
          if (mainRes.status === "fulfilled" && mainRes.value.ok) {
            const data = await mainRes.value.json();
            mainUrl = (data?.data?.[0]?.url as string) ?? "";
          }
          if (refRes.status === "fulfilled" && refRes.value.ok) {
            const data = await refRes.value.json();
            referenceUrl = (data?.data?.[0]?.url as string) ?? "";
          }
          if (mainUrl)
            recordGeneration(
              variant.pose,
              variant.composition,
              variant.environment,
            );
          return { mainUrl, referenceUrl };
        } catch (err) {
          console.warn(`Image generation error for page ${i}:`, err);
          return { mainUrl: "", referenceUrl: "" };
        }
      }

      const mainPrompt = `High detail kids coloring book page. Unique composition. Dynamic pose. Detailed environment. Multiple objects. Interactive elements. No shading. Vector line art.

SUBJECT: ${subject}
PAGE TITLE: "${title}"
POSE TYPE: ${variant.pose}
COMPOSITION TYPE: ${variant.composition}
ENVIRONMENT: ${variant.environment}
INTERACTION: ${variant.interaction}
STORY CONTEXT: ${storySnippet}
THEME: ${theme}

${exclusionHint ? `ANTI-REPETITION — ${exclusionHint}.` : ""}

VISUAL RULES (CRITICAL):
- Black and white line art ONLY — thick outer lines, medium inner detail lines
- NO shading, NO grayscale, NO color fill — pure clean outlines only
- Subject MUST fill the frame using a ${variant.composition}
- Subject MUST be in a ${variant.pose} pose — NOT static, NOT centered standing
- Scene MUST be set in a ${variant.environment} with foreground + midground + background
- Include 5 to 12 supporting objects/elements in the scene
- Show emotion on the subject's face (happy, excited, or curious)
- Add texture details: fur/scales/feathers, leaves, patterns, fabric
- Include the instruction text "${variant.interaction.toUpperCase()}" in a small banner or speech bubble within the scene
- 60% large coloring areas, 40% detailed small sections
- NO single centered character only. NO empty background. NO minimal objects.
- Style: clean children's coloring book vector illustration, professional quality`;

      const refPrompt = `Vibrant full-color flat illustration for children's coloring book reference guide.
SUBJECT: ${subject} — same as page titled "${title}"
POSE: ${variant.pose}
ENVIRONMENT: ${variant.environment}
THEME: ${theme}
ACTION: ${storySnippet}
Style: Flat bright colors, no gradients, cheerful children's picture book art, highly detailed, cute friendly cartoon style.
Subject must be instantly recognizable as: ${subject}.
White background. No shading. Colorful and vibrant.`;

      try {
        const [mainRes, refRes] = await Promise.allSettled([
          fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
              "HTTP-Referer": window.location.origin,
              "X-Title": "SmartColor Studio",
            },
            body: JSON.stringify({
              model: "openai/dall-e-3",
              prompt: mainPrompt,
              n: 1,
              size: "1024x1024",
            }),
          }),
          fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
              "HTTP-Referer": window.location.origin,
              "X-Title": "SmartColor Studio",
            },
            body: JSON.stringify({
              model: "openai/dall-e-3",
              prompt: refPrompt,
              n: 1,
              size: "1024x1024",
            }),
          }),
        ]);

        let mainUrl = "";
        let referenceUrl = "";
        if (mainRes.status === "fulfilled" && mainRes.value.ok) {
          const data = await mainRes.value.json();
          mainUrl = (data?.data?.[0]?.url as string) ?? "";
        } else if (mainRes.status === "fulfilled") {
          console.warn(
            `Main image failed for page ${i}:`,
            await mainRes.value.text(),
          );
        }
        if (refRes.status === "fulfilled" && refRes.value.ok) {
          const data = await refRes.value.json();
          referenceUrl = (data?.data?.[0]?.url as string) ?? "";
        } else if (refRes.status === "fulfilled") {
          console.warn(
            `Reference image failed for page ${i}:`,
            await refRes.value.text(),
          );
        }
        if (mainUrl)
          recordGeneration(
            variant.pose,
            variant.composition,
            variant.environment,
          );
        return { mainUrl, referenceUrl };
      } catch (err) {
        console.warn(`Image generation error for page ${i}:`, err);
        return { mainUrl: "", referenceUrl: "" };
      }
    }),
  );

  return results.map((r) =>
    r.status === "fulfilled" ? r.value : { mainUrl: "", referenceUrl: "" },
  );
}
