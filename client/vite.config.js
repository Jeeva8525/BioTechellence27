import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(here, 'public/intro_images')

function introImagesPlugin() {
  const virtualId = 'virtual:intro-images'
  const resolvedId = '\0' + virtualId

  return {
    name: 'intro-images',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id !== resolvedId) return
      let images = []
      try {
        images = fs.readdirSync(imagesDir)
          .filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
          .map((f) => `/intro_images/${encodeURIComponent(f)}`)
      } catch {
        images = []
      }
      return `export default ${JSON.stringify(images)}`
    },
  }
}

export default defineConfig({
  plugins: [react(), introImagesPlugin()],
  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },
})
