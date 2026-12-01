<script lang="ts" setup>
import { computed, ref } from 'vue'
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
  <div class="flex flex-col gap-4">
    <UiSelect
      aria-label="Preset"
      class="w-40"
      color="secondary"
      :options="options"
      v-model="selectedOption"
      placeholder="Custom"
    />

    <div class="relative grid grid-cols-12 gap-3 h-80">
      <span
        class="absolute w-full top-1.75 h-[calc(100%-38px)]"
        aria-hidden="true"
      >
        <span
          v-for="n in 9"
          :key="n"
          class="block h-px w-full absolute"
          :class="{
            'bg-neutral/50': n !== 5,
            'bg-secondary-strong/50': n === 5,
          }"
          :style="{
            top: `${((n - 1) / 8) * 100}%`,
          }"
        />
      </span>
      <label
        class="flex flex-col items-center"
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
          orientation="vertical"
          show-thumb-label
          @update:modelValue="(value) => onSliderChange(frequency, value!)"
        />

        <span class="text-secondary-strong font-semibold">
          {{ channelLabel(frequency) }}
        </span>
      </label>
    </div>
  </div>
</template>
