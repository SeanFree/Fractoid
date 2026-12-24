<script setup lang="ts">
import UiSlider from '@/components/ui/slider/UiSlider.vue'
import { useAudioStore } from '@/stores/audio'
import { hhmmss } from '@/utils/strings.ts'

const audio = useAudioStore()

const onTimeSelect = (value: number | undefined) => audio.setCurrentTime(value)
</script>

<template>
  <UiSlider
    id="seek-slider"
    aria-label="Seek"
    data-keep-popovers
    :disabled="audio.loading"
    lazy
    :max="audio.currentTrack?.metadata?.duration ?? 0"
    :min="0"
    :model-value="audio.currentTime"
    show-range-labels
    show-thumb-label
    @update:model-value="onTimeSelect($event)"
  >
    <template #minLabel>{{ hhmmss(audio.currentTime) }}</template>
    <template #maxLabel="{ value }">{{ hhmmss(value) }}</template>
    <template #thumbLabel="{ value }">{{ hhmmss(value) }}</template>
  </UiSlider>
</template>
