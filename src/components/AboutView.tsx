import React from 'react';
import { ChevronRight, Clock, Mail, MapPin } from 'lucide-react';
import { ActiveView } from '../types/content';
import {
  BOARD_OF_ADVISORS,
  CONTACT_DETAILS,
  FIRM_OVERVIEW,
  TEAM_MEMBERS,
} from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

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
        <span className="text-[#0B192C] font-medium">About Us & Leadership</span>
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

      {/* Our Commitment to Africa */}
      <section className="py-12 border-b border-[#E4DFD5]">
        <div className="bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Continental Mandate
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              Our Commitment to Africa
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base text-[#334155] leading-relaxed">
            {FIRM_OVERVIEW.commitmentToAfrica.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Roster (All 4 Authentic Portraits) */}
      <section className="py-12 space-y-10 border-b border-[#E4DFD5]">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
            Leadership & Multidisciplinary Team
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Commercial pilots, flight instructors, aviation strategists, investigative scientists,
            and air law specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="gloss-card border border-[#E4DFD5] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                {member.portrait && (
                  <div className="w-32 h-36 sm:w-36 sm:h-44 rounded-lg overflow-hidden border border-[#E4DFD5] shrink-0">
                    <EditorialImage
                      src={member.portrait}
                      alt={member.portraitAlt || member.name}
                      aspectClass="w-full h-full"
                      objectPosition="top"
                      fallbackTitle={member.name}
                      priority={member.id === 'prof-angelo-dube'}
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <p className="font-mono text-xs font-medium text-[#92400E] uppercase tracking-wider">
                    {member.role}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#475569]">{member.credentials}</p>
                </div>
              </div>

              <p className="text-sm text-[#334155] leading-relaxed">{member.bio}</p>

              <ul className="pt-4 border-t border-[#E4DFD5] space-y-1.5 text-xs text-[#334155]">
                {member.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span className="font-mono text-[#92400E]">—</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Board of Expert Advisors */}
        <div className="pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-4">
            Board of Expert Advisors
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BOARD_OF_ADVISORS.map((advisor) => (
              <div
                key={advisor.name}
                className="p-4 gloss-card border border-[#E4DFD5] rounded-lg"
              >
                <p className="font-serif text-base font-semibold text-[#0B192C]">
                  {advisor.name}
                </p>
                <p className="mt-1 text-xs text-[#475569]">{advisor.title}</p>
              </div>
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
              Platforms:{' '}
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
