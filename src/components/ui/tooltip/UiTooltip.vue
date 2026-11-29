<script setup lang="ts">
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipRoot,
  TooltipTrigger,
} from 'reka-ui'
import { computed } from 'vue'
import { tooltipStyles } from './tooltip.styles'

import type { TooltipContentProps } from 'reka-ui'

import type { Slot } from 'vue'

const { side = 'bottom' } = defineProps<{
  side?: TooltipContentProps['side']
}>()

defineSlots<{
  default: Slot
  content: Slot
}>()

const styles = computed(() => tooltipStyles())
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child>
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent :class="styles.content()" :side>
        <TooltipArrow :class="styles.arrow()" />
        <slot name="content" />
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
