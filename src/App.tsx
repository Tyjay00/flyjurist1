/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ActiveView, BriefingArticle, ServiceTrack } from './types/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { PlatformsView } from './components/PlatformsView';
import { InsightsView } from './components/InsightsView';
import { MagazineView } from './components/MagazineView';
import { AboutView } from './components/AboutView';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { ConsultationDrawer } from './components/ConsultationDrawer';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [serviceTrack, setServiceTrack] = useState<ServiceTrack>('regulatory-advisory');
  const [activeArticle, setActiveArticle] = useState<BriefingArticle | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState<string | undefined>(undefined);

  const handleNavigate = (view: ActiveView, track?: ServiceTrack) => {
    setActiveView(view);
    if (track) {
      setServiceTrack(track);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (topic?: string) => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFAF7] text-[#0B192C]">
      <Navbar
        activeView={activeView}
        onNavigate={(view) => handleNavigate(view)}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-1">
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

        {activeView === 'platforms' && (
          <PlatformsView onNavigate={handleNavigate} />
        )}

        {activeView === 'insights' && (
          <InsightsView
            onNavigate={handleNavigate}
            onOpenArticle={setActiveArticle}
          />
        )}

        {activeView === 'magazine' && (
          <MagazineView onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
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
  );
}
