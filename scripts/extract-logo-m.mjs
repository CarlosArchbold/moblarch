import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const src = path.join(__dirname, '../public/logo-oficial.png')

const outDir = path.join(__dirname, '../public')
const outHi = path.join(outDir, 'logo-m-hd.png')

const meta = await sharp(src).metadata()
const w = meta.width
const h = meta.height

// Solo la M del logo oficial (sin tocar su diseño)
const crop = {
  left: Math.round(w * 0.08),
  top: Math.round(h * 0.02),
  width: Math.round(w * 0.84),
  height: Math.round(h * 0.52),
}

let pipeline = sharp(src).extract(crop).ensureAlpha()

const { data, info } = await pipeline.raw().toBuffer({ resolveWithObject: true })
const pixels = new Uint8Array(data)

for (let i = 0; i < pixels.length; i += 4) {
  const r = pixels[i]
  const g = pixels[i + 1]
  const b = pixels[i + 2]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const sat = max === 0 ? 0 : (max - min) / max

  // Solo quitar fondo blanco/gris claro; la M teal queda opaca al 100%
  const isBg = max > 238 && sat < 0.12

  if (isBg) {
    pixels[i + 3] = 0
  } else if (max > 220 && sat < 0.2) {
    const t = Math.min(1, (max - 220) / 25)
    pixels[i + 3] = Math.round(255 * (1 - t))
  } else {
    pixels[i + 3] = 255
  }
}

await sharp(Buffer.from(pixels), {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png({ compressionLevel: 6 })
  .toFile(outHi)

console.log(`Saved ${outHi} (${info.width}x${info.height})`)
