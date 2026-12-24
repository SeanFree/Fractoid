import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const badgeStyles = tv({
  base: `border border-(--badge-accent) bg-(--badge-surface) px-1 py-0.5
  text-sm`,
  defaultVariants: {
    color: 'primary',
    rounded: false,
  },
  variants: {
    color: {
      error: [
        '[--badge-accent:var(--theme-color-error)]',
        '[--badge-surface:var(--theme-color-error-soft)]',
      ],
      info: [
        '[--badge-accent:var(--theme-color-info)]',
        '[--badge-surface:var(--theme-color-info-soft)]',
      ],
      neutral: [
        '[--badge-accent:var(--theme-color-neutral)]',
        '[--badge-surface:var(--theme-color-neutral-soft)]',
      ],
      primary: [
        '[--badge-accent:var(--theme-color-primary)]',
        '[--badge-surface:var(--theme-color-primary-soft)]',
      ],
      secondary: [
        '[--badge-accent:var(--theme-color-secondary)]',
        '[--badge-surface:var(--theme-color-secondary-soft)]',
      ],
      success: [
        '[--badge-accent:var(--theme-color-success)]',
        '[--badge-surface:var(--theme-color-success-soft)]',
      ],
      warning: [
        '[--badge-accent:var(--theme-color-warning)]',
        '[--badge-surface:var(--theme-color-warning-soft)]',
      ],
    },
    rounded: {
      false: 'rounded-md',
      true: 'rounded-full',
    },
  },
})

export type BadgeVariantProps = VariantProps<typeof badgeStyles>
