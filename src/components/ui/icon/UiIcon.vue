<script setup lang="ts">
import { computed } from 'vue'

import type { IconName } from '../icon/icons'
import type { IconVariantProps } from './icon.styles'

import { iconStyles } from './icon.styles'
import { icons } from './icons'

const { name, size } = defineProps<{
  name: IconName
  size?: IconVariantProps['size']
}>()

const styles = computed(() => iconStyles({ size }))
</script>

<template>
  <component :is="icons[name]" aria-hidden="true" :class="styles" />
</template>
