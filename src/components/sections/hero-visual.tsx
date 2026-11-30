import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'

import collage from '@/assets/s-collage.webp'
import { cn } from '#/lib/utils'
import { supportsWebGL } from '#/lib/webgl' 
import { useInView } from '#/hooks/use-in-view' 
import { usePrefersReducedMotion } from '#/hooks/use-reduced-motion'

// the whole three.js stack is a separate chunk: first paint shows the flat collage
const HeroScene = lazy(() => import('@/components/three/hero-scene'))

export function HeroVisual() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [ready, setReady] = useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const webgl = useMemo(() => supportsWebGL(), [])
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5
      pointer.current.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // wait two frames after the texture loads so the canvas has painted before we cross-fade
  const onReady = useMemo(
    () => () =>
      requestAnimationFrame(() => requestAnimationFrame(() => setReady(true))),
    [],
  )

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-75 sm:max-w-100 lg:max-w-115"
    >
      <img
        src={collage}
        width={800}
        height={800}
        alt="The SquadMind S, filled with photos from past events"
        className={cn(
          'absolute inset-0 size-full animate-float object-contain drop-shadow-[0_30px_50px_rgba(146,39,143,0.3)] transition-opacity duration-700',
          ready && 'opacity-0',
        )}
      />
      {webgl && (
        <div
          className={cn(
            'absolute inset-[-14%] opacity-0 transition-opacity duration-700',
            ready && 'opacity-100',
          )}
        >
          <Suspense fallback={null}>
            <HeroScene
              pointer={pointer}
              active={inView}
              reduceMotion={reduceMotion}
              onReady={onReady}
            />
          </Suspense>
        </div>
      )}
    </div>
  )
}
