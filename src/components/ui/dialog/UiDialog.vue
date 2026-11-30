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

const { glass, persistent } = defineProps<{
  title?: string
  description?: string
  glass?: boolean
  persistent?: boolean
}>()

defineSlots<{
  default?: Slot
  trigger?: Slot
  title?: Slot
  footer?: Slot
}>()

defineEmits<{
  openAutoFocus: [event: Event]
  closeAutoFocus: [event: Event]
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
        @open-auto-focus="$emit('openAutoFocus', $event)"
        @close-auto-focus="$emit('closeAutoFocus', $event)"
        @escape-key-down="preventIfPersistent"
        @pointer-down-outside="preventIfPersistent"
      >
        <div :class="styles.header()">
          <DialogTitle :class="styles.title()">
            <slot name="title">{{ title }}</slot>
          </DialogTitle>

          <DialogClose v-if="!persistent" as-child>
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

        <div v-if="$slots.footer" :class="styles.footer()">
          <slot name="footer" />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
