'use client';
import Link from 'next/link';
import { chapters, papers } from '@/content';
import { useProgress } from '@/lib/store';

export default function Exams() {
  const p = useProgress();
  if (!p) return null;
  const left = chapters.filter((c) => !p.chapters[c.id]?.done);
  return (
    <main className="page">
      <Link href="/">← Home</Link>
      <h1>Final paper exams</h1>
      <p>Three full exams, written on paper. Print a paper (or keep it on screen), write your answers by hand in 3 hours, and hand the sheets in for checking.</p>
      {left.length ? (
        <p className="locked">🔒 These open once every chapter is done. Still to finish: {left.map((c) => c.title).join(', ')}.</p>
      ) : (
        <ul className="cards">
          {papers.map((x) => (
            <li key={x.id}><Link className="card" href={`/exams/${x.id}`}><b>{x.title}</b><span>{x.minutes / 60} hours · full marks {x.fullMarks}</span></Link></li>
          ))}
        </ul>
      )}
    </main>
  );
}
