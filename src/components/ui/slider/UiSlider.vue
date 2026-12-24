<script setup lang="ts">
import type { Slot } from 'vue'

import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import { computed, ref } from 'vue'

import type { UiColor } from '@/types'

import { clamp, MAX, MIN } from '@/utils'

import type { SliderVariantProps } from './slider.styles'

import { sliderStyles } from './slider.styles'

const {
  allowScroll = false,
  ariaLabel,
  ariaLabelledby,
  color = 'primary',
  disabled = false,
  labelPosition = 'inline',
  lazy = false,
  max = 10,
  min = 0,
  orientation = 'horizontal',
  origin,
  step = 1,
} = defineProps<{
  allowScroll?: boolean
  ariaLabel?: string
  ariaLabelledby?: string
  color?: UiColor
  disabled?: boolean
  id: string
  labelPosition?: SliderVariantProps['labelPosition']
  lazy?: boolean
  max?: number
  min?: number
  orientation?: SliderVariantProps['orientation']
  origin?: number
  showRangeLabels?: boolean
  showThumbLabel?: boolean
  step?: number
}>()

defineSlots<{
  maxLabel?: Slot<{ value: number }>
  minLabel?: Slot<{ value: number }>
  thumbLabel?: Slot<{ value: number }>
}>()

const styles = computed(() =>
  sliderStyles({ color, labelPosition, orientation }),
)

const isDragging = ref(false)

const model = defineModel<number>()
const draft = ref<number>()
const value = computed(() => draft.value ?? model.value ?? min)

const toPercent = (n: number) =>
  (100 * (clamp(n, min, max) - min)) / (max - min)

const rangeStyle = computed(() => {
  if (origin === undefined) return undefined

  const originPercent = toPercent(origin)
  const valuePercent = toPercent(value.value)

  const start = `${MIN(originPercent, valuePercent)}%`
  const end = `${100 - MAX(originPercent, valuePercent)}%`

  return orientation === 'vertical'
    ? { bottom: start, top: end }
    : { left: start, right: end }
})

const onUpdate = (values: number[] | undefined) => {
  if (lazy && isDragging.value) draft.value = values?.[0]
  else model.value = values?.[0]
}

const onDragEnd = () => {
  isDragging.value = false

  if (draft.value === undefined) return

  model.value = draft.value
  draft.value = undefined
}

const onWheel = (event: WheelEvent) => {
  if (!allowScroll) return

  event.preventDefault()

  const direction = event.deltaY < 0 ? 1 : -1
  const delta = (model.value ?? 0) + step * direction

  model.value = clamp(Number(delta.toFixed(10)), min, max)
}
</script>

<template>
  <div :class="styles.root()">
    <SliderRoot
      :class="styles.base()"
      :data-dragging="isDragging || undefined"
      :disabled
      :max
      :min
      :model-value="[value]"
      :orientation
      :step
      @lostpointercapture="onDragEnd"
      @pointerdown.capture="isDragging = true"
      @update:model-value="onUpdate"
      @wheel="onWheel"
    >
      <SliderTrack :class="styles.track()">
        <SliderRange :class="styles.range()" :style="rangeStyle" />
      </SliderTrack>
      <SliderThumb
        :id
        :aria-label="ariaLabel"
        :aria-labelledby="ariaLabelledby"
        as="button"
        :class="styles.thumb()"
        :disabled
        type="button"
      >
        <span v-if="showThumbLabel" :class="styles.labelThumb()">
          <slot name="thumbLabel" :value>{{ value }}</slot>
        </span>
      </SliderThumb>
    </SliderRoot>
    <div v-if="showRangeLabels" aria-hidden="true" :class="styles.labels()">
      <span :class="styles.labelMin()">
        <slot name="minLabel" :value="min">{{ min }}</slot>
      </span>
      <span :class="styles.labelMax()">
        <slot name="maxLabel" :value="max">{{ max }}</slot>
      </span>
    </div>
  </div>
</template>
