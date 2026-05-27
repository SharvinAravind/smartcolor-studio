// diversityMemory.ts
// Tracks last N used poses/compositions/environments across sessions
// to prevent repetition in DALL-E prompt generation.

const MEMORY_KEY = "smartcolor_diversity_memory";
const MAX_MEMORY = 5;

export interface DiversityMemoryData {
  poses: string[];
  compositions: string[];
  environments: string[];
}

function load(): DiversityMemoryData {
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (raw) return JSON.parse(raw) as DiversityMemoryData;
  } catch {
    /* ignore */
  }
  return { poses: [], compositions: [], environments: [] };
}

function save(data: DiversityMemoryData): void {
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

export function getMemory(): DiversityMemoryData {
  return load();
}

export function recordGeneration(
  pose: string,
  composition: string,
  environment: string,
): void {
  const mem = load();
  const addUnique = (arr: string[], val: string) => {
    const filtered = arr.filter((v) => v !== val);
    return [val, ...filtered].slice(0, MAX_MEMORY);
  };
  save({
    poses: addUnique(mem.poses, pose),
    compositions: addUnique(mem.compositions, composition),
    environments: addUnique(mem.environments, environment),
  });
}

export function buildExclusionHint(mem: DiversityMemoryData): string {
  const parts: string[] = [];
  if (mem.poses.length > 0)
    parts.push(`DO NOT use these poses: ${mem.poses.join(", ")}`);
  if (mem.compositions.length > 0)
    parts.push(`DO NOT use these compositions: ${mem.compositions.join(", ")}`);
  if (mem.environments.length > 0)
    parts.push(`DO NOT use these environments: ${mem.environments.join(", ")}`);
  return parts.join(". ");
}
