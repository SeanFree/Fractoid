<script setup lang="ts">
import type { Slot } from 'vue'

import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from 'reka-ui'
import { computed } from 'vue'

import UiIcon from '../icon/UiIcon.vue'
import { collapsibleStyles } from './collapsible.styles'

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
      <UiIcon :class="styles.icon()" name="caretDown" />
    </CollapsibleTrigger>
    <CollapsibleContent :class="styles.content()">
      <slot />
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
