import type { IAPAnswers, ICP } from '../types'

const KEY_ICP = 'iap-finder:icp'
const KEY_ANSWERS = 'iap-finder:answers'

export function saveICP(icp: ICP): void {
  try {
    localStorage.setItem(KEY_ICP, JSON.stringify(icp))
  } catch {
    // storage unavailable; silently no-op
  }
}

export function loadICP(): ICP | null {
  try {
    const raw = localStorage.getItem(KEY_ICP)
    return raw ? (JSON.parse(raw) as ICP) : null
  } catch {
    return null
  }
}

export function saveAnswers(answers: IAPAnswers): void {
  try {
    localStorage.setItem(KEY_ANSWERS, JSON.stringify(answers))
  } catch {
    // ignore
  }
}

export function loadAnswers(): IAPAnswers | null {
  try {
    const raw = localStorage.getItem(KEY_ANSWERS)
    return raw ? (JSON.parse(raw) as IAPAnswers) : null
  } catch {
    return null
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(KEY_ICP)
    localStorage.removeItem(KEY_ANSWERS)
  } catch {
    // ignore
  }
}
