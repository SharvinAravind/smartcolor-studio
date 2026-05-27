import { PrintFormat } from "../types/book";
import type { AgeTier, ThemeOption } from "../types/wizard";

export const AGE_TIERS: AgeTier[] = [
  {
    id: 1,
    label: "Ages 1–2",
    age: 1n,
    emoji: "🐣",
    descriptor: "First shapes",
    colorClass: "text-rose-600",
    bgClass: "bg-rose-50 hover:bg-rose-100",
  },
  {
    id: 2,
    label: "Ages 3–4",
    age: 3n,
    emoji: "🌸",
    descriptor: "Simple objects",
    colorClass: "text-orange-600",
    bgClass: "bg-orange-50 hover:bg-orange-100",
  },
  {
    id: 3,
    label: "Ages 5–6",
    age: 5n,
    emoji: "🦋",
    descriptor: "Fun scenes",
    colorClass: "text-amber-600",
    bgClass: "bg-amber-50 hover:bg-amber-100",
  },
  {
    id: 4,
    label: "Ages 7–9",
    age: 8n,
    emoji: "🐉",
    descriptor: "Detailed scenes",
    colorClass: "text-green-600",
    bgClass: "bg-green-50 hover:bg-green-100",
  },
  {
    id: 5,
    label: "Ages 10–12",
    age: 11n,
    emoji: "🚀",
    descriptor: "Creative challenges",
    colorClass: "text-teal-600",
    bgClass: "bg-teal-50 hover:bg-teal-100",
  },
  {
    id: 6,
    label: "Ages 13–15",
    age: 14n,
    emoji: "🎨",
    descriptor: "Realistic structures",
    colorClass: "text-indigo-600",
    bgClass: "bg-indigo-50 hover:bg-indigo-100",
  },
];

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "animals",
    label: "Animals",
    emoji: "🐾",
    description: "Wildlife & furry friends",
    colorClass: "text-emerald-700",
    bgClass: "bg-emerald-50 hover:bg-emerald-100",
  },
  {
    id: "vehicles",
    label: "Vehicles",
    emoji: "🚗",
    description: "Cars, planes & rockets",
    colorClass: "text-blue-700",
    bgClass: "bg-blue-50 hover:bg-blue-100",
  },
  {
    id: "nature",
    label: "Nature",
    emoji: "🍃",
    description: "Landscapes & seasons",
    colorClass: "text-green-700",
    bgClass: "bg-green-50 hover:bg-green-100",
  },
  {
    id: "fantasy",
    label: "Fantasy",
    emoji: "✨",
    description: "Magic & fairy tales",
    colorClass: "text-purple-700",
    bgClass: "bg-purple-50 hover:bg-purple-100",
  },
  {
    id: "plants",
    label: "Plants",
    emoji: "🌿",
    description: "Flowers, trees & gardens",
    colorClass: "text-lime-700",
    bgClass: "bg-lime-50 hover:bg-lime-100",
  },
  {
    id: "space",
    label: "Space",
    emoji: "🚀",
    description: "Planets & cosmos",
    colorClass: "text-indigo-700",
    bgClass: "bg-indigo-50 hover:bg-indigo-100",
  },
  {
    id: "ocean",
    label: "Ocean",
    emoji: "🌊",
    description: "Marine & underwater",
    colorClass: "text-cyan-700",
    bgClass: "bg-cyan-50 hover:bg-cyan-100",
  },
  {
    id: "dinosaurs",
    label: "Dinosaurs",
    emoji: "🦕",
    description: "Prehistoric creatures",
    colorClass: "text-teal-700",
    bgClass: "bg-teal-50 hover:bg-teal-100",
  },
  {
    id: "bugs",
    label: "Bugs & Insects",
    emoji: "🐛",
    description: "Bugs & crawling creatures",
    colorClass: "text-yellow-700",
    bgClass: "bg-yellow-50 hover:bg-yellow-100",
  },
  {
    id: "fairytales",
    label: "Fairy Tales",
    emoji: "📖",
    description: "Storybook characters",
    colorClass: "text-rose-700",
    bgClass: "bg-rose-50 hover:bg-rose-100",
  },
];

export const BORDER_STYLES = [
  { id: "plain_thin", label: "Plain Thin", preview: "thin solid" },
  { id: "plain_thick", label: "Plain Thick", preview: "thick solid" },
  { id: "dotted", label: "Dotted", preview: "dotted" },
  { id: "dashed", label: "Dashed", preview: "dashed" },
  { id: "double_line", label: "Double Line", preview: "double" },
  { id: "stars", label: "Stars", preview: "stars" },
  { id: "hearts", label: "Hearts", preview: "hearts" },
  { id: "polka_dots", label: "Polka Dots", preview: "polka" },
  { id: "zigzag", label: "Zigzag", preview: "zigzag" },
  { id: "scalloped", label: "Scalloped Waves", preview: "scalloped" },
  { id: "flowers", label: "Flowers", preview: "flowers" },
  { id: "bumps", label: "Playful Bumps", preview: "bumps" },
];

export const PAGE_COUNT_OPTIONS = [40, 60, 100] as const;

export const PRINT_FORMAT_OPTIONS = [
  {
    id: PrintFormat.usLetter,
    label: "US Letter",
    subtitle: "8.5 × 11 in",
    description: "Standard US/Canada format",
    aspect: "portrait-letter",
  },
  {
    id: PrintFormat.a4,
    label: "A4",
    subtitle: "210 × 297 mm",
    description: "Standard international format",
    aspect: "portrait-a4",
  },
] as const;

export const COMPLEXITY_LABELS: Record<number, string> = {
  1: "Simple",
  2: "Easy",
  3: "Medium",
  4: "Detailed",
  5: "Complex",
  6: "Advanced",
};

export const SHADING_LABELS: Record<number, string> = {
  0: "None",
  1: "Intro",
  2: "Required",
  3: "Advanced",
};
