<script setup lang="ts">
import { icons } from './icons'
import { icon } from './icon.styles'

import type { IconName } from '@/components/ui/icon/icons'

const { size, name } = defineProps<{
  size?: 'sm' | 'md' | 'lg'
  name: IconName
}>()

const styles = icon({ size })
</script>

<template>
  <component :is="icons[name]" :class="styles" aria-hidden="true" />
</template>
