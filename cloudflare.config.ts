import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'fractoid',
    compatibilityDate: '2026-11-26',
    entrypoint: 'worker/index.ts',
    workersDev: false,
    assets: {
      runWorkerFirst: ['/api/*'],
    },
    env: {
      FRACTOID: bindings.r2({
        name: 'fractoid',
        dev: {
          remote: true,
        },
      }),
      ASSETS: bindings.assets(),
    },
  },
})
