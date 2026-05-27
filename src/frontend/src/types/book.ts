// Types for the SmartColor Studio book generation system

export enum PrintFormat {
  a4 = "a4",
  usLetter = "usLetter",
}

export interface AgeRules {
  layoutDensity: number;
  complexity: bigint;
  borderStyle: string;
  puzzleType: string;
  instructionLength: bigint;
  lineThickness: number;
  shadingLevel: bigint;
  fontSize: bigint;
}

export interface BookConfig {
  id: bigint;
  age: bigint;
  theme: string;
  pageCount: bigint;
  includePuzzles: boolean;
  includeTracing: boolean;
  includeCertificate: boolean;
  printFormat: PrintFormat;
  createdAt: bigint;
}

export type Theme = string;
