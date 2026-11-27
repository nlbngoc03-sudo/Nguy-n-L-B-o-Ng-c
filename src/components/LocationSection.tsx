import { Factory, Truck, Zap } from 'lucide-react';
import { LOCATION_CARDS } from '../data/warehouseData';

export function LocationSection() {
  return (
    <section className="w-full bg-ice-blue py-20" id="location">
      <div className="max-w-7xl mx-auto px-5">
        <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
          Strategic Location &amp; Connectivity
        </span>
        <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary max-w-3xl mb-4 [text-wrap:balance]">
          Strategic Location at Central Vietnam’s Logistics Gate
        </h2>
        <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-2xl mb-10">
          Need frequent truck and container shipments? Looking for a convenient warehouse location
          with no truck bans? Hoa Khanh Industrial Zone, Lien Chieu District, Da Nang.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LOCATION_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-border-line/50 hover:shadow-md hover:-translate-y-1 transition-all duration-150"
            >
              {card.type === 'badge' ? (
                <div className="flex items-center justify-between mb-3">
                  {card.icon === 'truck' ? (
                    <Truck className="w-7 h-7 text-secondary" aria-hidden="true" />
                  ) : (
                    <Factory className="w-7 h-7 text-secondary" aria-hidden="true" />
                  )}
                  <span className="text-[12px] leading-[16px] font-bold text-secondary uppercase tracking-[0.08em]">
                    {card.badge}
                  </span>
                </div>
              ) : (
                <div className="font-display text-[32px] leading-[35px] font-extrabold text-secondary mb-2 tabular-nums">
                  {card.metric}
                </div>
              )}
              <h3 className="font-display text-[18px] leading-[26px] font-semibold text-primary mb-2">
                {card.title}
              </h3>
              <p className="text-[15px] leading-[23px] text-on-surface-variant">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-primary text-on-primary rounded-2xl p-6 shadow-md flex items-center gap-4">
          <Zap className="w-7 h-7 text-secondary-container shrink-0" aria-hidden="true" />
          <p className="font-display text-[17px] leading-[24px] font-bold text-on-primary">
            Value impact: shorter delivery times, lower last-mile shipping costs, and goods that
            keep moving smoothly.
          </p>
        </div>
      </div>
    </section>
  );
}
