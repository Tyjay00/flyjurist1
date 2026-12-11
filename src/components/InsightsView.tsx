import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import { ActiveView, BriefingArticle, BriefingCategory } from '../types/content';
import { BRIEFING_ARTICLES } from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

interface InsightsViewProps {
  onNavigate: (view: ActiveView) => void;
  onOpenArticle: (article: BriefingArticle) => void;
}

const CATEGORIES: BriefingCategory[] = [
  'All Briefings',
  'Regulatory & SACAA',
  'Safety & Human Factors',
  'Airspace & Treaties',
  'Moot Court & Youth',
];

export const InsightsView: React.FC<InsightsViewProps> = ({
  onNavigate,
  onOpenArticle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BriefingCategory>('All Briefings');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BRIEFING_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Briefings' || article.category === selectedCategory;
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#475569] mb-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-[#0B192C] transition-colors cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#0B192C] font-medium">Legal Briefings & Insights</span>
      </nav>

      <div className="max-w-3xl space-y-4 pb-8 border-b border-[#E5E1D8]">
        <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
          Editorial Commentary & Jurisprudence
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
          Aviation Law Insights & Regulatory Briefings.
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          Filter by regulatory domain or search statutes, SACAA oversight topics, human factors,
          and international air law commentary.
        </p>
      </div>

      {/* Interactive Filter + Search Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Briefing Categories"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E1D8] rounded-lg"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'gloss-navy-btn text-[#FAF9F6]'
                    : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search statutes, SACAA, Cape Town..."
            aria-label="Search aviation law briefings"
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#0B192C]"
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

      {/* Results Count */}
      <div className="mt-6 text-xs text-[#475569] font-mono">
        Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'briefing' : 'briefings'}
        {selectedCategory !== 'All Briefings' ? ` in ${selectedCategory}` : ''}
      </div>

      {/* Article Grid or Clean Empty State */}
      {filteredArticles.length === 0 ? (
        <div className="mt-8 p-10 bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#0B192C]">
            No briefings match your current filter.
          </p>
          <p className="text-sm text-[#475569]">
            Try clearing your search terms or switching back to all regulatory categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Briefings');
              setQuery('');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold gloss-navy-btn text-white rounded-md hover:brightness-110 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="gloss-card border border-[#E4DFD5] hover:border-[#0B192C]/40 transition-colors rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {article.image && (
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    aspectClass="aspect-[16/9]"
                    objectPosition={article.objectPosition || 'center'}
                    fallbackTitle={article.title}
                  />
                )}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-3">
                    <span className="font-semibold text-[#92400E]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B192C] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left hover:text-[#92400E] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h2>
                  <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                    {article.deck}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#E5E1D8] flex items-center justify-between gap-4">
                <div className="text-xs text-[#475569]">
                  <span className="font-medium text-[#0B192C]">{article.author}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#92400E] transition-colors cursor-pointer"
                >
                  <span>Read Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
