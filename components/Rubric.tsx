"use client";
import { useState } from "react";
import { DESC } from "@/data/descriptors";
import { card, chip } from "./ui";

type Kind = keyof typeof DESC;
const BANDS = [9, 8, 7, 6, 5];

// Pick a band per criterion while reading the official wording for that band.
export function RubricRater({ kind, rate, setRate }: { kind: Kind; rate: number[]; setRate: (r: number[]) => void }) {
  const set = DESC[kind];
  return (
    <div className="space-y-4">
      {set.criteria.map((c, i) => {
        const band = Math.floor(rate[i]);
        const text = c.bands[band] ?? c.bands[5];
        return (
          <div key={c.name}>
            <div className="flex items-center justify-between text-sm font-medium">{c.name}
              <select value={rate[i]} onChange={(e) => setRate(rate.map((v, j) => (j === i ? Number(e.target.value) : v)))} className="rounded border px-2 py-1">
                {[9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4].map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <p className="mt-1 rounded-lg bg-ink/6 p-3 text-xs text-ink/70">Band {band}: {text}</p>
          </div>
        );
      })}
    </div>
  );
}

export function Descriptors() {
  const [kind, setKind] = useState<Kind>("writing2");
  const [ci, setCi] = useState(0);
  const set = DESC[kind];
  const c = set.criteria[ci] ?? set.criteria[0];
  return (
    <div className="space-y-4">
      <div className={card}>
        <p className="text-sm text-ink/70">What examiners look for at each band. Each criterion is 25% of your mark. A script must fully fit the positive features of a band to get it. Paraphrased from the public descriptors; check ielts.org for current wording.</p>
        <div className="mt-3 flex flex-wrap gap-2">{(Object.keys(DESC) as Kind[]).map((k) => <button key={k} onClick={() => { setKind(k); setCi(0); }} className={chip(kind === k)}>{DESC[k].title}</button>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">{set.criteria.map((x, i) => <button key={x.name} onClick={() => setCi(i)} className={chip(ci === i)}>{x.name}</button>)}</div>
      </div>
      <div className={card}>
        <div className="mb-3 rounded-lg bg-mustard/25 p-3 text-sm text-ink"><b>The jump that matters:</b> {c.jump}</div>
        <ul className="space-y-3 text-sm">{BANDS.map((b) => <li key={b} className="flex gap-3"><span className="w-8 shrink-0 text-lg font-semibold">{b}</span><span>{c.bands[b]}</span></li>)}</ul>
      </div>
    </div>
  );
}
