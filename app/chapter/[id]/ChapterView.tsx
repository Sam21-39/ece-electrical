'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { chapterById } from '@/content';
import Tex from '@/components/Tex';
import Graph from '@/components/Graph';
import Quiz from '@/components/Quiz';
import { chapterOf, chapterScore, PASS, update, useProgress } from '@/lib/store';

export default function ChapterView({ id }: { id: string }) {
  const ch = chapterById(id)!;
  const p = useProgress();
  const cp = p?.chapters[id];
  const [tab, setTab] = useState<number | 'ex'>(0); // lesson index or exercise
  const [step, setStep] = useState(0);
  const [qi, setQi] = useState(0);
  const restored = useRef(false);

  // Resume where she left off, once.
  useEffect(() => {
    if (!p || restored.current) return;
    restored.current = true;
    const c = p.chapters[id];
    if (c) { setTab(Math.min(c.lesson, ch.lessons.length - 1)); setStep(c.step); }
  }, [p, id, ch.lessons.length]);

  const lesson = typeof tab === 'number' ? ch.lessons[tab] : null;
  const hasGraphs = ch.lessons.some((l) => l.steps.some((s) => s.graph));

  useEffect(() => {
    if (!lesson || !restored.current) return;
    update((pr) => { const c = chapterOf(pr, id); c.lesson = tab as number; c.step = step; });
  }, [tab, step, lesson, id]);

  const stepsEnd = useRef<HTMLDivElement>(null);
  useEffect(() => { stepsEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [step, tab]);

  const next = () => {
    if (!lesson) return;
    if (step < lesson.steps.length - 1) setStep(step + 1);
    else if ((tab as number) < ch.lessons.length - 1) { setTab((tab as number) + 1); setStep(0); }
    else setTab('ex');
  };
  const nextRef = useRef(next);
  nextRef.current = next;

  useEffect(() => {
    if (!lesson) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); nextRef.current(); }
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [lesson]);

  // Graph for the current step = the latest graph at or before it.
  let gIdx = -1;
  if (lesson) for (let i = 0; i <= step; i++) if (lesson.steps[i]?.graph) gIdx = i;
  const graph = lesson && gIdx >= 0 ? lesson.steps[gIdx].graph : undefined;

  const score = chapterScore(cp, ch.questions.length);
  const answered = cp ? Object.keys(cp.results).length : 0;

  function onResult(qid: string, s: number) {
    update((pr) => {
      const c = chapterOf(pr, id);
      c.results[qid] = s;
      if (chapterScore(c, ch.questions.length) >= PASS) c.done = true;
    });
  }

  return (
    <main className="chapter">
      <header className="chapter-head">
        <Link href="/">← All chapters</Link>
        <h1>{ch.title}</h1>
        <nav className="tabs">
          {ch.lessons.map((l, i) => (
            <button key={l.id} className={tab === i ? 'active' : ''} onClick={() => { setTab(i); setStep(0); }}>{i + 1}. {l.title}</button>
          ))}
          <button className={tab === 'ex' ? 'active' : ''} onClick={() => setTab('ex')}>Exercise {cp?.done ? '✓' : ''}</button>
        </nav>
      </header>

      {lesson && (
        <div className={'panes' + (hasGraphs ? '' : ' single')}>
          <section className="steps">
            {lesson.steps.slice(0, step + 1).map((s, i) => (
              <div key={i} className={'step ' + (i === step ? 'current' : '')} onClick={() => setStep(i)}>
                <span className="n">{i + 1}</span>
                <Tex text={s.text} />
              </div>
            ))}
            <div ref={stepsEnd} />
            <div className="nav">
              <button disabled={step === 0} onClick={() => setStep(step - 1)}>← Back</button>
              <span className="muted">Step {step + 1} of {lesson.steps.length}</span>
              <button className="primary" onClick={next}>
                {step < lesson.steps.length - 1 ? 'Next step' : (tab as number) < ch.lessons.length - 1 ? 'Next lesson' : 'Go to exercise'} <kbd>Space</kbd>
              </button>
            </div>
          </section>
          {hasGraphs && (
            <aside className="graph-pane">
              {graph ? <Graph key={`${tab}-${gIdx}`} g={graph} /> : <p className="muted">No graph for this step.</p>}
            </aside>
          )}
        </div>
      )}

      {tab === 'ex' && (
        <div className="exercise">
          <div className="ex-head">
            <p>
              Score so far: <b>{Math.round(score * 100)}%</b> ({answered} of {ch.questions.length} answered).
              The chapter counts as done at {PASS * 100}% or when you mark it done.
            </p>
            {cp?.done ? (
              <span className="badge">Chapter done ✓</span>
            ) : (
              <button onClick={() => update((pr) => { chapterOf(pr, id).done = true; })}>Mark chapter done</button>
            )}
          </div>
          <Quiz questions={ch.questions} results={cp?.results ?? {}} onResult={onResult} index={qi} setIndex={setQi} />
          <p className="muted keys">Keys: <kbd>1</kbd>–<kbd>4</kbd> pick an option, <kbd>Enter</kbd> check, <kbd>Space</kbd> next question.</p>
        </div>
      )}
    </main>
  );
}
