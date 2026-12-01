export interface ParametricEqBand {
  type: 'lowshelf' | 'peaking' | 'highshelf'
  frequency: number
  gain: number
  q: number
}

export class ParametricEqualizer {
  private filters: BiquadFilterNode[]
  private bands: ParametricEqBand[]

  constructor() {}
}
