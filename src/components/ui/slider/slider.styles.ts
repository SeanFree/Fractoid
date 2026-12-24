import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const sliderStyles = tv({
  compoundVariants: [
    {
      class: { root: 'flex-col' },
      labelPosition: ['before', 'after'],
      orientation: 'horizontal',
    },
    {
      class: { root: 'flex-col-reverse' },
      labelPosition: 'inline',
      orientation: 'vertical',
    },
  ],
  defaultVariants: {
    color: 'primary',
    labelPosition: 'inline',
    orientation: 'horizontal',
  },
  slots: {
    base: [
      'group relative flex items-center',
      'cursor-pointer touch-none select-none',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    labelMax: '',
    labelMin: '',
    labels: 'justify-between text-sm',
    labelThumb: [
      `pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md
      px-2 py-1`,
      'bg-neutral-soft text-sm whitespace-nowrap shadow-lg',
      'motion-reduce:transition-none',
      'translate-y-0.5 opacity-0 transition-[opacity,translate] duration-150',
      'group-hover:translate-y-0 group-hover:opacity-100',
      'group-data-dragging:translate-y-0 group-data-dragging:opacity-100',
      `group-focus-visible/thumb:translate-y-0
      group-focus-visible/thumb:opacity-100`,
    ],
    range: [
      'absolute rounded-full bg-(--slider-thumb-accent)',
      'transition-[inset] duration-300 ease-out',
      'group-data-dragging:transition-none motion-reduce:transition-none',
    ],
    root: 'inline-flex gap-2',
    thumb: [
      'group/thumb relative block size-3.5 cursor-pointer rounded-full',
      'bg-(--slider-thumb-accent) focus-visible:focus-ring',
      'transition-[inset] duration-300 ease-out',
      'group-data-dragging:transition-none motion-reduce:transition-none',
    ],
    track: 'relative grow rounded-full bg-neutral-soft',
  },
  variants: {
    color: {
      error: '[--slider-thumb-accent:var(--theme-color-error-strong)]',
      info: '[--slider-thumb-accent:var(--theme-color-info-strong)]',
      neutral: '[--slider-thumb-accent:var(--theme-color-neutral-strong)]',
      primary: '[--slider-thumb-accent:var(--theme-color-primary-strong)]',
      secondary: '[--slider-thumb-accent:var(--theme-color-secondary-strong)]',
      success: '[--slider-thumb-accent:var(--theme-color-success-strong)]',
      warning: '[--slider-thumb-accent:var(--theme-color-warning-strong)]',
    },
    labelPosition: {
      after: {
        labels: 'order-last flex',
      },
      before: {
        labels: 'order-first flex',
      },
      inline: {
        base: 'grow',
        labelMax: 'order-last',
        labelMin: 'order-first',
        labels: 'contents',
        root: 'items-center',
      },
    },
    orientation: {
      horizontal: {
        base: 'h-6 min-w-32',
        labels: 'flex-row',
        range: 'h-1',
        track: 'h-1',
      },
      vertical: {
        base: 'min-h-32 w-6 flex-col',
        labels: 'flex-col-reverse',
        range: 'w-1',
        track: 'w-1',
      },
    },
  },
})

export type SliderVariantProps = VariantProps<typeof sliderStyles>
