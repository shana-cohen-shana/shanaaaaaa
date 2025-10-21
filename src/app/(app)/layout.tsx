import { Sidebar } from "@/components/Sidebar";
import { Player } from "@/components/Player";
import { AudioProvider } from "@/contexts/AudioContext";
import { PlaylistProvider } from "@/contexts/PlaylistContext";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PlaylistProvider>
      <AudioProvider>
        <div className="h-screen w-full flex flex-col">
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-background p-8">
              {children}
            </main>
          </div>
          <Player />
        </div>
      </AudioProvider>
    </PlaylistProvider>
  );
}
