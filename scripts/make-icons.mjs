// Builds PNG favicons and app icons from public/icons/favicon.svg with sharp.
import sharp from 'sharp'
import { readFile } from 'node:fs/promises'

const svg = await readFile('public/icons/favicon.svg')
const out = [
  ['public/icons/favicon-32.png', 32],
  ['public/icons/apple-touch-icon.png', 180],
  ['public/icons/icon-192.png', 192],
  ['public/icons/icon-512.png', 512],
]
for (const [file, size] of out) {
  await sharp(svg, { density: 72 * (size / 64) * 2 }).resize(size, size).png().toFile(file)
  console.log('wrote', file)
}
