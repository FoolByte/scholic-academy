'use client'

import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import type { Header } from '@/payload-types'
import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  // State untuk mengontrol visibilitas header kedua
  const [isStickyVisible, setIsStickyVisible] = useState(false)
  // useRef untuk menyimpan posisi scroll sebelumnya tanpa memicu re-render
  const lastScrollY = useRef(0)

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const heroSectionHeight = 600 // Sesuaikan dengan tinggi hero section Anda

      // Jika sudah melewati hero section
      if (currentScrollY > heroSectionHeight) {
        // Jika scroll ke atas (current < last), tampilkan header
        if (currentScrollY < lastScrollY.current) {
          setIsStickyVisible(true)
        }
        // Jika scroll ke bawah, sembunyikan header
        else {
          setIsStickyVisible(false)
        }
      } else {
        // Sembunyikan jika masih berada di area hero section
        setIsStickyVisible(false)
      }

      // Update nilai scroll terakhir
      lastScrollY.current = currentScrollY
    }

    // Gunakan { passive: true } untuk performa scroll yang lebih baik
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      {/* Header Utama (Statis/Absolute di posisi paling atas) */}
      <header
        className="container relative z-20 transition-colors duration-300"
        {...(theme ? { 'data-theme': theme } : {})}
      >
        <div className="py-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo loading="eager" priority="high" />
            <span
              className={`md:text-2xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
            >
              SchoolicAcademy
            </span>
          </Link>
          <HeaderNav data={data} />
        </div>
      </header>

      {/* Header Kedua */}
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-background shadow-md transition-transform duration-300 ease-in-out ${
          isStickyVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="container py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo loading="eager" priority="high" />
            <span className="md:text-2xl font-black text-slate-900 dark:text-white">
              SchoolicAcademy
            </span>
          </Link>
          <HeaderNav data={data} />
        </div>
      </header>
    </>
  )
}
