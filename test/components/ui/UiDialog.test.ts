import { enableAutoUnmount, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import UiDialog from '@/components/ui/dialog/UiDialog.vue'

import type { VueWrapper } from '@vue/test-utils'

enableAutoUnmount(afterEach)

describe('UiDialog', () => {
  let wrapper: VueWrapper

  const setup = (
    props: { open?: boolean; description?: string } = {},
    slots: { default?: string; title?: string } = {}
  ) => {
    wrapper = mount(UiDialog, {
      attachTo: document.body,
      props: { title: 'Equalizer', ...props },
      slots: { trigger: '<button id="trigger">Open</button>', ...slots },
    })
  }

  // The dialog is portaled to the body, outside of the wrapper
  const getDialog = () =>
    document.querySelector<HTMLElement>('[role="dialog"]')!

  const getTrigger = () => document.querySelector<HTMLElement>('#trigger')!

  const getReferencedText = (attribute: string) => {
    const id = getDialog().getAttribute(attribute)!

    return document.getElementById(id)?.textContent?.trim()
  }

  const expectOpen = () => vi.waitFor(() => expect(getDialog()).not.toBeNull())

  const expectClosed = () => vi.waitFor(() => expect(getDialog()).toBeNull())

  const openWithTrigger = async () => {
    getTrigger().focus()
    getTrigger().click()

    await expectOpen()
  }

  const pointerDown = async (el: Element) => {
    // Outside interactions are only detected after a tick
    await new Promise((resolve) => setTimeout(resolve))

    el.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, cancelable: true })
    )

    await nextTick()
  }

  describe('opening', () => {
    it('should be closed by default', () => {
      setup()

      expect(getDialog()).toBeNull()
      expect(getTrigger().getAttribute('aria-expanded')).toBe('false')
    })

    it('should open when the trigger is clicked', async () => {
      setup()

      await openWithTrigger()

      expect(getTrigger().getAttribute('aria-expanded')).toBe('true')
      expect(wrapper.emitted('update:open')).toEqual([[true]])
    })

    it('should be open initially when open is true', async () => {
      setup({ open: true })

      await expectOpen()
    })

    it('should follow changes to open', async () => {
      setup()

      await wrapper.setProps({ open: true })
      await expectOpen()

      await wrapper.setProps({ open: false })
      await expectClosed()
    })
  })

  describe('content', () => {
    it('should be named by the title', async () => {
      setup()

      await openWithTrigger()

      expect(getReferencedText('aria-labelledby')).toBe('Equalizer')
    })

    it('should be named by the title slot when provided', async () => {
      setup({}, { title: '<em>Audio equalizer</em>' })

      await openWithTrigger()

      expect(getReferencedText('aria-labelledby')).toBe('Audio equalizer')
    })

    it('should be described by the description', async () => {
      setup({ description: 'Adjust the frequency bands' })

      await openWithTrigger()

      expect(getReferencedText('aria-describedby')).toBe(
        'Adjust the frequency bands'
      )
    })

    it('should render the default slot in place of the description', async () => {
      setup(
        { description: 'Adjust the frequency bands' },
        { default: '<span>Bands</span>' }
      )

      await openWithTrigger()

      expect(getDialog().textContent).toContain('Bands')
      expect(getDialog().textContent).not.toContain(
        'Adjust the frequency bands'
      )
    })
  })

  describe('closing', () => {
    it.each<{ title: string; close: () => void | Promise<void> }>([
      {
        title: 'the close button is clicked',
        close: () => getDialog().querySelector('button')!.click(),
      },
      {
        title: 'Escape is pressed',
        close: () => {
          document.activeElement!.dispatchEvent(
            new KeyboardEvent('keydown', {
              key: 'Escape',
              bubbles: true,
              cancelable: true,
            })
          )
        },
      },
      {
        title: 'pressing outside of the dialog',
        close: () => pointerDown(document.body),
      },
    ])('should close when $title', async ({ close }) => {
      setup()

      await openWithTrigger()
      await close()
      await expectClosed()

      expect(getTrigger().getAttribute('aria-expanded')).toBe('false')
      expect(wrapper.emitted('update:open')).toEqual([[true], [false]])
    })

    it('should stay open when pressing inside of the dialog', async () => {
      setup({}, { default: '<span id="inside">Bands</span>' })

      await openWithTrigger()
      await pointerDown(document.querySelector('#inside')!)

      expect(getDialog()).not.toBeNull()
      expect(wrapper.emitted('update:open')).toEqual([[true]])
    })

    it('should be able to reopen after closing', async () => {
      setup()

      await openWithTrigger()

      getDialog().querySelector('button')!.click()

      await expectClosed()
      await openWithTrigger()
    })
  })

  describe('focus', () => {
    it('should move into the dialog when it opens', async () => {
      setup()

      await openWithTrigger()

      await vi.waitFor(() =>
        expect(getDialog().contains(document.activeElement)).toBe(true)
      )
    })

    it('should return to the trigger when it closes', async () => {
      setup()

      await openWithTrigger()
      await vi.waitFor(() =>
        expect(document.activeElement).not.toBe(getTrigger())
      )

      getDialog().querySelector('button')!.click()

      await vi.waitFor(() => expect(document.activeElement).toBe(getTrigger()))
    })
  })
})
