import pluginVitest from '@vitest/eslint-plugin'
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from '@vue/eslint-config-typescript'
import skipFormatting from 'eslint-config-prettier/flat'
import betterTailwind from 'eslint-plugin-better-tailwindcss'
import pluginOxlint from 'eslint-plugin-oxlint'
import perfectionist from 'eslint-plugin-perfectionist'
import pluginVue from 'eslint-plugin-vue'
import pluginVueA11y from 'eslint-plugin-vuejs-accessibility'
import { globalIgnores } from 'eslint/config'

export default defineConfigWithVueTs(
  {
    files: ['**/*.{vue,ts,mts,tsx}'],
    name: 'app/files-to-lint',
  },

  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '**/.cloudflare/**',
  ]),

  ...pluginVue.configs['flat/recommended'],
  ...pluginVueA11y.configs['flat/recommended'],
  vueTsConfigs.recommended,

  {
    ...pluginVitest.configs.recommended,
    files: ['test/**/*.test.ts'],
  },

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  skipFormatting,

  {
    extends: [betterTailwind.configs.recommended],
    rules: {
      'better-tailwindcss/enforce-consistent-class-order': 'off',
      'better-tailwindcss/enforce-consistent-line-wrapping': 'off',
      'better-tailwindcss/no-unknown-classes': 'off',
      'better-tailwindcss/no-unnecessary-whitespace': 'off',
    },
    settings: {
      'better-tailwindcss': {
        entryPoint: 'src/styles/main.css',
      },
    },
  },

  {
    plugins: { perfectionist },
    rules: {
      'perfectionist/sort-imports': 'warn',
      'perfectionist/sort-interfaces': 'warn',
      'perfectionist/sort-object-types': 'warn',
      'perfectionist/sort-objects': 'warn',
    },
  },

  {
    rules: {
      'vue/attributes-order': [
        'warn',
        {
          alphabetical: true,
        },
      ],
      'vue/multi-word-component-names': 'off',
      'vue/require-default-prop': 'off',
      'vuejs-accessibility/form-control-has-label': [
        'error',
        {
          controlComponents: ['UiSelect'],
        },
      ],
      'vuejs-accessibility/label-has-for': [
        'error',
        {
          controlComponents: ['UiSelect', 'UiSlider'],
          required: { some: ['nesting', 'id'] },
        },
      ],
      // the only media element plays music, which has no captions
      'vuejs-accessibility/media-has-caption': 'off',
    },
  },

  {
    files: ['**/*.vue'],
    name: 'app/vue',
    rules: {
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
    },
  },

  {
    files: ['src/**/*.{ts,vue}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
    },
  },
)
