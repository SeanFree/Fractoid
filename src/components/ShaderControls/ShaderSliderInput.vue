<script setup lang="ts">
import { computed } from 'vue'

import type { AudioChannelID } from '@/types/audio'
import type { ShaderControlSlider } from '@/types/shaders.ts'

import UiSelect from '@/components/ui/select/UiSelect.vue'
import UiSlider from '@/components/ui/slider/UiSlider.vue'
import { AUDIO_CHANNEL_OPTIONS } from '@/consts/shader-controls'
import { useShadersStore } from '@/stores/shaders'

const { control } = defineProps<{
  control: ShaderControlSlider
  id: string
}>()

const shaders = useShadersStore()

const decimals = computed(() => `${control.step}`.split('.')[1]?.length ?? 0)

const value = computed({
  get: () => shaders.getControlValue(control),
  set: (next: number) => shaders.setControlValue(control, next),
})

const channel = computed({
  get: () => control.channel ?? null,
  set: (next: AudioChannelID | null) =>
    shaders.setControlChannel(control, next ?? undefined),
})
</script>

<template>
  <UiSlider
    :id
    v-model="value"
    :class="{ 'pointer-events-none': control.channel !== undefined }"
    color="secondary"
    :max="control.max"
    :min="control.min"
    :origin="control.origin"
    show-range-labels
    show-thumb-label
    :step="control.step"
  >
    <template #thumbLabel>{{ value.toFixed(decimals) }}</template>
  </UiSlider>

  <label v-if="!control.disableAttach">
    <span class="mb-1 block text-xs">Attach to</span>
    <UiSelect
      v-model="channel"
      :aria-label="`Attach ${control.label} to`"
      class="w-full"
      :options="AUDIO_CHANNEL_OPTIONS"
    />
  </label>
</template>
