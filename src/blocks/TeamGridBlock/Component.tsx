import React from 'react'
import type { TeamGridBlock as TeamGridBlockProps } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { Heading } from '@/components/ui/heading'

type Props = TeamGridBlockProps & {
  className?: string
  enableGutter?: boolean
}

const getInitials = (name?: string | null) =>
  (name ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')

export const TeamGridBlock: React.FC<Props> = ({
  eyebrow,
  title,
  subtitle,
  team,
  className,
  enableGutter = true,
}) => {
  return (
    <section className={cn('pt-15', { container: enableGutter }, className)}>
      <Heading eyebrow={eyebrow} title={title} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team?.map((member, index) => (
          <article
            key={member.id || index}
            tabIndex={0}
            className="group relative isolate flex aspect-3/4 w-full overflow-hidden rounded-3xl bg-muted ring-1 ring-border/60 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {/* Foto full-bleed */}
            {member.image ? (
              <Media
                resource={member.image}
                fill
                imgClassName="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            ) : (
              <div
                aria-hidden
                className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-muted to-muted-foreground/30 font-serif text-5xl font-bold text-foreground/30"
              >
                {getInitials(member.name)}
              </div>
            )}

            {/* Badge */}
            {member.badge && (
              <span className="absolute left-4 top-4 z-20 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {member.badge}
              </span>
            )}

            <div
              className={cn(
                'relative z-10 mx-3 mb-3 mt-auto flex flex-col justify-end rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-xl',
                'transition-transform duration-500 ease-out motion-reduce:transition-none',
                // Mode sheet (perangkat dengan hover)
                '[@media(hover:hover)]:absolute [@media(hover:hover)]:inset-x-0 [@media(hover:hover)]:bottom-0',
                '[@media(hover:hover)]:m-0 [@media(hover:hover)]:rounded-b-none [@media(hover:hover)]:rounded-t-3xl',
                '[@media(hover:hover)]:border-x-0 [@media(hover:hover)]:border-b-0 [@media(hover:hover)]:p-6',
                '[@media(hover:hover)]:translate-y-full',
                '[@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-visible:translate-y-0',
              )}
            >
              <h3 className="font-serif text-xl font-bold leading-tight text-white">
                {member.name}
              </h3>

              {member.qualifications && (
                <p className="mt-1 text-xs font-medium leading-relaxed text-white/80">
                  {member.qualifications}
                </p>
              )}

              {member.description && (
                <p className="mt-3 line-clamp-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-white/80 [@media(hover:hover)]:line-clamp-6">
                  {member.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
