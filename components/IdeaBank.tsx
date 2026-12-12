"use client";
import { useState } from "react";
import { IDEAS } from "@/data/bank";
import { card, chip } from "./ui";

export function IdeaBank() {
  const [i, setI] = useState(0);
  const t = IDEAS[i];
  return (
    <div className="space-y-5">
      <div className={card}>
        <p className="max-w-2xl text-sm text-ink/70">Running out of ideas is one of the biggest problems in Writing Task 2. Pick a topic. Each side has ideas with an example you can use. Choose the two strongest ideas, then write each one as: <b>idea → explain → example → link back</b>.</p>
        <div className="mt-3 flex flex-wrap gap-2">{IDEAS.map((x, k) => <button key={x.topic} onClick={() => setI(k)} className={chip(i === k)}>{x.topic}</button>)}</div>
      </div>

      <div className={card}>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">Questions you may get on this topic</div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{t.asks.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {([["Ideas that support (for)", t.pro, "bg-stamp-green/15"], ["Ideas against (or problems)", t.con, "bg-airmail-red/10"]] as const).map(([title, list, bg]) => (
          <div key={title} className={card}>
            <div className="font-display text-xl font-bold">{title}</div>
            <ul className="mt-3 space-y-4">
              {list.map((x) => (
                <li key={x.idea} className={`rounded-lg p-3 ${bg}`}>
                  <div className="text-[15px] font-medium leading-snug">{x.idea}</div>
                  <div className="mt-1.5 text-sm text-ink/75"><span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/55">Example · </span>{x.ex}</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={card}>
        <div className="font-display text-xl font-bold">Useful words for this topic</div>
        <div className="mt-3 flex flex-wrap gap-2">{t.words.map((w) => <span key={w} className="rounded-lg border-2 border-ink bg-mustard/40 px-3 py-1 text-sm font-semibold">{w}</span>)}</div>
        <p className="mt-3 text-xs text-ink/60">Use these words only when you are sure of the meaning and the spelling. Say each one in a sentence first.</p>
      </div>
    </div>
  );
}
