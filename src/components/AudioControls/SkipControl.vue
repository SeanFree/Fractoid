<script setup lang="ts">
import UiButton from '@/components/ui/button/UiButton.vue'
import { useAudioStore } from '@/stores/audio'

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
    :aria-label="`${direction === 'forward' ? 'Next' : 'Previous'} track`"
    class="text-primary-strong"
    data-keep-popovers
    rounded
    :start-icon="direction === 'forward' ? 'skipNext' : 'skipPrevious'"
    variant="ghost"
    @click="onSkip"
  />
</template>
