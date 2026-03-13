import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookConfig {
    id: bigint;
    age: bigint;
    theme: Theme;
    printFormat: PrintFormat;
    userId: Principal;
    includeTracing: boolean;
    includePuzzles: boolean;
    includeCertificate: boolean;
    pageCount: bigint;
}
export interface UserProfile {
    name: string;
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
export enum PrintFormat {
    a4 = "a4",
    a5 = "a5",
    pdf = "pdf",
    european = "european",
    usLetter = "usLetter"
}
export enum Theme {
    vehicles = "vehicles",
    seasons = "seasons",
    animals = "animals",
    fairyTales = "fairyTales"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    computeAgeRules(age: bigint): Promise<AgeRules>;
    createBookConfig(age: bigint, theme: Theme, pageCount: bigint, includePuzzles: boolean, includeTracing: boolean, includeCertificate: boolean, printFormat: PrintFormat): Promise<BookConfig>;
    getAllConfigs(): Promise<Array<BookConfig>>;
    getBookConfig(id: bigint): Promise<BookConfig>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
