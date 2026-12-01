<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import { GRAPHIC_EQ_FREQUENCIES, GRAPHIC_EQ_FLAT } from '@/consts'
import { useAudioStore } from '@/stores/audio'
import UiSelect from './ui/select/UiSelect.vue'
import UiSlider from './ui/slider/UiSlider.vue'

import type {
  GraphicEqFrequency,
  GraphicEqPreset,
  GraphicEqPresetName,
  UiSelectOption,
} from '@/types'

type EqSelectOption = UiSelectOption<GraphicEqPresetName>

const audio = useAudioStore()

const model = ref<GraphicEqPreset>(
  audio.controller?.eqPreset || { ...GRAPHIC_EQ_FLAT }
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
  <div class="flex flex-col gap-2 md:gap-4 scroll-area p-1 max-md:pr-5">
    <UiSelect
      aria-label="Preset"
      class="w-40 shrink-0"
      color="secondary"
      :options="options"
      v-model="selectedOption"
      placeholder="Custom"
    />

    <div
      class="relative flex flex-col md:grid md:grid-cols-12 gap-2 lg:gap-4 md:h-80"
    >
      <span
        class="absolute max-md:inset-y-0 max-md:left-15.75 max-md:right-1.75 md:w-full md:top-1.75 md:h-[calc(100%-38px)]"
        aria-hidden="true"
      >
        <span
          v-for="n in 9"
          :key="n"
          class="absolute max-md:w-px max-md:h-full md:h-px md:w-full"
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
        class="flex flex-row-reverse md:flex-col items-center"
        v-for="frequency in GRAPHIC_EQ_FREQUENCIES"
        :key="frequency"
      >
        <UiSlider
          class="grow"
          color="secondary"
          :id="`${frequency}-slider`"
          allow-scroll
          :modelValue="model[frequency]"
          :min="-12"
          :max="12"
          :step="0.25"
          :origin="0"
          :orientation="isMediumScreen ? 'vertical' : 'horizontal'"
          show-thumb-label
          @update:modelValue="(value) => onSliderChange(frequency, value!)"
        />

        <span
          class="text-secondary-strong font-normal max-md:w-14 max-md:shrink-0"
        >
          {{ channelLabel(frequency) }}
        </span>
      </label>
    </div>
  </div>
</template>
