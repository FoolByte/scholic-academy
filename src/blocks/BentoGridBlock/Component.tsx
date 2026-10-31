import React from 'react'

import type { BentoGridBlock as BentoGridBlockProps } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Heading } from '@/components/ui/heading'
import { ImageOverlayCard } from '@/components/ui/customs/image-overlay-card'
import { IconMap } from '@/config/icons'
import { Card, CardContent } from '@/components/ui/card'

type Props = BentoGridBlockProps & {
  className?: string
  enableGutter?: boolean
}

// Tailwind butuh class lengkap (tidak boleh dirangkai dinamis)
const colSpanClass: Record<string, string> = {
  '3': 'lg:col-span-3',
  '4': 'lg:col-span-4',
  '5': 'lg:col-span-5',
  '6': 'lg:col-span-6',
  '7': 'lg:col-span-7',
  '8': 'lg:col-span-8',
  '9': 'lg:col-span-9',
  '12': 'lg:col-span-12',
}

const rowSpanClass: Record<string, string> = {
  '1': 'lg:row-span-1',
  '2': 'lg:row-span-2',
  '3': 'lg:row-span-3',
  '4': 'lg:row-span-4',
}

const minHeightClass: Record<string, string> = {
  landscape: 'min-h-64',
  video: 'min-h-56',
  wide: 'min-h-48',
  square: 'min-h-80',
  fill: 'min-h-72',
}

export const BentoGridBlock: React.FC<Props> = ({
  eyebrow,
  title,
  subtitle,
  cards,
  denseFlow,
  className,
  enableGutter = true,
}) => {
  return (
    <section className={cn('pt-15', { container: enableGutter }, className)}>
      <Heading eyebrow={eyebrow} title={title} subtitle={subtitle} />

      <div
        className={cn('grid grid-cols-1 gap-5 lg:grid-cols-12 lg:auto-rows-[minmax(15rem,auto)]', {
          'lg:grid-flow-dense': denseFlow,
        })}
      >
        {cards?.map((card, index) => {
          const spanClasses = cn(
            colSpanClass[card.colSpan ?? '6'],
            rowSpanClass[card.rowSpan ?? '1'],
          )

          /* ───────── List card ───────── */
          if (card.type === 'list') {
            return (
              <Card key={card.id || index} className={cn(spanClasses, 'bg-background')}>
                {card.listTitle && (
                  <h3 className="mb-4 font-serif text-lg font-bold leading-tight">
                    {card.listTitle}
                  </h3>
                )}
                <CardContent>
                  <ul className="divide-y divide-border/60">
                    {card.items?.map((item, i) => {
                      const Icon = item.icon ? IconMap[item.icon] : null

                      return (
                        <li key={item.id || i} className="py-4 first:pt-5 last:pb-0">
                          <div className="flex items-center gap-2">
                            {Icon && (
                              <Icon aria-hidden className="size-4 shrink-0 text-foreground" />
                            )}
                            <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                          </div>
                          {item.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </CardContent>
              </Card>
            )
          }

          /* ───────── Item card ───────── */
          if (card.type === 'item') {
            const Icon = card.icon ? IconMap[card.icon] : null

            return (
              <Card
                key={card.id || index}
                className={cn(
                  'rounded-3xl border-border/60 bg-background p-0 shadow-sm',
                  'transition-all duration-300 ease-out will-change-transform',
                  'hover:-translate-y-2 hover:shadow-xl hover:border-border/80',
                  spanClasses,
                )}
              >
                <CardContent className="flex flex-col gap-3 px-7 mt-5">
                  {Icon && (
                    <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-secondary transition-colors duration-300 group-hover:bg-primary/20">
                      <Icon aria-hidden className="size-5" />
                    </div>
                  )}

                  <h3 className="text-xl font-bold leading-snug">{card.title}</h3>

                  {card.description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          }

          /* ───────── Image card ───────── */
          return (
            <ImageOverlayCard
              key={card.id || index}
              image={card.image}
              title={card.title}
              description={card.description}
              featured={Number(card.rowSpan ?? 1) > 1}
              className={cn(minHeightClass[card.imageAspect ?? 'landscape'], spanClasses)}
            />
          )
        })}
      </div>
    </section>
  )
}
