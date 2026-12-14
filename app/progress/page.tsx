'use client';
import Link from 'next/link';
import { useState } from 'react';
import { chapters } from '@/content';
import site from '@/content/site';
import { chapterScore, exportCode, importCode, load, save, update, useProgress } from '@/lib/store';

export default function ProgressPage() {
  const p = useProgress();
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState('');
  if (!p) return null;
  const code = exportCode(p);
  const days = Object.entries(p.daily).filter(([, d]) => d.finished).sort().slice(-7);
  const summary = [
    site.shareTitle,
    ...chapters.map((c) => `${c.title}: ${p.chapters[c.id]?.done ? 'done' : 'in progress'} (${Math.round(chapterScore(p.chapters[c.id], c.questions.length) * 100)}%)`),
    ...days.map(([date, d]) => `Daily test ${date}: ${Math.round((Object.values(d.results).reduce((a, b) => a + b, 0) / d.ids.length) * 100)}%`),
  ].join('\n');
  const num = p.settings.whatsapp.replace(/\D/g, '');

  return (
    <main className="page">
      <Link href="/">← Home</Link>
      <h1>Progress and sharing</h1>
      <p>Your progress is saved in this browser only. To move it to another computer, or to send it to your tutor, use the code below.</p>

      <h2>Summary</h2>
      <pre className="summary">{summary}</pre>

      <h2>Send on WhatsApp</h2>
      <label className="field">WhatsApp number to send to (with country code, digits only)
        <input value={p.settings.whatsapp} placeholder="e.g. 91XXXXXXXXXX" onChange={(e) => update((pr) => { pr.settings.whatsapp = e.target.value; })} />
      </label>
      <a className={'button primary ' + (num ? '' : 'disabled')} target="_blank" rel="noreferrer"
        href={num ? `https://wa.me/${num}?text=${encodeURIComponent(summary + '\n\nProgress code:\n' + code)}` : undefined}>
        Open WhatsApp with my progress
      </a>

      <h2>Progress code</h2>
      <textarea readOnly value={code} rows={4} onFocus={(e) => e.target.select()} />
      <button onClick={() => navigator.clipboard.writeText(code).then(() => setMsg('Code copied.'))}>Copy code</button>

      <h2>Load a progress code</h2>
      <textarea value={paste} rows={4} placeholder="paste a code here" onChange={(e) => setPaste(e.target.value)} />
      <button onClick={() => {
        try { const next = importCode(paste); if (confirm('This replaces the progress saved in this browser. Continue?')) { save(next); setMsg('Progress loaded.'); setPaste(''); } }
        catch { setMsg('That code did not work. Check that it was copied in full.'); }
      }}>Load code</button>
      {msg && <p className="badge">{msg}</p>}

      <h2>Start over</h2>
      <button className="danger" onClick={() => { if (confirm('Delete all progress in this browser? Copy your code first if you want to keep it.')) { save({ ...load(), chapters: {}, daily: {} }); setMsg('Progress cleared.'); } }}>Clear all progress</button>
    </main>
  );
}
