'use client';
import Link from 'next/link';
import { chapters } from '@/content';
import site from '@/content/site';
import { chapterScore, today, useProgress } from '@/lib/store';

export default function Home() {
  const p = useProgress();
  const doneCount = p ? chapters.filter((c) => p.chapters[c.id]?.done).length : 0;
  const daily = p?.daily[today()];
  return (
    <main className="page">
      <h1>{site.title}</h1>
      <p className="lead">{site.description} Work through each chapter one small step at a time, then try the exercise. A chapter is done at 70% or when you mark it done.</p>

      <ul className="cards">
        {chapters.map((c, i) => {
          const cp = p?.chapters[c.id];
          const s = Math.round(chapterScore(cp, c.questions.length) * 100);
          return (
            <li key={c.id}>
              <Link className="card" href={`/chapter/${c.id}`}>
                <b>{i + 1}. {c.title} {cp?.done && <span className="tick">✓</span>}</b>
                <span>{c.blurb}</span>
                <span className="muted">{c.lessons.length} lessons · {c.questions.length} practice questions{p && cp ? ` · exercise ${s}%` : ''}</span>
                <span className="bar"><span style={{ width: `${s}%` }} /></span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="row">
        <Link className="card small" href="/daily">
          <b>Daily test</b>
          <span>{doneCount ? (daily?.finished ? 'Done for today ✓' : daily ? 'Started, carry on' : '12 questions from finished chapters') : 'Opens after your first chapter'}</span>
        </Link>
        <Link className="card small" href="/exams">
          <b>Final paper exams</b>
          <span>{doneCount === chapters.length ? '3 papers ready to print' : `🔒 ${doneCount} of ${chapters.length} chapters done`}</span>
        </Link>
        <Link className="card small" href="/progress">
          <b>Progress and sharing</b>
          <span>Export code, WhatsApp share</span>
        </Link>
      </div>
      <p className="muted keys">Keys: <kbd>Space</kbd> or <kbd>→</kbd> next step, <kbd>←</kbd> back, <kbd>Enter</kbd> check an answer, <kbd>1</kbd>–<kbd>4</kbd> pick an option.</p>
    </main>
  );
}
