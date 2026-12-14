// Local image relay (dev only, 127.0.0.1:5199). Run: node scripts/image-relay.mjs "<project folder>"
// The ChatGPT tab posts each generated image here as a form upload; only names from image-list are saved into assets-src.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const project = process.argv[2]
const { imageList } = await import(pathToFileURL(path.join(project, 'scripts', 'image-list.mjs')).href)
const allowed = new Set(Object.keys(imageList))

const page = `<!doctype html><meta charset="utf-8"><title>VERDANT image relay</title>
<body style="font:14px system-ui;padding:20px;background:#f7f8f1;color:#192b24">
<b>VERDANT image relay</b> (local only). Keep this tab open.<pre id="log"></pre>
<script>
const allowed = 'https://chatgpt.com'
const log = document.getElementById('log')
window.addEventListener('message', async (e) => {
  if (e.origin !== allowed || !e.data || !e.data.name) return
  const { name, buf, id } = e.data
  try {
    const r = await fetch('/save?name=' + encodeURIComponent(name), { method: 'POST', body: buf })
    const t = await r.text()
    log.textContent += name + ': ' + t + '\\n'
    e.source.postMessage({ id, ok: r.ok, t }, e.origin)
  } catch (err) {
    e.source.postMessage({ id, ok: false, t: String(err) }, e.origin)
  }
})
if (window.opener) window.opener.postMessage({ relayReady: true }, allowed)
</script>`

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')
    if (req.method === 'GET' && url.pathname === '/relay') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      return res.end(page)
    }
    if (req.method === 'POST' && url.pathname === '/upload') {
      // Multipart form POST from the ChatGPT tab: fields name, back, file. Saves, then redirects back.
      const chunks = []
      req.on('data', (c) => chunks.push(c))
      req.on('end', async () => {
        try {
          const body = Buffer.concat(chunks)
          const form = await new Request('http://localhost/upload', { method: 'POST', headers: { 'content-type': req.headers['content-type'] }, body }).formData()
          const name = String(form.get('name') || '')
          const back = String(form.get('back') || '')
          const file = form.get('file')
          if (!allowed.has(name) || !file || typeof file === 'string') throw new Error('bad upload: ' + name)
          const buf = Buffer.from(await file.arrayBuffer())
          const isPng = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
          const isWebp = buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP'
          const isJpg = buf[0] === 0xff && buf[1] === 0xd8
          if (!isPng && !isWebp && !isJpg) throw new Error('not an image')
          const ext = isPng ? 'png' : isWebp ? 'webp' : 'jpg'
          for (const e of ['png', 'webp', 'jpg']) fs.rmSync(path.join(project, 'assets-src', `${name}.${e}`), { force: true })
          const out = path.join(project, 'assets-src', `${name}.${ext}`)
          fs.mkdirSync(path.dirname(out), { recursive: true })
          fs.writeFileSync(out, buf)
          console.log(new Date().toISOString(), 'saved', out, buf.length)
          if (back.startsWith('https://chatgpt.com/')) {
            res.writeHead(303, { location: back })
            return res.end()
          }
          res.writeHead(200)
          res.end('saved')
        } catch (err) {
          console.log('upload error', String(err))
          res.writeHead(400, { 'content-type': 'text/plain' })
          res.end(String(err))
        }
      })
      return
    }
    if (req.method === 'POST' && url.pathname === '/save') {
      const name = url.searchParams.get('name') || ''
      if (!allowed.has(name)) {
        res.writeHead(400)
        return res.end('name not in image list')
      }
      const chunks = []
      req.on('data', (c) => chunks.push(c))
      req.on('end', () => {
        const buf = Buffer.concat(chunks)
        const isPng = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
        const isWebp = buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP'
        const isJpg = buf[0] === 0xff && buf[1] === 0xd8
        if (!isPng && !isWebp && !isJpg) {
          res.writeHead(415)
          return res.end('not an image')
        }
        const ext = isPng ? 'png' : isWebp ? 'webp' : 'jpg'
        const out = path.join(project, 'assets-src', `${name}.${ext}`)
        fs.mkdirSync(path.dirname(out), { recursive: true })
        fs.writeFileSync(out, buf)
        console.log(new Date().toISOString(), 'saved', out, buf.length)
        res.writeHead(200)
        res.end(`saved ${buf.length} bytes`)
      })
      return
    }
    res.writeHead(404)
    res.end()
  })
  .listen(5199, '127.0.0.1', () => console.log('relay on http://localhost:5199/relay'))
