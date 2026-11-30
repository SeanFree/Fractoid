import { reactive, shallowRef, toRaw } from 'vue'
import { defineStore } from 'pinia'
import { APP_UNIFORMS, RENDER_HOOK_TYPES } from '@/consts'
import { ShaderProgram } from '@/shaders'

import type {
  AudioChannelID,
  ShaderControl,
  ShaderProgramUniform,
  ShaderProgramUniforms,
} from '@/types'
import {
  COLOR_CONTROLS,
  FRACTAL_CONTROLS,
  SCENE_CONTROLS,
} from '@/consts/shader-controls'

const reUniformIndex = /^(\w+)(?:\[(\d)\])?$/

export type ShaderControlState = ShaderControl & {
  index?: number
  range: number
}

type GetChannelValue = (id: AudioChannelID) => number

const createControls = (controls: ShaderControl[]): ShaderControlState[] =>
  controls.map((control) => {
    const [, uniformName, index] = control.uniformName.match(reUniformIndex)!

    return {
      ...control,
      index: index === undefined ? undefined : +index,
      range: control.max - control.min,
      uniformName: uniformName!,
    }
  })

export const useShadersStore = defineStore('shaders', () => {
  const program = shallowRef<ShaderProgram>()

  const uniforms = reactive<ShaderProgramUniforms>(APP_UNIFORMS)

  const controls = reactive({
    scene: createControls(SCENE_CONTROLS),
    color: createControls(COLOR_CONTROLS),
    fractal: createControls(FRACTAL_CONTROLS),
  })

  const allControls = Object.values(toRaw(controls)).flat()

  const getControlValue = ({
    index,
    uniformName,
  }: ShaderControlState): number => {
    const value = uniforms[uniformName]!.value

    return index === undefined ? (value as number) : (value as number[])[index]!
  }

  const setControlValue = (
    { index, uniformName }: ShaderControlState,
    value: number
  ) => {
    if (index === undefined) return setUniform(uniformName, value)

    const values = uniforms[uniformName]!.value as [number, number]

    values[index] = value

    setUniform(uniformName, values)
  }

  const setControlChannel = (
    control: ShaderControlState,
    channel?: AudioChannelID
  ) => (control.channel = channel)

  const create = (
    fragSource: string,
    vertSource: string,
    parent?: HTMLElement
  ): void => {
    if (!program.value) {
      program.value = new ShaderProgram({
        fragSource,
        vertSource,
        uniforms,
        config: {
          animate: true,
          attachTo: parent,
          autoResize: true,
          height: window.innerHeight,
          width: window.innerWidth,
        },
      })
    }
  }

  const updateControls = (getChannelValue: GetChannelValue) => {
    for (const control of allControls) {
      if (control.channel === undefined) continue

      const value = getChannelValue(control.channel)

      setControlValue(control, control.min + value * control.range)
    }
  }

  const getUniform = (
    name: string,
    transform: (value: ShaderProgramUniform['value']) => unknown = (value) =>
      value
  ) => {
    return transform(uniforms[name]?.value)
  }

  const setUniform = (name: string, value: ShaderProgramUniform['value']) => {
    program.value!.setUniform(name, value)
    uniforms[name]!.value = value
  }

  const destroy = () => {
    program.value?.destroy()
    program.value = undefined
  }

  return {
    controls,
    getControlValue,
    setControlValue,
    setControlChannel,
    updateControls,
    create,
    destroy,
    program,
    uniforms,
    getUniform,
    setUniform,
    on(
      when = RENDER_HOOK_TYPES.beforeRender,
      fn: (...args: unknown[]) => unknown
    ) {
      return program.value!.on(when, fn)
    },
  }
})
