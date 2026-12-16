import React, { useEffect, useState } from 'react';
import { ExternalLink, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveView } from '../types/content';
import { EXTERNAL_LINKS, SITE_ASSETS } from '../data/flyingJuristData';
import { EASE_EDITORIAL } from './MotionPrimitives';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenConsultation: (topic?: string) => void;
  onOpenSearch: () => void;
}

const INTERNAL_TABS: { id: ActiveView; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'blog', label: 'Blog' },
];

const EXTERNAL_TABS: { id: string; label: string; href: string }[] = [
  { id: 'magazine', label: 'Magazine', href: EXTERNAL_LINKS.magazine },
  { id: 'aviation-indaba', label: 'Aviation Indaba', href: EXTERNAL_LINKS.aviationIndaba },
  { id: 'lenono-foundation', label: 'Lenono Foundation', href: EXTERNAL_LINKS.lenonoFoundation },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  onOpenConsultation,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 12;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (view: ActiveView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 border-b transition-shadow duration-200 ${
        isScrolled
          ? 'border-[#CBD5E1] shadow-[0_8px_24px_-12px_rgba(11,25,44,0.14)]'
          : 'border-[#DCE4F0] shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-5">
        {/* Zone 1: Authentic Flying Jurist Brand Mark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="Flying Jurist Home"
          className="flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded-sm cursor-pointer py-1 transition-opacity hover:opacity-85"
        >
          <img
            src={SITE_ASSETS.wordmarkLogo}
            alt="Flying Jurist"
            className="h-9 lg:h-10 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Single-line navigation links with gliding spring underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#334155]"
        >
          {INTERNAL_TABS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded-sm ${
                  isActive
                    ? 'text-[#0B192C] font-semibold'
                    : 'text-[#475569] hover:text-[#0B192C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B45309] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}

          {EXTERNAL_TABS.map((tab) => (
            <a
              key={tab.id}
              href={tab.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 text-[#475569] hover:text-[#92400E] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded-sm"
            >
              <span>{tab.label}</span>
              <ExternalLink
                className="w-3 h-3 opacity-60 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Global Search + Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Flying Jurist"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B192C] bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C]"
          >
            <Search className="w-3.5 h-3.5 text-[#92400E]" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF9F6] gloss-navy-btn hover:brightness-110 active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B192C]"
          >
            Consult Us
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B192C] hover:bg-[#F4F7FB] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle brass-and-navy luxury accent rule */}
      <div
        className="h-[1px] w-full bg-gradient-to-r from-[#0B192C]/30 via-[#D49B35]/60 to-transparent"
        aria-hidden="true"
      />

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden border-t border-[#DCE4F0] bg-white"
          >
            <div className="px-4 py-4 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-3 text-base font-medium text-[#0B192C] bg-[#F4F7FB] border border-[#DCE4F0] rounded-md mb-2"
              >
                <Search className="w-4 h-4 text-[#92400E]" />
                <span>Search Articles, Services & Video</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelect('home')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors ${
                  activeView === 'home'
                    ? 'bg-[#F4F7FB] text-[#0B192C] font-semibold'
                    : 'text-[#334155] hover:bg-[#F4F7FB]'
                }`}
              >
                Home
              </button>

              {INTERNAL_TABS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-[#F4F7FB] text-[#0B192C] font-semibold'
                        : 'text-[#334155] hover:bg-[#F4F7FB]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-2 mt-2 border-t border-[#DCE4F0] space-y-1">
                {EXTERNAL_TABS.map((tab) => (
                  <a
                    key={tab.id}
                    href={tab.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-[#334155] hover:text-[#0B192C] hover:bg-[#F4F7FB] rounded-md transition-colors"
                  >
                    <span>{tab.label}</span>
                    <ExternalLink className="w-4 h-4 opacity-70" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-[#DCE4F0]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full px-4 py-3 text-sm font-medium text-[#FAF9F6] gloss-navy-btn rounded-md transition-all"
                >
                  Consult Us
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
