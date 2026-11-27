import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

const FOOTER_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'location', label: 'Location' },
  { id: 'calculator', label: 'CBM Calculator' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-primary text-on-primary py-10">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <BrandLogo variant="dark" />
            <span className="font-display text-[18px] leading-[26px] font-semibold text-on-primary">
              WABS Logistics
            </span>
          </div>
          <p className="text-[15px] leading-[23px] text-on-primary-container">
            Shared &amp; On-Demand Warehousing, 3PL Fulfillment, and Regional Distribution in Da
            Nang, Vietnam.
          </p>
          <div className="inline-flex items-center gap-1.5 text-[12px] leading-[16px] font-bold uppercase tracking-[0.06em] text-secondary-container pt-1">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>PCCC Certified · 100% Cargo Insured</span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-[17px] leading-[22px] font-bold text-on-primary">
            Quick Links
          </h3>
          <ul className="space-y-2 text-[15px] leading-[23px] text-on-primary-container">
            {FOOTER_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-[17px] leading-[22px] font-bold text-on-primary">
            Connect &amp; Contact
          </h3>
          <ul className="space-y-2.5 text-[15px] leading-[23px] text-on-primary-container">
            <li className="flex items-start gap-2">
              <MapPin
                className="w-4 h-4 text-secondary-container shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>Hoa Khanh Industrial Zone, Lien Chieu, Da Nang, Vietnam</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary-container shrink-0" aria-hidden="true" />
              <a href="tel:+84969361232" className="hover:text-on-primary transition-colors">
                Hotline: 096 936 12 32
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-secondary-container shrink-0" aria-hidden="true" />
              <a
                href="mailto:wabs.warehouse@gmail.com"
                className="hover:text-on-primary transition-colors"
              >
                wabs.warehouse@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 mt-10 pt-5 border-t border-on-primary/10 text-center text-[13px] leading-[18px] font-semibold text-on-primary-container">
        © 2025 WABS Logistics. All rights reserved.
      </div>
    </footer>
  );
}
