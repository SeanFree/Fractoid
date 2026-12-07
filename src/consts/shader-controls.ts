import type { AudioChannelID, ShaderControl, UiSelectOption } from '@/types'
import { AUDIO_CHANNELS } from './audio'

export const COLOR_CONTROLS: ShaderControl[] = [
  {
    label: 'Hue Base',
    min: 0,
    max: 1,
    step: 0.001,
    uniformName: 'uHueBase',
  },
  {
    channel: AUDIO_CHANNELS.MID,
    label: 'Hue Range',
    min: 0,
    max: 1,
    step: 0.001,
    uniformName: 'uHueRange',
  },
  {
    label: 'Hue Multiplier',
    min: 0.001,
    max: 0.1,
    step: 0.001,
    uniformName: 'uHueMultiplier',
  },
  {
    channel: AUDIO_CHANNELS.SUB_BASS,
    label: 'Saturation Base',
    min: 0,
    max: 1,
    step: 0.01,
    uniformName: 'uSaturationBase',
  },
  {
    label: 'Saturation Range',
    min: 0,
    max: 1,
    step: 0.01,
    uniformName: 'uSaturationRange',
  },
  {
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Lightness Base',
    min: 0,
    max: 1,
    step: 0.01,
    uniformName: 'uLightnessBase',
  },
  {
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Lightness Range',
    min: 0,
    max: 1,
    step: 0.01,
    uniformName: 'uLightnessRange',
  },
]

export const FRACTAL_CONTROLS: ShaderControl[] = [
  {
    uniformName: 'uTrapWidth',
    label: 'Trap Width',
    max: 0.5,
    min: 0.01,
    step: 0.001,
  },
  {
    uniformName: 'uPower',
    label: 'Power',
    min: 2,
    max: 4,
    step: 1,
    disableAttach: true,
  },
  {
    uniformName: 'uC[0]',
    label: 'C Base X',
    max: 1.5,
    min: -1.5,
    step: 0.001,
    origin: 0,
  },
  {
    uniformName: 'uC[1]',
    label: 'C Base Y',
    max: 1.5,
    min: -1.5,
    step: 0.001,
    origin: 0,
  },
  {
    uniformName: 'uCRotateRange',
    channel: AUDIO_CHANNELS.HIGH_MID,
    label: 'C Rotate Range',
    max: 2,
    min: 0,
    step: 0.001,
  },
  {
    uniformName: 'uZMax',
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Z Max',
    max: 2,
    min: 1,
    step: 0.01,
  },
]

export const SCENE_CONTROLS: ShaderControl[] = [
  {
    uniformName: 'uZoom',
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Zoom',
    max: 1,
    min: 0,
    step: 0.01,
  },
  {
    uniformName: 'uZoomRange',
    channel: AUDIO_CHANNELS.BASS,
    label: 'Zoom Range',
    max: 1,
    min: 0,
    step: 0.01,
  },
  {
    uniformName: 'uGlowIntensity',
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Glow Intensity',
    max: 1,
    min: 0,
    step: 0.01,
  },
]

export const AUDIO_CHANNEL_OPTIONS: UiSelectOption<AudioChannelID | null>[] = [
  {
    label: 'None',
    value: null,
  },
  {
    label: 'Sub Bass',
    value: AUDIO_CHANNELS.SUB_BASS!,
  },
  {
    label: 'Bass',
    value: AUDIO_CHANNELS.BASS!,
  },
  {
    label: 'Low Mid',
    value: AUDIO_CHANNELS.LOW_MID!,
  },
  {
    label: 'Mid',
    value: AUDIO_CHANNELS.MID!,
  },
  {
    label: 'High Mid',
    value: AUDIO_CHANNELS.HIGH_MID!,
  },
  {
    label: 'Presence',
    value: AUDIO_CHANNELS.PRESENCE!,
  },
  {
    label: 'Brilliance',
    value: AUDIO_CHANNELS.BRILLIANCE!,
  },
]

export const FRACTAL_TYPE_OPTIONS: UiSelectOption<number>[] = [
  {
    label: 'Julia',
    value: 0,
  },
  {
    label: 'Burning Ship',
    value: 1,
  },
  {
    label: 'Tricorn',
    value: 2,
  },
  {
    label: 'Celtic',
    value: 3,
  },
  {
    label: 'Phoenix',
    value: 4,
  },
  {
    label: 'Lambda',
    value: 5,
  },
]

// A starting C for each type, since few values look good in all of them
export const FRACTAL_TYPE_C: [number, number][] = [
  [-0.302, 0.672],
  [-0.945, -0.112],
  [0.162, -0.513],
  [-0.854, 0.171],
  [-0.379, 0.521],
  [1.032, -0.596],
]
