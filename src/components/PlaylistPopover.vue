<script lang="ts" setup>
import { computed } from 'vue'
import { useFileDialog } from '@vueuse/core'
import { useAudioStore } from '@/stores/audio'
import UiButton from './ui/button/UiButton.vue'
import UiPopover from './ui/popover/UiPopover.vue'
import PlaylistItem from './PlaylistItem.vue'
import WaveformVisualizer from './WaveformVisualizer.vue'
import TrackArtwork from './TrackArtwork.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

const audio = useAudioStore()

const { reference } = defineProps<{
  reference?: HTMLElement | null
}>()

const title = computed(
  () => audio.currentTrack?.metadata?.title || 'Title Unknown'
)
const artist = computed(
  () => audio.currentTrack?.metadata?.artist || 'Artist Unknown'
)
const trackArtwork = computed(
  () => audio.currentTrack?.metadata?.artwork || undefined
)

const { open: openFileDialog, onChange } = useFileDialog({
  accept: 'audio/*',
  multiple: true,
  reset: true,
})

onChange((files) => {
  if (files?.length) audio.addAll([...files])
})
</script>

<template>
  <UiPopover
    aria-label="Playlist"
    class="flex flex-col h-(--reka-popover-content-available-height) w-120 max-w-[calc(100vw-1.5rem)]"
    align="start"
    :align-offset="12"
    :collision-padding="12"
    glass
    name="playlist"
    :reference="reference"
    side="top"
    :side-offset="12"
  >
    <template #trigger>
      <UiTooltip content="Playlist" side="top">
        <UiButton
          aria-label="Playlist"
          class="aria-expanded:text-primary-strong"
          variant="ghost"
          start-icon="playlist"
          rounded
        />
      </UiTooltip>
    </template>
    <div class="flex items-center justify-between mb-3 px-2 py-1">
      <h2 class="text-lg">Playlist</h2>
      <UiButton
        variant="outline"
        start-icon="addFile"
        size="sm"
        rounded
        @click="openFileDialog()"
      >
        Add Files
      </UiButton>
    </div>

    <ul class="flex flex-col gap-2 scroll-area grow">
      <li v-for="track in audio.tracks" :key="track.id">
        <PlaylistItem :track />
      </li>
    </ul>

    <div class="relative flex w-full h-40 items-center gap-4 p-4">
      <WaveformVisualizer
        class="absolute bg-black/35 rounded-md block size-full inset-0"
      />
      <TrackArtwork
        class="size-32"
        :src="trackArtwork"
        :alt="`${artist} - ${title} Artwork`"
      />
      <div class="relative pb-2 min-w-0">
        <p class="text-neutral-stronger text-2xl font-medium truncate">
          {{ title }}
        </p>
        <p class="text-sm truncate">{{ artist }}</p>
      </div>
    </div>
  </UiPopover>
</template>
