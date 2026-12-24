import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const switchStyles = tv({
  defaultVariants: {
    color: 'primary',
    labelPosition: 'before',
  },
  slots: {
    base: 'flex items-center gap-2',
    label: 'text-sm',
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
  },
  variants: {
    color: {
      error: '[--switch-accent:var(--theme-color-error)]',
      info: '[--switch-accent:var(--theme-color-info)]',
      neutral: '[--switch-accent:var(--theme-color-neutral)]',
      primary: '[--switch-accent:var(--theme-color-primary)]',
      secondary: '[--switch-accent:var(--theme-color-secondary)]',
      success: '[--switch-accent:var(--theme-color-success)]',
      warning: '[--switch-accent:var(--theme-color-warning)]',
    },
    labelPosition: {
      after: {
        label: 'order-last',
      },
      before: {
        label: 'order-first',
      },
    },
  },
})

export type SwitchVariantProps = VariantProps<typeof switchStyles>
