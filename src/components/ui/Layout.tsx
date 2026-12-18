import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionHeader({
  index,
  kicker,
  meta,
  title,
  lede,
  tone = 'light',
  className,
  children,
}: {
  index: string
  kicker: string
  meta?: string
  title: ReactNode
  lede?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  children?: ReactNode
}) {
  const dark = tone === 'dark'
  return (
    <header className={cn('relative', dark && 'on-dark text-cream', className)}>
      <div
        className={cn(
          'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t pt-4',
          dark ? 'border-cream/20' : 'border-ink/20',
        )}
      >
        <div className="flex items-baseline gap-3">
          <span className={cn('label', dark ? 'text-sand' : 'text-soil')}>{index}</span>
          <span className={cn('h-px w-7', dark ? 'bg-cream/30' : 'bg-ink/25')} aria-hidden />
          <span className={cn('label', dark ? 'text-cream/80' : 'text-ink/70')}>{kicker}</span>
        </div>
        {meta && (
          <span className={cn('label hidden sm:block', dark ? 'text-cream/35' : 'text-ink/40')}>
            {meta}
          </span>
        )}
      </div>

      <div className="mt-9 grid grid-cols-12 gap-x-6 gap-y-8 sm:mt-12">
        <h2 className="col-span-12 text-display-lg lg:col-span-8">{title}</h2>
        {lede && (
          <div
            className={cn(
              'col-span-12 max-w-prose self-end text-[15px] leading-relaxed lg:col-span-4 lg:pl-2',
              dark ? 'text-cream/65' : 'text-ink/65',
            )}
          >
            {lede}
          </div>
        )}
      </div>
      {children}
    </header>
  )
}

export function Figure({
  number,
  title,
  caption,
  children,
  tone = 'light',
  className,
  bare = false,
}: {
  number?: string
  title?: string
  caption?: ReactNode
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  bare?: boolean
}) {
  const dark = tone === 'dark'
  return (
    <figure className={cn('relative', className, dark && 'on-dark text-cream')}>
      {(number || title) && (
        <figcaption
          className={cn(
            'mb-3 flex items-baseline justify-between gap-4 border-t pt-3',
            dark ? 'border-cream/20' : 'border-ink/20',
          )}
        >
          <span className={cn('label', dark ? 'text-sand' : 'text-soil')}>
            {number ? `Fig. ${number}` : ''} {title ? <span className={dark ? 'text-cream/70' : 'text-ink/60'}>— {title}</span> : null}
          </span>
          <span className={cn('label hidden sm:block', dark ? 'text-cream/30' : 'text-ink/35')}>
            Earth Explorer
          </span>
        </figcaption>
      )}
      <div className={cn(!bare && 'overflow-hidden')}>{children}</div>
      {caption && (
        <div
          className={cn(
            'mt-3 flex gap-3 border-t pt-3 text-[12px] leading-relaxed',
            dark ? 'border-cream/15 text-cream/50' : 'border-ink/15 text-ink/55',
          )}
        >
          <span className={cn('label shrink-0 pt-0.5', dark ? 'text-sand/70' : 'text-soil/80')}>Note</span>
          <div className="max-w-prose">{caption}</div>
        </div>
      )}
    </figure>
  )
}

export function ToolFrame({
  id,
  number,
  title,
  instruction,
  children,
  footnote,
  tone = 'light',
  actions,
}: {
  id?: string
  number?: string
  title: string
  instruction?: ReactNode
  children: ReactNode
  footnote?: ReactNode
  tone?: 'light' | 'dark'
  actions?: ReactNode
}) {
  const dark = tone === 'dark'
  return (
    <section
      id={id}
      className={cn(
        'relative border',
        dark ? 'on-dark border-cream/15 bg-forest text-cream' : 'border-ink/15 bg-white/45 text-ink',
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-start justify-between gap-4 border-b px-5 py-4 sm:px-7',
          dark ? 'border-cream/15' : 'border-ink/12',
        )}
      >
        <div>
          <div className={cn('label', dark ? 'text-sand' : 'text-soil')}>
            {number ? `${number} / ` : ''}INTERACTIVE
          </div>
          <h3 className="mt-1.5 text-[22px] leading-tight sm:text-[26px]">{title}</h3>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {instruction && (
        <div
          className={cn(
            'border-b px-5 py-3 text-[13px] leading-relaxed sm:px-7',
            dark ? 'border-cream/10 text-cream/60' : 'border-ink/10 text-ink/60',
          )}
        >
          {instruction}
        </div>
      )}
      <div className="p-5 sm:p-7">{children}</div>
      {footnote && (
        <div
          className={cn(
            'border-t px-5 py-3 text-[11px] leading-relaxed sm:px-7',
            dark ? 'border-cream/10 text-cream/40' : 'border-ink/10 text-ink/45',
          )}
        >
          {footnote}
        </div>
      )}
    </section>
  )
}

export function ScrollCue({ label = 'Scroll to descend', tone = 'dark' }: { label?: string; tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className={cn('flex items-center gap-3', dark ? 'text-cream/55' : 'text-ink/50')}>
      <span className="relative flex h-9 w-[18px] items-start justify-center rounded-full border border-[color:color-mix(in_srgb,currentColor_40%,transparent)] pt-1.5">
        <span className="h-2 w-[2px] animate-scrollLine rounded-full bg-current" />
      </span>
      <span className="label">{label}</span>
    </div>
  )
}

export function KeyValue({
  label,
  value,
  tone = 'light',
  className,
}: {
  label: string
  value: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('flex flex-col gap-1 border-t pt-2.5', dark ? 'border-cream/20' : 'border-ink/15', className)}>
      <span className={cn('label', dark ? 'text-cream/40' : 'text-ink/45')}>{label}</span>
      <span className={cn('text-[13.5px] leading-snug', dark ? 'text-cream/85' : 'text-ink/85')}>{value}</span>
    </div>
  )
}

export function Rule({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  return <div className={cn('h-px w-full', tone === 'dark' ? 'bg-cream/15' : 'bg-ink/12', className)} />
}
