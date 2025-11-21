
import React, { useState, useRef, useEffect } from 'react';
import { MOCK_ARTISTS } from '../constants';
import { Artist } from '../types';

interface CreateSongPageProps {
  onCancel: () => void;
}

interface LinkState {
  youtube: string;
  spotify: string;
  soundcloud: string;
  zingmp3: string;
  nct: string;
  applemusic: string;
}

export const CreateSongPage: React.FC<CreateSongPageProps> = ({ onCancel }) => {
  const [coverUrl, setCoverUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState('');
  const [tone, setTone] = useState('C');
  
  // Background Image State
  const [backgroundImg, setBackgroundImg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Scroll Animation State
  const [scrollProgress, setScrollProgress] = useState(0);

  // Artist selection state
  const [selectedArtists, setSelectedArtists] = useState<Artist[]>([]);
  const [showArtistModal, setShowArtistModal] = useState(false);
  const [artistSearchQuery, setArtistSearchQuery] = useState('');

  // Links state
  const [links, setLinks] = useState<LinkState>({ 
    youtube: '', 
    spotify: '', 
    soundcloud: '',
    zingmp3: '',
    nct: '',
    applemusic: ''
  });
  const [showLinkModal, setShowLinkModal] = useState(false);
  // Set of active platform IDs to determine which inputs to show
  const [activePlatforms, setActivePlatforms] = useState<Set<string>>(new Set());

  // Scroll Listener Effect
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      // Calculate progress from 0 to 1 over the first 500px of scroll
      const threshold = 500;
      const progress = Math.min(position / threshold, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Trigger once on mount to set initial state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleArtist = (artist: Artist) => {
    if (selectedArtists.some(a => a.name === artist.name)) {
      setSelectedArtists(selectedArtists.filter(a => a.name !== artist.name));
    } else {
      setSelectedArtists([...selectedArtists, artist]);
    }
  };

  const removeArtist = (e: React.MouseEvent, artistName: string) => {
    e.stopPropagation();
    setSelectedArtists(selectedArtists.filter(a => a.name !== artistName));
  };

  const filteredArtists = MOCK_ARTISTS.filter(artist => 
    artist.name.toLowerCase().includes(artistSearchQuery.toLowerCase())
  );

  const handleLinkChange = (platform: keyof LinkState, value: string) => {
    setLinks(prev => ({ ...prev, [platform]: value }));
  };

  const togglePlatform = (id: string) => {
    const newSet = new Set(activePlatforms);
    if (newSet.has(id)) {
        newSet.delete(id);
    } else {
        newSet.add(id);
    }
    setActivePlatforms(newSet);
  };

  // Handle Background Image Upload
  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBackgroundImg(url);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const platforms = [
    { 
      id: 'youtube', 
      name: 'YouTube', 
      color: '#FF0000', 
      icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> 
    },
    { 
      id: 'spotify', 
      name: 'Spotify', 
      color: '#1DB954', 
      icon: <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.839 17.334c-.23.359-.69.484-1.048.255-2.953-1.802-6.656-2.21-11.02-1.213-.424.095-.84-.13-.935-.554-.095-.424.13-.84.554-.935 4.861-1.11 9.018-.655 12.316 1.344.359.229.484.69.255 1.049zm1.09-2.352c-.287.436-.84.593-1.277.306-3.235-1.986-8.128-2.583-11.91-1.418-.501.152-1.018-.12-1.17-.62-.152-.501.12-1.018.62-1.17 4.28-1.287 9.68-0.635 13.374 1.63.436.287.593.84.306 1.277zM18.81 12.11c-.347.51-.98.69-1.49.343-3.692-2.26-9.51-3.113-13.31-1.71-.587.21-1.235-.078-1.445-.664-.21-.587.078-1.235.664-1.445C7.9-1.12 14.36-.2 18.52 2.38c.51.347.69.98.343 1.49l-.053.087z"/> 
    },
    { 
      id: 'soundcloud', 
      name: 'SoundCloud', 
      color: '#ff5500', 
      icon: <path d="M6.71.323q.415 0 .76.113.344.113.585.335.24.223.37.535.13.313.13.68v9.23q0 .367-.13.68-.13.31-.37.535-.24.225-.585.337-.345.113-.76.113H1.05q-.415 0-.76-.113-.345-.112-.585-.337-.24-.225-.37-.535-.13-.31-.13-.68V1.986q0-.367.13-.68.13-.312.37-.535.24-.223.585-.335.345-.113.76-.113zm17.29 2.14v8.834q0 .368-.13.68-.13.312-.37.535-.24.223-.585.335-.345.113-.76.113h-5.66q-.415 0-.76-.113-.345-.112-.585-.335-.24-.223-.37-.535-.13-.312-.13-.68V2.463q0-.368.13-.68.13-.312.37-.535.24-.223.585-.335.345-.113.76-.113h5.66q.415 0 .76.113.345.112.585.335.24.223.37.535.13.312.13.68M13.61 14.1q0 .367-.13.68-.13.312-.37.535-.24.223-.585.335-.345.113-.76.113H7.105q-.415 0-.76-.113-.345-.112-.585-.335-.24-.223-.37-.535-.13-.312-.13-.68V5.006h1.79v8.082q0 .338.25.463.248.125.6.125h4.03q.35 0 .6-.125.25-.125.25-.463V5.006h1.79z"/> 
    },
    {
      id: 'zingmp3',
      name: 'Zing MP3',
      color: '#8d22e7',
      icon: <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z m-2 16h-2v-6h2v6z m4 0h-2v-8h2v8z m4 0h-2v-4h2v4z"/>
    },
    {
      id: 'nct',
      name: 'NhacCuaTui',
      color: '#2d99e6',
      icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
    },
    {
      id: 'applemusic',
      name: 'Apple Music',
      color: '#fa243c',
      icon: <path d="M15.064 5.068l-6.37 1.914c-1.072.322-1.806 1.359-1.806 2.55v4.56c-.562-.418-1.275-.689-2.05-.689-1.88 0-3.4 1.478-3.4 3.3 0 1.823 1.52 3.3 3.4 3.3 1.88 0 3.4-1.477 3.4-3.3V10.67l5.106-1.534v3.658c-.562-.418-1.275-.688-2.05-.688-1.88 0-3.4 1.478-3.4 3.3 0 1.823 1.52 3.3 3.4 3.3 1.88 0 3.4-1.477 3.4-3.3V6.427c0-.812.517-1.52 1.24-1.705.118-.03.24-.045.362-.045.6 0 1.15.322 1.43.84.156.288.238.608.238.951z"/>
    }
  ];

  return (
    <div className="min-h-screen flex flex-col relative bg-background-dark">
      
       {/* IMMERSIVE BACKGROUND LAYER */}
       <div className="fixed inset-0 z-0 pointer-events-none select-none h-full w-full bg-[#102217]">
         {backgroundImg ? (
            <>
                <div 
                  className="w-full h-full transition-all duration-100 ease-out"
                  style={{ 
                    filter: `blur(${scrollProgress * 12}px)`,
                    opacity: 1 - (scrollProgress * 0.5) // Fade out slightly
                  }}
                >
                  <img 
                      src={backgroundImg} 
                      alt="Theme Background" 
                      className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Dynamic Dark Overlay: Fades IN as you scroll down to make text readable */}
                <div 
                  className="absolute inset-0 bg-[#102217] transition-opacity duration-100 ease-out"
                  style={{ opacity: Math.max(scrollProgress * 0.95, 0) }}
                ></div>

                {/* Gradient overlay: Seamless blend to black at bottom (Static) */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#102217]/40 to-[#102217]"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#102217] to-transparent"></div>
            </>
         ) : (
             <div className="w-full h-full bg-gradient-to-b from-gray-900 to-[#102217]"></div>
         )}
       </div>

      {/* Action Bar Floating Top Right */}
      <div className="absolute top-0 right-0 z-40 flex items-center gap-3 mt-6 mr-6">
         <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleBgUpload} 
            accept="image/*" 
            className="hidden" 
         />
         <button 
            onClick={triggerFileInput}
            className="px-4 py-2 rounded-full text-white hover:bg-white/10 transition-colors text-sm font-medium flex items-center gap-2 backdrop-blur-sm bg-black/20 border border-white/5"
            title="Đổi hình nền"
          >
            <span className="material-icons-sharp text-lg">image</span>
            <span className="hidden sm:inline">Đổi nền</span>
          </button>
         <button 
            onClick={onCancel}
            className="px-4 py-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium backdrop-blur-sm bg-black/20 border border-white/5"
          >
            Hủy
          </button>
          <button className="px-6 py-2 rounded-full bg-primary text-background-dark font-bold hover:scale-105 hover:shadow-[0_0_20px_rgba(19,236,106,0.4)] transition-all text-sm flex items-center gap-2 shadow-lg">
            Đăng bài
            <span className="material-icons-sharp text-base">arrow_forward</span>
          </button>
      </div>

      {/* Scrollable Content Area */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col animate-fade-in">
        
        {/* SPACER to push text to bottom-left of screen/hero area */}
        <div className="h-[55vh] w-full"></div>

        {/* HERO TEXT SECTION */}
        <div className="flex flex-col items-start gap-6 mb-12">
            
            {/* Top row: Album Art Input + Title */}
            <div className="flex flex-col md:flex-row items-end gap-8 w-full">
                {/* Optional Cover Art Input (Square) */}
                <div className="relative flex-shrink-0 w-40 h-40 rounded-xl overflow-hidden bg-white/[0.05] border border-white/10 hover:border-primary/50 transition-all group backdrop-blur-md shadow-2xl">
                    {coverUrl ? (
                        <>
                            <img src={coverUrl} alt="Cover" className="w-full h-full object-cover" />
                            <button 
                                onClick={() => setCoverUrl('')}
                                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-medium"
                            >
                                Xóa
                            </button>
                        </>
                    ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/30 group-hover:text-white/60 transition-colors p-4 text-center">
                            <span className="material-icons-sharp text-3xl mb-1">add_photo_alternate</span>
                            <span className="text-[10px] uppercase tracking-wider">Ảnh bìa</span>
                            <input 
                                type="text" 
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={(e) => setCoverUrl(e.target.value)}
                            />
                        </div>
                    )}
                </div>

                <div className="flex-grow w-full flex flex-col gap-2">
                     {/* Huge Title Input */}
                    <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-transparent border-none p-0 text-5xl md:text-7xl lg:text-8xl font-black text-white placeholder-white/20 focus:ring-0 focus:placeholder-white/10 tracking-tighter leading-none drop-shadow-xl"
                        placeholder="Tên bài hát"
                        autoFocus
                        style={{ textShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
                    />
                     {/* Artist & Meta Line */}
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                        {/* Artist Chips */}
                         <div className="flex flex-wrap items-center gap-2">
                            {selectedArtists.length === 0 && <span className="text-white/50 text-xl select-none font-medium drop-shadow-md mr-2">Nghệ sĩ?</span>}
                            {selectedArtists.map((artist) => (
                                <button 
                                    key={artist.name}
                                    onClick={(e) => removeArtist(e, artist.name)}
                                    className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md hover:bg-red-500/20 hover:text-red-400 transition-all border border-white/10 group text-white text-lg font-semibold shadow-lg"
                                >
                                    {artist.avatarUrl && <img src={artist.avatarUrl} className="w-6 h-6 rounded-full" />}
                                    <span>{artist.name}</span>
                                </button>
                            ))}
                            <button 
                                onClick={() => setShowArtistModal(true)}
                                className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-primary hover:text-background-dark flex items-center justify-center transition-all backdrop-blur-sm shadow-md border border-white/5"
                            >
                                <span className="material-icons-sharp text-lg">add</span>
                            </button>
                        </div>

                        <div className="w-px h-6 bg-white/30 hidden sm:block mx-2"></div>

                        {/* Info Chips */}
                        <div className="flex items-center gap-3 text-white/80 font-medium">
                             <div className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-md border border-white/5 hover:bg-white/10 transition-colors">
                                <span className="text-white/50 text-sm">Tone</span>
                                <select 
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="bg-transparent border-none p-0 text-base font-bold text-primary focus:ring-0 cursor-pointer w-10"
                                >
                                    {['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'].map(t => (
                                        <option key={t} value={t} className="bg-background-dark text-white">{t}</option>
                                    ))}
                                </select>
                             </div>

                             <div className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-md border border-white/5 hover:bg-white/10 transition-colors">
                                <span className="text-white/50 text-sm">Năm</span>
                                <input 
                                    type="text"
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    placeholder="2024"
                                    className="bg-transparent border-none p-0 w-12 text-base font-bold text-white placeholder-white/30 focus:ring-0"
                                />
                             </div>
                             
                             <button 
                                className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-md border border-white/5 hover:bg-white/10 hover:text-primary transition-colors"
                                onClick={() => setShowLinkModal(true)}
                             >
                                <span className="material-icons-sharp text-lg">link</span>
                                <span>Liên kết ({activePlatforms.size})</span>
                             </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Description Input */}
            <div className="w-full max-w-3xl mt-4">
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Giới thiệu đôi nét về bài hát này..."
                    className="w-full bg-transparent border-none p-0 text-white/80 placeholder-white/40 focus:ring-0 text-base resize-none focus:text-white transition-colors h-auto min-h-[60px] drop-shadow-md leading-relaxed"
                    rows={2}
                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
                />
            </div>
        </div>

        {/* CONTENT EDITOR - Starts below the Hero Text */}
        <div className="flex-grow flex flex-col border-t border-white/10 pt-10 pb-32">
             <div className="flex items-center gap-4 mb-6 opacity-70 hover:opacity-100 transition-opacity">
                <button className="text-xs font-bold text-white hover:text-primary bg-white/5 px-3 py-1.5 rounded border border-white/10 backdrop-blur-md shadow-sm">[Am] Chèn nhanh</button>
                <div className="h-4 w-px bg-white/20"></div>
                <span className="text-xs text-white/50 italic">Mẹo: Đặt hợp âm trong ngoặc vuông [C] vào trước từ cần hát.</span>
             </div>
             
             <textarea 
                className="w-full flex-grow bg-transparent border-none p-0 text-white/90 font-mono text-lg leading-loose focus:ring-0 placeholder-white/20 resize-none"
                placeholder="Bắt đầu viết lời bài hát và hợp âm ở đây...
[C] Nắng nhẹ nhàng vương trên tóc em..."
                spellCheck={false}
                style={{ minHeight: '50vh' }}
             ></textarea>
        </div>

      </div>


      {/* Artist Selection Modal */}
      {showArtistModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={() => setShowArtistModal(false)}
          ></div>
          
          <div className="relative bg-[#102217] border border-white/10 rounded-2xl w-full max-w-lg flex flex-col max-h-[80vh] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="p-6 border-b border-white/5">
               <input 
                type="text"
                autoFocus
                value={artistSearchQuery}
                onChange={(e) => setArtistSearchQuery(e.target.value)}
                placeholder="Tìm nhạc sĩ..."
                className="w-full bg-transparent border-none text-white focus:ring-0 p-0 text-2xl font-bold placeholder-white/20"
              />
            </div>
            
            <div className="overflow-y-auto p-2 flex-grow custom-scrollbar">
              <div className="space-y-1">
                {filteredArtists.map((artist) => {
                  const isSelected = selectedArtists.some(a => a.name === artist.name);
                  return (
                    <div 
                      key={artist.name}
                      onClick={() => toggleArtist(artist)}
                      className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${
                        isSelected ? 'bg-primary/10 translate-x-2' : 'hover:bg-white/5 hover:pl-4'
                      }`}
                    >
                      <img src={artist.avatarUrl} alt={artist.name} className="w-12 h-12 rounded-full object-cover bg-white/10" />
                      <div className="flex-grow">
                        <p className={`font-bold text-lg ${isSelected ? 'text-primary' : 'text-white'}`}>{artist.name}</p>
                        <p className="text-sm text-white/40">{artist.role}</p>
                      </div>
                      {isSelected && (
                        <span className="material-icons-sharp text-primary text-xl">check</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="p-4 flex justify-end">
              <button 
                onClick={() => setShowArtistModal(false)}
                className="bg-white/10 text-white hover:bg-white/20 font-bold py-2 px-6 rounded-full text-sm transition-all"
              >
                Xong
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Selection Modal */}
      {showLinkModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                onClick={() => setShowLinkModal(false)}
            ></div>
            
            <div className="relative bg-[#1a2e22] border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl transform transition-all scale-100 flex flex-col max-h-[90vh]">
                <div className="p-6 text-center border-b border-white/5 flex-shrink-0">
                    <h3 className="text-xl font-bold text-white">Liên kết nhạc</h3>
                    <p className="text-sm text-white/40 mt-1">Chọn các nền tảng và dán link bài hát gốc</p>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar">
                    {/* Logo Grid */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-8">
                        {platforms.map((p) => {
                            const isActive = activePlatforms.has(p.id);
                            return (
                                <button
                                    key={p.id}
                                    onClick={() => togglePlatform(p.id)}
                                    className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 border ${
                                        isActive 
                                        ? 'bg-white/10 scale-105' 
                                        : 'bg-white/5 border-transparent opacity-50 hover:opacity-100 hover:bg-white/10'
                                    }`}
                                    style={{ borderColor: isActive ? p.color : 'transparent' }}
                                >
                                    <div 
                                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all"
                                        style={{ 
                                            backgroundColor: isActive ? p.color : '#333',
                                            filter: isActive ? 'none' : 'grayscale(100%)' 
                                        }}
                                    >
                                        <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                                            {p.icon}
                                        </svg>
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-wide ${isActive ? 'text-white' : 'text-white/40'}`}>
                                        {p.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Dynamic Inputs List */}
                    <div className="space-y-4">
                        {platforms.filter(p => activePlatforms.has(p.id)).map((p) => (
                            <div key={p.id} className="animate-fade-in flex items-center gap-4 bg-black/20 p-2 rounded-xl border border-white/5">
                                <div 
                                    className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                                    style={{ backgroundColor: p.color }}
                                >
                                     <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
                                        {p.icon}
                                    </svg>
                                </div>
                                <div className="flex-grow">
                                    <input 
                                        type="text"
                                        autoFocus
                                        value={links[p.id as keyof LinkState] || ''}
                                        onChange={(e) => handleLinkChange(p.id as keyof LinkState, e.target.value)}
                                        placeholder={`Dán link ${p.name}...`}
                                        className="w-full bg-transparent border-none p-0 text-sm text-white placeholder-white/30 focus:ring-0"
                                    />
                                </div>
                                <button 
                                    onClick={() => togglePlatform(p.id)}
                                    className="w-8 h-8 flex items-center justify-center text-white/20 hover:text-white transition-colors"
                                >
                                    <span className="material-icons-sharp text-lg">close</span>
                                </button>
                            </div>
                        ))}
                        
                        {activePlatforms.size === 0 && (
                            <div className="text-center py-8 text-white/20 border-2 border-dashed border-white/5 rounded-xl">
                                <span className="material-icons-sharp text-3xl mb-2 block">link_off</span>
                                Chưa chọn nền tảng nào
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="p-4 border-t border-white/5 flex justify-end bg-black/20 flex-shrink-0 rounded-b-3xl">
                    <button 
                        onClick={() => setShowLinkModal(false)}
                        className="bg-primary text-background-dark font-bold py-2.5 px-8 rounded-xl text-sm hover:brightness-110 shadow-lg shadow-primary/20 transition-all"
                    >
                        Lưu liên kết
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
