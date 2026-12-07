<script setup lang="ts">
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import { AUDIO_CHANNEL_OPTIONS } from '@/consts/shader-controls'
import UiSelect from '@/components/ui/select/UiSelect.vue'
import UiSlider from '@/components/ui/slider/UiSlider.vue'

import type { AudioChannelID } from '@/types/audio'
import type { ShaderControlSlider } from '@/types/shaders.ts'

const { control } = defineProps<{
  id: string
  control: ShaderControlSlider
}>()

const shaders = useShadersStore()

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

<script setup lang="ts"></script>

<template>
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
</template>
