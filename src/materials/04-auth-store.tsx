import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState, type SubmitEvent } from "react"
import { create } from "zustand"




interface User{
  id:string
  name:string
  email:string
  role: "student" | "mentor"
}

interface AuthState {
  user:User | null
  isAuthenticated:boolean
}

interface AuthActions {
  login: (user:User) => void
  logout: () => void
}

type AuthStore = AuthState & AuthActions


const useAuthStore = create<AuthStore>()((set) => ({
  user:null,
  isAuthenticated:false,

  login:(user) => set({user,isAuthenticated:true}),
  logout:() => set({user:null,isAuthenticated:false})
}))


const mockMentee:User = {
  id: "user-2",
  name: "cristiano",
  email: "cristiano@example.com",
  role: "student"
}

const mockMentor:User = {
  id: "user-1",
  name: "Messi",
  email: "messi@example.com",
  role: "mentor"
}

function Navbar() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  return(
    <nav className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
      <strong>MyApp</strong>
    { user ? (
      <div className="flex flex-wrap items-center gap-2">
        <span>Hallo, {user.name}</span>
        <Badge>{user.role}</Badge>
        <Button  onClick={logout} variant="destructive">Logout</Button>
      </div>
    ): (
      <span className="text-muted-foreground">Belum login</span>
    )}
    </nav>
  )
}

function LoginPanel(){

  const login = useAuthStore((state) => state.login)

  const [name, setName] = useState<string>("")
  const [email, setEmail] = useState<string>("")

  const handleSubmit = (event:SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if(!name.trim() || !email.trim()) return

    login({id: `user-${Date.now()}`, name:name.trim(), email:email.trim(), role:"student"})
    setName("")
    setEmail("")
  }


  return (
    <Card>
      <CardTitle>LoginPanel (simulasi)</CardTitle>
      <div className="mb-4 flex flex-wrap gap-2">
        <Button onClick={() => login(mockMentee)}>Login sebagai Mentee</Button>
        <Button variant="secondary" onClick={() => login(mockMentor)}>
          Login sebagai Mentor
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm font-medium">
          Nama
          <Input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="block text-sm font-medium">
          Email
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <Button type="submit" variant="outline">
          Login dengan form
        </Button>
      </form>
    </Card>
  );
}

export default function AuthStoreMaterial() {
  return (
    <div className="space-y-4">
      <Navbar/>
      <div>
        <LoginPanel/>
      </div>
    </div>
  )
}
