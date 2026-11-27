import { Layers, Lock, Truck, Warehouse } from 'lucide-react';
import { CORE_SERVICES } from '../data/warehouseData';

const SERVICE_ICONS = {
  layers: Layers,
  lock: Lock,
  warehouse: Warehouse,
  truck: Truck,
};

export function ServicesSection() {
  return (
    <section className="w-full bg-surface py-20" id="services">
      <div className="max-w-7xl mx-auto px-5">
        <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
          Core Services &amp; Flexible Solutions
        </span>
        <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary max-w-3xl mb-10 [text-wrap:balance]">
          Meeting Diverse Needs – Optimizing Operating Costs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <div
                key={service.title}
                className="bg-surface-container-lowest rounded-2xl p-7 shadow-sm border border-border-line/50 hover:shadow-md hover:-translate-y-1 transition-all duration-150"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-primary flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[18px] leading-[26px] font-semibold text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[23px] text-on-surface-variant">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
