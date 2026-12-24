<script setup lang="ts">
import UiButton from '@/components/ui/button/UiButton.vue'
import { useAudioStore } from '@/stores/audio.ts'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    :aria-label="`${audio.playing ? 'Pause' : 'Play'}`"
    class="text-primary-strong"
    data-keep-popovers
    rounded
    size="lg"
    :start-icon="audio.playing ? 'pause' : 'play'"
    variant="ghost"
    @click="audio.togglePlayback()"
  />
</template>
