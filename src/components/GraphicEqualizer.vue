<script lang="ts" setup>
import { useMediaQuery } from '@vueuse/core'
import { computed, ref } from 'vue'

import type {
  GraphicEqFrequency,
  GraphicEqPreset,
  GraphicEqPresetName,
  UiSelectOption,
} from '@/types'

import { GRAPHIC_EQ_FREQUENCIES, GRAPHIC_EQ_FLAT } from '@/consts'
import { useAudioStore } from '@/stores/audio'

import UiSelect from './ui/select/UiSelect.vue'
import UiSlider from './ui/slider/UiSlider.vue'

type EqSelectOption = UiSelectOption<GraphicEqPresetName>

const audio = useAudioStore()

const model = ref<GraphicEqPreset>(
  audio.controller?.eqPreset || { ...GRAPHIC_EQ_FLAT },
)

const options: EqSelectOption[] = [
  {
    label: 'Flat',
    value: 'flat',
  },
  {
    label: 'Acoustic',
    value: 'acoustic',
  },
  {
    label: 'Electronic',
    value: 'electronic',
  },
  {
    label: 'Latin',
    value: 'latin',
  },
  {
    label: 'Piano',
    value: 'piano',
  },
  {
    label: 'Pop',
    value: 'pop',
  },
  {
    label: 'Rock',
    value: 'rock',
  },
  {
    label: 'Bass Boost',
    value: 'bass',
  },
]

const isMediumScreen = useMediaQuery('(min-width: 48rem)')

const selectedOption = computed({
  get() {
    return audio.controller?.eqPresetName ?? 'custom'
  },
  set(value: string) {
    audio.controller!.eqPresetName = value
    model.value = audio.controller!.eqPreset
  },
})

const onSliderChange = (frequency: GraphicEqFrequency, value: number) => {
  audio.controller?.setChannelGain(frequency, value)
  audio.controller!.eqPresetName = 'custom'
  model.value[frequency] = value!
}

const channelLabel = (value: number) => {
  const isKHz = value >= 1000
  const unit = `${isKHz ? 'k' : ''}Hz`

  return `${value / (isKHz ? 1000 : 1)}${unit}`
}
</script>

<template>
  <div class="flex scroll-area flex-col gap-2 p-1 max-md:pr-5 md:gap-4">
    <UiSelect
      v-model="selectedOption"
      aria-label="Preset"
      class="w-40 shrink-0"
      color="secondary"
      :options="options"
      placeholder="Custom"
    />

    <div
      class="relative flex flex-col gap-2 md:grid md:h-80 md:grid-cols-12
        lg:gap-4"
    >
      <span
        aria-hidden="true"
        class="absolute max-md:inset-y-0 max-md:right-1.75 max-md:left-15.75
          md:top-1.75 md:h-[calc(100%-38px)] md:w-full"
      >
        <span
          v-for="n in 9"
          :key="n"
          class="absolute max-md:h-full max-md:w-px md:h-px md:w-full"
          :class="{
            'bg-neutral/50': n !== 5,
            'bg-secondary-strong/50': n === 5,
          }"
          :style="{
            [isMediumScreen ? 'top' : 'left']: `${((n - 1) / 8) * 100}%`,
          }"
        />
      </span>
      <label
        v-for="frequency in GRAPHIC_EQ_FREQUENCIES"
        :key="frequency"
        class="flex flex-row-reverse items-center md:flex-col"
      >
        <UiSlider
          :id="`${frequency}-slider`"
          allow-scroll
          class="grow"
          color="secondary"
          :max="12"
          :min="-12"
          :model-value="model[frequency]"
          :orientation="isMediumScreen ? 'vertical' : 'horizontal'"
          :origin="0"
          show-thumb-label
          :step="0.25"
          @update:model-value="(value) => onSliderChange(frequency, value!)"
        />

        <span
          class="font-normal text-secondary-strong max-md:w-14 max-md:shrink-0"
        >
          {{ channelLabel(frequency) }}
        </span>
      </label>
    </div>
  </div>
</template>
