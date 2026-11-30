import { cn } from '@/lib/utils'

/** Eyebrow + headline where the middle segment gets the serif-italic accent. */
export function SectionHeading({
  eyebrow,
  title,
  body,
  className,
  as: Tag = 'h2',
}: {
  eyebrow: string
  /** [before, accent, after?] */
  title: string[]
  body?: string
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('grid max-w-3xl gap-4', className)}>
      <span className="eyebrow">{eyebrow}</span>
      <Tag className="text-4xl leading-[1.02] font-extrabold md:text-6xl">
        {title[0]}
        <em className="accent-serif inline-block">{title[1]}</em>
        {title[2]}
      </Tag>
      {body && <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground md:text-lg">{body}</p>}
    </div>
  )
}
