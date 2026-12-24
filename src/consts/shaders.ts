import type { ShaderProgramConfig, ShaderProgramUniforms } from '@/types'

export const SHADER_CONFIG_DEFAULT: ShaderProgramConfig = {
  animate: false,
  attachTo: document.body,
  autoResize: false,
  height: 500,
  render: true,
  width: 500,
}

export const VIEW_ZOOM_MIN = 0.5

export const VIEW_ZOOM_MAX = 1000

export const WHEEL_ZOOM_SPEED = 0.002

export const RENDER_HOOK_TYPES = {
  afterRender: 'afterRender',
  beforeRender: 'beforeRender',
}

export const SHADER_PROGRAM_EVENTS = {
  ...RENDER_HOOK_TYPES,
  destroy: 'destroy',
}

export const APP_UNIFORMS = {
  uBaseColor: {
    type: '3fv',
    value: [0, 0, 0],
  },
  uC: {
    type: '2fv',
    value: [-0.302, 0.672],
  },
  uCRotation: {
    type: '1f',
    value: 0.756,
  },
  uFractalType: {
    type: '1i',
    value: 0,
  },
  uGlowIntensity: {
    type: '1f',
    value: 0.391,
  },
  uHueBase: {
    type: '1f',
    value: 0.225,
  },
  uHueMultiplier: {
    type: '1f',
    value: 0.012,
  },
  uHueRange: {
    type: '1f',
    value: 0.217,
  },
  uLightnessBase: {
    type: '1f',
    value: 0.15,
  },
  uLightnessRange: {
    type: '1f',
    value: 0.61,
  },
  uOrbitTrap: {
    type: '1i',
    value: 0,
  },
  uPan: {
    type: '2fv',
    value: [0, 0],
  },
  uPower: {
    type: '1i',
    value: 3,
  },
  uResolution: {
    type: '2fv',
    value: [SHADER_CONFIG_DEFAULT.width, SHADER_CONFIG_DEFAULT.height],
  },
  uRotateScene: {
    type: '1i',
    value: 1,
  },
  uSaturationBase: {
    type: '1f',
    value: 0.45,
  },
  uSaturationRange: {
    type: '1f',
    value: 0.68,
  },
  uShadingType: {
    type: '1i',
    value: 1,
  },
  uTime: {
    type: '1f',
    value: 0,
  },
  uTimeUpdateHue: {
    type: '1i',
    value: 1,
  },
  uTrapWidth: {
    type: '1f',
    value: 0.03,
  },
  uViewZoom: {
    type: '1f',
    value: 1,
  },
  uZMax: {
    type: '1f',
    value: 1,
  },
  uZoom: {
    type: '1f',
    value: 0.38,
  },
  uZoomRange: {
    type: '1f',
    value: 0.62,
  },
} satisfies ShaderProgramUniforms
