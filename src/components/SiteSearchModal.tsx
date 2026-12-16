import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ExternalLink,
  Search,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { ActiveView, BriefingArticle, ServiceTrack } from '../types/content';
import {
  BLOG_ARTICLES,
  EXTERNAL_LINKS,
  EXTERNAL_PORTALS,
  SERVICE_PILLARS,
  TEAM_MEMBERS,
  YOUTUBE_VIDEOS,
} from '../data/flyingJuristData';

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
  onOpenArticle: (article: BriefingArticle) => void;
}

export const SiteSearchModal: React.FC<SiteSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenArticle,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedServices = useMemo(() => {
    if (!normalized) return SERVICE_PILLARS.slice(0, 2);
    return SERVICE_PILLARS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalized) ||
        s.summary.toLowerCase().includes(normalized) ||
        s.stakeholders.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchedTeam = useMemo(() => {
    if (!normalized) return [];
    return TEAM_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(normalized) ||
        m.role.toLowerCase().includes(normalized) ||
        m.credentials.toLowerCase().includes(normalized) ||
        m.bio.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchedVideos = useMemo(() => {
    if (!normalized) return YOUTUBE_VIDEOS.slice(0, 2);
    return YOUTUBE_VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(normalized) ||
        v.tag.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchedArticles = useMemo(() => {
    if (!normalized) return BLOG_ARTICLES.slice(0, 5);
    return BLOG_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(normalized) ||
        a.deck.toLowerCase().includes(normalized) ||
        a.category.toLowerCase().includes(normalized) ||
        a.author.toLowerCase().includes(normalized)
    ).slice(0, 8);
  }, [normalized]);

  const matchedPortals = useMemo(() => {
    if (!normalized) return EXTERNAL_PORTALS;
    return EXTERNAL_PORTALS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.subtitle.toLowerCase().includes(normalized) ||
        p.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  if (!isOpen) return null;

  const hasAnyResults =
    matchedServices.length > 0 ||
    matchedTeam.length > 0 ||
    matchedVideos.length > 0 ||
    matchedArticles.length > 0 ||
    matchedPortals.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B192C]/55 backdrop-blur-xs flex items-start justify-center p-4 sm:p-8 lg:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Flying Jurist"
      onClick={onClose}
    >
      <div
        className="animate-page-enter w-full max-w-3xl bg-white border border-[#DCE4F0] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="px-5 py-4 border-b border-[#DCE4F0] flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-[#92400E] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blog stories, SACAA, services, team, YouTube, or Indaba..."
            aria-label="Search Flying Jurist site"
            className="flex-1 text-base text-[#0B192C] placeholder:text-[#64748B] bg-transparent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#64748B] hover:text-[#0B192C] px-2 py-1 rounded cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0B192C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Search Results */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-white">
          {!hasAnyResults ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-serif text-lg font-semibold text-[#0B192C]">
                No matches found for “{query}”
              </p>
              <p className="text-sm text-[#475569]">
                Try searching for SACAA, Cape Town Convention, Orion Cub, Lenono, Dube, or UAS.
              </p>
            </div>
          ) : (
            <>
              {/* Blog Stories */}
              {matchedArticles.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{normalized ? 'Matching Blog Stories' : 'Featured Blog Stories'}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('blog');
                        onClose();
                      }}
                      className="text-xs font-semibold text-[#0B192C] hover:text-[#92400E] cursor-pointer"
                    >
                      Open Full Blog →
                    </button>
                  </div>
                  <div className="divide-y divide-[#DCE4F0] border border-[#DCE4F0] rounded-xl overflow-hidden bg-[#F4F7FB]/50">
                    {matchedArticles.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => {
                          onOpenArticle(article);
                          onClose();
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-[#F4F7FB] flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#92400E]">
                            {article.category} · {article.publishedDate}
                          </p>
                          <p className="font-serif text-sm font-semibold text-[#0B192C] group-hover:text-[#92400E] truncate">
                            {article.title}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0B192C] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Advisory Services */}
              {matchedServices.length > 0 && (
                <section className="space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Advisory Services</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedServices.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          onNavigate('services', service.id);
                          onClose();
                        }}
                        className="p-3.5 text-left bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-xl transition-colors cursor-pointer group"
                      >
                        <p className="font-mono text-[11px] text-[#92400E]">
                          {service.index}. Service Division
                        </p>
                        <p className="font-serif text-sm font-semibold text-[#0B192C] group-hover:text-[#92400E]">
                          {service.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Team Members */}
              {matchedTeam.length > 0 && (
                <section className="space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                    <Users className="w-3.5 h-3.5" />
                    <span>Leadership & Specialists</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedTeam.map((member) => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => {
                          onNavigate('team');
                          onClose();
                        }}
                        className="p-3.5 text-left bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-xl transition-colors cursor-pointer"
                      >
                        <p className="font-serif text-sm font-semibold text-[#0B192C]">
                          {member.name}
                        </p>
                        <p className="text-xs text-[#475569]">{member.role}</p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* YouTube Broadcasts */}
              {matchedVideos.length > 0 && (
                <section className="space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#92400E]">
                    <Youtube className="w-3.5 h-3.5" />
                    <span>Flying Jurist TV · YouTube</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedVideos.map((video) => (
                      <a
                        key={video.id}
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-xl flex items-center justify-between gap-3 transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#92400E]">{video.tag}</p>
                          <p className="text-xs font-semibold text-[#0B192C] truncate">
                            {video.title}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* Partner Portals & Social Channels */}
              {matchedPortals.length > 0 && (
                <section className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Platforms, Partners & Social Channels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchedPortals.map((portal) => (
                      <a
                        key={portal.id}
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] text-[#0B192C] rounded-lg transition-colors"
                      >
                        <span>{portal.title}</span>
                        <ExternalLink className="w-3 h-3 text-[#92400E]" />
                      </a>
                    ))}
                    <a
                      href={EXTERNAL_LINKS.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white hover:bg-[#F4F7FB] border border-[#DCE4F0] text-[#0B192C] rounded-lg"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.youtubeChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white hover:bg-[#F4F7FB] border border-[#DCE4F0] text-[#0B192C] rounded-lg"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white hover:bg-[#F4F7FB] border border-[#DCE4F0] text-[#0B192C] rounded-lg"
                    >
                      <span>Twitter / X</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white hover:bg-[#F4F7FB] border border-[#DCE4F0] text-[#0B192C] rounded-lg"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
