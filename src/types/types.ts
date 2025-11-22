export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: number;
  duration: string;
  description: string;
  coverUrl: string;
  color?: string;
}

export interface Tab {
  id: string;
  title: string;
  author: string;
  tone: string;
  rating: number;
  ratingCount: number;
  timeAgo: string;
  type: 'chord' | 'tab' | 'ukulele';
}

export interface Artist {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface RelatedSong {
  id: string;
  title: string;
  artist: string;
  duration?: string; // Optional for recommended songs
  album?: string;
  coverUrl?: string;
  isActive?: boolean;
}

export interface ChordDefinition {
  name: string;
  imageUrl: string; // URL to chord diagram
}

export interface Comment {
  id: string;
  user: string;
  avatarUrl: string;
  content: string;
  timeAgo: string;
  likes: number;
}

export interface LyricLine {
  words: {
    text: string;
    chord?: string;
  }[];
}