<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import UiButton from '../ui/button/UiButton.vue'

const { direction } = defineProps<{
  direction: 'forward' | 'backward'
}>()

const audio = useAudioStore()

const onSkip = () => {
  if (direction === 'forward') audio.skipNext()
  else audio.skipPrevious()
}
</script>

<template>
  <UiButton
    variant="ghost"
    rounded
    :start-icon="direction === 'forward' ? 'skipNext' : 'skipPrevious'"
    @click="onSkip"
  />
</template>
