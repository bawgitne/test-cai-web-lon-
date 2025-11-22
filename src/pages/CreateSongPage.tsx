
import React, { useState, useRef } from 'react';
import { FaYoutube, FaSpotify, FaSoundcloud, FaApple, FaMusic, FaHeadphones } from "react-icons/fa6";
// Removed unused import
// Actually, to be safe and avoid build errors if SiZing doesn't exist in the installed version, I will use standard Fa icons for local platforms for now or keep SVGs?
// The user wants react-icons. I'll use FaMusic/FaHeadphones for local ones to be safe.

import { MOCK_ARTISTS } from '../constants/constants';
import { Artist } from '../types/types';
import { useScrollProgress } from '../hooks/useScrollProgress';

const DEMO_IMG = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&h=800&fit=crop';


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

  // Scroll Animation with custom hook
  const scrollProgress = useScrollProgress(500);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Artist selection state
  const [selectedArtists, setSelectedArtists] = useState<Artist[]>([]);
  const [showArtistModal, setShowArtistModal] = useState(false);
  const [artistSearchQuery, setArtistSearchQuery] = useState('');

  // Album selection state
  const [selectedAlbum, setSelectedAlbum] = useState<{ id: string; name: string; year: string; coverUrl?: string } | null>(null);
  const [showAlbumModal, setShowAlbumModal] = useState(false);
  const [albumSearchQuery, setAlbumSearchQuery] = useState('');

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

  // Mock albums data
  const MOCK_ALBUMS = [
    { id: '1', name: 'Greatest Hits 2024', year: '2024', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
    { id: '2', name: 'Acoustic Sessions', year: '2023', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { id: '3', name: 'Live Collection', year: '2024', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { id: '4', name: 'Summer Vibes', year: '2024', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop' },
    { id: '5', name: 'Unplugged', year: '2023', coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop' },
  ];

  const filteredAlbums = MOCK_ALBUMS.filter(album =>
    album.name.toLowerCase().includes(albumSearchQuery.toLowerCase())
  );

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
      color: 'var(--color-social-youtube)',
      icon: <FaYoutube />
    },
    {
      id: 'spotify',
      name: 'Spotify',
      color: 'var(--color-social-spotify)',
      icon: <FaSpotify />
    },
    {
      id: 'soundcloud',
      name: 'SoundCloud',
      color: 'var(--color-social-soundcloud)',
      icon: <FaSoundcloud />
    },
    {
      id: 'zingmp3',
      name: 'Zing MP3',
      color: 'var(--color-accent-purple)',
      icon: <FaMusic />
    },
    {
      id: 'nct',
      name: 'NhacCuaTui',
      color: 'var(--color-accent-blue)',
      icon: <FaHeadphones />
    },
    {
      id: 'applemusic',
      name: 'Apple Music',
      color: 'var(--color-accent-red)',
      icon: <FaApple />
    }
  ];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">

      {/* IMMERSIVE BACKGROUND LAYER - Local Implementation for stability */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none h-full w-full bg-background-dark">
        {/* Image Layer with Scroll Blur & Fade Out */}
        <div
          className="w-full h-full transition-all duration-100 ease-out"
          style={{
            filter: `blur(${scrollProgress * 12}px)`,
            opacity: 1 - (scrollProgress * 0.6)
          }}
        >
          <img
            src={backgroundImg || DEMO_IMG}
            alt="Background"
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Dynamic Dark Overlay: Fades IN as you scroll down */}
        <div
          className="absolute inset-0 bg-background-dark transition-opacity duration-100 ease-out"
          style={{ opacity: Math.max(scrollProgress * 0.98, 0) }}
        />

        {/* Static Gradients for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/20 to-background-dark" />
        <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent" />
      </div>


      {/* Action Bar Floating Top Right */}
      <div className={`fixed right-6 z-40 flex items-center gap-3 transition-all duration-300 ${isScrolled ? 'top-6 scale-90 origin-top-right' : 'top-24'}`}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleBgUpload}
          accept="image/*"
          className="hidden"
        />
        <button
          onClick={triggerFileInput}
          className={`px-4 py-2 rounded-full text-white hover:bg-white/20 transition-colors text-sm font-medium flex items-center gap-2 backdrop-blur-sm border ${isScrolled ? 'bg-background-dark/50 border-white/10 shadow-lg' : 'bg-white/10 border-white/10'}`}
          title="Đổi hình nền"
        >
          <span className="material-icons-sharp text-lg">image</span>
          <span className="hidden sm:inline">Đổi nền</span>
        </button>
        <button
          onClick={onCancel}
          className={`px-4 py-2 rounded-full text-white/60 hover:text-white hover:bg-white/20 transition-colors text-sm font-medium backdrop-blur-sm border ${isScrolled ? 'bg-background-dark/50 border-white/10 shadow-lg' : 'bg-white/10 border-white/10'}`}
        >
          Hủy
        </button>
        <button className={`px-6 py-2 rounded-full bg-primary text-background-dark font-bold hover:scale-105 hover:shadow-[0_0_20px_var(--color-primary)] transition-all text-sm flex items-center gap-2 shadow-lg ${isScrolled ? 'shadow-black/50' : ''}`}>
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
                      {['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].map(t => (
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

                  {/* Album Button */}
                  <button
                    onClick={() => setShowAlbumModal(true)}
                    className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-md border border-white/5 hover:bg-white/10 hover:text-primary transition-colors"
                    title="Thêm vào album"
                  >
                    <span className="material-icons-sharp text-lg">album</span>
                    <span className="text-sm">Album</span>
                  </button>

                  {/* Added Platform Icons */}
                  {platforms.map(p => links[p.id as keyof LinkState] && (
                    <div
                      key={p.id}
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 border border-white/5 text-white shadow-sm"
                      style={{ color: p.color }}
                      title={`Đã thêm link ${p.name}`}
                    >
                      <span className="text-lg">{p.icon}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Album Display - Right Side */}
            {selectedAlbum && (
              <div className="mt-4 flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm hover:bg-white/[0.07] transition-all">
                {selectedAlbum.coverUrl && (
                  <img
                    src={selectedAlbum.coverUrl}
                    alt={selectedAlbum.name}
                    className="w-12 h-12 rounded-lg object-cover bg-white/10"
                  />
                )}
                <div className="flex-grow">
                  <p className="text-white font-semibold text-sm">{selectedAlbum.name}</p>
                  <p className="text-white/40 text-xs">Album • {selectedAlbum.year}</p>
                </div>
                <button
                  onClick={() => setSelectedAlbum(null)}
                  className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                  title="Xóa album"
                >
                  <span className="material-icons-sharp text-lg">close</span>
                </button>
              </div>
            )}
          </div>

          {/* Description Input */}
          <div className="w-full max-w-3xl mt-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Giới thiệu đôi nét về bài hát này..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white/80 placeholder-white/40 focus:ring-1 focus:ring-primary/50 text-base resize-none focus:text-white transition-colors h-auto min-h-[80px] drop-shadow-md leading-relaxed"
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
            className="w-full flex-grow bg-white/5 border border-white/10 rounded-xl p-6 text-white/90 font-mono text-lg leading-loose focus:ring-1 focus:ring-primary/50 placeholder-white/20 resize-none"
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

          <div className="relative bg-background-dark border border-white/10 rounded-2xl w-full max-w-lg flex flex-col max-h-[80vh] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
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
                      className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${isSelected ? 'bg-primary/10 translate-x-2' : 'hover:bg-white/5 hover:pl-4'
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

          <div className="relative bg-card-dark border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl transform transition-all scale-100 flex flex-col h-[600px]">
            <div className="p-6 text-center border-b border-white/5 flex-shrink-0">
              <h3 className="text-xl font-bold text-white">Liên kết nhạc</h3>
              <p className="text-sm text-white/40 mt-1">Chọn các nền tảng và dán link bài hát gốc</p>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-grow">
              {/* Logo Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {platforms.map((p) => {
                  const isActive = activePlatforms.has(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      className={`flex flex-row items-center gap-3 p-3 rounded-md transition-all duration-300 border text-left ${isActive
                        ? 'bg-white/10 scale-105 border-white/10'
                        : 'bg-white/5 border-transparent opacity-60 hover:opacity-100 hover:bg-white/10'
                        }`}
                      style={{ borderColor: isActive ? p.color : 'transparent' }}
                    >
                      <div
                        className="w-10 h-10 rounded-md flex items-center justify-center shadow-lg transition-all flex-shrink-0"
                        style={{
                          backgroundColor: isActive ? p.color : '#333',
                          filter: isActive ? 'none' : 'grayscale(100%)'
                        }}
                      >
                        <span className="text-xl">{p.icon}</span>
                      </div>
                      <span className={`text-sm font-bold uppercase tracking-wide ${isActive ? 'text-white' : 'text-white/40'}`}>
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
                      <span className="text-xl">{p.icon}</span>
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

      {/* Album Selection Modal */}
      {showAlbumModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={() => setShowAlbumModal(false)}
          ></div>

          <div className="relative bg-background-dark border border-white/10 rounded-2xl w-full max-w-lg flex flex-col max-h-[80vh] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="p-6 border-b border-white/5">
              <input
                type="text"
                autoFocus
                value={albumSearchQuery}
                onChange={(e) => setAlbumSearchQuery(e.target.value)}
                placeholder="Tìm album..."
                className="w-full bg-transparent border-none text-white focus:ring-0 p-0 text-2xl font-bold placeholder-white/20"
              />
            </div>

            <div className="overflow-y-auto p-2 flex-grow custom-scrollbar">
              <div className="space-y-1">
                {filteredAlbums.map((album) => {
                  const isSelected = selectedAlbum?.id === album.id;
                  return (
                    <div
                      key={album.id}
                      onClick={() => {
                        setSelectedAlbum(album);
                        setShowAlbumModal(false);
                        setAlbumSearchQuery('');
                      }}
                      className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${isSelected ? 'bg-primary/10 translate-x-2' : 'hover:bg-white/5 hover:pl-4'
                        }`}
                    >
                      {album.coverUrl && (
                        <img
                          src={album.coverUrl}
                          alt={album.name}
                          className="w-12 h-12 rounded-lg object-cover bg-white/10"
                        />
                      )}
                      <div className="flex-grow">
                        <p className={`font-bold text-lg ${isSelected ? 'text-primary' : 'text-white'}`}>
                          {album.name}
                        </p>
                        <p className="text-sm text-white/40">{album.year}</p>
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
                onClick={() => {
                  setShowAlbumModal(false);
                  setAlbumSearchQuery('');
                }}
                className="bg-white/10 text-white hover:bg-white/20 font-bold py-2 px-6 rounded-full text-sm transition-all"
              >
                Xong
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
