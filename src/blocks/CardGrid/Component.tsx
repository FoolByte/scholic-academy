'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import type { CardGridBlock as CardGridBlockProps } from '@/payload-types'
import { IconMap } from '@/config/icons'

type Props = CardGridBlockProps & {
  className?: string
  enableGutter?: boolean
}

export const CardGridBlock: React.FC<Props> = (props) => {
  const { cards, className, enableGutter = true } = props

  return (
    <div
      className={cn(
        'relative z-10 -mt-24 hidden md:block',
        {
          container: enableGutter,
        },
        className,
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards?.map((card, index) => {
          const { icon, title, description, id } = card

          // Ambil komponen Ikon dari IconMap berdasarkan string value dari Payload
          const IconComponent = icon ? IconMap[icon] : null

          return (
            <article
              key={id || index}
              className={cn(
                'group relative flex flex-col p-5 rounded-3xl bg-background border border-border/50 shadow-sm',
                'transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:bg-background',
              )}
            >
              {/* Icon Container */}
              {IconComponent && (
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <IconComponent className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                </div>
              )}

              {/* Title */}
              {title && (
                <h3 className="mb-3 font-serif text-xl font-bold tracking-tight text-foreground">
                  {title}
                </h3>
              )}

              {/* Description */}
              {description && (
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              )}

              {/* Aksen visual kecil di bawah (Opsional, agar mirip dengan gallery) */}
              <div className="mt-auto pt-6">
                <div className="h-0.5 w-8 rounded-full bg-border transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
