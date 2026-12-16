import React, { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { ActiveView } from '../types/content';
import { EXTERNAL_LINKS, SITE_ASSETS } from '../data/flyingJuristData';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenConsultation: (topic?: string) => void;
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
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (view: ActiveView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FCFAF7]/90 backdrop-blur-xl border-b border-[#E4DFD5] shadow-[0_1px_12px_rgba(6,16,30,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Authentic Flying Jurist Brand Mark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="Flying Jurist Home"
          className="flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded-sm cursor-pointer py-1"
        >
          <img
            src={SITE_ASSETS.wordmarkLogo}
            alt="Flying Jurist"
            className="h-9 lg:h-10 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Single-line navigation links (Internal tabs + Direct External Site Redirects) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#334155]"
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
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#B45309] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}

          {EXTERNAL_TABS.map((tab) => (
            <a
              key={tab.id}
              href={tab.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 text-[#475569] hover:text-[#92400E] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded-sm"
            >
              <span>{tab.label}</span>
              <ExternalLink className="w-3 h-3 opacity-60 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF9F6] gloss-navy-btn hover:brightness-110 rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B192C]"
          >
            Consult Us
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B192C] hover:bg-[#F3EFE7] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4DFD5] bg-[#FCFAF7] px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors ${
              activeView === 'home'
                ? 'bg-[#F3EFE7] text-[#0B192C] font-semibold'
                : 'text-[#334155] hover:bg-[#F3EFE7]/60'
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
                    ? 'bg-[#F3EFE7] text-[#0B192C] font-semibold'
                    : 'text-[#334155] hover:bg-[#F3EFE7]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-[#E4DFD5] space-y-1">
            {EXTERNAL_TABS.map((tab) => (
              <a
                key={tab.id}
                href={tab.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-[#334155] hover:text-[#92400E] hover:bg-[#F3EFE7]/60 rounded-md transition-colors"
              >
                <span>{tab.label}</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E4DFD5]">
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
      )}
    </header>
  );
};
