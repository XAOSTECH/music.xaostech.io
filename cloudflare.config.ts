import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'xaostech-music',
    compatibilityDate: '2025-12-31',
    compatibilityFlags: ['nodejs_compat', 'disable_nodejs_process_v2'],
    domains: ['music.xaostech.io'],
    env: {
      CACHE: bindings.kv({ id: process.env.KV_CACHE_ID }),
      SESSIONS_KV: bindings.kv({ id: process.env.KV_SESSIONS_ID }),
      API: bindings.worker({ worker: 'xaostech-api-production' }),
      CACHE_TTL: bindings.text('3600'),
    },
  },
});
