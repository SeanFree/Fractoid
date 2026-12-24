<script lang="ts" setup>
import type { Slot } from 'vue'

import { computed } from 'vue'

import type { IconName } from '../icon/icons.ts'
import type { ButtonVariantProps } from './button.styles'

import UiIcon from '../icon/UiIcon.vue'
import { buttonStyles } from './button.styles'

const {
  color,
  endIcon,
  glass,
  href,
  rounded,
  size,
  startIcon,
  type = 'button',
  variant,
} = defineProps<{
  color?: ButtonVariantProps['color']
  endIcon?: IconName
  glass?: boolean
  href?: string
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
  }),
)
</script>

<template>
  <component :is="tag" :class="styles" :href :type="href ? undefined : type">
    <UiIcon v-if="startIcon" :name="startIcon" :size="size" />
    <slot />
    <UiIcon v-if="endIcon" :name="endIcon" :size="size" />
  </component>
</template>
