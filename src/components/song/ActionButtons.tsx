import React from 'react';
import { Button } from '../ui/Button';

export const ActionButtons: React.FC = () => {
  return (
    <section className="flex flex-col sm:flex-row items-center gap-6">
      {/* Primary Controls */}
      <div className="flex items-center gap-6">
        <Button variant="primary" size="icon" className="w-14 h-14 md:w-16 md:h-16 hover:scale-105 transition-all duration-300">
          <span className="material-icons-sharp text-4xl ml-1">play_arrow</span>
        </Button>
        <Button variant="icon" className="text-primary/80 hover:text-primary text-3xl transition-all hover:scale-110 p-0 bg-transparent hover:bg-transparent">
          <span className="material-icons-sharp">favorite_border</span>
        </Button>
        <Button variant="icon" className="text-white/50 hover:text-white text-3xl transition-all hover:scale-110 p-0 bg-transparent hover:bg-transparent">
          <span className="material-icons-sharp">more_horiz</span>
        </Button>
      </div>

      <div className="w-px h-8 bg-white/10 hidden sm:block mx-2"></div>

      {/* Streaming Links */}
      <div className="flex items-center gap-4">
        <span className="text-xs uppercase tracking-wide text-white/40 font-semibold">Nghe trên:</span>
        <div className="flex items-center gap-4">
          <a className="text-white/50 hover:text-social-spotify transition-colors hover:-translate-y-1 duration-300" href="#" title="Play on Spotify">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.839 17.334c-.23.359-.69.484-1.048.255-2.953-1.802-6.656-2.21-11.02-1.213-.424.095-.84-.13-.935-.554-.095-.424.13-.84.554-.935 4.861-1.11 9.018-.655 12.316 1.344.359.229.484.69.255 1.049zm1.09-2.352c-.287.436-.84.593-1.277.306-3.235-1.986-8.128-2.583-11.91-1.418-.501.152-1.018-.12-1.17-.62-.152-.501.12-1.018.62-1.17 4.28-1.287 9.68-0.635 13.374 1.63.436.287.593.84.306 1.277zM18.81 12.11c-.347.51-.98.69-1.49.343-3.692-2.26-9.51-3.113-13.31-1.71-.587.21-1.235-.078-1.445-.664-.21-.587.078-1.235.664-1.445C7.9-1.12 14.36-.2 18.52 2.38c.51.347.69.98.343 1.49l-.053.087z"></path></svg>
          </a>
          <a className="text-white/50 hover:text-social-soundcloud transition-colors hover:-translate-y-1 duration-300" href="#" title="Play on SoundCloud">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6.71.323q.415 0 .76.113.344.113.585.335.24.223.37.535.13.313.13.68v9.23q0 .367-.13.68-.13.31-.37.535-.24.225-.585.337-.345.113-.76.113H1.05q-.415 0-.76-.113-.345-.112-.585-.337-.24-.225-.37-.535-.13-.31-.13-.68V1.986q0-.367.13-.68.13-.312.37-.535.24-.223.585-.335.345-.113.76-.113zm17.29 2.14v8.834q0 .368-.13.68-.13.312-.37.535-.24.223-.585.335-.345.113-.76.113h-5.66q-.415 0-.76-.113-.345-.112-.585-.335-.24-.223-.37-.535-.13-.312-.13-.68V2.463q0-.368.13-.68.13-.312.37-.535.24-.223.585-.335.345-.113.76-.113h5.66q.415 0 .76.113.345.112.585.335.24.223.37.535.13.312.13.68M13.61 14.1q0 .367-.13.68-.13.312-.37.535-.24.223-.585.335-.345.113-.76.113H7.105q-.415 0-.76-.113-.345-.112-.585-.335-.24-.223-.37-.535-.13-.312-.13-.68V5.006h1.79v8.082q0 .338.25.463.248.125.6.125h4.03q.35 0 .6-.125.25-.125.25-.463V5.006h1.79z"></path></svg>
          </a>
          <a className="text-white/50 hover:text-social-youtube transition-colors hover:-translate-y-1 duration-300" href="#" title="Watch on YouTube">
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
          </a>
        </div>
      </div>
    </section>
  );
};