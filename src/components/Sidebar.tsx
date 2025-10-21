"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Library, Music2, Plus, ListMusic, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlaylists } from "@/contexts/PlaylistContext";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => {
    const pathname = usePathname();
    const isActive = pathname.startsWith(href);

    return (
        <Link href={href} className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
        )}>
            {children}
        </Link>
    )
}

export function Sidebar() {
    const { playlists, createPlaylist, deletePlaylist } = usePlaylists();

    const handleCreatePlaylist = () => {
        const name = prompt("Enter playlist name:");
        if (name) {
            createPlaylist(name);
        }
    };
    
    return (
        <aside className="w-64 flex-shrink-0 flex flex-col bg-background border-r border-border p-4">
            <div className="flex items-center gap-2 px-3 py-2 mb-4">
                <Music2 className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold font-headline text-foreground">NextBeat</h1>
            </div>
            <nav className="flex flex-col gap-1">
                <h2 className="px-3 py-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Library</h2>
                <NavLink href="/library">
                    <Library className="h-4 w-4" />
                    Albums
                </NavLink>
            </nav>
            <div className="mt-6 flex-1 flex flex-col gap-1">
                <div className="flex items-center justify-between px-3 py-2">
                    <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Playlists</h2>
                    <Button variant="ghost" size="icon" onClick={handleCreatePlaylist} className="h-6 w-6">
                        <Plus className="h-4 w-4" />
                        <span className="sr-only">Create Playlist</span>
                    </Button>
                </div>
                <ScrollArea className="flex-1">
                    <div className="flex flex-col gap-1 pr-3">
                    {playlists.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(playlist => (
                        <div key={playlist.id} className="group relative">
                            <NavLink href={`/playlists/${playlist.id}`}>
                                <ListMusic className="h-4 w-4" />
                                <span className="flex-1 truncate">{playlist.name}</span>
                            </NavLink>
                             <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { if(confirm("Are you sure?")) deletePlaylist(playlist.id) }}
                                className="absolute right-0 top-1/2 -translate-y-1/2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                <span className="sr-only">Delete Playlist</span>
                            </Button>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </div>
        </aside>
    );
}
