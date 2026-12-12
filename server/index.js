// TheShopNest Node server: runs the chatbot API locally and can serve the built site.
// On Netlify the same API runs as functions (see netlify/functions/).
import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleChat, health, hasCredentials, MODEL } from './chat.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (_req, res) => res.json(health()))
app.post('/api/chat', async (req, res) => {
  const { status, body } = await handleChat(req.body)
  res.status(status).json(body)
})

// Serve the production build
const dist = path.join(here, '..', 'dist')
app.use(express.static(dist))
app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))

const port = process.env.PORT || 3001
app.listen(port, () =>
  console.log(`TheShopNest server on http://localhost:${port} (AI ${hasCredentials() ? `on, ${MODEL}` : 'off: set ANTHROPIC_API_KEY to enable'})`),
)
