<script setup lang="ts">
import {
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { popoverStyles } from './popover.styles'

import type { PopoverContentProps } from 'reka-ui'
import { computed } from 'vue'
import type { Slot } from 'vue'

const {
  side = 'bottom',
  align = 'center',
  sideOffset = 0,
  alignOffset = 0,
  reference,
  arrow = false,
  glass = false,
} = defineProps<{
  side?: PopoverContentProps['side']
  align?: PopoverContentProps['align']
  sideOffset?: number
  alignOffset?: number
  arrow?: boolean
  glass?: boolean
  reference?: PopoverContentProps['reference']
}>()

defineOptions({ inheritAttrs: false })

defineSlots<{
  default?: Slot
  trigger?: Slot
}>()

const styles = computed(() => popoverStyles({ glass }))
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger as-child>
      <slot name="trigger" />
    </PopoverTrigger>

    <PopoverPortal>
      <PopoverContent
        v-bind="$attrs"
        :class="styles.content()"
        :side
        :align
        :side-offset
        :align-offset
        :reference
      >
        <slot />

        <PopoverClose as-child>
          <UiButton
            :class="styles.close()"
            aria-label="Close"
            color="primary"
            variant="ghost"
            start-icon="close"
            size="sm"
            rounded
          />
        </PopoverClose>

        <PopoverArrow v-if="arrow" :class="styles.arrow()" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
