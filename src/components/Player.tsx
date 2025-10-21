
"use client";

import { useAudio, RepeatMode } from "@/contexts/AudioContext";
import { AlbumArt } from "./AlbumArt";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";
import { Play, Pause, StepForward, StepBack, Shuffle, Repeat, Repeat1, Volume2, Volume1, VolumeX } from "lucide-react";
import { formatDuration } from "@/lib/tracks";
import { AudioVisualizer } from "./AudioVisualizer";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Player() {
  const { track, isPlaying, progress, duration, togglePlay, playNext, playPrev, seek, volume, setVolume, isShuffling, toggleShuffle, repeatMode, toggleRepeat } = useAudio();
  const [isClient, setIsClient] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentVolume, setCurrentVolume] = useState(volume);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    setCurrentVolume(volume);
  }, [volume]);
  
  useEffect(() => {
    if (isPlaying) {
      setCurrentProgress(progress);
    }
  }, [progress, isPlaying])

  const handleProgressChange = (value: number[]) => {
    setCurrentProgress(value[0]);
    seek(value[0]);
  };
  
  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setCurrentVolume(newVolume);
    setVolume(newVolume);
  };
  
  const VolumeIcon = currentVolume === 0 ? VolumeX : currentVolume < 0.5 ? Volume1 : Volume2;
  const RepeatIcon = repeatMode === 'one' ? Repeat1 : Repeat;

  return (
    <footer className="h-24 bg-background/80 backdrop-blur-md border-t border-border flex items-center px-6 text-foreground">
      <div className="w-64 flex items-center gap-3">
        {track && <AlbumArt albumId={track.albumId} size="small" />}
        {track ? (
          <div className="flex flex-col">
            <p className="font-semibold truncate">{track.title}</p>
            <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
          </div>
        ) : (
            <div className="flex flex-col">
                <p className="font-semibold">Not Playing</p>
                <p className="text-sm text-muted-foreground">Select a song to start</p>
            </div>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleShuffle} disabled={!track}>
            <Shuffle className={cn("h-5 w-5", isShuffling && "text-primary")} />
          </Button>
          <Button variant="ghost" size="icon" onClick={playPrev} disabled={!track}>
            <StepBack className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={togglePlay} disabled={!track} className="h-12 w-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 fill-current" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={playNext} disabled={!track}>
            <StepForward className="h-5 w-5" />
          </Button>
           <Button variant="ghost" size="icon" onClick={toggleRepeat} disabled={!track}>
            <RepeatIcon className={cn("h-5 w-5", repeatMode !== 'none' && "text-primary")} />
          </Button>
        </div>
        <div className="w-full max-w-xl flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{track ? formatDuration(currentProgress * duration) : '0:00'}</span>
          {isClient ? (
            <Slider
              value={[currentProgress]}
              onValueChange={handleProgressChange}
              max={1}
              step={0.01}
              disabled={!track}
            />
          ) : (
             <div className="h-2 w-full bg-secondary rounded-full" />
          )}
          <span className="text-xs text-muted-foreground">{track ? formatDuration(duration) : '0:00'}</span>
        </div>
      </div>

      <div className="w-64 flex items-center gap-3">
        <AudioVisualizer />
        <div className="flex items-center gap-2 w-32">
          {isClient ? (
            <>
              <VolumeIcon className="h-5 w-5 text-muted-foreground"/>
              <Slider
                value={[currentVolume]}
                onValueChange={handleVolumeChange}
                max={1}
                step={0.01}
              />
            </>
          ) : (
            <div className="h-5 w-full flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-muted-foreground"/>
              <div className="h-2 w-full bg-secondary rounded-full" />
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
