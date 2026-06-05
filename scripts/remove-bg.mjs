import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const input = path.join(__dirname, '../public/logo-m.png')
const output = path.join(__dirname, '../public/logo-m-transparent.png')

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const pixels = new Uint8Array(data)

for (let i = 0; i < pixels.length; i += 4) {
  const r = pixels[i]
  const g = pixels[i + 1]
  const b = pixels[i + 2]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const saturation = max === 0 ? 0 : (max - min) / max

  // Remove light, low-saturation background while keeping teal logo
  const isBackground =
    (max > 200 && saturation < 0.25) ||
    (max > 175 && r > 170 && g > 170 && b > 165 && saturation < 0.18)

  if (isBackground) {
    pixels[i + 3] = 0
  } else if (max > 150 && saturation < 0.35) {
    // Soft edge feathering
    pixels[i + 3] = Math.min(pixels[i + 3], Math.round(255 * (1 - (max - 150) / 80)))
  }
}

await sharp(Buffer.from(pixels), {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile(output)

console.log(`Saved transparent logo: ${output} (${info.width}x${info.height})`)
