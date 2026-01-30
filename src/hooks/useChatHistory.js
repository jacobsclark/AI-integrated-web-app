import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'ai-chat-history'

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // ignore
  }
}

export function useChatHistory() {
  const [history, setHistory] = useState(loadHistory)

  useEffect(() => {
    saveHistory(history)
  }, [history])

  const addEntry = useCallback((prompt, response) => {
    setHistory((prev) => [
      ...prev,
      { id: crypto.randomUUID(), prompt, response, at: new Date().toISOString() },
    ])
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [])

  return { history, addEntry, clearHistory }
}
