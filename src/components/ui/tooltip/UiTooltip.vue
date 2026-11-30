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
  content?: string
}>()

defineOptions({ inheritAttrs: false })

defineSlots<{
  default: Slot
  content: Slot
}>()

const styles = computed(() => tooltipStyles())
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child v-bind="$attrs">
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent :class="styles.content()" :side>
        <TooltipArrow :class="styles.arrow()" />
        <slot name="content">{{ content }}</slot>
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
