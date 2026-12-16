import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Search,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ActiveView,
  BriefingArticle,
  BriefingCategory,
  ServiceTrack,
} from '../types/content';
import { BLOG_ARTICLES, EXTERNAL_LINKS } from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';
import { HorizonFlightSweep, LiveBeacon, RevealBlock } from './MotionPrimitives';
import { WhatsHotFeedCard, YouTubeBroadcastCard } from './WhatsHotSidebar';

interface BlogViewProps {
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
  onOpenArticle: (article: BriefingArticle) => void;
  onOpenConsultation: (topic?: string) => void;
}

const CATEGORIES: BriefingCategory[] = [
  'All Stories',
  'Regulatory & SACAA',
  'Safety & Human Factors',
  'Airspace & Treaties',
  'Moot Court & Youth',
  'Transformation & Talent',
];

const INITIAL_BATCH_SIZE = 12;

export const BlogView: React.FC<BlogViewProps> = ({
  onNavigate,
  onOpenArticle,
  onOpenConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BriefingCategory>('All Stories');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_BATCH_SIZE);

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Stories' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        article.title.toLowerCase().includes(normalized) ||
        article.deck.toLowerCase().includes(normalized) ||
        article.author.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, query]);

  const isFiltered = selectedCategory !== 'All Stories' || query.trim().length > 0;
  const displayedArticles = isFiltered
    ? filteredArticles
    : filteredArticles.slice(0, visibleLimit);
  const hasMoreUnfiltered = !isFiltered && visibleLimit < filteredArticles.length;

  const handleCategoryChange = (category: BriefingCategory) => {
    setSelectedCategory(category);
    setVisibleLimit(INITIAL_BATCH_SIZE);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      <div>
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#475569] mb-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#0B192C] transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0B192C] font-medium">Blog</span>
        </nav>

        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE4F0]">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Flying Jurist Blog & Broadcast Desk
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
              Aviation Law, Industry & Policy Blog.
            </h1>
            <p className="text-base text-[#334155] leading-relaxed">
              Explore our complete collection of aviation dispatches covering SACAA oversight,
              international air law treaties, airport infrastructure, human factors, youth outreach
              with the Lenono Foundation, and continental transformation—paired with live broadcasts
              from Flying Jurist TV.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={EXTERNAL_LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold gloss-navy-btn text-white hover:brightness-110 rounded-md transition-all whitespace-nowrap"
            >
              <Youtube className="w-4 h-4 text-[#D49B35]" />
              <span>Watch @FlyingJurist</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            <a
              href={EXTERNAL_LINKS.magazine}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Magazine Edition</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#92400E]" />
            </a>
          </div>
        </RevealBlock>
      </div>

      {/* Symmetrical Broadcast & What's Hot Showcase Band (Aligned 12-Col, Zero Sticky Break) */}
      <section aria-label="Broadcast and What's Hot" className="space-y-4">
        <HorizonFlightSweep label="WHAT’S HOT & HAPPENING · @FLYINGJURIST TV" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <YouTubeBroadcastCard variant="blog" />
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

      {/* Full Blog Archive Stream (Full-Width 3-Column Editorial Grid) */}
      <section aria-label="Blog Stories Archive" className="space-y-6 pt-4 border-t border-[#DCE4F0]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-[#92400E]">
            <LiveBeacon />
            <span>
              {selectedCategory === 'All Stories'
                ? 'Original Flying Jurist Dispatches'
                : `${selectedCategory} Dispatches`}
            </span>
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Stories');
                setQuery('');
              }}
              className="text-xs font-semibold text-[#0B192C] hover:text-[#92400E] cursor-pointer"
            >
              Return to full story stream →
            </button>
          )}
        </div>

        {/* Interactive Filter + Search Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Blog Categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F7FB] border border-[#DCE4F0] rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#FAF9F6]'
                      : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/70'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute inset-0 gloss-navy-btn rounded-md"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-80">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blog stories, SACAA, Lenono..."
              aria-label="Search blog stories"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#0B192C]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {displayedArticles.length === 0 ? (
          <div className="p-10 bg-[#F4F7FB] border border-[#DCE4F0] rounded-xl text-center space-y-3">
            <p className="font-serif text-xl font-semibold text-[#0B192C]">
              No blog stories match your current filter.
            </p>
            <p className="text-sm text-[#475569]">
              Try clearing your search terms or switching back to all stories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Stories');
                setQuery('');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold gloss-navy-btn text-white rounded-md hover:brightness-110 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedArticles.map((article) => (
                <article
                  key={article.id}
                  className="group gloss-card gpu-card-lift border border-[#DCE4F0] hover:border-[#0B192C]/40 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {article.image && (
                      <div className="overflow-hidden border-b border-[#DCE4F0]">
                        <EditorialImage
                          src={article.image}
                          alt={article.imageAlt || article.title}
                          aspectClass="aspect-[16/10]"
                          objectPosition={article.objectPosition || 'center'}
                          className="group-hover:scale-[1.03] transition-transform duration-700"
                          fallbackTitle={article.title}
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-2.5">
                        <span className="font-semibold text-[#92400E]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#0B192C] leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article)}
                          className="text-left hover:text-[#92400E] transition-colors cursor-pointer"
                        >
                          {article.title}
                        </button>
                      </h2>
                      <p className="mt-2.5 text-sm text-[#334155] leading-relaxed line-clamp-3">
                        {article.deck}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#DCE4F0] bg-white/60 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#0B192C] truncate">
                      {article.author}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      {article.originalUrl && (
                        <a
                          href={article.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Read ${article.title} on flyingjurist.co.za`}
                          className="text-[#475569] hover:text-[#92400E] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Read Story</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {hasMoreUnfiltered && (
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + 12)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold gloss-navy-btn hover:brightness-110 active:scale-[0.98] text-white rounded-md transition-all cursor-pointer"
                >
                  <span>Load More Blog Stories</span>
                  <ArrowRight className="w-4 h-4 text-[#D49B35]" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredArticles.length)}
                  className="px-5 py-3 text-sm font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-md transition-colors cursor-pointer"
                >
                  View Entire Archive
                </button>
              </div>
            )}
          </>
        )}

        {/* Cross-Ecosystem Editorial Bridge */}
        <div className="gloss-card border border-[#DCE4F0] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#92400E]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>From Commentary to Counsel</span>
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B192C]">
              Need regulatory, fleet, or policy advice on any story you read?
            </h3>
            <p className="text-sm text-[#334155]">
              Explore our four advisory divisions or meet the legal scholars, commercial pilots,
              and investigative researchers authoring these insights.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('services', 'regulatory-advisory')}
              className="px-4 py-2.5 text-xs font-semibold gloss-navy-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
            >
              Explore Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="px-4 py-2.5 text-xs font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-md transition-colors cursor-pointer"
            >
              Meet Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
