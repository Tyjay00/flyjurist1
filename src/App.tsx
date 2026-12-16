import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ActiveView, BriefingArticle, ServiceTrack } from './types/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { TeamView } from './components/TeamView';
import { BlogView } from './components/BlogView';
import { AboutView } from './components/AboutView';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { ConsultationDrawer } from './components/ConsultationDrawer';
import { SiteSearchModal } from './components/SiteSearchModal';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [serviceTrack, setServiceTrack] = useState<ServiceTrack>('regulatory-advisory');
  const [activeArticle, setActiveArticle] = useState<BriefingArticle | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeView]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (view: ActiveView, track?: ServiceTrack) => {
    if (track) {
      setServiceTrack(track);
    }
    if (view === activeView) {
      window.scrollTo(0, 0);
      return;
    }
    setActiveView(view);
  };

  const handleOpenConsultation = (topic?: string) => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
        <Navbar
          activeView={activeView}
          onNavigate={(view) => handleNavigate(view)}
          onOpenConsultation={handleOpenConsultation}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1">
          <div key={activeView} className="animate-page-enter">
            {activeView === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onOpenArticle={setActiveArticle}
                onOpenConsultation={handleOpenConsultation}
              />
            )}

            {activeView === 'about' && (
              <AboutView
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            )}

            {activeView === 'services' && (
              <ServicesView
                initialTrack={serviceTrack}
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            )}

            {activeView === 'team' && (
              <TeamView
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            )}

            {activeView === 'blog' && (
              <BlogView
                onNavigate={handleNavigate}
                onOpenArticle={setActiveArticle}
                onOpenConsultation={handleOpenConsultation}
              />
            )}
          </div>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenConsultation={handleOpenConsultation}
        />

        <SiteSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
          onOpenArticle={setActiveArticle}
        />

        <ArticleReaderModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onConsultTopic={handleOpenConsultation}
        />

        <ConsultationDrawer
          isOpen={consultationOpen}
          initialTopic={consultationTopic}
          onClose={() => setConsultationOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
