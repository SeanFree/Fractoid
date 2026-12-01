<script setup lang="ts">
import { computed } from 'vue'
import { icons } from './icons'
import { iconStyles } from './icon.styles'

import type { IconName } from '../icon/icons'
import type { IconVariantProps } from './icon.styles'

const { size, name } = defineProps<{
  size?: IconVariantProps['size']
  name: IconName
}>()

const styles = computed(() => iconStyles({ size }))
</script>

<template>
  <component :is="icons[name]" :class="styles" aria-hidden="true" />
</template>
