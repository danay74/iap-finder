import { useEffect, useState } from 'react'
import Landing from './components/Landing'
import ICPIntake from './components/ICPIntake'
import IAPQuestions from './components/IAPQuestions'
import Results from './components/Results'
import type { IAPAnswers, ICP, Stage } from './types'
import { loadAnswers, loadICP, saveAnswers, saveICP } from './lib/storage'

const EMPTY_ICP: ICP = {
  industry: '',
  role: '',
  companySize: '',
  problem: '',
  hangouts: '',
  reads: '',
}

const EMPTY_ANSWERS: IAPAnswers = {
  whereTheyAsk: '',
  whoHasRelationship: '',
  whereIntentShows: '',
  influenceVsClicks: '',
  brandAlignment: '',
  qualitySignals: '',
  scalability: '',
  mutualValue: '',
}

export default function App() {
  const [stage, setStage] = useState<Stage>('landing')
  const [icp, setIcp] = useState<ICP>(EMPTY_ICP)
  const [answers, setAnswers] = useState<IAPAnswers>(EMPTY_ANSWERS)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedICP = loadICP()
    const savedAnswers = loadAnswers()
    if (savedICP) setIcp(savedICP)
    if (savedAnswers) setAnswers(savedAnswers)
  }, [])

  // Persist as the user works
  useEffect(() => {
    saveICP(icp)
  }, [icp])

  useEffect(() => {
    saveAnswers(answers)
  }, [answers])

  return (
    <div className="min-h-screen">
      <Header stage={stage} onReset={() => setStage('landing')} />

      <main className="pb-24">
        {stage === 'landing' && (
          <Landing onStart={() => setStage('icp')} />
        )}

        {stage === 'icp' && (
          <ICPIntake
            icp={icp}
            onChange={setIcp}
            onContinue={() => setStage('questions')}
            onBack={() => setStage('landing')}
          />
        )}

        {stage === 'questions' && (
          <IAPQuestions
            answers={answers}
            onChange={setAnswers}
            onContinue={() => setStage('results')}
            onBack={() => setStage('icp')}
          />
        )}

        {stage === 'results' && (
          <Results
            icp={icp}
            answers={answers}
            onBack={() => setStage('questions')}
            onRestart={() => {
              setIcp(EMPTY_ICP)
              setAnswers(EMPTY_ANSWERS)
              setStage('landing')
            }}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}

function Header({ stage, onReset }: { stage: Stage; onReset: () => void }) {
  return (
    <header className="border-b border-ink/10 bg-cream/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={onReset}
          className="flex items-center gap-2 group"
          aria-label="Back to start"
        >
          <span className="text-2xl">🎯</span>
          <span className="font-display font-semibold text-lg group-hover:text-rose transition-colors">
            IAP Finder
          </span>
        </button>

        {stage !== 'landing' && (
          <ProgressIndicator stage={stage} />
        )}
      </div>
    </header>
  )
}

function ProgressIndicator({ stage }: { stage: Stage }) {
  const steps: { key: Stage; label: string }[] = [
    { key: 'icp', label: 'ICP' },
    { key: 'questions', label: 'Questions' },
    { key: 'results', label: 'Results' },
  ]
  const currentIndex = steps.findIndex((s) => s.key === stage)

  return (
    <div className="flex items-center gap-2 text-sm">
      {steps.map((step, i) => (
        <div key={step.key} className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              i <= currentIndex
                ? 'bg-ink text-cream'
                : 'bg-ink/10 text-ink/50'
            }`}
          >
            {step.label}
          </span>
          {i < steps.length - 1 && (
            <span className="text-ink/30">→</span>
          )}
        </div>
      ))}
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8 mt-16">
      <div className="max-w-5xl mx-auto px-6 text-sm text-ink/60 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          Framework by{' '}
          <a
            href="https://danay.net"
            target="_blank"
            rel="noreferrer"
            className="text-rose hover:underline font-medium"
          >
            Danay
          </a>
          . Built with React.
        </p>
        <p className="text-xs">
          Your data stays in your browser. Nothing is sent anywhere.
        </p>
      </div>
    </footer>
  )
}
