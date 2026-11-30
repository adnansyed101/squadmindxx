import { clientNames, sisterConcerns } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'

function LogoTile({ name, logo, dashed }: { name: string; logo?: string; dashed?: boolean }) {
  return (
    <li
      className={`grid min-h-24 place-items-center rounded-2xl border bg-background px-4 py-5 text-center transition-shadow hover:shadow-md ${dashed ? 'border-dashed' : ''}`}
    >
      {logo ? (
        <img src={logo} alt={name} loading="lazy" className="max-h-12 w-auto object-contain grayscale transition hover:grayscale-0" />
      ) : (
        <span className={`font-display text-base font-bold ${dashed ? 'text-muted-foreground/60' : ''}`}>{name}</span>
      )}
    </li>
  )
}

export function Clients() {
  return (
    <section id="clients" className="section-y">
      <div className="container-x grid gap-14">
        <SectionHeading
          eyebrow="Clients"
          title={['Brands and institutions ', 'we’ve built for.']}
          body="A selection of the clients, partners and venues we work with."
        />

        {/* TODO(assets): swap names for logos by adding `logo` imports in lib/content.ts */}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {clientNames.map((n) => (
            <LogoTile key={n} name={n} />
          ))}
        </ul>

        <div className="grid gap-5">
          <p className="eyebrow">Our sister concerns</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {sisterConcerns.map((s) => (
              <LogoTile key={s.name} name={s.name} logo={s.logo} dashed />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
