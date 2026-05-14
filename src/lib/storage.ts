import type { ExamSession } from '../types';

const KEY_PREFIX = 'msl-web:exam:';

const storageKey = (examKey: string) => `${KEY_PREFIX}${examKey}`;

export function createSession(): ExamSession {
  return { answers: {}, startedAt: Date.now(), submittedAt: null };
}

export function loadSession(examKey: string): ExamSession | null {
  const raw = localStorage.getItem(storageKey(examKey));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ExamSession;
  } catch {
    return null;
  }
}

export function saveSession(examKey: string, session: ExamSession): void {
  localStorage.setItem(storageKey(examKey), JSON.stringify(session));
}

export function clearSession(examKey: string): void {
  localStorage.removeItem(storageKey(examKey));
}
