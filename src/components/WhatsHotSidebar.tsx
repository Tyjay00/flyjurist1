import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  Play,
  Twitter,
  Youtube,
} from 'lucide-react';
import { ActiveView, BriefingArticle, ServiceTrack } from '../types/content';
import {
  BLOG_ARTICLES,
  EXTERNAL_LINKS,
  YOUTUBE_VIDEOS,
} from '../data/flyingJuristData';
import { BroadcastEqualizer, LiveBeacon } from './MotionPrimitives';

interface YouTubeBroadcastCardProps {
  variant?: 'home' | 'blog';
}

export const YouTubeBroadcastCard: React.FC<YouTubeBroadcastCardProps> = ({
  variant = 'home',
}) => {
  const [selectedVideo, setSelectedVideo] = useState(YOUTUBE_VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSelectVideo = (video: (typeof YOUTUBE_VIDEOS)[number]) => {
    setSelectedVideo(video);
    setIsPlaying(true);
  };

  return (
    <div className="h-full gloss-dark text-[#FAF9F6] border border-white/15 rounded-xl overflow-hidden flex flex-col justify-between">
      <div>
        <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Youtube className="w-4 h-4 text-[#D49B35]" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#D49B35]">
              Flying Jurist TV · YouTube
            </span>
            <BroadcastEqualizer active={isPlaying} />
          </div>
          <a
            href={EXTERNAL_LINKS.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-white hover:text-[#D49B35] transition-colors"
          >
            <span>@FlyingJurist</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* 16:9 Broadcast Stage — matches Lead Blog Story aspect ratio cleanly */}
        <div className="relative aspect-[16/9] bg-[#040911]">
          {isPlaying ? (
            <iframe
              key={selectedVideo.id}
              src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
              title={selectedVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${selectedVideo.title}`}
              className="group relative w-full h-full block cursor-pointer text-left"
            >
              <img
                src={selectedVideo.thumbnail}
                alt={selectedVideo.title}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] transform-gpu"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#06101E]/90 via-[#06101E]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full gloss-brass-btn flex items-center justify-center text-white shadow-xl transition-transform duration-200 group-hover:scale-110 active:scale-95 transform-gpu">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-3 left-5 right-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C]">
                  {selectedVideo.tag}
                </p>
                <p className="font-serif text-base sm:text-lg font-semibold text-white leading-snug line-clamp-2">
                  {selectedVideo.title}
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Clean Playlist Rows */}
        <div className="p-5 sm:p-6 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Broadcast Queue · Select Video to Watch
          </p>
          <div className="divide-y divide-white/10">
            {YOUTUBE_VIDEOS.slice(0, variant === 'home' ? 3 : 5).map((video) => {
              const isCurrent = selectedVideo.id === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  className={`w-full py-2.5 text-left flex items-center gap-3 group cursor-pointer transition-colors ${
                    isCurrent ? 'text-[#D49B35]' : 'text-[#E2E8F0] hover:text-white'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded flex items-center justify-center shrink-0 transition-colors ${
                      isCurrent
                        ? 'bg-[#D49B35] text-[#06101E]'
                        : 'bg-white/10 text-white group-hover:bg-white/20'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium leading-snug truncate">{video.title}</p>
                    <p className="text-[11px] text-[#94A3B8]">{video.tag}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer aligns cleanly with neighboring Lead Story card footer */}
      <div className="px-5 sm:px-6 py-4 border-t border-white/10 flex items-center justify-between gap-3">
        <span className="text-xs text-[#CBD5E1]">Channel: @FlyingJurist</span>
        <a
          href={EXTERNAL_LINKS.youtubeChannel}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D49B35] hover:text-white transition-colors"
        >
          <span>Open YouTube Channel</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};

interface WhatsHotFeedCardProps {
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
  onOpenArticle: (article: BriefingArticle) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const WhatsHotFeedCard: React.FC<WhatsHotFeedCardProps> = ({
  onNavigate,
  onOpenArticle,
  onOpenConsultation,
}) => {
  const hotStories = BLOG_ARTICLES.slice(0, 4);

  return (
    <div className="h-full gloss-card border border-[#DCE4F0] rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE4F0]">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#B45309]" />
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B192C]">
              What’s Hot & Happening
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#92400E]">
            <LiveBeacon />
            <span>Live Feed</span>
          </span>
        </div>

        <div className="divide-y divide-[#DCE4F0]">
          {hotStories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenArticle(story)}
              className="w-full py-3 first:pt-0 last:pb-0 text-left group cursor-pointer block transition-transform duration-200 hover:translate-x-1 transform-gpu"
            >
              <p className="text-[11px] font-semibold text-[#92400E] mb-1">
                {story.category} · {story.publishedDate}
              </p>
              <p className="font-serif text-sm sm:text-base font-semibold text-[#0B192C] group-hover:text-[#92400E] transition-colors leading-snug">
                {story.title}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Connected Ecosystem & Social Channels */}
      <div className="pt-4 border-t border-[#DCE4F0] space-y-4">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Connected Ecosystem
          </p>
          <div className="grid grid-cols-1 gap-2 text-xs">
            <a
              href={EXTERNAL_LINKS.magazine}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0]/60 rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <span>Read Issue 001 · Future of Aviation Magazine</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#92400E]" />
            </a>
            <a
              href={EXTERNAL_LINKS.lenonoFoundation}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0]/60 rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <span>Lenono Foundation · Youth Aviation Outreach</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#92400E]" />
            </a>
            <a
              href={EXTERNAL_LINKS.aviationIndaba}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0]/60 rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <span>Aviation Indaba · Sandton Continental Forum</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#92400E]" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('services', 'regulatory-advisory')}
              className="flex items-center justify-between px-3.5 py-2.5 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0]/60 rounded-lg font-medium text-[#0B192C] transition-colors cursor-pointer text-left"
            >
              <span>Regulatory Advisory & Policy Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#92400E]" />
            </button>
            <button
              type="button"
              onClick={() => onOpenConsultation('Media, Indaba or Advisory Desk')}
              className="flex items-center justify-between px-3.5 py-2.5 gloss-navy-btn hover:brightness-110 rounded-lg font-semibold text-white transition-all cursor-pointer text-left"
            >
              <span>Engage Flying Jurist Advisory Desk</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D49B35]" />
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-[#DCE4F0] space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Follow Our Channels
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <a
              href={EXTERNAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 text-[#0B192C] shrink-0" />
              <span>Facebook</span>
            </a>
            <a
              href={EXTERNAL_LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
              <span>YouTube</span>
            </a>
            <a
              href={EXTERNAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <Twitter className="w-3.5 h-3.5 text-[#0B192C] shrink-0" />
              <span>Twitter / X</span>
            </a>
            <a
              href={EXTERNAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-[#F4F7FB] hover:bg-[#E6EEF8] border border-[#DCE4F0] rounded-lg font-medium text-[#0B192C] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface WhatsHotSidebarProps {
  onNavigate: (view: ActiveView, track?: ServiceTrack) => void;
  onOpenArticle: (article: BriefingArticle) => void;
  onOpenConsultation: (topic?: string) => void;
  variant?: 'home' | 'blog';
}

export const WhatsHotSidebar: React.FC<WhatsHotSidebarProps> = ({
  onNavigate,
  onOpenArticle,
  onOpenConsultation,
  variant = 'home',
}) => {
  return (
    <aside className="space-y-6">
      <YouTubeBroadcastCard variant={variant} />
      <WhatsHotFeedCard
        onNavigate={onNavigate}
        onOpenArticle={onOpenArticle}
        onOpenConsultation={onOpenConsultation}
      />
    </aside>
  );
};
