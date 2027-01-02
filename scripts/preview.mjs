// Mostra o site pronto (.output/public) como o Cloudflare mostra: endereço sem .html, 404 de verdade, pedaço de vídeo, texto comprimido.
// Uso: npm run preview, e abrir http://localhost:8090. PORT=8093 npm run preview muda a porta.
// Só atende esta máquina. Para abrir no celular, no mesmo Wi-Fi: HOST=0.0.0.0 npm run preview
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { networkInterfaces } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

const ROOT = join(import.meta.dirname, '../.output/public'), PORT = process.env.PORT || 8090, HOST = process.env.HOST || '127.0.0.1'
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' }
const isFile = path => existsSync(path) && statSync(path).isFile()
const redirects = Object.fromEntries(readFileSync(join(import.meta.dirname, '../public/_redirects'), 'utf8').split('\n').filter(l => l && !l.startsWith('#')).map(l => l.split(/\s+/)))

createServer((req, res) => {
  let path = '/404', search = ''
  try { const url = new URL(req.url, 'http://localhost'); path = normalize(decodeURIComponent(url.pathname)); search = url.search } catch {}
  const go = redirects[path] || (path !== '/' && (path.endsWith('/') ? path.slice(0, -1) : path.endsWith('.html') && path.slice(0, -5)))
  if (go) return res.writeHead(301, { location: go + search }).end()

  let file = join(ROOT, path === '/' ? 'index.html' : path), status = 200
  if (!isFile(file)) file += '.html'
  if (!isFile(file)) { file = join(ROOT, '404.html'); status = 404 }
  const { size } = statSync(file), headers = { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }
  const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/)
  if (range) {
    const start = range[1] ? +range[1] : Math.max(0, size - range[2]), end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1
    if (start > end) return res.writeHead(416, { 'content-range': `bytes */${size}` }).end()
    res.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 })
    return createReadStream(file, { start, end }).pipe(res)
  }
  const accepts = req.headers['accept-encoding'] || '', encoding = accepts.includes('br') ? 'br' : accepts.includes('gzip') && 'gzip'
  if (encoding && /^text|xml/.test(headers['content-type'])) {
    const raw = readFileSync(file), body = encoding === 'br' ? brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }) : gzipSync(raw)
    return res.writeHead(status, { ...headers, 'content-encoding': encoding, 'vary': 'accept-encoding', 'content-length': body.length }).end(body)
  }
  res.writeHead(status, { ...headers, 'content-length': size })
  createReadStream(file).pipe(res)
}).listen(PORT, HOST, () => {
  console.log(`http://localhost:${PORT}`)
  if (HOST !== '127.0.0.1') for (const net of Object.values(networkInterfaces()).flat()) if (net.family === 'IPv4' && !net.internal) console.log(`http://${net.address}:${PORT}`)
})
