/**
 * Local Storage Data Store
 * Replaces Firebase Firestore — all data lives on the device.
 * Zero network dependency, fully offline.
 */

import { Mastery, Mistake } from '../types';

const MASTERY_KEY = 'cfa_mastery_data';
const MISTAKES_KEY = 'cfa_mistakes_data';

// ─── Mastery ────────────────────────────────────────────────

export function getAllMastery(): Mastery[] {
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getMasteryById(conceptId: string): Mastery | undefined {
  return getAllMastery().find(m => m.conceptId === conceptId);
}

export function saveMastery(mastery: Partial<Mastery> & { conceptId: string }): void {
  const all = getAllMastery();
  const idx = all.findIndex(m => m.conceptId === mastery.conceptId);

  if (idx >= 0) {
    // Merge with existing
    all[idx] = { ...all[idx], ...mastery };
  } else {
    // New entry
    all.push({
      id: mastery.conceptId,
      uid: 'local',
      conceptId: mastery.conceptId,
      masteryPercent: 0,
      confidencePercent: 50,
      lastReviewed: new Date().toISOString(),
      nextReviewDate: new Date().toISOString(),
      errorPatterns: [],
      memoryStrength: 0,
      repetitions: 0,
      easeFactor: 2.5,
      interval: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      ...mastery,
    } as Mastery);
  }

  localStorage.setItem(MASTERY_KEY, JSON.stringify(all));
}

// ─── Mistakes ───────────────────────────────────────────────

export function getAllMistakes(): Mistake[] {
  try {
    const raw = localStorage.getItem(MISTAKES_KEY);
    const mistakes: Mistake[] = raw ? JSON.parse(raw) : [];
    // Return sorted by timestamp descending (newest first)
    return mistakes.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch {
    return [];
  }
}

export function addMistake(mistake: Omit<Mistake, 'id'>): void {
  const all = getAllMistakes();
  const newMistake: Mistake = {
    ...mistake,
    id: `mistake_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  };
  all.push(newMistake);
  localStorage.setItem(MISTAKES_KEY, JSON.stringify(all));
}

// ─── Reset (for testing) ────────────────────────────────────

export function resetAllData(): void {
  localStorage.removeItem(MASTERY_KEY);
  localStorage.removeItem(MISTAKES_KEY);
}
