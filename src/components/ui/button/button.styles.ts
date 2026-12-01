import { tv } from 'tailwind-variants'

import type { VariantProps } from 'tailwind-variants'

export const buttonStyles = tv({
  base: [
    'inline-flex items-center justify-center',
    'px-(--button-px) py-(--button-py)',
    'font-medium text-neutral-strongest',
    'cursor-pointer focus-visible:focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    color: {
      primary: [
        '[--button-layer:var(--theme-color-primary-softer)]',
        '[--button-surface:var(--theme-color-primary-soft)]',
        '[--button-accent:var(--theme-color-primary-stronger)]',
        '[--button-border:var(--theme-color-primary-strong)]',
      ],
      secondary: [
        '[--button-layer:var(--theme-color-secondary-softer)]',
        '[--button-surface:var(--theme-color-secondary-soft)]',
        '[--button-accent:var(--theme-color-secondary-stronger)]',
        '[--button-border:var(--theme-color-secondary-strong)]',
      ],
      neutral: [
        '[--button-layer:var(--theme-color-neutral-softer)]',
        '[--button-surface:var(--theme-color-neutral-soft)]',
        '[--button-accent:var(--theme-color-neutral-stronger)]',
        '[--button-border:var(--theme-color-neutral-strong)]',
      ],
      error: [
        '[--button-layer:var(--theme-color-error-softer)]',
        '[--button-surface:var(--theme-color-error-soft)]',
        '[--button-accent:var(--theme-color-error-stronger)]',
        '[--button-border:var(--theme-color-error-strong)]',
      ],
      success: [
        '[--button-layer:var(--theme-color-success-softer)]',
        '[--button-surface:var(--theme-color-success-soft)]',
        '[--button-accent:var(--theme-color-success-stronger)]',
        '[--button-border:var(--theme-color-success-strong)]',
      ],
      warning: [
        '[--button-layer:var(--theme-color-warning-softer)]',
        '[--button-surface:var(--theme-color-warning-soft)]',
        '[--button-accent:var(--theme-color-warning-stronger)]',
        '[--button-border:var(--theme-color-warning-strong)]',
      ],
      info: [
        '[--button-layer:var(--theme-color-info-softer)]',
        '[--button-surface:var(--theme-color-info-soft)]',
        '[--button-accent:var(--theme-color-info-stronger)]',
        '[--button-border:var(--theme-color-info-strong)]',
      ],
    },
    rounded: {
      true: 'rounded-full',
      false: 'rounded-md',
    },
    size: {
      sm: '[--button-px:--spacing(2)] [--button-py:--spacing(1.5)] gap-1 text-sm/4',
      md: '[--button-px:--spacing(3)] [--button-py:--spacing(2)] gap-1.5 text-base/5',
      lg: '[--button-px:--spacing(4)] [--button-py:--spacing(3)] gap-2 text-lg/6',
    },
    startIcon: {
      true: 'ps-(--button-py)',
    },
    endIcon: {
      true: 'pe-(--button-py)',
    },
    variant: {
      solid:
        'bg-(--button-surface) state-layer-(color:--button-layer) motion-safe:active:scale-98',
      outline:
        'inset-ring-2 inset-ring-(color:--button-border) state-layer-(color:--button-surface) motion-safe:active:scale-98',
      ghost:
        'text-(--button-accent) state-layer-(color:--button-surface) motion-safe:active:scale-98',
      link: 'text-(--button-accent) underline-offset-2 hover:underline active:no-underline',
    },
    glass: {
      true: 'bg-(--button-surface)/35 backdrop-blur-lg',
    },
  },
  defaultVariants: {
    color: 'primary',
    rounded: false,
    size: 'md',
    variant: 'solid',
  },
})

export type ButtonVariantProps = VariantProps<typeof buttonStyles>
