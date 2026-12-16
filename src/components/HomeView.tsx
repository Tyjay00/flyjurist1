import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Scale, Users, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ActiveView,
  BriefingArticle,
  ServiceTrack,
} from '../types/content';
import {
  BLOG_ARTICLES,
  CONTACT_DETAILS,
  EXTERNAL_LINKS,
  EXTERNAL_PORTALS,
  FIRM_OVERVIEW,
  SERVICE_PILLARS,
  SITE_ASSETS,
  TEAM_MEMBERS,
} from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';
import {
  AviationFlightPath,
  EASE_EDITORIAL,
  HorizonFlightSweep,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { WhatsHotFeedCard, YouTubeBroadcastCard } from './WhatsHotSidebar';

interface HomeViewProps {
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
  onOpenArticle: (article: BriefingArticle) => void;
  onOpenConsultation: (topic?: string) => void;
}

const HERO_SLIDES = [
  {
    src: SITE_ASSETS.heroWidebody,
    alt: 'Commercial widebody aircraft with South African flag tail livery on the airport apron at sunset',
    caption: 'Continental Commercial Airspace & Fleet Advisory',
  },
  {
    src: SITE_ASSETS.heroRunway,
    alt: 'Illuminated runway centreline at dusk',
    caption: 'Regulatory Clarity & Airfield Infrastructure',
  },
  {
    src: SITE_ASSETS.indabaAudience,
    alt: 'Aviation Indaba and Hangar Conversations beside turboprop aircraft',
    caption: 'Convening Industry, Regulators & Academia',
  },
];

/* Isolated Hero Stage so 4s crossfade ticks never re-render the rest of HomeView */
const HeroStage: React.FC<{
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
}> = ({ onNavigate }) => {
  const [slideTick, setSlideTick] = useState(0);
  const heroIdx = slideTick % HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[heroIdx];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setSlideTick((prev) => prev + 1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-[#06101E] text-[#FAF9F6] overflow-hidden border-b border-white/10">
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.caption}
            src={slide.src}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            decoding="async"
            aria-hidden={heroIdx !== idx}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-out transform-gpu ${
              heroIdx === idx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Multi-stop Luxury Navy Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#06101E]/95 via-[#06101E]/80 to-[#06101E]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#06101E] via-transparent to-[#06101E]/35"
          aria-hidden="true"
        />

        {/* Live Continental Flight Trajectory & Beacon Graphic */}
        <AviationFlightPath className="hidden lg:block absolute right-6 top-6 w-[460px] h-[180px] opacity-75 z-10" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="text-xs font-mono tracking-[0.2em] uppercase text-[#E5A93C]"
            >
              Flying Jurist · Aviation Consulting & Advisory
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_EDITORIAL }}
              className="font-serif font-semibold tracking-tight text-white leading-[1.06]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)' }}
            >
              {FIRM_OVERVIEW.tagline}.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_EDITORIAL }}
              className="text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl"
            >
              {FIRM_OVERVIEW.homeLead}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE_EDITORIAL }}
              className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl"
            >
              {FIRM_OVERVIEW.homeSecondary}
            </motion.p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white gloss-brass-btn hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] rounded-md transition-all cursor-pointer transform-gpu"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-[#0E1F38]/90 hover:bg-[#13294A] hover:-translate-y-0.5 active:scale-[0.98] border border-white/25 rounded-md transition-all cursor-pointer transform-gpu"
              >
                <Users className="w-4 h-4" />
                <span>Leadership & Team</span>
              </button>
            </div>
          </div>

          {/* 4s Rhythm Horizon Progress Line & Caption */}
          <div className="mt-12 relative">
            <div className="h-[1px] w-full bg-white/15 overflow-hidden">
              <div
                key={slideTick}
                className="h-full w-full bg-gradient-to-r from-[#D49B35] to-[#E5A93C]/40 animate-sweep-4s"
                aria-hidden="true"
              />
            </div>
            <div className="pt-5 flex items-center justify-between gap-4 min-h-[2.25rem]">
              <p className="text-xs font-serif italic text-[#CBD5E1] transition-opacity duration-500">
                {currentSlide.caption} · {CONTACT_DETAILS.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Isolated 4s Portal Carousel so Aviation Indaba crossfade never triggers HomeView re-renders */
const PortalCrossfadeMedia: React.FC<{
  slides: { src: string; alt: string; objectPosition?: 'center' | 'top' }[];
}> = ({ slides }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1E35]">
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          referrerPolicy="no-referrer"
          decoding="async"
          loading={i === 0 ? 'eager' : 'lazy'}
          aria-hidden={idx !== i}
          className={`absolute inset-0 w-full h-full object-cover ${
            slide.objectPosition === 'top' ? 'object-top' : 'object-center'
          } transition-opacity duration-1000 ease-out group-hover:scale-[1.03] transform-gpu ${
            idx === i ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenArticle,
  onOpenConsultation,
}) => {
  const leadPost = BLOG_ARTICLES[0];
  const secondaryPosts = BLOG_ARTICLES.slice(1, 3);
  const archivePosts = BLOG_ARTICLES.slice(3, 7);
  const ceo = TEAM_MEMBERS[0];

  return (
    <div>
      {/* 1. Prominent Full-Bleed Glossy Cinematic Hero with Isolated Carousel & Flight Corridor */}
      <HeroStage onNavigate={onNavigate} />

      {/* 2. Institutional Collaboration & Multidisciplinary Strength Band */}
      <section className="bg-white border-b border-[#DCE4F0] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <RevealBlock className="lg:col-span-6 space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Cross-Ecosystem Collaboration
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-snug">
                Advancing African aviation across institutions, industry, and markets.
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {FIRM_OVERVIEW.homeCollaboration}
              </p>
            </RevealBlock>
            <RevealBlock className="lg:col-span-6 lg:pl-8 lg:border-l border-[#DCE4F0] space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Multidisciplinary Advantage
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0B192C] leading-snug">
                Legal, regulatory, technical, and commercial fluency.
              </h3>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {FIRM_OVERVIEW.homeStrength}
              </p>
            </RevealBlock>
          </div>

          <StaggerGroup className="pt-8 border-t border-[#DCE4F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DCE4F0]">
            {FIRM_OVERVIEW.ecosystemStakeholders.map((item, idx) => (
              <StaggerItem
                key={item.label}
                className={
                  idx === 0
                    ? 'lg:pr-6'
                    : idx === FIRM_OVERVIEW.ecosystemStakeholders.length - 1
                    ? 'lg:pl-6'
                    : 'lg:px-6'
                }
              >
                <p className="text-xs font-mono font-medium text-[#92400E]">0{idx + 1}.</p>
                <p className="mt-1 text-sm font-semibold text-[#0B192C]">{item.label}</p>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">{item.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE4F0] text-xs">
            <p className="text-[#475569]">
              Guided by our continental mandate and specialist leadership across Johannesburg and Africa.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
              >
                Read About Us, Vision & Mission →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="font-semibold text-[#92400E] hover:text-[#0B192C] transition-colors cursor-pointer"
              >
                Explore the Blog →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Services — Glossy Asymmetric Practice Bento */}
      <section className="bg-[#F4F7FB] border-b border-[#DCE4F0] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <HorizonFlightSweep label="ADVISORY DIVISIONS · JNB — CONTINENT" />
          </div>
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Our Services
              </p>
              <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B192C]">
                Four advisory pillars built for Africa’s aviation ecosystem.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect all advisory divisions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICE_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <article className="group h-full gloss-card gpu-card-lift border border-[#DCE4F0] hover:border-[#0B192C]/35 rounded-xl overflow-hidden flex flex-col justify-between">
                  <div>
                    {pillar.image && (
                      <div className="overflow-hidden border-b border-[#DCE4F0]">
                        <EditorialImage
                          src={pillar.image}
                          alt={pillar.imageAlt || pillar.title}
                          aspectClass="aspect-[16/9]"
                          objectPosition={pillar.objectPosition || 'center'}
                          className="group-hover:scale-[1.03] transition-transform duration-700"
                          fallbackTitle={pillar.title}
                        />
                      </div>
                    )}
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                        <span className="font-mono font-semibold text-[#92400E]">
                          {pillar.index}. Advisory Pillar
                        </span>
                        <span className="truncate">{pillar.stakeholders}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 border-t border-[#DCE4F0] bg-white/70 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', pillar.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
                    >
                      <span>Explore {pillar.shortTitle}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation(pillar.title)}
                      className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] transition-colors cursor-pointer"
                    >
                      Engage Desk
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Foundation, Indaba & Publication Portals (Direct External Site Redirects) */}
      <section className="relative bg-[#06101E] text-[#FAF9F6] py-16 lg:py-22 border-b border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(180,83,9,0.18),transparent_48%)]"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#D49B35]">
                Foundation, Dialogue & Publishing
              </p>
              <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-white">
                Aviation Indaba, Lenono Foundation & Continental Publishing.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={EXTERNAL_LINKS.lenonoFoundation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-white/15 hover:-translate-y-0.5 border border-white/20 text-white rounded-md transition-all whitespace-nowrap shrink-0 transform-gpu"
              >
                <span>Lenono Foundation</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D49B35]" />
              </a>
              <a
                href={EXTERNAL_LINKS.aviationIndaba}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-white/15 hover:-translate-y-0.5 border border-white/20 text-white rounded-md transition-all whitespace-nowrap shrink-0 transform-gpu"
              >
                <span>Aviation Indaba</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D49B35]" />
              </a>
              <a
                href={EXTERNAL_LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold gloss-brass-btn text-white hover:brightness-110 hover:-translate-y-0.5 rounded-md transition-all whitespace-nowrap shrink-0 transform-gpu"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>@FlyingJurist TV</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </RevealBlock>

          <StaggerGroup className="pt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {EXTERNAL_PORTALS.map((portal) => (
              <StaggerItem key={portal.id}>
                <article className="group h-full gloss-dark gpu-card-lift border border-white/15 hover:border-[#D49B35]/50 rounded-xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden border-b border-white/10"
                    >
                      {portal.images && portal.images.length > 1 ? (
                        <PortalCrossfadeMedia slides={portal.images} />
                      ) : (
                        <EditorialImage
                          src={portal.image}
                          alt={portal.imageAlt}
                          aspectClass="aspect-[16/10]"
                          objectPosition={portal.objectPosition || 'center'}
                          className="group-hover:scale-[1.03] transition-transform duration-700"
                          fallbackTitle={portal.title}
                        />
                      )}
                    </a>
                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white leading-snug">
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#D49B35] transition-colors"
                        >
                          {portal.title}
                        </a>
                      </h3>
                      <p className="text-sm text-[#CBD5E1] leading-relaxed line-clamp-4">
                        {portal.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#D49B35] transition-colors"
                    >
                      <span>{portal.ctaLabel}</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Flying Jurist Blog & What's Hot & Happening (Symmetrical Balanced Rows — Zero Sticky Break) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="mb-6">
          <HorizonFlightSweep label="BLOG & BROADCAST · @FLYINGJURIST" />
        </div>
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCE4F0]">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Flying Jurist Blog & Broadcast Desk
            </p>
            <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B192C]">
              Original Blog Stories, What’s Hot & YouTube
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Full Blog Archive</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </RevealBlock>

        {/* Aligned Row 1: Lead Blog Story (7/12) + Flying Jurist TV YouTube Broadcast Card (5/12) */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <article className="group h-full gloss-card gpu-card-lift border border-[#DCE4F0] hover:border-[#0B192C]/35 rounded-xl overflow-hidden flex flex-col justify-between">
              <div>
                {leadPost.image && (
                  <div className="overflow-hidden border-b border-[#DCE4F0]">
                    <EditorialImage
                      src={leadPost.image}
                      alt={leadPost.imageAlt || leadPost.title}
                      aspectClass="aspect-[16/9]"
                      objectPosition={leadPost.objectPosition || 'center'}
                      className="group-hover:scale-[1.03] transition-transform duration-700"
                      fallbackTitle={leadPost.title}
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-3">
                    <span className="font-semibold text-[#92400E]">{leadPost.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPost.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPost.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(leadPost)}
                      className="text-left hover:text-[#92400E] transition-colors cursor-pointer"
                    >
                      {leadPost.title}
                    </button>
                  </h3>
                  <p className="mt-3 text-base text-[#334155] leading-relaxed">
                    {leadPost.deck}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-8 py-4 border-t border-[#DCE4F0] bg-white/70 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#0B192C]">
                  By {leadPost.author}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenArticle(leadPost)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </div>

          <div className="lg:col-span-5">
            <YouTubeBroadcastCard variant="home" />
          </div>
        </div>

        {/* Aligned Row 2: Secondary Blog Stories & More Dispatches (7/12) + What's Hot & Ecosystem Card (5/12) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {secondaryPosts.map((article) => (
                <article
                  key={article.id}
                  className="group gloss-card gpu-card-lift border border-[#DCE4F0] hover:border-[#0B192C]/35 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  {article.image && (
                    <div className="sm:col-span-4 rounded-lg overflow-hidden border border-[#DCE4F0]">
                      <EditorialImage
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        aspectClass="aspect-[4/3]"
                        objectPosition={article.objectPosition || 'center'}
                        className="group-hover:scale-[1.04] transition-transform duration-700"
                        fallbackTitle={article.title}
                      />
                    </div>
                  )}
                  <div className={article.image ? 'sm:col-span-8' : 'sm:col-span-12'}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-1.5">
                      <span className="font-semibold text-[#92400E]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#0B192C] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="text-left hover:text-[#92400E] transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h4>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#475569]">
                      <span>By {article.author}</span>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
                      >
                        Read Story →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-[#F4F7FB] border border-[#DCE4F0] rounded-xl p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  More Original Blog Stories
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] cursor-pointer"
                >
                  Open Blog Archive →
                </button>
              </div>
              <div className="divide-y divide-[#DCE4F0]">
                {archivePosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenArticle(post)}
                    className="w-full py-2.5 text-left flex items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#0B192C] group-hover:text-[#92400E] group-hover:translate-x-1 transition-all">
                      {post.title}
                    </span>
                    <span className="text-xs text-[#475569] whitespace-nowrap shrink-0">
                      {post.readTime}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <WhatsHotFeedCard
              onNavigate={onNavigate}
              onOpenArticle={onOpenArticle}
              onOpenConsultation={onOpenConsultation}
            />
          </div>
        </div>
      </section>

      {/* 6. Leadership & Team Profiles Preview */}
      <section className="bg-[#F4F7FB] border-t border-[#DCE4F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-4 rounded-xl overflow-hidden border border-[#DCE4F0] gloss-card p-2">
            <div className="rounded-lg overflow-hidden transition-transform duration-500 hover:scale-[1.015] transform-gpu">
              <EditorialImage
                src={ceo.portrait}
                alt={ceo.portraitAlt || ceo.name}
                aspectClass="aspect-square"
                objectPosition="top"
                fallbackTitle={ceo.name}
              />
            </div>
          </RevealBlock>

          <RevealBlock className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Leadership & Specialists
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B192C]">
                {ceo.name}
              </h2>
              <p className="text-sm font-medium text-[#475569]">
                {ceo.role} · {ceo.credentials}
              </p>
            </div>

            <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
              {ceo.bio}
            </p>

            <div className="pt-4 border-t border-[#DCE4F0] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {TEAM_MEMBERS.slice(1).map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="flex items-center gap-3 text-left group cursor-pointer transition-transform duration-200 hover:translate-x-1 transform-gpu"
                >
                  {member.portrait && (
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#DCE4F0] shrink-0">
                      <EditorialImage
                        src={member.portrait}
                        alt={member.portraitAlt || member.name}
                        aspectClass="aspect-square"
                        objectPosition="top"
                        fallbackTitle={member.name}
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-serif text-sm font-semibold text-[#0B192C] group-hover:text-[#92400E] transition-colors truncate">
                      {member.name}
                    </p>
                    <p className="text-xs font-medium text-[#92400E] truncate">{member.role}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] gloss-navy-btn hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] rounded-md transition-all cursor-pointer transform-gpu"
              >
                <Users className="w-4 h-4" />
                <span>Team Details & Profiles</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
              >
                <Scale className="w-4 h-4" />
                <span>About, Vision & Mission</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#92400E] hover:text-[#0B192C] transition-colors cursor-pointer"
              >
                <span>Read Blog Commentary →</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
};
