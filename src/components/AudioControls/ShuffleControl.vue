<script setup lang="ts">
import UiButton from '@/components/ui/button/UiButton.vue'
import { useAudioStore } from '@/stores/audio'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    aria-label="Shuffle"
    :aria-pressed="audio.isShuffled"
    :class="audio.isShuffled ? 'text-primary-strong' : ''"
    data-keep-popovers
    rounded
    start-icon="shuffle"
    variant="ghost"
    @click="audio.toggleShuffle()"
  />
</template>
