/**
 * Chat API: calls our backend proxy which forwards to OpenAI.
 */
const API_BASE = '/api'

export async function sendChatMessage(messages) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = data.error || data.message || `HTTP ${res.status}`
    throw new Error(message)
  }
  const content = data.choices?.[0]?.message?.content
  if (content == null) throw new Error('Invalid API response')
  return content
}
