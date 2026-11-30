<script lang="ts" setup>
import { onMounted, useTemplateRef } from 'vue'
import { useAudioStore } from '@/stores/audio'
import UiButton from './ui/button/UiButton.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'
import VolumeControl from './AudioControls/VolumeControl.vue'
import PlaybackControl from './AudioControls/PlaybackControl.vue'
import SkipControl from './AudioControls/SkipControl.vue'
import RepeatControl from './AudioControls/RepeatControl.vue'
import ShuffleControl from './AudioControls/ShuffleControl.vue'
import SeekControl from './AudioControls/SeekControl.vue'
import EqualizerPopover from './EqualizerPopover.vue'
import PlaylistPopover from './PlaylistPopover.vue'

const audio = useAudioStore()

const parent = useTemplateRef<HTMLElement>('parent')

onMounted(() => {
  navigator.mediaSession.setActionHandler('play', () => {
    audio.play()
  })
  navigator.mediaSession.setActionHandler('pause', () => {
    audio.pause()
  })
  navigator.mediaSession.setActionHandler('nexttrack', () => {
    audio.skipNext()
  })
  navigator.mediaSession.setActionHandler('previoustrack', () => {
    audio.skipPrevious()
  })
})
</script>

<template>
  <section
    aria-label="App Controls"
    ref="parent"
    class="fixed bottom-0 h-auto z-10 glass glass-edge-y w-screen grid grid-cols-[1fr_2fr_1fr] gap-8"
  >
    <div class="flex items-center p-4 gap-4">
      <PlaylistPopover :reference="parent" />

      <UiTooltip content="Controls" side="top">
        <UiButton
          color="primary"
          variant="ghost"
          start-icon="controls"
          rounded
        />
      </UiTooltip>

      <EqualizerPopover :reference="parent" />
    </div>

    <div class="flex flex-col p-4 gap-2 items-center">
      <div class="flex items-center gap-4">
        <RepeatControl />
        <SkipControl direction="backward" />
        <PlaybackControl />
        <SkipControl direction="forward" />
        <ShuffleControl />
      </div>

      <SeekControl class="w-full max-w-200" />
    </div>

    <VolumeControl class="justify-self-end" />
  </section>
</template>
