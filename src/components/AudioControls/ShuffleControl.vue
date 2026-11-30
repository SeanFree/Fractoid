<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import UiButton from '../ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    :class="audio.isShuffled ? 'text-primary-strong' : ''"
    variant="ghost"
    rounded
    start-icon="shuffle"
    @click="audio.toggleShuffle()"
  />
</template>
