
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumId: string;
  genre: string;
  duration: number; // in seconds
  url: string;
  coverArt: string; // Corresponds to an ID in placeholder-images.json
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  genre: string;
  year: number;
  coverArt: string;
  tracks: Track[];
}

export interface Artist {
  name: string;
  albums: Album[];
}

const sampleAudioURL = 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3';

const allTracks: Track[] = [
  { id: 'track-1', title: 'Starlight Echo', artist: 'Cosmic Voyager', album: 'Galaxy Glider', albumId: 'album-1', genre: 'Electronic', duration: 210, url: sampleAudioURL, coverArt: 'album-cover-1' },
  { id: 'track-2', title: 'Nebula Drift', artist: 'Cosmic Voyager', album: 'Galaxy Glider', albumId: 'album-1', genre: 'Electronic', duration: 245, url: sampleAudioURL, coverArt: 'album-cover-1' },
  { id: 'track-3', title: 'Solar Winds', artist: 'Cosmic Voyager', album: 'Galaxy Glider', albumId: 'album-1', genre: 'Electronic', duration: 180, url: sampleAudioURL, coverArt: 'album-cover-1' },

  { id: 'track-4', title: 'Deep Blue', artist: 'Aqua Marine', album: 'Oceanic', albumId: 'album-2', genre: 'Ambient', duration: 320, url: sampleAudioURL, coverArt: 'album-cover-2' },
  { id: 'track-5', title: 'Coral Dreams', artist: 'Aqua Marine', album: 'Oceanic', albumId: 'album-2', genre: 'Ambient', duration: 280, url: sampleAudioURL, coverArt: 'album-cover-2' },

  { id: 'track-6', title: 'Metropolis Glow', artist: 'Urban Explorer', album: 'Nightfall Neon', albumId: 'album-3', genre: 'Synthwave', duration: 195, url: sampleAudioURL, coverArt: 'album-cover-3' },
  { id: 'track-7', title: 'Asphalt Pulse', artist: 'Urban Explorer', album: 'Nightfall Neon', albumId: 'album-3', genre: 'Synthwave', duration: 220, url: sampleAudioURL, coverArt: 'album-cover-3' },

  { id: 'track-8', title: 'Pastel Horizon', artist: 'Geometrica', album: 'Shape Scapes', albumId: 'album-4', genre: 'Lo-fi', duration: 150, url: sampleAudioURL, coverArt: 'album-cover-4' },
  { id: 'track-9', title: 'Vector Vibe', artist: 'Geometrica', album: 'Shape Scapes', albumId: 'album-4', genre: 'Lo-fi', duration: 175, url: sampleAudioURL, coverArt: 'album-cover-4' },

  { id: 'track-10', title: 'Bold Strokes', artist: 'Abstract Vision', album: 'Canvas & Sound', albumId: 'album-5', genre: 'Experimental', duration: 290, url: sampleAudioURL, coverArt: 'album-cover-5' },

  { id: 'track-11', title: 'Sunset Serenade', artist: 'The Wanderers', album: 'Golden Hour', albumId: 'album-6', genre: 'Indie Folk', duration: 235, url: sampleAudioURL, coverArt: 'album-cover-6' },
  { id: 'track-12', title: 'Twilight Trail', artist: 'The Wanderers', album: 'Golden Hour', albumId: 'album-6', genre: 'Indie Folk', duration: 205, url: sampleAudioURL, coverArt: 'album-cover-6' },
];

const allAlbums: Album[] = [
  { id: 'album-1', title: 'Galaxy Glider', artist: 'Cosmic Voyager', genre: 'Electronic', year: 2023, coverArt: 'album-cover-1', tracks: allTracks.filter(t => t.albumId === 'album-1') },
  { id: 'album-2', title: 'Oceanic', artist: 'Aqua Marine', genre: 'Ambient', year: 2022, coverArt: 'album-cover-2', tracks: allTracks.filter(t => t.albumId === 'album-2') },
  { id: 'album-3', title: 'Nightfall Neon', artist: 'Urban Explorer', genre: 'Synthwave', year: 2024, coverArt: 'album-cover-3', tracks: allTracks.filter(t => t.albumId === 'album-3') },
  { id: 'album-4', title: 'Shape Scapes', artist: 'Geometrica', genre: 'Lo-fi', year: 2023, coverArt: 'album-cover-4', tracks: allTracks.filter(t => t.albumId === 'album-4') },
  { id: 'album-5', title: 'Canvas & Sound', artist: 'Abstract Vision', genre: 'Experimental', year: 2021, coverArt: 'album-cover-5', tracks: allTracks.filter(t => t.albumId === 'album-5') },
  { id: 'album-6', title: 'Golden Hour', artist: 'The Wanderers', genre: 'Indie Folk', year: 2022, coverArt: 'album-cover-6', tracks: allTracks.filter(t => t.albumId === 'album-6') },
];

const allArtists: Artist[] = Array.from(new Set(allAlbums.map(a => a.artist))).map(artistName => ({
  name: artistName,
  albums: allAlbums.filter(a => a.artist === artistName),
}));

export const getTracks = () => allTracks;
export const getAlbums = () => allAlbums;
export const getArtists = () => allArtists;

export const getTrackById = (id: string) => allTracks.find(track => track.id === id);
export const getAlbumById = (id: string) => allAlbums.find(album => album.id === id);
export const getArtistByName = (name: string) => allArtists.find(artist => artist.name === name);

export function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}
