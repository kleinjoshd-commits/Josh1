export type CardRevenueInputs = {
  crews: number;
  monthlyPayout: number;
  walletSharePct: number;
  cardSharePct: number;
  revenueSharePct: number;
};

export type CardRevenueResult = {
  monthlyPayoutVolume: number;
  monthlyWalletVolume: number;
  monthlyCardSpend: number;
  monthlyRevenue: number;
  annualWalletVolume: number;
  annualCardSpend: number;
  annualRevenue: number;
};

export const CARD_REVENUE_LIMITS = {
  crews: { min: 1, max: 20000, step: 1 },
  monthlyPayout: { min: 100, max: 25000, step: 50 },
  walletSharePct: { min: 0, max: 100, step: 1 },
  cardSharePct: { min: 0, max: 100, step: 1 },
  revenueSharePct: { min: 0, max: 2, step: 0.01 },
} as const;

/** Sample starting assumptions. Not MPE results, rates, or a forecast. */
export const CARD_REVENUE_DEFAULTS: CardRevenueInputs = {
  crews: 200,
  monthlyPayout: 2500,
  walletSharePct: 70,
  cardSharePct: 40,
  revenueSharePct: 0.5,
};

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
  };
}

export function computeCardRevenue(raw: CardRevenueInputs): CardRevenueResult {
  const input = normalizeInputs(raw);
  const monthlyPayoutVolume = input.crews * input.monthlyPayout;
  const monthlyWalletVolume = monthlyPayoutVolume * (input.walletSharePct / 100);
  const monthlyCardSpend = monthlyWalletVolume * (input.cardSharePct / 100);
  const monthlyRevenue = monthlyCardSpend * (input.revenueSharePct / 100);
  return {
    monthlyPayoutVolume,
    monthlyWalletVolume,
    monthlyCardSpend,
    monthlyRevenue,
    annualWalletVolume: monthlyWalletVolume * 12,
    annualCardSpend: monthlyCardSpend * 12,
    annualRevenue: monthlyRevenue * 12,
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
