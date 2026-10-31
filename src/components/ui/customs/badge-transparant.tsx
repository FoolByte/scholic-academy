import { cva, type VariantProps } from 'class-variance-authority'
import { Badge } from '../badge'

const badgeTransparentVariants = cva(
  'absolute top-4 left-4 z-10 flex items-center border-white/30 bg-black/55 font-medium backdrop-blur-md hover:bg-black/55',
  {
    variants: {
      size: {
        default: 'px-3 py-1.5',
        sm: 'px-2 py-1 text-xs',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

type BadgeTransparentProps = VariantProps<typeof badgeTransparentVariants> & {
  text: string
}

export const BadgeTransparent = ({ text, size }: BadgeTransparentProps) => {
  return <Badge className={badgeTransparentVariants({ size })}>{text}</Badge>
}
