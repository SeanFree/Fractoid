<script setup lang="ts">
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import { AUDIO_CHANNEL_OPTIONS } from '@/consts/shader-controls'
import UiSelect from '../ui/select/UiSelect.vue'
import UiSlider from '../ui/slider/UiSlider.vue'

import type { ShaderControlState } from '@/stores/shaders'
import type { AudioChannelID } from '@/types'

const { control } = defineProps<{
  control: ShaderControlState
}>()

const shaders = useShadersStore()

const id = computed(() => `${control.uniformName}-${control.index ?? 0}`)
const decimals = computed(() => `${control.step}`.split('.')[1]?.length ?? 0)

const value = computed({
  get: () => shaders.getControlValue(control),
  set: (value: number) => shaders.setControlValue(control, value),
})

const channel = computed({
  get: () => control.channel ?? null,
  set: (value: AudioChannelID | null) =>
    shaders.setControlChannel(control, value ?? undefined),
})
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="id">{{ control.label }}</label>

    <UiSlider
      :id
      v-model="value"
      :class="{ 'pointer-events-none': control.channel !== undefined }"
      color="secondary"
      :min="control.min"
      :max="control.max"
      :step="control.step"
      :origin="control.origin"
      show-range-labels
      show-thumb-label
    >
      <template #thumbLabel>{{ value.toFixed(decimals) }}</template>
    </UiSlider>

    <label v-if="!control.disableAttach">
      <span class="text-xs block mb-1">Attach to</span>
      <UiSelect
        v-model="channel"
        class="w-full"
        :aria-label="`Attach ${control.label} to`"
        :options="AUDIO_CHANNEL_OPTIONS"
      />
    </label>
  </div>
</template>
