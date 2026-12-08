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
    aria-label="Equalizer"
    :reference="reference"
    class="max-md:w-(--reka-popover-content-available-width) flex flex-col max-h-(--reka-popover-content-available-height)"
    glass
    side="top"
    align="start"
    :collision-padding="12"
    :side-offset="12"
    :align-offset="12"
  >
    <template #trigger>
      <UiTooltip content="Equalizer" side="top">
        <UiButton
          aria-label="Equalizer"
          class="aria-expanded:text-primary-strong"
          color="primary"
          variant="ghost"
          start-icon="equalizer"
          rounded
        />
      </UiTooltip>
    </template>

    <GraphicEqualizer />
  </UiPopover>
</template>
