import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const here = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(here, '../client/public/intro_images')
const distDir = path.join(here, '../client/dist')
const port = process.env.PORT || 5000

const app = express()

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI).catch((err) => console.error(err.message))
}

app.use('/intro_images', express.static(imagesDir))

app.get('/api/intro-images', async (req, res) => {
  try {
    const files = await fs.promises.readdir(imagesDir)
    const images = files
      .filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/intro_images/${encodeURIComponent(f)}`)
    res.json(images)
  } catch {
    res.json([])
  }
})

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get('*', (req, res) => res.sendFile(path.join(distDir, 'index.html')))
}

if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`Server running on port ${port}`))
}

export default app
