<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { computed } from 'vue'

import type { SwitchVariantProps } from './switch.styles'

import { switchStyles } from './switch.styles'

const { color, labelPosition } = defineProps<{
  color?: SwitchVariantProps['color']
  id: string
  label: string
  labelPosition?: SwitchVariantProps['labelPosition']
  name?: string
}>()

const checked = defineModel<boolean>({ default: false })

const styles = computed(() => switchStyles({ color, labelPosition }))
</script>

<template>
  <div :class="styles.base()">
    <label :class="styles.label()" :for="id">{{ label }}</label>
    <SwitchRoot :id v-model="checked" :class="styles.root()" :name>
      <SwitchThumb :class="styles.thumb()" />
    </SwitchRoot>
  </div>
</template>
