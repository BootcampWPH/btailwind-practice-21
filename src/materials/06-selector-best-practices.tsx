import { useState } from 'react';
import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { useRenderCount } from '@/components/useRenderCount';


interface VideoState {
  views: number;
  likes: number;
  shares: number;
}

interface VideoActions {
  addView: () => void;
  addLike: () => void;
  addShare: () => void;
}

type VideoStore = VideoState & VideoActions;


const useVideoStore = create<VideoStore>()((set) => ({
  views: 0,
  likes: 0,
  shares: 0,
  addView: () => set((state) => ({ views: state.views + 1 })),
  addLike: () => set((state) => ({ likes: state.likes + 1 })),
  addShare: () => set((state) => ({ shares: state.shares + 1 })),
}));


function ViewsAtomic() {
  const views = useVideoStore((state) => state.views);
  const renderRef = useRenderCount();

  return (
    <Card>
      <CardTitle>#1 Atomic selector</CardTitle>
      <p>Views: {views}</p>
      <Badge ref={renderRef} className="mt-2" />
    </Card>
  );
}


function StatsWithShallow() {

  const { views, likes } = useVideoStore(
    useShallow((state) => ({ views: state.views, likes: state.likes }))
  );
  const renderRef = useRenderCount();

  return (
    <Card>
      <CardTitle>#2 useShallow (views + likes)</CardTitle>
      <p>
        Views: {views} · Likes: {likes}
      </p>
      <Badge ref={renderRef} className="mt-2" />
    </Card>
  );
}


function VideoControls() {

  const addView = useVideoStore((state) => state.addView);
  const addLike = useVideoStore((state) => state.addLike);
  const addShare = useVideoStore((state) => state.addShare);
  const renderRef = useRenderCount();

  return (
    <Card>
      <CardTitle>#3 Hanya mengambil actions</CardTitle>
      <div className="flex flex-wrap gap-2">
        <Button onClick={addView}>Tambah View</Button>
        <Button onClick={addLike}>Tambah Like</Button>
        <Button variant="secondary" onClick={addShare}>
          Tambah Share
        </Button>
      </div>
      <Badge ref={renderRef} className="mt-2" />
    </Card>
  );
}

function ReferenceDemo() {
  const [result, setResult] = useState<string>('Belum diuji.');

  const compare = () => {
    const selectStats = (state: VideoStore) => ({ views: state.views, likes: state.likes });
    const first = selectStats(useVideoStore.getState());
    const second = selectStats(useVideoStore.getState());

    setResult(
      `Isi pertama: ${JSON.stringify(first)} | Isi kedua: ${JSON.stringify(second)} | Object.is: ${Object.is(first, second)}`
    );
  };

  return (
    <Card>
      <CardTitle>Kenapa perlu useShallow?</CardTitle>
      <Button variant="outline" onClick={compare}>
        Jalankan selector 2x
      </Button>
      <p className="mt-2 text-sm">{result}</p>
    </Card>
  );
}

export default function SelectorBestPractices() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Klik "Tambah Share": card #1, #2, dan #3 tidak ikut re-render.
      </p>
      <VideoControls />
      <div className="grid gap-4 sm:grid-cols-2">
        <ViewsAtomic />
        <StatsWithShallow />
      </div>
      <ReferenceDemo />

    </div>
  );
}
