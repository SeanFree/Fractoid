import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const selectStyles = tv({
  defaultVariants: {
    color: 'primary',
  },
  slots: {
    base: 'rounded-md text-base/5 text-neutral-strongest',
    content: [
      `max-h-(--reka-select-content-available-height)
      min-w-(--reka-select-trigger-width)`,
      'z-50 overflow-hidden shadow-lg',
      'bg-neutral-soft/60 backdrop-blur-lg',
    ],
    icon: [
      'text-(--select-accent)',
      `transition-transform group-data-[state=open]:rotate-180
      motion-reduce:transition-none`,
    ],
    item: [
      'flex items-center rounded-sm py-1.5 ps-2 pe-8',
      `state-layer-(color:--select-accent) cursor-pointer outline-hidden
      select-none`,
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    itemIndicator: 'absolute right-2 text-(--select-accent)',
    itemText: 'truncate',
    trigger: [
      'group inline-flex h-8 min-w-32 items-center justify-between gap-2 px-3',
      'state-layer-neutral-soft inset-ring-2 inset-ring-neutral',
      'cursor-pointer data-placeholder:text-neutral',
      'focus-visible:focus-ring data-[state=open]:focus-ring',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    value: 'truncate',
    viewport: 'p-1',
  },
  variants: {
    color: {
      error: '[--select-accent:var(--theme-color-error-strong)]',
      info: '[--select-accent:var(--theme-color-info-strong)]',
      neutral: '[--select-accent:var(--theme-color-neutral-strong)]',
      primary: '[--select-accent:var(--theme-color-primary-strong)]',
      secondary: '[--select-accent:var(--theme-color-secondary-strong)]',
      success: '[--select-accent:var(--theme-color-success-strong)]',
      warning: '[--select-accent:var(--theme-color-warning-strong)]',
    },
  },
})

export type SelectVariantProps = VariantProps<typeof selectStyles>
