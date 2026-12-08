<script lang="ts" setup>
import { TooltipProvider } from 'reka-ui'
import { computed, onMounted, useTemplateRef } from 'vue'
import { useAudioStore } from '@/stores/audio.ts'
import { useShadersStore } from '@/stores/shaders.ts'
import { getUniqueId } from '@/utils'
import { TRACK_LIST_URL } from '@/consts/audio.ts'
import ThemeSelector from '@/components/ThemeSelector.vue'
import AppControls from '@/components/AppControls.vue'
import ShaderBackdrop from '@/components/ShaderBackdrop.vue'
import AppInfoModal from '@/components/AppInfoModal.vue'
import FileDropOverlay from '@/components/FileDropOverlay.vue'
import UiButton from '@/components/ui/button/UiButton.vue'
import UiTooltip from '@/components/ui/tooltip/UiTooltip.vue'

const audioId = `audio-${getUniqueId()}`
const audioEl = useTemplateRef<HTMLAudioElement>('audioEl')
const audio = useAudioStore()
const shaders = useShadersStore()

const hasDefaultZoomAndPan = computed(
  () =>
    shaders.hasDefaultUniform('uViewZoom') && shaders.hasDefaultUniform('uPan')
)

const resetZoomAndPan = () => {
  shaders.resetUniform('uViewZoom')
  shaders.resetUniform('uPan')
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
      class="fixed top-0 left-0 z-50 flex items-baseline justify-between w-screen p-4"
    >
      <h1 class="sr-only">Fractoid</h1>

      <AppInfoModal />

      <div class="flex flex-col gap-2 items-end">
        <ThemeSelector />

        <UiTooltip
          v-if="!hasDefaultZoomAndPan"
          content="Reset zoom and pan"
          side="bottom"
        >
          <UiButton
            aria-label="Reset zoom and pan"
            start-icon="recenter"
            rounded
            variant="ghost"
            @click="resetZoomAndPan"
          />
        </UiTooltip>
      </div>
    </header>

    <main>
      <ShaderBackdrop />
      <AppControls />
    </main>
  </TooltipProvider>

  <FileDropOverlay />
</template>
