import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

import { build } from '@/lib/content'
import { boothSpecs, builtCount, clamp, clockLabel, PLAN_H, PLAN_W, TOTAL_BOOTHS } from '@/lib/hall'
import { supportsWebGL } from '@/lib/webgl'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { SectionHeading } from '@/components/section-heading'
import { useInView } from '#/hooks/use-in-view' 
import { usePrefersReducedMotion } from '#/hooks/use-reduced-motion'

const HallScene = lazy(() => import('@/components/three/hall-scene'))

/** Static top-down plan that still responds to the slider when WebGL isn't available. */
function FloorPlanFallback({ p }: { p: number }) {
  return (
    <svg viewBox={`0 0 ${PLAN_W} ${PLAN_H}`} className="absolute inset-0 size-full p-6 pb-20" role="img" aria-label="Floor plan of the exhibition hall">
      <rect x={30} y={30} width={940} height={500} rx={8} fill="#faf7fc" stroke="#d6c9e1" strokeWidth={2} />
      {boothSpecs.map((b) => {
        const q = clamp((p - b.t0) / b.dur, 0, 1)
        const fill = ['#92278f', '#f172ac', '#2cc4f4'][b.colorIndex]
        return (
          <g key={`${b.kind}${b.index}`}>
            <rect x={b.plot.x} y={b.plot.y} width={b.plot.w} height={b.plot.h} rx={4} fill="none" stroke="#a58fb8" strokeDasharray="6 5" />
            <rect x={b.plot.x} y={b.plot.y} width={b.plot.w} height={b.plot.h} rx={4} fill={fill} opacity={q * (b.kind === 'custom' ? 0.95 : 0.85)} />
          </g>
        )
      })}
    </svg>
  )
}

export function HallBuild() {
  const reduce = usePrefersReducedMotion()
  const [boxRef, inView] = useInView<HTMLDivElement>('0px')
  const webgl = useMemo(() => supportsWebGL(), [])
  const shadows = useMemo(() => window.innerWidth > 700, [])

  const startP = reduce ? 1 : 0.42
  const progress = useRef(startP)
  const azimuth = useRef(0)
  const [p, setP] = useState(startP)
  const [playing, setPlaying] = useState(false)
  const run = useRef<{ from: number; t0: number; dur: number } | null>(null)
  const autoplayed = useRef(false)
  const drag = useRef<number | null>(null)

  const set = useCallback((v: number) => {
    progress.current = v
    setP(v)
  }, [])

  const start = useCallback(
    (from: number) => {
      run.current = { from, t0: performance.now(), dur: 7000 * (1 - from) }
      setPlaying(true)
    },
    [],
  )

  // play loop
  useEffect(() => {
    if (!playing) return
    let raf = 0
    const tick = (now: number) => {
      const r = run.current
      if (!r) return
      const k = clamp((now - r.t0) / r.dur, 0, 1)
      set(r.from + (1 - r.from) * k)
      if (k >= 1) {
        run.current = null
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, set])

  // play once automatically the first time the hall scrolls into view
  useEffect(() => {
    if (inView && !autoplayed.current && !reduce) {
      autoplayed.current = true
      set(0)
      start(0)
    }
  }, [inView, reduce, set, start])

  const finished = p >= 0.999
  const togglePlay = () => {
    if (playing) {
      run.current = null
      setPlaying(false)
    } else start(finished ? 0 : p)
  }

  return (
    <section id="build" className="section-y">
      <div className="container-x grid gap-10">
        <SectionHeading eyebrow={build.eyebrow} title={build.title} body={build.body} />

        <div
          ref={boxRef}
          className="relative aspect-[1/1.05] touch-pan-y overflow-hidden rounded-3xl border bg-linear-to-b from-white via-white to-secondary shadow-[0_40px_80px_-40px_rgb(146_39_143/0.35)] select-none sm:aspect-video"
          onPointerDown={(e) => {
            drag.current = e.clientX
          }}
          onPointerMove={(e) => {
            if (drag.current === null) return
            azimuth.current = clamp(azimuth.current + (e.clientX - drag.current) * 0.006, -1, 1)
            drag.current = e.clientX
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          {webgl ? (
            <div className="absolute inset-0">
              <Suspense fallback={null}>
                <HallScene progress={progress} azimuth={azimuth} active={inView} shadows={shadows} reduceMotion={reduce} />
              </Suspense>
            </div>
          ) : (
            <FloorPlanFallback p={p} />
          )}

          <Badge variant="outline" className="absolute top-4 left-4 border-border bg-white/90 text-foreground tabular-nums backdrop-blur">
            {clockLabel(p)}
          </Badge>
          <Badge className="absolute top-4 right-4 tabular-nums">
            {builtCount(p)} / {TOTAL_BOOTHS} booths
          </Badge>

          <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-linear-to-t from-white via-white/90 to-transparent p-4 pt-10 sm:p-5 sm:pt-12">
            <Button onClick={togglePlay} className="shrink-0">
              {playing ? <Pause /> : finished ? <RotateCcw /> : <Play />}
              <span className="hidden sm:inline">{playing ? 'Pause' : finished ? 'Build again' : 'Play the build'}</span>
            </Button>
            <Slider
              min={0}
              max={1000}
              value={[Math.round(p * 1000)]}
              onValueChange={([v]) => {
                run.current = null
                setPlaying(false)
                set(v / 1000)
              }}
              aria-label="Build progress, from empty hall to doors open"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs text-muted-foreground">
          <span>{build.caption}</span>
          <span>{webgl ? 'Drag to orbit · scrub to build' : build.note}</span>
        </div>
      </div>
    </section>
  )
}
