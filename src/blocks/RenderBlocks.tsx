import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { GalleryBlock } from './galleryBlocks/Component'
import { CardGridBlock } from './CardGrid/Component'
import { TeamGridBlock } from './TeamGridBlock/Component'
import { BentoGridBlock } from './BentoGridBlock/Component'
import { BlockAnimationWrapper } from './BlockAnimationWrapper'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  galleryBlock: GalleryBlock,
  cardGrid: CardGridBlock,
  teamGridBlock: TeamGridBlock,
  bentoGridBlock: BentoGridBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <BlockAnimationWrapper key={index} index={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </BlockAnimationWrapper>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
