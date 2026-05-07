// Core data shapes used across the IAP Finder app.

export type Stage = 'landing' | 'icp' | 'questions' | 'results'

export interface ICP {
  industry: string
  role: string
  companySize: string
  problem: string
  hangouts: string
  reads: string
}

// The 8 IAP diagnostic questions, keyed for storage and rendering.
export type IAPQuestionKey =
  | 'whereTheyAsk'
  | 'whoHasRelationship'
  | 'whereIntentShows'
  | 'influenceVsClicks'
  | 'brandAlignment'
  | 'qualitySignals'
  | 'scalability'
  | 'mutualValue'

export type IAPAnswers = Record<IAPQuestionKey, string>

export interface SessionData {
  icp: ICP
  answers: IAPAnswers
  generatedAt: string
}

export interface IAPProfile {
  archetype: string
  whereTheyShowUp: string[]
  whatTheyCareAbout: string[]
  whyTheyWouldPartner: string[]
  redFlags: string[]
}

export interface ResearchPlan {
  immediateActions: string[]
  communitiesToMap: string[]
  contentToAudit: string[]
  aiPrompts: string[]
}

export interface PartnershipPitch {
  positioning: string
  whatToOffer: string[]
  whatNotToSay: string[]
  openingMessage: string
}

export interface GeneratedOutput {
  profile: IAPProfile
  plan: ResearchPlan
  pitch: PartnershipPitch
}
