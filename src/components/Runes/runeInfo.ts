import type { TDifficulty } from "global.types";

export interface IRuneInfo {
  name: string;
  upConvertCost?: number;
  additionalCost?: string;
  isCountessDrop?: TDifficulty[];
  isHellforgeDrop?: TDifficulty[];
};

export const runes: IRuneInfo[] = [
  {
    name: "El",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Eld",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Tir",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Nef",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Eth",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Ith",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Tal",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Ral",
    upConvertCost: 3,
    isCountessDrop: ["Normal", "Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Ort",
    upConvertCost: 3,
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Thul",
    upConvertCost: 3,
    additionalCost: "Chipped Topaz",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Amn",
    upConvertCost: 3,
    additionalCost: "chipped Amethyst",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Normal"],
  },
  {
    name: "Sol",
    upConvertCost: 3,
    additionalCost: "Chipped Sapphire",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Nightmare"],
  },
  {
    name: "Shael",
    upConvertCost: 3,
    additionalCost: "Chipped Ruby",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Nightmare"],
  },
  {
    name: "Dol",
    upConvertCost: 3,
    additionalCost: "Chipped Emerald",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Nightmare"],
  },
  {
    name: "Hel",
    upConvertCost: 3,
    additionalCost: "Chipped Diamond",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Io",
    upConvertCost: 3,
    additionalCost: "Flawed Topaz",
    isCountessDrop: ["Nightmare", "Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Lum",
    upConvertCost: 3,
    additionalCost: "Flawed Amethyst",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Ko",
    upConvertCost: 3,
    additionalCost: "Flawed Sapphire",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Fal",
    upConvertCost: 3,
    additionalCost: "Flawed Ruby",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Lem",
    upConvertCost: 3,
    additionalCost: "Flawed Emerald",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Pul",
    upConvertCost: 2,
    additionalCost: "Flawed Diamond",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Um",
    upConvertCost: 2,
    additionalCost: "Topaz",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Nightmare", "Hell"],
  },
  {
    name: "Mal",
    upConvertCost: 2,
    additionalCost: "Amethyst",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Hell"],
  },
  {
    name: "Ist",
    upConvertCost: 2,
    additionalCost: "Sapphire",
    isCountessDrop: ["Hell"],
    isHellforgeDrop: ["Hell"],
  },
  {
    name: "Gul",
    upConvertCost: 2,
    additionalCost: "Ruby",
    isHellforgeDrop: ["Hell"],
  },
  {
    name: "Vex",
    upConvertCost: 2,
    additionalCost: "Emerald",
  },
  {
    name: "Ohm",
    upConvertCost: 2,
    additionalCost: "Diamond",
  },
  {
    name: "Lo",
    upConvertCost: 2,
    additionalCost: "Topaz",
  },
  {
    name: "Sur",
    upConvertCost: 2,
    additionalCost: "Flawless Amethyst",
  },
  {
    name: "Ber",
    upConvertCost: 2,
    additionalCost: "Flawless Sapphire",
  },
  {
    name: "Jah",
    upConvertCost: 2,
    additionalCost: "Flawless Ruby",
  },
  {
    name: "Cham",
    upConvertCost: 2,
    additionalCost: "Flawless Emerald",
  },
  {
    name: "Zod"
  },
];
