import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { ActionButtons } from './components/ActionButtons';
import { TabSection } from './components/TabSection';
import { Sidebar } from './components/Sidebar';
import { SheetPage } from './components/SheetPage';
import { CreateSongPage } from './components/CreateSongPage';
import { Header } from './components/Header';
import { CURRENT_SONG } from './constants';

type View = 'DETAIL' | 'SHEET' | 'CREATE';
type LayoutMode = 'standard' | 'immersive';

// Demo background image for Standard mode (High quality concert atmosphere)
const DEMO_IMG = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('DETAIL');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('standard');

  // Scroll Listener Effect for Background Animation
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      const threshold = 500;
      const progress = Math.min(position / threshold, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleViewSheet = () => {
    setCurrentView('SHEET');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDetail = () => {
    setCurrentView('DETAIL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleCreateSong = () => {
    setCurrentView('CREATE');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Determine which background image to use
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

      {/* UNIVERSAL BACKGROUND LAYER (Applied to both Standard and Immersive modes) */}
      {currentView !== 'CREATE' && (
        <div className="fixed inset-0 z-0 pointer-events-none select-none h-full w-full bg-[#102217]">
           {/* Image Layer with Scroll Blur & Fade Out */}
           <div 
             className="w-full h-full transition-all duration-100 ease-out"
             style={{ 
               filter: `blur(${scrollProgress * 12}px)`,
               opacity: 1 - (scrollProgress * 0.6) // Fade out significantly as user scrolls
             }}
           >
             <img 
                 src={backgroundImage} 
                 alt="Background" 
                 className="w-full h-full object-cover opacity-80" 
             />
           </div>
           
           {/* Dynamic Dark Overlay: Fades IN as you scroll down (Solid color cover) */}
           <div 
             className="absolute inset-0 bg-[#102217] transition-opacity duration-100 ease-out"
             style={{ opacity: Math.max(scrollProgress * 0.98, 0) }}
           ></div>

           {/* Static Gradients for readability - Matches CreateSongPage exact style */}
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#102217]/20 to-[#102217]"></div>
           <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-[#102217] via-[#102217]/80 to-transparent"></div>
        </div>
      )}

      {/* Header Navigation */}
      <Header 
        onNavigateHome={handleBackToDetail} 
        onNavigateCreate={handleCreateSong}
        currentView={currentView}
      />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex-grow">
        <main className="max-w-[1400px] mx-auto h-full">
            {currentView === 'DETAIL' && (
                <div className="flex flex-col gap-10 animate-fade-in">
                    {/* Hero Section - Dynamic Layout */}
                    <HeroSection layoutMode={layoutMode} />
                    
                    {/* Controls */}
                    <ActionButtons />
                    
                    {/* Main Content Grid */}
                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-start pt-40">
                        <TabSection onViewSheet={handleViewSheet} />
                        <Sidebar />
                    </section>
                </div>
            )}
            
            {currentView === 'SHEET' && (
                <div className="pt-24">
                   <SheetPage onBack={handleBackToDetail} />
                </div>
            )}

            {currentView === 'CREATE' && (
                <CreateSongPage onCancel={handleBackToDetail} />
            )}
        </main>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-white/5 bg-background-dark/50 backdrop-blur-sm mt-auto relative z-10">
         <div className="container mx-auto px-4 py-8 text-center">
            <p className="text-white/30 text-sm">© 2024 Hop Am Music. Designed with Tailwind CSS.</p>
            <div className="flex justify-center gap-4 mt-4 text-xs text-white/20">
                <a href="#" className="hover:text-white/50">Điều khoản</a>
                <a href="#" className="hover:text-white/50">Bảo mật</a>
                <a href="#" className="hover:text-white/50">Liên hệ</a>
            </div>
         </div>
      </footer>
      
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;