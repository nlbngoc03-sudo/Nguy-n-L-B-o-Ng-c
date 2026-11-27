import { ClipboardCheck, Flame, ShieldCheck, Video } from 'lucide-react';
import { SAFETY_PILLARS, TARGET_SOLUTIONS } from '../data/warehouseData';

const SAFETY_ICONS = {
  flame: Flame,
  video: Video,
  clipboard: ClipboardCheck,
  shield: ShieldCheck,
};

export function SolutionsAndSafetySection() {
  return (
    <>
      {/* 7. Target Solutions Section */}
      <section className="w-full bg-ice-blue py-20" id="solutions">
        <div className="max-w-7xl mx-auto px-5">
          <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
            Target Solutions
          </span>
          <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary max-w-3xl mb-10 [text-wrap:balance]">
            Built for the way your industry moves
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TARGET_SOLUTIONS.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-lowest rounded-2xl p-7 shadow-sm border border-border-line/50 hover:shadow-md transition-shadow duration-150"
              >
                <h3 className="font-display text-[18px] leading-[26px] font-semibold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[23px] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Safety, Compliance & Pricing Commitment */}
      <section className="w-full bg-surface py-20" id="safety">
        <div className="max-w-7xl mx-auto px-5">
          <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
            Safety, Compliance &amp; Pricing Commitment
          </span>
          <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary max-w-3xl mb-10 [text-wrap:balance]">
            Your cargo, protected at every level
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = SAFETY_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-border-line/50 overflow-hidden relative"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-1 bg-secondary-container"
                    aria-hidden="true"
                  />
                  <Icon className="w-7 h-7 text-secondary mb-3" aria-hidden="true" />
                  <h3 className="font-display text-[17px] leading-[22px] font-bold tracking-[-0.01em] text-primary mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            className="mt-8 bg-primary text-on-primary rounded-2xl p-7 shadow-md space-y-2"
            id="pricing"
          >
            <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary-container">
              Pricing Philosophy
            </span>
            <p className="font-display text-[18px] leading-[26px] font-semibold text-on-primary">
              “Heavy Lifting, Smart Storing – Maximizing Every Cubic Meter, Upholding Every Trust.”
              Flexible pay-as-you-use pricing: pay only for what you use.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
