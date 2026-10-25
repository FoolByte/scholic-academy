import React from 'react'
import { cn } from '@/utilities/ui'
import type { GalleryBlock as GalleryBlockProps } from '@/payload-types'
import { Media } from '../../components/Media'

type Props = GalleryBlockProps & {
  className?: string
  enableGutter?: boolean
}

export const GalleryBlock: React.FC<Props> = (props) => {
  const { galleryItems, className, enableGutter = true } = props

  return (
    <div
      className={cn(
        '', // Jarak vertikal untuk blok galeri
        {
          container: enableGutter,
        },
        className,
      )}
    >
      {/* Wrapper Grid: 1 kolom di HP, 2 di Tablet, 3 di Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryItems?.map((item, index) => {
          const { image, category, title, description } = item

          return (
            <div
              key={index}
              className="group flex flex-col border border-border rounded-[0.8rem] overflow-hidden bg-card"
            >
              <div className="relative w-full aspect-video overflow-hidden">
                {image && (
                  <Media
                    imgClassName="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    resource={image}
                  />
                )}
              </div>

              <div className="p-6 flex flex-col gap-2 grow">
                {category && (
                  <span className="text-sm font-semibold tracking-wider text-primary uppercase">
                    {category}
                  </span>
                )}
                {title && <h3 className="text-xl font-bold text-foreground">{title}</h3>}
                {description && (
                  <p className="text-base text-muted-foreground mt-1 line-clamp-3">{description}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
