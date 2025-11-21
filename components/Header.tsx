import React from 'react';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateCreate: () => void;
  currentView: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome, onNavigateCreate, currentView }) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background-dark/80 border-b border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={onNavigateHome}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-green-600 rounded-lg flex items-center justify-center text-background-dark font-bold shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
            H
          </div>
          <span className="font-bold text-xl text-white tracking-tight group-hover:text-primary transition-colors">
            HopAm<span className="text-primary">Music</span>
          </span>
        </div>

        {/* Search Bar - Hidden on mobile for simplicity */}
        <div className="hidden md:block flex-grow max-w-md mx-8 relative">
          <input
            type="text"
            placeholder="Tìm kiếm bài hát, nghệ sĩ..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
          <span className="material-icons-sharp absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-lg">search</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {currentView !== 'CREATE' && (
            <button 
              onClick={onNavigateCreate}
              className="hidden sm:flex items-center gap-2 bg-white/5 hover:bg-primary hover:text-background-dark text-white px-4 py-2 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-primary"
            >
              <span className="material-icons-sharp text-lg">add</span>
              Đăng bài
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