import { ArrowUp } from 'lucide-react'

import logo from '@/assets/logo.png'
import { company, nav } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-x grid gap-12 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="grid content-start gap-4">
            <img src={logo} alt="SquadMind" width={166} height={30} className="h-8 w-auto" />
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
              Event, exhibition and marketing agency. Dhaka, Bangladesh — working across Asia, Africa and the Middle East.
            </p>
          </div>
          <nav aria-label="Footer" className="grid content-start gap-2 text-sm">
            <p className="eyebrow mb-1">Explore</p>
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="w-fit text-muted-foreground hover:text-primary">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="grid content-start gap-2 text-sm">
            <p className="eyebrow mb-1">Follow</p>
            {company.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="w-fit text-muted-foreground hover:text-primary">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <img src={logo} alt="" aria-hidden width={1384} height={250} className="w-full opacity-[0.07] select-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground">
          <small>© {new Date().getFullYear()} {company.legal} · Dhaka, Bangladesh</small>
          <a href="#top" className="inline-flex items-center gap-1.5 font-semibold hover:text-primary">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
