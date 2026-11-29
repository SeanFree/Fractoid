import { tv } from 'tailwind-variants'
import type { VariantProps } from 'tailwind-variants'

export const selectStyles = tv({
  slots: {
    base: 'rounded-md text-base/5 text-neutral-strongest',
    trigger: [
      'group inline-flex h-8 min-w-32 items-center justify-between gap-2 px-3',
      'inset-ring-2 inset-ring-neutral state-layer-neutral-soft',
      'cursor-pointer data-placeholder:text-neutral',
      'focus-visible:focus-ring data-[state=open]:focus-ring',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    value: 'truncate',
    icon: [
      'text-(--select-accent)',
      'transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none',
    ],
    content: [
      'max-h-(--reka-select-content-available-height) min-w-(--reka-select-trigger-width)',
      'z-50 overflow-hidden shadow-lg',
      'bg-neutral-soft/60 backdrop-blur-lg',
    ],
    viewport: 'p-1',
    item: [
      'flex items-center rounded-sm py-1.5 ps-2 pe-8',
      'cursor-pointer select-none outline-hidden state-layer-(color:--select-accent)',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    itemText: 'truncate',
    itemIndicator: 'absolute right-2 text-(--select-accent)',
  },
  variants: {
    color: {
      primary: '[--select-accent:var(--theme-color-primary-strong)]',
      secondary: '[--select-accent:var(--theme-color-secondary-strong)]',
      neutral: '[--select-accent:var(--theme-color-neutral-strong)]',
      error: '[--select-accent:var(--theme-color-error-strong)]',
      success: '[--select-accent:var(--theme-color-success-strong)]',
      warning: '[--select-accent:var(--theme-color-warning-strong)]',
      info: '[--select-accent:var(--theme-color-info-strong)]',
    },
  },
  defaultVariants: {
    color: 'primary',
  },
})

export type SelectVariantProps = VariantProps<typeof selectStyles>
