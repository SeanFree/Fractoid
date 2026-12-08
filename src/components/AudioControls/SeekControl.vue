<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import { hhmmss } from '@/utils/strings.ts'
import UiSlider from '@/components/ui/slider/UiSlider.vue'

const audio = useAudioStore()

const onTimeSelect = (value: number | undefined) =>
  audio.setCurrentTime(value as number)
</script>

<template>
  <UiSlider
    aria-label="Seek"
    data-keep-popovers
    show-range-labels
    show-thumb-label
    id="seek-slider"
    :disabled="audio.loading"
    lazy
    :min="0"
    :max="audio.currentTrack?.metadata?.duration ?? 0"
    :modelValue="audio.currentTime"
    @update:modelValue="onTimeSelect($event)"
  >
    <template #minLabel>{{ hhmmss(audio.currentTime) }}</template>
    <template #maxLabel="{ value }">{{ hhmmss(value) }}</template>
    <template #thumbLabel="{ value }">{{ hhmmss(value) }}</template>
  </UiSlider>
</template>
