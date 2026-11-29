<script setup lang="ts">
import { computed } from 'vue'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'
import { dialogStyles } from './dialog.styles'

import type { Slot } from 'vue'
import UiButton from '../button/UiButton.vue'

const { glass } = defineProps<{
  title: string
  description?: string
  glass?: boolean
}>()

defineSlots<{
  default?: Slot
  trigger?: Slot
  title?: Slot
}>()

const open = defineModel<boolean>('open', { default: false })

const styles = computed(() => dialogStyles({ glass }))
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay :class="styles.overlay()" />
      <DialogContent :class="styles.content()">
        <div :class="styles.header()">
          <DialogTitle :class="styles.title()">
            <slot name="title">{{ title }}</slot>
          </DialogTitle>

          <DialogClose as-child>
            <UiButton
              color="primary"
              variant="ghost"
              start-icon="close"
              size="sm"
              rounded
            />
          </DialogClose>
        </div>
        <DialogDescription :class="styles.description()">
          <slot>{{ description }}</slot>
        </DialogDescription>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
