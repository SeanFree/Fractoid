<script lang="ts" setup>
import { useLocalStorage } from '@vueuse/core'
import { computed, ref, watch } from 'vue'

import UiButton from './ui/button/UiButton.vue'
import UiIcon from './ui/icon/UiIcon.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

type ThemeName = 'ocean' | 'mint' | 'sienna'
type ThemeKey = ThemeName | `${ThemeName}-dark`

const LOCAL_STORAGE_THEME_KEY = 'fractoid-theme'
const THEME_DEFAULT = 'mint-dark'

const themes: ThemeName[] = ['mint', 'ocean', 'sienna']

const theme = useLocalStorage<ThemeKey>(LOCAL_STORAGE_THEME_KEY, THEME_DEFAULT)

const themePreviewClasses: Record<ThemeName, string> = {
  mint: 'bg-teal-300/65 hover:bg-teal-400/65 dark:bg-teal-600/65',
  ocean: 'bg-sky-300/65 hover:bg-sky-400/65 dark:bg-sky-600/65',
  sienna: 'bg-amber-300/65 hover:bg-amber-400/65 dark:bg-amber-600/65',
}

const isOpen = ref(false)
const isDark = computed(() => theme.value.endsWith('dark'))

const themeName = computed({
  get() {
    return theme.value.replace('-dark', '') as ThemeName
  },
  set(name: ThemeName) {
    theme.value = `${name}${isDark.value ? '-dark' : ''}`
  },
})

const toggleDarkTheme = () => {
  theme.value = isDark.value ? themeName.value : `${themeName.value}-dark`
}

watch(
  theme,
  () => {
    document.documentElement.setAttribute('data-theme', theme.value)
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex flex-row-reverse items-center gap-3">
    <UiTooltip content="Theme">
      <UiButton
        :aria-expanded="isOpen"
        aria-label="Theme options"
        data-keep-popovers
        rounded
        size="md"
        :start-icon="isOpen ? 'close' : 'color'"
        variant="ghost"
        @click="isOpen = !isOpen"
      />
    </UiTooltip>

    <div class="inline-flex items-center gap-3">
      <UiButton
        :aria-label="`Switch to ${isDark ? 'light' : 'dark'} mode`"
        class="transition-[translate,opacity] delay-75 duration-100"
        :class="{
          'pointer-events-none translate-x-4 opacity-0': !isOpen,
          'translate-x-0 opacity-100': isOpen,
        }"
        data-keep-popovers
        rounded
        size="md"
        :start-icon="isDark ? 'dark' : 'light'"
        :tabindex="isOpen ? 0 : -1"
        variant="ghost"
        @click="toggleDarkTheme"
      />

      <fieldset class="flex items-center gap-3 self-stretch">
        <label
          v-for="(name, i) in themes"
          :key="name"
          class="flex items-center transition-all"
          :class="{
            'pointer-events-none translate-x-4 opacity-0': !isOpen,
            'translate-x-0 opacity-100': isOpen,
          }"
          data-keep-popovers
          :for="`rdo-theme-${name}`"
          :style="{
            transitionDelay: `${25 * themes.length - (i + 1) * 25}ms`,
          }"
        >
          <span class="sr-only">{{ name }}</span>

          <input
            :id="`rdo-theme-${name}`"
            v-model="themeName"
            class="peer sr-only"
            name="theme"
            :tabindex="isOpen ? 0 : -1"
            type="radio"
            :value="name"
          />

          <div
            class="flex size-full cursor-pointer justify-center overflow-hidden
              rounded-full p-1 transition-[translate,opacity]
              peer-checked:*:opacity-100 peer-focus-visible:focus-ring"
            :class="themePreviewClasses[name]"
          >
            <UiIcon
              class="text-neutral-stronger opacity-0"
              name="show"
              size="md"
            />
          </div>
        </label>
      </fieldset>
    </div>
  </div>
</template>
