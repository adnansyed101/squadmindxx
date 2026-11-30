import { useRef } from 'react'

import { roi } from '@/lib/content'
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion'

export function Roi() {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = usePrefersReducedMotion()

  // the extruded headline leans toward the cursor
  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(1100px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
  }

  return (
    <section
      id="roi"
      className="section-y relative overflow-hidden border-y bg-secondary/40"
      onPointerMove={move}
      onPointerLeave={() => ref.current && (ref.current.style.transform = '')}
    >
      <div className="container-x grid gap-10">
        <span className="eyebrow">{roi.eyebrow}</span>
        <h2
          ref={ref}
          className="text-[clamp(3rem,11vw,8.5rem)] leading-[0.95] font-extrabold tracking-tighter transition-transform duration-300 ease-out"
        >
          <span className="text-3d block text-primary">{roi.lines[0]}</span>
          <em className="accent-serif block text-foreground">{roi.lines[1]}</em>
        </h2>
        <div className="grid gap-6 text-muted-foreground md:grid-cols-2 md:gap-12">
          {roi.story.map((t) => (
            <p key={t} className="max-w-[56ch] leading-relaxed">
              {t}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
