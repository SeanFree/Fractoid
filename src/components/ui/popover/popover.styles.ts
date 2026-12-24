import { tv } from 'tailwind-variants'

export const popoverStyles = tv({
  slots: {
    arrow: 'fill-neutral-soft stroke-neutral-soft',
    close: 'absolute top-2 right-2',
    content: [
      'relative z-50 rounded-md p-4',
      'text-base text-neutral-strongest',
      'shadow-lg outline-hidden',
      'data-[side=top]:[--slide-y:0.25rem]',
      'data-[side=right]:[--slide-x:-0.25rem]',
      'data-[side=bottom]:[--slide-y:-0.25rem]',
      'data-[side=left]:[--slide-x:0.25rem]',
      'motion-safe:animate-fade-slide-in',
      'motion-safe:data-[state=closed]:animate-fade-slide-out',
    ],
  },
  variants: {
    glass: {
      false: {
        content: 'bg-neutral-soft',
      },
      true: {
        arrow: 'fill-neutral-soft/10 stroke-none',
        content: 'glass',
      },
    },
  },
})
