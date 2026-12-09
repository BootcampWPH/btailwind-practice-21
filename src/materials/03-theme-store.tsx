import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { create } from "zustand";



type Theme = 'light' | 'dark';


interface ThemeState {
  theme: Theme
}
interface ThemeActions {
  toggleTheme : () => void
  setTheme: (theme:Theme) => void
}

type ThemeStore = ThemeState & ThemeActions

const useThemeStore = create<ThemeStore>()((set) => ({
  theme: "light",

  toggleTheme: () => set((state) => ({theme:state.theme === "light" ? "dark" : "light"})),
  setTheme: (theme) => set({theme})
}))



function ThemeHeader() {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const setTheme = useThemeStore((state) => state.setTheme)

  return (
    <header className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
      <p className="font-semibold">
        Theme Header <Badge>theme: {theme}</Badge>
      </p>

      <div className="flex flex-wrap gap-2">
        <Button onClick={toggleTheme}>Toggle Theme</Button>
        <Button variant="outline" onClick={() => setTheme('light')}>
          Set Light
        </Button>
        <Button variant="outline" onClick={() => setTheme('dark')}>
          Set Dark
        </Button>
      </div>
    </header>
  );
}

function ThemeContent() {
  const theme = useThemeStore((state) => state.theme);

  return(
    <div className="rounded-lg bg-muted p-4">
      <CardTitle>ThemeContent</CardTitle>
      <p>{theme === "light" ? "Mode Terang Aktif" : "Mode Gelap Aktif"}</p>
    </div>
  )
}
export default function ThemeStoreMaterial() {
    const theme = useThemeStore((state) => state.theme);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <Card className="space-y-4">
        <ThemeHeader/>
        <ThemeContent/>
      </Card>
    </div>
  )
}
