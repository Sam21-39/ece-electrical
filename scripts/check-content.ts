// Validates content: LaTeX (incl. \ce) renders, answers parse and self-match, MCQ choices, ids unique, bank sizes, papers.
// Usage: npm run check            (all)   |   npm run check -- content/chapters/kinetics.ts
// SUBJECT_FINAL=1 npm run check   also fails while the template's 'sample' chapter is still there.
import katex from 'katex';
import 'katex/contrib/mhchem';
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { checkAnswer, isConstant, parses, textMatch } from '../lib/check.ts';

const errs: string[] = [];
function tex(where: string, s: string) {
  const parts = s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  for (const p of parts) {
    if (p.startsWith('$$')) { try { katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.startsWith('$') && p.length > 1) { try { katex.renderToString(p.slice(1, -1), { throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.includes('$')) errs.push(`${where}: unbalanced $ in "${p.slice(0, 60)}"`);
  }
}
// Auto-checked answer (short question or long part): parses, self-matches, unit/tol/text rules.
function ans(w: string, a: any) {
  if (a.text) {
    if (!a.answer?.trim()) errs.push(`${w}: empty text answer`);
    for (const x of [a.answer, ...(a.accept ?? [])]) if (!textMatch(x, [a.answer, ...(a.accept ?? [])])) errs.push(`${w}: text answer does not self-match: ${x}`);
    return;
  }
  if (!parses(a.answer)) return void errs.push(`${w}: answer does not parse: ${a.answer}`);
  if (a.tol !== undefined && !(a.tol > 0 && a.tol < 1)) errs.push(`${w}: tol must be a relative value in (0, 1)`);
  if (a.unit !== undefined) {
    if (!a.unit.trim()) errs.push(`${w}: empty unit`);
    if (a.tol === undefined) errs.push(`${w}: answer with unit needs tol`);
    if (!isConstant(a.answer)) errs.push(`${w}: answer with unit must be a finite number with no variables: ${a.answer}`);
    if (!checkAnswer(`${a.answer} ${a.unit}`, a)) errs.push(`${w}: answer with unit does not self-match`);
  }
  if (!checkAnswer(a.answer, a)) errs.push(`${w}: answer does not self-match`);
}

const args = process.argv.slice(2);
const files = args.length ? args : readdirSync('content/chapters').filter((f) => f.endsWith('.ts')).map((f) => `content/chapters/${f}`);
const ids = new Set<string>(), chIds = new Set<string>();
for (const f of files) {
  if (f.endsWith('papers.ts')) continue;
  const ch = (await import(pathToFileURL(f).href)).default;
  if (chIds.has(ch.id)) errs.push(`${ch.id}: duplicate chapter id`); chIds.add(ch.id);
  if (ch.id === 'sample' && process.env.SUBJECT_FINAL === '1') errs.push(`sample chapter still present (${f}): delete it`);
  const c = { mcq: 0, short: 0, long: 0 };
  ch.lessons.forEach((l: any) => l.steps.forEach((s: any, i: number) => {
    tex(`${ch.id}/${l.id}#${i}`, s.text);
    if (s.graph?.caption) tex(`${ch.id}/${l.id}#${i} caption`, s.graph.caption);
  }));
  for (const q of ch.questions) {
    const w = `${ch.id}/${q.id}`;
    if (ids.has(q.id)) errs.push(`${w}: duplicate id`); ids.add(q.id);
    c[q.type as 'mcq']++;
    tex(w, q.prompt); q.solution.forEach((s: string) => tex(w + ' sol', s));
    if (q.type === 'mcq') {
      q.choices.forEach((x: string) => tex(w, x));
      if (q.choices.length !== 4 || new Set(q.choices.map((x: string) => x.trim())).size !== 4) errs.push(`${w}: mcq needs 4 distinct choices`);
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) errs.push(`${w}: bad mcq answer`);
    }
    if (q.type === 'short') ans(w, q);
    if (q.type === 'long') q.parts.forEach((p: any, i: number) => {
      const pw = `${w}(${String.fromCharCode(97 + i)})`;
      tex(pw, p.prompt);
      if ('model' in p) {
        if (!p.model?.trim()) errs.push(`${pw}: empty model answer`);
        tex(pw + ' model', p.model);
        if (!(p.points?.length >= 2 && p.points.length <= 6)) errs.push(`${pw}: written part needs 2-6 points`);
        p.points?.forEach((x: string) => { if (!x.trim()) errs.push(`${pw}: empty point`); tex(pw + ' point', x); });
      } else ans(pw, p);
    });
  }
  console.log(`${ch.id}: ${ch.lessons.length} lessons, ${ch.lessons.reduce((n: number, l: any) => n + l.steps.length, 0)} steps, mcq ${c.mcq}, short ${c.short}, long ${c.long}`);
  if (ch.id !== 'sample' && (c.mcq < 8 || c.short < 8 || c.long < 4)) errs.push(`${ch.id}: bank too small (need 8 mcq, 8 short, 4 long)`);
}
if (!args.length || args.some((a) => a.endsWith('papers.ts'))) {
  const papers = (await import(pathToFileURL('content/papers.ts').href)).default;
  if (!papers.length) errs.push('papers: none');
  for (const p of papers) {
    let total = 0;
    const counts = p.sections.map((s: any) => s.questions.length).join('/');
    if (counts !== '10/5/5') errs.push(`${p.id}: sections must have 10/5/5 questions, got ${counts}`);
    p.sections.forEach((s: any, si: number) => {
      tex(p.id, s.instructions);
      s.questions.forEach((q: any, qi: number) => {
        tex(`${p.id} ${si}.${qi}`, q.text); total += q.marks;
        if (q.marks !== [1, 5, 15][si]) errs.push(`${p.id} ${si}.${qi}: marks should be ${[1, 5, 15][si]}`);
        if (si === 2) {
          const sum = [...q.text.matchAll(/\[(\d+)\]/g)].reduce((n, m) => n + +m[1], 0);
          if (sum !== 15) errs.push(`${p.id} C.${qi + 1}: part marks [n] sum to ${sum}, not 15`);
        }
      });
    });
    console.log(`${p.id}: ${p.sections.length} sections (${counts}), marks listed ${total}, full marks ${p.fullMarks}`);
  }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('content ok');
