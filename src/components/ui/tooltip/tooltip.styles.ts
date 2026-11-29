import { tv } from 'tailwind-variants'

export const tooltipStyles = tv({
  slots: {
    content: [
      'rounded-md bg-neutral-soft px-4 py-3 shadow-lg z-50',
      'text-sm leading-none select-none',
      'transition-[opacity,translate] duration-150 ease-out motion-reduce:transition-none',
      'starting:opacity-0',
      'starting:data-[side=top]:translate-y-1',
      'starting:data-[side=right]:-translate-x-1',
      'starting:data-[side=bottom]:-translate-y-1',
      'starting:data-[side=left]:translate-x-1',
    ],
    arrow: 'fill-neutral-soft stroke-neutral-soft',
  },
})
