import { useState } from 'react'
import {
  Briefcase,
  Building2,
  CalendarDays,
  Gift,
  Megaphone,
  Newspaper,
  Sofa,
  Video,
  type LucideIcon,
} from 'lucide-react'

import { services, type ServiceIcon } from '@/lib/content'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SectionHeading } from '@/components/section-heading'
import { Tilt } from '@/components/tilt'

const icons: Record<ServiceIcon, LucideIcon> = {
  calendar: CalendarDays,
  building: Building2,
  megaphone: Megaphone,
  briefcase: Briefcase,
  video: Video,
  sofa: Sofa,
  gift: Gift,
  newspaper: Newspaper,
}

export function Services() {
  const [active, setActive] = useState('0')

  return (
    <section id="services" className="section-y border-y bg-secondary/40">
      <div className="container-x grid gap-12">
        <SectionHeading
          eyebrow="How we’re built"
          title={['One roof. ', 'Eight', ' specialist teams.']}
          body="Each team is led by someone who does that work every day. You get one brief, one contact and one invoice."
        />

        <Tabs
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          className="flex-col gap-8 lg:flex-row lg:gap-16"
        >
          <TabsList className="-mx-5 gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:w-[46%] lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden items-start">
            {services.map((s, i) => (
              <TabsTrigger
                key={s.title}
                value={String(i)}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover:hover)').matches)
                    setActive(String(i))
                }}
                className="group shrink-0 rounded-full border bg-background px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-all data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground lg:flex lg:items-baseline lg:gap-5 lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent lg:px-4 lg:py-4 lg:text-left lg:font-display lg:text-2xl lg:font-bold lg:whitespace-normal lg:data-[state=active]:bg-transparent lg:data-[state=active]:pl-4 lg:data-[state=active]:text-foreground"
              >
                <small className="hidden min-w-[3.6ch] font-sans text-xs font-semibold text-muted-foreground tabular-nums group-data-[state=active]:text-primary lg:inline">
                  {String(i + 1).padStart(2, '0')}
                </small>
                <span className="lg:hidden">{s.short}</span>
                <span className="hidden lg:inline">{s.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="min-w-0 lg:flex-1">
            {services.map((s, i) => {
              const Icon = icons[s.icon]
              return (
                <TabsContent
                  key={s.title}
                  value={String(i)}
                  className="lg:sticky lg:top-28"
                >
                  <Tilt max={5} lift={0} className="animate-panel-in">
                    <div className="grid gap-6 rounded-3xl border bg-background p-7 shadow-[0_30px_60px_-30px_rgb(146_39_143/0.35)] md:p-9">
                      <div className="flex items-center justify-between">
                        <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand-purple to-brand-pink text-white shadow-lg shadow-primary/30">
                          <Icon className="size-7" />
                        </span>
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground tabular-nums">
                          {String(i + 1).padStart(2, '0')} /{' '}
                          {String(services.length).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-3xl leading-tight font-extrabold md:text-4xl">
                        {s.title}
                      </h3>
                      <p className="max-w-[50ch] text-base leading-relaxed text-muted-foreground">
                        {s.body}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <li key={t}>
                            <Badge variant="outline">{t}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt>
                </TabsContent>
              )
            })}
          </div>
        </Tabs>
      </div>
    </section>
  )
}
