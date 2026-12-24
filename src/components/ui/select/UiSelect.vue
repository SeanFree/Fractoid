<script setup lang="ts" generic="T extends string | number | null">
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import { computed } from 'vue'

import type { UiSelectOption } from '@/types/ui.ts'

import type { IconName } from '../icon/icons.ts'
import type { SelectVariantProps } from './select.styles'

import UiIcon from '../icon/UiIcon.vue'
import { selectStyles } from './select.styles'

const {
  color,
  options,
  selectedIcon = 'check',
  triggerIcon = 'caretDown',
} = defineProps<{
  color?: SelectVariantProps['color']
  options: T[] | UiSelectOption<T>[]
  placeholder?: string
  selectedIcon?: IconName
  triggerIcon?: IconName
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<T>()

const styles = computed(() => selectStyles({ color }))

const items = computed(() =>
  options.map((option) =>
    typeof option === 'object' && option !== null
      ? option
      : { label: String(option), value: option },
  ),
)
</script>

<template>
  <SelectRoot v-model="model">
    <SelectTrigger v-bind="$attrs" :class="[styles.base(), styles.trigger()]">
      <SelectValue :class="styles.value()" :placeholder />
      <UiIcon :class="styles.icon()" :name="triggerIcon" size="sm" />
    </SelectTrigger>

    <SelectPortal>
      <SelectContent
        :class="[styles.base(), styles.content()]"
        position="popper"
        :side-offset="4"
      >
        <SelectViewport :class="styles.viewport()">
          <SelectItem
            v-for="option in items"
            :key="String(option.value)"
            :class="styles.item()"
            :value="option.value"
          >
            <SelectItemText :class="styles.itemText()">
              {{ option.label }}
            </SelectItemText>

            <SelectItemIndicator :class="styles.itemIndicator()">
              <UiIcon :name="selectedIcon" size="sm" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
