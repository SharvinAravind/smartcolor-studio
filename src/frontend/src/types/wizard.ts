import type { AgeRules, PrintFormat } from "../backend.d";

export interface AgeTier {
  id: number;
  label: string;
  age: bigint;
  emoji: string;
  descriptor: string;
  colorClass: string;
  bgClass: string;
}

export interface ThemeOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
  colorClass: string;
  bgClass: string;
}

export interface WizardState {
  selectedAge: bigint | null;
  selectedAgeTier: AgeTier | null;
  selectedTheme: string | null;
  pageCount: number;
  includePuzzles: boolean;
  includeTracing: boolean;
  includeCertificate: boolean;
  printFormat: PrintFormat;
  ageRules: AgeRules | null;
  selectedBorder: string;
  // Personalization
  bookTitle: string;
  childName: string;
  teacherName: string;
  dedication: string;
  specialInstructions: string;
  // Learning activities
  activityStepByStep: boolean;
  activityShading: boolean;
  activityCreativeChallenge: boolean;
  activityColorByNumber: boolean;
}

export type Screen = "wizard" | "library";
