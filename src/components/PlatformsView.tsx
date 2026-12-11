import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';
import { ActiveView, IndabaSession } from '../types/content';
import {
  CONTACT_DETAILS,
  INDABA_SESSIONS,
  INDUSTRY_PLATFORMS,
  SITE_ASSETS,
} from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

interface PlatformsViewProps {
  onNavigate: (view: ActiveView) => void;
}

type TrackFilter = 'All Sessions' | IndabaSession['track'];

const TRACK_FILTERS: TrackFilter[] = [
  'All Sessions',
  'Policy & Regulation',
  'Finance & Fleet',
  'Safety & 4IR',
  'Moot Court',
];

export const PlatformsView: React.FC<PlatformsViewProps> = ({ onNavigate }) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All Sessions');
  const [delegateName, setDelegateName] = useState('');
  const [delegateEmail, setDelegateEmail] = useState('');
  const [delegateRole, setDelegateRole] = useState('Regulator / Civil Aviation Authority');
  const [regError, setRegError] = useState('');
  const [registered, setRegistered] = useState(false);

  const visibleSessions = useMemo(() => {
    if (selectedTrack === 'All Sessions') return INDABA_SESSIONS;
    return INDABA_SESSIONS.filter((s) => s.track === selectedTrack);
  }, [selectedTrack]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delegateName.trim()) {
      setRegError('Please provide your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(delegateEmail.trim())) {
      setRegError('Please enter a valid work or institutional email address.');
      return;
    }
    setRegError('');
    setRegistered(true);
  };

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
        <span className="text-[#0B192C] font-medium">Industry Platforms</span>
      </nav>

      {/* Header */}
      <div className="max-w-3xl space-y-4 pb-10 border-b border-[#E4DFD5]">
        <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
          Industry Platforms
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
          Aviation Indaba, Moot Court & Continental Publishing.
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          Our flagship platforms convene regulators, industry professionals, investors, academics,
          and law students to exchange knowledge, build specialised expertise, and advance
          Africa’s aviation competitiveness.
        </p>
      </div>

      {/* Three Flagship Industry Platforms */}
      <section className="py-12 space-y-10 border-b border-[#E4DFD5]">
        {INDUSTRY_PLATFORMS.map((platform, idx) => (
          <article
            key={platform.id}
            className="gloss-card border border-[#E4DFD5] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <EditorialImage
                src={platform.image}
                alt={platform.imageAlt}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[250px]"
                objectPosition={platform.objectPosition || 'center'}
                fallbackTitle={platform.title}
                priority={idx === 0}
              />
            </div>

            <div className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                  {platform.index}. {platform.subtitle}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  {platform.title}
                </h2>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {platform.description}
                </p>
                <ul className="pt-2 space-y-2 text-sm text-[#0B192C]">
                  {platform.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#92400E] mt-1">—</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {platform.targetView === 'magazine' && (
                <div className="pt-4 border-t border-[#E4DFD5]">
                  <button
                    type="button"
                    onClick={() => onNavigate('magazine')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] gloss-navy-btn hover:brightness-110 rounded-md transition-all cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open Magazine Desk</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Authentic Conference Gallery Strip */}
      <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6 pb-10 border-b border-[#E4DFD5]">
        <figure>
          <div className="gloss-card p-2 border border-[#E4DFD5] rounded-xl">
            <div className="rounded-lg overflow-hidden">
              <EditorialImage
                src={SITE_ASSETS.indabaSpeakers}
                alt="International aviation legal experts and conference speakers at UNISA and 2-REG symposium"
                aspectClass="aspect-[16/9]"
                objectPosition="top"
                fallbackTitle="Aviation Law & Registry Speakers"
              />
            </div>
          </div>
          <figcaption className="mt-2 text-xs font-serif italic text-[#475569]">
            Fig. 01 — International air law & aircraft registry speakers at the UNISA / 2-REG symposium.
          </figcaption>
        </figure>
        <figure>
          <div className="gloss-card p-2 border border-[#E4DFD5] rounded-xl">
            <div className="rounded-lg overflow-hidden">
              <EditorialImage
                src={SITE_ASSETS.avIndabaBanner}
                alt="International civil aviation plenary assembly session"
                aspectClass="aspect-[16/9]"
                fallbackTitle="Plenary Policy Assembly"
              />
            </div>
          </div>
          <figcaption className="mt-2 text-xs font-serif italic text-[#475569]">
            Fig. 02 — High-level policy deliberations uniting civil aviation authorities and industry counsel.
          </figcaption>
        </figure>
      </div>

      {/* Aviation Indaba Programme Agenda + Delegate Registration */}
      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              Aviation Indaba Forum Programme
            </h2>
            <p className="text-sm text-[#475569]">
              Filter plenary sessions across policy, fleet finance, UAS & safety, and the Moot Court
              showcase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#334155]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#92400E]" />
              Johannesburg & Constitution Hill
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#92400E]" />
              {CONTACT_DETAILS.indabaEmail}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Indaba Track Filters"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EFE7] border border-[#E4DFD5] rounded-lg"
          >
            {TRACK_FILTERS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'gloss-navy-btn text-white'
                      : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/60'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {visibleSessions.map((session) => (
              <article
                key={session.id}
                className="p-6 gloss-card border border-[#E4DFD5] rounded-xl space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                  <span className="font-semibold text-[#92400E]">{session.track}</span>
                  <span className="font-mono tabular-nums">
                    {session.time} · {session.venue}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#0B192C]">
                  {session.title}
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">{session.summary}</p>
                <p className="text-xs font-medium text-[#475569] pt-1">
                  Panel: {session.speakers}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Delegate & Partnership Registration */}
        <aside className="lg:col-span-5 gloss-dark text-[#FAF9F6] border border-white/15 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D49B35]">
              Delegate & Sponsor Desk
            </p>
            <h2 className="font-serif text-2xl font-semibold text-white">
              Register Platform Interest
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Reserve delegate accreditation, institutional sponsorship prospectuses, or university
              moot court observer seats.
            </p>
          </div>

          {registered ? (
            <div className="p-5 bg-white/10 border border-white/15 rounded-lg space-y-3">
              <div className="flex items-center gap-2 text-[#D49B35] font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Accreditation Request Logged</span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                Thank you, {delegateName}. The Aviation Indaba secretariat at{' '}
                <span className="font-mono text-white">{CONTACT_DETAILS.indabaEmail}</span> will
                forward delegate accreditation details to{' '}
                <span className="font-mono text-white">{delegateEmail}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegistered(false);
                  setDelegateName('');
                  setDelegateEmail('');
                }}
                className="text-xs font-medium text-[#D49B35] hover:underline cursor-pointer"
              >
                Register another delegate
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegister} noValidate className="space-y-4">
              <div>
                <label htmlFor="indaba-name" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="indaba-name"
                  type="text"
                  required
                  value={delegateName}
                  onChange={(e) => setDelegateName(e.target.value)}
                  placeholder="Adv. Thabo Mokoena"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/20 rounded-md text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#D49B35]"
                />
              </div>

              <div>
                <label htmlFor="indaba-email" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Institutional Email *
                </label>
                <input
                  id="indaba-email"
                  type="email"
                  required
                  value={delegateEmail}
                  onChange={(e) => setDelegateEmail(e.target.value)}
                  placeholder="delegate@aviation.co.za"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/20 rounded-md text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#D49B35]"
                />
              </div>

              <div>
                <label htmlFor="indaba-sector" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Sector Representation
                </label>
                <select
                  id="indaba-sector"
                  value={delegateRole}
                  onChange={(e) => setDelegateRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0E1E35] border border-white/20 rounded-md text-white focus:outline-none focus:border-[#D49B35]"
                >
                  <option>Regulator / Civil Aviation Authority</option>
                  <option>Commercial Airline / Charter Operator</option>
                  <option>Aviation Legal Counsel & Judiciary</option>
                  <option>Approved Training Organisation / Pilot</option>
                  <option>Aircraft Financier / OEM / Sponsor</option>
                </select>
              </div>

              {regError && (
                <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                  {regError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold gloss-brass-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
              >
                Submit Delegate Registration
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
};
