<script setup lang="ts">
import { useAudioStore } from '@/stores/audio.ts'
import UiButton from '../ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    class="text-primary-strong"
    variant="ghost"
    rounded
    size="lg"
    :start-icon="audio.playing ? 'pause' : 'play'"
    @click="audio.togglePlayback()"
  />
</template>
