import { useState } from 'react'
import { IAP_QUESTIONS } from '../data/questions'
import type { IAPAnswers } from '../types'

interface IAPQuestionsProps {
  answers: IAPAnswers
  onChange: (answers: IAPAnswers) => void
  onContinue: () => void
  onBack: () => void
}

export default function IAPQuestions({
  answers,
  onChange,
  onContinue,
  onBack,
}: IAPQuestionsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const question = IAP_QUESTIONS[currentIndex]
  const isLast = currentIndex === IAP_QUESTIONS.length - 1
  const isFirst = currentIndex === 0
  const currentValue = answers[question.key]
  const totalAnswered = IAP_QUESTIONS.filter(
    (q) => answers[q.key].trim().length > 0,
  ).length

  const updateAnswer = (val: string) => {
    onChange({ ...answers, [question.key]: val })
  }

  const handleNext = () => {
    if (isLast) {
      onContinue()
    } else {
      setCurrentIndex(currentIndex + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrev = () => {
    if (isFirst) {
      onBack()
    } else {
      setCurrentIndex(currentIndex - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 pt-12 animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-rose font-mono text-xs uppercase tracking-widest">
            Step 2 of 3 — Question {question.number} of {IAP_QUESTIONS.length}
          </p>
          <p className="text-xs text-ink/50">
            {totalAnswered} of {IAP_QUESTIONS.length} answered
          </p>
        </div>

        <ProgressBar
          current={currentIndex + 1}
          total={IAP_QUESTIONS.length}
        />
      </div>

      <div
        key={question.key}
        className="bg-white border-2 border-ink/10 rounded-2xl p-6 sm:p-8 animate-slide-up"
      >
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-display text-4xl font-semibold text-rose/40">
            {String(question.number).padStart(2, '0')}
          </span>
          <h2 className="heading-display text-2xl sm:text-3xl flex-1">
            {question.title}
          </h2>
        </div>

        <p className="text-ink/60 italic mb-6 ml-12">{question.subtitle}</p>

        <textarea
          className="input-field min-h-[160px] resize-y"
          placeholder={question.placeholder}
          value={currentValue}
          onChange={(e) => updateAnswer(e.target.value)}
          autoFocus
        />

        <p className="mt-3 text-sm text-ink/60 leading-relaxed">
          💡 {question.helper}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button onClick={handlePrev} className="btn-secondary">
          ← {isFirst ? 'Back to ICP' : 'Previous'}
        </button>
        <button onClick={handleNext} className="btn-primary">
          {isLast ? 'Generate my IAP package →' : 'Next question →'}
        </button>
      </div>

      {/* Quick jump */}
      <div className="mt-8 pt-6 border-t border-ink/10">
        <p className="text-xs uppercase tracking-widest text-ink/50 mb-3">
          Jump to a question
        </p>
        <div className="flex flex-wrap gap-2">
          {IAP_QUESTIONS.map((q, i) => {
            const answered = answers[q.key].trim().length > 0
            const isCurrent = i === currentIndex
            return (
              <button
                key={q.key}
                onClick={() => setCurrentIndex(i)}
                className={`w-9 h-9 rounded-full text-sm font-mono transition-all ${
                  isCurrent
                    ? 'bg-ink text-cream scale-110'
                    : answered
                      ? 'bg-rose/20 text-rose-dark hover:bg-rose/30'
                      : 'bg-ink/5 text-ink/40 hover:bg-ink/10'
                }`}
                aria-label={`Go to question ${q.number}`}
              >
                {q.number}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = (current / total) * 100
  return (
    <div className="w-full h-1 bg-ink/10 rounded-full overflow-hidden">
      <div
        className="h-full bg-rose transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
