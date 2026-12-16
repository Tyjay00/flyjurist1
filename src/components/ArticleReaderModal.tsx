import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BriefingArticle } from '../types/content';
import { EditorialImage } from './EditorialImage';
import { EASE_EDITORIAL } from './MotionPrimitives';

interface ArticleReaderModalProps {
  article: BriefingArticle | null;
  onClose: () => void;
  onConsultTopic: (topic: string) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  onClose,
  onConsultTopic,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!article) return;
    setReadProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#0B192C]/60 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-5xl h-full sm:h-[90vh] bg-white sm:rounded-xl border border-[#DCE4F0] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Reading Progress & Controls */}
            <div className="shrink-0 bg-white border-b border-[#DCE4F0]">
              <div className="h-[3px] w-full bg-[#DCE4F0]">
                <div
                  className="h-full bg-[#0B192C] transition-all duration-150"
                  style={{ width: `${readProgress}%` }}
                />
              </div>
              <div className="px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#475569] truncate">
                  <span className="font-semibold text-[#92400E]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close briefing reader"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#334155] hover:bg-[#F4F7FB] hover:text-[#0B192C] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Editorial Body */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 lg:py-12"
            >
              <div className="max-w-4xl mx-auto">
                <header className="space-y-4 pb-8 border-b border-[#DCE4F0]">
                  <h1
                    id="article-reader-title"
                    className="font-serif text-2xl sm:text-4xl font-semibold text-[#0B192C] leading-tight"
                  >
                    {article.title}
                  </h1>
                  <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-3xl">
                    {article.deck}
                  </p>
                  <div className="pt-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#0B192C]">{article.author}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{article.authorRole}</span>
                  </div>
                </header>

                {article.image && (
                  <figure className="mt-8">
                    <div className="rounded-lg overflow-hidden border border-[#DCE4F0]">
                      <EditorialImage
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        aspectClass="aspect-[16/9]"
                        objectPosition={article.objectPosition || 'center'}
                        fallbackTitle={article.title}
                      />
                    </div>
                    {article.imageAlt && (
                      <figcaption className="mt-2 text-xs font-serif italic text-[#475569]">
                        Fig. — {article.imageAlt}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* 70/30 Asymmetric Reading Canvas with Margin Citations */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-8 space-y-6 max-w-prose">
                    {article.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-base text-[#1E293B] leading-[1.8] ${
                          idx === 0
                            ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#0B192C] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                            : ''
                        }`}
                      >
                        {para}
                      </p>
                    ))}

                    <blockquote className="my-8 py-6 border-y border-[#CBD5E1]">
                      <p className="font-serif italic text-xl sm:text-2xl text-[#0B192C] leading-relaxed">
                        “{article.pullQuote}”
                      </p>
                    </blockquote>
                  </div>

                  {/* Margin Statutory Notes */}
                  <aside className="lg:col-span-4 space-y-6">
                    <div className="p-5 bg-[#F4F7FB] border border-[#DCE4F0] rounded-lg space-y-4">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                        Statutory & Treaty References
                      </h2>
                      <dl className="space-y-4 divide-y divide-[#DCE4F0]">
                        {article.citations.map((cite) => (
                          <div key={cite.ref} className="pt-3 first:pt-0">
                            <dt className="font-mono text-xs font-medium text-[#92400E]">
                              {cite.ref} · {cite.statute}
                            </dt>
                            <dd className="mt-1 text-xs text-[#334155] leading-relaxed">
                              {cite.note}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="p-5 bg-[#0B192C] text-[#FAF9F6] rounded-lg space-y-3">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#E5A93C]">
                        Need Counsel?
                      </p>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        Discuss how these regulatory obligations apply to your AOC, fleet lease, or
                        training operations.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onConsultTopic(article.title);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#B45309] hover:bg-[#92400E] text-white rounded-md transition-colors cursor-pointer"
                      >
                        <span>Consult Flying Jurist</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      {article.originalUrl && (
                        <a
                          href={article.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white border border-white/20 rounded-md transition-colors"
                        >
                          <span>View Original Post</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
