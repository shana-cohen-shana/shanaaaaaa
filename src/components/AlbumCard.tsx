import Link from 'next/link';
import { Album } from '@/lib/tracks';
import { AlbumArt } from './AlbumArt';

interface AlbumCardProps {
    album: Album;
}

export function AlbumCard({ album }: AlbumCardProps) {
    return (
        <Link href={`/library/albums/${album.id}`} className="group">
            <div className="flex flex-col gap-2 transition-all">
                <AlbumArt albumId={album.id} size="medium" className="transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20"/>
                <div className="mt-2">
                    <p className="font-semibold truncate group-hover:text-primary transition-colors">{album.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{album.artist}</p>
                </div>
            </div>
        </Link>
    );
}
