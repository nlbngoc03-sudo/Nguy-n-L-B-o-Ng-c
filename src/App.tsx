import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import {
  CbmCalculatorSection,
  type CalculatorQuotePayload,
} from './components/CbmCalculatorSection';
import { ClientPortalModal } from './components/ClientPortalModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SolutionsAndSafetySection } from './components/SolutionsAndSafetySection';

const OBSERVED_SECTIONS: NavSectionId[] = [
  'home',
  'about',
  'location',
  'services',
  'calculator',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [prefilledQuote, setPrefilledQuote] = useState<CalculatorQuotePayload | null>(null);
  const [inquiryMode, setInquiryMode] = useState<'quote' | 'tour'>('quote');
  const [portalOpen, setPortalOpen] = useState(false);
  const [isPortalLoggedIn, setIsPortalLoggedIn] = useState(false);
  const [clientEmail, setClientEmail] = useState('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerOffset = 64;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId;
            if (OBSERVED_SECTIONS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const id of OBSERVED_SECTIONS) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: NavSectionId | 'pricing') => {
    if (sectionId !== 'pricing') {
      setActiveSection(sectionId);
    }
    scrollToSection(sectionId);
  };

  const handleBookTourClick = () => {
    setInquiryMode('tour');
    setActiveSection('contact');
    scrollToSection('contact');
  };

  const handleRequestFormalQuote = (payload: CalculatorQuotePayload) => {
    setInquiryMode('quote');
    setPrefilledQuote({ ...payload });
    setActiveSection('contact');
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar
        activeSection={activeSection}
        onNavigate={(id) => handleNavigate(id)}
        onOpenPortal={() => setPortalOpen(true)}
        isPortalLoggedIn={isPortalLoggedIn}
      />

      <main className="w-full pt-16 bg-surface flex-1">
        <div className="flex flex-col w-full">
          <HeroSection
            onCalculateClick={() => handleNavigate('calculator')}
            onBookTourClick={handleBookTourClick}
          />
          <AboutSection onNavigate={handleNavigate} />
          <LocationSection />
          <ServicesSection />
          <CbmCalculatorSection onRequestFormalQuote={handleRequestFormalQuote} />
          <SolutionsAndSafetySection />
          <ContactSection
            prefilledQuote={prefilledQuote}
            inquiryMode={inquiryMode}
            onModeChange={setInquiryMode}
          />
        </div>
      </main>

      <Footer onNavigate={(id) => handleNavigate(id)} />

      <ClientPortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        isLoggedIn={isPortalLoggedIn}
        clientEmail={clientEmail}
        onLogin={(email) => {
          setClientEmail(email);
          setIsPortalLoggedIn(true);
        }}
        onLogout={() => {
          setIsPortalLoggedIn(false);
          setClientEmail('');
        }}
      />
    </div>
  );
}
