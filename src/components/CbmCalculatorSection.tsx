import { useMemo, useState } from 'react';
import { CARGO_PRESETS, HANDLING_TIERS } from '../data/warehouseData';

export interface CalculatorQuotePayload {
  cbm: number;
  monthlyCostVnd: number;
  totalCostVnd: number;
  duration: number;
  durationUnit: 'm' | 'd';
  handlingLabel: string;
  dimensionsText: string;
}

interface CbmCalculatorSectionProps {
  onRequestFormalQuote: (payload: CalculatorQuotePayload) => void;
}

const BASE_RATE_VND_PER_CBM_MONTH = 350000;

export function CbmCalculatorSection({ onRequestFormalQuote }: CbmCalculatorSectionProps) {
  const [lengthCm, setLengthCm] = useState<string>('120');
  const [widthCm, setWidthCm] = useState<string>('80');
  const [heightCm, setHeightCm] = useState<string>('100');
  const [quantity, setQuantity] = useState<string>('50');
  const [duration, setDuration] = useState<string>('3');
  const [durationUnit, setDurationUnit] = useState<'m' | 'd'>('m');
  const [handlingFactor, setHandlingFactor] = useState<string>('1');

  const calculation = useMemo(() => {
    const l = Math.max(0, parseFloat(lengthCm) || 0);
    const w = Math.max(0, parseFloat(widthCm) || 0);
    const h = Math.max(0, parseFloat(heightCm) || 0);
    const q = Math.max(0, parseFloat(quantity) || 0);
    const d = Math.max(0, parseFloat(duration) || 0);
    const multiplier = parseFloat(handlingFactor) || 1;

    const cbm = (l * w * h * q) / 1_000_000;
    const months = durationUnit === 'm' ? d : d / 30;
    const monthlyCostVnd = cbm * BASE_RATE_VND_PER_CBM_MONTH * multiplier;
    const totalCostVnd = monthlyCostVnd * months;

    const handlingTier =
      HANDLING_TIERS.find((t) => t.value === handlingFactor)?.label ??
      'Standard ambient storage';

    return {
      cbm,
      monthlyCostVnd,
      totalCostVnd,
      d,
      l,
      w,
      h,
      q,
      handlingTier,
    };
  }, [lengthCm, widthCm, heightCm, quantity, duration, durationUnit, handlingFactor]);

  const formattedCbm = calculation.cbm.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  });
  const formattedMonthly = Math.round(calculation.monthlyCostVnd).toLocaleString('en-US');
  const formattedTotal = Math.round(calculation.totalCostVnd).toLocaleString('en-US');

  const applyPreset = (preset: (typeof CARGO_PRESETS)[number]) => {
    setLengthCm(String(preset.l));
    setWidthCm(String(preset.w));
    setHeightCm(String(preset.h));
    setQuantity(String(preset.q));
  };

  const handleRequestQuote = () => {
    onRequestFormalQuote({
      cbm: calculation.cbm,
      monthlyCostVnd: Math.round(calculation.monthlyCostVnd),
      totalCostVnd: Math.round(calculation.totalCostVnd),
      duration: calculation.d,
      durationUnit,
      handlingLabel: calculation.handlingTier,
      dimensionsText: `${calculation.l}×${calculation.w}×${calculation.h} cm × ${calculation.q} units`,
    });
  };

  return (
    <section className="w-full bg-primary text-on-primary py-20" id="calculator">
      <div className="max-w-7xl mx-auto px-5">
        <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary-container mb-2">
          Instant Rate Estimator
        </span>
        <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-on-primary mb-3 [text-wrap:balance]">
          Interactive CBM &amp; Storage Rate Estimator
        </h2>
        <p className="text-[16px] leading-[26px] text-on-primary-container max-w-2xl mb-10">
          Enter your goods details for an instant, indicative estimate of volume and monthly cost.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-primary-container/60 rounded-2xl p-7 shadow-lg space-y-4">
            {/* Quick Cargo Presets */}
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <span className="text-[12px] font-semibold text-on-primary-container mr-1">
                Quick presets:
              </span>
              {CARGO_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-3 py-1.5 rounded-lg bg-primary/70 hover:bg-primary text-on-primary text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border border-on-primary/15"
                >
                  {preset.name} ({preset.l}×{preset.w}×{preset.h})
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                  htmlFor="calc-l"
                >
                  Length (cm)
                </label>
                <input
                  id="calc-l"
                  type="number"
                  min="1"
                  value={lengthCm}
                  onChange={(e) => setLengthCm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-mono text-[15px] tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                  htmlFor="calc-w"
                >
                  Width (cm)
                </label>
                <input
                  id="calc-w"
                  type="number"
                  min="1"
                  value={widthCm}
                  onChange={(e) => setWidthCm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-mono text-[15px] tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                  htmlFor="calc-h"
                >
                  Height (cm)
                </label>
                <input
                  id="calc-h"
                  type="number"
                  min="1"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-mono text-[15px] tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                  htmlFor="calc-q"
                >
                  Total Quantity (units)
                </label>
                <input
                  id="calc-q"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-mono text-[15px] tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>

              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                  htmlFor="calc-d"
                >
                  Storage Duration
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="calc-d"
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary font-mono text-[15px] tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                  <select
                    id="calc-u"
                    aria-label="Storage duration unit"
                    value={durationUnit}
                    onChange={(e) => setDurationUnit(e.target.value as 'm' | 'd')}
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest text-primary text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary-container cursor-pointer"
                  >
                    <option value="m">Months</option>
                    <option value="d">Days</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label
                className="block text-[13px] leading-[18px] font-semibold text-on-primary mb-1.5"
                htmlFor="calc-s"
              >
                Special Handling Needs
              </label>
              <select
                id="calc-s"
                value={handlingFactor}
                onChange={(e) => setHandlingFactor(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-primary text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary-container cursor-pointer"
              >
                {HANDLING_TIERS.map((tier) => (
                  <option key={tier.value} value={tier.value}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-[13px] leading-[18px] font-medium text-on-primary-container/85 pt-1">
              Indicative estimate only, based on a sample rate of 350,000 VND per CBM per month.
              Final pricing is confirmed in a formal quote.
            </p>
          </div>

          <div className="lg:col-span-5 bg-primary-container/60 rounded-2xl p-7 shadow-lg flex flex-col justify-center items-center text-center space-y-5">
            <div>
              <div
                className="font-mono text-[38px] leading-[44px] font-bold text-secondary-container tabular-nums"
                aria-live="polite"
              >
                {formattedCbm}
              </div>
              <div className="text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-on-primary-container mt-1">
                Estimated Total Volume (CBM)
              </div>
            </div>

            <div className="w-full h-px bg-on-primary/15" />

            <div>
              <div
                className="font-mono text-[36px] leading-[42px] font-bold text-secondary-container tabular-nums"
                aria-live="polite"
              >
                {formattedMonthly}
              </div>
              <div className="text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-on-primary-container mt-1">
                Estimated Monthly Cost (VND)
              </div>
            </div>

            <div className="font-mono text-[14px] leading-[20px] font-semibold text-on-primary-container tabular-nums">
              Total for period: {formattedTotal} VND
            </div>

            <button
              type="button"
              onClick={handleRequestQuote}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-[15px] leading-[20px] font-bold shadow-sm hover:bg-secondary-fixed-dim hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-container"
            >
              Request Formal Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
