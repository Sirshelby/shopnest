import { health } from '../../server/chat.js'

export default async () => Response.json(health())

export const config = { path: '/api/health' }
