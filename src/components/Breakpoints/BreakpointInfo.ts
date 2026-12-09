import type { TClasses } from "global.types";

export interface IFCRDetails {
  fasterCastRate: number;
  castFrames: number;
  actionFlags: number;
};

export interface IHRRDetails {
  fasterHitRecovery: number;
  hitRecoveryFrames: number;
};

export interface IBRDetails {
  fasterBlockRate: number;
  blockFrames: number;
};

interface ITableDetails<T extends IFCRDetails | IHRRDetails | IBRDetails> {
  title?: string;
  info: T[];
};

export interface IClassDetails {
  name: TClasses;
  FCRTables: ITableDetails<IFCRDetails>[];
  HRRTables: ITableDetails<IHRRDetails>[];
  BRTables: ITableDetails<IBRDetails>[];
};

// Source: https://maxroll.gg/d2/resources/breakpoints-animations and https://maxroll.gg/d2/resources/warlock-overview#breakpoints-header
export const classBreakpoints: IClassDetails[] = [
  {
    name: "Amazon",
    FCRTables: [
      {
        title: "Using a Bow",
        info: [
          { fasterCastRate: 0, castFrames: 19, actionFlags: 10 },
          { fasterCastRate: 7, castFrames: 18, actionFlags: 10 },
          { fasterCastRate: 14, castFrames: 17, actionFlags: 9 },
          { fasterCastRate: 22, castFrames: 16, actionFlags: 9 },
          { fasterCastRate: 32, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 48, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 68, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 99, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 152, castFrames: 11, actionFlags: 6 },
        ],
      },
      {
        title: "Crossbow or Two-Handed-Swords",
        info: [
          { fasterCastRate: 0, castFrames: 19, actionFlags: 12 },
          { fasterCastRate: 7, castFrames: 18, actionFlags: 12 },
          { fasterCastRate: 11, castFrames: 18, actionFlags: 11 },
          { fasterCastRate: 14, castFrames: 17, actionFlags: 11 },
          { fasterCastRate: 22, castFrames: 16, actionFlags: 11 },
          { fasterCastRate: 26, castFrames: 16, actionFlags: 10 },
          { fasterCastRate: 32, castFrames: 15, actionFlags: 10 },
          { fasterCastRate: 48, castFrames: 14, actionFlags: 9 },
          { fasterCastRate: 68, castFrames: 13, actionFlags: 9 },
          { fasterCastRate: 86, castFrames: 13, actionFlags: 8 },
          { fasterCastRate: 99, castFrames: 12, actionFlags: 8 },
          { fasterCastRate: 152, castFrames: 11, actionFlags: 8 },
          { fasterCastRate: 180, castFrames: 11, actionFlags: 7 },
        ],
      },
      {
        title: "No Weapon",
        info: [
          { fasterCastRate: 0, castFrames: 19, actionFlags: 11 },
          { fasterCastRate: 7, castFrames: 18, actionFlags: 11 },
          { fasterCastRate: 13, castFrames: 18, actionFlags: 10 },
          { fasterCastRate: 14, castFrames: 17, actionFlags: 10 },
          { fasterCastRate: 22, castFrames: 16, actionFlags: 10 },
          { fasterCastRate: 29, castFrames: 16, actionFlags: 9 },
          { fasterCastRate: 32, castFrames: 15, actionFlags: 9 },
          { fasterCastRate: 48, castFrames: 14, actionFlags: 9 },
          { fasterCastRate: 56, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 68, castFrames: 13, actionFlags: 8 },
          { fasterCastRate: 99, castFrames: 12, actionFlags: 8 },
          { fasterCastRate: 113, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 152, castFrames: 11, actionFlags: 7 },
        ],
      },
      {
        title: "Two-Handed Staves, Hammers, Axes, Polearms, Spears, One-Handed Knives, or Javelins",
        info: [
          { fasterCastRate: 0, castFrames: 19, actionFlags: 13 },
          { fasterCastRate: 7, castFrames: 18, actionFlags: 13 },
          { fasterCastRate: 10, castFrames: 18, actionFlags: 12 },
          { fasterCastRate: 14, castFrames: 17, actionFlags: 12 },
          { fasterCastRate: 22, castFrames: 16, actionFlags: 12 },
          { fasterCastRate: 23, castFrames: 16, actionFlags: 11 },
          { fasterCastRate: 32, castFrames: 15, actionFlags: 11 },
          { fasterCastRate: 42, castFrames: 15, actionFlags: 10 },
          { fasterCastRate: 48, castFrames: 14, actionFlags: 10 },
          { fasterCastRate: 68, castFrames: 13, actionFlags: 10 },
          { fasterCastRate: 72, castFrames: 13, actionFlags: 9 },
          { fasterCastRate: 99, castFrames: 12, actionFlags: 9 },
          { fasterCastRate: 133, castFrames: 12, actionFlags: 8 },
          { fasterCastRate: 152, castFrames: 11, actionFlags: 8 },
        ],
      },
    ],
    HRRTables: [
      {
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 6, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 13, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 20, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 32, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 52, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 174, hitRecoveryFrames: 4 },
        ],
      },
    ],
    BRTables: [
      {
        title: "1-Handed Swinging Weapons (Axes, Clubs, Maces, Scepters, Swords, Throwing Axes, and Wands)",
        info: [
          { fasterBlockRate: 0, blockFrames: 17 },
          { fasterBlockRate: 4, blockFrames: 16 },
          { fasterBlockRate: 6, blockFrames: 15 },
          { fasterBlockRate: 11, blockFrames: 14 },
          { fasterBlockRate: 15, blockFrames: 13 },
          { fasterBlockRate: 23, blockFrames: 12 },
          { fasterBlockRate: 29, blockFrames: 11 },
          { fasterBlockRate: 40, blockFrames: 10 },
          { fasterBlockRate: 56, blockFrames: 9 },
          { fasterBlockRate: 80, blockFrames: 8 },
          { fasterBlockRate: 120, blockFrames: 7 },
        ],
      },
      {
        title: "Other Weapons",
        info: [
          { fasterBlockRate: 0, blockFrames: 5 },
          { fasterBlockRate: 13, blockFrames: 4 },
          { fasterBlockRate: 32, blockFrames: 3 },
          { fasterBlockRate: 86, blockFrames: 2 },
        ],
      },
    ],
  },
  {
    name: "Assassin",
    FCRTables: [
      {
        info: [
          { fasterCastRate: 0, castFrames: 16, actionFlags: 9 },
          { fasterCastRate: 8, castFrames: 15, actionFlags: 9 },
          { fasterCastRate: 15, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 16, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 27, castFrames: 13, actionFlags: 8 },
          { fasterCastRate: 39, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 42, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 65, castFrames: 11, actionFlags: 7 },
          { fasterCastRate: 86, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 102, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 174, castFrames: 9, actionFlags: 6 },
        ],
      },
    ],
    HRRTables: [
      {
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 7, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 15, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 27, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 48, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 4 },
          { fasterHitRecovery: 200, hitRecoveryFrames: 3 },
        ],
      },
    ],
    BRTables: [
      {
        info: [
          { fasterBlockRate: 0, blockFrames: 5 },
          { fasterBlockRate: 13, blockFrames: 4 },
          { fasterBlockRate: 32, blockFrames: 3 },
          { fasterBlockRate: 86, blockFrames: 2 },
        ],
      },
    ],
  },
  {
    name: "Barbarian",
    FCRTables: [
      {
        info: [
          { fasterCastRate: 0, castFrames: 13, actionFlags: 9 },
          { fasterCastRate: 9, castFrames: 12, actionFlags: 9 },
          { fasterCastRate: 15, castFrames: 12, actionFlags: 8 },
          { fasterCastRate: 20, castFrames: 11, actionFlags: 8 },
          { fasterCastRate: 37, castFrames: 10, actionFlags: 8 },
          { fasterCastRate: 39, castFrames: 10, actionFlags: 7 },
          { fasterCastRate: 63, castFrames: 9, actionFlags: 7 },
          { fasterCastRate: 86, castFrames: 9, actionFlags: 6 },
          { fasterCastRate: 105, castFrames: 8, actionFlags: 6 },
          { fasterCastRate: 200, castFrames: 7, actionFlags: 6 },
        ],
      },
    ],
    HRRTables: [
      {
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 7, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 15, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 27, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 48, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 4 },
          { fasterHitRecovery: 200, hitRecoveryFrames: 3 },
        ],
      },
    ],
    BRTables: [
      {
        info: [
          { fasterBlockRate: 0, blockFrames: 7 },
          { fasterBlockRate: 9, blockFrames: 6 },
          { fasterBlockRate: 20, blockFrames: 5 },
          { fasterBlockRate: 42, blockFrames: 4 },
          { fasterBlockRate: 86, blockFrames: 3 },
        ],
      },
    ],
  },
  {
    name: "Druid",
    FCRTables: [
      {
        title: "Human Form",
        info: [
          { fasterCastRate: 0, castFrames: 18, actionFlags: 10 },
          { fasterCastRate: 4, castFrames: 17, actionFlags: 10 },
          { fasterCastRate: 10, castFrames: 16, actionFlags: 10 },
          { fasterCastRate: 11, castFrames: 16, actionFlags: 9 },
          { fasterCastRate: 19, castFrames: 15, actionFlags: 9 },
          { fasterCastRate: 30, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 46, castFrames: 13, actionFlags: 8 },
          { fasterCastRate: 63, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 68, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 99, castFrames: 11, actionFlags: 7 },
          { fasterCastRate: 142, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 163, castFrames: 10, actionFlags: 6 },
        ],
      },
      {
        title: "Werewolf",
        info: [
          { fasterCastRate: 0, castFrames: 16, actionFlags: 8 },
          { fasterCastRate: 6, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 10, castFrames: 15, actionFlags: 7 },
          { fasterCastRate: 14, castFrames: 14, actionFlags: 7 },
          { fasterCastRate: 26, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 37, castFrames: 13, actionFlags: 6 },
          { fasterCastRate: 40, castFrames: 12, actionFlags: 6 },
          { fasterCastRate: 60, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 95, castFrames: 10, actionFlags: 5 },
          { fasterCastRate: 157, castFrames: 9, actionFlags: 5 },
        ],
      },
      {
        title: "Werebear",
        info: [
          { fasterCastRate: 0, castFrames: 16, actionFlags: 9 },
          { fasterCastRate: 7, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 15, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 26, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 40, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 63, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 99, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 163, castFrames: 9, actionFlags: 5 },
        ],
      },
    ],
    HRRTables: [
      {
        title: "1-Handed Swinging Weapons (Axes, Clubs, Maces, Scepters, Swords, Throwing Axes, and Wands)",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 14 },
          { fasterHitRecovery: 3, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 7, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 13, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 19, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 29, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 42, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 63, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 99, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 174, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 456, hitRecoveryFrames: 4 },
        ],
      },
      {
        title: "Other Weapons",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 5, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 10, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 16, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 26, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 39, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 56, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 152, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 377, hitRecoveryFrames: 4 },
        ],
      },
      {
        title: "Werewolf",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 9, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 20, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 42, hitRecoveryFrames: 4 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 3 },
          { fasterHitRecovery: 280, hitRecoveryFrames: 2 },
        ],
      },
      {
        title: "Werebear",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 5, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 10, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 16, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 24, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 37, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 54, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 152, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 360, hitRecoveryFrames: 4 },
        ],
      },
    ],
    BRTables: [
      {
        title: "Human Form",
        info: [
          { fasterBlockRate: 0, blockFrames: 11 },
          { fasterBlockRate: 6, blockFrames: 10 },
          { fasterBlockRate: 13, blockFrames: 9 },
          { fasterBlockRate: 20, blockFrames: 8 },
          { fasterBlockRate: 32, blockFrames: 7 },
          { fasterBlockRate: 52, blockFrames: 6 },
          { fasterBlockRate: 86, blockFrames: 5 },
        ],
      },
      {
        title: "Werewolf",
        info: [
          { fasterBlockRate: 0, blockFrames: 9 },
          { fasterBlockRate: 7, blockFrames: 8 },
          { fasterBlockRate: 15, blockFrames: 7 },
          { fasterBlockRate: 27, blockFrames: 6 },
          { fasterBlockRate: 48, blockFrames: 5 },
          { fasterBlockRate: 86, blockFrames: 4 },
        ],
      },
      {
        title: "Werebear",
        info: [
          { fasterBlockRate: 0, blockFrames: 12 },
          { fasterBlockRate: 5, blockFrames: 11 },
          { fasterBlockRate: 10, blockFrames: 10 },
          { fasterBlockRate: 16, blockFrames: 9 },
          { fasterBlockRate: 27, blockFrames: 8 },
          { fasterBlockRate: 40, blockFrames: 7 },
          { fasterBlockRate: 65, blockFrames: 6 },
          { fasterBlockRate: 109, blockFrames: 5 },
        ],
      },
    ],
  },
  {
    name: "Necromancer",
    FCRTables: [
      {
        title: "Normal",
        info: [
          { fasterCastRate: 0, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 9, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 18, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 30, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 48, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 75, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 125, castFrames: 9, actionFlags: 5 },
        ],
      },
      {
        title: "Vampire Form",
        info: [
          { fasterCastRate: 0, castFrames: 23, actionFlags: 5 },
          { fasterCastRate: 6, castFrames: 22, actionFlags: 5 },
          { fasterCastRate: 11, castFrames: 21, actionFlags: 5 },
          { fasterCastRate: 18, castFrames: 20, actionFlags: 5 },
          { fasterCastRate: 24, castFrames: 19, actionFlags: 4 },
          { fasterCastRate: 35, castFrames: 18, actionFlags: 4 },
          { fasterCastRate: 48, castFrames: 17, actionFlags: 4 },
          { fasterCastRate: 65, castFrames: 16, actionFlags: 4 },
          { fasterCastRate: 86, castFrames: 15, actionFlags: 4 },
          { fasterCastRate: 120, castFrames: 14, actionFlags: 3 },
          { fasterCastRate: 180, castFrames: 13, actionFlags: 3 },
        ],
      },
    ],
    HRRTables: [
      {
        title: "Normal",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 5, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 10, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 16, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 26, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 39, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 56, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 152, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 377, hitRecoveryFrames: 4 }, // blank on maxroll; inferred from the 1-frame step
        ],
      },
      {
        title: "Vampire Form",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 15 },
          { fasterHitRecovery: 2, hitRecoveryFrames: 14 },
          { fasterHitRecovery: 6, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 10, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 16, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 24, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 34, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 48, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 72, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 117, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 208, hitRecoveryFrames: 5 },
        ],
      },
    ],
    BRTables: [
      {
        info: [
          { fasterBlockRate: 0, blockFrames: 11 },
          { fasterBlockRate: 6, blockFrames: 10 },
          { fasterBlockRate: 13, blockFrames: 9 },
          { fasterBlockRate: 20, blockFrames: 8 },
          { fasterBlockRate: 32, blockFrames: 7 },
          { fasterBlockRate: 52, blockFrames: 6 },
          { fasterBlockRate: 86, blockFrames: 5 },
        ],
      },
    ],
  },
  {
    name: "Paladin",
    FCRTables: [
      {
        info: [
          { fasterCastRate: 0, castFrames: 15, actionFlags: 9 },
          { fasterCastRate: 9, castFrames: 14, actionFlags: 9 },
          { fasterCastRate: 15, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 18, castFrames: 13, actionFlags: 8 },
          { fasterCastRate: 30, castFrames: 12, actionFlags: 8 },
          { fasterCastRate: 39, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 48, castFrames: 11, actionFlags: 7 },
          { fasterCastRate: 75, castFrames: 10, actionFlags: 7 },
          { fasterCastRate: 86, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 125, castFrames: 9, actionFlags: 6 },
        ],
      },
    ],
    HRRTables: [
      {
        title: "Spears and Staves",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 3, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 7, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 13, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 20, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 32, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 48, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 75, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 129, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 280, hitRecoveryFrames: 4 }, // blank on maxroll; inferred from the 1-frame step
        ],
      },
      {
        title: "Other Weapons",
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 7, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 15, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 27, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 48, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 4 },
          { fasterHitRecovery: 200, hitRecoveryFrames: 3 },
        ],
      },
    ],
    BRTables: [
      {
        title: "Without Holy Shield",
        info: [
          { fasterBlockRate: 0, blockFrames: 5 },
          { fasterBlockRate: 13, blockFrames: 4 },
          { fasterBlockRate: 32, blockFrames: 3 },
          { fasterBlockRate: 86, blockFrames: 2 },
        ],
      },
      {
        title: "With Holy Shield",
        info: [
          { fasterBlockRate: 0, blockFrames: 2 },
          { fasterBlockRate: 86, blockFrames: 1 },
        ],
      },
    ],
  },
  {
    name: "Sorceress",
    FCRTables: [
      {
        title: "Regular Frames",
        info: [
          { fasterCastRate: 0, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 9, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 20, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 37, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 63, castFrames: 9, actionFlags: 5 },
          { fasterCastRate: 105, castFrames: 8, actionFlags: 5 },
          { fasterCastRate: 200, castFrames: 7, actionFlags: 4 },
        ],
      },
      {
        title: "Lightning / Chain Lightning",
        info: [
          { fasterCastRate: 0, castFrames: 19, actionFlags: 7 },
          { fasterCastRate: 7, castFrames: 18, actionFlags: 7 },
          { fasterCastRate: 15, castFrames: 17, actionFlags: 7 },
          { fasterCastRate: 20, castFrames: 17, actionFlags: 6 },
          { fasterCastRate: 23, castFrames: 16, actionFlags: 6 },
          { fasterCastRate: 35, castFrames: 15, actionFlags: 6 },
          { fasterCastRate: 52, castFrames: 14, actionFlags: 6 },
          { fasterCastRate: 63, castFrames: 14, actionFlags: 5 },
          { fasterCastRate: 78, castFrames: 13, actionFlags: 5 },
          { fasterCastRate: 117, castFrames: 12, actionFlags: 5 },
          { fasterCastRate: 194, castFrames: 11, actionFlags: 4 },
          { fasterCastRate: 200, castFrames: 11, actionFlags: 4 },
        ],
      },
    ],
    HRRTables: [
      {
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 15 },
          { fasterHitRecovery: 5, hitRecoveryFrames: 14 },
          { fasterHitRecovery: 9, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 14, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 20, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 30, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 42, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 60, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 142, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 280, hitRecoveryFrames: 5 },
        ],
      },
    ],
    BRTables: [
      {
        info: [
          { fasterBlockRate: 0, blockFrames: 9 },
          { fasterBlockRate: 7, blockFrames: 8 },
          { fasterBlockRate: 15, blockFrames: 7 },
          { fasterBlockRate: 27, blockFrames: 6 },
          { fasterBlockRate: 48, blockFrames: 5 },
          { fasterBlockRate: 86, blockFrames: 4 },
        ],
      },
    ],
  },
  {
    name: "Warlock",
    FCRTables: [
      {
        info: [
          { fasterCastRate: 0, castFrames: 15, actionFlags: 8 },
          { fasterCastRate: 9, castFrames: 14, actionFlags: 8 },
          { fasterCastRate: 18, castFrames: 13, actionFlags: 7 },
          { fasterCastRate: 30, castFrames: 12, actionFlags: 7 },
          { fasterCastRate: 48, castFrames: 11, actionFlags: 6 },
          { fasterCastRate: 75, castFrames: 10, actionFlags: 6 },
          { fasterCastRate: 125, castFrames: 9, actionFlags: 5 },
        ],
      },
    ],
    HRRTables: [
      {
        info: [
          { fasterHitRecovery: 0, hitRecoveryFrames: 13 },
          { fasterHitRecovery: 5, hitRecoveryFrames: 12 },
          { fasterHitRecovery: 10, hitRecoveryFrames: 11 },
          { fasterHitRecovery: 16, hitRecoveryFrames: 10 },
          { fasterHitRecovery: 26, hitRecoveryFrames: 9 },
          { fasterHitRecovery: 39, hitRecoveryFrames: 8 },
          { fasterHitRecovery: 56, hitRecoveryFrames: 7 },
          { fasterHitRecovery: 86, hitRecoveryFrames: 6 },
          { fasterHitRecovery: 152, hitRecoveryFrames: 5 },
          { fasterHitRecovery: 377, hitRecoveryFrames: 4 },
        ],
      },
    ],
    BRTables: [
      {
        info: [
          { fasterBlockRate: 0, blockFrames: 11 },
          { fasterBlockRate: 6, blockFrames: 10 },
          { fasterBlockRate: 13, blockFrames: 9 },
          { fasterBlockRate: 20, blockFrames: 8 },
          { fasterBlockRate: 32, blockFrames: 7 },
          { fasterBlockRate: 52, blockFrames: 6 },
          { fasterBlockRate: 86, blockFrames: 5 },
        ],
      },
    ],
  }
];
