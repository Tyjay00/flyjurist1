import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Mail, ShieldCheck, Users } from 'lucide-react';
import { ActiveView, TeamMember } from '../types/content';
import {
  BOARD_OF_ADVISORS,
  CONTACT_DETAILS,
  TEAM_MEMBERS,
} from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

interface TeamViewProps {
  onNavigate: (view: ActiveView) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember>(TEAM_MEMBERS[0]);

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
        <span className="text-[#0B192C] font-medium">Team Details & Profiles</span>
      </nav>

      {/* Header */}
      <div className="max-w-3xl space-y-4 pb-10 border-b border-[#E4DFD5]">
        <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
          Leadership & Specialist Directory
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
          Multidisciplinary Aviation Leaders, Pilots & Legal Scholars.
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          Inspect full executive profiles across our Johannesburg legal, internationalisation,
          business development, and forensic investigative practices, alongside our Board of Expert Advisors.
        </p>
      </div>

      {/* Featured Interactive Executive Spotlight */}
      <section className="py-10 border-b border-[#E4DFD5]">
        <div
          role="tablist"
          aria-label="Select Team Profile"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl mb-8"
        >
          {TEAM_MEMBERS.map((member) => {
            const active = selectedMember.id === member.id;
            return (
              <button
                key={member.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedMember(member)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'gloss-navy-btn text-white'
                    : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/70'
                }`}
              >
                {member.name}
              </button>
            );
          })}
        </div>

        <article className="gloss-card border border-[#E4DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {selectedMember.portrait && (
            <div className="lg:col-span-4 bg-[#F3EFE7] border-b lg:border-b-0 lg:border-r border-[#E4DFD5]">
              <EditorialImage
                src={selectedMember.portrait}
                alt={selectedMember.portraitAlt || selectedMember.name}
                aspectClass="aspect-[4/4] lg:aspect-auto lg:h-full min-h-[300px]"
                objectPosition="top"
                fallbackTitle={selectedMember.name}
                priority
              />
            </div>
          )}

          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                  {selectedMember.role}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0B192C]">
                  {selectedMember.name}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#475569]">
                  {selectedMember.credentials}
                </p>
              </div>

              <p className="text-base text-[#334155] leading-relaxed">
                {selectedMember.bio}
              </p>

              <div className="pt-4 border-t border-[#E4DFD5]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-3">
                  Core Mandates & Areas of Expertise
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedMember.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="p-3 bg-[#F3EFE7]/70 border border-[#E4DFD5] rounded-lg text-xs font-medium text-[#0B192C] flex items-start gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#92400E] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4DFD5] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenConsultation(`Briefing with ${selectedMember.name}`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold gloss-navy-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Request Consultation with {selectedMember.name.split(' ').slice(-1)[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-[#475569]">{CONTACT_DETAILS.city}</span>
            </div>
          </div>
        </article>
      </section>

      {/* Complete Team Profiles Grid */}
      <section className="py-12 border-b border-[#E4DFD5] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Complete Executive Roster
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              All Flying Jurist Team Profiles
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#475569]">
            <Users className="w-4 h-4 text-[#92400E]" />
            <span>{TEAM_MEMBERS.length} Practice Leads</span>
          </span>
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

              <div className="pt-4 border-t border-[#E4DFD5] space-y-4">
                <ul className="space-y-1.5 text-xs text-[#334155]">
                  {member.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="font-mono text-[#92400E]">—</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Inspect spotlight profile ↑
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Board of Expert Advisors */}
      <section className="pt-12 space-y-6">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
            Continental Advisory Counsel
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
            Board of Expert Advisors
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BOARD_OF_ADVISORS.map((advisor) => (
            <div
              key={advisor.name}
              className="p-5 gloss-card border border-[#E4DFD5] rounded-xl space-y-1.5"
            >
              <p className="font-serif text-lg font-semibold text-[#0B192C]">
                {advisor.name}
              </p>
              <p className="text-xs text-[#475569]">{advisor.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
