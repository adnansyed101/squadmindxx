import { clientNames } from '@/lib/content'

export function Marquee() {
  const items = [...clientNames, ...clientNames]
  return (
    <div className="group flex items-center gap-8 overflow-hidden border-y bg-secondary/50 py-5" aria-label="Clients, partners and venues">
      <span className="eyebrow hidden shrink-0 pl-8 sm:block">Clients, partners &amp; venues</span>
      <div className="relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 font-display text-xl font-semibold whitespace-nowrap text-muted-foreground group-hover:paused md:text-2xl">
          {items.map((name, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= clientNames.length}>
              {name}
              <span className="text-brand-pink">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
