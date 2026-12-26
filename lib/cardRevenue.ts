export type CardRevenueInputs = {
  crews: number;
  monthlyPayout: number;
  walletSharePct: number;
  cardSharePct: number;
  revenueSharePct: number;
  payoutsPerMonth: number;
  costSavedPerPayout: number;
};

export type CardRevenueResult = {
  monthlyPayoutVolume: number;
  annualPayoutVolume: number;
  monthlyWalletVolume: number;
  monthlyCardSpend: number;
  monthlyRevenue: number;
  annualWalletVolume: number;
  annualCardSpend: number;
  annualRevenue: number;
  annualPayoutCostOffset: number;
  annualImpact: number;
  monthlyImpact: number;
  annualImpactPerContractor: number;
};

export type CardRevenuePresetId = "fleet" | "construction" | "auto" | "staffing" | "custom";

export type CardRevenuePreset = {
  id: Exclude<CardRevenuePresetId, "custom">;
  label: string;
  crews: number;
  monthlyPayout: number;
};

export const CARD_REVENUE_LIMITS = {
  crews: { min: 1, max: 20000, step: 1 },
  monthlyPayout: { min: 100, max: 25000, step: 50 },
  walletSharePct: { min: 0, max: 100, step: 1 },
  cardSharePct: { min: 0, max: 100, step: 1 },
  revenueSharePct: { min: 0.25, max: 1.25, step: 0.05 },
  payoutsPerMonth: { min: 1, max: 30, step: 1 },
  costSavedPerPayout: { min: 0, max: 5, step: 0.25 },
} as const;

export const CARD_REVENUE_SHARED_DEFAULTS = {
  walletSharePct: 70,
  cardSharePct: 50,
  revenueSharePct: 0.5,
  payoutsPerMonth: 4,
  costSavedPerPayout: 1.5,
} as const;

export const CARD_REVENUE_PRESETS: readonly CardRevenuePreset[] = [
  { id: "fleet", label: "Fleet & hauling", crews: 1000, monthlyPayout: 6000 },
  { id: "construction", label: "Construction crews", crews: 1500, monthlyPayout: 4500 },
  { id: "auto", label: "Auto transport", crews: 600, monthlyPayout: 8000 },
  { id: "staffing", label: "Staffing & field services", crews: 2500, monthlyPayout: 2500 },
] as const;

export const CARD_REVENUE_DEFAULT_PRESET = CARD_REVENUE_PRESETS[0];

/** Sample starting assumptions. Not MPE results, rates, or a forecast. */
export const CARD_REVENUE_DEFAULTS: CardRevenueInputs = {
  crews: CARD_REVENUE_DEFAULT_PRESET.crews,
  monthlyPayout: CARD_REVENUE_DEFAULT_PRESET.monthlyPayout,
  ...CARD_REVENUE_SHARED_DEFAULTS,
};

export function inputsForPreset(preset: CardRevenuePreset): CardRevenueInputs {
  return {
    crews: preset.crews,
    monthlyPayout: preset.monthlyPayout,
    ...CARD_REVENUE_SHARED_DEFAULTS,
  };
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function roundToStep(value: number, step: number): number {
  if (step <= 0) return value;
  const rounded = Math.round(value / step) * step;
  const decimals = String(step).includes(".") ? String(step).split(".")[1]?.length ?? 0 : 0;
  return Number(rounded.toFixed(decimals));
}

export function normalizeInputs(input: CardRevenueInputs): CardRevenueInputs {
  return {
    crews: roundToStep(
      clampNumber(input.crews, CARD_REVENUE_LIMITS.crews.min, CARD_REVENUE_LIMITS.crews.max),
      CARD_REVENUE_LIMITS.crews.step,
    ),
    monthlyPayout: roundToStep(
      clampNumber(
        input.monthlyPayout,
        CARD_REVENUE_LIMITS.monthlyPayout.min,
        CARD_REVENUE_LIMITS.monthlyPayout.max,
      ),
      CARD_REVENUE_LIMITS.monthlyPayout.step,
    ),
    walletSharePct: roundToStep(
      clampNumber(
        input.walletSharePct,
        CARD_REVENUE_LIMITS.walletSharePct.min,
        CARD_REVENUE_LIMITS.walletSharePct.max,
      ),
      CARD_REVENUE_LIMITS.walletSharePct.step,
    ),
    cardSharePct: roundToStep(
      clampNumber(
        input.cardSharePct,
        CARD_REVENUE_LIMITS.cardSharePct.min,
        CARD_REVENUE_LIMITS.cardSharePct.max,
      ),
      CARD_REVENUE_LIMITS.cardSharePct.step,
    ),
    revenueSharePct: roundToStep(
      clampNumber(
        input.revenueSharePct,
        CARD_REVENUE_LIMITS.revenueSharePct.min,
        CARD_REVENUE_LIMITS.revenueSharePct.max,
      ),
      CARD_REVENUE_LIMITS.revenueSharePct.step,
    ),
    payoutsPerMonth: roundToStep(
      clampNumber(
        input.payoutsPerMonth,
        CARD_REVENUE_LIMITS.payoutsPerMonth.min,
        CARD_REVENUE_LIMITS.payoutsPerMonth.max,
      ),
      CARD_REVENUE_LIMITS.payoutsPerMonth.step,
    ),
    costSavedPerPayout: roundToStep(
      clampNumber(
        input.costSavedPerPayout,
        CARD_REVENUE_LIMITS.costSavedPerPayout.min,
        CARD_REVENUE_LIMITS.costSavedPerPayout.max,
      ),
      CARD_REVENUE_LIMITS.costSavedPerPayout.step,
    ),
  };
}

export function computeCardRevenue(raw: CardRevenueInputs): CardRevenueResult {
  const input = normalizeInputs(raw);
  const monthlyPayoutVolume = input.crews * input.monthlyPayout;
  const monthlyWalletVolume = monthlyPayoutVolume * (input.walletSharePct / 100);
  const monthlyCardSpend = monthlyWalletVolume * (input.cardSharePct / 100);
  const monthlyRevenue = monthlyCardSpend * (input.revenueSharePct / 100);
  const annualRevenue = monthlyRevenue * 12;
  const annualPayoutCostOffset =
    input.crews *
    (input.walletSharePct / 100) *
    input.payoutsPerMonth *
    input.costSavedPerPayout *
    12;
  const annualImpact = annualRevenue + annualPayoutCostOffset;
  return {
    monthlyPayoutVolume,
    annualPayoutVolume: monthlyPayoutVolume * 12,
    monthlyWalletVolume,
    monthlyCardSpend,
    monthlyRevenue,
    annualWalletVolume: monthlyWalletVolume * 12,
    annualCardSpend: monthlyCardSpend * 12,
    annualRevenue,
    annualPayoutCostOffset,
    annualImpact,
    monthlyImpact: annualImpact / 12,
    annualImpactPerContractor: input.crews > 0 ? annualImpact / input.crews : 0,
  };
}

export function revenueShareBps(revenueSharePct: number): number {
  return Math.round(revenueSharePct * 100);
}

export function formatUsd(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function formatPct(value: number, fractionDigits = 0): string {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)}%`;
}

export function scenarioVolumePrefill(monthlyPayoutVolume: number, scenarioLabel: string): string {
  return `${formatUsd(monthlyPayoutVolume, 0)}/mo (${scenarioLabel} scenario, illustrative)`;
}
