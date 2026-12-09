import { useState } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const STORAGE_KEY = 'meet21-preferences';


type Theme = 'light' | 'dark';

interface PreferenceState {
  theme: Theme;
  nickname: string;
  clickCount: number;

}

interface PreferenceActions {
  toggleTheme: () => void;
  setNickname: (nickname: string) => void;
  addClick: () => void;
}

type PreferenceStore = PreferenceState & PreferenceActions;


const usePreferenceStore = create<PreferenceStore>()(
  persist(
    (set) => ({
      theme: 'light',
      nickname: '',
      clickCount: 0,
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setNickname: (nickname) => set({ nickname }),
      addClick: () => set((state) => ({ clickCount: state.clickCount + 1 })),
    }),
    {
      name: STORAGE_KEY,

      partialize: (state) => ({ theme: state.theme, nickname: state.nickname }),
    }
  )
);


function PreferenceForm() {
  const theme = usePreferenceStore((state) => state.theme);
  const nickname = usePreferenceStore((state) => state.nickname);
  const clickCount = usePreferenceStore((state) => state.clickCount);
  const toggleTheme = usePreferenceStore((state) => state.toggleTheme);
  const setNickname = usePreferenceStore((state) => state.setNickname);
  const addClick = usePreferenceStore((state) => state.addClick);

  return (
    <Card className="space-y-3">
      <CardTitle>Preferensi</CardTitle>
      <label className="block text-sm font-medium">
        Nama Panggilan
        <Input value={nickname} onChange={(event) => setNickname(event.target.value)} />
      </label>
      <p>Halo, {nickname || 'teman'}!</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={toggleTheme}>Theme: {theme}</Button>
        <Button variant="secondary" onClick={addClick}>
          Klik (tidak disimpan): {clickCount}
        </Button>
      </div>
    </Card>
  );
}


function StorageInspector() {

  usePreferenceStore();
  const [, setRefreshCount] = useState<number>(0);
  const rawValue = localStorage.getItem(STORAGE_KEY);

  const clearStorage = () => {

    usePreferenceStore.persist.clearStorage();
    setRefreshCount((count) => count + 1);
  };

  return (
    <Card className="space-y-3">
      <CardTitle>localStorage["{STORAGE_KEY}"]</CardTitle>
      <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-sm whitespace-pre-wrap">
        {rawValue ?? '(belum ada data)'}
      </pre>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Refresh Halaman
        </Button>
        <Button variant="destructive" onClick={clearStorage}>
          Clear Storage
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Setelah refresh, buka lagi materi 08. Setelah "Clear Storage", tekan refresh untuk melihat
        state kembali ke awal.
      </p>
    </Card>
  );
}

export default function MiddlewarePersist() {
  const theme = usePreferenceStore((state) => state.theme);

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="grid gap-4 rounded-xl bg-background p-3 text-foreground lg:grid-cols-2">
        <PreferenceForm />
        <StorageInspector />
      </div>
    </div>
  );
}
