'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { chapters } from '@/content';
import type { Question } from '@/content/types';
import Quiz from '@/components/Quiz';
import { today, update, useProgress, type DailyState } from '@/lib/store';

// Small seeded RNG so the same day gives the same test.
function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 2 ** 32;
}

const all = new Map<string, Question>(chapters.flatMap((c) => c.questions.map((q) => [q.id, q] as const)));

function pickTest(doneIds: string[], date: string): string[] {
  const r = rng(date);
  const pool = chapters.filter((c) => doneIds.includes(c.id)).flatMap((c) => c.questions);
  const take = (type: Question['type'], n: number) =>
    pool.filter((q) => q.type === type).map((q) => [r(), q.id] as const).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
  return [...take('mcq', 5), ...take('short', 5), ...take('long', 2)];
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Daily() {
  const p = useProgress();
  const [paused, setPaused] = useState(false);
  const date = today();
  const d: DailyState | undefined = p?.daily[date];
  const done = p ? chapters.filter((c) => p.chapters[c.id]?.done).map((c) => c.id) : [];

  useEffect(() => {
    if (!d || d.finished || paused) return;
    const t = setInterval(() => update((pr) => { pr.daily[date].seconds++; }), 1000);
    return () => clearInterval(t);
  }, [d?.finished, paused, date, !!d]);

  if (!p) return null;
  if (!done.length) return (
    <main className="page"><Link href="/">← Home</Link><h1>Daily test</h1>
      <p>The daily test uses questions from chapters you have finished. Finish a chapter first (score {70}% in its exercise or mark it done).</p></main>
  );

  if (!d) return (
    <main className="page"><Link href="/">← Home</Link><h1>Daily test · {date}</h1>
      <p>12 questions from: {chapters.filter((c) => done.includes(c.id)).map((c) => c.title).join(', ')}.</p>
      <p>5 multiple choice, 5 short answer and 2 long answer. You can pause at any time; your place is saved.</p>
      <button className="primary" onClick={() => update((pr) => { pr.daily[date] = { ids: pickTest(done, date), index: 0, results: {}, seconds: 0, finished: false }; })}>Start today&apos;s test</button>
    </main>
  );

  const qs = d.ids.map((id) => all.get(id)).filter(Boolean) as Question[];
  const total = qs.reduce((a, q) => a + (d.results[q.id] ?? 0), 0);
  return (
    <main className="page wide">
      <Link href="/">← Home</Link>
      <div className="ex-head">
        <h1>Daily test · {date}</h1>
        <span className="timer">⏱ {fmt(d.seconds)}</span>
        {!d.finished && <button onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</button>}
      </div>
      {d.finished && <p className="badge">Finished: {Math.round((total / qs.length) * 100)}% in {fmt(d.seconds)}. You can still look back at every question.</p>}
      {paused ? <p className="paused">Paused. Press Resume when you are ready.</p> : (
        <Quiz questions={qs} results={d.results} index={d.index}
          setIndex={(i) => update((pr) => { pr.daily[date].index = i; })}
          onResult={(id, s) => update((pr) => {
            const x = pr.daily[date];
            x.results[id] = s;
            if (Object.keys(x.results).length === x.ids.length) x.finished = true;
          })} />
      )}
    </main>
  );
}
