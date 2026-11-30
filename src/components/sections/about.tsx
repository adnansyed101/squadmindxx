import { Eye, Target } from 'lucide-react'

import { about } from '@/lib/content'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card } from '@/components/ui/card'
import { SectionHeading } from '@/components/section-heading'

export function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="grid content-start gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} body={about.body} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="gap-3 bg-secondary/60 p-5">
              <Eye className="size-5 text-primary" />
              <h3 className="text-sm font-bold tracking-wider uppercase">Vision</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{about.vision}</p>
            </Card>
            <Card className="gap-3 bg-secondary/60 p-5">
              <Target className="size-5 text-primary" />
              <h3 className="text-sm font-bold tracking-wider uppercase">Mission</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{about.mission}</p>
            </Card>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Why choose us</p>
          <Accordion type="single" collapsible defaultValue="item-0" className="border-t">
            {about.reasons.map((r, i) => (
              <AccordionItem key={r.title} value={`item-${i}`}>
                <AccordionTrigger>
                  <span className="flex items-baseline gap-4">
                    <span className="font-sans text-xs font-semibold tracking-wider text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display">{r.title}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-9">{r.body}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
