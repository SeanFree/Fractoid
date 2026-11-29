<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import UiButton from '../ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    variant="ghost"
    rounded
    :start-icon="audio.repeat === 'one' ? 'repeatOne' : 'repeat'"
    @click="audio.toggleRepeat()"
  />
</template>
