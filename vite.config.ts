import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { forwardConsole: false },
  plugins: [
    devtools({ consolePiping: { enabled: !process.env.E2E } }),
    tanstackStart(),
    viteReact(),
  ],
})
