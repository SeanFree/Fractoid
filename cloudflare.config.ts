import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    assets: {
      runWorkerFirst: ['/api/*'],
    },
    compatibilityDate: '2026-11-26',
    domains: ['fractoid.dev'],
    entrypoint: 'worker/index.ts',
    env: {
      ASSETS: bindings.assets(),
      FRACTOID: bindings.r2({
        dev: {
          remote: true,
        },
        name: 'fractoid',
      }),
    },
    name: 'fractoid',
    observability: {
      enabled: true,
    },
    previewUrls: false,
    workersDev: false,
  },
})
