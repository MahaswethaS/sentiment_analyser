import { Card } from '@/components/ui/card'

interface AnalysisResult {
  uppercase: string
  word_count: number
  char_count: number
  sentiment: string
}

interface ResultsSectionProps {
  result: AnalysisResult
}

const getSentimentColor = (sentiment: string): string => {
  switch (sentiment.toLowerCase()) {
    case 'positive':
      return 'bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400'
    case 'negative':
      return 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-400'
    case 'neutral':
      return 'bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400'
    default:
      return 'bg-gray-500/10 border-gray-500/30 text-gray-700 dark:text-gray-400'
  }
}

const getSentimentIcon = (sentiment: string): string => {
  switch (sentiment.toLowerCase()) {
    case 'positive':
      return '😊'
    case 'negative':
      return '😞'
    case 'neutral':
      return '😐'
    default:
      return '🤔'
  }
}

export default function ResultsSection({ result }: ResultsSectionProps) {
  return (
    <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-foreground mb-4">Analysis Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4 bg-card/50 border-border/30">
          <div className="text-sm text-muted-foreground mb-1">Word Count</div>
          <div className="text-3xl font-bold text-foreground">{result.word_count}</div>
        </Card>

        <Card className="p-4 bg-card/50 border-border/30">
          <div className="text-sm text-muted-foreground mb-1">Character Count</div>
          <div className="text-3xl font-bold text-foreground">{result.char_count}</div>
        </Card>
      </div>

      <Card className="p-4 bg-card/50 border-border/30">
        <div className="text-sm text-muted-foreground mb-2">Sentiment Analysis</div>
        <div className={`inline-flex items-center gap-3 px-4 py-3 rounded-lg border ${getSentimentColor(result.sentiment)}`}>
          <span className="text-2xl">{getSentimentIcon(result.sentiment)}</span>
          <span className="font-semibold text-lg">{result.sentiment}</span>
        </div>
      </Card>

      <Card className="p-4 bg-card/50 border-border/30">
        <div className="text-sm text-muted-foreground mb-2">Uppercase Version</div>
        <div className="bg-background/50 p-4 rounded-lg text-foreground break-words max-h-40 overflow-y-auto">
          <p className="text-sm leading-relaxed">{result.uppercase || '(empty)'}</p>
        </div>
      </Card>
    </div>
  )
}
