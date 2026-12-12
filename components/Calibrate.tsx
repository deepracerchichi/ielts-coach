"use client";
import { useState } from "react";
import samples from "@/data/samples.json";
import { RubricRater } from "./Rubric";
import { btn, card, chip, useStore } from "./ui";

type Sample = { id: number; book: number; test: number; task: number; band: number; essay: string; comment: string };
const all = samples as Sample[];

// Read a graded Cambridge answer, guess its band, then see the examiner's comment.
export function Calibrate() {
  const [task, setTask] = useState<1 | 2>(2);
  const list = all.filter((s) => s.task === task);
  const [id, setId] = useState<number | null>(null);
  const [rate, setRate] = useState<number[]>([6, 6, 6, 6]);
  const [done, setDone] = useStore<Record<number, number>>("ielts-calibration", {});
  const [reveal, setReveal] = useState(false);
  const s = list.find((x) => x.id === id) ?? null;
  const guess = Math.round((rate.reduce((a, b) => a + b, 0) / 4) * 2) / 2;

  const open = (x: Sample) => { setId(x.id); setReveal(false); setRate([6, 6, 6, 6]); };
  const diffs = Object.entries(done).map(([k, g]) => g - (all.find((x) => x.id === Number(k))?.band ?? g));
  const bias = diffs.length ? diffs.reduce((a, b) => a + b, 0) / diffs.length : null;

  return (
    <div className="space-y-4">
      <div className={card}>
        <p className="text-sm text-ink/70">Training to mark writing like an examiner is the fastest way to improve your own. Read an official sample, rate it against the four criteria, then compare with the examiner. Cambridge 17 and 21 samples only (Cambridge 15's text can't be read).</p>
        <div className="mt-3 flex gap-2">{([1, 2] as const).map((t) => <button key={t} onClick={() => { setTask(t); setId(null); }} className={chip(task === t)}>Task {t}</button>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">{list.map((x) => <button key={x.id} onClick={() => open(x)} className={`rounded-lg border px-3 py-1.5 text-xs ${id === x.id ? "border-ink" : ""}`}>Cambridge {x.book} · Test {x.test}{done[x.id] !== undefined ? " ✓" : ""}</button>)}</div>
        {bias !== null && <p className="mt-3 text-xs text-ink/60">{diffs.length} rated · you tend to mark {Math.abs(bias) < 0.25 ? "about right" : bias > 0 ? `${bias.toFixed(1)} bands too generously` : `${Math.abs(bias).toFixed(1)} bands too harshly`}.</p>}
      </div>
      {s && (
        <>
          <div className={card}>
            <div className="mb-2 text-sm font-medium">Candidate answer · Task {s.task}</div>
            <div className="space-y-3 whitespace-pre-wrap text-sm leading-relaxed">{s.essay}</div>
          </div>
          <div className={card}>
            <div className="mb-2 text-sm font-medium">Your marking</div>
            <RubricRater kind={s.task === 1 ? "writing1" : "writing2"} rate={rate} setRate={setRate} />
            {!reveal && <button className={`${btn} mt-4`} onClick={() => { setReveal(true); setDone({ ...done, [s.id]: guess }); }}>Reveal examiner’s band (you said {guess})</button>}
          </div>
          {reveal && (
            <div className={card}>
              <div className="text-lg font-semibold">Examiner: Band {s.band} · you: {guess} ({guess === s.band ? "exact" : guess > s.band ? `+${guess - s.band}` : guess - s.band})</div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{s.comment}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
