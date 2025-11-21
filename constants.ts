import { Artist, RelatedSong, Song, Tab, ChordDefinition, Comment, LyricLine } from "./types";

export const CURRENT_SONG: Song = {
  id: "1",
  title: "Vệt Nắng Cuối Trời",
  artist: "Hoàng Dũng",
  album: "Yên",
  year: 2023,
  duration: "4:12",
  description: `"Vệt Nắng Cuối Trời" là một bản ballad nhẹ nhàng, sâu lắng, nói về những khoảnh khắc cuối cùng của một tình yêu đẹp. Giai điệu du dương kết hợp với ca từ đầy chất thơ đã chạm đến trái tim của hàng triệu người nghe.`,
  coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJBHh7MZVSJoXtfNiUJaaT6oUFIVpsafj5fVAjOqoNeUfh-htYx_z1VK_j-Znw2zzSrBpIc7lb2WeUzdYz8VtNh_9-RL9JRc3aqEy81mRLbpAIlHS1cEsXYWseznC2gAc-D9rXE2ZlmTo5mq_H9dsy68VIKm1Mlx6jr2FtAJv3nnXJpj6FO5DkB1rus1EkrayIwew_kgf5wgvGLfHeCGDuhk2pFa1yca0gqTIWeo8nZk2WGfp2Wh_kiODNu8GHGtBjmle1fKZ5Z2Q"
};

export const TABS: Tab[] = [
  {
    id: "t1",
    title: "Vệt Nắng Cuối Trời - Hợp âm guitar (bản chuẩn)",
    author: "anhtuan95",
    tone: "C",
    rating: 4.8,
    ratingCount: 125,
    timeAgo: "2 ngày trước",
    type: "chord"
  },
  {
    id: "t2",
    title: "Vệt Nắng Cuối Trời - Tab solo guitar",
    author: "guitarpro",
    tone: "C#",
    rating: 4.5,
    ratingCount: 88,
    timeAgo: "1 tuần trước",
    type: "tab"
  },
  {
    id: "t3",
    title: "Bản hợp âm Ukulele",
    author: "uke_lover",
    tone: "G",
    rating: 4.9,
    ratingCount: 201,
    timeAgo: "3 tuần trước",
    type: "ukulele"
  }
];

export const ARTIST: Artist = {
  name: "Hoàng Dũng",
  role: "Ca sĩ, Nhạc sĩ",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfS_saHTTD5GHIlJYt10P2pSnpEkxT-F9a0I4kW3oO3GkHFd_q_PX08DAnkGSc4HkiTH1S5a9SFXO-4OtmBGFupPGjga22ZGQCIuKlCKVDOo-KTGqh23yC1RGxh_cErCeNeWej6Ev6Azreu8aoypCA7AkhU2wIHJCJMaOgpufcGhsRww6_qsWZjqrFi3H3DifLWejAKmC4E1qzpmNHnzCFHkKkH2znYr1eLMtqM04924KFpA8-mQn2yZA0IV9tbbCYhYRKnaarG9A"
};

export const MOCK_ARTISTS: Artist[] = [
  { name: "Hoàng Dũng", role: "Ca sĩ, Nhạc sĩ", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfS_saHTTD5GHIlJYt10P2pSnpEkxT-F9a0I4kW3oO3GkHFd_q_PX08DAnkGSc4HkiTH1S5a9SFXO-4OtmBGFupPGjga22ZGQCIuKlCKVDOo-KTGqh23yC1RGxh_cErCeNeWej6Ev6Azreu8aoypCA7AkhU2wIHJCJMaOgpufcGhsRww6_qsWZjqrFi3H3DifLWejAKmC4E1qzpmNHnzCFHkKkH2znYr1eLMtqM04924KFpA8-mQn2yZA0IV9tbbCYhYRKnaarG9A" },
  { name: "Sơn Tùng M-TP", role: "Ca sĩ", avatarUrl: "https://i.scdn.co/image/ab6761610000e5ebc57e09f1318dfc10286c7639" },
  { name: "Đen Vâu", role: "Rapper", avatarUrl: "https://i.scdn.co/image/ab6761610000e5ebc521034406c9d5b8a0364254" },
  { name: "Vũ.", role: "Ca sĩ, Nhạc sĩ", avatarUrl: "https://i.scdn.co/image/ab6761610000e5eb932c89a6e009f6cb50846ba2" },
  { name: "Hà Anh Tuấn", role: "Ca sĩ", avatarUrl: "https://i.scdn.co/image/ab6761610000e5eb5277979d56311623340bf25a" },
  { name: "Mỹ Tâm", role: "Ca sĩ", avatarUrl: "https://i.scdn.co/image/ab6761610000e5eba6f64947052c834289a4987b" },
  { name: "Chilles", role: "Ban nhạc", avatarUrl: "https://i.scdn.co/image/ab6761610000e5eb1b9617334190076b6c948694" },
  { name: "Da LAB", role: "Nhóm nhạc", avatarUrl: "https://i.scdn.co/image/ab6761610000e5eb65a132f1c4c13636ce90820f" },
];

export const ALBUM_TRACKS: RelatedSong[] = [
  { id: "s1", title: "Đoạn Kết Mới", artist: "Hoàng Dũng", duration: "3:55" },
  { id: "s2", title: "Vệt Nắng Cuối Trời", artist: "Hoàng Dũng", duration: "4:12", isActive: true },
  { id: "s3", title: "Yên", artist: "Hoàng Dũng", duration: "5:02" }
];

export const RECOMMENDATIONS: RelatedSong[] = [
  { 
    id: "r1", 
    title: "Chuyện Đôi Ta", 
    artist: "Emcee L (Da LAB)", 
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXuLTUMIyEX6dDD4Cr9PPV7xwIK4iN-0u9sstIa9y3Pfl7s_bc1C8LLeF8S5cTxiqXY3qZzfpmg8wwInjym71FN1fm0d5Unrmqh927E6gRzbelT3YQCC6dkVAG6RESC3oeJdAtxGE6odYgtUepmhHpy_F0iDppPzQX5taZxXeIIrWZHkJX8oDshiBdUPi9sDCrb5EbbfxKF0UfQxk4GAPvwwslRVel_BnovhsbrNmKhsrpdpNm769evDBSev-8qv3Bi1AlBDptAs4"
  },
  { 
    id: "r2", 
    title: "See Tình", 
    artist: "Hoàng Thuỳ Linh",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0LddcGGP3XbSrpxSR4Z14vdGoY2GXbwFHsCYsNpgVz3KPCKOgWEbbKr9budaeko_i21aCZTwGkeJEtXjoPgDilJsLgek8GnfqGIV6Dl7ZovjO0qnLEOVi6R3aK_mAGJ9yARX0KTfO87guRDIyoDYBsrGChUw24KxA3uHWyLDk1YsTdRURhHIhgp11tdJ4T6AXHsKdk1TzlwR2GmgKfG_SU4lu_xzzqKPOTDB1cEYU2KgmZqfuzbWhOK04PM8T6F-N2d_x9DsGSzo"
  },
  { 
    id: "r3", 
    title: "Ngày Đầu Tiên", 
    artist: "Đức Phúc",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjEbwza6KmGHir_ybmo_xOUBufN5809sa3juvilhDbVLpKIvheGIdq5Y-I92P4O8o9MmvsIaJdy93Ewpn3jmIrKkZMyFI14cWlcT92HxySbq4iKj8y24XFdGw38M2-NAljWs4tK-oRdxPsZl0zQlxkb-PpHetuPqZi6CfgsCeJMedTjyKMCn0we4vkLDZVzouEClz4dcRzM3OPK2pQUKQtICLgThYRjfUNA42eCmxA3HZlLQ5WDXuyHZlpdjd6CAsIyQbB27T3nXM"
  }
];

export const SONG_CHORDS: ChordDefinition[] = [
  { name: "C", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=C" },
  { name: "G", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=G" },
  { name: "Am", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=Am" },
  { name: "F", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=F" },
  { name: "Em", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=Em" },
  { name: "Dm", imageUrl: "https://placehold.co/100x120/1a2e22/13ec6a?text=Dm" },
];

export const LYRIC_DATA: LyricLine[] = [
  { words: [{ text: "Nắng", chord: "C" }, { text: " nhẹ nhàng vương trên" }, { text: " tóc em", chord: "G" }] },
  { words: [{ text: "Gió", chord: "Am" }, { text: " thì thầm nói yêu" }, { text: " em", chord: "Em" }] },
  { words: [{ text: "Và mây", chord: "F" }, { text: " bay đi tìm" }, { text: " về nơi cuối trời", chord: "C" }] },
  { words: [{ text: "Để", chord: "Dm" }, { text: " thấy" }, { text: " nụ cười em", chord: "G" }] },
  { words: [{ text: "" }] }, // Empty line
  { words: [{ text: "[Chorus]", chord: "" }] },
  { words: [{ text: "Và anh", chord: "C" }, { text: " muốn nói yêu em" }, { text: " mãi thôi", chord: "G" }] },
  { words: [{ text: "Dù", chord: "Am" }, { text: " ngày mai bão giông" }, { text: " tơi bời", chord: "Em" }] },
  { words: [{ text: "Vẫn", chord: "F" }, { text: " yêu em, vẫn" }, { text: " thương em", chord: "C" }] },
  { words: [{ text: "Trọn", chord: "Dm" }, { text: " cả cuộc đời", chord: "G" }] },
  { words: [{ text: "" }] },
  { words: [{ text: "Vệt nắng", chord: "C" }, { text: " cuối trời" }, { text: " mang yêu thương", chord: "F" }] },
  { words: [{ text: "Gửi", chord: "Dm" }, { text: " trao về em", chord: "G" }, { text: " người ơi", chord: "C" }] },
];

export const COMMENTS: Comment[] = [
  {
    id: "c1",
    user: "Minh Tuấn",
    avatarUrl: "https://i.pravatar.cc/150?u=1",
    content: "Hợp âm chuẩn lắm ad ơi, đánh nghe rất phiêu!",
    timeAgo: "2 giờ trước",
    likes: 12
  },
  {
    id: "c2",
    user: "Lan Anh",
    avatarUrl: "https://i.pravatar.cc/150?u=2",
    content: "Đoạn điệp khúc đánh quạt chả điệu gì thì hợp nhỉ?",
    timeAgo: "1 ngày trước",
    likes: 5
  },
  {
    id: "c3",
    user: "Guitar Newbie",
    avatarUrl: "https://i.pravatar.cc/150?u=3",
    content: "Tone C hát hơi thấp so với mình, kẹp capo ngăn mấy thì vừa ạ?",
    timeAgo: "3 ngày trước",
    likes: 8
  }
];