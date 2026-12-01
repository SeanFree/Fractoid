<script setup lang="ts">
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from 'reka-ui'
import { computed } from 'vue'
import { collapsibleStyles } from './collapsible.styles'
import UiIcon from '../icon/UiIcon.vue'

import type { Slot } from 'vue'

defineProps<{
  title: string
}>()

defineSlots<{
  default: Slot
  title: Slot
}>()

const styles = computed(() => collapsibleStyles())
</script>

<template>
  <CollapsibleRoot>
    <CollapsibleTrigger :class="styles.trigger()">
      <slot name="title">{{ title }}</slot>
      <UiIcon name="caretDown" :class="styles.icon()" />
    </CollapsibleTrigger>
    <CollapsibleContent :class="styles.content()">
      <slot />
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
