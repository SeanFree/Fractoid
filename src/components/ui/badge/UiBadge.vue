<script setup lang="ts">
import { computed } from 'vue'
import { badgeStyles } from './badge.styles'

import type { BadgeVariantProps } from './badge.styles'

const { color } = defineProps<{ color?: BadgeVariantProps['color'] }>()

const styles = computed(() => badgeStyles({ color }))
</script>

<template>
  <span :class="styles"><slot /></span>
</template>
