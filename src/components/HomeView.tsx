import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Scale, Users } from 'lucide-react';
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

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenArticle,
  onOpenConsultation,
}) => {
  const [slideTick, setSlideTick] = useState(0);
  const heroIdx = slideTick % HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[heroIdx];
  const leadPost = BLOG_ARTICLES[0];
  const secondaryPosts = BLOG_ARTICLES.slice(1, 3);
  const archivePosts = BLOG_ARTICLES.slice(3, 7);
  const ceo = TEAM_MEMBERS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setSlideTick((prev) => prev + 1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      {/* 1. Prominent Full-Bleed Glossy Cinematic Hero */}
      <section className="relative bg-[#06101E] text-[#FAF9F6] overflow-hidden border-b border-white/10">
        <div className="relative min-h-[560px] lg:min-h-[650px] flex items-center">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.caption}
              src={slide.src}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              aria-hidden={heroIdx !== idx}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
                heroIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
              }`}
            />
          ))}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#06101E]/95 via-[#06101E]/80 to-[#06101E]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#06101E] via-transparent to-[#06101E]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl space-y-6">
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                Flying Jurist · Aviation Consulting & Advisory
              </p>

              <h1
                className="font-serif font-semibold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)' }}
              >
                {FIRM_OVERVIEW.tagline}.
              </h1>

              <p className="text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl">
                {FIRM_OVERVIEW.homeLead}
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                {FIRM_OVERVIEW.homeSecondary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white gloss-brass-btn hover:brightness-110 rounded-md transition-all cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-md transition-colors cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  <span>Leadership & Team</span>
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
              <p className="text-xs font-serif italic text-[#CBD5E1]">
                {currentSlide.caption} · {CONTACT_DETAILS.city}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Collaboration & Multidisciplinary Strength Band */}
      <section className="bg-[#FCFAF7] border-b border-[#E4DFD5] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Cross-Ecosystem Collaboration
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-snug">
                Advancing African aviation across institutions, industry, and markets.
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {FIRM_OVERVIEW.homeCollaboration}
              </p>
            </div>
            <div className="lg:col-span-6 lg:pl-8 lg:border-l border-[#E4DFD5] space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
                Multidisciplinary Advantage
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0B192C] leading-snug">
                Legal, regulatory, technical, and commercial fluency.
              </h3>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {FIRM_OVERVIEW.homeStrength}
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E4DFD5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E4DFD5]">
            {FIRM_OVERVIEW.ecosystemStakeholders.map((item, idx) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services — Glossy Asymmetric Practice Bento */}
      <section className="bg-[#F3EFE7]/80 border-b border-[#E4DFD5] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="group gloss-card border border-[#E4DFD5] hover:border-[#0B192C]/35 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  {pillar.image && (
                    <div className="overflow-hidden border-b border-[#E4DFD5]">
                      <EditorialImage
                        src={pillar.image}
                        alt={pillar.imageAlt || pillar.title}
                        aspectClass="aspect-[16/9]"
                        objectPosition={pillar.objectPosition || 'center'}
                        className="group-hover:scale-[1.02] transition-transform duration-500"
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

                <div className="px-6 sm:px-8 py-4 border-t border-[#E4DFD5] bg-white/70 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', pillar.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
                  >
                    <span>Explore {pillar.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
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
            ))}
          </div>
        </div>
      </section>

      {/* 4. Foundation, Indaba & Publication Portals (Direct External Site Redirects) */}
      <section className="bg-[#06101E] text-[#FAF9F6] py-16 lg:py-22 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lenono Foundation</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D49B35]" />
              </a>
              <a
                href={EXTERNAL_LINKS.aviationIndaba}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Aviation Indaba</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D49B35]" />
              </a>
            </div>
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {EXTERNAL_PORTALS.map((portal) => {
              const portalSlides = portal.images;
              const portalSlideIdx = portalSlides ? slideTick % portalSlides.length : 0;
              return (
                <article
                  key={portal.id}
                  className="group gloss-dark border border-white/15 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden border-b border-white/10"
                    >
                      {portalSlides && portalSlides.length > 1 ? (
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1E35]">
                          {portalSlides.map((slide, idx) => (
                            <img
                              key={slide.alt}
                              src={slide.src}
                              alt={slide.alt}
                              referrerPolicy="no-referrer"
                              aria-hidden={portalSlideIdx !== idx}
                              className={`absolute inset-0 w-full h-full object-cover ${
                                slide.objectPosition === 'top' ? 'object-top' : 'object-center'
                              } transition-all duration-1000 ease-out group-hover:scale-[1.02] ${
                                portalSlideIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
                              }`}
                            />
                          ))}
                        </div>
                      ) : (
                        <EditorialImage
                          src={portal.image}
                          alt={portal.imageAlt}
                          aspectClass="aspect-[16/10]"
                          objectPosition={portal.objectPosition || 'center'}
                          className="group-hover:scale-[1.02] transition-transform duration-500"
                          fallbackTitle={portal.title}
                        />
                      )}
                    </a>
                    <div className="p-6 sm:p-7 space-y-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#D49B35]">
                        {portal.index}. {portal.subtitle}
                      </p>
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
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Flying Jurist Blog: All Aviation Law & Policy Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DFD5]">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Flying Jurist Blog · Complete Coverage
            </p>
            <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B192C]">
              Latest Blog Articles & Continental Perspectives
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse all {BLOG_ARTICLES.length} blog articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Tier 1: Lead Blog Post */}
          <article className="lg:col-span-6 gloss-card border border-[#E4DFD5] rounded-xl overflow-hidden flex flex-col justify-between">
            <div>
              {leadPost.image && (
                <EditorialImage
                  src={leadPost.image}
                  alt={leadPost.imageAlt || leadPost.title}
                  aspectClass="aspect-[16/10]"
                  objectPosition={leadPost.objectPosition || 'center'}
                  fallbackTitle={leadPost.title}
                />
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
            <div className="px-6 sm:px-8 py-4 border-t border-[#E4DFD5] bg-white/70 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#0B192C]">
                By {leadPost.author}
              </span>
              <button
                type="button"
                onClick={() => onOpenArticle(leadPost)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
              >
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Tier 2 & 3 */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {secondaryPosts.map((article) => (
                <article
                  key={article.id}
                  className="gloss-card border border-[#E4DFD5] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  {article.image && (
                    <div className="sm:col-span-4 rounded-lg overflow-hidden border border-[#E4DFD5]">
                      <EditorialImage
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        aspectClass="aspect-[4/3]"
                        objectPosition={article.objectPosition || 'center'}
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
                        Read Article →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Recent Blog Dispatches
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] cursor-pointer"
                >
                  View all {BLOG_ARTICLES.length} →
                </button>
              </div>
              <div className="divide-y divide-[#E4DFD5]">
                {archivePosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenArticle(post)}
                    className="w-full py-2.5 text-left flex items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#0B192C] group-hover:text-[#92400E] transition-colors">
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
        </div>
      </section>

      {/* 6. Leadership & Team Profiles Preview */}
      <section className="bg-[#F3EFE7]/70 border-t border-[#E4DFD5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#E4DFD5] gloss-card p-2">
            <div className="rounded-lg overflow-hidden">
              <EditorialImage
                src={ceo.portrait}
                alt={ceo.portraitAlt || ceo.name}
                aspectClass="aspect-square"
                objectPosition="top"
                fallbackTitle={ceo.name}
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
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

            <div className="pt-4 border-t border-[#E4DFD5] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {TEAM_MEMBERS.slice(1).map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="flex items-center gap-3 text-left group cursor-pointer"
                >
                  {member.portrait && (
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#E4DFD5] shrink-0">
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
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] gloss-navy-btn hover:brightness-110 rounded-md transition-all cursor-pointer"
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
