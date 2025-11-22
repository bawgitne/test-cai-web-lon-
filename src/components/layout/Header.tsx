import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateCreate: () => void;
  currentView: string;
}

// Configurable transition duration (in milliseconds)
const HEADER_TRANSITION_DURATION = 250; // Airbnb style is fast and snappy

export const Header: React.FC<HeaderProps> = ({ onNavigateHome, onNavigateCreate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 ease-[cubic-bezier(0.2,0,0,1)] ${isScrolled
        ? 'translate-y-4 w-auto min-w-[400px] rounded-full bg-background-dark/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50'
        : 'translate-y-0 w-full max-w-[3000px] rounded-none bg-background-dark/80 backdrop-blur-md border-b border-white/5 border-x-0 border-t-0'
        }`}
      style={{
        willChange: 'transform, width, max-width, border-radius',
        transition: `
          transform ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          width ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          max-width ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          min-width ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          background-color ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          border-radius ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          box-shadow ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1),
          border-color ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1)
        `
      }}
    >
      <div
        className={`w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between mx-auto ${isScrolled ? 'h-14' : 'h-16'}`}
        style={{
          transition: `height ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1)`
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onNavigateHome}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-green-600 rounded-lg flex items-center justify-center text-background-dark font-bold shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
            H
          </div>
          <span className={`font-bold text-xl text-white tracking-tight group-hover:text-primary transition-colors ${isScrolled ? 'hidden' : 'inline'}`}>
            HopAm<span className="text-primary">Music</span>
          </span>
        </div>

        {/* Search Bar - Hidden on mobile for simplicity */}
        <div
          className={`hidden md:block flex-grow mx-8 relative ${isScrolled ? 'max-w-[200px]' : 'max-w-md'}`}
          style={{
            transition: `max-width ${HEADER_TRANSITION_DURATION}ms cubic-bezier(0.2, 0, 0, 1)`
          }}
        >
          <input
            type="text"
            placeholder={isScrolled ? "" : "Tìm kiếm bài hát, nghệ sĩ..."}
            className={`w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all ${isScrolled ? 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10' : ''}`}
          />
          <span className="material-icons-sharp absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-lg">search</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {currentView !== 'CREATE' && (
            <button
              onClick={onNavigateCreate}
              className={`hidden sm:flex items-center gap-2 bg-white/5 hover:bg-primary hover:text-background-dark text-white px-4 py-2 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-primary ${isScrolled ? '!px-2 !py-2 aspect-square' : ''}`}
            >
              <span className="material-icons-sharp text-lg">add</span>
              <span className={isScrolled ? 'hidden' : 'inline'}>Đăng bài</span>
            </button>
          )}

          <button className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:text-primary transition-colors relative">
            <span className="material-icons-sharp text-xl">notifications</span>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-background-dark"></span>
          </button>

          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border-2 border-background-dark cursor-pointer"></div>
        </div>
      </div>
    </header>
  );
};