<script lang="ts" setup>
import { computed } from 'vue'
import { button } from './button.styles'

import type { ButtonVariantProps } from './button.styles'
import type { IconName } from '@/components/ui/icon/icons.ts'
import UiIcon from '../icon/UiIcon.vue'

const { color, endIcon, glass, rounded, size, startIcon, variant } =
  defineProps<{
    color?: ButtonVariantProps['color']
    endIcon?: IconName
    variant?: ButtonVariantProps['variant']
    size?: ButtonVariantProps['size']
    startIcon?: IconName
    glass?: boolean
    rounded?: boolean
  }>()

const slots = defineSlots<{
  default?: () => unknown
}>()

const iconOnly = computed(() => !slots.default)

const styles = computed(() =>
  button({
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
  <button type="button" :class="styles">
    <UiIcon v-if="startIcon" :name="startIcon" :size="size" />
    <slot />
    <UiIcon v-if="endIcon" :name="endIcon" :size="size" />
  </button>
</template>
