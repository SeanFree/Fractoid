import { tv } from 'tailwind-variants'

export const dialogStyles = tv({
  slots: {
    content: [
      'fixed inset-0 z-50 m-auto flex size-fit flex-col',
      'max-h-[calc(100dvh-2rem)]',
      'max-w-[min(42rem,calc(100%-2rem))] min-w-[min(24rem,calc(100%-2rem))]',
      'rounded-md text-base text-neutral-strongest',
      'shadow-lg outline-hidden',
      'motion-safe:animate-fade-scale-in',
      'motion-safe:data-[state=closed]:animate-fade-scale-out',
    ],
    description: 'min-h-0 overflow-y-auto p-5',
    footer: 'border-t border-t-neutral/50 p-5',
    header: [
      'flex shrink-0 items-center justify-between gap-4 p-5',
      'border-b border-b-neutral/50',
    ],
    overlay: [
      'fixed inset-0 z-50 bg-neutral-softest/80',
      'motion-safe:animate-fade-in',
      'motion-safe:data-[state=closed]:animate-fade-out',
    ],
    title: 'min-w-0 text-lg wrap-break-word',
  },
  variants: {
    glass: {
      false: {
        content: 'bg-neutral-soft',
      },
      true: {
        content: 'glass-60',
        overlay: 'bg-neutral-soft/15 backdrop-blur-lg',
      },
    },
  },
})
