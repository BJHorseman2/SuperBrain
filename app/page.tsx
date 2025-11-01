'use client'

import { useState } from 'react'

interface ModelResponse {
  model: string
  response: string
  error?: string
  timestamp: number
}

export default function Home() {
  const [question, setQuestion] = useState('')
  const [responses, setResponses] = useState<ModelResponse[]>([])
  const [loading, setLoading] = useState(false)

  const askModels = async () => {
    if (!question.trim()) return

    setLoading(true)
    setResponses([])

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })

      const data = await res.json()
      setResponses(data.responses)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      askModels()
    }
  }

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          SuperBrain
        </h1>
        <p className="text-gray-600 text-lg">
          Ask every major AI model the same question. Compare answers side by side.
        </p>
      </div>

      {/* Input Section */}
      <div className="mb-12">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything... (Press Enter to submit, Shift+Enter for new line)"
            className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            onClick={askModels}
            disabled={loading || !question.trim()}
            className="mt-4 w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Asking all models...' : 'Ask All Models'}
          </button>
        </div>
      </div>

      {/* Responses Grid */}
      {responses.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Responses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {responses.map((resp, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {resp.model}
                  </h3>
                  {resp.error && (
                    <span className="text-xs text-red-500 font-medium">Error</span>
                  )}
                </div>
                {resp.error ? (
                  <p className="text-sm text-red-600 bg-red-50 p-3 rounded">
                    {resp.error}
                  </p>
                ) : (
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {resp.response}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {['GPT-4', 'Claude', 'Gemini'].map((model) => (
            <div
              key={model}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse"
            >
              <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
