import { useEffect, useRef, useState } from 'react'

/** True while the referenced element is (nearly) on screen. Used to pause 3D loops off-screen. */
export function useInView<T extends Element>(rootMargin = '120px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return [ref, inView] as const
}
