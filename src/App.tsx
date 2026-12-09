import { useState, type ComponentType } from "react"

import PropDrillingProblem from "@/materials/01-prop-drilling-problem"
import FirstStoreCounter from "@/materials/02-first-store-counter"
import ThemeStoreMaterial from "@/materials/03-theme-store"
import AuthStoreMaterial from "@/materials/04-auth-store"
import SelectorsBasics from "@/materials/05-selectors-basics"
import SelectorBestPractices from "@/materials/06-selector-best-practices"
import MiddlewareLogging from "@/materials/07-middleware-logging"
import MiddlewarePersist from "@/materials/08-middleware-persist"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Material {
  title: string
  duration?: number
  Component: ComponentType
}

const materials: Material[] = [
  { title: "Masalah Prop Drilling", Component: PropDrillingProblem },
  { title: "Store Pertama (Counter + TS)", Component: FirstStoreCounter },
  { title: "Simple Store: Theme State", Component: ThemeStoreMaterial },
  { title: "Simple Store: Auth State", Component: AuthStoreMaterial },
  { title: "Selector Basics", Component: SelectorsBasics },
  { title: "Selector Best Practices", Component: SelectorBestPractices },
  { title: "Middleware Logging", Component: MiddlewareLogging },
  { title: "Persist (localStorage)", Component: MiddlewarePersist },
]

const formatNumber = (index: number): string => String(index + 1).padStart(2, "0")

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const activeMaterial = materials[activeIndex]
  const ActiveComponent = activeMaterial.Component

  return (
    <div className="mx-auto max-w-6xl p-4 md:p-8">
      <header className="border-b pb-4">
        <h1 className="text-2xl font-bold">Meet 21 — Zustand (Client State)</h1>
        <p className="text-sm text-muted-foreground">Mentor: Henry Rivardo - Software Engineer</p>
      </header>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <nav aria-label="Daftar materi" className="md:w-64 md:shrink-0">
          <ul className="flex flex-wrap gap-1 md:flex-col">
            {materials.map((material, index) => (
              <li key={material.title}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? "page" : undefined}
                  className={cn(
                    "w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm",
                    index === activeIndex ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  {formatNumber(index)}. {material.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold">
            {formatNumber(activeIndex)}. {activeMaterial.title}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">Durasi: {activeMaterial.duration} menit</p>

          <ActiveComponent key={activeMaterial.title} />

          <div className="mt-6 flex justify-between border-t pt-4">
            <Button
              variant="outline"
              onClick={() => setActiveIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ← Previous
            </Button>
            <Button
              onClick={() => setActiveIndex(activeIndex + 1)}
              disabled={activeIndex === materials.length - 1}
            >
              Next →
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
