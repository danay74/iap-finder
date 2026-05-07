import type { ICP } from '../types'

interface ICPIntakeProps {
  icp: ICP
  onChange: (icp: ICP) => void
  onContinue: () => void
  onBack: () => void
}

export default function ICPIntake({
  icp,
  onChange,
  onContinue,
  onBack,
}: ICPIntakeProps) {
  const update = (field: keyof ICP) => (value: string) =>
    onChange({ ...icp, [field]: value })

  const isValid = icp.industry.trim() && icp.role.trim() && icp.problem.trim()

  return (
    <div className="max-w-2xl mx-auto px-6 pt-12 animate-fade-in">
      <div className="mb-8">
        <p className="text-rose font-mono text-xs uppercase tracking-widest mb-2">
          Step 1 of 3
        </p>
        <h2 className="heading-display text-3xl sm:text-4xl mb-3">
          Quick — who&apos;s your ICP?
        </h2>
        <p className="text-ink/70">
          You&apos;ve probably done this work already. We just need the
          headlines so the IAP output knows what to anchor to.
        </p>
      </div>

      <div className="bg-white border-2 border-ink/10 rounded-2xl p-6 sm:p-8 space-y-6">
        <Field
          label="Industry / niche"
          placeholder="e.g., B2B SaaS, sustainable beauty, fractional finance"
          value={icp.industry}
          onChange={update('industry')}
          required
        />

        <Field
          label="Role or persona"
          placeholder="e.g., ops manager, indie creator, busy parent"
          value={icp.role}
          onChange={update('role')}
          required
        />

        <Field
          label="Company size or life stage"
          placeholder="e.g., 50-person company, mom of toddlers, solo founder"
          value={icp.companySize}
          onChange={update('companySize')}
        />

        <Field
          label="The problem you solve for them"
          placeholder="e.g., disorganized handoffs between teams, no time to plan dinners"
          value={icp.problem}
          onChange={update('problem')}
          required
          textarea
        />

        <Field
          label="Where they hang out"
          placeholder="e.g., LinkedIn, r/Entrepreneur, the Ops Geeks Slack"
          value={icp.hangouts}
          onChange={update('hangouts')}
        />

        <Field
          label="What they read or listen to"
          placeholder="e.g., Lenny's Newsletter, the My First Million podcast"
          value={icp.reads}
          onChange={update('reads')}
        />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button onClick={onBack} className="btn-secondary">
          ← Back
        </button>
        <button
          onClick={onContinue}
          disabled={!isValid}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next: the 8 questions →
        </button>
      </div>

      {!isValid && (
        <p className="text-xs text-ink/50 mt-3 text-right">
          Fill in industry, role, and problem to continue.
        </p>
      )}
    </div>
  )
}

interface FieldProps {
  label: string
  placeholder: string
  value: string
  onChange: (val: string) => void
  required?: boolean
  textarea?: boolean
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  required,
  textarea,
}: FieldProps) {
  return (
    <div>
      <label className="label">
        {label}
        {required && <span className="text-rose ml-1">*</span>}
      </label>
      {textarea ? (
        <textarea
          className="input-field min-h-[80px] resize-y"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className="input-field"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}
