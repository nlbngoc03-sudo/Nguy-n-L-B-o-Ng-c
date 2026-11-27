import { ABOUT_FEATURES } from '../data/warehouseData';
import type { NavSectionId } from './Navbar';

interface AboutSectionProps {
  onNavigate: (sectionId: NavSectionId | 'pricing') => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section className="w-full bg-surface py-20" id="about">
      <div className="max-w-7xl mx-auto px-5">
        <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
          Overview &amp; Market Advantage
        </span>
        <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary max-w-3xl mb-10 [text-wrap:balance]">
          WABS Logistics – Elevating Supply Chains in Central Vietnam
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              Da Nang is the main economic hub of Central Vietnam, hosting key industries like
              textiles, consumer goods, construction materials, and machinery. With the region’s
              largest seaport and international airport, Da Nang offers huge supply chain potential.
            </p>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              As the local economy grows, the demand for professional warehousing is rising. WABS
              Logistics provides smart, flexible storage solutions that help businesses remove
              traditional warehouse barriers:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
              {ABOUT_FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-border-line/50 hover:shadow-md transition-shadow duration-150"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm bg-secondary-container shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[17px] leading-[22px] font-bold tracking-[-0.01em] text-primary">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[23px] text-on-surface-variant">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 bg-primary text-on-primary rounded-2xl p-7 shadow-lg space-y-4">
            <h3 className="text-[13px] leading-[18px] font-bold uppercase tracking-widest text-secondary-container">
              Overview Contents
            </h3>
            <ol className="space-y-3 text-[15px] leading-[23px] text-on-primary-container list-decimal list-inside">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-secondary-container transition-colors"
                >
                  WABS Logistics – Elevating Supply Chains in Central Vietnam
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('location');
                  }}
                  className="hover:text-secondary-container transition-colors"
                >
                  Strategic Location in Central Vietnam’s Logistics Hub
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-secondary-container transition-colors"
                >
                  Meeting Diverse Needs – Cost Optimization Solutions
                </a>
                <ul className="mt-2 ml-5 space-y-1.5 text-on-primary-container/80 list-disc list-inside">
                  <li>3PL Shared Warehousing &amp; Distribution</li>
                  <li>Custom Dedicated Storage Zones</li>
                  <li>Rent by Area (m²) or Volume (m³/CBM)</li>
                </ul>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('pricing');
                  }}
                  className="hover:text-secondary-container transition-colors"
                >
                  Flexible &amp; Competitive Pricing
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-secondary-container transition-colors"
                >
                  Contact Information
                </a>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
