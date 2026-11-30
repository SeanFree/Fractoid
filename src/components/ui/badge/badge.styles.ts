import { tv } from 'tailwind-variants'
import type { VariantProps } from 'tailwind-variants'

export const badgeStyles = tv({
  base: 'px-1 py-0.5 text-sm border border-(--badge-accent) bg-(--badge-surface)',
  variants: {
    color: {
      primary: [
        '[--badge-accent:var(--theme-color-primary)]',
        '[--badge-surface:var(--theme-color-primary-soft)]',
      ],
      secondary: [
        '[--badge-accent:var(--theme-color-secondary)]',
        '[--badge-surface:var(--theme-color-secondary-soft)]',
      ],
      neutral: [
        '[--badge-accent:var(--theme-color-neutral)]',
        '[--badge-surface:var(--theme-color-neutral-soft)]',
      ],
      error: [
        '[--badge-accent:var(--theme-color-error)]',
        '[--badge-surface:var(--theme-color-error-soft)]',
      ],
      warning: [
        '[--badge-accent:var(--theme-color-warning)]',
        '[--badge-surface:var(--theme-color-warning-soft)]',
      ],
      success: [
        '[--badge-accent:var(--theme-color-success)]',
        '[--badge-surface:var(--theme-color-success-soft)]',
      ],
      info: [
        '[--badge-accent:var(--theme-color-info)]',
        '[--badge-surface:var(--theme-color-info-soft)]',
      ],
    },
    rounded: {
      true: 'rounded-full',
      false: 'rounded-md',
    },
  },
  defaultVariants: {
    color: 'primary',
    rounded: false,
  },
})

export type BadgeVariantProps = VariantProps<typeof badgeStyles>
