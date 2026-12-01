<script lang="ts" setup>
import { computed } from 'vue'
import { useAudioStore } from '@/stores/audio'
import { hhmmss } from '@/utils'
import TrackInfoPopover from './TrackInfoPopover.vue'
import UiButton from './ui/button/UiButton.vue'
import WaveformVisualizer from './WaveformVisualizer.vue'

import type { AudioTrack } from '@/audio'

const { track } = defineProps<{
  track: AudioTrack
}>()

const audio = useAudioStore()

const isCurrentTrack = computed(() => audio.currentTrack?.id === track.id)
const isPlaying = computed(() => isCurrentTrack.value && audio.playing)
const title = computed(() => track.metadata?.title ?? 'Title Unknown')

const togglePlayback = () => {
  if (isCurrentTrack.value) {
    audio.togglePlayback()
  } else {
    audio.setCurrentTrack(track)
  }
}
</script>

<template>
  <div
    class="relative isolate flex items-center gap-2 hover:bg-neutral-strong/20 rounded-md p-2 transition-colors duration-150"
  >
    <WaveformVisualizer
      v-if="isCurrentTrack"
      class="absolute -z-10 bg-neutral-soft/35 rounded-md block size-full inset-0"
    />
    <TrackInfoPopover :track />
    <div class="min-w-0">
      <p class="text-sm truncate">
        {{ title }}
      </p>
      <p class="text-xs truncate">
        {{ track.metadata?.artist ?? 'Artist Unknown' }}
      </p>
    </div>
    <p class="ml-auto shrink-0 text-xs">
      {{ track.metadata?.duration ? hhmmss(track.metadata?.duration) : '' }}
    </p>
    <UiButton
      :aria-label="`${isPlaying ? 'Pause' : 'Play'} ${title}`"
      class="shrink-0"
      :class="isCurrentTrack ? 'text-primary-strong' : ''"
      variant="ghost"
      rounded
      size="sm"
      :start-icon="isPlaying ? 'pause' : 'play'"
      @click="togglePlayback()"
    />
  </div>
</template>
