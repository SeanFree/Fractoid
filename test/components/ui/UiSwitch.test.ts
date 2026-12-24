import type { VueWrapper } from '@vue/test-utils'

import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import UiSwitch from '@/components/ui/switch/UiSwitch.vue'

enableAutoUnmount(afterEach)

describe('UiSwitch', () => {
  let wrapper: VueWrapper

  const setup = (props: { modelValue?: boolean } = {}) => {
    wrapper = mount(UiSwitch, {
      attachTo: document.body,
      props: { id: 'hue', label: 'Time update hue', ...props },
    })
  }

  const getSwitch = () => wrapper.get<HTMLButtonElement>('[role="switch"]')

  const isChecked = () => getSwitch().attributes('aria-checked') === 'true'

  describe('label', () => {
    it('should name the switch', () => {
      setup()

      const labels = Array.from(getSwitch().element.labels)

      expect(labels.map((el) => el.textContent)).toEqual(['Time update hue'])
    })
  })

  describe('value', () => {
    it('should be off by default', () => {
      setup()

      expect(isChecked()).toBe(false)
    })

    it.each([{ modelValue: true }, { modelValue: false }])(
      'should reflect a model value of $modelValue',
      ({ modelValue }) => {
        setup({ modelValue })

        expect(isChecked()).toBe(modelValue)
      }
    )

    it('should follow changes to the model value', async () => {
      setup({ modelValue: false })

      await wrapper.setProps({ modelValue: true })
      expect(isChecked()).toBe(true)

      await wrapper.setProps({ modelValue: false })
      expect(isChecked()).toBe(false)
    })
  })

  describe('toggling', () => {
    it.each<{ title: string; toggle: () => void }>([
      {
        title: 'the switch is clicked',
        toggle: () => getSwitch().element.click(),
      },
      {
        title: 'the label is clicked',
        toggle: () => wrapper.get<HTMLLabelElement>('label').element.click(),
      },
      {
        title: 'Enter is pressed',
        toggle: () => {
          getSwitch().element.dispatchEvent(
            new KeyboardEvent('keydown', {
              bubbles: true,
              cancelable: true,
              key: 'Enter',
            })
          )
        },
      },
    ])('should turn on and off when $title', async ({ toggle }) => {
      setup()

      toggle()
      await nextTick()
      expect(isChecked()).toBe(true)

      toggle()
      await nextTick()
      expect(isChecked()).toBe(false)

      expect(wrapper.emitted('update:modelValue')).toEqual([[true], [false]])
    })
  })

  describe('in a form', () => {
    it.each([
      { expected: ['on'], modelValue: true },
      { expected: [], modelValue: false },
    ])(
      'should submit $expected when its value is $modelValue',
      async ({ expected, modelValue }) => {
        const form = mount(
          {
            components: { UiSwitch },
            setup: () => ({ modelValue }),
            template: `
              <form>
                <UiSwitch
                  id="hue"
                  label="Time Update Hue"
                  name="hue"
                  :model-value="modelValue"
                />
              </form>
            `,
          },
          { attachTo: document.body }
        )

        await nextTick()

        const data = new FormData(form.get<HTMLFormElement>('form').element)

        expect(data.getAll('hue')).toEqual(expected)
      }
    )
  })
})
