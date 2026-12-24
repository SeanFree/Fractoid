<script lang="ts" setup>
import UiButton from '@/components/ui/button/UiButton.vue'
import UiPopover from '@/components/ui/popover/UiPopover.vue'
import UiTooltip from '@/components/ui/tooltip/UiTooltip.vue'
import { useShadersStore } from '@/stores/shaders.ts'

import ColorControls from './ShaderControls/ColorControls.vue'
import FractalControls from './ShaderControls/FractalControls.vue'
import SceneControls from './ShaderControls/SceneControls.vue'

const { reference } = defineProps<{
  reference?: HTMLElement | null
}>()

const shaders = useShadersStore()
</script>

<template>
  <UiPopover
    align="start"
    :align-offset="12"
    aria-label="Shader Controls"
    class="flex h-(--reka-popover-content-available-height) w-120
      max-w-[calc(100vw-1.5rem)] flex-col"
    :collision-padding="12"
    glass
    :reference="reference"
    side="top"
    :side-offset="12"
  >
    <template #trigger>
      <UiTooltip content="Controls" side="top">
        <UiButton
          aria-label="Shader Controls"
          class="aria-expanded:text-primary-strong"
          color="primary"
          rounded
          start-icon="controls"
          variant="ghost"
        />
      </UiTooltip>
    </template>

    <div class="flex items-center gap-2">
      <h2 class="mr-auto mb-2 px-2 py-1 text-lg">Shader Controls</h2>

      <UiTooltip content="Randomize" side="bottom">
        <UiButton
          aria-label="Randomize visualizer settings"
          color="primary"
          rounded
          start-icon="randomize"
          variant="ghost"
          @click="shaders.randomizeAllControls()"
        />
      </UiTooltip>

      <UiTooltip content="Restore defaults">
        <UiButton
          aria-label="Restore default visualizer settings"
          color="primary"
          rounded
          start-icon="reset"
          variant="ghost"
          @click="shaders.resetAllControls()"
        />
      </UiTooltip>
    </div>

    <div class="flex scroll-area grow flex-col gap-2 p-1">
      <SceneControls />
      <ColorControls />
      <FractalControls />
    </div>
  </UiPopover>
</template>
