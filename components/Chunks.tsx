"use client";
import { useMemo, useState } from "react";
import { btn, card, chip, useStore } from "./ui";

// Ready-made phrases ("chunks"). Fluent writers use whole phrases, not single words.
const STARTERS: { group: string; items: string[] }[] = [
  { group: "Giving your view", items: ["I strongly believe that", "In my opinion,", "It is widely believed that", "There is no doubt that", "It could be argued that"] },
  { group: "Explaining why (Point → Explain → Result)", items: ["The main reason is that", "This is because", "As a result,", "This means that", "which in turn leads to", "is closely linked to", "has a direct impact on"] },
  { group: "Giving examples", items: ["For example,", "A good example of this is", "This can be seen in", "Take (Japan) as an example:"] },
  { group: "The other side", items: ["Although it has some drawbacks,", "Admittedly,", "On the other hand,", "provided that", "as long as", "While some people argue that"] },
  { group: "People and society", items: ["feel pressure to", "owning a home gives people", "plays a key role in", "has become increasingly common", "a growing number of people", "it is becoming harder for people to"] },
  { group: "Finishing", items: ["In conclusion,", "To sum up,", "Overall, I believe that", "for these reasons,"] },
  { group: "Speaking: when you freeze", items: ["Well, I'd say…", "That's a good question…", "The main reason is…", "Let me think for a second…", "What I mean is…"] },
];

const TARGET = 35;
const DEFAULT_TOP3 = ["Comma splices (two sentences joined by only a comma)", "Wrong 'nearly right' words", "Missing small words (that, it is, a, the)"];

type Store = { mine: string[]; known: string[] };

const tok = (s: string) => s.replace(/[“”]/g, '"').split(/\s+/).filter(Boolean);
const key = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");

// Compare the original paragraph with what you wrote from memory (longest common words).
function compare(orig: string, mine: string) {
  const a = tok(orig), b = tok(mine);
  const A = a.map(key), B = b.map(key);
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Set<number>();
  let i = 0, j = 0;
  while (i < n && j < m) { if (A[i] === B[j]) { hit.add(i); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  return { words: a, hit, score: n ? Math.round((hit.size / n) * 100) : 0 };
}

export function Chunks({ go }: { go?: (t: string) => void }) {
  const [st, setSt] = useStore<Store>("ielts-chunks", { mine: [], known: [] });
  const [top3, setTop3] = useStore<string[]>("ielts-top3", DEFAULT_TOP3);
  const [draft, setDraft] = useState("");
  const [view, setView] = useState<"bank" | "formula" | "memory" | "errors">("bank");

  const all = useMemo(() => [...STARTERS.flatMap((g) => g.items), ...st.mine], [st.mine]);
  const known = all.filter((c) => st.known.includes(c)).length;
  const toggle = (c: string) => setSt((p) => ({ ...p, known: p.known.includes(c) ? p.known.filter((x) => x !== c) : [...p.known, c] }));

  return (
    <div className="space-y-5">
      <div className={card}>
        <p className="max-w-2xl text-sm text-ink/80">Fluent people do not build every sentence word by word. They use <b>chunks</b>: whole phrases that come out together. Repeat the same patterns until they are automatic, like driving a car.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {([["bank", "1. Chunk bank"], ["formula", "2. Paragraph formula"], ["memory", "3. Read, hide, rewrite"], ["errors", "4. My top 3 mistakes"]] as const).map(([k, l]) => <button key={k} onClick={() => setView(k)} className={chip(view === k)}>{l}</button>)}
        </div>
      </div>

      {view === "bank" && (
        <>
          <div className={`${card} bg-mustard/25`}>
            <div className="font-display text-xl font-bold">{known} / {TARGET} chunks learned</div>
            <div className="mt-2 h-3 w-full rounded-full border-2 border-ink bg-cream"><div className="h-full rounded-full bg-airmail-red" style={{ width: `${Math.min(100, (known / TARGET) * 100)}%` }} /></div>
            <p className="mt-2 text-xs text-ink/70">Tick a chunk when you can use it without thinking. Aim for 30 to 40, and use them in every practice essay. When you read a model answer, add whole phrases here, not single words.</p>
          </div>
          {STARTERS.map((g) => (
            <div key={g.group} className={card}>
              <div className="font-display text-lg font-bold">{g.group}</div>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">{g.items.map((c) => <Item key={c} c={c} on={st.known.includes(c)} toggle={toggle} />)}</ul>
            </div>
          ))}
          <div className={card}>
            <div className="font-display text-lg font-bold">My chunks</div>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">{st.mine.map((c) => <Item key={c} c={c} on={st.known.includes(c)} toggle={toggle} del={() => setSt((p) => ({ mine: p.mine.filter((x) => x !== c), known: p.known.filter((x) => x !== c) }))} />)}</ul>
            {st.mine.length === 0 && <p className="mt-2 text-sm text-ink/60">Nothing yet. Add phrases you find in model answers.</p>}
            <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); const t = draft.trim(); if (t && !all.includes(t)) setSt((p) => ({ ...p, mine: [...p.mine, t] })); setDraft(""); }}>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a whole phrase, e.g. is closely linked to" className="min-w-0 flex-1 px-3 py-2 text-sm" />
              <button className={btn}>Add</button>
            </form>
          </div>
        </>
      )}

      {view === "formula" && <Formula />}
      {view === "memory" && <Memory />}

      {view === "errors" && (
        <div className={card}>
          <div className="font-display text-xl font-bold">My top 3 mistakes</div>
          <p className="mt-1 text-sm text-ink/70">Before you submit any practice answer, scan it only for these three. Fixing a few repeated errors raises your score faster than learning new words. Change them when you fix one.</p>
          <ol className="mt-3 space-y-2">{top3.map((t, i) => <li key={i} className="flex items-center gap-2"><span className="font-display text-xl font-bold text-airmail-red">{i + 1}</span><input value={t} onChange={(e) => setTop3(top3.map((x, k) => (k === i ? e.target.value : x)))} className="min-w-0 flex-1 px-3 py-2 text-sm" /></li>)}</ol>
          <div className="mt-4 rounded-lg border-2 border-ink/20 p-3 text-sm">
            <b>Quick fixes</b>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li><b>Comma splice:</b> “It is expensive, people avoid it.” → “It is expensive, so people avoid it.” or “It is expensive. People avoid it.”</li>
              <li><b>Nearly right word:</b> check the word in a dictionary example sentence. Does it fit with the words around it?</li>
              <li><b>Missing small word:</b> read your sentence aloud slowly. Your ear hears what is missing.</li>
            </ul>
          </div>
          {go && <button className="mt-3 text-sm font-semibold underline" onClick={() => go("Writing")}>Go to Writing practice →</button>}
        </div>
      )}
    </div>
  );
}

function Item({ c, on, toggle, del }: { c: string; on: boolean; toggle: (c: string) => void; del?: () => void }) {
  return (
    <li className={`flex items-center gap-2 rounded-lg border-2 px-3 py-1.5 text-sm ${on ? "border-stamp-green bg-stamp-green/10" : "border-ink/20 bg-cream"}`}>
      <button onClick={() => toggle(c)} aria-label={on ? `Mark ${c} as not learned` : `Mark ${c} as learned`} className={`h-5 w-5 shrink-0 rounded border-2 border-ink text-[11px] leading-none ${on ? "bg-stamp-green text-white" : "bg-white"}`}>{on ? "✓" : ""}</button>
      <span className="flex-1">{c}</span>
      {del && <button onClick={del} aria-label={`Remove ${c}`} className="text-ink/40 hover:text-airmail-red">×</button>}
    </li>
  );
}

function Formula() {
  const [a, setA] = useState(""), [b, setB] = useState(""), [c, setC] = useState("");
  const text = [a, b, c].map((x) => x.trim()).filter(Boolean).join(" ");
  return (
    <div className={card}>
      <div className="font-display text-xl font-bold">One paragraph formula: Main idea → Explain → Result</div>
      <p className="mt-1 text-sm text-ink/70">Use it in every body paragraph, and in Speaking too ("The main reason is… This is because… As a result…"). Practise it until it is automatic.</p>
      <div className="mt-3 space-y-3">
        <label className="block text-sm font-semibold">1. Main idea <span className="font-normal text-ink/55">(The main reason is that… / One key factor is…)</span>
          <textarea value={a} onChange={(e) => setA(e.target.value)} rows={2} className="mt-1 w-full px-3 py-2 text-sm font-normal" /></label>
        <label className="block text-sm font-semibold">2. Explain how or why <span className="font-normal text-ink/55">(This is because… / This means that…)</span>
          <textarea value={b} onChange={(e) => setB(e.target.value)} rows={2} className="mt-1 w-full px-3 py-2 text-sm font-normal" /></label>
        <label className="block text-sm font-semibold">3. Result <span className="font-normal text-ink/55">(As a result,… / Consequently,…)</span>
          <textarea value={c} onChange={(e) => setC(e.target.value)} rows={2} className="mt-1 w-full px-3 py-2 text-sm font-normal" /></label>
      </div>
      {text && <div className="mt-3 rounded-lg border-l-4 border-mustard bg-cream p-3 text-sm"><b>Your paragraph:</b> {text}</div>}
      <p className="mt-3 text-xs text-ink/60">Try one topic each day: housing, technology, education, health. Then say the same three steps out loud for 1 to 2 minutes and record it on your phone.</p>
    </div>
  );
}

function Memory() {
  const [orig, setOrig] = useState("");
  const [step, setStep] = useState(0); // 0 paste · 1 read aloud · 2 rewrite · 3 compare
  const [reads, setReads] = useState(0);
  const [mine, setMine] = useState("");
  const res = useMemo(() => (step === 3 ? compare(orig, mine) : null), [step, orig, mine]);

  return (
    <div className={card}>
      <div className="font-display text-xl font-bold">Read aloud, hide, rewrite from memory</div>
      <p className="mt-1 text-sm text-ink/70">This builds natural rhythm faster than writing new essays all the time. The gaps show exactly what you have not absorbed yet.</p>

      {step === 0 && (
        <div className="mt-3">
          <label className="block text-sm font-semibold">Paste one corrected paragraph (about 60 to 100 words)
            <textarea value={orig} onChange={(e) => setOrig(e.target.value)} rows={6} className="mt-1 w-full px-3 py-2 text-sm font-normal" placeholder="Use a corrected paragraph of your own, or one from Model answers." /></label>
          <button className={`${btn} mt-3`} disabled={tok(orig).length < 20} onClick={() => { setStep(1); setReads(0); setMine(""); }}>Start</button>
          {tok(orig).length < 20 && orig.trim() !== "" && <span className="ml-3 text-xs text-ink/60">Paste at least 20 words.</span>}
        </div>
      )}

      {step === 1 && (
        <div className="mt-3">
          <p className="rounded-lg border-l-4 border-mustard bg-cream p-3 text-[15px] leading-relaxed">{orig}</p>
          <p className="mt-3 text-sm"><b>Read it aloud 3 times.</b> Say it at a steady speed and listen to the rhythm.</p>
          <div className="mt-2 flex items-center gap-3">
            <button className={btn} onClick={() => setReads(reads + 1)} disabled={reads >= 3}>I read it aloud ({reads}/3)</button>
            {reads >= 3 && <button className={btn} onClick={() => setStep(2)}>Hide it</button>}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-3">
          <p className="text-sm">The paragraph is hidden. Write it again from memory. Do not worry about exact words.</p>
          <textarea value={mine} onChange={(e) => setMine(e.target.value)} rows={7} className="mt-2 w-full px-3 py-2 text-sm" autoFocus />
          <button className={`${btn} mt-3`} disabled={!mine.trim()} onClick={() => setStep(3)}>Compare</button>
        </div>
      )}

      {step === 3 && res && (
        <div className="mt-3">
          <div className="font-display text-2xl font-bold">{res.score}% of the words remembered</div>
          <p className="mt-2 rounded-lg bg-cream p-3 text-[15px] leading-relaxed">{res.words.map((w, i) => <span key={i} className={res.hit.has(i) ? "" : "rounded bg-airmail-red/20 px-0.5 font-semibold text-airmail-red"}>{w} </span>)}</p>
          <p className="mt-2 text-xs text-ink/65">Red words are the ones you missed or changed. These are the chunks to learn. Add the important ones to your Chunk bank, then try again tomorrow.</p>
          <div className="mt-3 flex gap-3"><button className={btn} onClick={() => { setStep(1); setReads(0); setMine(""); }}>Try again</button><button className="text-sm underline" onClick={() => { setStep(0); setOrig(""); }}>New paragraph</button></div>
        </div>
      )}
    </div>
  );
}
