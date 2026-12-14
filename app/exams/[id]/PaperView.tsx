'use client';
import Link from 'next/link';
import { chapters, papers } from '@/content';
import Tex from '@/components/Tex';
import site from '@/content/site';
import { useProgress } from '@/lib/store';

export default function PaperView({ id }: { id: string }) {
  const paper = papers.find((x) => x.id === id)!;
  const p = useProgress();
  if (!p) return null;
  if (chapters.some((c) => !p.chapters[c.id]?.done)) return (
    <main className="page"><Link href="/exams">← Exams</Link><p className="locked">🔒 This paper opens once every chapter is done.</p></main>
  );
  return (
    <main className="page paper">
      <div className="no-print toolbar">
        <Link href="/exams">← Exams</Link>
        <button className="primary" onClick={() => window.print()}>Print this paper</button>
      </div>
      <header className="paper-head">
        <h1>{site.name} · {paper.title}</h1>
        <div className="paper-meta"><span>Paper code: {site.code}</span><span>Time allotted: {paper.minutes / 60} hours</span><span>Full marks: {paper.fullMarks}</span></div>
        <p className="muted">Figures in the margin show full marks. Write answers in your own words as far as you can.</p>
      </header>
      {paper.sections.map((s) => (
        <section key={s.title} className="paper-section">
          <h2>{s.title}</h2>
          <Tex text={s.instructions} className="instructions" />
          <ol>
            {s.questions.map((q, i) => (
              <li key={i}><Tex text={q.text} /><span className="marks">[{q.marks}]</span></li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
