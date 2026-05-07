import type {
  GeneratedOutput,
  IAPAnswers,
  IAPProfile,
  ICP,
  PartnershipPitch,
  ResearchPlan,
} from '../types'

/**
 * Core generator: turns ICP + 8 answers into a 3-part output.
 *
 * This is the rules-based MVP. To swap in Claude API generation later,
 * replace this function with one that calls /api/generate and conforms
 * to the same GeneratedOutput shape. Components don't need to change.
 */
export function generateIAPOutput(
  icp: ICP,
  answers: IAPAnswers,
): GeneratedOutput {
  return {
    profile: generateProfile(icp, answers),
    plan: generateResearchPlan(icp, answers),
    pitch: generatePartnershipPitch(icp, answers),
  }
}

function generateProfile(icp: ICP, answers: IAPAnswers): IAPProfile {
  const archetype = inferArchetype(icp, answers)

  const whereTheyShowUp = splitIntoBullets(answers.whereTheyAsk).concat(
    splitIntoBullets(answers.whereIntentShows),
  )

  const whatTheyCareAbout = [
    `Solving "${icp.problem}" for people like ${icp.role || 'their audience'}`,
    `Being seen as a trusted voice — not a salesperson`,
    `Recommendations that don't blow up their credibility`,
    ...splitIntoBullets(answers.brandAlignment),
  ]

  const whyTheyWouldPartner = splitIntoBullets(answers.mutualValue)

  const redFlags = [
    'Audience size with no engagement (volume without trust)',
    'No history of recommending other tools or partners',
    'Will only work transactionally — link, login, vibes',
    'Audience overlap looks right on paper but intent is wrong',
  ]

  return {
    archetype,
    whereTheyShowUp: dedupe(whereTheyShowUp),
    whatTheyCareAbout: dedupe(whatTheyCareAbout),
    whyTheyWouldPartner: dedupe(whyTheyWouldPartner),
    redFlags,
  }
}

function generateResearchPlan(icp: ICP, answers: IAPAnswers): ResearchPlan {
  const immediateActions = [
    `Ask your last 5–10 best customers: "Who or what did you trust before you found us?" Patterns matter.`,
    `Pull a list of every organic referrer from the last 90 days. That's your warmest IAP signal.`,
    `Search "${icp.problem || 'your problem space'}" + "review" / "vs" / "best" — note who keeps showing up.`,
    `Audit the top 3 communities you listed: who are the moderators and most-replied-to voices?`,
  ]

  const communitiesToMap = splitIntoBullets(answers.whereTheyAsk).map(
    (c) =>
      `${c} — list moderators, top contributors, and anyone tagged for advice.`,
  )

  const contentToAudit = splitIntoBullets(answers.whoHasRelationship).map(
    (c) =>
      `${c} — read 3–5 recent pieces, note tone, audience response, and any partnerships they already have.`,
  )

  const aiPrompts = buildAIPrompts(icp)

  return {
    immediateActions,
    communitiesToMap: dedupe(communitiesToMap),
    contentToAudit: dedupe(contentToAudit),
    aiPrompts,
  }
}

function generatePartnershipPitch(
  icp: ICP,
  answers: IAPAnswers,
): PartnershipPitch {
  // icp.problem is used in the opening message; answers.mutualValue feeds the offer.
  const positioning = `You're not pitching an affiliate program. You're proposing a partnership with someone whose audience already trusts them — and giving them more reasons to keep that trust.`

  const offerItems = splitIntoBullets(answers.mutualValue)
  const whatToOffer = offerItems.length
    ? offerItems
    : [
        'A dedicated landing page tailored to their audience',
        'A custom offer or discount their audience can\'t get elsewhere',
        'Co-created content (podcast, webinar, guest post)',
        'A monthly check-in to share what\'s working',
        'Early access to new features or products',
      ]

  const whatNotToSay = [
    `Don't lead with "we pay X% commission." That makes you a transaction, not a partner.`,
    `Don't ask for "more volume" before you've earned the relationship.`,
    `Don't drop a generic affiliate link with no context. They will ghost you.`,
    `Don't pitch their audience back to them — they know their audience better than you do.`,
  ]

  const audienceMention = icp.role
    ? icp.role.toLowerCase()
    : 'the people you reach'

  const openingMessage = `Hey [Name],

I've been following your work on [specific thing they wrote/posted/did]. The way you talk about ${icp.problem || '[their problem space]'} is the reason I'm reaching out — your audience of ${audienceMention} is exactly who we built [Your Product] for.

I'm not pitching a generic affiliate link. I'd love to explore a real partnership: ${whatToOffer.slice(0, 2).join(', ').toLowerCase()}, and a quick call to figure out what would actually be useful for your audience (not just for us).

If there's interest, I'll send a 1-pager. If not, no hard feelings — I'll keep reading.

— [Your Name]`

  return {
    positioning,
    whatToOffer: dedupe(whatToOffer),
    whatNotToSay,
    openingMessage,
  }
}

// --- helpers ---

function inferArchetype(icp: ICP, answers: IAPAnswers): string {
  const signal = (
    answers.whoHasRelationship +
    ' ' +
    answers.whereTheyAsk
  ).toLowerCase()

  if (signal.includes('podcast')) return 'The Trusted Podcast Host'
  if (signal.includes('newsletter') || signal.includes('substack'))
    return 'The Insider Newsletter Writer'
  if (signal.includes('youtube') || signal.includes('video'))
    return 'The Educational Creator'
  if (signal.includes('consultant') || signal.includes('coach'))
    return 'The Embedded Consultant'
  if (
    signal.includes('community') ||
    signal.includes('slack') ||
    signal.includes('discord') ||
    signal.includes('facebook group')
  )
    return 'The Community Anchor'
  if (signal.includes('linkedin')) return 'The LinkedIn Operator-Voice'
  if (signal.includes('reddit') || signal.includes('forum'))
    return 'The Forum Sage'

  return icp.industry
    ? `The ${capitalize(icp.industry)} Insider`
    : 'The Trusted Voice'
}

function buildAIPrompts(icp: ICP): string[] {
  const niche = icp.industry || '[your industry]'
  const role = icp.role || '[your ICP role]'
  const problem = icp.problem || '[the problem you solve]'

  return [
    `"List 20 podcasts where ${role}s in ${niche} are regular listeners or guests. For each, give the host name, audience size estimate, and a recent episode topic that suggests they'd care about ${problem}."`,
    `"Find 15 Substack/newsletter writers who write specifically for ${role}s in ${niche}. Prioritize ones with engaged comment sections, not just big lists."`,
    `"Identify the top 10 consultants or fractional ${role}s who publish content on LinkedIn about ${problem}. Note their posting cadence and which posts get the most replies (not just likes)."`,
    `"Map the most active communities (Slack, Discord, Facebook, Circle, Reddit) where ${role}s discuss ${problem}. For each, name the moderator and the 3 most-tagged 'go-to' people."`,
    `"Given my ICP — ${role} in ${niche} dealing with ${problem} — and the partner archetype I described, brainstorm 25 specific people, brands, or creators who fit. Format as a table with name, platform, why-they-fit, and how-to-find-them."`,
  ]
}

function splitIntoBullets(text: string): string[] {
  if (!text) return []
  return text
    .split(/[,\n;•·]/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
}

function dedupe<T>(arr: T[]): T[] {
  const seen = new Set<string>()
  return arr.filter((item) => {
    const key = String(item).toLowerCase().trim()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function capitalize(s: string): string {
  if (!s) return s
  return s.charAt(0).toUpperCase() + s.slice(1)
}
