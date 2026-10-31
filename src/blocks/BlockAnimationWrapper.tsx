'use client'

import React from 'react'
import { ScrollReveal } from '@/components/animations'

interface BlockAnimationWrapperProps {
  children: React.ReactNode
  index: number
}

/**
 * Client component wrapper untuk animasi blocks
 * Digunakan oleh RenderBlocks (server component) untuk membungkus setiap block
 */
export const BlockAnimationWrapper: React.FC<BlockAnimationWrapperProps> = ({
  children,
  index,
}) => {
  return (
    <ScrollReveal direction="up" delay={index * 0.1} duration={0.6} once={true}>
      <div className="mt-6">{children}</div>
    </ScrollReveal>
  )
}
