import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const iconStyles = tv({
  base: 'shrink-0',
  defaultVariants: {
    size: 'md',
  },
  variants: {
    size: {
      lg: 'size-6',
      md: 'size-5',
      sm: 'size-4',
    },
  },
})

export type IconVariantProps = VariantProps<typeof iconStyles>
