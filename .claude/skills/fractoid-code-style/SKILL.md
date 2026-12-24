---
name: fractoid-code-style
description: The house code style for the Fractoid repo (Vue 3 + TypeScript + Pinia + Reka UI + Tailwind + WebGL audio visualizer). Use this whenever writing, editing, refactoring or reviewing any code in this project — new functions, classes, Vue components, Pinia stores, constants, types, workers, GLSL shaders or Vitest tests — even for a one-line change, and even if the user doesn't mention style. Covers whitespace and blank-line rhythm, arrow functions vs methods, naming (files, classes, constants, booleans, handlers), types vs interfaces, imports and barrels, Vue SFC layout, UI components and Tailwind styling, shaders and uniforms, store shape, test layout, commit messages and branch names.
---

# Fractoid code style

New code in this repo should look like it was written by the same person as the code around it. Prettier handles the mechanical formatting; this skill covers what Prettier doesn't decide. When a file you're editing does something differently from what's written here, follow the file: local consistency beats this guide.

## What Prettier and the editor already enforce

Don't fight these, and don't hand-format to them. Write the code and let `pnpm format` (Prettier) settle it.

- No semicolons, single quotes, 2-space indent, no tabs
- `printWidth` 80, trailing commas everywhere, including function params
- LF line endings, final newline, no trailing whitespace
- `.vert` and `.frag` files, through `prettier-plugin-glsl`
- Tailwind class order and wrapping, in templates and `tv` calls
- Alphabetical imports, object keys, interface members and template attributes, through ESLint

One consequence of no semicolons: a line starting with `[` or `(` needs a leading `;`, as in `;[a[i], b[j]] = [b[j], a[i]]` in `src/utils/index.ts`.

## Blank lines

The code uses blank lines to separate _steps_, not to pad. That vertical rhythm is the most recognisable thing about the style.

- A blank line after a group of declarations, before the code that uses them.
- A blank line before `return` when the function body has more than one statement.
- A blank line between sibling blocks: `if` blocks, loops, class members, store sections.
- No blank line between a short value and its setter when they read as a pair (in stores: `const playing = ref(false)` directly above `const setPlaying = ...`).
- One blank line between top-level declarations. Never two.

```ts
shuffle() {
  const currentId = this.currentTrack!.id

  this.idsMemo = [...this.ids]

  let randIndex: number

  for (let i = this.ids.length - 1; i >= 0; i--) {
    randIndex = FLOOR(rand(1) * i)

    swap(this.ids, i, this.ids, randIndex)
  }

  this.currentIndex = this.ids.indexOf(currentId)
}
```

## Functions

- **Standalone functions are always `const` arrow functions.** There are no `function` declarations in `src/`. This applies to utils, store internals and `<script setup>` handlers.
- **Classes use method syntax**, not arrow properties: `add(track: AudioTrack) { ... }`.
- Use an **expression body** when the function is a single expression, and a block body otherwise. Utilities are often one-liners that wrap after `=>`:
  ```ts
  export const clamp = (n: number, min: number, max: number): number =>
    MIN(MAX(n, min), max)
  ```
- **Exported utilities declare their return type** (nearly all do). Local handlers and store functions usually let it be inferred.
- Inline callbacks always parenthesise the parameter: `(fn) => fn()`, `(value) => value`.
- When a call or signature doesn't fit on one line, Prettier puts one parameter per line. Let it.
- Short guard clauses may skip braces: `if (!allowScroll) return`. Anything with an `else` branch or more than one statement uses braces.

## Naming

| Thing                                 | Convention                                                                                                     | Examples                                                                       |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Classes and their files               | PascalCase, one class per file, file named after the class                                                     | `AudioAnalyser.ts`, `TrackList.ts`                                             |
| Vue components                        | PascalCase file and name, grouped in a PascalCase folder when related                                          | `PlaylistItem.vue`, `ShaderControls/ShaderInput.vue`, `ui/button/UiButton.vue` |
| Module files holding several exports  | lowercase by domain, kebab-case if multi-word                                                                  | `utils/audio.ts`, `consts/eq-presets.ts`                                       |
| Workers                               | `<Name>.worker.ts`                                                                                             | `WaveformVisualizer.worker.ts`                                                 |
| Functions and variables               | camelCase                                                                                                      | `getSpectrumWidth`, `bufferToObjectURL`                                        |
| Module constants                      | SCREAMING_SNAKE, `_DEFAULT` suffix for default config                                                          | `AUDIO_CHANNELS`, `ANALYSER_CONFIG_DEFAULT`, `VOLUME_DEFAULT`                  |
| Aliased `Math` functions              | SCREAMING_SNAKE, destructured once in `utils/math.ts`                                                          | `FLOOR`, `MIN`, `MAX`, `RANDOM`                                                |
| Booleans (state)                      | `is` / `has` prefix                                                                                            | `isShuffled`, `isCurrentTrack`, `hasError`                                     |
| Booleans (visibility, options, props) | named after what they switch on or off: `show*` for visibility, `auto*` / `disable*` / a bare verb for options | `showThumbLabel`, `autoResize`, `allowScroll`, `disableAttach`, `lazy`         |
| Setters in stores                     | `set` + name, paired with the ref                                                                              | `setLoading`, `setCurrentTrack`                                                |
| Toggles                               | `toggle` + name                                                                                                | `togglePlayback`, `toggleRepeat`                                               |
| Event handlers in components          | `handle<Thing>` or `on<Thing><Event>`                                                                          | `handleClose`, `onWheel`, `onSliderChange`                                     |
| Unsubscribe functions                 | returned by `on(...)`, stored as `off` or in `unsubscribeHandlers`                                             | `const off = controller.value!.on(...)`                                        |
| Private backing fields                | `_` prefix only when a public getter/setter of the same name exists                                            | `_shuffleTracks` behind `get shuffleTracks()`                                  |
| Shader uniforms                       | `u` + PascalCase                                                                                               | `uResolution`, `uRotateScene`, `uShadingType`                                  |
| Pinia stores                          | `use<Name>Store`, store id is the lowercase name                                                               | `useAudioStore = defineStore('audio', ...)`                                    |
| Styles                                | `<name>Styles` in `<name>.styles.ts`, variant type `<Name>VariantProps`                                        | `buttonStyles`, `ButtonVariantProps`                                           |

Names are spelled out (`frequencyBinCount`, `smoothingTimeConstant`). The exception is tight maths, where short names are fine: `n`, `d`, `i`, `a`/`b`, `min1`/`max1`.

## Types

- **`interface` for object shapes**, especially exported ones (`AnalyserConfig`, `ShaderProgramConfig`).
- **`type` for unions, literal sets, aliases and mapped types** (`AudioChannelID = 0 | 1 | ...`, `ValueOf<T>`, `GraphicEqPreset = Record<...>`).
- **No `enum`.** Use a union type plus a `const` object typed as `Record<Union, Value>`, so the values can be looked up and checked at compile time:
  ```ts
  export const AUDIO_CORE_EVENTS: Record<AudioCoreEvent, AudioCoreEvent> = {
    audioprocess: 'audioprocess',
    // ...
  }
  ```
- Shared types live in `src/types/<domain>.ts` and are re-exported from `src/types/index.ts`. Types used by only one module can stay next to it (`RepeatType` in `AudioController.ts`).
- Long unions break one member per line with a leading `|`. Prettier does this.
- Fixed-length tuples use tuple types: `[number, number]`.
- When a const object's keys are needed as a type, check it with `satisfies` instead of annotating it. An annotation widens the keys to `string`; `satisfies` keeps them, so `keyof typeof APP_UNIFORMS` is the union of uniform names (`AppUniformName`).
- Variants of one thing are a discriminated union on a `type` field, with shared fields in a base interface: `ShaderControl = ShaderControlSlider | ShaderControlSelect | ShaderControlSwitch`, each extending `ShaderControlBase`. Narrow on `type` instead of casting.
- `tsconfig` has `noUncheckedIndexedAccess` on. The code uses `!` where a value is known to exist (`this.filters[frequency]!`, `controller.value!`) and `?.` / `??` where it might not. Follow that split rather than adding runtime checks for things that can't be missing.

## Imports and modules

- Import through the `@/` alias and the folder barrels: `import { AudioAnalyser } from '@/audio'`, `import { FLOOR } from '@/utils'`. Relative paths only go down: files import from their own folder or a subfolder with `./` (`import type { AudioTrack } from './AudioTrack'`), which also avoids circular imports through their own barrel. Anything that would need `../` goes through `@/` instead (`import UiButton from '@/components/ui/button/UiButton.vue'`).
- Every folder under `src/` with several modules has an `index.ts` made of `export * from './x'` lines. Add new modules to it.
- Types are imported in their own top-level `import type` statement, never with an inline `type` specifier. When a module provides both values and types, import it twice:

  ```ts
  import type { RepeatType } from '@/audio'
  
  import { AudioController } from '@/audio'
  ```

  oxlint enforces this (`import/consistent-type-specifier-style` and `typescript/consistent-type-imports`), and `pnpm lint` fixes it.

- Imports are grouped as packages, then `@/`, then relative. In each group the type imports come first, and a blank line separates every block. Within a block they're alphabetical:

  ```ts
  import type { Slot } from 'vue'
  
  import { TooltipProvider } from 'reka-ui'
  import { computed } from 'vue'
  
  import type { AudioTrack } from '@/audio'
  
  import { useAudioStore } from '@/stores/audio'
  import { hhmmss } from '@/utils'
  
  import UiButton from './ui/button/UiButton.vue'
  ```

  `perfectionist/sort-imports` enforces this order, and `pnpm lint` fixes it.

- Named exports everywhere, besides Vue components and `.d.ts` shims.

## Classes

Members are ordered:

1. Fields, grouped by modifier with a blank line between groups. Most classes put `private` fields (including backing `_fields`) first, then `readonly`, then other public fields. A few lead with `readonly` instead, so follow the file you're in.
2. `constructor`
3. Getters and setters, getter first in each pair
4. Public methods
5. Private helper methods, usually after the public ones

Initialise in the field declaration when the value doesn't depend on constructor arguments (`private ids: string[] = []`). Use `!` definite assignment for fields set later in the constructor (`head!: BiquadFilterNode`). Config objects merge defaults by spreading:

```ts
this.config = {
  ...ANALYSER_CONFIG_DEFAULT,
  ...config,
}
```

Event-emitting classes extend `EventEmitter<Events>` from `@/utils`. Their `on()` returns an unsubscribe function rather than having a separate `off()`.

## Vue components

- Order of blocks: `<script setup lang="ts">`, then `<template>`. There are no `<style>` blocks. Some files still have `<script lang="ts" setup>`; either is fine, but use the first in new files.
- In `<script setup>`: imports, then `defineProps`, `defineOptions`, `defineSlots` and `defineEmits`, then store instances (`const audio = useAudioStore()`), then models, refs and computeds, then handlers, then lifecycle hooks (`onMounted`, `onBeforeUnmount`) at the bottom.
- Props use the **type-based** `defineProps<{ ... }>()`, destructured with defaults when the script reads them. Assign nothing when only the template uses them:
  ```ts
  const { side = 'bottom', glass = false } = defineProps<{
    side?: PopoverContentProps['side']
    glass?: boolean
  }>()
  ```
- Two-way values use `defineModel`. Slots are typed with `defineSlots` and Vue's `Slot` type: `default?: Slot`.
- Components are imported explicitly and used in **PascalCase** (`<UiButton>`, `<PlaylistItem>`). Attributes and events are **kebab-case** (`start-icon`, `@update:model-value`). Use the same-name shorthand where it applies (`:id`, `:track`).
- Components import components in their own folder or below with `./`, and everything else (other component folders, stores, utils, consts, types) through `@/`.
- Attribute order in templates follows `vue/attributes-order`, alphabetical within each group. `pnpm lint` fixes it.
- Leave a blank line between sibling elements that are blocks in their own right (sections, buttons, list items).
- Stores are named after their domain, without `Store`: `const audio = useAudioStore()`, `const shaders = useShadersStore()`.

### UI components

Generic components live in `src/components/ui/<name>/` as `Ui<Name>.vue` with a `<name>.styles.ts` beside it. Anything that knows about the app (a store, a track, a shader control) goes in `src/components/` instead.

- They wrap [Reka UI](https://reka-ui.com) parts and own the styling. Don't use shadcn.
- Add only the props, slots and variants the app uses.
- When the element that should receive attributes isn't the root, set `defineOptions({ inheritAttrs: false })` and bind `$attrs` to it.
- Triggers that the caller supplies use `as-child` and a `trigger` slot. A trigger that always looks the same renders Reka's own button.
- Icon-only buttons need an `aria-label`. A tooltip doesn't name its button.
- Icons come from `src/components/ui/icon/icons.ts`. Add new Phosphor icons there and use them by name.

### Styling

- Style with Tailwind utilities. `Ui*` components define theirs with `tv` from `tailwind-variants`, exported as `<name>Styles` and using `slots` when there's more than one element:
  ```ts
  export const tooltipStyles = tv({
    slots: {
      content: [
        'z-50 rounded-md bg-neutral-soft px-4 py-3 shadow-lg',
        'text-sm leading-none select-none',
        'motion-safe:animate-fade-slide-in',
      ],
      arrow: 'fill-neutral-soft stroke-neutral-soft',
    },
  })
  ```
- Break long class lists into an array, one line per concern: layout, then appearance, then state, then motion.
- App components put classes straight in the template.
- Colours are theme tokens (`neutral-soft`, `primary-strong`), never palette steps like `teal-600`, so every theme works in light and dark. The exception is the theme previews in `ThemeSelector.vue`, which show each theme's own colour. Primary is for interaction. Secondary is for anything that shows or shapes the sound.
- Shared styles are `@utility` rules in `src/styles/utilities/` (`glass`, `focus-ring`, `state-layer-*`, `scroll-area`).
- Elements that mount and unmount animate with the keyframe utilities in `animations.css`, because Reka waits for animations and not transitions. Elements that stay in the DOM use transitions. Both respect reduced motion (`motion-safe:` or `motion-reduce:`).
- Set font size and line height separately (`text-lg leading-6`), not with the `text-lg/6` shorthand.

## Shaders and uniforms

- **A uniform is a shader variable.** Only something declared and used in a `.vert` or `.frag` file is a uniform. Only uniforms go in `APP_UNIFORMS`, `ShaderProgram['uniforms']` and the shader control consts. A value that only the main thread uses is a plain const or store state, even if it feeds a uniform.
- **The shaders own the fractal maths.** The main thread keeps view state in screen units (`uPan`, `uViewZoom`) and turns input into those units. All mapping into fractal space (aspect, zoom, pan, rotation) happens in the shader and is never mirrored in JS.
- **Per-frame code only reads.** Render hooks and anything they call (`beforeRender`, `updateControls`) read values that are fixed per instance (`range`, `min`) and never recompute them. Compute those once where the instance is built.
- Shader controls are declared in `src/consts/shader-controls.ts` as `ShaderControl` entries (`slider`, `select` or `switch`), and `ShaderInput.vue` renders each one by its `type`. Don't hand-build a one-off control in a component.
- GLSL constants are SCREAMING_SNAKE (`SMOOTH_BAILOUT`, `PHOENIX_FACTOR`), with a short comment when the value needs a reason.
- Hot reload doesn't rebuild the `ShaderProgram`, and the store keeps its controls. After changing a shader, a uniform or a control list, check it with a full page reload.

## Pinia stores

Stores use the setup-function form: `defineStore('name', () => { ... })`. Inside:

- Each piece of state is a `ref` directly followed by its `set`/`toggle` function, as one group, with a blank line between groups.
- Single-line setters use an arrow body with an assignment in parentheses: `const setLoading = (value: boolean) => (loading.value = value)`.
- Wrapping the underlying controller goes through `controller.value?.method()` and returns its result.
- State built from consts takes a copy (`reactive(structuredClone(APP_UNIFORMS))`), so the const keeps holding the defaults that reset reads.
- A `toRaw` copy of reactive state is fine for reads that don't need tracking (`allControls` in `updateControls`). Any write the UI shows goes through the reactive object, or the view won't update.
- The return object lists everything the store exposes, one per line.

## Comments

The code is mostly uncommented. Names and small functions carry the meaning. Add a comment only when the _why_ isn't visible in the code: a workaround, a non-obvious constraint, a unit. JSDoc (`/** ... */`) is fine on a private helper whose behaviour has a gotcha. `// @ts-expect-error - <reason>` always includes a reason. Don't leave commented-out code.

## Tests

- Tests live in `test/`, mirroring `src/` (`src/audio/AudioAnalyser.ts` → `test/audio/AudioAnalyser.test.ts`). Browser API mocks go in `test/mocks/` and are registered from `test/setup.ts` with `vi.stubGlobal`.
- One top-level `describe` per class, named after it; nested `describe` per method or area (`'initialization'`, `'band getters'`, `'getFrequency'`).
- `it` titles start with `should`. With `it.each`, use `$field` placeholders in the title so each case names itself.
- A local `setup(...)` arrow function builds the object under test and assigns to `let` variables declared at the top of the `describe`.
- Use `expect(x)` with one argument. oxlint's `valid-expect` rejects a second message argument; parametrise with `it.each` instead.
- Import `describe`, `it`, `expect`, `vi` from `'vitest'`, never from `node:test`.
- When the code under test logs an expected error, silence and check it: `vi.spyOn(console, 'error').mockImplementation(() => {})`, assert it with `toHaveBeenCalledWith(...)`, then `mockRestore()`. Test output stays clean, and a missing log fails the test.
- Component tests live in `test/components/ui/`. They're black-box: mount the component and check what a user could see or do, not classes or colours. Their imports are `vue` and Vue Test Utils, then `vitest`, then `@/`.

## Commit messages

Conventional Commits, lowercase, imperative, no trailing period, with an optional scope for the area of the app: `feat: add shader option for formula power`, `fix(audio): prevent empty freq bands with small fft size`, `test(audio): add audio analyser tests`. Types used: `feat`, `fix`, `refactor`, `test`, `chore`, `style` (visual/UI styling changes, not code formatting).

## Branch names

[Conventional Branch](https://conventionalbranch.org): `<type>/<description>`, with `main` as the only branch without a type.

- Types: `feat/`, `fix/`, `hotfix/` (urgent fix for the live site), `refactor/` (a documented project extension), `chore/` (tooling, config, dependencies, docs, standalone tests) and `release/` (such as `release/v1.2.0`). Visible UI changes go under `feat/`. Use the short `feat/` and `fix/`, not `feature/` and `bugfix/`, to match the commit types.
- The description uses only lowercase letters, numbers, single hyphens between words, and dots. It never starts or ends with a hyphen or dot, and has no underscores, spaces or uppercase. Include the issue number when there is one: `fix/issue-42-empty-bands`.
- **When you create a branch yourself, use the `claude/` prefix instead of a type**, as the spec defines for AI agents: `claude/tab-capture`. `CONTRIBUTING.md` asks for AI-generated work to be identifiable in review.
- Don't rename existing branches that predate this convention.

## Before you finish

When you move, rename or remove anything (a uniform, a control, a field, an export), follow it through every writer, reader, definition, type and import, including the GLSL. Nothing should be left set but never read, declared but unused, or living in a layer it no longer belongs to.

Format what you touched with Prettier. `pnpm format` only covers `src/` and `worker/`, so for files elsewhere (such as `test/`) run `pnpm exec prettier --write <files>`. Then run `pnpm type-check` and `pnpm lint`, which runs oxlint, ESLint and then Stylelint, all with `--fix`. Read your diff once against the blank-line and naming rules above. Those are the parts no tool checks.
