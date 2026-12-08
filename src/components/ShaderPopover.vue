<script lang="ts" setup>
import { useShadersStore } from '@/stores/shaders.ts'
import UiButton from '@/components/ui/button/UiButton.vue'
import UiPopover from '@/components/ui/popover/UiPopover.vue'
import UiTooltip from '@/components/ui/tooltip/UiTooltip.vue'
import SceneControls from './ShaderControls/SceneControls.vue'
import ColorControls from './ShaderControls/ColorControls.vue'
import FractalControls from './ShaderControls/FractalControls.vue'

const { reference } = defineProps<{
  reference?: HTMLElement | null
}>()

const shaders = useShadersStore()
</script>

<template>
  <UiPopover
    aria-label="Shader Controls"
    class="flex flex-col h-(--reka-popover-content-available-height) w-120 max-w-[calc(100vw-1.5rem)]"
    align="start"
    :align-offset="12"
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
          variant="ghost"
          start-icon="controls"
          rounded
        />
      </UiTooltip>
    </template>

    <div class="flex gap-2 items-center">
      <h2 class="text-lg px-2 py-1 mb-2 mr-auto">Shader Controls</h2>

      <UiTooltip content="Randomize" side="bottom">
        <UiButton
          aria-label="Randomize visualizer settings"
          color="primary"
          variant="ghost"
          start-icon="randomize"
          rounded
          @click="shaders.randomizeAllControls()"
        />
      </UiTooltip>

      <UiTooltip content="Restore defaults">
        <UiButton
          aria-label="Restore default visualizer settings"
          color="primary"
          variant="ghost"
          start-icon="reset"
          rounded
          @click="shaders.resetAllControls()"
        />
      </UiTooltip>
    </div>

    <div class="scroll-area flex grow flex-col gap-2 p-1">
      <SceneControls />
      <ColorControls />
      <FractalControls />
    </div>
  </UiPopover>
</template>
