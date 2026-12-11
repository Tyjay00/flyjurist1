import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
} from 'lucide-react';
import { ActiveView, MagazineTopic } from '../types/content';
import { FEATURED_MAGAZINE_ISSUE } from '../data/flyingJuristData';
import { EditorialImage } from './EditorialImage';

interface MagazineViewProps {
  onNavigate: (view: ActiveView) => void;
}

const TOPICS: MagazineTopic[] = [
  'All Articles',
  'Editorial',
  'Policy & Regulation',
  'Innovation & Research',
  'Business & Connectivity',
  'Sustainability',
  'People & Skills',
];

export const MagazineView: React.FC<MagazineViewProps> = ({ onNavigate }) => {
  const [selectedTopic, setSelectedTopic] = useState<MagazineTopic>('All Articles');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscriberOrg, setSubscriberOrg] = useState('');
  const [formatChoice, setFormatChoice] = useState<'Digital Edition' | 'Print & Digital'>(
    'Digital Edition'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles = useMemo(() => {
    if (selectedTopic === 'All Articles') return FEATURED_MAGAZINE_ISSUE.articles;
    return FEATURED_MAGAZINE_ISSUE.articles.filter((a) => a.topic === selectedTopic);
  }, [selectedTopic]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(subscriberEmail.trim())) {
      setErrorMsg('Please enter a valid email address for Issue 002 updates.');
      return;
    }
    setErrorMsg('');
    setSubscribed(true);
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
        <span className="text-[#0B192C] font-medium">The Future of Aviation in Africa</span>
      </nav>

      {/* Flagship Issue 001 Glossy Obsidian Showcase */}
      <section className="gloss-dark text-[#FAF9F6] border border-white/15 rounded-2xl overflow-hidden mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-[#040911] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <EditorialImage
              src={FEATURED_MAGAZINE_ISSUE.coverImage}
              alt={FEATURED_MAGAZINE_ISSUE.coverAlt}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px]"
              fallbackTitle={FEATURED_MAGAZINE_ISSUE.title}
              priority
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D49B35]">
                {FEATURED_MAGAZINE_ISSUE.volume} · futureofaviationafrica.com
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                {FEATURED_MAGAZINE_ISSUE.title}
              </h1>
              <p className="text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl">
                {FEATURED_MAGAZINE_ISSUE.subtitle}
              </p>
              <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-2xl">
                {FEATURED_MAGAZINE_ISSUE.editorsNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={FEATURED_MAGAZINE_ISSUE.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold gloss-brass-btn hover:brightness-110 text-white rounded-md transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Issue 001 Online</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={FEATURED_MAGAZINE_ISSUE.pdfDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Issue 001 (PDF)</span>
              </a>
            </div>

            {/* Co-Publisher Strip */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {FEATURED_MAGAZINE_ISSUE.coPublishers.map((pub) => (
                <a
                  key={pub.name}
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block space-y-1 hover:text-[#D49B35] transition-colors"
                >
                  <p className="font-semibold text-white group-hover:text-[#D49B35] inline-flex items-center gap-1">
                    <span>{pub.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  </p>
                  <p className="text-[#94A3B8] leading-relaxed">{pub.role}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* From the Chief Editor + Editorial Team */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#E4DFD5] items-start">
        <div className="lg:col-span-7 gloss-card border border-[#E4DFD5] rounded-xl p-6 sm:p-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#92400E]">
            From the Chief Editor
          </p>
          <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0B192C] leading-relaxed">
            “{FEATURED_MAGAZINE_ISSUE.chiefEditorQuote}”
          </blockquote>
          <div className="pt-4 border-t border-[#E4DFD5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
            <span>
              <strong className="text-[#0B192C]">Prof. Dr. Angelo Dube</strong> · Chief Editor
            </span>
            <a
              href={FEATURED_MAGAZINE_ISSUE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#92400E] hover:text-[#0B192C] inline-flex items-center gap-1"
            >
              <span>Read Chief Editor’s Note & Foreword</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Issue 001 Editorial Team & Launch
          </h2>
          <dl className="divide-y divide-[#E4DFD5]">
            {FEATURED_MAGAZINE_ISSUE.editorialTeam.map((editor) => (
              <div key={editor.name} className="py-2.5 first:pt-0 last:pb-0">
                <dt className="font-serif text-base font-semibold text-[#0B192C]">{editor.name}</dt>
                <dd className="text-xs text-[#475569]">{editor.role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Issue 001 Articles Archive with Topic Filter */}
      <section className="py-14 border-b border-[#E4DFD5]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
              Issue 001 · Complete Table of Contents
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              Ideas Worth Exploring Across African Aviation
            </h2>
          </div>
          <span className="font-mono text-xs text-[#475569]">
            {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Issue 001 Topic Filter"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE7] border border-[#E4DFD5] rounded-xl mb-8"
        >
          {TOPICS.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'gloss-navy-btn text-white'
                    : 'text-[#334155] hover:text-[#0B192C] hover:bg-white/70'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.number}
              className="group gloss-card border border-[#E4DFD5] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {article.image && (
                  <div className="overflow-hidden border-b border-[#E4DFD5]">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      aspectClass="aspect-[16/10]"
                      objectPosition={article.number === '01' || article.number === '02' ? 'top' : 'center'}
                      className="group-hover:scale-[1.02] transition-transform duration-500"
                      fallbackTitle={article.title}
                    />
                  </div>
                )}
                <div className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#92400E]">{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B192C] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E4DFD5] bg-white/70 flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#0B192C] truncate">By {article.author}</span>
                <a
                  href={FEATURED_MAGAZINE_ISSUE.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#92400E] hover:text-[#0B192C] whitespace-nowrap shrink-0"
                >
                  <span>Read Issue</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Stay in the Loop / Issue 002 Subscription & Editorial Contact */}
      <section className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-medium tracking-widest uppercase text-[#92400E]">
            Hear When Issue 002 Lands
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
            Subscribe & Contribute to Upcoming Editions.
          </h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            Receive new articles, Issue 002 release alerts, and calls for contributors—or inquire
            about print orders and advertising placements.
          </p>
          <div className="pt-2 space-y-1 text-xs text-[#475569]">
            <p>
              Editorial:{' '}
              <a href={`mailto:${FEATURED_MAGAZINE_ISSUE.editorialEmail}`} className="font-mono underline text-[#0B192C]">
                {FEATURED_MAGAZINE_ISSUE.editorialEmail}
              </a>
            </p>
            <p>
              Advertising:{' '}
              <a href={`mailto:${FEATURED_MAGAZINE_ISSUE.advertsEmail}`} className="font-mono underline text-[#0B192C]">
                {FEATURED_MAGAZINE_ISSUE.advertsEmail}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 gloss-card border border-[#E4DFD5] rounded-xl p-6 sm:p-8">
          {subscribed ? (
            <div className="space-y-3 py-2">
              <div className="flex items-center gap-2 text-[#14532D] font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Edition Request Recorded</span>
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                Thank you. Your{' '}
                <strong className="font-semibold">{formatChoice}</strong> alert and Issue 002
                subscription for <span className="font-mono">{subscriberEmail}</span> has been
                logged with our editorial desk ({FEATURED_MAGAZINE_ISSUE.editorialEmail}).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubscribed(false);
                  setSubscriberEmail('');
                  setSubscriberOrg('');
                }}
                className="text-xs font-semibold text-[#92400E] hover:text-[#0B192C] cursor-pointer"
              >
                Submit another subscription request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="space-y-4">
              <div className="flex items-center gap-2 p-1 bg-[#F3EFE7] border border-[#E4DFD5] rounded-md w-fit">
                {(['Digital Edition', 'Print & Digital'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormatChoice(option)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                      formatChoice === option
                        ? 'gloss-navy-btn text-white'
                        : 'text-[#475569] hover:text-[#0B192C]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mag-email"
                    className="block text-xs font-medium text-[#0B192C] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="mag-email"
                    type="email"
                    required
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="name@organisation.co.za"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mag-org"
                    className="block text-xs font-medium text-[#0B192C] mb-1.5"
                  >
                    Airline, Research Body or Firm (Optional)
                  </label>
                  <input
                    id="mag-org"
                    type="text"
                    value={subscriberOrg}
                    onChange={(e) => setSubscriberOrg(e.target.value)}
                    placeholder="Organisation name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#991B1B]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold gloss-navy-btn hover:brightness-110 text-white rounded-md transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Subscribe for Issue 002 ({formatChoice})</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
