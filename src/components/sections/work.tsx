import { ArrowRight } from 'lucide-react'

import { cases, gallery } from '@/lib/content'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { SectionHeading } from '@/components/section-heading'
import { Tilt } from '@/components/tilt'

export function Work() {
  return (
    <section id="work" className="section-y border-t bg-secondary/40">
      <Carousel opts={{ dragFree: false }} className="grid gap-10">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected work" title={['Rooms full of ', 'deals.']} />
          <div className="flex gap-2">
            <CarouselPrevious className="static translate-0" />
            <CarouselNext className="static translate-0" />
          </div>
        </div>

        <div className="mx-auto w-full max-w-300 pl-5 md:pl-8">
          <CarouselContent className="-ml-5 pb-6">
            {cases.map((c) => (
              <CarouselItem key={c.title} className="basis-[88%] pl-5 md:basis-130">
                <Tilt max={5} className="h-full">
                  <article className="flex h-full flex-col gap-6 rounded-3xl border bg-background p-7 shadow-[0_30px_60px_-34px_rgb(28_24_34/0.3)]">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{c.kind}</Badge>
                      <Badge>{c.date}</Badge>
                      <Badge>{c.discipline}</Badge>
                    </div>
                    <h3 className="text-3xl leading-none font-extrabold md:text-4xl">{c.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
                    <dl className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border">
                      {c.numbers.map((n) => (
                        <div key={n.label} className="bg-background p-4">
                          <dt className="order-2 text-xs text-muted-foreground">{n.label}</dt>
                          <dd className="font-display text-2xl font-bold tracking-tight tabular-nums md:text-3xl">{n.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Tilt>
              </CarouselItem>
            ))}
            <CarouselItem className="basis-[88%] pr-5 pl-5 md:basis-130">
              <article className="flex h-full min-h-88 flex-col justify-between gap-8 rounded-3xl bg-linear-to-br from-brand-purple to-[#5d1659] p-7 text-white shadow-[0_30px_60px_-30px_rgb(146_39_143/0.6)]">
                <Badge className="w-fit border-white/40 bg-transparent text-white">Next up</Badge>
                <div className="grid gap-3">
                  <h3 className="text-3xl leading-none font-extrabold md:text-4xl">Your launch, expo or pavilion.</h3>
                  <p className="text-[15px] leading-relaxed text-white/85">
                    Tell us the room, the audience and the result you need. We’ll show you how we’d build it.
                  </p>
                </div>
                <Button asChild variant="outline" className="w-fit border-white bg-transparent text-white hover:bg-white hover:text-primary">
                  <a href="#contact">
                    Start a brief <ArrowRight />
                  </a>
                </Button>
              </article>
            </CarouselItem>
          </CarouselContent>
        </div>
      </Carousel>

      <div className="container-x mt-16 grid gap-6">
        <p className="eyebrow">From the floor</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <li
              key={g.alt}
              className="group relative aspect-4/3 overflow-hidden rounded-2xl border bg-background"
            >
              {g.src ? (
                <img src={g.src} alt={g.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : (
                // TODO(assets): replaced automatically once `src` is set in lib/content.ts
                <div
                  aria-label={g.alt}
                  role="img"
                  className="size-full"
                  style={{
                    background: `linear-gradient(${135 + i * 20}deg, ${['#f3e6f3', '#fde8f1', '#e1f5fc'][i % 3]}, #ffffff)`,
                  }}
                />
              )}
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold backdrop-blur">
                {g.alt}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
