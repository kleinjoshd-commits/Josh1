"use client";

import { useId, useMemo, useState } from "react";
import {
  CARD_REVENUE_DEFAULT_PRESET,
  CARD_REVENUE_DEFAULTS,
  CARD_REVENUE_LIMITS,
  CARD_REVENUE_PRESETS,
  computeCardRevenue,
  formatCount,
  formatPct,
  formatUsd,
  inputsForPreset,
  normalizeInputs,
  revenueShareBps,
  scenarioVolumePrefill,
  type CardRevenueInputs,
  type CardRevenuePresetId,
} from "@/lib/cardRevenue";
import {
  cardRevenueDisclaimer,
  cardRevenueEarlyPayCallout,
  cardRevenueStandardCopy,
} from "@/content/cardRevenue";
import { prefillKycMonthlyVolume } from "@/lib/kycPrefill";

type FieldKey = keyof CardRevenueInputs;

type FieldConfig = {
  key: FieldKey;
  label: string;
  hint: string;
  prefix?: string;
  suffix?: string;
  fractionDigits: number;
};

const FIELDS: FieldConfig[] = [
  {
    key: "crews",
    label: "Number of active contractors or crews (illustrative)",
    hint: "Sample starting assumption. Adjust to your own count.",
    fractionDigits: 0,
  },
  {
    key: "monthlyPayout",
    label: "Average monthly payout per contractor (illustrative)",
    hint: "Sample starting assumption, in US dollars.",
    prefix: "$",
    fractionDigits: 0,
  },
  {
    key: "walletSharePct",
    label: "Share of payouts that land in the wallet (illustrative)",
    hint: "Sample starting assumption. The rest can land in a bank account or another destination.",
    suffix: "%",
    fractionDigits: 0,
  },
  {
    key: "cardSharePct",
    label: "Share of wallet balance spent on the card (illustrative)",
    hint: "Sample starting assumption for spend that stays on the branded card.",
    suffix: "%",
    fractionDigits: 0,
  },
  {
    key: "revenueSharePct",
    label: "Illustrative net card revenue share",
    hint: "Illustrative net platform share of card spend. Varies by card mix and program. Not a guaranteed rate, published price, or MPE offer.",
    suffix: "%",
    fractionDigits: 2,
  },
  {
    key: "payoutsPerMonth",
    label: "Payouts per contractor per month (illustrative)",
    hint: "Sample starting assumption for how often a contractor is paid.",
    fractionDigits: 0,
  },
  {
    key: "costSavedPerPayout",
    label: "Estimated external payout cost saved per wallet payout (illustrative)",
    hint: "Set to $0.00 to exclude payout cost offset.",
    prefix: "$",
    fractionDigits: 2,
  },
];

function formatFieldValue(value: number, fractionDigits: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

function FieldLabel({ label }: { label: string }) {
  const marker = " (illustrative)";
  if (!label.endsWith(marker)) return <>{label}</>;
  return (
    <>
      {label.slice(0, -marker.length)}{" "}
      <span className="calcIllustrative">(illustrative)</span>
    </>
  );
}

function draftsFromInputs(inputs: CardRevenueInputs): Record<FieldKey, string> {
  return {
    crews: formatFieldValue(inputs.crews, 0),
    monthlyPayout: formatFieldValue(inputs.monthlyPayout, 0),
    walletSharePct: formatFieldValue(inputs.walletSharePct, 0),
    cardSharePct: formatFieldValue(inputs.cardSharePct, 0),
    revenueSharePct: formatFieldValue(inputs.revenueSharePct, 2),
    payoutsPerMonth: formatFieldValue(inputs.payoutsPerMonth, 0),
    costSavedPerPayout: formatFieldValue(inputs.costSavedPerPayout, 2),
  };
}

export default function CardRevenueCalculator() {
  const formId = useId();
  const [inputs, setInputs] = useState<CardRevenueInputs>(CARD_REVENUE_DEFAULTS);
  const [drafts, setDrafts] = useState<Record<FieldKey, string>>(draftsFromInputs(CARD_REVENUE_DEFAULTS));
  const [bpsDraft, setBpsDraft] = useState(String(revenueShareBps(CARD_REVENUE_DEFAULTS.revenueSharePct)));
  const [presetId, setPresetId] = useState<CardRevenuePresetId>(CARD_REVENUE_DEFAULT_PRESET.id);
  const [earlyPay, setEarlyPay] = useState(false);

  const result = useMemo(() => computeCardRevenue(inputs), [inputs]);
  const bps = revenueShareBps(inputs.revenueSharePct);
  const scenarioLabel =
    presetId === "custom"
      ? "Custom"
      : (CARD_REVENUE_PRESETS.find((preset) => preset.id === presetId)?.label ?? "Custom");

  function applyInputs(next: CardRevenueInputs, nextPreset: CardRevenuePresetId) {
    setInputs(next);
    setDrafts(draftsFromInputs(next));
    setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
    setPresetId(nextPreset);
  }

  function applyPreset(id: Exclude<CardRevenuePresetId, "custom">) {
    const preset = CARD_REVENUE_PRESETS.find((item) => item.id === id);
    if (!preset) return;
    applyInputs(inputsForPreset(preset), preset.id);
  }

  function markCustom(next: CardRevenueInputs) {
    applyInputs(next, "custom");
  }

  function commitField(key: FieldKey, raw: string, fractionDigits: number) {
    const trimmed = raw.trim();
    if (trimmed === "") {
      setDrafts((current) => ({
        ...current,
        [key]: formatFieldValue(inputs[key], fractionDigits),
      }));
      return;
    }
    const parsed = Number(trimmed.replace(/,/g, ""));
    if (!Number.isFinite(parsed)) {
      setDrafts((current) => ({
        ...current,
        [key]: formatFieldValue(inputs[key], fractionDigits),
      }));
      return;
    }
    const next = normalizeInputs({ ...inputs, [key]: parsed });
    if (next[key] === inputs[key]) {
      setDrafts((current) => ({
        ...current,
        [key]: formatFieldValue(next[key], fractionDigits),
      }));
      if (key === "revenueSharePct") {
        setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
      }
      return;
    }
    markCustom(next);
  }

  function updateFromSlider(key: FieldKey, raw: string) {
    const parsed = Number(raw);
    const next = normalizeInputs({ ...inputs, [key]: parsed });
    markCustom(next);
  }

  function commitBps(raw: string) {
    const trimmed = raw.trim();
    if (trimmed === "") {
      setBpsDraft(String(revenueShareBps(inputs.revenueSharePct)));
      return;
    }
    const parsed = Number(trimmed.replace(/,/g, ""));
    if (!Number.isFinite(parsed)) {
      setBpsDraft(String(revenueShareBps(inputs.revenueSharePct)));
      return;
    }
    const next = normalizeInputs({ ...inputs, revenueSharePct: parsed / 100 });
    if (next.revenueSharePct === inputs.revenueSharePct) {
      setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
      setDrafts((current) => ({
        ...current,
        revenueSharePct: formatFieldValue(next.revenueSharePct, 2),
      }));
      return;
    }
    markCustom(next);
  }

  function modelThisScenario() {
    prefillKycMonthlyVolume(scenarioVolumePrefill(result.monthlyPayoutVolume, scenarioLabel));
    document.getElementById("kyc")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="calcShell">
      <div className="calcIntro">
        <div className="calcPresetRow" role="group" aria-label="Vertical presets">
          {CARD_REVENUE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`calcPreset${presetId === preset.id ? " calcPresetOn" : ""}`}
              aria-pressed={presetId === preset.id}
              onClick={() => applyPreset(preset.id)}
            >
              {preset.label}
            </button>
          ))}
          {presetId === "custom" ? (
            <span className="calcPreset calcPresetCustom" aria-current="true">
              Custom
            </span>
          ) : null}
        </div>
        {earlyPay ? null : <p className="calcLead">{cardRevenueStandardCopy}</p>}
        <div className="calcToggleRow">
          <button
            type="button"
            className={`calcToggle${earlyPay ? " calcToggleOn" : ""}`}
            role="switch"
            aria-checked={earlyPay}
            onClick={() => setEarlyPay((value) => !value)}
          >
            <span className="calcToggleTrack" aria-hidden="true">
              <span className="calcToggleThumb" />
            </span>
            <span>We already offer early pay</span>
          </button>
        </div>
        {earlyPay ? <p className="calcEarlyPayCallout">{cardRevenueEarlyPayCallout}</p> : null}
      </div>

      <div className="calcLayout">
        <form className="calcPanel" onSubmit={(event) => event.preventDefault()}>
          <h2 className="calcPanelTitle">Assumptions</h2>
          <p className="calcPanelNote">
            Starting values are sample assumptions, not MPE results. Change any slider or type a number.
          </p>
          <p className="calcDisclaimer">{cardRevenueDisclaimer}</p>
          {FIELDS.map((field) => {
            const limits = CARD_REVENUE_LIMITS[field.key];
            const sliderId = `${formId}-${field.key}-slider`;
            const inputId = `${formId}-${field.key}-input`;
            return (
              <div className="calcField" key={field.key}>
                <div className="calcFieldHead">
                  <label htmlFor={inputId}><FieldLabel label={field.label} /></label>
                  <div className="calcNumberWrap">
                    {field.prefix ? <span aria-hidden="true">{field.prefix}</span> : null}
                    <input
                      id={inputId}
                      className="calcNumber tabular-nums"
                      inputMode={field.fractionDigits > 0 ? "decimal" : "numeric"}
                      value={drafts[field.key]}
                      onChange={(event) =>
                        setDrafts((current) => ({ ...current, [field.key]: event.target.value }))
                      }
                      onBlur={() => commitField(field.key, drafts[field.key], field.fractionDigits)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          commitField(field.key, drafts[field.key], field.fractionDigits);
                        }
                      }}
                    />
                    {field.suffix ? <span aria-hidden="true">{field.suffix}</span> : null}
                  </div>
                </div>
                <input
                  id={sliderId}
                  className="calcSlider"
                  type="range"
                  min={limits.min}
                  max={limits.max}
                  step={limits.step}
                  value={inputs[field.key]}
                  aria-label={field.label}
                  aria-valuemin={limits.min}
                  aria-valuemax={limits.max}
                  aria-valuenow={inputs[field.key]}
                  onChange={(event) => updateFromSlider(field.key, event.target.value)}
                />
                <p className="calcHint">{field.hint}</p>
                {field.key === "revenueSharePct" ? (
                  <div className="calcBpsRow">
                    <label htmlFor={`${formId}-bps`}>Same share in basis points</label>
                    <div className="calcNumberWrap">
                      <input
                        id={`${formId}-bps`}
                        className="calcNumber tabular-nums"
                        inputMode="numeric"
                        value={bpsDraft}
                        onChange={(event) => setBpsDraft(event.target.value)}
                        onBlur={() => commitBps(bpsDraft)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            commitBps(bpsDraft);
                          }
                        }}
                      />
                      <span aria-hidden="true">bps</span>
                    </div>
                    <p className="calcHint tabular-nums">
                      {formatPct(inputs.revenueSharePct, 2)} equals {formatCount(bps)} bps. You set this figure.
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </form>

        <aside className="calcPanel calcResults" aria-live="polite">
          <h2 className="calcPanelTitle">Illustrative estimate</h2>
          <p className="calcPanelNote">
            These outputs follow the assumptions on this page. They are not MPE results.
          </p>
          <div className="calcCompare">
            <div className="calcCompareLeak">
              <p className="calcCompareLabel">Payout volume leaving your platform every year</p>
              <p className="calcCompareValue tabular-nums">{formatUsd(result.annualPayoutVolume, 0)}</p>
              <p className="calcCompareSub">
                Often sent to external bank accounts, where card spend happens elsewhere.
              </p>
            </div>
            <div className="calcCompareGain">
              <p className="calcCompareLabel">Illustrative annual value recaptured</p>
              <p className="calcCompareValue tabular-nums">{formatUsd(result.annualImpact, 0)}/yr</p>
              <p className="calcCompareSub tabular-nums">
                {formatUsd(result.monthlyImpact, 0)}/mo · ~
                {formatUsd(result.annualImpactPerContractor, 0)} per active contractor/yr
              </p>
            </div>
          </div>
          <dl className="calcResultGrid">
            <div>
              <dt>Illustrative annual card spend revenue</dt>
              <dd className="tabular-nums">{formatUsd(result.annualRevenue, 0)}</dd>
            </div>
            <div>
              <dt>Illustrative annual payout cost offset</dt>
              <dd className="tabular-nums">{formatUsd(result.annualPayoutCostOffset, 0)}</dd>
            </div>
            <div>
              <dt>Annual wallet volume</dt>
              <dd className="tabular-nums">{formatUsd(result.annualWalletVolume, 0)}</dd>
            </div>
            <div>
              <dt>Annual card spend volume</dt>
              <dd className="tabular-nums">{formatUsd(result.annualCardSpend, 0)}</dd>
            </div>
          </dl>
          <p className="calcMath tabular-nums">
            {formatCount(inputs.crews)} crews × {formatUsd(inputs.monthlyPayout, 0)} ×{" "}
            {formatPct(inputs.walletSharePct)} wallet × {formatPct(inputs.cardSharePct)} card ×{" "}
            {formatPct(inputs.revenueSharePct, 2)} share. Offset: {formatCount(inputs.crews)} ×{" "}
            {formatPct(inputs.walletSharePct)} × {formatCount(inputs.payoutsPerMonth)} ×{" "}
            {formatUsd(inputs.costSavedPerPayout, 2)} × 12.
          </p>
          <p className="calcDisclaimer">{cardRevenueDisclaimer}</p>
          <p className="calcPartnerNote">
            Card spend is only one layer. Platforms can also add other financial service options through our partner network, including early pay, working capital options, and worker account-and-routing capabilities, subject to program approval.
          </p>
          <button type="button" className="btnPrimary calcModelBtn" onClick={modelThisScenario}>
            Model this with MPE
          </button>
        </aside>
      </div>
    </div>
  );
}
