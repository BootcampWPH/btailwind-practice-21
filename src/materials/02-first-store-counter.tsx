import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import { create } from "zustand"


interface CounterState {
  count:number
  increment: () => void
  decrement: () => void
}

const useCounterStore = create<CounterState>()((set) => ({
    count:0,
    increment:() => set((state) => ({count: state.count + 1})),
    decrement:() => set((state) => ({count: state.count - 1})),
}))


function CounterDisplay() {
  const count = useCounterStore((state) => state.count)
  return(
    <Card>
      <CardTitle>CounterDisplay</CardTitle>
      <p className="text-4xl font-bold">{count}</p>
    </Card>
  )
}

function CounterControls() {
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)

  return (
    <Card>
      <CardTitle>CounterControls</CardTitle>
      <div className="flex gap-2">
        <Button variant="outline" onClick={decrement}>
          Kurangi (-1)
        </Button>
        <Button onClick={increment}>Tambah (+1)</Button>
      </div>
    </Card>
  );
}



export default function FirstStoreCounter() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <CounterDisplay/>
      <CounterControls/>
    </div>
  )
}
