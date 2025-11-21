import React from 'react';
import { CURRENT_SONG, ARTIST } from '../constants';

interface HeroSectionProps {
  layoutMode: 'standard' | 'immersive';
}

export const HeroSection: React.FC<HeroSectionProps> = ({ layoutMode }) => {
  
  // --- STANDARD LAYOUT (Classic Spotify Style with Avatar) ---
  if (layoutMode === 'standard') {
    return (
      <section className="flex flex-col md:flex-row items-center md:items-end gap-8 pt-24 pb-6 relative z-10">
        {/* Cover Image (Avatar) */}
        <div className="flex-shrink-0 group relative">
          <img 
            src={CURRENT_SONG.coverUrl} 
            alt={CURRENT_SONG.title}
            className="w-56 h-56 md:w-64 md:h-64 object-cover rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-[1.02] transition-transform duration-500 border border-white/10"
          />
        </div>

        {/* Metadata */}
        <div className="flex flex-col gap-4 text-center md:text-left flex-grow drop-shadow-lg">
          <div className="flex flex-col gap-2">
            <span className="font-bold text-primary uppercase text-xs tracking-widest">
              Album: {CURRENT_SONG.album}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
              {CURRENT_SONG.title}
            </h1>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 text-white/90 font-medium text-lg">
            <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
               <img src={ARTIST.avatarUrl} className="w-8 h-8 rounded-full object-cover border border-white/20" alt={ARTIST.name}/>
               <span className="font-bold hover:underline">{CURRENT_SONG.artist}</span>
            </div>
            <span className="w-1 h-1 bg-white/50 rounded-full"></span>
            <span>{CURRENT_SONG.year}</span>
            <span className="w-1 h-1 bg-white/50 rounded-full"></span>
            <span>{CURRENT_SONG.duration}</span>
          </div>
          
          <p className="text-white/80 text-sm md:text-base line-clamp-2 max-w-2xl font-medium">
            {CURRENT_SONG.description}
          </p>
        </div>
      </section>
    );
  }

  // --- IMMERSIVE LAYOUT (YouTube Music Style) ---
  return (
    <section className="flex flex-col justify-end min-h-[55vh] pb-4 relative group pt-24">
      {/* Metadata Container */}
      <div className="flex flex-col gap-5 text-left w-full max-w-5xl z-10">
        
        <div className="flex flex-col gap-3">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
             <span className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-widest drop-shadow-sm">
                Album: {CURRENT_SONG.album}
             </span>
          </div>

          {/* Massive Title */}
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-none drop-shadow-2xl"
            style={{ textShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
          >
            {CURRENT_SONG.title}
          </h1>

          {/* Artist & Meta Line */}
          <div className="flex flex-wrap items-center justify-start gap-4 text-white/90 text-base md:text-lg font-bold mt-2 drop-shadow-md">
             <div className="flex items-center gap-2 bg-black/20 hover:bg-white/10 transition-colors px-2 py-1 rounded-full backdrop-blur-sm pr-4 cursor-pointer border border-white/5">
                <img src={ARTIST.avatarUrl} className="w-8 h-8 rounded-full" alt={ARTIST.name}/>
                <span>{CURRENT_SONG.artist}</span>
             </div>
             
             <span className="text-white/40">•</span>
             <span>{CURRENT_SONG.year}</span>
             <span className="text-white/40">•</span>
             <span>{CURRENT_SONG.duration}</span>
          </div>
        </div>

        {/* Description */}
        <p 
            className="text-white/80 max-w-3xl text-base md:text-lg leading-relaxed line-clamp-2 hover:line-clamp-none transition-all font-medium drop-shadow-md"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
        >
          {CURRENT_SONG.description}
        </p>
      </div>
    </section>
  );
};