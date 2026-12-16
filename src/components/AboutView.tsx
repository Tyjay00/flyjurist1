import React from 'react';
import { ArrowRight, ChevronRight, Clock, ExternalLink, Mail, MapPin, Users } from 'lucide-react';
import { ActiveView } from '../types/content';
import {
  CONTACT_DETAILS,
  EXTERNAL_LINKS,
  FIRM_OVERVIEW,
} from '../data/flyingJuristData';

interface AboutViewProps {
  onNavigate: (view: ActiveView) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#475569] mb-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-[#0B192C] transition-colors cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#0B192C] font-medium">About Us</span>
      </nav>

      {/* About Us Lead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#E4DFD5]">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
            About Flying Jurist
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
            {FIRM_OVERVIEW.tagline}.
          </h1>
          <p className="text-sm font-medium text-[#475569]">
            {CONTACT_DETAILS.company} · {CONTACT_DETAILS.city}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold gloss-navy-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>View Team Details & Profiles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base text-[#334155] leading-relaxed">
          {FIRM_OVERVIEW.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Our Vision & Our Mission (Glossy Split) */}
      <section className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#E4DFD5]">
        <article className="gloss-dark text-[#FAF9F6] border border-white/15 rounded-xl p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#D49B35]">
            01. Our Vision
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
            A Progressive, Innovative & Globally Competitive African Industry.
          </h2>
          <p className="text-base text-[#CBD5E1] leading-relaxed">
            {FIRM_OVERVIEW.vision}
          </p>
        </article>

        <article className="gloss-card border border-[#E4DFD5] rounded-xl p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#92400E]">
            02. Our Mission
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-snug">
            Specialised Counsel Strengthening Institutions & Investment.
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            {FIRM_OVERVIEW.mission}
          </p>
        </article>
      </section>

      {/* Our Commitment to Africa & Foundation Partnership */}
      <section className="py-12 border-b border-[#E4DFD5]">
        <div className="bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Continental Mandate
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              Our Commitment to Africa
            </h2>
            <a
              href={EXTERNAL_LINKS.lenonoFoundation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#92400E] hover:text-[#0B192C] pt-1"
            >
              <span>Partner: Lenono Foundation</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base text-[#334155] leading-relaxed">
            {FIRM_OVERVIEW.commitmentToAfrica.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Johannesburg Practice Desk & Hours */}
      <section className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 gloss-card border border-[#E4DFD5] rounded-xl space-y-2">
          <MapPin className="w-5 h-5 text-[#92400E]" />
          <h3 className="font-serif text-lg font-semibold text-[#0B192C]">Johannesburg Chambers</h3>
          <p className="text-sm text-[#334155]">{CONTACT_DETAILS.city}</p>
          <p className="text-xs text-[#475569]">Serving Southern & Continental African Airspace</p>
        </div>

        <div className="p-6 gloss-card border border-[#E4DFD5] rounded-xl space-y-2">
          <Clock className="w-5 h-5 text-[#92400E]" />
          <h3 className="font-serif text-lg font-semibold text-[#0B192C]">Consultation Hours</h3>
          <p className="text-sm text-[#334155] font-mono">{CONTACT_DETAILS.hours}</p>
          <p className="text-xs text-[#475569]">By scheduled briefing or urgent operator mandate</p>
        </div>

        <div className="p-6 gloss-card border border-[#E4DFD5] rounded-xl space-y-3">
          <Mail className="w-5 h-5 text-[#92400E]" />
          <h3 className="font-serif text-lg font-semibold text-[#0B192C]">Direct Correspondence</h3>
          <div className="text-xs text-[#334155] space-y-1">
            <p>
              General:{' '}
              <a href={`mailto:${CONTACT_DETAILS.generalEmail}`} className="underline">
                {CONTACT_DETAILS.generalEmail}
              </a>
            </p>
            <p>
              Secretariat:{' '}
              <a href={`mailto:${CONTACT_DETAILS.indabaEmail}`} className="underline">
                {CONTACT_DETAILS.indabaEmail}
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenConsultation('General Advisory Inquiry')}
            className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] cursor-pointer"
          >
            Open Inquiry Desk →
          </button>
        </div>
      </section>
    </div>
  );
};
