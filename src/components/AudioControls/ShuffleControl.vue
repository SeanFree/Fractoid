<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import UiButton from '@/components/ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    aria-label="Shuffle"
    :aria-pressed="audio.isShuffled"
    :class="audio.isShuffled ? 'text-primary-strong' : ''"
    data-keep-popovers
    variant="ghost"
    rounded
    start-icon="shuffle"
    @click="audio.toggleShuffle()"
  />
</template>
