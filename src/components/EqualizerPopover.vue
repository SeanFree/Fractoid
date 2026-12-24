<script setup lang="ts">
import GraphicEqualizer from './GraphicEqualizer.vue'
import UiButton from './ui/button/UiButton.vue'
import UiPopover from './ui/popover/UiPopover.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

const { reference } = defineProps<{
  reference?: HTMLElement | null
}>()
</script>

<template>
  <UiPopover
    align="start"
    :align-offset="12"
    aria-label="Equalizer"
    class="flex max-h-(--reka-popover-content-available-height) flex-col
      max-md:w-(--reka-popover-content-available-width)"
    :collision-padding="12"
    glass
    :reference="reference"
    side="top"
    :side-offset="12"
  >
    <template #trigger>
      <UiTooltip content="Equalizer" side="top">
        <UiButton
          aria-label="Equalizer"
          class="aria-expanded:text-primary-strong"
          color="primary"
          rounded
          start-icon="equalizer"
          variant="ghost"
        />
      </UiTooltip>
    </template>

    <GraphicEqualizer />
  </UiPopover>
</template>
