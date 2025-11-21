import React from 'react';
import { ALBUM_TRACKS, ARTIST, RECOMMENDATIONS } from '../constants';

export const Sidebar: React.FC = () => {
  return (
    <aside className="flex flex-col gap-8">
      {/* Artist Info */}
      <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5">
        <h3 className="text-xl font-bold text-white mb-5">Về nghệ sĩ</h3>
        <div className="flex items-center gap-4 group cursor-pointer">
          <img
            className="w-16 h-16 object-cover rounded-full border-2 border-transparent group-hover:border-primary transition-all"
            src={ARTIST.avatarUrl}
            alt={`Portrait of artist ${ARTIST.name}`}
          />
          <div>
            <a href="#" className="font-bold text-lg text-white group-hover:text-primary transition-colors block">
              {ARTIST.name}
            </a>
            <p className="text-sm text-white/50">{ARTIST.role}</p>
          </div>
        </div>
        <button className="w-full mt-5 py-2 rounded-lg border border-white/10 text-white/70 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors">
            Theo dõi
        </button>
      </div>

      {/* Album Tracks */}
      <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5">
        <h3 className="text-xl font-bold text-white mb-5">Bài hát cùng album 'Yên'</h3>
        <ul className="space-y-2">
          {ALBUM_TRACKS.map((track, index) => (
            <li
              key={track.id}
              className={`flex items-center gap-4 group cursor-pointer p-3 rounded-lg transition-colors ${
                track.isActive ? 'bg-primary/10' : 'hover:bg-white/5'
              }`}
            >
              <span
                className={`w-5 text-center font-medium ${
                  track.isActive ? 'text-primary' : 'text-white/40'
                }`}
              >
                {index + 1}
              </span>
              <div className="flex-grow">
                <p
                  className={`font-medium transition-colors ${
                    track.isActive
                      ? 'text-primary'
                      : 'text-white group-hover:text-primary'
                  }`}
                >
                  {track.title}
                </p>
                <p className={`text-xs ${track.isActive ? 'text-primary/70' : 'text-white/50'}`}>
                  {track.artist}
                </p>
              </div>
              <span className={`text-xs ${track.isActive ? 'text-primary/70' : 'text-white/40'}`}>
                {track.duration}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendations */}
      <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5">
        <h3 className="text-xl font-bold text-white mb-5">Có thể bạn sẽ thích</h3>
        <ul className="space-y-4">
          {RECOMMENDATIONS.map((rec) => (
            <li key={rec.id} className="flex items-center gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg">
                 <img
                    className="w-14 h-14 object-cover group-hover:scale-110 transition-transform duration-500"
                    src={rec.coverUrl}
                    alt={`Album art for ${rec.title}`}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              </div>
             
              <div className="flex-grow">
                <p className="font-medium text-white group-hover:text-primary transition-colors line-clamp-1">
                  {rec.title}
                </p>
                <p className="text-sm text-white/50 line-clamp-1">{rec.artist}</p>
              </div>
              <button className="text-white/30 hover:text-primary transition-colors">
                  <span className="material-icons-sharp">play_circle_outline</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};