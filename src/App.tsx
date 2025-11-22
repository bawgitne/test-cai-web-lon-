import React, { useState } from 'react';
import { HeroSection } from './components/song/HeroSection';
import { ActionButtons } from './components/song/ActionButtons';
import { TabSection } from './components/song/TabSection';
import { Sidebar } from './components/shared/Sidebar';
import { SheetPage } from './pages/SheetPage';
import { CreateSongPage } from './pages/CreateSongPage';
import { Header } from './components/layout/Header';
import { AppBackground } from './components/layout/AppBackground';
import { useScrollProgress } from './hooks/useScrollProgress';
import { CURRENT_SONG } from './constants/constants';

const DEMO_IMG = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&h=800&fit=crop';

type View = 'DETAIL' | 'SHEET' | 'CREATE';
type LayoutMode = 'standard' | 'immersive';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('DETAIL');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('standard');

  // Use custom hook for scroll progress
  const scrollProgress = useScrollProgress(500);

  // Navigation helpers
  const handleCreateSong = () => {
    setCurrentView('CREATE');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDetail = () => {
    setCurrentView('DETAIL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewSheet = () => {
    setCurrentView('SHEET');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine background image
  const backgroundImage = layoutMode === 'standard' ? DEMO_IMG : CURRENT_SONG.coverUrl;

  return (
    <div className="w-full min-h-screen font-display text-white/90 selection:bg-primary/30 flex flex-col relative">
      {/* DEBUG / LAYOUT SWITCHER */}
      {currentView === 'DETAIL' && (
        <button
          onClick={() => setLayoutMode(prev => prev === 'standard' ? 'immersive' : 'standard')}
          className="fixed bottom-4 right-4 z-50 bg-white/10 hover:bg-primary hover:text-black text-white px-4 py-2 rounded-full text-xs font-bold border border-white/10 backdrop-blur-md transition-all shadow-lg"
        >
          Mode: {layoutMode === 'standard' ? 'Standard (Avatar)' : 'Immersive (No Avatar)'}
        </button>
      )}

      {/* UNIVERSAL BACKGROUND LAYER */}
      {currentView !== 'CREATE' && (
        <AppBackground
          backgroundImage={backgroundImage}
          scrollProgress={scrollProgress}
        />
      )}

      {/* Header Navigation */}
      <Header
        onNavigateHome={handleBackToDetail}
        onNavigateCreate={handleCreateSong}
        currentView={currentView}
      />

      <main className="flex-grow flex flex-col relative">
        {currentView === 'DETAIL' && (
          <>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <HeroSection layoutMode={layoutMode} />
              <ActionButtons />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
                <div className="lg:col-span-8">
                  <TabSection onViewSheet={handleViewSheet} />
                </div>
                <div className="lg:col-span-4">
                  <Sidebar />
                </div>
              </div>
            </div>
          </>
        )}

        {currentView === 'SHEET' && (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SheetPage onBack={handleBackToDetail} />
          </div>
        )}

        {currentView === 'CREATE' && (
          <CreateSongPage onCancel={handleBackToDetail} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-background-dark/50 backdrop-blur-sm mt-auto relative z-10">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-white/30 text-sm">© 2024 Hop Am Music. Designed with Tailwind CSS.</p>
          <div className="flex justify-center gap-4 mt-4 text-xs text-white/20">
            <a href="#" className="hover:text-white/50">Điều khoản</a>
            <a href="#" className="hover:text-white/50">Bảo mật</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;