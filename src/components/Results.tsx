import { useMemo, useState } from 'react'
import { generateIAPOutput } from '../lib/generator'
import { buildMarkdown, downloadMarkdown } from '../lib/export'
import type { IAPAnswers, ICP } from '../types'

interface ResultsProps {
  icp: ICP
  answers: IAPAnswers
  onBack: () => void
  onRestart: () => void
}

type Tab = 'profile' | 'plan' | 'pitch'

export default function Results({
  icp,
  answers,
  onBack,
  onRestart,
}: ResultsProps) {
  const output = useMemo(
    () => generateIAPOutput(icp, answers),
    [icp, answers],
  )
  const [tab, setTab] = useState<Tab>('profile')

  const handleDownload = () => {
    const md = buildMarkdown(icp, output)
    const stamp = new Date().toISOString().slice(0, 10)
    downloadMarkdown(`iap-package-${stamp}.md`, md)
  }

  return (
    <div className="max-w-4xl mx-auto px-6 pt-12 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <p className="text-rose font-mono text-xs uppercase tracking-widest mb-2">
          Step 3 of 3 — Your IAP Package
        </p>
        <h2 className="heading-display text-3xl sm:text-4xl mb-3">
          Meet your{' '}
          <span className="italic text-rose">
            {output.profile.archetype}
          </span>
          .
        </h2>
        <p className="text-ink/70">
          Below is your full IAP package: profile, research plan, and pitch
          framework. Download the whole thing as Markdown when you&apos;re
          ready.
        </p>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <TabButton active={tab === 'profile'} onClick={() => setTab('profile')}>
            📄 Profile
          </TabButton>
          <TabButton active={tab === 'plan'} onClick={() => setTab('plan')}>
            🔍 Research Plan
          </TabButton>
          <TabButton active={tab === 'pitch'} onClick={() => setTab('pitch')}>
            🤝 Pitch
          </TabButton>
        </div>
        <button onClick={handleDownload} className="btn-primary">
          ↓ Download as Markdown
        </button>
      </div>

      {/* Content */}
      <div className="bg-white border-2 border-ink/10 rounded-2xl p-6 sm:p-10 animate-slide-up">
        {tab === 'profile' && <ProfileView output={output.profile} />}
        {tab === 'plan' && <PlanView output={output.plan} />}
        {tab === 'pitch' && <PitchView output={output.pitch} />}
      </div>

      {/* Footer actions */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button onClick={onBack} className="btn-secondary">
          ← Edit my answers
        </button>
        <button
          onClick={onRestart}
          className="text-sm text-ink/60 hover:text-rose underline"
        >
          Start over with a new ICP
        </button>
      </div>

      <p className="text-center text-xs text-ink/50 italic mt-12">
        And for the love of God, use AI to map this faster. It knows things.
      </p>
    </div>
  )
}

// --- subviews ---

function ProfileView({ output }: { output: ReturnType<typeof generateIAPOutput>['profile'] }) {
  return (
    <div className="space-y-8">
      <Section title="Archetype">
        <p className="text-2xl font-display font-semibold text-rose">
          {output.archetype}
        </p>
      </Section>

      <Section title="Where they show up">
        <BulletList items={output.whereTheyShowUp} />
      </Section>

      <Section title="What they care about">
        <BulletList items={output.whatTheyCareAbout} />
      </Section>

      <Section title="Why they would partner with you">
        <BulletList items={output.whyTheyWouldPartner} />
      </Section>

      <Section title="Red flags — pass on partners who…">
        <BulletList items={output.redFlags} />
      </Section>
    </div>
  )
}

function PlanView({ output }: { output: ReturnType<typeof generateIAPOutput>['plan'] }) {
  return (
    <div className="space-y-8">
      <Section title="Do these this week">
        <BulletList items={output.immediateActions} />
      </Section>

      <Section title="Communities to map">
        <BulletList items={output.communitiesToMap} />
      </Section>

      <Section title="Content to audit">
        <BulletList items={output.contentToAudit} />
      </Section>

      <Section title="Prompts to feed your AI of choice">
        <ol className="space-y-4">
          {output.aiPrompts.map((p, i) => (
            <li
              key={i}
              className="flex gap-3 bg-ink/[0.03] border border-ink/10 rounded-lg p-4"
            >
              <span className="font-mono text-rose font-semibold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-mono text-sm text-ink/80 leading-relaxed">
                {p}
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}

function PitchView({ output }: { output: ReturnType<typeof generateIAPOutput>['pitch'] }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output.openingMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-8">
      <Section title="Positioning">
        <p className="text-ink/80 leading-relaxed text-lg">
          {output.positioning}
        </p>
      </Section>

      <Section title="What to offer (beyond a commission)">
        <BulletList items={output.whatToOffer} />
      </Section>

      <Section title="What NOT to say">
        <BulletList items={output.whatNotToSay} />
      </Section>

      <Section title="Opening message template">
        <div className="relative">
          <pre className="bg-ink text-cream p-6 rounded-lg font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {output.openingMessage}
          </pre>
          <button
            onClick={handleCopy}
            className="absolute top-4 right-4 px-3 py-1 bg-cream/10 hover:bg-cream/20 text-cream text-xs rounded-md transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </Section>
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h3 className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-3">
        {title}
      </h3>
      {children}
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  if (!items.length) {
    return (
      <p className="text-ink/40 italic text-sm">
        Nothing here yet — go back and fill in more detail to get richer output.
      </p>
    )
  }
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-rose mt-1.5">•</span>
          <span className="flex-1 text-ink/80 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active
          ? 'bg-ink text-cream'
          : 'bg-transparent text-ink/60 hover:text-ink hover:bg-ink/5'
      }`}
    >
      {children}
    </button>
  )
}
