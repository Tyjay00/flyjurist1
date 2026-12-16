import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Search, X } from 'lucide-react';
import { ActiveView, BriefingArticle, BriefingCategory } from '../types/content';
import { BLOG_ARTICLES } from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

interface BlogViewProps {
  onNavigate: (view: ActiveView) => void;
  onOpenArticle: (article: BriefingArticle) => void;
}

const CATEGORIES: BriefingCategory[] = [
  'All Articles',
  'Regulatory & SACAA',
  'Safety & Human Factors',
  'Airspace & Treaties',
  'Moot Court & Youth',
  'Transformation & Talent',
];

export const BlogView: React.FC<BlogViewProps> = ({
  onNavigate,
  onOpenArticle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BriefingCategory>('All Articles');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Articles' || article.category === selectedCategory;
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
        <span className="text-[#0B192C] font-medium">Blog</span>
      </nav>

      <div className="max-w-3xl space-y-4 pb-8 border-b border-[#E5E1D8]">
        <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
          Flying Jurist Blog · Complete Article Archive
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B192C] leading-tight">
          Aviation Law, Industry & Policy Blog.
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          Browse all {BLOG_ARTICLES.length} articles covering SACAA oversight, international air law
          treaties, airport infrastructure, human factors, youth outreach with the Lenono Foundation,
          and continental transformation.
        </p>
      </div>

      {/* Interactive Filter + Search Toolbar */}
      <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Blog Categories"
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

        <div className="relative w-full xl:w-80">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blog articles, SACAA, Lenono..."
            aria-label="Search blog articles"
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
        Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
        {selectedCategory !== 'All Articles' ? ` in ${selectedCategory}` : ''}
      </div>

      {/* Blog Article Grid */}
      {filteredArticles.length === 0 ? (
        <div className="mt-8 p-10 bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#0B192C]">
            No blog articles match your current filter.
          </p>
          <p className="text-sm text-[#475569]">
            Try clearing your search terms or switching back to all articles.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Articles');
              setQuery('');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold gloss-navy-btn text-white rounded-md hover:brightness-110 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group gloss-card border border-[#E4DFD5] hover:border-[#0B192C]/40 transition-colors rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {article.image && (
                  <div className="overflow-hidden border-b border-[#E4DFD5]">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      aspectClass="aspect-[16/10]"
                      objectPosition={article.objectPosition || 'center'}
                      className="group-hover:scale-[1.02] transition-transform duration-500"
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
                  <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                    {article.deck}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E5E1D8] bg-white/60 flex items-center justify-between gap-3">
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
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
