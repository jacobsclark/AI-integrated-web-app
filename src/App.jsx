import { useCallback, useEffect, useRef, useState } from 'react'
import { HiPaperAirplane, HiArrowPath } from 'react-icons/hi2'
import { sendChatMessage } from './api'
import { useChatHistory } from './hooks/useChatHistory'

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [pendingMessage, setPendingMessage] = useState(null)
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const promptRef = useRef(null)
  const messagesEndRef = useRef(null)
  const { history, addEntry, clearHistory } = useChatHistory()

  const hasChat = history.length > 0 || response != null || loading
  const isInitial = !hasChat

  useEffect(() => {
    const t = setTimeout(() => promptRef.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (hasChat) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
        })
      })
    }
  }, [hasChat])

  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault()
      const text = (prompt || '').trim()
      if (!text || loading) return
      setError(null)
      setResponse(null)
      setPendingMessage(text)
      setPrompt('')
      setLoading(true)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
        })
      })
      try {
        const content = await sendChatMessage([{ role: 'user', content: text }])
        setResponse(content)
        addEntry(text, content)
        setPendingMessage(null)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            promptRef.current?.focus()
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
          })
        })
      } catch (err) {
        setError(err.message || 'Request failed')
        setPendingMessage(null)
      } finally {
        setLoading(false)
      }
    },
    [prompt, loading, addEntry]
  )

  const handleClear = useCallback(() => {
    setPrompt('')
    setPendingMessage(null)
    setResponse(null)
    setError(null)
    clearHistory()
    setTimeout(() => promptRef.current?.focus(), 0)
  }, [clearHistory])

  const inputBar = (
    <form
      className="w-full flex items-center gap-2 py-2 px-3 bg-surface border border-border rounded-full transition-[border-color] focus-within:border-accent"
      onSubmit={handleSubmit}
    >
      <input
        ref={promptRef}
        type="text"
        className="flex-1 w-full min-w-0 py-2 px-1 bg-transparent border-none text-zinc-100 text-[0.9375rem] outline-none placeholder:text-text-muted disabled:opacity-70 disabled:cursor-not-allowed"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask anything"
        disabled={loading}
        aria-label="Ask anything"
        autoComplete="off"
      />
      <button
        type="submit"
        className="shrink-0 w-9 h-9 flex items-center justify-center bg-accent text-white border-none rounded-full p-0 transition-colors hover:enabled:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={loading || !prompt.trim()}
        aria-label="Send"
      >
        <HiPaperAirplane className="w-5 h-5" aria-hidden />
      </button>
    </form>
  )

  if (isInitial) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8 px-6">
          <div className="w-full max-w-[560px] flex flex-col items-center gap-6">
            <h1 className="m-0 text-[1.75rem] font-semibold text-zinc-100 text-center">
              What can I help with?
            </h1>
            <div className="w-full">
              {inputBar}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 flex items-center justify-between py-4 px-6 border-b border-border bg-bg z-10">
        <h1 className="m-0 text-lg font-semibold">AI Chat</h1>
        <button
          type="button"
          className="bg-transparent border-none text-text-muted text-sm py-1 px-2 m-0 transition-colors hover:text-zinc-100"
          onClick={handleClear}
        >
          Clear
        </button>
      </header>

      <main className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto py-6 px-6 pt-20 pb-28 flex flex-col gap-4">
          <div className="flex justify-start">
            <div className="max-w-[85%] py-3 px-4 rounded-2xl bg-surface border border-border text-zinc-100 text-[0.9375rem] leading-relaxed whitespace-pre-wrap break-words [&>p]:m-0 [&>p]:mb-2 [&>p:last-child]:mb-0">
              <p>Hey there! 👋</p>
              <p>How&apos;s it going? What can I help you with today?</p>
            </div>
          </div>

          {history.map((entry) => (
            <div key={entry.id}>
              <div className="flex justify-start">
                <div className="max-w-[85%] py-3 px-4 rounded-2xl bg-accent text-white text-[0.9375rem] leading-relaxed whitespace-pre-wrap break-words ml-auto">
                  {entry.prompt}
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[85%] py-3 px-4 rounded-2xl bg-surface border border-border text-zinc-100 text-[0.9375rem] leading-relaxed whitespace-pre-wrap break-words">
                  {entry.response}
                </div>
              </div>
            </div>
          ))}

          {loading && pendingMessage && (
            <div className="flex justify-start">
              <div className="max-w-[85%] py-3 px-4 rounded-2xl bg-accent text-white text-[0.9375rem] leading-relaxed whitespace-pre-wrap break-words ml-auto">
                {pendingMessage}
              </div>
            </div>
          )}
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[85%] py-3 px-4 rounded-2xl bg-surface border border-border text-zinc-100 text-[0.9375rem] leading-relaxed flex items-center gap-2">
                <HiArrowPath className="w-5 h-5 shrink-0 animate-spin text-text-muted" aria-hidden />
                <span className="text-text-muted">Thinking…</span>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-start">
              <div className="w-full py-3 px-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm" role="alert">
                {error}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="fixed bottom-0 left-0 right-0 py-4 px-6 pb-6 border-t border-border bg-bg z-10">
          {inputBar}
        </div>
      </main>
    </div>
  )
}
