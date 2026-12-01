import { tv } from 'tailwind-variants'

export const dialogStyles = tv({
  slots: {
    overlay: [
      'fixed inset-0 z-50 bg-neutral-softest/80',
      'motion-safe:animate-fade-in',
      'motion-safe:data-[state=closed]:animate-fade-out',
    ],
    content: [
      'fixed inset-0 z-50 m-auto flex h-fit w-fit flex-col',
      'max-h-[calc(100dvh-2rem)]',
      'max-w-[min(42rem,calc(100%-2rem))] min-w-[min(24rem,calc(100%-2rem))]',
      'rounded-md text-base text-neutral-strongest',
      'shadow-lg outline-hidden',
      'motion-safe:animate-fade-scale-in',
      'motion-safe:data-[state=closed]:animate-fade-scale-out',
    ],
    header: [
      'flex shrink-0 items-center justify-between gap-4 p-5',
      'border-b border-b-neutral/50',
    ],
    title: 'min-w-0 text-lg wrap-break-word',
    description: 'min-h-0 overflow-y-auto p-5',
    footer: 'p-5 border-t border-t-neutral/50',
  },
  variants: {
    glass: {
      true: {
        overlay: 'bg-neutral-soft/15 backdrop-blur-lg',
        content: 'glass-60',
      },
      false: {
        content: 'bg-neutral-soft',
      },
    },
  },
})
