import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Album } from 'lucide-react';

interface AlbumArtProps {
    albumId: string;
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

export function AlbumArt({ albumId, size = 'medium', className }: AlbumArtProps) {
    const albumCover = PlaceHolderImages.find(img => img.id.startsWith(`album-cover-${albumId.split('-')[1]}`));

    const sizeClasses = {
        small: 'w-14 h-14',
        medium: 'w-40 h-40 md:w-48 md:h-48',
        large: 'w-64 h-64',
    };

    if (!albumCover) {
        return (
            <div className={cn('bg-muted rounded-md flex items-center justify-center', sizeClasses[size], className)}>
                <Album className="w-1/2 h-1/2 text-muted-foreground" />
            </div>
        )
    }

    return (
        <div className={cn('relative overflow-hidden rounded-md shadow-lg', sizeClasses[size], className)}>
            <Image
                src={albumCover.imageUrl}
                alt={albumCover.description}
                fill
                className="object-cover"
                data-ai-hint={albumCover.imageHint}
            />
        </div>
    );
}
