import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { hero } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { CountUp } from '@/components/count-up'
import { HeroVisual } from '@/components/sections/hero-visual'
import { usePrefersReducedMotion } from '#/hooks/use-reduced-motion' 

function RotatingWord() {
  const [i, setI] = useState(0)
  const reduce = usePrefersReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % hero.rotating.length), 2200)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 font-display text-xl font-semibold sm:text-2xl" aria-live="polite">
      <span>We build</span>
      <span className="inline-block overflow-hidden border-b-[3px] border-brand-pink pb-0.5">
        <span key={i} className="inline-block animate-flip-in text-primary">
          {hero.rotating[i]}
        </span>
      </span>
      <span className="text-muted-foreground">across Asia, Africa &amp; the Middle East.</span>
    </p>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  // cursor-following glow without re-rendering React
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r || !ref.current) return
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="relative overflow-hidden"
      style={{ ['--mx' as string]: '70%', ['--my' as string]: '30%' }}
    >
      {/* soft brand-coloured atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px circle at var(--mx) var(--my), rgb(146 39 143 / 0.09), transparent 60%), radial-gradient(520px circle at 92% 8%, rgb(44 196 244 / 0.12), transparent 65%), radial-gradient(520px circle at 6% 92%, rgb(241 114 172 / 0.12), transparent 65%)',
        }}
      />
      <div className="container-x relative grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="grid min-w-0 gap-7">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="text-[clamp(3.1rem,9vw,7.25rem)] leading-[0.92] font-extrabold">
            Ordinary to
            <em className="accent-serif block">extraordinary.</em>
          </h1>
          <RotatingWord />
          <p className="max-w-[56ch] text-base leading-relaxed text-muted-foreground md:text-lg">{hero.lede}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#contact">
                Plan your event <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#work">See the work</a>
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>

      <div className="container-x relative pb-14">
        <dl className="grid grid-cols-2 border-t md:grid-cols-4">
          {hero.stats.map((s) => (
            <div key={s.label} className="pt-6 pr-4">
              <dt className="order-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">{s.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
