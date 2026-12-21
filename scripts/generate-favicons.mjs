// Regenerates all favicons from public/avatar.png.
// Usage: npm run favicons
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const publicDir = path.join(root, 'public')
const source = path.join(publicDir, 'avatar.png')

// Fraction of the shorter side kept, and how far down the face is centered.
// Tuned for a portrait-style avatar so the face stays readable at 16-32px.
const CROP_RATIO = 0.58
const CENTER_Y = 0.53

await mkdir(publicDir, { recursive: true })
const image = sharp(await readFile(source))
const { width, height } = await image.metadata()
const side = Math.round(Math.min(width, height) * CROP_RATIO)
const left = Math.round((width - side) / 2)
const top = Math.max(0, Math.min(height - side, Math.round(height * CENTER_Y - side / 2)))

const face = () => image.clone().extract({ left, top, width: side, height: side })

for (const [name, size] of [
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await face().resize(size, size).png().toFile(path.join(publicDir, name))
}

// ICO container holding 16px and 32px PNG images.
const icoSizes = [16, 32]
const icoPngs = await Promise.all(icoSizes.map((size) => face().resize(size, size).png().toBuffer()))
const headerSize = 6
const entrySize = 16
const header = Buffer.alloc(headerSize + entrySize * icoSizes.length)
header.writeUInt16LE(0, 0) // reserved
header.writeUInt16LE(1, 2) // type: icon
header.writeUInt16LE(icoSizes.length, 4)

let offset = header.length
icoSizes.forEach((size, i) => {
  const entry = headerSize + i * entrySize
  header.writeUInt8(size, entry) // width (0 means 256)
  header.writeUInt8(size, entry + 1) // height
  header.writeUInt8(0, entry + 2) // palette colors
  header.writeUInt8(0, entry + 3) // reserved
  header.writeUInt16LE(1, entry + 4) // color planes
  header.writeUInt16LE(32, entry + 6) // bits per pixel
  header.writeUInt32LE(icoPngs[i].length, entry + 8)
  header.writeUInt32LE(offset, entry + 12)
  offset += icoPngs[i].length
})

await writeFile(path.join(publicDir, 'favicon.ico'), Buffer.concat([header, ...icoPngs]))
console.log(`Favicons generated from ${path.relative(root, source)} (face crop ${side}x${side} at ${left},${top}).`)
