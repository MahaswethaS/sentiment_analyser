'use client';

interface TextInputProps {
  value: string
  onChange: (value: string) => void
}

export default function TextInput({ value, onChange }: TextInputProps) {
  const charCount = value.length
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0

  return (
    <div className="space-y-3">
      <label htmlFor="text-input" className="block text-sm font-semibold text-foreground">
        Enter your text
      </label>
      <textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full min-h-56 p-4 bg-background/50 border border-input rounded-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
        aria-label="Text input for analysis"
      />
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>{charCount} characters</span>
        <span>{wordCount} words</span>
      </div>
    </div>
  )
}
