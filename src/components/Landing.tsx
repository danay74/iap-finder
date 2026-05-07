interface LandingProps {
  onStart: () => void
}

export default function Landing({ onStart }: LandingProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-16 pb-12 animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-16">
        <p className="text-rose font-mono text-sm uppercase tracking-widest mb-6">
          Don&apos;t you want me, baby?
        </p>
        <h1 className="heading-display text-5xl sm:text-6xl md:text-7xl leading-[1.05] mb-6">
          Your ICP isn&apos;t ignoring you.
          <br />
          <span className="text-rose italic">They just don&apos;t know you yet.</span>
        </h1>
        <p className="text-lg sm:text-xl text-ink/70 max-w-2xl mx-auto leading-relaxed">
          The fastest way to become wanted is to be introduced by someone your
          audience already trusts. This tool helps you find that someone — your{' '}
          <strong className="text-ink">Ideal Affiliate Partner.</strong>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={onStart} className="btn-primary text-base">
            Find your IAP →
          </button>
          <a
            href="https://danay.net/dont-you-want-me-why-your-icp-isnt-ignoring-you-they-just-dont-know-you-yet/"
            target="_blank"
            rel="noreferrer"
            className="text-ink/60 hover:text-rose transition-colors text-sm underline"
          >
            Read the blog post that started this
          </a>
        </div>
      </div>

      {/* ICP vs IAP table */}
      <section className="mb-16 animate-slide-up">
        <h2 className="heading-display text-2xl mb-6 text-center">
          ICP vs. IAP — the obligatory table
        </h2>
        <div className="bg-white border-2 border-ink/10 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-2 divide-x divide-ink/10">
            <div className="p-6 bg-ink/[0.02]">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-4">
                ICP
              </h3>
              <ul className="space-y-2 text-sm">
                <li>Your target customer</li>
                <li>You&apos;re trying to reach them</li>
                <li>You build trust over time</li>
                <li>Conversion happens here</li>
                <li>Found through data &amp; research</li>
                <li>Success = conversion rate</li>
              </ul>
            </div>
            <div className="p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-rose mb-4">
                IAP
              </h3>
              <ul className="space-y-2 text-sm">
                <li>Your customer&apos;s trusted source</li>
                <li>They already have them</li>
                <li>Trust is already established</li>
                <li>Decision starts here</li>
                <li>Found through relationship mapping</li>
                <li>Success = quality of referred leads</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="mb-12">
        <h2 className="heading-display text-2xl mb-6 text-center">
          What you&apos;ll walk away with
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <FeatureCard
            emoji="📄"
            title="IAP Profile"
            description="A one-pager describing your ideal partner archetype, where they show up, and what they care about."
          />
          <FeatureCard
            emoji="🔍"
            title="Research Plan"
            description="Exactly where to look, communities to map, content to audit, and AI prompts to speed it up."
          />
          <FeatureCard
            emoji="🤝"
            title="Pitch Framework"
            description="What to offer beyond a commission. Includes an opening message template you can actually send."
          />
        </div>
      </section>

      <p className="text-center text-sm text-ink/50 italic">
        Takes about 10 minutes. No login. Nothing leaves your browser.
      </p>
    </div>
  )
}

function FeatureCard({
  emoji,
  title,
  description,
}: {
  emoji: string
  title: string
  description: string
}) {
  return (
    <div className="bg-white border-2 border-ink/10 rounded-2xl p-6 hover:border-rose transition-colors">
      <div className="text-3xl mb-3">{emoji}</div>
      <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-ink/70 leading-relaxed">{description}</p>
    </div>
  )
}
