"use client";
import { useState } from "react";
import { BUILD_T1, BUILD_T2 } from "@/data/build";
import type { Stage } from "@/data/build";
import { btn, card, chip, useStore } from "./ui";
import { VisualView } from "./Visuals";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
// How much of your text is copied from the question (shared 4-word runs).
function overlap(text: string, question: string) {
  const grams = (s: string) => { const w = s.toLowerCase().replace(/[^a-z0-9% ]/g, " ").split(/\s+/).filter(Boolean); const out = new Set<string>(); for (let i = 0; i + 4 <= w.length; i++) { const g = w.slice(i, i + 4); if (!g.some((x) => /\d/.test(x))) out.add(g.join(" ")); } return out; }; // runs with numbers or years are ignored: you must keep those
  const a = grams(text), b = grams(question);
  if (!a.size) return 0;
  let n = 0; a.forEach((g) => { if (b.has(g)) n++; });
  return n / a.size;
}

type Check = { ok: boolean; label: string; note: string };
function check(stage: Stage, text: string, question: string): Check[] {
  const wc = words(text).length;
  const sentences = text.split(/[.!?]+\s|[.!?]+$/).filter((x) => x.trim()).length;
  const lo = Math.round(stage.min * 0.65);
  const out: Check[] = [{ ok: wc >= lo && wc <= stage.max, label: `Length (${wc} words)`, note: `Aim for about ${lo} to ${stage.max} words.` }];
  const ov = overlap(text, question);
  if (stage.kind === "t1intro" || stage.kind === "t2intro") out.push({ ok: ov < 0.4, label: "Your own words", note: ov >= 0.4 ? "Too much is copied from the question. Change the verb and some nouns (shows → illustrates, percentage → proportion)." : "Good: you changed the words of the question." });
  if (stage.kind === "t1intro") {
    out.push({ ok: sentences === 1, label: "One sentence", note: "The Task 1 introduction is ONE sentence." });
    const yrs = question.match(/\b(19|20)\d{2}\b/g) ?? [];
    out.push({ ok: yrs.every((y) => text.includes(y)), label: "Dates kept", note: "Keep the years from the question exactly the same." });
  }
  if (stage.kind === "t1overview") {
    out.push({ ok: /^\W*(overall|in general|generally|in summary|it is clear|it can be seen)/i.test(text.trim()), label: "Starts with a signal", note: "Start with 'Overall,' so the examiner finds your overview." });
    out.push({ ok: (text.replace(/(19|20)\d{2}/g, "").match(/\d+/g) ?? []).length <= 1, label: "No detailed numbers", note: "Keep numbers for the body paragraphs. The overview is the big picture." });
  }
  if (stage.kind === "t1body") {
    out.push({ ok: /\b(while|whereas|however|in contrast|similarly|also|by contrast|compared with|before|then|after that|next|finally|first)\b/i.test(text), label: "Linking words", note: "Join your sentences with words like 'while', 'whereas', 'similarly', 'in contrast' (or 'then', 'next', 'finally' for a process)." });
    out.push({ ok: !/\b(i (think|believe|feel)|in my (opinion|view))\b/i.test(text), label: "No opinions", note: "Task 1 describes the picture only. Do not give your opinion." });
    out.push({ ok: sentences >= 2, label: "At least 2 sentences", note: "Write 2 to 5 sentences. Group similar items together." });
  }
  if (stage.kind === "t2intro") {
    out.push({ ok: /\b(i (strongly |firmly |completely |partly |fully |mostly |largely |personally )?(agree|disagree|believe|think|feel)|in my (opinion|view)|this essay|i would argue)/i.test(text), label: "Clear answer", note: "Say your answer: 'I strongly agree…', 'I believe…', or 'This essay will…'." });
    out.push({ ok: sentences >= 2 && sentences <= 3, label: "2 or 3 sentences", note: "Sentence 1: the topic. Sentence 2: your answer." });
  }
  if (stage.kind === "t2body") {
    out.push({ ok: /for (example|instance)|such as|\blike\b|e\.g\./i.test(text), label: "Has an example", note: "Add a specific example: 'For example, …' or 'In Japan, …'." });
    out.push({ ok: sentences >= 4, label: "At least 4 sentences", note: "Point, explanation, example, link: aim for 4 to 7 sentences." });
  }
  if (stage.kind === "t2conc") {
    out.push({ ok: /^\W*(in conclusion|to conclude|to sum up|in summary|overall|all in all)/i.test(text.trim()), label: "Starts with a signal", note: "Start with 'In conclusion,' or 'To sum up,'." });
    out.push({ ok: !/for (example|instance)/i.test(text), label: "No new example", note: "A conclusion must not add new examples or new ideas." });
    out.push({ ok: sentences >= 1 && sentences <= 3, label: "1 to 3 sentences", note: "Keep the conclusion short." });
  }
  return out;
}

// A fixed, repeatable shuffle so the right answer is not always first.
const order = (opts: string[], seed: number) => opts.map((o, i) => ({ o, k: (o.length * 7 + i * 13 + seed * 5) % 11 })).sort((a, b) => a.k - b.k).map((x) => x.o);

export function Build({ say }: { say?: (m: string) => void }) {
  const [done, setDone] = useStore<string[]>("ielts-build-done", []);
  const [task, setTask] = useState<1 | 2>(1);
  const [id, setId] = useState(BUILD_T1[0].id);
  const [si, setSi] = useState(0);
  const [mode, setMode] = useState<"write" | "blank">("write");
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const [kind, setKind] = useState("All");
  const all = task === 1 ? BUILD_T1 : BUILD_T2;
  const kindOf = (x: (typeof all)[number]) => ("visual" in x ? x.visual.type : x.kind);
  const kinds = ["All", ...Array.from(new Set(all.map(kindOf)))];
  const items = kind === "All" ? all : all.filter((x) => kindOf(x) === kind);
  const item = items.find((x) => x.id === id) ?? items[0];
  const pick = (x: (typeof all)[number]) => { setId(x.id); setSi(0); fresh(); };
  const idx = items.indexOf(item);
  const doneCount = items.filter((x) => done.some((d) => d.startsWith(`${task}:${x.id}:`))).length;
  const KIND_LABEL: Record<string, string> = { All: "All", line: "Line graphs", bar: "Bar charts", pie: "Pie charts", table: "Tables", map: "Maps", process: "Processes" };
  const stage = item.stages[Math.min(si, item.stages.length - 1)];
  const fresh = () => { setText(""); setShown(false); setPicks({}); setChecked(false); };
  const doneKey = `${task}:${item.id}:${stage.name}`;
  const result = shown || text.trim() ? check(stage, text, item.question) : [];

  const parts = stage.cloze.split(/\[\[(\d+)\]\]/); // text, n, text, n, ...
  const allPicked = stage.blanks.every((_, i) => picks[i + 1]);
  const score = stage.blanks.filter((b, i) => picks[i + 1] === b.answer).length;

  const copyRequest = async () => {
    try { await navigator.clipboard.writeText(`Please mark this IELTS Writing ${task === 1 ? "Task 1" : "Task 2"} ${stage.name.toLowerCase()} and explain in simple English what to improve.\n\nQuestion: ${item.question}\n\nMy paragraph:\n${text}`); say?.("Copied. Paste it into the chat with Claude."); } catch {}
  };

  return (
    <div className="space-y-5">
      <div className={card}>
        <p className="max-w-2xl text-sm text-ink/80">Look at the chart, map or question. Then <b>write the first paragraph</b> yourself, or <b>fill in the blanks</b> if you want more help. After that, read the model and see why it works.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={chip(task === 1)} onClick={() => { setTask(1); setKind("All"); setId(BUILD_T1[0].id); setSi(0); fresh(); }}>Task 1 ({BUILD_T1.length} charts, maps, diagrams)</button>
          <button className={chip(task === 2)} onClick={() => { setTask(2); setKind("All"); setId(BUILD_T2[0].id); setSi(0); fresh(); }}>Task 2 ({BUILD_T2.length} essay questions)</button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {kinds.map((k) => <button key={k} onClick={() => { setKind(k); const first = (k === "All" ? all : all.filter((x) => kindOf(x) === k))[0]; if (first) pick(first); }} className={`x-press rounded-full border-2 px-3 py-1 text-xs font-semibold ${kind === k ? "border-ink bg-ink text-cream" : "border-ink/40 bg-cream"}`}>{KIND_LABEL[k] ?? k}</button>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select value={item.id} onChange={(e) => { const x = items.find((y) => y.id === e.target.value); if (x) pick(x); }} className="min-w-0 flex-1 px-3 py-2 text-sm font-semibold sm:max-w-md" aria-label="Choose an example">
            {items.map((x) => <option key={x.id} value={x.id}>{done.some((d) => d.startsWith(`${task}:${x.id}:`)) ? "✓ " : ""}{x.title}</option>)}
          </select>
          <button className="rounded-lg border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold" onClick={() => items[idx - 1] && pick(items[idx - 1])} disabled={idx <= 0}>← Back</button>
          <button className="rounded-lg border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold" onClick={() => items[idx + 1] && pick(items[idx + 1])} disabled={idx >= items.length - 1}>Next →</button>
          <button className={btn} onClick={() => { const left = items.filter((x) => !done.some((d) => d.startsWith(`${task}:${x.id}:`))); const pool = left.length ? left : items; pick(pool[Math.floor(Math.random() * pool.length)]); }}>Surprise me</button>
          <span className="text-xs text-ink/60">{doneCount} of {items.length} done</span>
        </div>
      </div>

      <div className={card}>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">The question</div>
        <p className="mt-1 text-[15px]">{item.question}</p>
        {"visual" in item && <div className="mt-4 rounded-lg border-2 border-ink/20 bg-white p-3"><VisualView v={item.visual} /></div>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {item.stages.map((s, i) => <button key={s.name} onClick={() => { setSi(i); fresh(); }} className={chip(si === i)}>{i + 1}. {s.name}</button>)}
        <span className="mx-1 h-5 w-px bg-ink/30" />
        <button onClick={() => { setMode("write"); fresh(); }} className={chip(mode === "write")}>Write it myself</button>
        <button onClick={() => { setMode("blank"); fresh(); }} className={chip(mode === "blank")}>Fill in the blanks</button>
      </div>

      <div className={card}>
        <div className="font-display text-xl font-bold">{stage.name}</div>
        <p className="mt-1 text-sm text-ink/80">{stage.ask}</p>

        {mode === "write" ? (
          <>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={stage.kind === "t1intro" ? 3 : 5} placeholder="Type your paragraph here…" className="mt-3 w-full px-3 py-2 text-[15px]" />
            <div className="mt-1 text-xs text-ink/60">{words(text).length} words</div>
            {result.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm">{result.map((c) => <li key={c.label}><span className={c.ok ? "font-bold text-stamp-green" : "font-bold text-airmail-red"}>{c.ok ? "✓" : "✗"}</span> <b>{c.label}.</b> <span className="text-ink/70">{c.ok ? "" : c.note}</span></li>)}</ul>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button className={btn} onClick={() => { setShown(true); if (text.trim()) setDone((p) => (p.includes(doneKey) ? p : [...p, doneKey])); }}>Show the model</button>
              {text.trim() && <button className="rounded-lg border-2 border-ink bg-cream px-4 py-2 text-sm font-semibold" onClick={copyRequest}>Copy for Claude to mark</button>}
            </div>
            <p className="mt-2 text-xs text-ink/55">The checks look at length, copying and structure only. They cannot judge grammar or ideas. Paste your paragraph to Claude in the chat for real feedback.</p>
          </>
        ) : (
          <>
            <p className="mt-3 rounded-lg border-l-4 border-mustard bg-cream p-3 text-[15px] leading-9">
              {parts.map((p, i) => {
                if (i % 2 === 0) return <span key={i}>{p}</span>;
                const n = Number(p);
                const b = stage.blanks[n - 1];
                const val = picks[n] ?? "";
                const ok = checked && val === b.answer;
                const bad = checked && val !== b.answer;
                return (
                  <select key={i} value={val} onChange={(e) => { setPicks({ ...picks, [n]: e.target.value }); setChecked(false); }} className={`mx-1 rounded-md border-2 px-1.5 py-0.5 text-sm font-semibold ${ok ? "border-stamp-green bg-stamp-green/15" : bad ? "border-airmail-red bg-airmail-red/10" : "border-ink bg-white"}`} aria-label={`Blank ${n}`}>
                    <option value="">choose…</option>
                    {order(b.options, n).map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                );
              })}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button className={btn} disabled={!allPicked} onClick={() => { setChecked(true); setShown(true); setDone((p) => (p.includes(doneKey) ? p : [...p, doneKey])); }}>Check</button>
              {checked && <span className="font-display text-lg font-bold">{score} / {stage.blanks.length} right</span>}
              {checked && <button className="text-sm underline" onClick={() => { setPicks({}); setChecked(false); }}>Try again</button>}
            </div>
            {checked && (
              <ul className="mt-3 space-y-1.5 text-sm">{stage.blanks.map((b, i) => <li key={i}><span className={picks[i + 1] === b.answer ? "font-bold text-stamp-green" : "font-bold text-airmail-red"}>{picks[i + 1] === b.answer ? "✓" : "✗"}</span> Blank {i + 1}: <b>{b.answer}</b>. <span className="text-ink/70">{b.why}</span></li>)}</ul>
            )}
          </>
        )}
      </div>

      {item.stages.length > 1 && (
        <details className={card}>
          <summary className="cursor-pointer font-display text-lg font-bold">Read the whole model {task === 1 ? "answer" : "essay"} ({item.stages.reduce((n, x) => n + words(x.model).length, 0)} words)</summary>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed">
            {item.stages.map((x) => <div key={x.name}><div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-airmail-red">{x.name}</div><p>{x.model}</p></div>)}
          </div>
          <p className="mt-3 text-xs text-ink/60">{task === 1 ? "Parts of a Task 1 report: introduction, overview, two body paragraphs (no conclusion). In the real exam aim for at least 150 words, so add a few more figures or comparisons. Learn the pattern, not the words." : "Parts of a Task 2 essay: introduction, two body paragraphs, conclusion. In the real exam aim for at least 250 words, so you may need a longer idea or example. Learn the pattern, not the words."}</p>
        </details>
      )}

      {shown && (
        <div className={`${card} bg-mustard/25`}>
          <div className="font-display text-xl font-bold">A model {stage.name.toLowerCase()}</div>
          <p className="mt-2 rounded-lg bg-white p-3 text-[15px] leading-relaxed">{stage.model}</p>
          <div className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/60">Why it works</div>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{stage.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-3 text-xs text-ink/60">Your own version is fine if it says the same things in different words. Do not learn this one by heart. Learn the pattern.</p>
        </div>
      )}
    </div>
  );
}
