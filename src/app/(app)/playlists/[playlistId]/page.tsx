"use client";

import { usePlaylists } from "@/contexts/PlaylistContext";
import { getTrackById, Track } from "@/lib/tracks";
import { TrackList } from "@/components/TrackList";
import { AlbumArt } from "@/components/AlbumArt";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { ListMusic } from "lucide-react";

export default function PlaylistPage({ params }: { params: { playlistId: string } }) {
  const { playlists, removeTrackFromPlaylist } = usePlaylists();
  const [playlistTracks, setPlaylistTracks] = useState<Track[]>([]);

  const playlist = playlists.find(p => p.id === params.playlistId);

  useEffect(() => {
    if (playlist) {
      const tracks = playlist.trackIds.map(id => getTrackById(id)).filter((t): t is Track => t !== undefined);
      setPlaylistTracks(tracks);
    }
  }, [playlist]);

  if (!playlist) {
    return notFound();
  }
  
  const handleRemoveTrack = (trackId: string) => {
    removeTrackFromPlaylist(playlist.id, trackId);
  }

  const artToShow = playlistTracks.length > 0 ? playlistTracks[0].albumId : 'default';

  return (
    <div className="space-y-8">
        <header className="flex items-end gap-6">
            {playlistTracks.length > 0 ? (
                <AlbumArt albumId={playlistTracks[0].albumId} size="large" />
            ) : (
                <div className="w-64 h-64 bg-muted rounded-md flex items-center justify-center">
                    <ListMusic className="w-32 h-32 text-muted-foreground" />
                </div>
            )}
            <div className="flex flex-col">
                <p className="text-sm text-muted-foreground font-medium">Playlist</p>
                <h1 className="text-5xl md:text-7xl font-bold font-headline text-foreground mt-2">{playlist.name}</h1>
                <p className="text-muted-foreground mt-4">{playlist.trackIds.length} songs</p>
            </div>
        </header>
        <section>
            <TrackList tracks={playlistTracks} onRemoveTrack={handleRemoveTrack} />
        </section>
    </div>
  );
}
