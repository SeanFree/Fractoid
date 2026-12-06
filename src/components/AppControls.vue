<script lang="ts" setup>
import { onMounted, ref, useTemplateRef } from 'vue'
import { useAudioStore } from '@/stores/audio'
import VolumeControl from './AudioControls/VolumeControl.vue'
import PlaybackControl from './AudioControls/PlaybackControl.vue'
import SkipControl from './AudioControls/SkipControl.vue'
import RepeatControl from './AudioControls/RepeatControl.vue'
import ShuffleControl from './AudioControls/ShuffleControl.vue'
import SeekControl from './AudioControls/SeekControl.vue'
import EqualizerPopover from './EqualizerPopover.vue'
import PlaylistPopover from './PlaylistPopover.vue'
import ShaderPopover from './ShaderPopover.vue'
import UiButton from './ui/button/UiButton.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'
import PerformanceStats from './PerformanceStats.vue'

const audio = useAudioStore()

const parent = useTemplateRef<HTMLElement>('parent')

const showStats = ref(false)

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
    class="fixed bottom-0 h-auto z-10 glass glass-edge-y w-screen grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] lg:grid-cols-[2fr_5fr_2fr]"
  >
    <SeekControl
      class="w-full max-w-250 p-2 lg:pt-4 mx-auto col-span-full lg:col-2 lg:row-1"
    />

    <div
      class="flex items-center p-2 md:p-4 gap-2 md:gap-4 row-start-3 md:col-1 md:row-2 lg:row-[1/3]"
    >
      <PlaylistPopover :reference="parent" />
      <ShaderPopover :reference="parent" />
      <EqualizerPopover :reference="parent" />
      <UiTooltip content="Performance" side="top">
        <UiButton
          :aria-label="`${showStats ? 'Hide' : 'Show'} stats`"
          :class="{ 'text-primary-strong': showStats }"
          data-keep-popovers
          start-icon="performance"
          rounded
          variant="ghost"
          @click="showStats = !showStats"
        />
      </UiTooltip>
    </div>

    <div
      class="flex items-center justify-between mx-auto max-w-100 gap-2 lg:gap-4 p-2 lg:pb-4 w-full col-span-full md:col-2 md:row-2"
    >
      <RepeatControl />
      <SkipControl direction="backward" />
      <PlaybackControl />
      <SkipControl direction="forward" />
      <ShuffleControl />
    </div>

    <VolumeControl
      class="p-2 md:p-4 row-start-3 md:col-3 md:row-2 lg:row-[1/3] justify-self-end"
    />

    <PerformanceStats
      v-if="showStats"
      class="absolute bottom-full right-2 mb-2"
    />
  </section>
</template>
