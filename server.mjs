// Serves the looper on localhost (YouTube refuses embeds from file:// pages)
// and opens it in your default browser. Ctrl-C to stop.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'

const PORT = Number(process.env.PORT ?? 8000)
const ADDRESS = `http://localhost:${PORT}/`
const PAGE = new URL('./index.html', import.meta.url)

const server = createServer(async (req, res) => {
  const path = (req.url ?? '/').split('?')[0]
  if (path !== '/' && path !== '/index.html') {
    res.writeHead(404).end('Not found')
    return
  }
  try {
    const html = await readFile(PAGE)
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(html)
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
