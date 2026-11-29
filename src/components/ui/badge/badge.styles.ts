import { tv } from 'tailwind-variants'
import type { VariantProps } from 'tailwind-variants'

export const badgeStyles = tv({
  base: 'px-1 py-0.5 text-sm border border-(--badge-accent) bg-(--badge-surface)',
  variants: {
    color: {
      primary: [
        '[--badge-accent:var(--theme-color-primary-soft)]',
        '[--badge-surface:var(--theme-color-primary-softer)]',
      ],
      secondary: [
        '[--badge-accent:var(--theme-color-secondary-soft)]',
        '[--badge-surface:var(--theme-color-secondary-softer)]',
      ],
      neutral: [
        '[--badge-accent:var(--theme-color-neutral-soft)]',
        '[--badge-surface:var(--theme-color-neutral-softer)]',
      ],
      error: [
        '[--badge-accent:var(--theme-color-error-soft)]',
        '[--badge-surface:var(--theme-color-error-softer)]',
      ],
      warning: [
        '[--badge-accent:var(--theme-color-warning-soft)]',
        '[--badge-surface:var(--theme-color-warning-softer)]',
      ],
      success: [
        '[--badge-accent:var(--theme-color-success-soft)]',
        '[--badge-surface:var(--theme-color-success-softer)]',
      ],
      info: [
        '[--badge-accent:var(--theme-color-info-soft)]',
        '[--badge-surface:var(--theme-color-info-softer)]',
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
