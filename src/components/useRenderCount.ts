import { useEffect, useRef } from "react"

export function useRenderCount() {
  const badgeRef = useRef<HTMLSpanElement>(null)
  const renderCount = useRef(0)

  useEffect(() => {
    return () => {
      renderCount.current = 0
    }
  }, [])

  useEffect(() => {
    renderCount.current += 1

    if (badgeRef.current) {
      badgeRef.current.textContent = `Render: ${renderCount.current}x`
    }
  })

  return badgeRef
}
