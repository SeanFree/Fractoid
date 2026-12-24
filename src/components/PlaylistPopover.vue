<script lang="ts" setup>
import { useFileDialog } from '@vueuse/core'

import { useAudioStore } from '@/stores/audio'

import PlaylistItem from './PlaylistItem.vue'
import UiButton from './ui/button/UiButton.vue'
import UiPopover from './ui/popover/UiPopover.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

const audio = useAudioStore()

const { reference } = defineProps<{
  reference?: HTMLElement | null
}>()

const { onChange, open: openFileDialog } = useFileDialog({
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
    align="start"
    :align-offset="12"
    aria-label="Playlist"
    class="flex h-(--reka-popover-content-available-height) w-120
      max-w-[calc(100vw-1.5rem)] flex-col"
    :collision-padding="12"
    glass
    :reference
    side="top"
    :side-offset="12"
  >
    <template #trigger>
      <UiTooltip content="Playlist" side="top">
        <UiButton
          aria-label="Playlist"
          class="aria-expanded:text-primary-strong"
          rounded
          start-icon="playlist"
          variant="ghost"
        />
      </UiTooltip>
    </template>

    <div class="mb-3 flex items-center justify-between px-2 py-1">
      <h2 class="text-lg">Playlist</h2>
      <UiButton
        rounded
        size="sm"
        start-icon="addFile"
        variant="outline"
        @click="openFileDialog()"
      >
        Add Files
      </UiButton>
    </div>

    <ul class="flex scroll-area grow flex-col gap-2">
      <li v-for="track in audio.tracks" :key="track.id">
        <PlaylistItem :track />
      </li>
    </ul>
  </UiPopover>
</template>
