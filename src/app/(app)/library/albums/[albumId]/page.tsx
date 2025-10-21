import { getAlbumById } from "@/lib/tracks";
import { TrackList } from "@/components/TrackList";
import { AlbumArt } from "@/components/AlbumArt";
import { redirect } from "next/navigation";

export default function AlbumDetailsPage({ params }: { params: { albumId: string } }) {
  const album = getAlbumById(params.albumId);

  if (!album) {
    redirect("/library");
  }

  return (
    <div className="space-y-8">
        <header className="flex items-end gap-6">
            <AlbumArt albumId={album.id} size="large" />
            <div className="flex flex-col">
                <p className="text-sm text-muted-foreground font-medium">Album</p>
                <h1 className="text-5xl md:text-7xl font-bold font-headline text-foreground mt-2">{album.title}</h1>
                <p className="text-muted-foreground mt-4">{album.artist} &middot; {album.year} &middot; {album.tracks.length} songs</p>
            </div>
        </header>
        <section>
            <TrackList tracks={album.tracks} />
        </section>
    </div>
  );
}
