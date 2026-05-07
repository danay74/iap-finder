import type { GeneratedOutput, ICP } from '../types'

export function buildMarkdown(icp: ICP, output: GeneratedOutput): string {
  const { profile, plan, pitch } = output
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return `# Your IAP Package

*Generated ${date}*

---

## Your ICP (for reference)

- **Industry:** ${icp.industry || '_(not provided)_'}
- **Role:** ${icp.role || '_(not provided)_'}
- **Company size:** ${icp.companySize || '_(not provided)_'}
- **Problem you solve:** ${icp.problem || '_(not provided)_'}
- **Where they hang out:** ${icp.hangouts || '_(not provided)_'}
- **What they read/listen to:** ${icp.reads || '_(not provided)_'}

---

## 1. Your IAP Profile

### Archetype
**${profile.archetype}**

### Where they show up
${bullets(profile.whereTheyShowUp)}

### What they care about
${bullets(profile.whatTheyCareAbout)}

### Why they would partner with you
${bullets(profile.whyTheyWouldPartner)}

### Red flags. Pass on partners who…
${bullets(profile.redFlags)}

---

## 2. Your Research Action Plan

### Do these this week
${bullets(plan.immediateActions)}

### Communities to map
${bullets(plan.communitiesToMap)}

### Content to audit
${bullets(plan.contentToAudit)}

### Prompts to feed your AI of choice
${plan.aiPrompts.map((p, i) => `${i + 1}. ${p}`).join('\n\n')}

---

## 3. Your Partnership Pitch Framework

### Positioning
${pitch.positioning}

### What to offer (beyond a commission)
${bullets(pitch.whatToOffer)}

### What NOT to say
${bullets(pitch.whatNotToSay)}

### Opening message template

\`\`\`
${pitch.openingMessage}
\`\`\`

---

*Built with IAP Finder. Framework by Danay (danay.net)*
`
}

function bullets(items: string[]): string {
  if (!items.length) return '_(none added yet)_'
  return items.map((item) => `- ${item}`).join('\n')
}

export function downloadMarkdown(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
