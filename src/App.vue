<script lang="ts" setup>
import { TooltipProvider } from 'reka-ui'
import { onMounted, useTemplateRef } from 'vue'
import { useAudioStore } from './stores/audio.ts'
import { useDrawersStore } from './stores/drawers.ts'
import { getUniqueId } from '@/utils'
import { TRACK_LIST_URL } from './consts/audio.ts'

import ThemeSelector from './components/ThemeSelector.vue'
import AppControls from './components/AppControls.vue'
import ShaderBackdrop from './components/ShaderBackdrop.vue'
import AppInfoModal from './components/AppInfoModal.vue'

// import PlaylistDrawer from '@/components/PlaylistDrawer.vue'
// import ShaderDrawer from '@/components/ShaderControls/ShaderDrawer.vue'
// import EqualizerModal from './components/EqualizerModal.vue'
// import TrackInfoModal from './components/TrackInfoModal.vue'

// import AddFileModal from './components/AddFileModal.vue'

const audioId = `audio-${getUniqueId()}`
const audioEl = useTemplateRef<HTMLAudioElement>('audioEl')
const audio = useAudioStore()
const drawers = useDrawersStore()

const onPageClick = () => {
  drawers.hideAll()
}

onMounted(async () => {
  audio.create(audioEl.value as HTMLAudioElement)
  audio.addTrackList(TRACK_LIST_URL)
})
</script>

<template>
  <audio ref="audioEl" :id="audioId" />

  <TooltipProvider :delay-duration="100" ignore-non-keyboard-focus>
    <header
      class="fixed top-0 left-0 z-50 flex items-center justify-between w-screen p-4"
    >
      <AppInfoModal />
      <ThemeSelector />
    </header>

    <main>
      <ShaderBackdrop />
      <AppControls />
    </main>
  </TooltipProvider>
</template>
