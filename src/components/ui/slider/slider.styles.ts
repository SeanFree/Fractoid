import { tv } from 'tailwind-variants'
import type { VariantProps } from 'tailwind-variants'

export const sliderStyles = tv({
  slots: {
    root: 'inline-flex gap-2',
    base: [
      'group flex items-center relative',
      'cursor-pointer touch-none select-none',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    track: 'bg-neutral-soft rounded-full relative grow',
    range: [
      'rounded-full bg-(--slider-thumb-accent) absolute',
      'transition-[inset] duration-300 ease-out',
      'group-data-dragging:transition-none motion-reduce:transition-none',
    ],
    thumb: [
      'group/thumb block size-3.5 cursor-pointer rounded-full relative',
      'bg-(--slider-thumb-accent) focus-visible:focus-ring',
      'transition-[inset] duration-300 ease-out',
      'group-data-dragging:transition-none motion-reduce:transition-none',
    ],
    labels: 'justify-between text-sm',
    labelMin: '',
    labelMax: '',
    labelThumb: [
      'absolute pointer-events-none rounded-md px-2 py-1 -top-8 left-1/2 -translate-x-1/2',
      'bg-neutral-soft text-sm whitespace-nowrap shadow-lg',
      'motion-reduce:transition-none',
      'opacity-0 translate-y-0.5 transition-[opacity,translate] duration-150',
      'group-hover:opacity-100 group-hover:translate-y-0',
      'group-data-dragging:opacity-100 group-data-dragging:translate-y-0',
      'group-focus-visible/thumb:opacity-100 group-focus-visible/thumb:translate-y-0',
    ],
  },
  variants: {
    color: {
      primary: '[--slider-thumb-accent:var(--theme-color-primary-strong)]',
      secondary: '[--slider-thumb-accent:var(--theme-color-secondary-strong)]',
      neutral: '[--slider-thumb-accent:var(--theme-color-neutral-strong)]',
      error: '[--slider-thumb-accent:var(--theme-color-error-strong)]',
      warning: '[--slider-thumb-accent:var(--theme-color-warning-strong)]',
      success: '[--slider-thumb-accent:var(--theme-color-success-strong)]',
      info: '[--slider-thumb-accent:var(--theme-color-info-strong)]',
    },
    orientation: {
      horizontal: {
        base: 'h-6 min-w-32',
        track: 'h-1',
        range: 'h-1',
        labels: 'flex-row',
      },
      vertical: {
        base: 'w-6 min-h-32 flex-col',
        track: 'w-1',
        range: 'w-1',
        labels: 'flex-col-reverse',
      },
    },
    labelPosition: {
      before: {
        labels: 'order-first flex',
      },
      inline: {
        root: 'items-center',
        base: 'grow',
        labels: 'contents',
        labelMin: 'order-first',
        labelMax: 'order-last',
      },
      after: {
        labels: 'order-last flex',
      },
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      labelPosition: ['before', 'after'],
      class: { root: 'flex-col' },
    },
    {
      orientation: 'vertical',
      labelPosition: 'inline',
      class: { root: 'flex-col-reverse' },
    },
  ],
  defaultVariants: {
    color: 'primary',
    labelPosition: 'inline',
    orientation: 'horizontal',
  },
})

export type SliderVariantProps = VariantProps<typeof sliderStyles>
