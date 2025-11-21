import React from 'react';
import { SONG_CHORDS } from '../constants';

export const ChordLeftSidebar: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 sticky top-8 self-start">
      <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
        <h3 className="text-sm font-bold text-white/70 mb-4 uppercase tracking-wider">Hợp âm bài này</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
          {SONG_CHORDS.map((chord) => (
            <div key={chord.name} className="flex flex-col items-center bg-white/5 rounded-lg p-2 hover:bg-white/10 transition-colors cursor-pointer group">
               <div className="w-full aspect-square bg-[#1a2e22] rounded mb-2 flex items-center justify-center overflow-hidden relative">
                 {/* Using text placeholder for stability, but structure allows images */}
                 <span className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform">{chord.name}</span>
                 <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"></div>
               </div>
               <span className="text-sm font-medium text-white">{chord.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="hidden lg:block bg-primary/10 p-4 rounded-2xl border border-primary/10">
         <p className="text-xs text-primary/80 text-center">
           Mẹo: Nhấn vào hợp âm để xem các thế tay khác nhau.
         </p>
      </div>
    </div>
  );
};