<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import { hhmmss } from '@/utils/strings.ts'
import UiSlider from '../ui/slider/UiSlider.vue'

const audio = useAudioStore()

const onTimeSelect = (value: number | undefined) =>
  audio.setCurrentTime(value as number)
</script>

<template>
  <UiSlider
    :aria-label="`Seek Time - Current: ${audio.currentTime}`"
    show-labels
    :disabled="audio.loading"
    :min="0"
    :max="audio.currentTrack?.metadata?.duration ?? 0"
    :modelValue="audio.currentTime"
    @update:modelValue="onTimeSelect($event)"
  >
    <template #minLabel="{ value }">{{ hhmmss(value) }}</template>
    <template #maxLabel="{ value }">{{ hhmmss(value) }}</template>
  </UiSlider>
</template>
