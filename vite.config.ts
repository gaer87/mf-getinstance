import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

const moduleFederationConfig = {
    name: 'host',
    filename: 'remoteEntry-[hash].js',
    remotes: {},
    exposes: {},
    shared: {
        react: {
            singleton: true,
        },
        'react-dom': {
            singleton: true,
        },
    },
    shareStrategy: 'loaded-first',
    dts: false,
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
      react(),
      federation(moduleFederationConfig)
  ],
})
