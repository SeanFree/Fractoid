import { tv } from 'tailwind-variants'

export const collapsibleStyles = tv({
  slots: {
    trigger: [
      'group flex w-full items-center justify-between gap-2 rounded-md p-2',
      'text-left font-medium text-neutral-strongest',
      'cursor-pointer state-layer-neutral-soft focus-visible:focus-ring',
    ],
    content: [
      'motion-safe:animate-collapsible-open',
      'motion-safe:data-[state=closed]:animate-collapsible-close',
    ],
    icon: [
      'text-primary-strong transition-transform motion-reduce:transition-none',
      'group-data-[state=open]:rotate-180',
    ],
  },
})
