<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { switchStyles } from './switch.styles'

import type { SwitchVariantProps } from './switch.styles'
import { computed } from 'vue'

const { color, labelPosition } = defineProps<{
  id: string
  name?: string
  color?: SwitchVariantProps['color']
  label: string
  labelPosition?: SwitchVariantProps['labelPosition']
}>()

const checked = defineModel<boolean>({ default: false })

const styles = computed(() => switchStyles({ color, labelPosition }))
</script>

<template>
  <div :class="styles.base()">
    <label :for="id" :class="styles.label()">{{ label }}</label>
    <SwitchRoot v-model="checked" :class="styles.root()" :id :name>
      <SwitchThumb :class="styles.thumb()" />
    </SwitchRoot>
  </div>
</template>
