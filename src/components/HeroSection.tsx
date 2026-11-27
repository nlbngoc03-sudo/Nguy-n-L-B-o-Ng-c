import { STATS_BAR } from '../data/warehouseData';

interface HeroSectionProps {
  onCalculateClick: () => void;
  onBookTourClick: () => void;
}

export function HeroSection({ onCalculateClick, onBookTourClick }: HeroSectionProps) {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="w-full bg-ice-blue py-16 lg:py-24 overflow-hidden" id="home">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-[12px] leading-[16px] font-bold uppercase text-secondary tracking-[0.08em]">
              3PL Shared &amp; On-Demand Warehousing
            </span>
            <h1 className="font-display text-[38px] leading-[44px] lg:text-[64px] lg:leading-[74px] font-extrabold tracking-[-0.02em] text-primary [text-wrap:balance]">
              Heavy Lifting, <span className="text-secondary">Smart Storing</span>
            </h1>
            <p className="font-display text-[18px] leading-[26px] font-semibold text-primary">
              Maximizing Every Cubic Meter, Upholding Every Trust
            </p>
            <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-xl">
              Flexible 3PL shared warehousing &amp; fulfillment services in Central Vietnam. Lease by
              floor space (m²) or volume (m³/CBM). Easy, cost-effective storage for FMCG,
              Manufacturing, Import-Export, and E-commerce businesses.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="button"
                onClick={onCalculateClick}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-[15px] leading-[20px] font-bold shadow-sm hover:bg-secondary-fixed-dim hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Calculate Storage Costs
              </button>
              <button
                type="button"
                onClick={onBookTourClick}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-surface-container-lowest text-primary text-[15px] leading-[20px] font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Book a Warehouse Tour
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-surface-container-lowest/75 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-border-line/60">
              <svg
                aria-label="Isometric warehouse and logistics illustration"
                className="w-full h-auto"
                role="img"
                viewBox="0 0 420 360"
              >
                <g stroke="#152847" strokeLinejoin="round" strokeWidth="2.5">
                  <polygon fill="#DDE5EF" points="210,300 40,205 210,110 380,205" />
                  <polygon fill="#152847" points="40,205 40,150 210,245 210,300" />
                  <polygon fill="#2c3e5e" points="380,205 380,150 210,245 210,300" />
                  <polygon fill="#f7f9fb" points="40,150 210,55 380,150 210,245" />
                  <g fill="#ffc247">
                    <polygon points="120,160 150,143 180,160 150,177" />
                    <polygon points="170,132 200,115 230,132 200,149" />
                    <polygon points="230,160 260,143 290,160 260,177" />
                    <polygon points="180,188 210,171 240,188 210,205" />
                  </g>
                  <g fill="#152847">
                    <polygon points="200,200 215,192 230,200 215,208" />
                  </g>
                </g>
                <g
                  fill="none"
                  stroke="#ffc247"
                  strokeDasharray="2 9"
                  strokeLinecap="round"
                  strokeWidth="3"
                >
                  <path d="M20 330 L120 280 L210 325 L330 262 L400 300" />
                </g>
                <g fill="#ffc247" stroke="#152847" strokeWidth="2">
                  <circle cx="120" cy="280" r="7" />
                  <circle cx="330" cy="262" r="7" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Bar (Deep Navy) */}
      <section className="w-full bg-primary text-on-primary py-12" aria-label="Facility Highlights">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {STATS_BAR.map((stat) => (
            <div key={stat.value} className="space-y-1">
              <div className="font-display text-[32px] leading-[35px] font-extrabold text-secondary-container tabular-nums">
                {stat.value}
              </div>
              <p className="text-[15px] leading-[23px] text-on-primary-container">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
