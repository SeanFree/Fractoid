import { tv } from 'tailwind-variants'

export const tooltipStyles = tv({
  slots: {
    content: [
      'rounded-md bg-neutral-soft px-4 py-3 shadow-lg z-50',
      'text-sm leading-none select-none',
      'data-[side=top]:[--slide-y:0.25rem]',
      'data-[side=right]:[--slide-x:-0.25rem]',
      'data-[side=bottom]:[--slide-y:-0.25rem]',
      'data-[side=left]:[--slide-x:0.25rem]',
      'motion-safe:animate-fade-slide-in',
      'motion-safe:data-[state=closed]:animate-fade-slide-out',
    ],
    arrow: 'fill-neutral-soft stroke-neutral-soft',
  },
})
