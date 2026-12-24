<script setup lang="ts">
import type { Slot } from 'vue'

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
import { computed } from 'vue'

import UiButton from '../button/UiButton.vue'
import { dialogStyles } from './dialog.styles'

const { glass, persistent } = defineProps<{
  description?: string
  glass?: boolean
  persistent?: boolean
  title?: string
}>()

defineSlots<{
  default?: Slot
  footer?: Slot
  title?: Slot
  trigger?: Slot
}>()

defineEmits<{
  closeAutoFocus: [event: Event]
  openAutoFocus: [event: Event]
}>()

const open = defineModel<boolean>('open', { default: false })

const styles = computed(() => dialogStyles({ glass }))

const preventIfPersistent = (e: Event) => {
  if (persistent) e.preventDefault()
}
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay :class="styles.overlay()" />
      <DialogContent
        as="div"
        :class="styles.content()"
        @close-auto-focus="$emit('closeAutoFocus', $event)"
        @escape-key-down="preventIfPersistent"
        @open-auto-focus="$emit('openAutoFocus', $event)"
        @pointer-down-outside="preventIfPersistent"
      >
        <div :class="styles.header()">
          <DialogTitle :class="styles.title()">
            <slot name="title">{{ title }}</slot>
          </DialogTitle>

          <DialogClose v-if="!persistent" as-child>
            <UiButton
              color="primary"
              rounded
              size="sm"
              start-icon="close"
              variant="ghost"
            />
          </DialogClose>
        </div>
        <DialogDescription :class="styles.description()">
          <slot>{{ description }}</slot>
        </DialogDescription>

        <div v-if="$slots.footer" :class="styles.footer()">
          <slot name="footer" />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
