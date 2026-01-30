'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import TextInput from '@/components/text-input'
import ResultsSection from '@/components/results-section'

interface AnalysisResult {
  uppercase: string
  word_count: number
  char_count: number
  sentiment: string
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://YOUR_BACKEND_URL'

export default function Home() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${BACKEND_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error('Failed to analyze text')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while analyzing the text')
      console.error('[v0] Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setText('')
    setResult(null)
    setError('')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 text-balance">
            Smart Text Analyzer
          </h1>
          <p className="text-muted-foreground text-lg">
            Analyze your text with AI-powered insights
          </p>
        </div>

        <Card className="shadow-2xl border-border/50 backdrop-blur-sm">
          <div className="p-8">
            <TextInput value={text} onChange={setText} />

            {error && (
              <div className="mt-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <Button
                onClick={handleAnalyze}
                disabled={loading || !text.trim()}
                className="flex-1"
                size="lg"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                    Analyzing...
                  </span>
                ) : (
                  'Analyze Text'
                )}
              </Button>
              {text && (
                <Button
                  onClick={handleClear}
                  variant="outline"
                  size="lg"
                  className="px-6 bg-transparent"
                >
                  Clear
                </Button>
              )}
            </div>

            {result && <ResultsSection result={result} />}
          </div>
        </Card>

        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>Configure your backend URL with the NEXT_PUBLIC_BACKEND_URL environment variable</p>
        </div>
      </div>
    </main>
  )
}
