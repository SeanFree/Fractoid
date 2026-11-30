<script lang="ts" setup>
import { TooltipProvider } from 'reka-ui'
import { onMounted, useTemplateRef } from 'vue'
import { useAudioStore } from './stores/audio.ts'
import { useDrawersStore } from './stores/drawers.ts'
import { getUniqueId } from '@/utils'
import { TRACK_LIST_DEFAULT } from './consts/audio.ts'

import ThemeSelector from './components/ThemeSelector.vue'
import AppControls from './components/AppControls.vue'
import ShaderBackdrop from './components/ShaderBackdrop.vue'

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
  audio.addAll(TRACK_LIST_DEFAULT)
})
</script>

<template>
  <audio ref="audioEl" :id="audioId" />

  <ShaderBackdrop />

  <ThemeSelector />

  <TooltipProvider :delay-duration="100" ignore-non-keyboard-focus>
    <AppControls />
  </TooltipProvider>
</template>
