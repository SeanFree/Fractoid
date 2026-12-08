<script setup lang="ts">
import { useAudioStore } from '@/stores/audio.ts'
import UiButton from '@/components/ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    :aria-label="`${audio.playing ? 'Pause' : 'Play'}`"
    class="text-primary-strong"
    data-keep-popovers
    variant="ghost"
    rounded
    size="lg"
    :start-icon="audio.playing ? 'pause' : 'play'"
    @click="audio.togglePlayback()"
  />
</template>
