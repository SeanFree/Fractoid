<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useAudioStore } from '@/stores/audio'
import { useModalsStore } from '@/stores/modals'
import { useDrawersStore } from '@/stores/drawers'
import UiButton from './ui/button/UiButton.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'
import VolumeControl from './AudioControls/VolumeControl.vue'
import PlaybackControl from './AudioControls/PlaybackControl.vue'
import SkipControl from './AudioControls/SkipControl.vue'
import RepeatControl from './AudioControls/RepeatControl.vue'
import ShuffleControl from './AudioControls/ShuffleControl.vue'
import SeekControl from './AudioControls/SeekControl.vue'

const modals = useModalsStore()
const drawers = useDrawersStore()

const showPlaylist = computed(() => drawers.getVisibility('playlist'))
const showShaderMenu = computed(() => drawers.getVisibility('shaders'))
const showEqModal = computed(() => modals.getVisibility('eq'))
const showAppInfoModal = computed(() => modals.getVisibility('appInfo'))

const audio = useAudioStore()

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
    class="fixed bottom-0 h-auto z-10 bg-neutral-soft/10 backdrop-blur-lg w-screen grid grid-cols-[1fr_2fr_1fr] gap-8"
  >
    <div class="flex items-center p-4 gap-4">
      <UiTooltip>
        <UiButton
          color="primary"
          variant="ghost"
          start-icon="playlist"
          rounded
          @click="drawers.toggleVisibility('playlist')"
        />

        <template #content>Playlist</template>
      </UiTooltip>

      <UiTooltip>
        <UiButton
          color="primary"
          variant="ghost"
          start-icon="controls"
          rounded
          @click="drawers.toggleVisibility('shaders')"
        />

        <template #content>Controls</template>
      </UiTooltip>

      <UiTooltip>
        <UiButton
          color="primary"
          variant="ghost"
          start-icon="equalizer"
          rounded
          @click="modals.toggleVisibility('eq')"
        />

        <template #content>Equalizer</template>
      </UiTooltip>

      <UiTooltip>
        <UiButton
          color="primary"
          variant="ghost"
          start-icon="info"
          rounded
          @click="modals.toggleVisibility('appInfo')"
        />

        <template #content>App Info</template>
      </UiTooltip>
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
