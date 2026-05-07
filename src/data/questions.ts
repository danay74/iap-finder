import type { IAPQuestionKey } from '../types'

export interface IAPQuestion {
  key: IAPQuestionKey
  number: number
  title: string
  subtitle: string
  placeholder: string
  helper: string
}

// The 8 questions, lifted straight from the IAP framework.
export const IAP_QUESTIONS: IAPQuestion[] = [
  {
    key: 'whereTheyAsk',
    number: 1,
    title: 'Where is your ICP asking questions before they buy?',
    subtitle: 'Not where they convert. Where they hesitate.',
    placeholder:
      'e.g., r/Entrepreneur, the #ops-leaders Slack, indie hacker Substack comment threads, the "Ops Geeks" Facebook group...',
    helper:
      'Think Reddit threads, niche Facebook groups, YouTube comments, Slack communities, industry forums. That\'s where doubt lives.',
  },
  {
    key: 'whoHasRelationship',
    number: 2,
    title: 'Who already has the relationship you wish you had?',
    subtitle: 'Someone already earned that trust. Go find them.',
    placeholder:
      'e.g., specific creators, consultants, podcast hosts, newsletter writers, community moderators...',
    helper:
      'Name names if you can. Even "the person my last 3 customers mentioned" is a real lead.',
  },
  {
    key: 'whereIntentShows',
    number: 3,
    title: 'Where does intent show up early?',
    subtitle: 'Searches. Communities. Tools. Conversations. Who sees it first?',
    placeholder:
      'e.g., review sites, comparison content, "best X for Y" Google searches, niche directories...',
    helper:
      'The earlier in the buying journey someone surfaces, the more powerful their introduction is.',
  },
  {
    key: 'influenceVsClicks',
    number: 4,
    title: 'Can this partner influence behavior, or just send clicks?',
    subtitle: 'A click is a moment. Influence is the reason someone clicks, buys, and sticks around.',
    placeholder:
      'What separates an influencer from a poster? List the signals you look for...',
    helper:
      'Volume metrics lie. Comments, replies, "I bought this because she said so" — those tell the truth.',
  },
  {
    key: 'brandAlignment',
    number: 5,
    title: 'Do they align with your brand and compliance standards?',
    subtitle: 'The wrong partner can cost you more than no partner.',
    placeholder:
      'e.g., values alignment, content tone, audience overlap, compliance non-negotiables...',
    helper: 'Be specific. "Family-friendly" or "no MLM history" both count.',
  },
  {
    key: 'qualitySignals',
    number: 6,
    title: 'What does quality actually look like from them?',
    subtitle: 'Not leads. Not volume. Outcomes.',
    placeholder:
      'e.g., LTV of referred customers, retention, product fit, low refund rate, organic word-of-mouth...',
    helper:
      'Define the outcome a quality referral produces, not the number of referrals.',
  },
  {
    key: 'scalability',
    number: 7,
    title: 'Can they scale with you?',
    subtitle: 'Or are you building on one post and a prayer?',
    placeholder:
      'Recurring content cadence, growing audience, willingness to do dedicated campaigns...',
    helper:
      'A great one-time post is fine. A partner who can grow with you is better.',
  },
  {
    key: 'mutualValue',
    number: 8,
    title: 'Why would they want to partner with you?',
    subtitle: 'If your answer is "we pay commissions," you\'re already behind.',
    placeholder:
      'Exclusive content, co-marketing, custom landing pages, better tools, real relationship...',
    helper:
      'List everything you bring beyond a payout. This becomes your pitch.',
  },
]
