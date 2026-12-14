'use client';
import { useEffect, useState } from 'react';
import site from '@/content/site';

export type ChapterProgress = { lesson: number; step: number; results: Record<string, number>; done: boolean };
export type DailyState = { ids: string[]; index: number; results: Record<string, number>; seconds: number; finished: boolean };
export type Progress = {
  chapters: Record<string, ChapterProgress>;
  daily: Record<string, DailyState>; // key = yyyy-mm-dd
  settings: { whatsapp: string };
};

const KEY = site.storeKey; // must differ per site sharing a domain
const empty = (): Progress => ({ chapters: {}, daily: {}, settings: { whatsapp: '' } });
const listeners = new Set<() => void>();

export function load(): Progress {
  if (typeof window === 'undefined') return empty();
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return empty(); }
}
export function save(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
  listeners.forEach((l) => l());
}
export function update(fn: (p: Progress) => void) { const p = load(); fn(p); save(p); }

export function chapterOf(p: Progress, id: string): ChapterProgress {
  return (p.chapters[id] ??= { lesson: 0, step: 0, results: {}, done: false });
}

// null until mounted, so static HTML and first client render match.
export function useProgress(): Progress | null {
  const [p, setP] = useState<Progress | null>(null);
  useEffect(() => {
    const on = () => setP(load());
    on();
    listeners.add(on);
    window.addEventListener('storage', on);
    return () => { listeners.delete(on); window.removeEventListener('storage', on); };
  }, []);
  return p;
}

export const PASS = 0.7;
export function chapterScore(cp: ChapterProgress | undefined, total: number) {
  if (!cp || !total) return 0;
  return Object.values(cp.results).reduce((a, b) => a + b, 0) / total;
}

export const exportCode = (p: Progress) => btoa(unescape(encodeURIComponent(JSON.stringify(p))));
export function importCode(code: string): Progress {
  const p = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (!p || typeof p.chapters !== 'object') throw new Error('not a progress code');
  return { ...empty(), ...p };
}

export const today = () => new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time
