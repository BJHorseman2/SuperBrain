import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import Anthropic from '@anthropic-ai/sdk'
import { GoogleGenerativeAI } from '@google/generative-ai'

interface ModelResponse {
  model: string
  response: string
  error?: string
  timestamp: number
}

// Initialize clients
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null

const anthropic = process.env.ANTHROPIC_API_KEY ? new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
}) : null

const google = process.env.GOOGLE_API_KEY ? new GoogleGenerativeAI(
  process.env.GOOGLE_API_KEY
) : null

async function askGPT4(question: string): Promise<ModelResponse> {
  const startTime = Date.now()
  try {
    if (!openai) {
      throw new Error('OpenAI API key not configured')
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [{ role: 'user', content: question }],
      max_tokens: 500,
    })

    return {
      model: 'GPT-4',
      response: completion.choices[0]?.message?.content || 'No response',
      timestamp: Date.now() - startTime,
    }
  } catch (error: any) {
    return {
      model: 'GPT-4',
      response: '',
      error: error.message || 'Failed to get response',
      timestamp: Date.now() - startTime,
    }
  }
}

async function askClaude(question: string): Promise<ModelResponse> {
  const startTime = Date.now()
  try {
    if (!anthropic) {
      throw new Error('Anthropic API key not configured')
    }

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [{ role: 'user', content: question }],
    })

    const content = message.content[0]
    const text = content.type === 'text' ? content.text : 'No response'

    return {
      model: 'Claude 3.5 Sonnet',
      response: text,
      timestamp: Date.now() - startTime,
    }
  } catch (error: any) {
    return {
      model: 'Claude 3.5 Sonnet',
      response: '',
      error: error.message || 'Failed to get response',
      timestamp: Date.now() - startTime,
    }
  }
}

async function askGemini(question: string): Promise<ModelResponse> {
  const startTime = Date.now()
  try {
    if (!google) {
      throw new Error('Google API key not configured')
    }

    const model = google.getGenerativeModel({ model: 'gemini-pro' })
    const result = await model.generateContent(question)
    const response = await result.response
    const text = response.text()

    return {
      model: 'Gemini Pro',
      response: text,
      timestamp: Date.now() - startTime,
    }
  } catch (error: any) {
    return {
      model: 'Gemini Pro',
      response: '',
      error: error.message || 'Failed to get response',
      timestamp: Date.now() - startTime,
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json()

    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      )
    }

    // Query all models in parallel
    const [gpt4Response, claudeResponse, geminiResponse] = await Promise.all([
      askGPT4(question),
      askClaude(question),
      askGemini(question),
    ])

    const responses = [gpt4Response, claudeResponse, geminiResponse]

    return NextResponse.json({
      responses,
      question,
    })
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
