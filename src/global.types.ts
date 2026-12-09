export type TDifficulty = "Normal" | "Nightmare" | "Hell";
export const DIFFICULTIES: TDifficulty[] = ["Normal", "Nightmare", "Hell"];

export type TClasses = 'Amazon' | 'Assassin' | 'Barbarian' | 'Druid' | 'Necromancer' | 'Paladin' | 'Sorceress' | 'Warlock';
export const CLASSES: TClasses[] = ['Amazon', 'Assassin', 'Barbarian', 'Druid', 'Necromancer', 'Paladin', 'Sorceress', 'Warlock'];

export const SECTION_IDS = {
  overview: 'overview',
  runes: 'runes',
  breakpoints: 'breakpoints',
  items: 'items',
} as const;