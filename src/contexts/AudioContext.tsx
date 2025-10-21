"use client";

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import * as Tone from 'tone';
import type { Track } from '@/lib/tracks';

export type RepeatMode = 'none' | 'one' | 'all';

interface AudioContextType {
  track: Track | null;
  playlist: Track[];
  isPlaying: boolean;
  isShuffling: boolean;
  repeatMode: RepeatMode;
  progress: number;
  duration: number;
  volume: number;
  analyser: Tone.Analyser | null;
  loadTrack: (track: Track, playlist?: Track[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const [track, setTrack] = useState<Track | null>(null);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('none');
  const [volume, setVolumeState] = useState(1);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const player = useRef<Tone.Player | null>(null);
  const analyser = useRef<Tone.Analyser | null>(null);
  const progressInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!analyser.current) {
        analyser.current = new Tone.Analyser('fft', 256);
    }
    
    // Only access localStorage on the client side after mount
    try {
        const savedVolume = localStorage.getItem('nextbeat-volume');
        if (savedVolume !== null) {
            const parsedVolume = parseFloat(savedVolume);
            if (!isNaN(parsedVolume)) {
                setVolumeState(parsedVolume);
            }
        }
    } catch (error) {
        console.error('Could not get volume from local storage', error);
    }
    setIsInitialized(true);

    return () => {
      player.current?.dispose();
      analyser.current?.dispose();
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, []);

  const handleSetVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    if (player.current) {
      player.current.volume.value = Tone.gainToDb(vol);
    }
    try {
        localStorage.setItem('nextbeat-volume', vol.toString());
    } catch (error) {
        console.error('Could not set volume in local storage', error);
    }
  }, []);

  useEffect(() => {
    if (player.current && isInitialized) {
        player.current.volume.value = Tone.gainToDb(volume);
    }
  }, [volume, isInitialized]);

  const playNext = useCallback(() => {
    if (!track) return;
  
    const currentIndex = playlist.findIndex(t => t.id === track.id);
  
    if (repeatMode === 'one') {
      loadTrack(track, playlist);
      return;
    }
  
    if (isShuffling) {
      const nextIndex = Math.floor(Math.random() * playlist.length);
      loadTrack(playlist[nextIndex], playlist);
      return;
    }
  
    const nextIndex = currentIndex + 1;
    if (nextIndex < playlist.length) {
      loadTrack(playlist[nextIndex], playlist);
    } else {
      if (repeatMode === 'all') {
        loadTrack(playlist[0], playlist);
      } else {
        setIsPlaying(false);
        player.current?.stop();
        if (progressInterval.current) clearInterval(progressInterval.current);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, playlist, isShuffling, repeatMode]);

  const loadTrack = useCallback(async (newTrack: Track, newPlaylist?: Track[]) => {
    await Tone.start();
    
    if (player.current) {
      player.current.stop();
      player.current.dispose();
    }
    if (progressInterval.current) clearInterval(progressInterval.current);
    
    setTrack(newTrack);
    if(newPlaylist) {
        setPlaylist(newPlaylist);
    } else {
        setPlaylist([newTrack]);
    }

    try {
      player.current = new Tone.Player({
        url: newTrack.url,
        autostart: true,
        volume: Tone.gainToDb(volume),
        onstop: () => {
            if (player.current?.progress === 1) {
                playNext();
            }
        }
      }).toDestination();
      
      if(analyser.current) {
        player.current.connect(analyser.current);
      }

      await Tone.loaded();
      setIsPlaying(true);
      
      progressInterval.current = setInterval(() => {
        if (player.current?.state === 'started') {
          setProgress(player.current.progress);
        }
      }, 100);

    } catch (error) {
      console.error("Error loading track:", error);
      setIsPlaying(false);
    }
  }, [volume, playNext]);

  const togglePlay = () => {
    if (!player.current) return;
    if (isPlaying) {
      player.current.pause();
      setIsPlaying(false);
    } else {
      player.current.start();
      setIsPlaying(true);
    }
  };

  const seek = (time: number) => {
    if (player.current && track) {
      player.current.seek(time * track.duration);
      setProgress(time);
    }
  };

  const playPrev = useCallback(() => {
    if (!track || !player.current) return;
  
    if (Tone.now() - player.current.startTime > 3) {
      player.current.seek(0);
      return;
    }
  
    const currentIndex = playlist.findIndex(t => t.id === track.id);
    const prevIndex = currentIndex - 1;
  
    if (prevIndex >= 0) {
      loadTrack(playlist[prevIndex], playlist);
    }
  }, [track, playlist, loadTrack]);

  const toggleShuffle = () => setIsShuffling(prev => !prev);
  const toggleRepeat = () => setRepeatMode(prev => prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none');

  const duration = track?.duration ?? 0;

  return (
    <AudioContext.Provider value={{ track, playlist, isPlaying, progress, duration, loadTrack, togglePlay, playNext, playPrev, seek, volume, setVolume: handleSetVolume, isShuffling, toggleShuffle, repeatMode, toggleRepeat, analyser: analyser.current }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
