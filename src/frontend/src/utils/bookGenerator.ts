import { THEME_OPTIONS } from "../data/wizardData";
import type { AgeRules } from "../types/book";
import type { WizardState } from "../types/wizard";

export interface BookPage {
  index: number;
  type:
    | "cover"
    | "coloring"
    | "tracing"
    | "puzzle"
    | "certificate"
    | "stepByStep"
    | "shading";
  title: string;
  instructions: string;
  pageNumber: number;
  svgElements?: string;
  borderStyle?: string;
  // Professional coloring page metadata
  story?: string;
  colors?: Array<{ name: string; hex: string }>;
  seriesLabel?: string;
  referenceLabel?: string;
  referenceEmoji?: string;
  imageUrl?: string;
  referenceImageUrl?: string;
  subjectIndex?: number;
}

export interface GeneratedBook {
  metadata: {
    title: string;
    childName: string;
    theme: string;
    themeEmoji: string;
    ageLabel: string;
    printFormat: string;
    pageCount: number;
    dedication: string;
    teacherName: string;
    lineThickness: number;
    fontSize: number;
    complexity: number;
    borderStyle: string;
    activities: string[];
    generatedAt: string;
  };
  pages: BookPage[];
}

// ─── Series Labels ─────────────────────────────────────────────────────────────

const SERIES_LABELS: Record<string, string> = {
  animals: "LITTLE ARTIST'S ANIMALS QUEST",
  vehicles: "JUNIOR DRIVER'S VEHICLE ADVENTURE",
  nature: "NATURE EXPLORER'S JOURNEY",
  fantasy: "MAGIC KINGDOM FANTASY COLLECTION",
  plants: "GARDEN EXPLORER'S PLANT SERIES",
  space: "COSMIC EXPLORER'S SPACE ODYSSEY",
  ocean: "DEEP SEA EXPLORER'S OCEAN JOURNEY",
  dinosaurs: "PREHISTORIC ADVENTURE DINO SERIES",
  bugs: "TINY WORLD BUGS & INSECTS SERIES",
  fairytales: "STORYBOOK FAIRY TALES COLLECTION",
};

// ─── Color Palettes per Theme ──────────────────────────────────────────────────

const THEME_COLORS: Record<string, Array<{ name: string; hex: string }>> = {
  animals: [
    { name: "Golden Yellow", hex: "#FFD700" },
    { name: "Mane Brown", hex: "#8B4513" },
    { name: "Jungle Green", hex: "#228B22" },
    { name: "Sunset Orange", hex: "#FF8C00" },
    { name: "Sandy Beige", hex: "#F5DEB3" },
  ],
  vehicles: [
    { name: "Racing Red", hex: "#DC143C" },
    { name: "Midnight Blue", hex: "#191970" },
    { name: "Silver Chrome", hex: "#C0C0C0" },
    { name: "Amber Yellow", hex: "#FFBF00" },
    { name: "Coal Black", hex: "#1C1C1C" },
  ],
  nature: [
    { name: "Sky Blue", hex: "#87CEEB" },
    { name: "Leaf Green", hex: "#32CD32" },
    { name: "Autumn Orange", hex: "#FF7518" },
    { name: "Blossom Pink", hex: "#FFB6C1" },
    { name: "Bark Brown", hex: "#8B4513" },
  ],
  fantasy: [
    { name: "Royal Purple", hex: "#7851A9" },
    { name: "Dragon Red", hex: "#CC2200" },
    { name: "Magic Gold", hex: "#FFD700" },
    { name: "Enchanted Teal", hex: "#008080" },
    { name: "Moonlight Silver", hex: "#C0C0C0" },
  ],
  plants: [
    { name: "Leaf Green", hex: "#4CAF50" },
    { name: "Sunflower Yellow", hex: "#FFD700" },
    { name: "Petal Pink", hex: "#FF69B4" },
    { name: "Stem Brown", hex: "#8B6914" },
    { name: "Soil Dark", hex: "#5D4037" },
  ],
  space: [
    { name: "Galaxy Blue", hex: "#0D1B2A" },
    { name: "Star Yellow", hex: "#FFF44F" },
    { name: "Nebula Purple", hex: "#9B59B6" },
    { name: "Mars Red", hex: "#C1440E" },
    { name: "Rocket Silver", hex: "#D4D4D4" },
  ],
  ocean: [
    { name: "Ocean Blue", hex: "#006994" },
    { name: "Coral Orange", hex: "#FF7F50" },
    { name: "Sea Green", hex: "#2E8B57" },
    { name: "Sand Beige", hex: "#F5DEB3" },
    { name: "Pearl White", hex: "#F8F8FF" },
  ],
  dinosaurs: [
    { name: "Dino Green", hex: "#4A7C59" },
    { name: "Mud Brown", hex: "#8B7355" },
    { name: "Fossil Tan", hex: "#D2B48C" },
    { name: "Volcano Red", hex: "#B22222" },
    { name: "Sky Teal", hex: "#20B2AA" },
  ],
  bugs: [
    { name: "Ladybug Red", hex: "#CC0000" },
    { name: "Leaf Green", hex: "#228B22" },
    { name: "Wing Blue", hex: "#4169E1" },
    { name: "Honey Yellow", hex: "#FFB300" },
    { name: "Bark Brown", hex: "#8B4513" },
  ],
  fairytales: [
    { name: "Fairy Pink", hex: "#FFB7C5" },
    { name: "Castle Stone", hex: "#A8A8A8" },
    { name: "Magic Gold", hex: "#FFD700" },
    { name: "Enchanted Blue", hex: "#4169E1" },
    { name: "Forest Green", hex: "#228B22" },
  ],
};

// ─── Story Banks ───────────────────────────────────────────────────────────────

const STORIES: Record<string, string[]> = {
  animals: [
    "Leo is a brave little lion who loves to play in the tall grass. Every morning, he lets out a friendly roar to say hello to the sun. He has a soft golden coat and a thick brown mane that wiggles when he dances through the savanna.",
    "Ellie the elephant has the biggest ears in the whole jungle. She uses them like fans to stay cool on hot summer days. Her best friends are the butterflies who tickle her trunk every morning.",
    "Bella the butterfly dances from flower to flower collecting rainbow dust. Her wings shimmer with a thousand tiny colors in the afternoon sun. She leaves a trail of sparkling light wherever she flies.",
    "Oliver the wise owl sits in the old oak tree every evening. His big round eyes can see in the dark, and he hoots a lullaby for all the forest animals. He wears a little bow tie for special occasions.",
    "Bruno the sleepy bear loves to nap beneath the maple tree. He dreams of honey pots and blueberry fields all day long. When he wakes up, he gives the biggest bear hugs to his forest friends.",
    "Rosie the rabbit bounces through the meadow counting wildflowers. Her fluffy white tail bobs like a tiny cloud with every hop. She loves carrots, but her favourite treat is a fresh strawberry.",
    "Gerald the giraffe has the longest neck of anyone he knows. He can eat the freshest leaves right at the very top of the tallest tree. His best superpower is spotting rainbows long before everyone else.",
    "Finn the fish glides through the sparkling blue ocean all day. He blows bubble messages to his friends behind the coral reef. At night, he tucks himself inside a sea anemone and dreams of the stars.",
    "Tara the tiger has the most magnificent orange and black stripes. She runs so fast through the bamboo forest that she looks like a beautiful flash of lightning. She protects her friends with a mighty roar.",
    "Mittens is the fluffiest kitten with the softest paws you have ever seen. She loves to chase sunbeams across the living room floor. Every night she curls up into a tiny purring ball of happiness.",
    "Echo the eagle soars above the mountains on wings wide as the wind. He can spot a tiny mouse from high up in the clouds. Every evening he calls a special song so the mountains echo back with joy.",
    "Max the monkey swings from branch to branch in the tall rainforest canopy. He loves to collect the ripest bananas and share them with his whole family. His favourite game is hide-and-seek among the giant leaves.",
    "Daisy the gentle deer tiptoes through the morning mist in the meadow. Her brown eyes sparkle like warm chocolate, and her spots glow silver in the moonlight. She brings good luck to anyone who sees her.",
    "Polly the parrot is the most colourful bird in the whole tropical forest. She can say a hundred funny phrases and loves to make her friends laugh. Every morning she greets the sunrise with her most cheerful squawk.",
    "Felix the clever fox has a fluffy orange tail and bright amber eyes. He knows every shortcut through the forest and always finds his way home. He is kind and shares his mushroom soup with every hungry traveller he meets.",
  ],
  vehicles: [
    "Flash the race car zooms round the track at a blistering speed. His red paint sparkles in the stadium lights, and every child in the crowd cheers. When the chequered flag waves, Flash gives a happy honk.",
    "Cosmo the rocket soared beyond the clouds into the velvet black sky. Stars winked at him as he zoomed past the moon on his way to Mars. He carries a load of space cookies for the astronauts up there.",
    "Big Bert is the friendliest bus in the whole city. He stops at every corner to let passengers in out of the rain. His favourite part of the day is when the children climb aboard with their schoolbags.",
    "Stanley the steam train puffs little white clouds as he chug-chugs up the mountain. His shiny red wheels go round and round past fields and rivers and tiny villages. At night, he rests in the cosy station shed.",
    "Sailor the sailing boat skips happily across the sparkling blue sea. Her white sail fills with wind and she dances over the gentle waves. She carries a parrot who sings sea shanties to keep her company.",
    "Freddy the fire truck races to the rescue whenever the alarm bell rings. His red lights flash, his siren wails, and brave firefighters hold on tight. He never rests until every little flame is safely out.",
    "Aero the aeroplane loves nothing more than climbing through fluffy white clouds. He roars above the mountains and over wide oceans every single day. When he lands, every passenger claps and he blushes with pride.",
    "Subby the submarine dives deep under the waves to explore the ocean floor. She blinks her spotlight at curious fish and gentle sea turtles. She has mapped every coral reef and sunken treasure chest down there.",
    "Crank the construction crane stretches his long arm up, up, up into the sky. He carefully lifts huge steel beams to help build tall skyscrapers. All the builders trust Crank to be steady and precise.",
    "Hopper the hot-air balloon drifts lazily above green fields and blue lakes. He carries a basket full of explorers who wave to the tiny people below. At sunset he glows orange and pink like a giant lantern.",
    "Patrol the police car keeps the whole neighbourhood safe and sound. His flashing blue lights appear whenever someone needs help. He also stops to help little ducks cross the road safely each spring.",
    "Mighty the monster truck has wheels bigger than a small house. He bounces over obstacles with a thunderous roar that shakes the ground. The crowd always gasps, then cheers as he lands perfectly every single time.",
    "Zippy loves bicycle races more than anything in the world. Her shiny silver wheels spin so fast they look like a blur in the sunlight. She always takes the lead on the last bend of the track.",
    "Whirly the helicopter can hover perfectly still above a single rooftop. She rescues people from tall mountains and delivers parcels to remote islands. Her spinning blades create the best breeze on a hot day.",
    "Captain the cargo ship carries colourful containers stacked high on her deck. She sails across every ocean, bringing toys and food to far-away places. At night the harbour lights guide her safely back to port.",
  ],
  nature: [
    "When spring arrives, the meadow fills with a carpet of tiny pink and yellow flowers. Bees hum softly as they wake from their long winter sleep. The whole world yawns, stretches, and bursts into brilliant colour.",
    "The summer sun shines so brightly that it turns the beach to pure gold. Children build towering sandcastles right at the edge of the sparkling sea. The ice cream van plays its cheerful tune and everyone runs to queue up.",
    "Autumn paints every leaf a different shade of red, orange, and burnished gold. They drift down from the tall trees and settle into crunchy piles on the ground. Children leap into the biggest pile they can find.",
    "Snowflakes drift down from the grey winter sky like tiny frozen feathers. Each one is different from every other snowflake in the whole wide world. The garden becomes a quiet, white, magical land by morning.",
    "The old apple tree bursts into thousands of pink blossoms every April. Petals blow on the wind like sweet-smelling snow through the whole neighbourhood. The tree is a favourite resting place for robins and blackbirds.",
    "After the spring rain a perfect rainbow arches over the whole garden. Each band of colour is so clear and bright it looks like it was painted there. At the end, they say, a friendly leprechaun leaves a small surprise.",
    "The harvest moon rises enormous and orange over the ripe fields at dusk. Farmers work late gathering wheat and corn beneath its warm golden glow. The night air smells of ripe apples and fresh-cut hay.",
    "The butterfly meadow explodes into colour every warm summer afternoon. Dozens of painted ladies and red admirals flutter among the tall purple lavender. Every child who visits the meadow makes a wish and lets it fly.",
    "Rain pitter-patters gently on the umbrella and makes rings in the puddles. Worms come out to enjoy the wet pavement and robins come to find them. The whole world sparkles and smells wonderfully clean after a good shower.",
    "The forest path is carpeted with fallen chestnuts and golden beech leaves. Squirrels dart between the roots collecting stores for the long cold winter ahead. The path leads to a clearing where deer come to graze at dawn.",
    "The mountain at sunrise is wrapped in a blanket of soft pink and amber light. Eagles circle slowly above the highest rocky peak in the still morning air. Climbers stop and hold their breath to watch this magical daily show.",
    "The ocean shore is a treasure chest of shells, pebbles, and smooth sea glass. Waves run up the sand and then retreat, leaving perfect patterns behind. Seagulls swoop and glide above the foam, calling out to the sea.",
    "The starry night sky stretches from one horizon to the other like a great dark sea. Thousands of stars glow like tiny candle flames scattered across the dark. Find the Big Dipper and you can always find your way home.",
    "A campfire crackles and sends sparks spinning up into the night sky. Friends sit in a circle toasting marshmallows and sharing their favourite stories. The smoke smells of pine and adventure and happy summer nights.",
    "The waterfall tumbles over smooth mossy rocks into a clear green pool below. Mist rises into the air and catches the sunlight, making tiny rainbows. Dragonflies dart over the pool and frogs sing from the banks.",
  ],
  fantasy: [
    "High above the clouds stood a castle made entirely of sparkling moonstone. Its towers reached so high that they tickled the bellies of passing clouds. Inside lived a kind princess who could speak to every bird and butterfly.",
    "The friendly dragon had emerald-green scales that shimmered in the firelight. Instead of burning things, he breathed warm cinnamon smoke to toast marshmallows. Every village child loved to visit him for a teatime treat.",
    "Deep in the enchanted forest every tree and flower could whisper secrets. Fireflies lit the path with their tiny lamps for anyone who was lost. At the heart of the forest grew a rose that never lost its petals.",
    "Princess Lumina wore a gown made from ten thousand golden butterflies. Her crown glowed with the light of the smallest star in the night sky. She was kind to everyone she met, from humble mice to mighty giants.",
    "At the very top of the Wizard's Tower lived a rook who could remember the future. The wizard brewed potions that smelled of vanilla and old storybooks. His greatest spell was turning frowns into laughter with a single word.",
    "The rainbow unicorn galloped through the sky leaving a trail of coloured light. Wherever her hooves touched the earth, flowers instantly began to bloom. She granted one wish to every child who was truly kind-hearted.",
    "Jack climbed the beanstalk all the way up through the clouds into giant country. The giant's castle was built from giant biscuits and smelled like warm bread. The giant turned out to be the friendliest giant you ever met.",
    "In a cove hidden behind a waterfall lived a mermaid with a tail of sapphire blue. She collected lost wishes that floated down to the sea as bubbles. Every night she swam up to return them to the stars as shooting lights.",
    "Deep inside the crystal cave every wall sparkled with a different colour. When sunlight hit the crystals, rainbows danced all over the cave floor. The cave was home to a tiny dragon who kept them polished perfectly.",
    "Pegasus the flying horse soared above the clouds on wings of pure white. He let only the bravest and kindest riders climb onto his back. Together they discovered new lands hidden above the highest mountains.",
    "The magic lamp sat in the middle of the old desert, buried under golden sand. When Amir rubbed it, a gentle genie appeared in a puff of silver smoke. The genie's only wish was to grant wishes that made the world kinder.",
    "In the gnome's garden every mushroom was a different cheerful colour. The gnome planted seeds of laughter and joy throughout each season. Visitors always left the garden feeling lighter, happier, and wonderfully at peace.",
    "The old treasure map was drawn on a piece of bark from the talking oak tree. X marked a spot on a small island shaped exactly like a sleeping cat. The treasure inside the chest was not gold but a jar of infinite wishes.",
    "Star fairies dust the night sky with handfuls of glittering cosmic powder. Each tiny fairy is in charge of keeping exactly one star bright and warm. They sing to the stars so they will not feel lonely in the dark.",
    "Deep in the mountain a mother dragon was carefully guarding her shining egg. Inside the egg, curled up tight, was the kindest dragon yet to be born. On the night it hatched, every star in the sky grew a little brighter.",
  ],
  plants: [
    "The giant sunflower grew so tall that its golden face could touch the clouds. Bees buzzed joyfully from petal to petal collecting the sweetest pollen. On sunny days the sunflower turned to follow the sun across the whole sky.",
    "In the heart of the rose garden every bloom had its own special perfume. Red roses shared stories of brave knights, while white roses told of peace. The bees kept the garden's secrets safe inside their honeycomb.",
    "The ancient oak tree had lived for five hundred years in the forest clearing. Its thick roots hugged the earth and its leaves sheltered a hundred creatures. On stormy nights, animals from miles around sheltered under its branches.",
    "In the blazing desert the cactus stood tall and proud without a drop of rain. Its green skin stored enough water to last through the hottest summer. At night, a tiny owl made its home in a hollow near the top.",
    "The tropical fern unfurled its bright green fronds every morning in the rainforest. Tiny raindrops collected on its leaves like a thousand silver beads. Insects used the fern as a cool, shady umbrella on hot afternoons.",
    "The tulip garden burst into colour every spring like a living rainbow. Red, yellow, purple and white tulips danced together in the warm breeze. Children visited every day just to count how many different colours they could see.",
    "Deep in the damp forest the mushroom patch glowed softly in the dark. Each mushroom was a different shape, size and colour than its neighbours. Tiny woodland creatures used the biggest mushrooms as cosy umbrellas.",
    "The bamboo grove swayed and sang in the mountain wind like a green orchestra. Giant pandas munched happily on the crisp, fresh shoots every morning. The hollow bamboo stems made music wherever the breeze blew through.",
    "The lotus flowers floated serenely on the still pond at dawn. Each pink and white bloom opened slowly as the morning sun touched the water. Frogs perched on the broad green leaves, singing softly to the rising sun.",
    "The Venus flytrap sat patiently at the edge of the boggy pond. When a fly landed on its sticky leaves, the trap snapped shut in a flash. It was the most exciting plant in the whole garden.",
    "The cherry blossom tree turned the whole garden pink and white every spring. Petals floated down like gentle pink snow in the afternoon breeze. Children held out their hands to catch the blossoms before they touched the ground.",
    "The old ivy-covered wall had been growing for a hundred years in the garden. Its green leaves formed a curtain of living colour over the grey stone. Birds built hidden nests deep inside the ivy's leafy embrace.",
    "The daisy field stretched as far as the eye could see in every direction. Each white daisy had a bright yellow centre like a tiny sun. Children wove the daisies into crowns and necklaces all afternoon long.",
    "The pine forest smelled of resin and fresh snow in the crisp winter air. Squirrels darted between the trees collecting pine cones for their winter stores. At night the pine trees stood like dark sentinels under the starry sky.",
    "The water lily lake shimmered in the golden light of the summer evening. Each lily pad was a perfect raft for the tiny frogs living at the water's edge. The large white flowers closed gently as the stars appeared one by one.",
  ],
  space: [
    "Planet Saturn floats in space like a beautiful jewel with its famous rings. The rings are made of millions of pieces of ice and rock circling endlessly. From far away, Saturn glows a warm golden colour in the dark universe.",
    "The brave astronaut drifted through the star-filled blackness of outer space. Her suit kept her safe and warm while she floated above the whole Earth. Looking down, she could see oceans and clouds and tiny green countries below.",
    "The moon landing was the greatest adventure any human had ever taken. Footprints in the moon dust would last for a million years with no wind to erase them. The astronauts looked back at Earth and felt the universe was their friend.",
    "A black hole floats at the centre of our galaxy like an enormous invisible drain. Even light cannot escape once it gets too close to a black hole's pull. Around its edge glows a bright ring of super-heated gas and swirling matter.",
    "The comet blazed across the night sky like a bright, icy traveller from far away. Its long glowing tail stretched back for millions of miles behind it. People on Earth ran outside to watch it pass, pointing up in wonder.",
    "The galaxy spiral glittered with a billion stars arranged in enormous curving arms. Our sun is just one tiny yellow star among all those billions of others. From far away, the whole galaxy looks like a slow, glowing pinwheel.",
    "The space station orbited Earth sixteen times every single day without stopping. Astronauts inside floated in zero gravity while they conducted experiments. Below them the Earth turned slowly, its blue oceans shining in the sunlight.",
    "The Mars rover rolled slowly across the red Martian desert on its six tough wheels. It collected soil samples and sent photographs back to scientists on Earth. Every day it discovered something new on the mysterious red planet.",
    "The star constellation sparkled in the winter night sky like a connect-the-dots puzzle. Ancient people made up stories about the shapes they saw in the stars. Every culture on Earth invented their own names for the star patterns.",
    "Shooting stars are really tiny rocks that burn up as they fall through the sky. Each streak of light lasts for only a second before it disappears forever. Many people close their eyes and make a wish when they see one fall.",
    "The nebula cloud glows with pink and blue gas thousands of light years across. New stars are being born inside the cloud right at this very moment. The colours come from hydrogen gas glowing in the heat of young stars.",
    "The sun is so huge that a million Earths could fit inside it with room to spare. Its surface bubbles and flares with tremendous jets of superheated plasma. Without the sun's warm light, nothing on Earth could survive a single day.",
    "The Milky Way stretches across the summer night sky like a river of soft light. It contains every single star you can see plus billions you cannot. On a clear dark night far from city lights it looks like someone spilled stardust.",
    "An alien planet far beyond our solar system glowed with two bright suns. Strange purple plants grew in its warm twin-shadowed forests. Scientists can only imagine what marvellous creatures might live there.",
    "Rocket launch countdown: ten, nine, eight, the engines roar to life below. Fire and steam pour out as the rocket struggles to leave the ground. Then lift-off, and it rises faster and faster until it becomes a tiny star.",
  ],
  ocean: [
    "The dolphin leaped high out of the sparkling blue water, twisting in the air. She clicked and whistled to her family below, then splashed back in. Dolphins are so clever they can learn their names and even play games.",
    "The giant octopus had eight long arms, each covered in two rows of suckers. She could change colour in a heartbeat to match any rock or coral around her. When danger came, she shot a cloud of ink and vanished in an instant.",
    "The coral reef was the most colourful city in the whole ocean world. Thousands of different fish darted between the pink and orange coral branches. Every creature in the reef had a special job to keep the community healthy.",
    "The clownfish family lived safely among the waving tentacles of the sea anemone. The anemone's sting bothered every other fish, but never the clownfish family. In return, the clownfish kept the anemone clean and chased away predators.",
    "The sea turtle had swum across the ocean for a hundred years without getting lost. She always found her way back to the exact beach where she was born. Her leathery flippers were perfectly shaped for gliding through deep water.",
    "The blue whale is the largest animal that has ever lived on planet Earth. Her heart is as big as a small car and beats just a few times per minute. When she sings, her deep song travels through the ocean for thousands of miles.",
    "The starfish sat on the sandy ocean floor surrounded by coloured pebbles. She had five arms, each one able to sense light and find food in the dark. If she lost an arm, she could grow a brand new one back all by herself.",
    "The friendly seahorse clung to a strand of seaweed with his curling tail. He drifted through the water like a tiny jewelled knight on a slow horse. Seahorse fathers carry the babies in a little pouch until they are ready to swim.",
    "The jellyfish drifted gently through the moonlit water, glowing softly blue. Her trailing tentacles looked like silk ribbons floating in a summer breeze. Deep-sea jellyfish can light up the dark water like living lanterns.",
    "The great white shark glided silently through the deep blue water. Her sharp eyes could detect the tiniest movement from a great distance away. Sharks are vital to the ocean — without them the whole food chain would change.",
    "The hermit crab dragged her borrowed shell across the sandy ocean floor. When she grew too big for one shell, she searched for a new, larger home. Sometimes hermit crabs line up and swap shells in an orderly moving queue.",
    "The red lobster waved her enormous claws as she patrolled the rocky seabed. She used her claws for cracking open shells and defending her territory. Lobsters can live for very many years in the deep cold waters of the ocean.",
    "The manta ray soared through the warm tropical water like an underwater bird. Her wide flat body rippled gracefully as she flew through the blue. She leaped entirely out of the water sometimes, spinning in the warm air.",
    "The narwhal's long spiralling tusk made her look like a real sea unicorn. She used her tusk to sense changes in temperature and saltiness in the water. Narwhals live in the freezing Arctic seas and dive very deep for fish.",
    "Deep inside the underwater cave the bioluminescent creatures glowed. Strange fish with their own built-in lights swam through the pitch-black tunnels. The cave walls sparkled with minerals that caught and scattered every tiny gleam.",
  ],
  dinosaurs: [
    "Mighty T-Rex stood at the top of the food chain, the king of all the dinosaurs. His tiny arms were surprisingly strong, perfect for grasping his dinner. When he roared the whole jungle shook and every creature ran for cover.",
    "The Triceratops had three long horns on her spectacular frill-rimmed head. She used her horns to defend her herd from the fearsome T-Rex. Baby Triceratops stayed close to their mothers in a protective circle.",
    "Brachiosaurus stretched her enormous neck to eat the leaves at the very treetops. She was so tall she could look over a four-storey building without standing on tiptoe. Her footsteps made the ground tremble like a small earthquake.",
    "The Velociraptor was quick and clever, hunting in a well-coordinated pack. She had a large curved claw on each foot that could slash through tough skin. Scientists now believe she was covered in colourful feathers like a big bird.",
    "The Pterodactyl soared above the warm Cretaceous ocean on leathery wings. She swooped down to snatch fish from the water with her long pointed beak. Her wingspan was wider than a small car from tip to tip.",
    "The Stegosaurus had two rows of bony plates running along her arched back. Her spiked tail was her best defence against hungry predators. Scientists still debate whether the plates were used for display or temperature control.",
    "The Ankylosaurus was covered from nose to tail in thick armoured plates. At the end of her short tail she carried a heavy club of solid bone. Even T-Rex thought twice about attacking such a well-armoured dinosaur.",
    "The long-necked Diplodocus was one of the longest animals that ever lived. She swung her enormous tail like a whip to keep predators well away. Young Diplodocus hatched from eggs and immediately joined the herd.",
    "The massive Spinosaurus had a magnificent sail of spines running down her back. She waded into rivers to hunt for fish with her long, crocodile-like jaws. She was even larger than T-Rex, making her one of the biggest predators ever.",
    "Parasaurolophus had a magnificent hollow crest on top of her head. She could push air through the crest to make a deep, resonant trumpet sound. Her calls echoed through the Cretaceous forest to communicate with her herd.",
    "The Pachycephalosaurus had an incredibly thick domed skull of solid bone. Males would crash their heads together in spectacular contests of strength. The winner earned the right to lead the herd and choose the best grazing ground.",
    "Iguanodon was one of the first dinosaurs ever discovered by scientists. She had a distinctive thumb spike on each hand for defending herself. She moved on two legs or four, grazing on low plants in peaceful herds.",
    "The gentle Brontosaurus grazed peacefully on the lush Jurassic fern meadows. Her long neck swung slowly from side to side as she swept up huge mouthfuls. She communicated with deep, low rumbles that travelled through the ground.",
    "The Allosaurus was the top predator of the Jurassic period, fierce and fast. She hunted the giant plant-eating dinosaurs in ambush from the forest edges. Her large teeth were replaced throughout her life so they were always sharp.",
    "The baby dinosaur began to crack through the shell of its tough speckled egg. First a tiny claw appeared, then a snout, then two bright curious eyes. The herd gathered around to greet the newest, smallest dinosaur in the world.",
  ],
  bugs: [
    "The honeybee flew from flower to flower collecting golden pollen on her fuzzy legs. Back at the hive, she performed a waggle dance to tell her friends where to find more flowers. One jar of honey takes thousands of bee flights to produce.",
    "The ladybug spotted her way across a broad green leaf in the morning sunshine. Her bright red and black wings warned birds that she tasted quite horrible. When danger came, she folded her wings and pretended to be dead.",
    "The dragonfly darted back and forth above the pond at dazzling speed. Her two pairs of wings beat so fast they made a loud buzzing hum. She was one of the first creatures to ever fly, 300 million years ago.",
    "The grasshopper gathered herself up and then leaped twenty times her own body length. Her long back legs were perfectly designed for jumping enormous distances. In the evening she rubbed her legs together to make her cheerful chirping song.",
    "The fuzzy caterpillar ate and ate and ate, growing fatter every single day. She was storing up energy for the most amazing transformation in nature. Inside her chrysalis she would turn into a beautiful butterfly.",
    "The butterfly lifecycle begins as a tiny egg on a leaf in the spring sunshine. The egg hatches into a hungry caterpillar who munches leaves for weeks. Then comes the chrysalis and the magical change into a flying butterfly.",
    "The praying mantis held very still on the green stem, perfectly camouflaged. She waited patiently for hours until the right insect came within reach. Then her powerful forelegs shot out in a fraction of a second to catch her meal.",
    "The firefly blinked her tail-light on and off in the warm summer night air. Each species of firefly has its own special flashing pattern to find a mate. A whole field full of fireflies looks like a sky full of tiny falling stars.",
    "The stag beetle had enormous antler-like jaws that made him look very fearsome. Male stag beetles use their impressive jaws to wrestle rival beetles. Despite his fierce appearance he was perfectly harmless to humans.",
    "The spider spent all night building her perfect geometric web between two branches. Every thread was coated in tiny sticky droplets to catch passing insects. In the morning dew, her web sparkled like a jewelled necklace.",
    "The ant colony was the most organised city in the whole garden. Ten thousand ants worked together perfectly without ever giving an order. Each ant knew her job, whether it was building, farming, foraging or defending.",
    "The garden snail carried her spiral home on her back wherever she went. She left a shiny silver trail behind her as she glided on her muscular foot. On rainy mornings she ventured out to feast on the fresh green leaves.",
    "The centipede had a hundred legs and used every single one to run very fast. She lived under the damp leaves and logs on the shady forest floor. Despite being a predator of small insects, she was harmless to people.",
    "The night moth rested on the tree bark during the day, completely invisible. Her wings were the exact colour and pattern of rough brown bark. At night she flew to the lamp and danced in circles around its warm glow.",
    "The stick insect was so perfectly camouflaged that she looked exactly like a twig. She swayed slightly in the breeze to make herself look even more like a real stick. Even insects that could see very well walked right past without noticing her.",
  ],
  fairytales: [
    "Cinderella's magical coach gleamed gold in the moonlight outside the palace. Six white horses with silver harnesses waited patiently at the steps. At midnight the clock would strike and the magic would end, so she ran.",
    "Little Red Riding Hood carried a basket of treats through the deep green forest. She followed the path carefully as her grandmother had always told her. But in the forest, a very clever wolf had other ideas entirely.",
    "Sleeping Beauty lay peacefully in the tower, dreaming of a life full of adventure. The whole castle slept around her, wrapped in rose vines and silence. A brave prince would one day ride through the thorns to wake her with love.",
    "Jack traded the family cow for five magical beans and ran home with his prize. He planted them and by morning a beanstalk reached up through the clouds. At the top he found a giant's castle and the adventure of a lifetime.",
    "Hansel and Gretel followed the trail of breadcrumbs through the dark enchanted wood. Then they spotted a cottage made entirely of gingerbread and sweets. The smell of warm cookies drifted out and both their tummies rumbled.",
    "Snow White lived with seven small miners deep in the magical forest. Each dwarf had a different personality that made their home full of laughter. The wicked queen's magic mirror always told her Snow White was fairest of all.",
    "Rapunzel let down her long golden hair from the high tower window. The prince climbed up the hair every evening to bring her news of the world outside. Slowly she gathered her courage to climb down and join the world herself.",
    "The frog prince sat on a lily pad and waited for someone kind to find him. When the princess kept her promise, the wicked spell was broken at last. He transformed in a shimmer of green light into a tall, smiling young prince.",
    "Goldilocks crept through the empty cottage of the three bears in the forest. She tried every chair, every bowl of porridge and every bed she could find. When the bears came home, she had to leap out the window and run.",
    "Pinocchio carved from wood came alive one magical evening in the workshop. Every time he told a lie his wooden nose grew longer and longer. He wanted more than anything to become a real boy and he never gave up.",
    "The three little pigs built their houses with great care to keep the wolf away. The first used straw, the second used sticks, and the third used strong bricks. When the wolf huffed and puffed only the brick house stood firm.",
    "The kind-hearted girl crept into the enchanted castle past every sleeping guard. The Beast was inside, lonely and hiding a gentle heart behind a fierce face. Their growing friendship would break the most powerful spell in the land.",
    "Tiny Thumbelina fit inside a walnut shell for her cosy winter bedroom. She was so small that a flower petal was a perfectly sized blanket for her. She longed for a friend her own size in the enormous wide world.",
    "The ugly duckling was the most clumsy and awkward bird on the whole pond. Every other duck laughed and refused to swim with him all winter long. But by spring he spread beautiful white swanwings and soared into the sky.",
    "The little mermaid traded her voice for legs to walk on the warm dry land. She danced on the beach and watched the world with wondering, curious eyes. Her greatest wish was to share the stories of the deep ocean with new friends.",
  ],
};

// ─── Subject Seeds ─────────────────────────────────────────────────────────────

const THEME_SUBJECTS: Record<string, string[]> = {
  animals: [
    "Leo the Friendly Lion",
    "Ellie the Playful Elephant",
    "Bella the Dancing Butterfly",
    "Oliver the Wise Owl",
    "Bruno the Sleeping Bear",
    "Rosie the Curious Rabbit",
    "Gerald the Happy Giraffe",
    "Finn the Ocean Fish",
    "Tara the Roaring Tiger",
    "Mittens the Fluffy Kitten",
    "Echo the Mighty Eagle",
    "Max the Funny Monkey",
    "Daisy the Gentle Deer",
    "Polly the Colorful Parrot",
    "Felix the Brave Fox",
    "Zara the Zebra",
    "Pablo the Penguin",
    "Chester the Cheetah",
    "Harriet the Hippo",
    "Coco the Crocodile",
    "Benny the Baby Elephant",
    "Sally the Seal",
    "Tommy the Toucan",
    "Grace the Gorilla",
    "Percy the Peacock",
    "Wally the Walrus",
    "Kitty the Koala",
    "Lenny the Lemur",
    "Ollie the Otter",
    "Pedro the Panda",
    "Rita the Rhinoceros",
    "Sammy the Snow Leopard",
    "Uma the Umbrella Bird",
    "Vinnie the Vulture",
    "Wendy the Wolf",
    "Xavier the Axolotl",
    "Yasmin the Yak",
    "Zed the Zebrafish",
    "Archie the Armadillo",
    "Bonnie the Blue Jay",
    "Clarence the Capybara",
    "Dino the Dingo",
  ],
  vehicles: [
    "Flash the Fast Race Car",
    "Cosmo the Space Rocket",
    "Big Bert the Red Bus",
    "Stanley the Steam Train",
    "Sailor the Sailing Boat",
    "Freddy the Fire Truck",
    "Aero the Roaring Airplane",
    "Subby the Submarine",
    "Crank the Construction Crane",
    "Hopper the Hot Air Balloon",
    "Patrol the Police Car",
    "Mighty the Monster Truck",
    "Zippy the Bicycle Racer",
    "Whirly the Helicopter",
    "Captain the Cargo Ship",
    "Dumper the Dump Truck",
    "Speedy the Speedboat",
    "Digger the Excavator",
    "Turbo the Tractor",
    "Rusty the Road Roller",
    "Hank the Hovercraft",
    "Vinnie the Vintage Car",
    "Frankie the Formula One Car",
    "Tanker the Oil Tanker",
    "Toby the Tow Truck",
    "Ellie the Electric Car",
    "Bulldozer Ben",
    "Mixer the Cement Truck",
    "Ferry the Ferry Boat",
    "Glider the Hang Glider",
    "Chopper the Jet Helicopter",
    "Cargo the Cargo Plane",
    "Skipper the Ski Lift",
    "Cable the Cable Car",
    "Monty the Monorail",
    "Quad the Quad Bike",
    "Luna the Lunar Rover",
    "Drago the Dragster",
    "Plow the Snow Plow",
    "Harbor the Harbor Tugboat",
    "Jet the Jet Ski",
    "Blimp the Airship",
  ],
  nature: [
    "The Spring Flowers",
    "The Summer Sun",
    "Autumn Leaves",
    "A Snowy Winter",
    "The Blooming Tree",
    "The Rainbow Garden",
    "The Harvest Moon",
    "The Butterfly Meadow",
    "A Rainy Day",
    "The Forest Path",
    "Mountain Sunrise",
    "The Ocean Shore",
    "Starry Night Sky",
    "A Cozy Campfire",
    "The Waterfall",
    "The Misty Valley",
    "The Frozen Lake",
    "The Desert Oasis",
    "The Wildflower Field",
    "The Thunderstorm",
    "The Sunrise on the Hill",
    "The Sunset over the Sea",
    "The Maple Tree",
    "The Snowy Mountain Peak",
    "The River Rapids",
    "The Lily Pond",
    "The Windy Clifftop",
    "The Autumn Forest",
    "The Cherry Orchard",
    "The Foggy Moor",
    "The Tropical Rainforest",
    "The Coral Beach",
    "The Lavender Field",
    "The Mossy Waterfall",
    "The Ice Cave",
    "The Volcanic Eruption",
    "The Rainbow Over the Falls",
    "The Firefly Night",
    "The Harvest Festival",
    "The Spring Rain",
    "The Frozen Waterfall",
    "The Meadow at Dawn",
  ],
  fantasy: [
    "The Magic Castle",
    "A Friendly Dragon",
    "The Enchanted Forest",
    "Princess Lumina",
    "The Wizard's Tower",
    "Rainbow Unicorn",
    "The Giant Beanstalk",
    "The Mermaid Cove",
    "The Crystal Cave",
    "Flying Pegasus",
    "The Magic Lamp",
    "The Gnome's Garden",
    "The Treasure Map",
    "The Star Fairies",
    "The Dragon's Egg",
    "The Flying Carpet",
    "The Potion Master",
    "The Talking Mirror",
    "The Golden Phoenix",
    "The Cloud Kingdom",
    "The Rainbow Bridge",
    "The Tiny Dragon",
    "The Fairy Ring",
    "The Enchanted Sword",
    "The Forest Nymph",
    "The Ice Witch's Palace",
    "The Shape-Shifter",
    "The Dream Catcher",
    "The Time Traveller",
    "The Genie's Bottle",
    "The Sea Serpent",
    "The Wind Rider",
    "The Moonstone",
    "The Crystal Dragon",
    "The Invisible Cloak",
    "The Singing Harp",
    "The Magic Portal",
    "The Guardian Giant",
    "The Starlight Fairy",
    "The Enchanted Library",
    "The Golden Goose",
    "The Thunder Giant",
  ],
  plants: [
    "The Giant Sunflower",
    "A Rose Garden",
    "The Ancient Oak Tree",
    "Desert Cactus",
    "Tropical Fern",
    "Tulip Garden",
    "The Mushroom Patch",
    "Bamboo Grove",
    "Lotus Flower Pond",
    "Venus Flytrap",
    "Cherry Blossom Tree",
    "Ivy Covered Wall",
    "Daisy Field",
    "Pine Forest",
    "Water Lily Lake",
    "The Giant Redwood",
    "The Bonsai Tree",
    "The Pitcher Plant",
    "The Weeping Willow",
    "The Orchid Greenhouse",
    "The Cactus Garden",
    "The Mangrove Swamp",
    "The Wisteria Arch",
    "The Autumn Maple",
    "The Rainforest Canopy",
    "The Wheat Field",
    "The Herb Garden",
    "The Carnivorous Plant",
    "The Bluebell Wood",
    "The Prickly Pear",
    "The Grape Vine",
    "The Magnolia Tree",
    "The Hedgerow",
    "The Moss-Covered Log",
    "The Wild Strawberry",
    "The Water Hyacinth",
    "The Giant Lily",
    "The Fern Grotto",
    "The Jasmine Climber",
    "The Corn Field",
    "The Baobab Tree",
    "The Climbing Ivy",
  ],
  space: [
    "Planet Saturn's Rings",
    "The Brave Astronaut",
    "Moon Landing",
    "A Black Hole",
    "The Comet's Tail",
    "The Galaxy Spiral",
    "Space Station Orbit",
    "Mars Rover Adventure",
    "Star Constellation",
    "Shooting Stars",
    "The Nebula Cloud",
    "A Close-Up Sun",
    "The Milky Way",
    "Alien Planet",
    "Rocket Launch Countdown",
    "Jupiter's Storm",
    "The Asteroid Belt",
    "Venus in the Night Sky",
    "The Space Telescope",
    "A Lunar Eclipse",
    "The International Space Station",
    "The Distant Exoplanet",
    "The Space Shuttle Landing",
    "Uranus and its Moons",
    "The Supernova Explosion",
    "The Cosmic Web",
    "Neptune's Great Dark Spot",
    "The Dwarf Planet Pluto",
    "The Solar Flare",
    "The Space Probe",
    "The Binary Star System",
    "The Pulsar",
    "The Red Dwarf Star",
    "The Space Colony",
    "The Gravity Assist Maneuver",
    "The Alien Spacecraft",
    "The Planet Formation",
    "The Galaxy Collision",
    "The Cosmic Dust Cloud",
    "The Wormhole",
    "The Space Robot",
    "The Moonbase",
  ],
  ocean: [
    "Jumping Dolphin",
    "Giant Octopus",
    "Coral Reef World",
    "Clownfish Family",
    "Sea Turtle Journey",
    "The Blue Whale",
    "Starfish on Sand",
    "Friendly Seahorse",
    "Jellyfish Glow",
    "Great White Shark",
    "Hermit Crab Home",
    "Red Lobster",
    "Manta Ray Flight",
    "Narwhal's Horn",
    "Underwater Cave",
    "The Anglerfish",
    "The Puffer Fish",
    "The Sea Dragon",
    "The Orca Pod",
    "The Hammerhead Shark",
    "The Sea Otter",
    "The Giant Clam",
    "The Bioluminescent Bay",
    "The Pelican",
    "The Tide Pool",
    "The Seagull",
    "The Moray Eel",
    "The Manatee",
    "The Beluga Whale",
    "The Sea Anemone",
    "The Cuttlefish",
    "The Sunfish",
    "The Sperm Whale",
    "The Mantis Shrimp",
    "The Sea Lion",
    "The Penguin Colony",
    "The Albatross",
    "The Tide Coming In",
    "The Underwater Volcano",
    "The Shipwreck",
    "The Pearl Oyster",
    "The Electric Ray",
  ],
  dinosaurs: [
    "Mighty T-Rex",
    "Triceratops Charge",
    "Tall Brachiosaurus",
    "Speedy Velociraptor",
    "Flying Pterodactyl",
    "Spiked Stegosaurus",
    "Armored Ankylosaurus",
    "Long Diplodocus",
    "Giant Spinosaurus",
    "Crested Parasaurolophus",
    "Head-Butting Pachycephalosaurus",
    "Iguanodon Grazing",
    "Gentle Brontosaurus",
    "Roaring Allosaurus",
    "Baby Dinosaur Hatching",
    "Mosasaurus Leaping",
    "Gallimimus Running",
    "Carnotaurus Charging",
    "Therizinosaurus Reaching",
    "Compysognathus Darting",
    "Dilophosaurus Roaring",
    "Eoraptor Prowling",
    "Edmontosaurus Grazing",
    "Maiasaura Nesting",
    "Hypsilophodon Leaping",
    "Kentrosaurus Defending",
    "Amargasaurus Eating",
    "Ceratosaurus Hunting",
    "Herrerasaurus Stalking",
    "Ouranosaurus Resting",
    "Deinonychus Pouncing",
    "Sauroposeidon Stretching",
    "Megaraptor Jumping",
    "Argentinosaurus Walking",
    "Carcharodontosaurus Roaring",
    "Styracosaurus Charging",
    "Pachyrhinosaurus Running",
    "Protoceratops Guarding Eggs",
    "Lambeosaurus Calling",
    "Thescelosaurus Hiding",
    "Coelophysis Leaping",
    "Plateosaurus Grazing",
  ],
  bugs: [
    "Buzzing Honeybee",
    "Spotty Ladybug",
    "Darting Dragonfly",
    "Leaping Grasshopper",
    "Fuzzy Caterpillar",
    "Butterfly Lifecycle",
    "Praying Mantis",
    "Glowing Firefly",
    "Stag Beetle",
    "Spider Web Art",
    "Busy Ant Colony",
    "Garden Snail",
    "Curled Centipede",
    "Night Moth",
    "Striped Stick Insect",
    "Dung Beetle Rolling",
    "Tiger Beetle Racing",
    "Water Strider Gliding",
    "Atlas Moth Wings",
    "Goliath Beetle Climbing",
    "Orchid Mantis Hiding",
    "Leaf Cutter Ant Working",
    "Bombardier Beetle Defending",
    "Velvet Ant Walking",
    "Assassin Bug Hunting",
    "Jewel Wasp Nest",
    "Cicada Singing",
    "Giant Water Bug Swimming",
    "Rhinoceros Beetle Fighting",
    "Harlequin Bug",
    "Luna Moth Flying",
    "Hawk Moth Hovering",
    "Damselfly Resting",
    "Bark Beetle Carving",
    "Ground Beetle Running",
    "Diving Beetle Underwater",
    "Scorpion Fly Gliding",
    "Earwig Caring for Eggs",
    "Gall Wasp",
    "Walking Leaf Camouflage",
    "Thorn Bug on Stem",
    "Net-Winged Beetle",
  ],
  fairytales: [
    "Cinderella's Coach",
    "Little Red Riding Hood",
    "Sleeping Beauty",
    "Jack and the Beanstalk",
    "Hansel and Gretel",
    "Snow White's Cottage",
    "Rapunzel's Tower",
    "The Frog Prince",
    "Goldilocks and Bears",
    "Pinocchio's Adventure",
    "The Three Little Pigs",
    "Beauty and the Beast",
    "Tiny Thumbelina",
    "The Ugly Duckling",
    "The Little Mermaid",
    "Puss in Boots",
    "Rumpelstiltskin Spinning",
    "The Pied Piper",
    "Tom Thumb",
    "Ali Baba's Cave",
    "Sinbad the Sailor",
    "The Wild Swans",
    "Bluebeard's Castle",
    "Donkeyskin",
    "The Red Shoes",
    "The Snow Queen",
    "The Tin Soldier",
    "The Little Match Girl",
    "The Happy Prince",
    "The Selfish Giant",
    "East of the Sun West of the Moon",
    "Baba Yaga's Hut",
    "The Firebird",
    "Vasilisa the Beautiful",
    "The Magic Ring",
    "The Six Swans",
    "Allerleirauh",
    "The Goose Girl",
    "One Eye Two Eyes Three Eyes",
    "The Twelve Dancing Princesses",
    "The Three Feathers",
    "The Water of Life",
  ],
};

// ─── Reference Emojis ──────────────────────────────────────────────────────────

const SUBJECT_EMOJIS: Record<string, string[]> = {
  animals: [
    "🦁",
    "🐘",
    "🦋",
    "🦉",
    "🐻",
    "🐰",
    "🦒",
    "🐠",
    "🐯",
    "🐱",
    "🦅",
    "🐒",
    "🦌",
    "🦜",
    "🦊",
    "🦓",
    "🐧",
    "🐆",
    "🦛",
    "🐊",
    "🐘",
    "🦭",
    "🦜",
    "🦍",
    "🦚",
    "🦭",
    "🐨",
    "🐾",
    "🦦",
    "🐼",
    "🦏",
    "🐆",
    "🦜",
    "🦬",
    "🐺",
    "🦎",
    "🦙",
    "🐟",
    "🦔",
    "🐦",
    "🐁",
    "🐕",
  ],
  vehicles: [
    "🏎️",
    "🚀",
    "🚌",
    "🚂",
    "⛵",
    "🚒",
    "✈️",
    "🚢",
    "🏗️",
    "🎈",
    "🚓",
    "🚛",
    "🚲",
    "🚁",
    "🛳️",
    "🚛",
    "🚤",
    "🚧",
    "🚜",
    "🛺",
    "🛥️",
    "🚗",
    "🏎️",
    "🛢️",
    "🚛",
    "⚡",
    "🚧",
    "🚚",
    "⛴️",
    "🪂",
    "🚁",
    "✈️",
    "🚡",
    "🚠",
    "🚝",
    "🛵",
    "🌕",
    "🏁",
    "❄️",
    "⛵",
    "🏄",
    "🛸",
  ],
  nature: [
    "🌸",
    "☀️",
    "🍂",
    "❄️",
    "🌳",
    "🌈",
    "🌕",
    "🦋",
    "🌧️",
    "🌲",
    "🌄",
    "🏖️",
    "⭐",
    "🔥",
    "💧",
    "🌊",
    "🏔️",
    "🌵",
    "🌼",
    "⛈️",
    "🌅",
    "🌇",
    "🍁",
    "🏔️",
    "🌊",
    "🌿",
    "💨",
    "🍂",
    "🌸",
    "🌫️",
    "🌴",
    "🏝️",
    "💜",
    "🌿",
    "🧊",
    "🌋",
    "🌈",
    "✨",
    "🎃",
    "🌱",
    "🧊",
    "🌄",
  ],
  fantasy: [
    "🏰",
    "🐉",
    "🌲",
    "👸",
    "🧙",
    "🦄",
    "🌱",
    "🧜",
    "💎",
    "🐴",
    "🪔",
    "🍄",
    "🗺️",
    "⭐",
    "🥚",
    "🪄",
    "⚗️",
    "🪞",
    "🦅",
    "☁️",
    "🌈",
    "🐲",
    "🍄",
    "⚔️",
    "🌿",
    "❄️",
    "🦋",
    "🌙",
    "⌛",
    "🪔",
    "🐍",
    "💨",
    "🌕",
    "💎",
    "🧥",
    "🎵",
    "🚪",
    "🏔️",
    "⭐",
    "📚",
    "🪿",
    "⚡",
  ],
  plants: [
    "🌻",
    "🌹",
    "🌳",
    "🌵",
    "🌿",
    "🌷",
    "🍄",
    "🎋",
    "🪷",
    "🪴",
    "🌸",
    "🍃",
    "🌼",
    "🌲",
    "🪻",
    "🌲",
    "🌳",
    "🪴",
    "🌳",
    "🌺",
    "🌵",
    "🌿",
    "💐",
    "🍁",
    "🌴",
    "🌾",
    "🌿",
    "🌵",
    "🌸",
    "🌵",
    "🍇",
    "🌸",
    "🌿",
    "🍄",
    "🍓",
    "💧",
    "🌺",
    "🌿",
    "🌸",
    "🌽",
    "🌳",
    "🍃",
  ],
  space: [
    "🪐",
    "👨‍🚀",
    "🌕",
    "🕳️",
    "☄️",
    "🌌",
    "🛸",
    "🤖",
    "✨",
    "💫",
    "🌠",
    "☀️",
    "🌌",
    "👽",
    "🚀",
    "🌩️",
    "🌑",
    "⭐",
    "🔭",
    "🌚",
    "🛰️",
    "🌍",
    "🚀",
    "🪐",
    "💥",
    "🌐",
    "🔵",
    "🪐",
    "💡",
    "🛸",
    "⭐",
    "💫",
    "🔴",
    "🏠",
    "🛸",
    "👽",
    "🌍",
    "💫",
    "🌫️",
    "🕳️",
    "🤖",
    "🌕",
  ],
  ocean: [
    "🐬",
    "🐙",
    "🪸",
    "🐟",
    "🐢",
    "🐳",
    "⭐",
    "🐠",
    "🪼",
    "🦈",
    "🦀",
    "🦞",
    "🦁",
    "🦄",
    "🐚",
    "🐟",
    "🐡",
    "🦠",
    "🐬",
    "🦈",
    "🦦",
    "🐚",
    "🌊",
    "🐦",
    "🌊",
    "🐦",
    "🐍",
    "🦭",
    "🐳",
    "🪸",
    "🦑",
    "🐟",
    "🐳",
    "🦐",
    "🦭",
    "🐧",
    "🦤",
    "🌊",
    "🌋",
    "🚢",
    "🦪",
    "⚡",
  ],
  dinosaurs: [
    "🦖",
    "🦕",
    "🦕",
    "🦖",
    "🦕",
    "🦖",
    "🦕",
    "🦕",
    "🦖",
    "🦕",
    "🦖",
    "🦕",
    "🦕",
    "🦖",
    "🥚",
    "🌊",
    "🏃",
    "🦖",
    "🌿",
    "🏃",
    "🦖",
    "🦕",
    "🌿",
    "🥚",
    "🏃",
    "🦕",
    "🌿",
    "🦖",
    "🦕",
    "🌿",
    "🦖",
    "🌿",
    "🦖",
    "🦕",
    "🦖",
    "🦕",
    "🦕",
    "🥚",
    "🦕",
    "🦕",
    "🦕",
    "🌿",
  ],
  bugs: [
    "🐝",
    "🐞",
    "🦗",
    "🦟",
    "🐛",
    "🦋",
    "🦗",
    "🪲",
    "🪲",
    "🕷️",
    "🐜",
    "🐌",
    "🐛",
    "🦋",
    "🦀",
    "🪲",
    "🪲",
    "💧",
    "🦋",
    "🪲",
    "🪲",
    "🐜",
    "🪲",
    "🪲",
    "🪲",
    "🐝",
    "🎵",
    "🐛",
    "🪲",
    "🌈",
    "🦋",
    "🦋",
    "🦟",
    "🪲",
    "🪲",
    "💧",
    "🦋",
    "🥚",
    "🐝",
    "🍃",
    "🌿",
    "🌈",
  ],
  fairytales: [
    "👸",
    "🧺",
    "👸",
    "🌱",
    "🏠",
    "🏠",
    "🏰",
    "🐸",
    "🐻",
    "🤥",
    "🐷",
    "🌹",
    "🌸",
    "🦆",
    "🧜",
    "🥾",
    "🧵",
    "🎶",
    "👶",
    "🏺",
    "⛵",
    "🦢",
    "🏰",
    "👸",
    "👠",
    "❄️",
    "🪖",
    "🔥",
    "💘",
    "🌿",
    "🌊",
    "🏚️",
    "🦅",
    "👸",
    "💍",
    "🪉",
    "🦢",
    "🐐",
    "👁️",
    "💃",
    "🌾",
    "💧",
  ],
};

// ─── Unique Subject Generator ─────────────────────────────────────────────────

const SUBJECT_ADJECTIVES: Record<string, string[]> = {
  animals: [
    "Adventurous",
    "Cheerful",
    "Dazzling",
    "Energetic",
    "Fearless",
    "Graceful",
    "Heroic",
    "Incredible",
    "Joyful",
    "Lively",
    "Mischievous",
    "Noble",
    "Outstanding",
    "Playful",
    "Quirky",
    "Radiant",
    "Sparkling",
    "Timid",
    "Unique",
    "Vibrant",
    "Wondrous",
  ],
  vehicles: [
    "Turbo-Charged",
    "Gleaming",
    "Rusty-but-Trusty",
    "Electric",
    "Supercharged",
    "Vintage",
    "Mighty",
    "Nimble",
    "Roaring",
    "Silent",
    "Speedy",
    "Shiny",
    "Powerful",
    "Tiny",
    "Giant",
    "Colourful",
    "Futuristic",
    "Classic",
    "Wobbly",
    "Zooming",
  ],
  nature: [
    "Misty",
    "Glowing",
    "Hidden",
    "Ancient",
    "Magical",
    "Peaceful",
    "Wild",
    "Sparkling",
    "Golden",
    "Whispering",
    "Frozen",
    "Stormy",
    "Sunny",
    "Enchanted",
    "Secret",
    "Breezy",
    "Shimmering",
    "Lush",
    "Blazing",
    "Icy",
  ],
  fantasy: [
    "Legendary",
    "Mystical",
    "Ancient",
    "Cursed",
    "Blessed",
    "Glowing",
    "Invisible",
    "Mighty",
    "Tiny",
    "Eternal",
    "Lost",
    "Forgotten",
    "Awakened",
    "Enchanted",
    "Dreaming",
    "Fearless",
    "Hidden",
    "Sacred",
    "Shimmering",
    "Timeless",
  ],
  plants: [
    "Towering",
    "Tiny",
    "Rare",
    "Magical",
    "Ancient",
    "Glowing",
    "Fragrant",
    "Thorny",
    "Delicate",
    "Colourful",
    "Swaying",
    "Climbing",
    "Floating",
    "Whispering",
    "Blooming",
    "Twisted",
    "Majestic",
    "Miniature",
    "Vibrant",
    "Aromatic",
  ],
  space: [
    "Distant",
    "Glowing",
    "Ancient",
    "Mysterious",
    "Enormous",
    "Tiny",
    "Spinning",
    "Exploding",
    "Travelling",
    "Hidden",
    "Floating",
    "Orbiting",
    "Alien",
    "Cosmic",
    "Legendary",
    "Shimmering",
    "Frozen",
    "Burning",
    "Colliding",
    "Drifting",
  ],
  ocean: [
    "Deep-Sea",
    "Glowing",
    "Massive",
    "Tiny",
    "Mysterious",
    "Ancient",
    "Speedy",
    "Gentle",
    "Fierce",
    "Colourful",
    "Hidden",
    "Rare",
    "Friendly",
    "Sleeping",
    "Dancing",
    "Leaping",
    "Clever",
    "Curious",
    "Sparkling",
    "Electric",
  ],
  dinosaurs: [
    "Fierce",
    "Tiny",
    "Gigantic",
    "Swift",
    "Armoured",
    "Feathered",
    "Crested",
    "Horned",
    "Spiky",
    "Long-Necked",
    "Short-Armed",
    "Sharp-Clawed",
    "Roaring",
    "Charging",
    "Nesting",
    "Sleeping",
    "Leaping",
    "Growling",
    "Stomping",
    "Hissing",
  ],
  bugs: [
    "Glowing",
    "Striped",
    "Spotted",
    "Fuzzy",
    "Tiny",
    "Giant",
    "Colourful",
    "Camouflaged",
    "Swift",
    "Slow",
    "Noisy",
    "Silent",
    "Shiny",
    "Spiky",
    "Transparent",
    "Rare",
    "Common",
    "Busy",
    "Lazy",
    "Curious",
  ],
  fairytales: [
    "Enchanted",
    "Brave",
    "Lost",
    "Magical",
    "Forgotten",
    "Ancient",
    "Cursed",
    "Wicked",
    "Helpful",
    "Tiny",
    "Giant",
    "Hidden",
    "Sleeping",
    "Talking",
    "Shining",
    "Disguised",
    "Singing",
    "Dancing",
    "Flying",
    "Laughing",
  ],
};

/**
 * Return exactly `count` unique subjects for the given theme.
 * If the pool runs out, synthesises extras: "Adjective + BaseSubject (Variant N)".
 */
export function getUniqueSubjectsForBook(
  theme: string,
  count: number,
): string[] {
  const pool = [...(THEME_SUBJECTS[theme as string] ?? THEME_SUBJECTS.animals)];
  // Shuffle for variety
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  if (pool.length >= count) return pool.slice(0, count);

  // Need extras — synthesise
  const adjectives =
    SUBJECT_ADJECTIVES[theme as string] ?? SUBJECT_ADJECTIVES.animals;
  const base = THEME_SUBJECTS[theme as string] ?? THEME_SUBJECTS.animals;
  const result = [...pool];
  let extra = 0;
  while (result.length < count) {
    const adj = adjectives[extra % adjectives.length];
    const subject = base[extra % base.length];
    const candidate = `${adj} ${subject} (Variant ${Math.floor(extra / base.length) + 2})`;
    if (!result.includes(candidate)) result.push(candidate);
    extra++;
  }
  return result;
}

function getStory(theme: string, subjectIndex: number): string {
  const stories = STORIES[theme] ?? STORIES.animals;
  return stories[subjectIndex % stories.length];
}

function getSubjectEmoji(theme: string, subjectIndex: number): string {
  const emojis = SUBJECT_EMOJIS[theme] ?? SUBJECT_EMOJIS.animals;
  return emojis[subjectIndex % emojis.length];
}

function getSeriesLabel(theme: string): string {
  return SERIES_LABELS[theme] ?? "LITTLE ARTIST'S COLORING QUEST";
}

function getThemeColors(theme: string): Array<{ name: string; hex: string }> {
  return THEME_COLORS[theme] ?? THEME_COLORS.animals;
}

function generatePageTitle(
  subject: string,
  pageType: BookPage["type"],
): string {
  if (pageType === "coloring") {
    // Extract first-name portion for title
    const firstName = subject.split(" ")[0];
    const adventures = [
      `${firstName}'s Fantastic Adventure`,
      `${firstName}'s Magical Discovery`,
      `${firstName}'s Big Colorful Day`,
      `${firstName}'s Golden Sunshine Day`,
      `${firstName}'s Wonderful Journey`,
    ];
    // Deterministic pick based on string length
    return adventures[subject.length % adventures.length];
  }
  return subject;
}

function getInstruction(
  pageType: BookPage["type"],
  instructionLength: number,
  theme: string,
  subject: string,
): string {
  if (instructionLength <= 3) {
    const short: Record<BookPage["type"], string> = {
      cover: "My Book!",
      coloring: "Color me!",
      tracing: "Trace me!",
      puzzle: "Solve it!",
      certificate: "You did it!",
      stepByStep: "Draw along!",
      shading: "Shade it!",
    };
    return short[pageType];
  }
  if (instructionLength <= 12) {
    const medium: Record<BookPage["type"], string> = {
      cover: `Welcome to your ${theme} coloring book!`,
      coloring: `Use your brightest crayons to bring ${subject} to life!`,
      tracing: "Trace the dotted lines carefully with your pencil!",
      puzzle: "Can you solve this fun puzzle?",
      certificate: "Congratulations! You finished your coloring book!",
      stepByStep: "Follow the steps to draw your picture!",
      shading: "Practice shading from light to dark!",
    };
    return medium[pageType];
  }
  if (instructionLength <= 30) {
    const long: Record<BookPage["type"], string> = {
      cover: `Welcome to your ${theme} coloring book! Grab your crayons and let your imagination run wild.`,
      coloring: `Use your brightest crayons to color ${subject}! Try mixing colors to create something truly amazing.`,
      tracing:
        "Carefully trace the dotted lines to complete the drawing. Use a pencil first, then go over with pen.",
      puzzle:
        "Complete this puzzle by filling in the blanks. Take your time and think carefully!",
      certificate:
        "Congratulations on completing your coloring book! You showed amazing creativity and patience.",
      stepByStep:
        "Follow each numbered step in order to complete the drawing. Don't skip any steps!",
      shading:
        "Use your pencil to create light and dark shading effects. Press harder for darker areas.",
    };
    return long[pageType];
  }
  const advanced: Record<BookPage["type"], string> = {
    cover: `Welcome to your ${theme} coloring book. This book has been specially designed with age-appropriate illustrations to develop your artistic skills.`,
    coloring: `Illustrate ${subject} using a range of colors to create depth and visual interest. Consider using complementary colors and varying pressure.`,
    tracing:
      "Carefully trace the provided outlines to develop muscle memory and line control. Focus on maintaining consistent pressure throughout.",
    puzzle:
      "Complete this puzzle challenge by applying logical reasoning. Each element has been carefully placed to test your problem-solving abilities.",
    certificate:
      "This certificate is awarded in recognition of your dedication and creativity in completing this coloring book.",
    stepByStep:
      "Follow the structured step-by-step guide to construct this illustration. Each step builds upon the previous, developing fundamental drawing skills.",
    shading:
      "Apply graduated shading techniques to create three-dimensional form and depth. Begin with light hatching and gradually increase density.",
  };
  return advanced[pageType];
}

export function getDefaultAgeRules(age: bigint): AgeRules {
  const n = Number(age);
  if (n <= 2) {
    return {
      layoutDensity: 0.3,
      complexity: 1n,
      borderStyle: "thick_playful",
      puzzleType: "none",
      instructionLength: 3n,
      lineThickness: 6,
      shadingLevel: 0n,
      fontSize: 26n,
    };
  }
  if (n <= 4) {
    return {
      layoutDensity: 0.4,
      complexity: 2n,
      borderStyle: "thick_playful",
      puzzleType: "basic",
      instructionLength: 10n,
      lineThickness: 4.5,
      shadingLevel: 0n,
      fontSize: 22n,
    };
  }
  if (n <= 6) {
    return {
      layoutDensity: 0.55,
      complexity: 3n,
      borderStyle: "themed",
      puzzleType: "medium",
      instructionLength: 20n,
      lineThickness: 3,
      shadingLevel: 1n,
      fontSize: 18n,
    };
  }
  if (n <= 9) {
    return {
      layoutDensity: 0.65,
      complexity: 4n,
      borderStyle: "themed",
      puzzleType: "structured",
      instructionLength: 30n,
      lineThickness: 2,
      shadingLevel: 2n,
      fontSize: 16n,
    };
  }
  if (n <= 12) {
    return {
      layoutDensity: 0.75,
      complexity: 5n,
      borderStyle: "minimal",
      puzzleType: "advanced",
      instructionLength: 50n,
      lineThickness: 1.5,
      shadingLevel: 2n,
      fontSize: 14n,
    };
  }
  return {
    layoutDensity: 0.85,
    complexity: 6n,
    borderStyle: "minimal",
    puzzleType: "advanced",
    instructionLength: 80n,
    lineThickness: 1,
    shadingLevel: 3n,
    fontSize: 13n,
  };
}

export function generateBook(
  state: WizardState,
  ageRules: AgeRules | null,
  selectedBorder?: string,
): GeneratedBook {
  const rules =
    ageRules ??
    getDefaultAgeRules(state.selectedAge !== null ? state.selectedAge : 5n);

  const themeId = state.selectedTheme ?? "animals";
  const themeOption = THEME_OPTIONS.find((t) => t.id === themeId);
  const themeLabel = themeOption?.label ?? String(themeId);
  const themeEmoji = themeOption?.emoji ?? "🎨";

  const ageTier = state.selectedAgeTier;
  const ageLabel = ageTier?.label ?? "All Ages";

  const title =
    state.bookTitle ||
    `${themeLabel} Coloring Book${state.childName ? ` for ${state.childName}` : ""}`;

  const activities: string[] = [];
  if (state.activityCreativeChallenge) activities.push("Creative Challenges");
  if (state.activityColorByNumber) activities.push("Color-by-Number");
  if (state.activityStepByStep) activities.push("Step-by-Step Drawing");
  if (state.activityShading) activities.push("Shading Exercises");

  const borderStyle = selectedBorder ?? state.selectedBorder ?? "plain_thick";
  const instructionLen = Number(rules.instructionLength);
  // Pre-build a list of EXACTLY totalPages unique subjects so no page ever repeats
  const totalPages = state.pageCount;
  // Pre-build a list of EXACTLY totalPages unique subjects so no page ever repeats
  const uniqueSubjects = getUniqueSubjectsForBook(
    themeId as string,
    totalPages + 5,
  );
  const pages: BookPage[] = [];
  let pageNum = 1;

  // Cover page — uses subject index 0
  pages.push({
    index: 0,
    type: "cover",
    title: title,
    instructions: getInstruction("cover", instructionLen, themeLabel, title),
    pageNumber: pageNum++,
    seriesLabel: getSeriesLabel(themeId as string),
    borderStyle,
  });

  const activityPagesPerType = 3;
  let activityPageCount = 0;
  if (state.activityStepByStep) activityPageCount += activityPagesPerType;
  if (state.activityShading) activityPageCount += activityPagesPerType;
  if (state.activityColorByNumber) activityPageCount += activityPagesPerType;
  if (state.activityCreativeChallenge)
    activityPageCount += activityPagesPerType;

  const puzzlePages = state.includePuzzles
    ? Math.max(1, Math.round(totalPages * 0.2))
    : 0;
  const tracingPages = state.includeTracing
    ? Math.max(1, Math.round(totalPages * 0.15))
    : 0;
  const certificatePages = state.includeCertificate ? 1 : 0;

  const usedPages =
    1 + puzzlePages + tracingPages + activityPageCount + certificatePages;
  const coloringPageCount = Math.max(1, totalPages - usedPages);

  const contentBlocks: Array<{ type: BookPage["type"]; count: number }> = [
    { type: "coloring", count: coloringPageCount },
    ...(puzzlePages > 0
      ? [{ type: "puzzle" as const, count: puzzlePages }]
      : []),
    ...(tracingPages > 0
      ? [{ type: "tracing" as const, count: tracingPages }]
      : []),
    ...(state.activityStepByStep
      ? [{ type: "stepByStep" as const, count: activityPagesPerType }]
      : []),
    ...(state.activityShading
      ? [{ type: "shading" as const, count: activityPagesPerType }]
      : []),
    ...(state.activityColorByNumber
      ? [{ type: "coloring" as const, count: activityPagesPerType }]
      : []),
    ...(state.activityCreativeChallenge
      ? [{ type: "coloring" as const, count: activityPagesPerType }]
      : []),
  ];

  const allContentPages: Array<BookPage["type"]> = [];
  for (const block of contentBlocks) {
    for (let i = 0; i < block.count; i++) {
      allContentPages.push(block.type);
    }
  }

  const shuffled = interleave(allContentPages);

  // Global counter starts at 1 (cover used index 0)
  let globalCounter = 1;

  for (const pageType of shuffled) {
    const subjectListIdx = globalCounter % uniqueSubjects.length;
    globalCounter++;

    const subject = uniqueSubjects[subjectListIdx];
    const currentSubjectIdx = subjectListIdx;

    let pageTitle = "";
    if (pageType === "cover") {
      pageTitle = title;
    } else if (pageType === "coloring") {
      pageTitle = generatePageTitle(subject, "coloring").toUpperCase();
    } else if (pageType === "tracing") {
      pageTitle = `Trace ${subject}`;
    } else if (pageType === "puzzle") {
      pageTitle = `${themeLabel} Puzzle`;
    } else if (pageType === "stepByStep") {
      pageTitle = `Draw ${subject} Step by Step`;
    } else if (pageType === "shading") {
      pageTitle = `Shading: ${subject}`;
    } else if (pageType === "certificate") {
      pageTitle = "Certificate of Achievement";
    }

    const page: BookPage = {
      index: pages.length,
      type: pageType,
      title: pageTitle,
      instructions: getInstruction(
        pageType,
        instructionLen,
        themeLabel,
        subject,
      ),
      pageNumber: pageNum++,
      subjectIndex: currentSubjectIdx,
      borderStyle,
    };

    // Add rich metadata for coloring pages
    if (pageType === "coloring") {
      page.story = getStory(themeId as string, currentSubjectIdx);
      page.colors = getThemeColors(themeId as string);
      page.seriesLabel = getSeriesLabel(themeId as string);
      page.referenceLabel = subject;
      page.referenceEmoji = getSubjectEmoji(
        themeId as string,
        currentSubjectIdx,
      );
    }

    pages.push(page);
  }

  // Certificate is always last if enabled
  if (state.includeCertificate) {
    pages.push({
      index: pages.length,
      type: "certificate",
      title: "Certificate of Achievement",
      instructions: getInstruction(
        "certificate",
        instructionLen,
        themeLabel,
        state.childName || "Young Artist",
      ),
      pageNumber: pageNum++,
      borderStyle,
    });
  }

  return {
    metadata: {
      title,
      childName: state.childName,
      theme: themeLabel,
      themeEmoji,
      ageLabel,
      printFormat:
        state.printFormat === "a4"
          ? "A4"
          : state.printFormat === "usLetter"
            ? "US Letter"
            : String(state.printFormat),
      pageCount: pages.length,
      dedication: state.dedication,
      teacherName: state.teacherName,
      lineThickness: rules.lineThickness,
      fontSize: Number(rules.fontSize),
      complexity: Number(rules.complexity),
      borderStyle,
      activities,
      generatedAt: new Date().toISOString(),
    },
    pages,
  };
}

// Interleave an array so different types are spread out
function interleave<T>(arr: T[]): T[] {
  if (arr.length <= 1) return arr;

  const counts = new Map<T, number>();
  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  const result: T[] = [];
  const remaining = new Map(sorted);
  const total = arr.length;

  for (let i = 0; i < total; i++) {
    const lastItem = result[result.length - 1];
    let chosen: T | null = null;

    for (const [item, count] of [...remaining.entries()].sort(
      (a, b) => b[1] - a[1],
    )) {
      if (count > 0 && item !== lastItem) {
        chosen = item;
        break;
      }
    }

    if (chosen === null) {
      for (const [item, count] of remaining.entries()) {
        if (count > 0) {
          chosen = item;
          break;
        }
      }
    }

    if (chosen !== null) {
      result.push(chosen);
      remaining.set(chosen, (remaining.get(chosen) ?? 1) - 1);
      if (remaining.get(chosen) === 0) {
        remaining.delete(chosen);
      }
    }
  }

  return result;
}
