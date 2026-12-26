"use client";

import { useId, useMemo, useState } from "react";
import {
  CARD_REVENUE_DEFAULTS,
  CARD_REVENUE_LIMITS,
  computeCardRevenue,
  formatCount,
  formatPct,
  formatUsd,
  normalizeInputs,
  revenueShareBps,
  type CardRevenueInputs,
} from "@/lib/cardRevenue";
import {
  cardRevenueDisclaimer,
  cardRevenueEarlyPayCopy,
  cardRevenueStandardCopy,
} from "@/content/cardRevenue";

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
    hint: "Fully adjustable. This is not a guaranteed rate, a published price, or an MPE offer.",
    suffix: "%",
    fractionDigits: 2,
  },
];

function formatFieldValue(value: number, fractionDigits: number): string {
  return fractionDigits > 0 ? value.toFixed(fractionDigits) : String(Math.round(value));
}

export default function CardRevenueCalculator() {
  const formId = useId();
  const [inputs, setInputs] = useState<CardRevenueInputs>(CARD_REVENUE_DEFAULTS);
  const [drafts, setDrafts] = useState<Record<FieldKey, string>>({
    crews: formatFieldValue(CARD_REVENUE_DEFAULTS.crews, 0),
    monthlyPayout: formatFieldValue(CARD_REVENUE_DEFAULTS.monthlyPayout, 0),
    walletSharePct: formatFieldValue(CARD_REVENUE_DEFAULTS.walletSharePct, 0),
    cardSharePct: formatFieldValue(CARD_REVENUE_DEFAULTS.cardSharePct, 0),
    revenueSharePct: formatFieldValue(CARD_REVENUE_DEFAULTS.revenueSharePct, 2),
  });
  const [bpsDraft, setBpsDraft] = useState(String(revenueShareBps(CARD_REVENUE_DEFAULTS.revenueSharePct)));
  const [earlyPay, setEarlyPay] = useState(false);

  const result = useMemo(() => computeCardRevenue(inputs), [inputs]);
  const bps = revenueShareBps(inputs.revenueSharePct);

  function commitField(key: FieldKey, raw: string, fractionDigits: number) {
    const parsed = Number(raw.replace(/,/g, ""));
    const nextValue = Number.isFinite(parsed) ? parsed : inputs[key];
    const next = normalizeInputs({ ...inputs, [key]: nextValue });
    setInputs(next);
    setDrafts((current) => ({
      ...current,
      [key]: formatFieldValue(next[key], fractionDigits),
    }));
    if (key === "revenueSharePct") {
      setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
    }
  }

  function updateFromSlider(key: FieldKey, raw: string, fractionDigits: number) {
    const parsed = Number(raw);
    const next = normalizeInputs({ ...inputs, [key]: parsed });
    setInputs(next);
    setDrafts((current) => ({
      ...current,
      [key]: formatFieldValue(next[key], fractionDigits),
    }));
    if (key === "revenueSharePct") {
      setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
    }
  }

  function commitBps(raw: string) {
    const parsed = Number(raw.replace(/,/g, ""));
    const pct = Number.isFinite(parsed) ? parsed / 100 : inputs.revenueSharePct;
    const next = normalizeInputs({ ...inputs, revenueSharePct: pct });
    setInputs(next);
    setDrafts((current) => ({
      ...current,
      revenueSharePct: formatFieldValue(next.revenueSharePct, 2),
    }));
    setBpsDraft(String(revenueShareBps(next.revenueSharePct)));
  }

  return (
    <div className="calcShell">
      <div className="calcIntro">
        <p className="calcLead">
          {earlyPay ? cardRevenueEarlyPayCopy : cardRevenueStandardCopy}
        </p>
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
                  <label htmlFor={inputId}>{field.label}</label>
                  <div className="calcNumberWrap">
                    {field.prefix ? <span aria-hidden="true">{field.prefix}</span> : null}
                    <input
                      id={inputId}
                      className="calcNumber tabular-nums"
                      inputMode="decimal"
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
                  onChange={(event) => updateFromSlider(field.key, event.target.value, field.fractionDigits)}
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
          <dl className="calcResultGrid">
            <div className="calcResultPrimary">
              <dt>Illustrative monthly card revenue</dt>
              <dd className="tabular-nums">{formatUsd(result.monthlyRevenue, 2)}</dd>
            </div>
            <div className="calcResultPrimary">
              <dt>Illustrative annual card revenue to the platform</dt>
              <dd className="tabular-nums">{formatUsd(result.annualRevenue, 2)}</dd>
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
            {formatCount(inputs.crews)} crews x {formatUsd(inputs.monthlyPayout, 0)} x{" "}
            {formatPct(inputs.walletSharePct)} wallet x {formatPct(inputs.cardSharePct)} card x{" "}
            {formatPct(inputs.revenueSharePct, 2)} share.
          </p>
          <p className="calcDisclaimer">{cardRevenueDisclaimer}</p>
        </aside>
      </div>
    </div>
  );
}
