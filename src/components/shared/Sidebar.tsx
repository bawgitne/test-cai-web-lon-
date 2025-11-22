import React from 'react';
import { ALBUM_TRACKS, ARTIST, RECOMMENDATIONS } from '../../constants/constants';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

export const Sidebar: React.FC = () => {
  return (
    <aside className="flex flex-col gap-8">
      {/* Artist Info */}
      <Card className="p-6 rounded-2xl">
        <h3 className="text-xl font-bold text-white mb-5">Về nghệ sĩ</h3>
        <div className="flex items-center gap-4 group cursor-pointer">
          <Avatar
            src={ARTIST.avatarUrl}
            alt={`Portrait of artist ${ARTIST.name}`}
            size="lg"
            className="border-2 border-transparent group-hover:border-primary transition-all"
          />
          <div>
            <a href="#" className="font-bold text-lg text-white group-hover:text-primary transition-colors block">
              {ARTIST.name}
            </a>
            <p className="text-sm text-white/50">{ARTIST.role}</p>
          </div>
        </div>
        <Button variant="outline" className="w-full mt-5 text-sm justify-center">
          Theo dõi
        </Button>
      </Card>

      {/* Album Tracks */}
      <Card className="p-6 rounded-2xl">
        <h3 className="text-xl font-bold text-white mb-5">Bài hát cùng album 'Yên'</h3>
        <ul className="space-y-2">
          {ALBUM_TRACKS.map((track, index) => (
            <li
              key={track.id}
              className={`flex items-center gap-4 group cursor-pointer p-3 rounded-lg transition-colors ${track.isActive ? 'bg-primary/10' : 'hover:bg-white/5'
                }`}
            >
              <span
                className={`w-5 text-center font-medium ${track.isActive ? 'text-primary' : 'text-white/40'
                  }`}
              >
                {index + 1}
              </span>
              <div className="flex-grow">
                <p
                  className={`font-medium transition-colors ${track.isActive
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
      </Card>

      {/* Recommendations */}
      <Card className="p-6 rounded-2xl">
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
              <Button variant="icon" className="text-white/30 hover:text-primary transition-colors p-0 bg-transparent hover:bg-transparent">
                <span className="material-icons-sharp">play_circle_outline</span>
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </aside>
  );
};