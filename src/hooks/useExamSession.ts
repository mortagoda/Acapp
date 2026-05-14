import { useCallback, useEffect, useRef, useState } from 'react';
import type { ExamSession } from '../types';
import {
  clearSession,
  createSession,
  loadSession,
  saveSession,
} from '../lib/storage';

export interface UseExamSessionResult {
  answers: Record<string, string>;
  startedAt: number;
  submittedAt: number | null;
  remainingSeconds: number;
  setAnswer: (questionId: string, value: string) => void;
  submit: () => void;
  reset: () => void;
}

export function useExamSession(
  examKey: string,
  durationMinutes: number,
): UseExamSessionResult {
  const [session, setSession] = useState<ExamSession>(
    () => loadSession(examKey) ?? createSession(),
  );
  const [now, setNow] = useState(() => Date.now());

  // Persist whenever session changes.
  useEffect(() => {
    saveSession(examKey, session);
  }, [examKey, session]);

  // Tick the clock once per second while the exam is in progress.
  useEffect(() => {
    if (session.submittedAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [session.submittedAt]);

  const totalSeconds = durationMinutes * 60;
  const elapsed = Math.floor((now - session.startedAt) / 1000);
  const remainingSeconds = Math.max(0, totalSeconds - elapsed);

  const setAnswer = useCallback((questionId: string, value: string) => {
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  }, []);

  const submit = useCallback(() => {
    setSession((prev) =>
      prev.submittedAt ? prev : { ...prev, submittedAt: Date.now() },
    );
  }, []);

  const reset = useCallback(() => {
    clearSession(examKey);
    setSession(createSession());
    setNow(Date.now());
  }, [examKey]);

  // Auto-submit when time runs out. Use a ref to guarantee single-fire.
  const expired = remainingSeconds === 0 && !session.submittedAt;
  const autoSubmitted = useRef(false);
  useEffect(() => {
    if (expired && !autoSubmitted.current) {
      autoSubmitted.current = true;
      submit();
    }
    if (!expired) autoSubmitted.current = false;
  }, [expired, submit]);

  return {
    answers: session.answers,
    startedAt: session.startedAt,
    submittedAt: session.submittedAt,
    remainingSeconds,
    setAnswer,
    submit,
    reset,
  };
}
