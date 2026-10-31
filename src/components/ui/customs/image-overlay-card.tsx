import React from 'react'

import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { BadgeTransparent } from '@/components/ui/customs/badge-transparant'

type Props = {
  image?: React.ComponentProps<typeof Media>['resource']
  title?: string | null
  description?: string | null
  category?: string | null
  number?: number
  featured?: boolean
  className?: string
}

export const ImageOverlayCard: React.FC<Props> = ({
  image,
  title,
  description,
  category,
  number,
  featured = false,
  className,
}) => {
  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-3xl bg-neutral-900 shadow-sm',
        'transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl',
        className,
      )}
    >
      {/* Gambar background */}
      {image && (
        <div className="absolute inset-0 h-full w-full">
          <Media
            resource={image}
            fill
            imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Badge kategori */}
      {category && <BadgeTransparent text={category} />}

      {/* Nomor urut */}
      {number !== undefined && (
        <span className="absolute right-5 top-3 z-10 font-serif text-5xl font-bold text-white/20 transition-colors duration-500 group-hover:text-white/50">
          {String(number).padStart(2, '0')}
        </span>
      )}

      {/* Konten teks */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6">
        {title && (
          <h3
            className={cn(
              'font-serif font-bold leading-tight text-white drop-shadow-md',
              featured ? 'text-3xl' : 'text-2xl',
            )}
          >
            {title}
          </h3>
        )}

        {description && (
          <p
            className={cn(
              'mt-2 text-sm leading-relaxed text-white/80 transition-all duration-500',
              // Desktop: tersembunyi, muncul saat hover
              'lg:max-h-0 lg:translate-y-2 lg:opacity-0',
              'lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100',
              featured ? 'line-clamp-3' : 'line-clamp-2',
            )}
          >
            {description}
          </p>
        )}

        {/* Garis aksen */}
        <div className="mt-4 h-0.5 w-8 rounded-full bg-white/60 transition-all duration-500 group-hover:w-20" />
      </div>
    </article>
  )
}
