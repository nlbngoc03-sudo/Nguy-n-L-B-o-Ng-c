import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type NavSectionId = 'home' | 'about' | 'services' | 'location' | 'calculator' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenPortal: () => void;
  isPortalLoggedIn: boolean;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'location', label: 'Location' },
  { id: 'calculator', label: 'CBM Calculator' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  onNavigate,
  onOpenPortal,
  isPortalLoggedIn,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-border-line/60">
      <div className="h-16 max-w-7xl mx-auto px-5 flex items-center justify-between gap-6">
        {/* Zone 1: Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
        >
          <BrandLogo />
          <span className="font-display text-[17px] leading-[22px] font-bold text-primary tracking-[-0.01em] whitespace-nowrap shrink-0">
            WABS Logistics
          </span>
        </a>

        {/* Zone 2: Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`text-[13px] leading-[18px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-bold px-3 py-1.5 rounded-lg'
                    : 'font-semibold text-on-surface-variant hover:text-on-surface px-1 py-1.5 rounded-lg'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenPortal}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-lg border-2 border-primary text-primary text-[13px] leading-[18px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isPortalLoggedIn ? 'Client Portal' : 'Client Portal Login'}
          </button>

          <a
            href="#calculator"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('calculator');
            }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-fixed text-[13px] leading-[18px] font-semibold hover:bg-secondary-fixed-dim transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Get an Instant Quote
          </a>

          <button
            type="button"
            onClick={onOpenPortal}
            aria-label={isPortalLoggedIn ? 'Open Client Portal Account' : 'Sign in to Client Portal'}
            title={isPortalLoggedIn ? 'Client Portal (Signed In)' : 'Client Portal Login'}
            className="hidden sm:flex w-9 h-9 rounded-full bg-primary text-on-primary items-center justify-center hover:bg-primary-container transition-colors duration-150 shrink-0 cursor-pointer relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            {isPortalLoggedIn && (
              <span
                className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-secondary-container border-2 border-surface"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-primary hover:bg-ice-blue transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-border-line px-5 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:bg-ice-blue hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-border-line flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPortal();
              }}
              className="w-full py-2.5 px-4 rounded-lg border-2 border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              {isPortalLoggedIn ? 'Open Client Portal (Active)' : 'Client Portal Login'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
