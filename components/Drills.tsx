"use client";
import { useState } from "react";
import { DRILLS } from "@/data/drills";
import type { Drill } from "@/data/drills";
import { isRight } from "@/lib/ielts";
import { btn, card, chip, useStore } from "./ui";
import type { ErrorItem } from "./ui";

type Stats = Record<string, { right: number; total: number }>;

export function Drills({ log }: { log: (e: Omit<ErrorItem, "id" | "date">[]) => void }) {
  const [stats, setStats] = useStore<Stats>("ielts-drill-stats", {});
  const [id, setId] = useState<string | null>(null);
  const drill = DRILLS.find((d) => d.id === id);
  const types = Array.from(new Set(DRILLS.map((d) => d.type)));

  if (!drill) {
    return (
      <div className="space-y-5">
        <div className={card}>
          <p className="max-w-2xl text-sm text-ink/70">Short practice sets for the question types that lose the most marks. You get the answer and the reason straight away. Your mistakes go into your Errors list. Do one or two sets every day.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {types.map((t) => {
            const s = stats[t];
            const pct = s ? Math.round((s.right / s.total) * 100) : null;
            return (
              <div key={t} className={`${card} !p-4`}>
                <div className="text-sm font-semibold leading-snug">{t}</div>
                <div className="mt-2 flex items-end justify-between">
                  <span className="font-display text-3xl font-bold">{pct === null ? "–" : `${pct}%`}</span>
                  <span className="font-mono text-[11px] text-ink/55">{s ? `${s.right}/${s.total} right` : "not tried"}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded border border-ink bg-cream"><div className={`h-full ${pct !== null && pct >= 75 ? "bg-stamp-green" : "bg-airmail-red"}`} style={{ width: `${pct ?? 0}%` }} /></div>
              </div>
            );
          })}
        </div>
        <div className="space-y-3">
          {DRILLS.map((d) => (
            <button key={d.id} onClick={() => setId(d.id)} className={`${card} x-press w-full text-left`}>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">{d.type}</div>
              <div className="mt-1 flex items-center justify-between gap-3">
                <div className="font-display text-xl font-bold">{d.title}</div>
                <span className="rounded border-2 border-ink bg-mustard px-3 py-1 font-mono text-xs font-bold uppercase">{d.items.length} questions</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }
  return <DrillRun key={drill.id} drill={drill} back={() => setId(null)} stats={stats} setStats={setStats} log={log} next={() => { const i = DRILLS.findIndex((x) => x.id === drill.id); setId(DRILLS[(i + 1) % DRILLS.length].id); window.scrollTo({ top: 0 }); }} />;
}

function DrillRun({ drill, back, stats, setStats, log, next }: { drill: Drill; back: () => void; stats: Stats; setStats: (s: Stats) => void; log: (e: Omit<ErrorItem, "id" | "date">[]) => void; next: () => void }) {
  const [ans, setAns] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const right = (i: number) => {
    const it = drill.items[i];
    const a = (ans[i] ?? "").trim();
    return it.choices ? a === it.answer : isRight(a, it.answer);
  };
  const score = drill.items.filter((_, i) => right(i)).length;

  const check = () => {
    setChecked(true);
    const cur = stats[drill.type] ?? { right: 0, total: 0 };
    setStats({ ...stats, [drill.type]: { right: cur.right + score, total: cur.total + drill.items.length } });
    log(drill.items.map((it, i) => ({ it, i })).filter(({ i }) => !right(i)).map(({ it, i }) => ({ src: `Drill: ${drill.title}`, prompt: it.q, given: ans[i] || "(blank)", key: `${it.answer}. ${it.why}` })));
  };
  const retry = () => { setAns({}); setChecked(false); window.scrollTo({ top: 0 }); };

  return (
    <div className="space-y-5">
      <button className="text-sm underline" onClick={back}>← All drills</button>
      <div className={card}>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">{drill.type}</div>
        <h2 className="font-display text-2xl font-bold">{drill.title}</h2>
        <p className="mt-2 rounded-lg bg-mustard/25 p-3 text-sm">{drill.howto}</p>
        {drill.passage && <div className="mt-4 whitespace-pre-line rounded-lg border-2 border-ink bg-white p-4 text-[15px] leading-relaxed">{drill.passage}</div>}
        {drill.transcript && <p className="mt-2 text-xs text-ink/55">In the real test you hear this once. Here you read it, so you can study how the answer changes.</p>}
      </div>

      <div className={card}>
        <div className="space-y-6">
          {drill.items.map((it, i) => {
            const ok = checked && right(i);
            return (
              <div key={i}>
                <div className="text-[15px] font-medium">{i + 1}. {it.q}</div>
                {it.choices ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {it.choices.map((c) => (
                      <button key={c} disabled={checked} onClick={() => setAns({ ...ans, [i]: c })} className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${checked && c === it.answer ? "border-stamp-green bg-stamp-green/15" : ans[i] === c ? (checked ? "border-airmail-red bg-airmail-red/10" : "border-ink bg-ink text-cream") : "border-ink/40 bg-cream hover:bg-mustard/40"}`}>{c}</button>
                    ))}
                  </div>
                ) : (
                  <input disabled={checked} value={ans[i] ?? ""} onChange={(e) => setAns({ ...ans, [i]: e.target.value })} autoComplete="off" spellCheck={false} className="mt-2 w-full max-w-sm px-3 py-2 font-mono text-sm" placeholder="Your answer" />
                )}
                {checked && (
                  <div className={`mt-2 rounded-lg border-2 p-3 text-sm ${ok ? "border-stamp-green bg-stamp-green/10" : "border-airmail-red bg-airmail-red/10"}`}>
                    <b>{ok ? "✓ Correct" : `✗ Answer: ${it.answer}`}</b>
                    <p className="mt-1 text-ink/80">{it.why}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!checked ? <button className={btn} onClick={check}>Check my answers</button> : (
            <>
              <span className="font-display text-2xl font-bold">{score} / {drill.items.length}</span>
              <button className={btn} onClick={next}>Next drill →</button>
              <button className={`${chip(false)}`} onClick={retry}>Try this one again</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
