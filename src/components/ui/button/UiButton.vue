<script lang="ts" setup>
import { computed } from 'vue'
import { buttonStyles } from './button.styles'
import UiIcon from '../icon/UiIcon.vue'

import type { Slot } from 'vue'
import type { ButtonVariantProps } from './button.styles'
import type { IconName } from '../icon/icons.ts'

const {
  color,
  endIcon,
  href,
  glass,
  rounded,
  size,
  startIcon,
  type = 'button',
  variant,
} = defineProps<{
  color?: ButtonVariantProps['color']
  href?: string
  endIcon?: IconName
  glass?: boolean
  rounded?: boolean
  size?: ButtonVariantProps['size']
  startIcon?: IconName
  type?: HTMLButtonElement['type']
  variant?: ButtonVariantProps['variant']
}>()

const slots = defineSlots<{
  default?: Slot
}>()

const tag = computed(() => (!href ? 'button' : 'a'))

const iconOnly = computed(() => !slots.default)

const styles = computed(() =>
  buttonStyles({
    color,
    endIcon: !!endIcon || iconOnly.value,
    glass,
    rounded,
    size,
    startIcon: !!startIcon || iconOnly.value,
    variant,
  })
)
</script>

<template>
  <component :is="tag" :type="!href ? undefined : type" :class="styles" :href>
    <UiIcon v-if="startIcon" :name="startIcon" :size="size" />
    <slot />
    <UiIcon v-if="endIcon" :name="endIcon" :size="size" />
  </component>
</template>
