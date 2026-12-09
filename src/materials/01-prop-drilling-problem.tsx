import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";



type Theme = "light" | "dark"

interface UserBadgeProps {
  userName:string;
  theme: Theme
  onToggleTheme: () => void
  onChangeName: () => void
}

type SidebarProps = UserBadgeProps
type LayoutProps = UserBadgeProps


function UserBadge({userName,theme,onToggleTheme,onChangeName}:UserBadgeProps) {
  return (
    <div className="rounded-lg border-2 border-emerald-500 p-3">
      <p className="text-sm font-semibold">
        Component 4: UserBadge <Badge className="bg-emerald-600 text-white">memakai semua data</Badge>
      </p>

      <p className="my-2">Hallo, <strong>{userName}</strong> - theme: <strong>{theme}</strong></p>

      <div className="flex flex-wrap gap-2">
        <Button onClick={onToggleTheme}>Ubah Theme</Button>
        <Button variant="outline" onClick={onChangeName}>Ganti Nama</Button>
      </div>
    </div>
  );
}

function Sidebar(props: SidebarProps) {
  return (
    <div className="rounded-lg border-2 border-dashed border-amber-500 p-3">
      <p className="text-sm font-semibold mb-2">
        Component 3: Sidebar <Badge>hanya meneruskan data </Badge>
      </p>
        <UserBadge userName={props.userName} onChangeName={props.onChangeName} onToggleTheme={props.onToggleTheme} theme={props.theme}/>
    </div>
  );
}

function Layout(props: LayoutProps) {
  return (
    <div className="rounded-lg border-2 border-dashed border-amber-500 p-3">
      <p className="text-sm font-semibold mb-2">
        Component 2: Layout <Badge>hanya meneruskan props </Badge>
      </p>
      <Sidebar
        userName={props.userName}
        onChangeName={props.onChangeName}
        onToggleTheme={props.onToggleTheme}
        theme={props.theme}
      />
    </div>
  );
}


export default function PropDrillingProblem() {


  const [userName, setUserName] = useState<string>("Budi")
  const [theme, setTheme] = useState<Theme>('light');


  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"))
  const changeName = () => setUserName((current) => (current === "Budi" ? "siti" : "Budi"))

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <Card className="space-y-3">
        <p>Jalur props: Parent oper ke layout oper lagi ke sidebar oper ke UserBadge</p>
        <div className="rounded-lg border-2 border-sky-500 p-3">
          <p className="mb-2 text-sm font-semibold">
            Level 1: Parent <Badge>Pemilik state</Badge>
          </p>
          <Layout userName={userName} onChangeName={changeName} onToggleTheme={toggleTheme} theme={theme}/>
        </div>
      </Card>
    </div>
  );
}
