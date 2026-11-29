import { tv } from 'tailwind-variants'
import type { VariantProps } from 'tailwind-variants'

export const switchStyles = tv({
  slots: {
    base: 'flex items-center gap-2',
    root: [
      'h-6 w-10',
      'rounded-full border border-neutral',
      'data-[state=checked]:bg-(--switch-accent)',
      'data-[state=unchecked]:bg-neutral-soft',
      'cursor-pointer focus-visible:focus-ring',
      'transition-colors duration-150',
    ],
    thumb: [
      'relative left-0.5 block size-4.5',
      'rounded-full bg-neutral-stronger',
      'data-[state=checked]:translate-x-4',
      'transition-[translate] duration-150',
    ],
    label: 'text-sm',
  },
  variants: {
    color: {
      primary: '[--switch-accent:var(--theme-color-primary)]',
      secondary: '[--switch-accent:var(--theme-color-secondary)]',
      neutral: '[--switch-accent:var(--theme-color-neutral)]',
      error: '[--switch-accent:var(--theme-color-error)]',
      warning: '[--switch-accent:var(--theme-color-warning)]',
      success: '[--switch-accent:var(--theme-color-success)]',
      info: '[--switch-accent:var(--theme-color-info)]',
    },
    labelPosition: {
      before: {
        label: 'order-first',
      },
      after: {
        label: 'order-last',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
    labelPosition: 'before',
  },
})

export type SwitchVariantProps = VariantProps<typeof switchStyles>
