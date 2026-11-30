import { useEffect, useState } from 'react'
import { ArrowRight, Menu } from 'lucide-react'

import logo from '@/assets/logo.png'
import { nav } from '@/lib/content'
import { cn } from '#/lib/utils' 
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-xl transition-colors',
        scrolled && 'border-border',
      )}
    >
      <div className="container-x flex h-16 items-center gap-6">
        <a href="#top" aria-label="SquadMind — home" className="shrink-0">
          <img src={logo} alt="SquadMind" width={166} height={30} className="h-7 w-auto md:h-7.5" />
        </a>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="ml-auto lg:ml-2">
          <a href="#contact">
            Start a brief <ArrowRight />
          </a>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-mr-2 size-10 lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Jump to a section of the page</SheetDescription>
            <nav aria-label="Mobile" className="grid">
              {nav.map((n) => (
                <SheetClose asChild key={n.href}>
                  <a href={n.href} className="border-b py-4 font-display text-2xl font-bold">
                    {n.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
