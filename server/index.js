/**
 * Minimal API proxy so the frontend never sees the OpenAI API key.
 * Set OPENAI_API_KEY in .env or environment.
 */
import http from 'http'
import https from 'https'
import dotenv from 'dotenv'

dotenv.config()

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || ''
const PORT = Number(process.env.PORT) || 3001

if (!OPENAI_API_KEY) {
  console.warn('Warning: OPENAI_API_KEY not set. Set it in .env to use the chat API.')
}

const requestListener = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  if (req.method !== 'POST' || req.url !== '/api/chat') {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not found' }))
    return
  }

  let body = ''
  req.on('data', (chunk) => { body += chunk })
  req.on('end', () => {
    if (!OPENAI_API_KEY) {
      res.writeHead(503, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Server: OPENAI_API_KEY not configured' }))
      return
    }
    let payload
    try {
      payload = JSON.parse(body)
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Invalid JSON body' }))
      return
    }
    const messages = Array.isArray(payload.messages) ? payload.messages : [{ role: 'user', content: String(payload.prompt || payload.message || '') }]
    const requestBody = JSON.stringify({
      model: payload.model || 'gpt-3.5-turbo',
      messages,
    })
    const options = {
      hostname: 'api.openai.com',
      port: 443,
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Length': Buffer.byteLength(requestBody),
      },
    }
    const proxy = https.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { 'Content-Type': proxyRes.headers['content-type'] || 'application/json' })
      proxyRes.pipe(res)
    })
    proxy.on('error', (err) => {
      res.writeHead(502, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Upstream error: ' + err.message }))
    })
    proxy.write(requestBody)
    proxy.end()
  })
}

const server = http.createServer(requestListener)
server.listen(PORT, () => {
  console.log(`API proxy running at http://localhost:${PORT}`)
})
