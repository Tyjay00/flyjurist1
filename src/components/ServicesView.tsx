import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ActiveView, ServiceTrack } from '../types/content';
import { SERVICE_PILLARS } from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';
import { RevealBlock } from './MotionPrimitives';

interface ServicesViewProps {
  initialTrack?: ServiceTrack;
  onNavigate: (view: ActiveView) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  initialTrack = 'regulatory-advisory',
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<ServiceTrack>(initialTrack);

  useEffect(() => {
    if (initialTrack) {
      setSelectedTrack(initialTrack);
    }
  }, [initialTrack]);

  const activePillar =
    SERVICE_PILLARS.find((pillar) => pillar.id === selectedTrack) || SERVICE_PILLARS[0];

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
        <span className="text-[#0B192C] font-medium">Our Services</span>
      </nav>

      {/* Header */}
      <RevealBlock className="max-w-3xl space-y-4 pb-8 border-b border-[#DCE4F0]">
        <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
          Advisory & Consulting Practice
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
          Our Services Across Africa’s Aviation Ecosystem.
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          Combining aviation law, regulatory compliance, UAS governance, market intelligence, and
          policy research for airlines, regulators, governments, and institutional partners.
        </p>
      </RevealBlock>

      {/* Interactive Segmented Practice Selector with Gliding Pill */}
      <div
        role="tablist"
        aria-label="Flying Jurist Advisory Services"
        className="mt-8 flex flex-wrap items-center gap-2 p-1.5 bg-[#F4F7FB] border border-[#DCE4F0] rounded-xl"
      >
        {SERVICE_PILLARS.map((pillar) => {
          const isActive = pillar.id === selectedTrack;
          return (
            <button
              key={pillar.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setSelectedTrack(pillar.id)}
              className={`relative px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-[#FAF9F6]'
                  : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/70'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="services-tab-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                  className="absolute inset-0 gloss-navy-btn rounded-lg"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">
                <span className="font-mono text-xs mr-1.5 opacity-80">{pillar.index}.</span>
                {pillar.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Division Detail Panel — instant non-blocking switch */}
      <section
        key={activePillar.id}
        className="animate-page-enter mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-7 gloss-card border border-[#DCE4F0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-[#92400E]">
              Service {activePillar.index} · {activePillar.stakeholders}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              {activePillar.title}
            </h2>
          </div>

          <p className="text-base text-[#334155] leading-relaxed">
            {activePillar.description}
          </p>

          <div className="pt-4 border-t border-[#DCE4F0]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-4">
              Core Advisory Deliverables
            </h3>
            <ul className="space-y-3">
              {activePillar.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-3.5 bg-[#F4F7FB]/60 border border-[#DCE4F0] rounded-lg text-sm text-[#0B192C]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#92400E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenConsultation(activePillar.title)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF9F6] gloss-navy-btn hover:brightness-110 active:scale-[0.98] rounded-md transition-all cursor-pointer"
            >
              <span>Engage {activePillar.shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="text-sm font-semibold text-[#92400E] hover:text-[#0B192C] transition-colors cursor-pointer"
            >
              Read Blog Stories →
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {activePillar.image && (
            <div className="gloss-card p-2 border border-[#DCE4F0] rounded-xl">
              <div className="rounded-lg overflow-hidden">
                <EditorialImage
                  src={activePillar.image}
                  alt={activePillar.imageAlt || activePillar.title}
                  aspectClass="aspect-[4/3]"
                  objectPosition={activePillar.objectPosition || 'center'}
                  fallbackTitle={activePillar.title}
                  priority
                />
              </div>
            </div>
          )}

          <div className="bg-[#F4F7FB] border border-[#DCE4F0] rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              All Advisory Divisions
            </h3>
            <div className="divide-y divide-[#DCE4F0]">
              {SERVICE_PILLARS.map((item) => {
                const current = item.id === selectedTrack;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTrack(item.id)}
                    className={`w-full py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      current ? 'text-[#92400E] font-semibold' : 'text-[#0B192C] hover:text-[#92400E]'
                    }`}
                  >
                    <span className="text-sm">
                      <span className="font-mono text-xs mr-2">{item.index}.</span>
                      {item.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Connected Ecosystem Bridge */}
      <RevealBlock className="mt-14 pt-10 border-t border-[#DCE4F0] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#92400E]">
            Connected Practice Ecosystem
          </p>
          <p className="text-sm text-[#334155]">
            Explore real-world legal dispatches on our Blog, meet our leadership specialists, or connect with our partner institutions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="px-4 py-2 text-xs font-semibold gloss-navy-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
          >
            Blog & What’s Hot →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('team')}
            className="px-4 py-2 text-xs font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-md transition-colors cursor-pointer"
          >
            Team Details & Profiles
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="px-4 py-2 text-xs font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-md transition-colors cursor-pointer"
          >
            About & Vision
          </button>
        </div>
      </RevealBlock>
    </div>
  );
};
