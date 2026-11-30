import { tv } from 'tailwind-variants'

export const dialogStyles = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 bg-neutral-softest/80',
    content: [
      'fixed inset-0 z-50 m-auto flex h-fit w-fit flex-col',
      'max-h-[calc(100dvh-2rem)]',
      'max-w-[min(42rem,calc(100%-2rem))] min-w-[min(24rem,calc(100%-2rem))]',
      'rounded-md bg-neutral-soft text-base text-neutral-strongest',
      'shadow-lg outline-hidden',
    ],
    header: [
      'flex shrink-0 items-center justify-between gap-4 px-4 py-3',
      'border-b border-b-neutral/50',
    ],
    title: 'min-w-0 text-lg wrap-break-word',
    description: 'min-h-0 overflow-y-auto p-4',
    footer: 'px-4 py-3 border-t border-t-neutral/50',
  },
  variants: {
    glass: {
      true: {
        overlay: 'bg-neutral-soft/15 backdrop-blur-lg',
        content: 'bg-neutral-soft/60',
      },
    },
  },
})
