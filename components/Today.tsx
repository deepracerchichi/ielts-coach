"use client";
import { useState } from "react";
import { addDays, btn, card, daysBetween, PLAN_INIT, today, useStore } from "./ui";

type Block = { m: number; t: string; tab: string; p: 1 | 2 };
type Skill = "listening" | "reading" | "writing" | "speaking";

const DRILL: Record<Skill, (m: number) => Block> = {
  listening: (m) => ({ m, t: "Listening drill: Section 3 and 4 from a Cambridge test, timed. Mark it and log mistakes", tab: "Mark a test", p: 1 }),
  reading: (m) => ({ m, t: "Reading drill: one passage in 20 minutes, then True/False/Not Given and matching headings practice. Mark it", tab: "Mark a test", p: 1 }),
  writing: (m) => ({ m, t: "Writing drill: one Task 2 (40 min) typed in the editor, then fix every warning", tab: "Writing", p: 1 }),
  speaking: (m) => ({ m, t: "Speaking drill: record Part 2 (1 min prep, 2 min talk) and Part 3, listen back, rate against the descriptors", tab: "Speaking", p: 1 }),
};

function dayBlocks(day: number, ranked: Skill[], lesson: string): { title: string; blocks: Block[] } {
  const [w1, w2] = ranked;
  const b = (m: number, t: string, tab: string, p: 1 | 2 = 1): Block => ({ m, t, tab, p });
  const les = lesson ? [b(30, `Read ${lesson}`, "Lessons")] : [];

  if (day === 1) return { title: "Your starting point: a full timed test", blocks: [b(165, "Take a full timed test: Listening, Reading, Writing, Speaking. Do it honestly, like the real exam", "Take a test"), ...les.map((x) => ({ ...x, p: 2 as const }))] };
  if (day === 10 || day === 19 || day === 26) return { title: day === 26 ? "Final full test" : "Progress test: another full timed test", blocks: [b(165, "Take a full timed test (a different Cambridge test). Compare with your last scores in Progress", "Take a test"), b(20, "Look at Progress: which skill improved, which did not", "Progress", 2)] };

  if (day <= 7) {
    const t = ["", "", "Learn the test and fix your biggest gaps", "Learn how marks are won", "Practise your weakest skill", "Practise your weakest skill", "Review week 1"][day - 1] ?? "Practice";
    return { title: t, blocks: [...les, DRILL[w1](75), DRILL[w2](45), b(25, "Calibrate: rate one official sample, then see the examiner's comment", "Calibrate", 2), b(20, "Read the Strategy tab for your weakest skill", "Strategy", 2)] };
  }
  if (day <= 14) {
    const even = day % 2 === 0;
    return { title: "Week 2: skill drills", blocks: [...les, DRILL[w1](75), DRILL[w2](45), even ? DRILL.writing(60) : DRILL.speaking(30), b(25, "Calibrate: one sample", "Calibrate", 2)] };
  }
  if (day <= 21) {
    const k = day % 3;
    if (k === 0) return { title: "Week 3: timed Listening + Reading", blocks: [b(40, "Full Listening test, timed", "Take a test"), b(60, "Full Reading test, 60 min", "Take a test"), b(30, "Review every wrong answer", "Errors", 2)] };
    if (k === 1) return { title: "Week 3: timed Writing", blocks: [b(60, "Task 1 (20 min) + Task 2 (40 min), typed, timed", "Take a test"), b(40, "Rewrite one earlier essay and compare", "Writing"), b(30, "Calibrate: one sample", "Calibrate", 2)] };
    return { title: "Week 3: Speaking and your weakest area", blocks: [b(30, "Full Speaking mock, record all three parts", "Speaking"), DRILL[w1](60), DRILL[w2](45)] };
  }
  if (day === 22 || day === 25) return { title: "Practice your weak points", blocks: [DRILL[w1](90), DRILL[w2](60), b(30, "Go through the error log", "Errors")] };
  if (day === 23) return { title: "Review mistakes", blocks: [b(45, "Go through the whole error log", "Errors"), DRILL[w1](60), DRILL[w2](45)] };
  if (day === 24) return { title: "Speaking and Writing polish", blocks: [b(40, "Speaking mock, record and rate", "Speaking"), b(60, "Writing Task 2, timed, then fix warnings", "Writing"), b(30, "Calibrate: one sample", "Calibrate", 2)] };
  if (day === 27) return { title: "Light day", blocks: [b(30, "Error log", "Errors"), b(20, "Descriptors: re-read the 6 → 7 jumps", "Descriptors"), b(20, "Strategy tab for each skill", "Strategy", 2)] };
  return { title: "Rest. Exam tomorrow", blocks: [b(15, "Light vocabulary review only", "Vocabulary")] };
}

export function Today({ ranked, vocabDue, errorCount, lesson, go }: { ranked: Skill[]; vocabDue: number; errorCount: number; lesson: string; go: (t: string) => void }) {
  const t = today();
  const [plan, setPlan] = useStore("ielts-plan", PLAN_INIT);
  const [examPick, setExamPick] = useState(() => addDays(today(), 28));
  const [targetPick, setTargetPick] = useState(7);
  const [hours, setHours] = useStore<Record<string, number>>("ielts-hours", {});
  const [done, setDone] = useStore<Record<string, Record<number, boolean>>>("ielts-done", {});

  if (!plan.start) {
    const gap = daysBetween(t, examPick);
    return (
      <div className={`${card} !p-8`}>
        <b className="font-display text-3xl">Set up your plan</b>
        <p className="mt-2 max-w-xl text-sm text-ink/70">Two quick questions. The app makes a day-by-day plan that ends on your exam day.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold">When is your exam?
            <input type="date" min={addDays(t, 7)} value={examPick} onChange={(e) => setExamPick(e.target.value)} className="mt-2 block w-full px-3 py-2 font-mono" />
            <span className="mt-1 block text-xs font-normal text-ink/60">{gap >= 7 ? `${gap} days from today` : "Choose a date at least 7 days from today."}</span>
          </label>
          <label className="block text-sm font-semibold">What overall band do you want?
            <select value={targetPick} onChange={(e) => setTargetPick(Number(e.target.value))} className="mt-2 block w-full px-3 py-2 font-mono">
              {[6, 6.5, 7, 7.5, 8, 8.5].map((b) => <option key={b} value={b}>Band {b}</option>)}
            </select>
            <span className="mt-1 block text-xs font-normal text-ink/60">Many universities ask for 6.5 or 7. Check yours.</span>
          </label>
        </div>
        <button disabled={gap < 7} className={`${btn} mt-6`} onClick={() => setPlan({ start: t, exam: examPick, target: targetPick })}>Start my plan</button>
      </div>
    );
  }

  // The schedule is written for 28 days. For a longer or shorter plan, today's step is scaled onto it.
  const total = Math.max(7, daysBetween(plan.start, plan.exam));
  const day = daysBetween(plan.start, t) + 1;
  const tday = Math.min(28, Math.max(1, Math.round((day * 28) / total)));
  const left = daysBetween(t, plan.exam);
  const h = hours[t] ?? 5;
  const budget = h * 60;

  if (day > total + 1 || left < 0) return <div className={card}><b className="font-display text-xl">The plan period is over.</b> <button className="underline" onClick={() => setPlan(PLAN_INIT)}>Set up a new plan</button></div>;

  const { title, blocks } = dayBlocks(tday, ranked, lesson);
  const extras: Block[] = [];
  if (vocabDue > 0) extras.push({ m: 15, t: `Vocabulary review (${vocabDue} cards due)`, tab: "Vocabulary", p: 1 });
  if (errorCount > 0) extras.push({ m: 15, t: `Error log review (${errorCount} items)`, tab: "Errors", p: 1 });
  const all = [...extras, ...blocks];
  const chosen: Block[] = [];
  let used = 0;
  for (const p of [1, 2] as const) for (const x of all) if (x.p === p && used + x.m <= budget) { chosen.push(x); used += x.m; }
  chosen.sort((a, b) => all.indexOf(a) - all.indexOf(b));
  const flags = done[t] ?? {};
  const doneMin = chosen.reduce((s, x, i) => s + (flags[i] ? x.m : 0), 0);

  const pct = Math.min(100, Math.round((doneMin / Math.max(1, used)) * 100));
  const bars = Array.from({ length: 44 }, (_, i) => ({ w: [1, 2, 1, 3, 1, 1, 2, 1, 3, 2][i % 10], on: i < Math.round((pct / 100) * 44) }));
  return (
    <div className="space-y-6">
      {/* Boarding pass */}
      <div className="relative">
        <div className="x-card relative grid overflow-visible sm:grid-cols-[1fr_230px]">
          <span className="notch-top hidden sm:block" style={{ right: 219 }} />
          <span className="notch-bot hidden sm:block" style={{ right: 219 }} />
          <div className="p-6 sm:p-7">
            <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/60"><span className="text-airmail-blue">Boarding pass</span><span className="text-stamp-green">IELTS · Academic</span></div>
            <div className="mt-4 flex items-end gap-4">
              <div><div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">From</div><div className="font-display text-5xl font-bold leading-none">Day {day}</div></div>
              <div className="mb-2 flex-1 border-t-2 border-dashed border-ink/50" />
              <div className="mb-1 text-2xl text-airmail-blue">✈</div>
              <div className="mb-2 flex-1 border-t-2 border-dashed border-ink/50" />
              <div className="text-right"><div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">To</div><div className="font-display text-5xl font-bold leading-none">{total}</div></div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t-2 border-ink pt-4 text-sm">
              <div><div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Gate</div><div className="font-semibold">Week {Math.ceil(tday / 7)}</div></div>
              <div className="col-span-2"><div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Tonight</div><div className="font-semibold leading-snug">{title}</div></div>
            </div>
          </div>
          <div className="perf flex flex-col justify-between gap-4 rounded-r-xl bg-sage p-5 max-sm:border-l-0 max-sm:border-t-2 max-sm:border-dashed max-sm:border-ink">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Time tonight</div>
              <div className="mt-2 flex gap-2">{[3, 5].map((x) => <button key={x} onClick={() => setHours({ ...hours, [t]: x })} className={`flex-1 rounded-lg border-2 border-ink py-1.5 font-mono text-sm font-semibold transition ${h === x ? "bg-ink text-cream" : "bg-cream hover:bg-mustard/50"}`}>{x} h</button>)}</div>
            </div>
            <div>
              <div className="flex items-baseline justify-between"><span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Checked in</span><b className="font-display text-2xl">{pct}%</b></div>
              <div className="mt-2 flex h-9 items-end gap-[2px]">{bars.map((b, i) => <span key={i} className={b.on ? "bg-forest" : "bg-forest/25"} style={{ width: b.w * 2, height: "100%" }} />)}</div>
              <div className="mt-1 font-mono text-[10px] text-ink/60">{doneMin} / {used} MIN</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-stamp-green">Your steps · do them in order</div>
        <div className="space-y-4">
          {chosen.map((x, i) => (
            <div key={i} className={`x-card relative flex items-center gap-4 p-4 ${flags[i] ? "bg-ink/5" : ""}`}>
              <span className={`font-display text-3xl font-bold ${["text-airmail-blue", "text-stamp-green", "text-ink"][i % 3]}`}>{String(i + 1).padStart(2, "0")}</span>
              <button aria-label={flags[i] ? "Mark as not done" : "Mark as done"} onClick={() => setDone({ ...done, [t]: { ...flags, [i]: !flags[i] } })} className={`grid h-7 w-7 shrink-0 place-items-center rounded border-2 border-ink text-sm font-bold transition ${flags[i] ? "bg-ink text-mustard" : "bg-cream text-transparent hover:bg-mustard/50 hover:text-ink/40"}`}>✓</button>
              <div className="min-w-0 flex-1">
                <div className={`text-[15px] font-semibold leading-snug ${flags[i] ? "text-ink/50 line-through" : ""}`}>{x.t}</div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] uppercase text-ink/60"><span className="rounded border border-ink/40 px-1.5">{x.m} min</span><span>{x.tab}</span></div>
              </div>
              {flags[i] && <span className="stamp pointer-events-none absolute right-24 top-1/2 h-14 w-14 -translate-y-1/2 text-[10px] text-airmail-red">Done</span>}
              <button className="x-press shrink-0 rounded-lg border-2 border-ink bg-airmail-blue text-cream px-4 py-2 text-sm font-bold uppercase tracking-wide shadow-[2px_2px_0_var(--ink)]" onClick={() => go(x.tab)}>Open</button>
            </div>
          ))}
        </div>
      </div>
      <div className="font-mono text-xs text-ink/60">{used < budget - 25 ? `~${budget - used} min free tonight → extra ${ranked[0]} practice. ` : ""}Weakest first: {ranked.join(" → ")}. <button className="underline" onClick={() => confirm("Set up a new plan? Your scores are kept.") && setPlan(PLAN_INIT)}>Change exam date</button></div>
    </div>
  );
}
