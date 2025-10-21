import { getAlbums } from "@/lib/tracks";
import { AlbumCard } from "@/components/AlbumCard";

export default function LibraryPage() {
  const albums = getAlbums();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline text-foreground">Library</h1>
        <p className="text-muted-foreground mt-2">Browse your favorite music by album.</p>
      </header>
      
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>
    </div>
  );
}
