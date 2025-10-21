"use client";

import { useAudio } from "@/contexts/AudioContext";
import { Track, formatDuration, getTrackById } from "@/lib/tracks";
import { Play, Pause, Music, MoreHorizontal, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePlaylists } from "@/contexts/PlaylistContext";

type TrackListProps = {
  tracks: Track[];
  showAlbumArt?: boolean;
  onRemoveTrack?: (trackId: string) => void;
};

export function TrackList({ tracks, onRemoveTrack }: TrackListProps) {
  const { track: currentTrack, isPlaying, loadTrack, togglePlay } = useAudio();
  const { playlists, addTrackToPlaylist } = usePlaylists();
  
  const handlePlay = (trackToPlay: Track) => {
    if (currentTrack?.id === trackToPlay.id) {
        togglePlay();
    } else {
        loadTrack(trackToPlay, tracks);
    }
  };

  return (
    <div className="text-sm">
      <div className="grid grid-cols-[2rem_1fr_1fr_auto] gap-4 px-4 py-2 font-medium text-muted-foreground border-b">
        <div className="text-center">#</div>
        <div>Title</div>
        <div>Album</div>
        <div className="text-right">Duration</div>
      </div>
      {tracks.map((track, index) => {
        const isActive = currentTrack?.id === track.id;
        return (
          <div
            key={track.id}
            className="grid grid-cols-[2rem_1fr_1fr_auto] items-center gap-4 px-4 py-3 rounded-md hover:bg-accent group"
          >
            <div className="flex items-center justify-center text-muted-foreground">
              <span className="group-hover:hidden">{index + 1}</span>
              <button onClick={() => handlePlay(track)} className="hidden group-hover:block">
                {isActive && isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>
            <div className="flex flex-col">
              <p className={cn("font-medium", isActive && "text-primary")}>{track.title}</p>
              <p className="text-muted-foreground">{track.artist}</p>
            </div>
            <div className="text-muted-foreground">{track.album}</div>
            <div className="flex items-center justify-end gap-4 text-muted-foreground">
              <span>{formatDuration(track.duration)}</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="opacity-0 group-hover:opacity-100 p-1">
                    <MoreHorizontal className="w-4 h-4"/>
                    <span className="sr-only">Track options</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      <span>Add to playlist</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      <DropdownMenuLabel>Select Playlist</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {playlists.map(playlist => (
                        <DropdownMenuItem key={playlist.id} onClick={() => addTrackToPlaylist(playlist.id, track.id)}>
                          {playlist.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  {onRemoveTrack && (
                    <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onRemoveTrack(track.id)} className="text-destructive">
                      Remove from playlist
                    </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        );
      })}
       {tracks.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            <Music className="mx-auto h-12 w-12"/>
            <p className="mt-4">This playlist is empty.</p>
            <p>Add some songs to get started.</p>
          </div>
        )}
    </div>
  );
}
