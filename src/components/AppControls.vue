<script lang="ts" setup>
import { onMounted, ref, useTemplateRef } from 'vue'

import { useAudioStore } from '@/stores/audio'

import PlaybackControl from './AudioControls/PlaybackControl.vue'
import RepeatControl from './AudioControls/RepeatControl.vue'
import SeekControl from './AudioControls/SeekControl.vue'
import ShuffleControl from './AudioControls/ShuffleControl.vue'
import SkipControl from './AudioControls/SkipControl.vue'
import VolumeControl from './AudioControls/VolumeControl.vue'
import EqualizerPopover from './EqualizerPopover.vue'
import PerformanceStats from './PerformanceStats.vue'
import PlaylistPopover from './PlaylistPopover.vue'
import ShaderPopover from './ShaderPopover.vue'
import UiButton from './ui/button/UiButton.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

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
    ref="parent"
    aria-label="App Controls"
    class="fixed bottom-0 z-10 grid h-auto w-screen grid-cols-2 glass
      glass-edge-y md:grid-cols-[1fr_auto_1fr] lg:grid-cols-[2fr_5fr_2fr]"
  >
    <SeekControl
      class="col-span-full mx-auto w-full max-w-250 p-2 lg:col-2 lg:row-1
        lg:pt-4"
    />

    <div
      class="row-start-3 flex items-center gap-2 p-2 md:col-1 md:row-2 md:gap-4
        md:p-4 lg:row-[1/3]"
    >
      <PlaylistPopover :reference="parent" />
      <ShaderPopover :reference="parent" />
      <EqualizerPopover :reference="parent" />
      <UiTooltip content="Performance" side="top">
        <UiButton
          :aria-label="`${showStats ? 'Hide' : 'Show'} stats`"
          :class="{ 'text-primary-strong': showStats }"
          data-keep-popovers
          rounded
          start-icon="performance"
          variant="ghost"
          @click="showStats = !showStats"
        />
      </UiTooltip>
    </div>

    <div
      class="col-span-full mx-auto flex w-full max-w-100 items-center
        justify-between gap-2 p-2 md:col-2 md:row-2 lg:gap-4 lg:pb-4"
    >
      <RepeatControl />
      <SkipControl direction="backward" />
      <PlaybackControl />
      <SkipControl direction="forward" />
      <ShuffleControl />
    </div>

    <VolumeControl
      class="row-start-3 justify-self-end p-2 md:col-3 md:row-2 md:p-4
        lg:row-[1/3]"
    />

    <PerformanceStats
      v-if="showStats"
      class="absolute right-2 bottom-full mb-2"
    />
  </section>
</template>
