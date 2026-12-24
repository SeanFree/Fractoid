<script setup lang="ts">
import UiButton from '@/components/ui/button/UiButton.vue'
import { useAudioStore } from '@/stores/audio'

const audio = useAudioStore()
</script>

<template>
  <UiButton
    :aria-label="`Repeat: ${audio.repeat}`"
    :class="audio.repeat === 'off' ? '' : 'text-primary-strong'"
    data-keep-popovers
    rounded
    :start-icon="audio.repeat === 'one' ? 'repeatOne' : 'repeat'"
    variant="ghost"
    @click="audio.toggleRepeat()"
  />
</template>
