<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Slot } from 'vue'
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import { sliderStyles } from './slider.styles'

import type { UiColor } from '@/types'
import type { SliderVariantProps } from './slider.styles'

const {
  ariaLabel,
  ariaLabelledby,
  color = 'primary',
  disabled = false,
  min = 0,
  max = 10,
  step = 1,
  orientation = 'horizontal',
  labelPosition = 'inline',
} = defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  color?: UiColor
  disabled?: boolean
  id: string
  min?: number
  max?: number
  step?: number
  orientation?: SliderVariantProps['orientation']
  showRangeLabels?: boolean
  showThumbLabel?: boolean
  labelPosition?: SliderVariantProps['labelPosition']
}>()

defineSlots<{
  minLabel?: Slot<{ value: number }>
  maxLabel?: Slot<{ value: number }>
  thumbLabel?: Slot<{ value: number | undefined }>
}>()

const styles = computed(() =>
  sliderStyles({ color, labelPosition, orientation })
)

const isDragging = ref(false)

const model = defineModel<number>()
</script>

<template>
  <div :class="styles.root()">
    <SliderRoot
      :class="styles.base()"
      :data-dragging="isDragging || undefined"
      :disabled
      :max
      :min
      :orientation
      :step
      :model-value="[model ?? min]"
      @pointerdown="isDragging = true"
      @lostpointercapture="isDragging = false"
      @update:model-value="model = $event?.[0]"
    >
      <SliderTrack :class="styles.track()">
        <SliderRange :class="styles.range()" />
      </SliderTrack>
      <SliderThumb
        :aria-label="ariaLabel"
        :aria-labelledby="ariaLabelledby"
        as="button"
        type="button"
        :id
        :disabled
        :class="styles.thumb()"
      >
        <span :class="styles.labelThumb()" v-if="showThumbLabel">
          <slot name="thumbLabel" :value="model">{{ model ?? min }}</slot>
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
