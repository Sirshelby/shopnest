import { handleChat } from '../../server/chat.js'

export default async (req) => {
  if (req.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 })
  const payload = await req.json().catch(() => null)
  const { status, body } = await handleChat(payload)
  return Response.json(body, { status })
}

export const config = { path: '/api/chat' }
