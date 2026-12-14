// Converts the raw generated images in assets-src/<folder>/<name>.(png|jpg|webp)
// into optimised WebP files in public/images/<folder>/, plus a small manifest with
// intrinsic sizes so every <img> gets width/height (no layout shift).
//
//   <name>.webp      full size (long edge capped at 2000 px)
//   <name>-sm.webp   720 px wide version for phones and small cards
//   products only:   <name>-detail.webp (+ -sm), a tighter crop used for hover and gallery
import sharp from 'sharp'
import { readdir, mkdir, writeFile, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets-src'
const OUT = 'public/images'
const MANIFEST = 'src/data/image-manifest.json'
const SMALL_W = 720
const MAX_EDGE = 2000

// Merge into the existing manifest so entries not regenerated here are kept.
let manifest = {}
try {
  manifest = JSON.parse(await readFile(MANIFEST, 'utf8'))
} catch {}

async function write(img, file, width) {
  const pipeline = img.clone().resize({ width, withoutEnlargement: true })
  const info = await pipeline.webp({ quality: 80, effort: 5, smartSubsample: true }).toFile(file)
  return info
}

async function processOne(folder, fileName) {
  const name = fileName.replace(/\.(png|jpe?g|webp)$/i, '')
  const input = path.join(SRC, folder, fileName)
  const outDir = path.join(OUT, folder)
  await mkdir(outDir, { recursive: true })

  const base = sharp(input).rotate()
  const meta = await base.metadata()
  const scale = Math.min(1, MAX_EDGE / Math.max(meta.width, meta.height))
  const fullW = Math.round(meta.width * scale)
  const fullH = Math.round(meta.height * scale)

  await write(base, path.join(outDir, `${name}.webp`), fullW)
  await write(base, path.join(outDir, `${name}-sm.webp`), Math.min(SMALL_W, fullW))
  manifest[`${folder}/${name}`] = { w: fullW, h: fullH }

  if (folder === 'products') {
    // Detail crop: upper-centre of the frame (foliage or object detail), same aspect ratio.
    const cw = Math.round(meta.width * 0.6)
    const ch = Math.round(meta.height * 0.6)
    const left = Math.round((meta.width - cw) / 2)
    const top = Math.round(meta.height * 0.1)
    const crop = sharp(input).rotate().extract({ left, top, width: cw, height: ch })
    await write(crop, path.join(outDir, `${name}-detail.webp`), Math.min(cw, fullW))
    await write(crop, path.join(outDir, `${name}-detail-sm.webp`), Math.min(SMALL_W, cw))
    manifest[`${folder}/${name}-detail`] = { w: Math.min(cw, fullW), h: Math.round((Math.min(cw, fullW) / cw) * ch) }
  }

  if (folder === 'hero') {
    await mkdir(path.join(OUT, 'og'), { recursive: true })
    await sharp(input)
      .resize(1200, 630, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OUT, 'og', 'verdant-og.jpg'))
  }
  console.log('ok', `${folder}/${name}`, `${fullW}x${fullH}`)
}

const folders = (await readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name)
for (const folder of folders) {
  const files = (await readdir(path.join(SRC, folder))).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  for (const f of files) {
    const s = await stat(path.join(SRC, folder, f))
    if (s.size > 0) await processOne(folder, f)
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')
console.log(`manifest: ${Object.keys(sorted).length} entries`)
