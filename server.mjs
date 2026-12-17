// Serves the looper on localhost (YouTube refuses embeds from file:// pages)
// and opens it in your default browser. Ctrl-C to stop.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'

const PORT = Number(process.env.PORT ?? 8000)
const ADDRESS = `http://localhost:${PORT}/`
const PAGE = { file: new URL('./index.html', import.meta.url), type: 'text/html; charset=utf-8' }
const FILES = {
  '/': PAGE,
  '/index.html': PAGE,
  '/favicon.svg': { file: new URL('./favicon.svg', import.meta.url), type: 'image/svg+xml' },
}

const server = createServer(async (req, res) => {
  const path = (req.url ?? '/').split('?')[0]
  const served = FILES[path]
  if (!served) {
    res.writeHead(404).end('Not found')
    return
  }
  try {
    const body = await readFile(served.file)
    res.writeHead(200, { 'Content-Type': served.type, 'Cache-Control': 'no-store' })
    res.end(body)
  } catch (err) {
    res.writeHead(500).end(String(err))
  }
})

server.on('error', err => {
  if (err.code === 'EADDRINUSE') console.error(`Port ${PORT} is already in use. Try: PORT=8001 npm start`)
  else console.error(err)
  process.exit(1)
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Serving at ${ADDRESS} (Ctrl-C to stop)`)
  if (!process.env.NO_OPEN) execFile('open', [ADDRESS])
})
