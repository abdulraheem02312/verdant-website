// DEVELOPMENT ONLY: writes flat tone placeholders for images that do not exist yet,
// so layouts can be built before the real photography is generated.
// Placeholders are flagged in the manifest ("placeholder": true) so none can slip into the final site.
import sharp from 'sharp'
import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import path from 'node:path'
import { imageList, dims } from './image-list.mjs'

const MANIFEST = 'src/data/image-manifest.json'
let manifest = {}
try {
  manifest = JSON.parse(await readFile(MANIFEST, 'utf8'))
} catch {}

const tones = ['#D9EDE5', '#CFE3D9', '#E4EADF', '#DCE6D6']
let i = 0
for (const [key, o] of Object.entries(imageList)) {
  const file = path.join('public/images', `${key}.webp`)
  const exists = await access(file).then(() => true, () => false)
  if (exists && manifest[key] && !manifest[key].placeholder) continue
  const [w, h] = dims[o]
  const tone = tones[i++ % tones.length]
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${tone}"/>
    <g transform="translate(${w / 2 - 48} ${h / 2 - 48}) scale(2)" fill="#183D32" opacity="0.12">
      <path d="M24 3C35.6 11 39.2 21.4 37.3 29.6C35.7 36.6 30.6 41.7 24 45C17.4 41.7 12.3 36.6 10.7 29.6C8.8 21.4 12.4 11 24 3Z"/>
    </g></svg>`)
  await mkdir(path.dirname(file), { recursive: true })
  const img = sharp(svg)
  await img.clone().webp({ quality: 60 }).toFile(file)
  await img.clone().resize({ width: 720 }).webp({ quality: 60 }).toFile(file.replace('.webp', '-sm.webp'))
  manifest[key] = { w, h, placeholder: true }
  if (key.startsWith('products/')) {
    const d = file.replace('.webp', '-detail.webp')
    await img.clone().webp({ quality: 60 }).toFile(d)
    await img.clone().resize({ width: 720 }).webp({ quality: 60 }).toFile(d.replace('.webp', '-sm.webp'))
    manifest[`${key}-detail`] = { w, h, placeholder: true }
  }
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log('placeholders written; total manifest entries', Object.keys(manifest).length)
