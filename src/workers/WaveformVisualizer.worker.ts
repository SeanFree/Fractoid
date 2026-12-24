/// <reference lib="webworker" />

import type { CanvasMessage } from './Canvas2DWorker'

import { Canvas2DWorker } from './Canvas2DWorker'

type TimeDomainUpdateMessage = Required<
  WorkerMessage<
    'timedomainupdate',
    {
      values: Uint8Array<ArrayBuffer>
    }
  >
>

type ColorUpdateMessage = Required<
  WorkerMessage<
    'colorupdate',
    {
      color: string
    }
  >
>

export type WaveformVisualizerMessage =
  | CanvasMessage
  | TimeDomainUpdateMessage
  | ColorUpdateMessage

class WaveformVisualizer extends Canvas2DWorker {
  private timeDomain = new Uint8Array()
  private color: string = 'oklch(0.65 0.114 185)'

  constructor() {
    super()

    addEventListener(
      'message',
      ({ data }: MessageEvent<WaveformVisualizerMessage>) => {
        if (data.type === 'timedomainupdate')
          this.timeDomain = data.payload.values
        if (data.type === 'colorupdate') this.color = data.payload.color
      },
    )
  }

  draw() {
    const { height, width } = this.ctx!.canvas
    const sliceWidth = width / this.timeDomain.length
    const centerY = 0.5 * height

    const points = Array.from(this.timeDomain, (v, i) => {
      const y = (v / 128) * centerY

      return [sliceWidth * i, y] as [number, number]
    })

    points.push([width, centerY])

    this.clear(0, 0, width, height)
    this.drawSegments({
      color: this.color,
      lineWidth: 2,
      points,
    })
  }
}

new WaveformVisualizer()
