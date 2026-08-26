/**
 * The HHHHHMM Quality of Life Scale, developed by Dr. Alice Villalobos, is a
 * widely used veterinary framework for scoring a companion animal's quality
 * of life across seven categories. Each is scored 0-10 (10 = best) and the
 * categories are summed into a score out of 70; a total of 35+ is generally
 * considered an acceptable quality of life to continue with pet hospice.
 */
export const QOL_CATEGORIES = [
  {
    key: "hurt",
    label: "Hurt",
    description: "Is pain adequately controlled? Can they breathe easily?",
  },
  {
    key: "hunger",
    label: "Hunger",
    description: "Are they eating enough? Is hand-feeding or a feeding tube needed?",
  },
  {
    key: "hydration",
    label: "Hydration",
    description: "Are they adequately hydrated? Is subcutaneous fluid needed?",
  },
  {
    key: "hygiene",
    label: "Hygiene",
    description: "Can they stay clean? Are pressure sores or soiling a problem?",
  },
  {
    key: "happiness",
    label: "Happiness",
    description: "Do they express joy and interest? Do they respond to family?",
  },
  {
    key: "mobility",
    label: "Mobility",
    description: "Can they get up and move around without assistance?",
  },
  {
    key: "moreGoodDays",
    label: "More good days than bad",
    description: "When bad days outnumber good, quality of life is compromised.",
  },
] as const;

export type QolCategoryKey = (typeof QOL_CATEGORIES)[number]["key"];

export const QOL_MIN = 0;
export const QOL_MAX = 10;
export const QOL_TOTAL_MAX = QOL_CATEGORIES.length * QOL_MAX;
export const QOL_ACCEPTABLE_THRESHOLD = 35;

export function qolTotal(entry: Record<QolCategoryKey, number>): number {
  return QOL_CATEGORIES.reduce((sum, c) => sum + entry[c.key], 0);
}

export function qolStatus(total: number): {
  label: string;
  colorPalette: "red" | "yellow" | "green";
} {
  if (total >= 55) return { label: "Thriving", colorPalette: "green" };
  if (total >= QOL_ACCEPTABLE_THRESHOLD) return { label: "Acceptable", colorPalette: "yellow" };
  return { label: "Needs attention", colorPalette: "red" };
}
