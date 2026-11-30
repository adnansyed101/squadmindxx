import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'

import { brief, company } from '@/lib/content'
import { submitBrief, type BriefPayload } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { SectionHeading } from '@/components/section-heading'

const schema = z.object({
  types: z.array(z.string()).min(1, 'Pick at least one type of project.'),
  city: z.string(),
  when: z.string(),
  audienceIdx: z.number(),
  name: z.string().trim().min(1, 'Add your name so we know who to reply to.'),
  email: z.email('Add a work email in the form you@company.com.'),
  goal: z.string().trim().max(600),
})
type FormValues = z.infer<typeof schema>

const fmt = (n: number) => n.toLocaleString('en-US')
const audienceLabel = (i: number) =>
  i === brief.audience.length - 1 ? `${fmt(brief.audience[i])}+` : fmt(brief.audience[i])

function FieldError({ message }: { message?: string }) {
  return (
    <p role="alert" className="min-h-4 text-[13px] text-destructive">
      {message}
    </p>
  )
}

export function Contact() {
  const [sent, setSent] = useState<BriefPayload | null>(null)
  const [copied, setCopied] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      types: ['Exhibition'],
      city: brief.cities[0],
      when: brief.timings[1],
      audienceIdx: 3,
      name: '',
      email: '',
      goal: '',
    },
  })
  const audienceIdx = watch('audienceIdx')

  const onSubmit = async (v: FormValues) => {
    const payload: BriefPayload = {
      types: v.types,
      city: v.city,
      when: v.when,
      audience: brief.audience[v.audienceIdx],
      name: v.name,
      email: v.email,
      goal: v.goal,
    }
    await submitBrief(payload)
    setSent(payload)
  }

  const summary = sent
    ? `Project:   ${sent.types.join(', ')}\nWhere:     ${sent.city}\nWhen:      ${sent.when}\nAudience:  ${fmt(sent.audience)} people\nContact:   ${sent.name} · ${sent.email}\nGoal:      ${sent.goal || 'To discuss'}`
    : ''

  return (
    <section id="contact" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="grid content-start gap-10">
          <SectionHeading eyebrow={brief.eyebrow} title={brief.title} body={brief.body} />

          <address className="grid gap-5 text-[15px] not-italic">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <p>
                <b className="font-semibold">Squadmind HQ</b>
                <br />
                {company.address[0]}
                <br />
                {company.address[1]}
              </p>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="grid">
                {company.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-primary">
                    {p.label}
                  </a>
                ))}
                <span className="text-xs text-muted-foreground">Call or WhatsApp</span>
              </p>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="grid">
                {company.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="hover:text-primary">
                    {e}
                  </a>
                ))}
              </p>
            </div>
          </address>

          <div className="overflow-hidden rounded-2xl border">
            <iframe
              title="SquadMind HQ on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0 grayscale-[0.3]"
            />
          </div>
        </div>

        <div>
          {sent ? (
            <Card className="gap-5 border-primary/40 p-7 md:p-9">
              <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
                <Check className="size-6" />
              </span>
              <div className="grid gap-1">
                <span className="eyebrow">Brief ready</span>
                <h3 className="text-3xl font-extrabold">Here’s what we’ll work from.</h3>
              </div>
              <pre className="rounded-xl border bg-muted p-4 font-mono text-[13px] leading-relaxed wrap-break-word whitespace-pre-wrap">
                {summary}
              </pre>
              <p className="text-sm text-muted-foreground">
                Concept preview: the form isn’t connected to the team’s inbox yet, so nothing has been sent.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() =>
                    navigator.clipboard
                      .writeText(summary)
                      .then(() => {
                        setCopied(true)
                        setTimeout(() => setCopied(false), 1800)
                      })
                      .catch(() => {})
                  }
                >
                  {copied ? <Check /> : <Copy />}
                  {copied ? 'Copied' : 'Copy brief'}
                </Button>
                <Button variant="outline" onClick={() => setSent(null)}>
                  Edit
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="gap-0 p-6 shadow-[0_40px_80px_-50px_rgb(146_39_143/0.4)] md:p-9">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6">
                <fieldset className="grid gap-3">
                  <legend className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">What is it?</legend>
                  <Controller
                    control={control}
                    name="types"
                    render={({ field }) => (
                      <ToggleGroup type="multiple" value={field.value} onValueChange={field.onChange} aria-label="Project type">
                        {brief.types.map((t) => (
                          <ToggleGroupItem key={t} value={t}>
                            {t}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    )}
                  />
                  <FieldError message={errors.types?.message} />
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="city">Where</Label>
                    <Controller
                      control={control}
                      name="city"
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id="city">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {brief.cities.map((c) => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="when">When</Label>
                    <Controller
                      control={control}
                      name="when"
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id="when">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {brief.timings.map((c) => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div className="grid gap-3">
                  <Label htmlFor="audience">Expected audience</Label>
                  <output htmlFor="audience" className="font-display text-3xl font-bold tabular-nums">
                    {audienceLabel(audienceIdx)} <small className="font-sans text-sm font-normal text-muted-foreground">people</small>
                  </output>
                  <Controller
                    control={control}
                    name="audienceIdx"
                    render={({ field }) => (
                      <Slider
                        id="audience"
                        min={0}
                        max={brief.audience.length - 1}
                        step={1}
                        value={[field.value]}
                        onValueChange={([v]) => field.onChange(v)}
                        aria-label="Expected audience size"
                      />
                    )}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Your name</Label>
                    <Input id="name" autoComplete="name" placeholder="e.g. Nadia Rahman" aria-invalid={!!errors.name} {...register('name')} />
                    <FieldError message={errors.name?.message} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Work email</Label>
                    <Input id="email" type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} {...register('email')} />
                    <FieldError message={errors.email?.message} />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="goal">The result you need</Label>
                  <Textarea id="goal" placeholder="e.g. 40 qualified distributor meetings at our launch" {...register('goal')} />
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting} className="w-fit">
                  {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
                  Review brief
                </Button>
              </form>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
