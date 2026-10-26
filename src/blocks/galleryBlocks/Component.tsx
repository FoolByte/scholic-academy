'use client'

import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import type { GalleryBlock as GalleryBlockProps } from '@/payload-types'
import { Media } from '../../components/Media'

type Props = GalleryBlockProps & {
  className?: string
  enableGutter?: boolean
}

const LARGE = 'sm:col-span-2 sm:row-span-2'
const WIDE = 'sm:col-span-2'

// Fungsi untuk menentukan ukuran grid item berdasarkan index
function getLayout(index: number, total: number, isFiltered: boolean) {
  // Aturan khusus jika filtering aktif
  if (isFiltered) {
    if (total === 1) {
      // Jika hanya 1 item, gunakan ukuran seperti item nomor 1 (LARGE)
      return { span: LARGE, featured: true }
    }
    if (total === 2) {
      // Jika ada 2 item, gunakan ukuran seperti item nomor 3 (Normal Square 1x1)
      return { span: '', featured: false }
    }
  }

  const blockStart = Math.floor(index / 4) * 4
  const remaining = total - blockStart
  const pos = index % 4
  const isEvenBlock = Math.floor(index / 4) % 2 === 0

  if (remaining === 1) return { span: 'sm:col-span-2 lg:col-span-4', featured: true }
  if (remaining === 2) return { span: 'lg:col-span-2', featured: true }
  if (remaining === 3) return { span: pos === 0 ? WIDE : '', featured: pos === 0 }

  const pattern = isEvenBlock ? [LARGE, WIDE, '', ''] : [WIDE, LARGE, '', '']
  const span = pattern[pos]
  return { span, featured: span === LARGE }
}

export const GalleryBlock: React.FC<Props> = (props) => {
  const { galleryItems, className, enableGutter = true } = props
  const [activeFilter, setActiveFilter] = useState<string>('Semua')

  // Cek apakah filter selain 'Semua' sedang aktif
  const isFiltered = activeFilter !== 'Semua'

  // Ambil semua kategori yang unik
  const categories = [
    'Semua',
    ...Array.from(new Set(galleryItems?.map((item) => item.category).filter(Boolean))),
  ] as string[]

  // Filter item berdasarkan kategori aktif
  const filteredItems = galleryItems?.filter((item) => {
    if (!isFiltered) return true
    return item.category === activeFilter
  })

  return (
    <div
      className={cn(
        'py-10',
        {
          container: enableGutter,
        },
        className,
      )}
    >
      {/* FILTER BUTTONS */}
      {categories.length > 1 && (
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === cat
                  ? 'bg-foreground text-background'
                  : 'bg-background text-foreground border border-border hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* GALLERY BENTO GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-60 gap-4">
        {filteredItems?.map((item, index) => {
          const { image, category, title, description, id } = item
          const { span, featured: isLarge } = getLayout(index, filteredItems.length, isFiltered)

          return (
            <article
              key={id || index}
              className={cn(
                'group relative overflow-hidden rounded-3xl bg-muted shadow-sm',
                'transition-all duration-500 hover:shadow-2xl hover:-translate-y-1',
                span,
              )}
            >
              {/* Gambar Background */}
              {image && (
                <div className="absolute inset-0 w-full h-full">
                  <Media
                    resource={image}
                    imgClassName={cn(
                      ' w-full h-full transition-transform duration-700 ease-out group-hover:scale-110',
                    )}
                  />
                </div>
              )}

              {/* Overlay Gradient Hitam Transparan */}
              <div
                className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent
                      opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Badge Kategori */}
              {category && (
                <div
                  className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/30 bg-black/55
                px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md z-10"
                >
                  {category}
                </div>
              )}

              {/* Nomor Urut */}
              <span
                className="absolute top-3 right-5 font-serif text-5xl font-bold text-white/20
                       transition-colors duration-500 group-hover:text-white/50 z-10"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Konten Text */}
              <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                {title && (
                  <h3
                    className={cn(
                      'font-serif font-bold text-white leading-tight drop-shadow-md',
                      isLarge ? 'text-3xl' : 'text-2xl',
                    )}
                  >
                    {title}
                  </h3>
                )}

                {description && (
                  <p
                    className={cn(
                      'mt-2 text-sm leading-relaxed text-white/80 transition-all duration-500',
                      'lg:max-h-0 lg:translate-y-2 lg:opacity-0', // Hidden on normal state desktop
                      'lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100', // Reveal on hover
                      isLarge ? 'line-clamp-3' : 'line-clamp-2',
                    )}
                  >
                    {description}
                  </p>
                )}

                {/* Garis Aksen Bawah */}
                <div className="mt-4 h-0.5 w-8 rounded-full bg-white/60 transition-all duration-500 group-hover:w-20" />
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
