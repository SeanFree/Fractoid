<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
import UiButton from '@/components/ui/button/UiButton.vue'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    :aria-label="`Repeat: ${audio.repeat}`"
    :class="audio.repeat === 'off' ? '' : 'text-primary-strong'"
    data-keep-popovers
    variant="ghost"
    rounded
    :start-icon="audio.repeat === 'one' ? 'repeatOne' : 'repeat'"
    @click="audio.toggleRepeat()"
  />
</template>
