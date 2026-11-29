import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import UiButton from '@/components/ui/button/UiButton.vue'

import type { IconName } from '@/components/ui/icon/icons'

describe('UiButton', () => {
  describe('content', () => {
    it('should render the default slot', () => {
      const wrapper = mount(UiButton, { slots: { default: 'Play' } })

      expect(wrapper.text()).toBe('Play')
    })

    it('should be named by aria-label when it only has an icon', () => {
      const wrapper = mount(UiButton, {
        props: { startIcon: 'close' },
        attrs: { 'aria-label': 'Close' },
      })

      expect(wrapper.text()).toBe('')
      expect(wrapper.find('svg').exists()).toBe(true)
      expect(wrapper.get('button').attributes('aria-label')).toBe('Close')
    })
  })

  describe('icons', () => {
    it.each<{
      title: string
      props: { startIcon?: IconName; endIcon?: IconName }
      expected: string[]
    }>([
      { title: 'no icons by default', props: {}, expected: ['span'] },
      {
        title: 'startIcon before the content',
        props: { startIcon: 'play' },
        expected: ['svg', 'span'],
      },
      {
        title: 'endIcon after the content',
        props: { endIcon: 'caretDown' },
        expected: ['span', 'svg'],
      },
      {
        title: 'both icons around the content',
        props: { startIcon: 'play', endIcon: 'caretDown' },
        expected: ['svg', 'span', 'svg'],
      },
    ])('should render $title', ({ props, expected }) => {
      const wrapper = mount(UiButton, {
        props,
        slots: { default: '<span>Play</span>' },
      })

      const children = Array.from(wrapper.get('button').element.children)

      expect(children.map((el) => el.tagName.toLowerCase())).toEqual(expected)
    })

    it('should hide icons from assistive technology', () => {
      const wrapper = mount(UiButton, {
        props: { startIcon: 'play', endIcon: 'caretDown' },
      })

      const hidden = wrapper
        .findAll('svg')
        .map((svg) => svg.attributes('aria-hidden'))

      expect(hidden).toEqual(['true', 'true'])
    })

    it('should update the icon when it changes', async () => {
      const wrapper = mount(UiButton, { props: { startIcon: 'play' } })
      const playIcon = wrapper.get('svg').html()

      await wrapper.setProps({ startIcon: 'pause' })

      expect(wrapper.findAll('svg')).toHaveLength(1)
      expect(wrapper.get('svg').html()).not.toBe(playIcon)
    })
  })

  describe('interaction', () => {
    it('should call the click listener once per click', () => {
      const onClick = vi.fn()
      const wrapper = mount(UiButton, { attrs: { onClick } })

      wrapper.get('button').element.click()

      expect(onClick).toHaveBeenCalledOnce()
    })

    it('should not call the click listener when disabled', () => {
      const onClick = vi.fn()
      const wrapper = mount(UiButton, { attrs: { disabled: true, onClick } })

      wrapper.get('button').element.click()

      expect(onClick).not.toHaveBeenCalled()
    })

    it('should not submit a form by default', () => {
      const onSubmit = vi.fn((e: Event) => e.preventDefault())

      const wrapper = mount(
        {
          components: { UiButton },
          setup: () => ({ onSubmit }),
          template: '<form @submit="onSubmit"><UiButton /></form>',
        },
        { attachTo: document.body }
      )

      wrapper.get('button').element.click()
      wrapper.unmount()

      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('should submit a form when its type is submit', () => {
      const onSubmit = vi.fn((e: Event) => e.preventDefault())

      const wrapper = mount(
        {
          components: { UiButton },
          setup: () => ({ onSubmit }),
          template:
            '<form @submit="onSubmit"><UiButton type="submit" /></form>',
        },
        { attachTo: document.body }
      )

      wrapper.get('button').element.click()
      wrapper.unmount()

      expect(onSubmit).toHaveBeenCalledOnce()
    })
  })
})
