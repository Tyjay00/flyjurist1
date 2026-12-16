import React from 'react';
import { ExternalLink, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { ActiveView, ServiceTrack } from '../types/content';
import { CONTACT_DETAILS, EXTERNAL_LINKS, FIRM_OVERVIEW, SITE_ASSETS } from '../data/flyingJuristData';

interface FooterProps {
  onNavigate: (view: ActiveView, serviceTrack?: ServiceTrack) => void;
  onOpenConsultation: (topic?: string) => void;
}

const SOCIAL_LINKS = [
  { label: 'Facebook', href: EXTERNAL_LINKS.facebook, Icon: Facebook },
  { label: 'YouTube', href: EXTERNAL_LINKS.youtubeChannel, Icon: Youtube },
  { label: 'Twitter', href: EXTERNAL_LINKS.twitter, Icon: Twitter },
  { label: 'Instagram', href: EXTERNAL_LINKS.instagram, Icon: Instagram },
] as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  return (
    <footer className="bg-[#06101E] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Institutional Identity */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Flying Jurist Home"
              className="inline-flex items-center cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B35] rounded-sm"
            >
              <img
                src={SITE_ASSETS.footerLogo}
                alt="Flying Jurist"
                className="h-10 w-auto object-contain"
              />
            </button>
            <p className="text-xs font-medium tracking-wider uppercase text-[#D49B35]">
              {FIRM_OVERVIEW.tagline}
            </p>
            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Operating at the intersection of aviation law, policy, regulation, commercial strategy,
              and industry development across Africa.
            </p>
            <div className="pt-2 text-xs text-[#94A3B8] space-y-1">
              <p>{CONTACT_DETAILS.city}</p>
              <p className="font-mono">{CONTACT_DETAILS.hours}</p>
            </div>
          </div>

          {/* Our Services */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D49B35]">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'regulatory-advisory')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  01. Regulatory Advisory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'market-development')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  02. Market Development
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'data-intelligence')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  03. Data and Intelligence
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'policy-research')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  04. Policy Research
                </button>
              </li>
            </ul>
          </div>

          {/* Ecosystem, Foundations & Editorial */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D49B35]">
              Ecosystem & Practice
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href={EXTERNAL_LINKS.aviationIndaba}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Aviation Indaba</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.lenonoFoundation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Lenono Foundation</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.magazine}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Magazine Site</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>YouTube @FlyingJurist</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Team & Profiles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Flying Jurist Blog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About, Vision & Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D49B35]">
              Direct Channels
            </h3>
            <div className="space-y-2 text-sm text-[#CBD5E1]">
              <p>
                Advisory & General:{' '}
                <a
                  href={`mailto:${CONTACT_DETAILS.generalEmail}`}
                  className="text-white underline decoration-white/30 hover:decoration-[#D49B35] transition-colors"
                >
                  {CONTACT_DETAILS.generalEmail}
                </a>
              </p>
              <p>
                Media & Foundations:{' '}
                <a
                  href={`mailto:${CONTACT_DETAILS.indabaEmail}`}
                  className="text-white underline decoration-white/30 hover:decoration-[#D49B35] transition-colors"
                >
                  {CONTACT_DETAILS.indabaEmail}
                </a>
              </p>
              <p className="text-xs text-[#94A3B8] pt-1">
                Social Handle: {CONTACT_DETAILS.socialHandle}
              </p>
            </div>

            <div className="pt-1 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                Follow Flying Jurist
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#E2E8F0] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D49B35]/50 rounded-md transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#D49B35] shrink-0" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold gloss-brass-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
              >
                Schedule Advisory Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} {CONTACT_DETAILS.company}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Aviation Law & Regulatory Advisory</span>
            <span aria-hidden="true">·</span>
            <span>Lenono Foundation & Aviation Indaba Partner</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
