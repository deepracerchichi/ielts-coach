"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import tests from "@/data/tests.json";
import { checkWriting, isRight, toBand, whyWrong } from "@/lib/ielts";
import { RubricRater } from "./Rubric";
import { btn, card, chip, today, useStore } from "./ui";
import type { ErrorItem } from "./ui";

type Keys = Record<string, Record<string, string>>;
type Sec = "listening" | "reading" | "writing" | "speaking";
type TestInfo = { id: string; book: number; test: number; sections: Record<Sec, string[]>; listeningParts?: number[] };
type Done = { id: string; date: string; scores: Partial<Record<Sec, number>> };
type Score = { skill: Sec; band: number; note: string };

const ORDER: Sec[] = ["listening", "reading", "writing", "speaking"];
const MINUTES: Record<Sec, number> = { listening: 30, reading: 60, writing: 60, speaking: 14 };
const NAME: Record<Sec, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };
const RANK = ["17-1", "17-2", "17-3", "17-4", "21-1", "21-2", "21-3", "21-4", "15-2", "15-3", "15-4", "15-1"];
// Tests with answer keys come first; Cambridge 15 Test 1 has no key, so it goes last.
const ALL = (tests as TestInfo[]).slice().sort((a, b) => RANK.indexOf(a.id) - RANK.indexOf(b.id));

type Session = {
  phase: "pick" | "intro" | "run" | "results";
  testId: string; order: Sec[]; idx: number; endsAt: number; saved: boolean;
  ans: Record<"listening" | "reading", Record<number, string>>;
  w: { t1: string; t2: string };
  rate: { w1: number[]; w2: number[]; sp: number[] };
};
const EMPTY: Session = { phase: "pick", testId: "", order: ORDER, idx: 0, endsAt: 0, saved: false, ans: { listening: {}, reading: {} }, w: { t1: "", t2: "" }, rate: { w1: [6, 6, 6, 6], w2: [6, 6, 6, 6], sp: [6, 6, 6, 6] } };

// A short hint about where you should be, based on the time used so far.
const pace = (sec: Sec, left: number) => {
  const m = (MINUTES[sec] * 60 - left) / 60;
  if (sec === "reading") return m < 20 ? "Passage 1 · aim to finish by 20:00" : m < 40 ? "Passage 2 · aim to finish by 40:00" : m < 57 ? "Passage 3 · keep moving. Guess if you are stuck" : "Last minutes · fill every blank. Wrong answers lose nothing";
  if (sec === "writing") return m < 20 ? "Task 1 · move on at 20:00, with 150+ words" : m < 55 ? "Task 2 · 250+ words. Leave 5 minutes to check" : "Check spelling, articles and the word count";
  if (sec === "listening") return m < 25 ? "Read the next questions in every pause" : "Last minutes · check spelling and word limits";
  return "Part 1 (4–5 min) → Part 2 (3–4 min) → Part 3 (4–5 min)";
};

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const fmt = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
const round5 = (x: number) => Math.round(x * 2) / 2;

export function Exam({ keys, add, log, onFocus }: { keys: Keys; add: (s: Score) => void; log: (e: Omit<ErrorItem, "id" | "date">[]) => void; onFocus?: (on: boolean) => void }) {
  const [done, setDone] = useStore<Done[]>("ielts-tests-done", []);
  const [essays, setEssays] = useStore<{ id: number; date: string; label: string; text: string }[]>("ielts-essays", []);
  // The whole test lives in one saved object, so a refresh (or a sleeping laptop) never loses your answers.
  // The clock counts down to a fixed end time, so it keeps running while the page is closed.
  const [raw, setS] = useStore<Session>("ielts-exam-session", EMPTY);
  // Fill in anything missing, so an older or partial saved test can never crash the page.
  const S: Session = { ...EMPTY, ...raw };
  const patch = (p: Partial<Session>) => setS((prev) => ({ ...prev, ...p }));
  const { phase, testId, order, idx, ans, w, saved, rate } = S;
  const setPhase = (v: Session["phase"]) => patch({ phase: v });
  const setAns = (v: Session["ans"]) => patch({ ans: v });
  const setW = (v: Session["w"]) => patch({ w: v });
  const setRate = (v: Session["rate"]) => patch({ rate: v });
  // Each Listening part has its own audio file. Files live in this tab only (they are not saved), so after a refresh you add them again.
  const [audio, setAudio] = useState<Record<number, string>>({});
  const [part, setPart] = useState(1);
  const loadOne = (n: number, f: File) => setAudio((a) => ({ ...a, [n]: URL.createObjectURL(f) }));
  // Pick all four files at once. The part number is read from the file name (Part 1, Section 2, ...). If there is none, the order is used.
  const loadMany = (files: File[]) => {
    const sorted = files.slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    setAudio((a) => {
      const next = { ...a };
      sorted.forEach((f, k) => {
        const m = f.name.match(/(?:part|section|sec|p)[\s_-]*([1-4])/i);
        next[m ? Number(m[1]) : k + 1] = URL.createObjectURL(f);
      });
      return next;
    });
  };
  const [now, setNow] = useState(() => Date.now());
  const t = ALL.find((x) => x.id === testId);
  const sec = order[idx];
  const secs = Math.max(0, Math.ceil((S.endsAt - now) / 1000));

  const start = (id: string, secList: Sec[]) => { setAudio({}); setPart(1); setS({ ...EMPTY, phase: "intro", testId: id, order: secList }); };
  const begin = () => patch({ phase: "run", endsAt: Date.now() + MINUTES[sec] * 60000 });
  const next = () => { if (idx + 1 < order.length) patch({ idx: idx + 1, phase: "intro" }); else patch({ phase: "results" }); };

  useEffect(() => {
    if (phase !== "run") return;
    const i = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(i);
  }, [phase, idx]);
  // When the time reaches zero the section ends by itself, like the real test.
  useEffect(() => {
    if (phase === "run" && secs <= 0) next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secs, phase]);
  // Warn before the tab is closed in the middle of a test.
  useEffect(() => {
    if (phase !== "run") return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [phase]);
  // Tell the page to hide the menu while a test is on (focus mode).
  useEffect(() => {
    onFocus?.(phase === "intro" || phase === "run");
    return () => onFocus?.(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const recommended = RANK.find((id) => !done.some((d) => d.id === id) && ALL.some((x) => x.id === id));

  if (phase === "pick") {
    return (
      <div className="space-y-4">
        <div className={card}>
          <b>Take a full timed test</b>
          <p className="mt-2 text-sm text-ink/70">This uses the real Cambridge test pages from your books. Do it like the real exam: no pausing, no dictionary, no phone. The time ends by itself. Your first test shows where you are now. Take another one every week or so to see your progress.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/70">
            <li>Listening 30 min · Reading 60 min · Writing 60 min · Speaking about 14 min (about 2 hours 45 minutes in total).</li>
            <li>For Listening, each part (1 to 4) has its own audio file. Add them from your computer. You can add them at the start, or later when you reach each part. Without audio, play it on another device and type your answers here.</li>
            <li>Use a keyboard. The real test is on the computer.</li>
          </ul>
        </div>
        {ALL.map((x) => {
          const d = done.filter((y) => y.id === x.id);
          const hasKey = !!keys[`${x.id}-listening`] && !!keys[`${x.id}-reading`];
          return (
            <div key={x.id} className={`${card} ${recommended === x.id ? "ring-2 ring-4 ring-mustard" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-medium">Cambridge {x.book} · Test {x.test}</div>
                  <div className="mt-1 text-xs text-ink/60">{recommended === x.id ? "Recommended next · " : ""}{d.length ? `Done ${d.length}× (last: ${d[d.length - 1].date})` : "Not done yet"}{hasKey ? "" : " · missing answer key: Reading/Listening can't be fully marked"}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className={btn} onClick={() => start(x.id, ORDER)}>Full test</button>
                  {ORDER.map((s) => <button key={s} className="rounded-full bg-ink/8 px-3 py-1.5 text-xs hover:bg-ink/15" onClick={() => start(x.id, [s])}>{NAME[s]}</button>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (!t) return null;

  if (phase === "intro") {
    return (
      <div className={card}>
        <div className="text-xs uppercase tracking-wide text-ink/60">Cambridge {t.book} · Test {t.test} · section {idx + 1} of {order.length}</div>
        <h2 className="mt-1 text-2xl font-semibold">{NAME[sec]}: {MINUTES[sec]} minutes</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/70">
          {sec === "listening" && <><li>Add the audio for each part (you can also add them later, when you reach that part). Press Begin, then press play. In the real test you hear each part once.</li><li>Type your answers as you listen. Mind the word limits and spelling.</li></>}
          {sec === "reading" && <><li>3 passages, 40 questions, 60 minutes. About 20 minutes each.</li><li>Type your answer next to each number. Never leave a blank.</li></>}
          {sec === "writing" && <><li>Task 1: at least 150 words (about 20 min). Task 2: at least 250 words (about 40 min). One 60-minute clock for both.</li><li>No spellcheck, like the real test.</li></>}
          {sec === "speaking" && <><li>Record yourself on this page. Part 1 (4–5 min): answer the questions. Part 2: 1 minute notes, then talk 2 minutes. Part 3 (4–5 min): the discussion questions.</li><li>Listen back after, and rate yourself.</li></>}
        </ul>
        {sec === "listening" && (
          <div className="mt-4 rounded-lg border-2 border-ink bg-white p-4">
            <div className="text-sm font-semibold">Audio files (mp3 or similar)</div>
            <label className="mt-2 block text-sm">Add all four at once (select the 4 files together)
              <input type="file" accept="audio/*" multiple className="mt-1 block text-sm" onChange={(e) => loadMany(Array.from(e.target.files ?? []))} />
            </label>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <label key={n} className="block text-sm">Part {n} {audio[n] ? <span className="font-semibold text-stamp-green">✓ loaded</span> : <span className="text-ink/50">(not added)</span>}
                  <input type="file" accept="audio/*" className="mt-1 block text-xs" onChange={(e) => { const f = e.target.files?.[0]; if (f) loadOne(n, f); }} />
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink/55">If the file names contain "Part 1", "Section 2" and so on, the app puts each file in the right slot. If not, check each slot.</p>
          </div>
        )}
        <div className="mt-5 flex gap-3"><button className={btn} onClick={begin}>Begin ({MINUTES[sec]} min)</button><button className="text-sm underline" onClick={() => setPhase("pick")}>Cancel</button></div>
      </div>
    );
  }

  if (phase === "run") {
    return (
      <div className="space-y-3">
        <div className="x-card sticky top-2 z-10 flex items-center justify-between gap-3 px-4 py-3">
          <div className="text-sm font-medium">Cambridge {t.book} · Test {t.test} · {NAME[sec]}</div>
          <div className={`rounded-md bg-[#0a1226] px-4 py-1 font-mono text-3xl font-semibold tracking-widest ${secs < 300 ? "text-airmail-red" : "text-mustard"}`}>{fmt(secs)}</div>
          <button className="x-press rounded-lg border-2 border-ink bg-airmail-red px-4 py-1.5 text-sm font-bold uppercase text-cream shadow-[2px_2px_0_var(--ink)]" onClick={() => confirm(`Finish ${NAME[sec]} now?`) && next()}>Finish</button>
        </div>
        <div className="text-center font-mono text-xs font-semibold uppercase tracking-widest text-ink/60">{pace(sec, secs)}</div>
        {sec === "listening" && <AudioParts audio={audio} part={part} setPart={setPart} load={loadOne} />}
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Pages files={t.sections[sec]} onPage={sec === "listening" ? (k) => { const pn = t.listeningParts?.[k]; if (pn) setPart(pn); } : undefined} />
          <div className="lg:sticky lg:top-20 lg:self-start">
            {(sec === "listening" || sec === "reading") && <AnswerGrid value={ans[sec]} set={(v) => setAns({ ...ans, [sec]: v })} />}
            {sec === "writing" && <WritingBox w={w} setW={setW} />}
            {sec === "speaking" && <SpeakingBox />}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Results ---------- */
  const result = (s: "listening" | "reading") => {
    if (!order.includes(s)) return null;
    const key = keys[`${t.id}-${s}`] ?? {};
    let raw = 0, skipped = 0;
    const wrong: [number, string, string][] = [];
    for (let n = 1; n <= 40; n++) {
      const k = key[String(n)];
      if (k === undefined) { skipped++; continue; }
      if (isRight(ans[s][n] ?? "", k)) raw++; else wrong.push([n, ans[s][n] ?? "", k]);
    }
    const of = 40 - skipped;
    return { raw, of, skipped, wrong, band: of ? toBand(s, Math.round((raw / of) * 40)) : 0 };
  };
  const L = result("listening");
  const R = result("reading");
  const c1 = w.t1.trim() ? checkWriting(w.t1, 1) : null;
  const c2 = w.t2.trim() ? checkWriting(w.t2, 2) : null;
  const wBand = round5((round5(rate.w1.reduce((a, b) => a + b) / 4) + 2 * round5(rate.w2.reduce((a, b) => a + b) / 4)) / 3);
  const sBand = round5(rate.sp.reduce((a, b) => a + b) / 4);

  const save = () => {
    const scores: Done["scores"] = {};
    const label = `Cambridge ${t.book} Test ${t.test}`;
    if (L) { add({ skill: "listening", band: L.band, note: `${label} (${L.raw}/${L.of})` }); scores.listening = L.band; log(L.wrong.map(([n, g, k]) => ({ src: `${label} Listening`, prompt: `Question ${n}`, given: g || "(blank)", key: k }))); }
    if (R) { add({ skill: "reading", band: R.band, note: `${label} (${R.raw}/${R.of})` }); scores.reading = R.band; log(R.wrong.map(([n, g, k]) => ({ src: `${label} Reading`, prompt: `Question ${n}`, given: g || "(blank)", key: k }))); }
    if (order.includes("writing")) {
      add({ skill: "writing", band: wBand, note: `${label} (self-rated)` }); scores.writing = wBand;
      const items = [c1 && { n: 1, c: c1 }, c2 && { n: 2, c: c2 }].filter(Boolean) as { n: number; c: NonNullable<typeof c1> }[];
      log(items.flatMap(({ n, c }) => c.checks.filter((x) => !x.ok).map((x) => ({ src: `${label} Writing Task ${n}`, prompt: x.label, given: "", key: x.note }))));
      setEssays((p) => [...p, ...(w.t1.trim() ? [{ id: Date.now(), date: today(), label: `${label} Task 1`, text: w.t1 }] : []), ...(w.t2.trim() ? [{ id: Date.now() + 1, date: today(), label: `${label} Task 2`, text: w.t2 }] : [])]);
    }
    if (order.includes("speaking")) { add({ skill: "speaking", band: sBand, note: `${label} (self-rated)` }); scores.speaking = sBand; }
    setDone((p) => [...p, { id: t.id, date: today(), scores }]);
    patch({ saved: true });
  };

  const copy = async (label: string, text: string) => { try { await navigator.clipboard.writeText(`${label}\n\n${text}`); } catch {} };

  return (
    <div className="space-y-4">
      <div className={card}>
        <h2 className="text-xl font-semibold">Results · Cambridge {t.book} Test {t.test}</h2>
        <p className="mt-1 text-sm text-ink/70">Listening and Reading are marked by the answer key. Writing and Speaking need an examiner, so rate yourself below, and paste your essays to Claude in chat for a proper estimate.</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {L && <Tile name="Listening" big={`${L.band}`} small={`${L.raw}/${L.of}${L.skipped ? ` (${L.skipped} not keyed)` : ""}`} />}
          {R && <Tile name="Reading" big={`${R.band}`} small={`${R.raw}/${R.of}${R.skipped ? ` (${R.skipped} not keyed)` : ""}`} />}
          {order.includes("writing") && <Tile name="Writing (self)" big={`${wBand}`} small={`${words(w.t1)} + ${words(w.t2)} words`} />}
          {order.includes("speaking") && <Tile name="Speaking (self)" big={`${sBand}`} small="your rating" />}
        </div>
      </div>
      {[["Listening", L], ["Reading", R]].map(([name, r]) => r && typeof r !== "string" && (r as NonNullable<typeof L>).wrong.length > 0 && (
        <div key={name as string} className={card}>
          <div className="mb-2 text-sm font-medium">{name as string}: your mistakes</div>
          <ul className="space-y-2 text-sm">{(r as NonNullable<typeof L>).wrong.map(([n, g, k]) => { const hint = whyWrong(g, k); return <li key={n}>Q{n}: you wrote “{g || "blank"}” · answer: <b>{k}</b>{hint && <span className="block text-xs text-ink/65">{hint}</span>}</li>; })}</ul>
          <p className="mt-3 rounded-lg bg-mustard/25 p-2 text-xs">How marking works: capital letters, spaces and hyphens do not matter. Spelling does. Brackets in an answer, like wire(s), mean that part is optional. A slash means either answer is accepted. For True / False / Not Given, write just that one answer.</p>
        </div>
      ))}
      {order.includes("writing") && (
        <>
          {[[1, c1, w.t1], [2, c2, w.t2]].map(([n, c, text]) => (
            <div key={n as number} className={card}>
              <div className="flex items-center justify-between"><div className="text-sm font-medium">Writing Task {n as number}: automatic checks</div>{(text as string).trim() && <button className="text-xs underline" onClick={() => copy(`Cambridge ${t.book} Test ${t.test} Task ${n}`, text as string)}>Copy essay for Claude</button>}</div>
              {c ? <ul className="mt-2 space-y-1 text-sm">{(c as NonNullable<typeof c1>).checks.map((x) => <li key={x.label}>{x.ok ? "✅" : "⚠️"} <b>{x.label}.</b> {x.note}</li>)}</ul> : <p className="mt-2 text-sm text-ink/60">No text written.</p>}
            </div>
          ))}
          <div className={card}><div className="mb-2 text-sm font-medium">Rate Task 1</div><RubricRater kind="writing1" rate={rate.w1} setRate={(r) => setRate({ ...rate, w1: r })} /></div>
          <div className={card}><div className="mb-2 text-sm font-medium">Rate Task 2</div><RubricRater kind="writing2" rate={rate.w2} setRate={(r) => setRate({ ...rate, w2: r })} /></div>
        </>
      )}
      {order.includes("speaking") && <div className={card}><div className="mb-2 text-sm font-medium">Rate your Speaking</div><RubricRater kind="speaking" rate={rate.sp} setRate={(r) => setRate({ ...rate, sp: r })} /></div>}
      <div className={`${card} flex flex-wrap items-center gap-3`}>
        {!saved ? <button className={btn} onClick={save}>Save my scores and mistakes</button> : <span className="text-sm text-stamp-green">Saved. See the Progress tab.</span>}
        <button className="text-sm underline" onClick={() => setPhase("pick")}>Back to tests</button>
        {essays.length > 0 && <span className="text-xs text-ink/60">{essays.length} essays are saved in this browser.</span>}
      </div>
    </div>
  );
}

const Tile = ({ name, big, small }: { name: string; big: string; small: string }) => (
  <div className="rounded-xl border p-3"><div className="text-xs uppercase text-ink/60">{name}</div><div className="text-3xl font-semibold">{big}</div><div className="text-xs text-ink/60">{small}</div></div>
);

function AudioParts({ audio, part, setPart, load }: { audio: Record<number, string>; part: number; setPart: (n: number) => void; load: (n: number, f: File) => void }) {
  return (
    <div className="x-card p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/60">Audio</span>
        {[1, 2, 3, 4].map((n) => <button key={n} onClick={() => setPart(n)} className={chip(part === n)}>Part {n}{audio[n] ? " ✓" : ""}</button>)}
        <span className="text-xs text-ink/55">The audio switches to the right part when you change page.</span>
      </div>
      <div className="mt-3">
        {audio[part] ? (
          <>
            <audio key={part} controls src={audio[part]} className="w-full" />
            <label className="mt-1 inline-block cursor-pointer text-xs text-ink/60 underline">Replace the audio for Part {part}<input type="file" accept="audio/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) load(part, f); }} /></label>
          </>
        ) : (
          <label className="block text-sm"><b>Add the audio for Part {part}</b> (or play it on another device and just type your answers)
            <input type="file" accept="audio/*" className="mt-1 block text-sm" onChange={(e) => { const f = e.target.files?.[0]; if (f) load(part, f); }} />
          </label>
        )}
      </div>
    </div>
  );
}

function Pages({ files, onPage }: { files: string[]; onPage?: (i: number) => void }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(100);
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {files.map((_, k) => <button key={k} onClick={() => { setI(k); onPage?.(k); }} className={chip(i === k)}>Page {k + 1}</button>)}
        <span className="ml-auto flex items-center gap-1 text-xs text-ink/60">Zoom
          {[100, 140, 180].map((z) => <button key={z} onClick={() => setZoom(z)} className={`rounded-full px-2.5 py-1 ${zoom === z ? "bg-ink text-white" : "bg-ink/8"}`}>{z}%</button>)}
        </span>
      </div>
      <div className="max-h-[78vh] overflow-auto rounded-xl border bg-white">
        <img src={files[i]} alt={`Test page ${i + 1}`} style={{ width: `${zoom}%`, maxWidth: "none" }} />
      </div>
    </div>
  );
}

function AnswerGrid({ value, set }: { value: Record<number, string>; set: (v: Record<number, string>) => void }) {
  return (
    <div className={card}>
      <div className="mb-1 text-sm font-medium">Your answers</div>
      <div className="mb-2 text-xs text-ink/55">Press Enter to jump to the next box.</div>
      <div className="grid grid-cols-2 gap-2" data-grid>
        {Array.from({ length: 40 }, (_, i) => i + 1).map((n) => (
          <label key={n} className="flex items-center gap-2 text-xs"><span className="w-5 text-ink/45">{n}</span>
            <input value={value[n] ?? ""} onChange={(e) => set({ ...value, [n]: e.target.value })} autoComplete="off" spellCheck={false} className="w-full rounded border px-2 py-1 text-sm"
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const all = [...(e.currentTarget.closest("[data-grid]")?.querySelectorAll("input") ?? [])] as HTMLInputElement[]; all[all.indexOf(e.currentTarget) + 1]?.focus(); } }} />
          </label>
        ))}
      </div>
    </div>
  );
}

function WritingBox({ w, setW }: { w: { t1: string; t2: string }; setW: (v: { t1: string; t2: string }) => void }) {
  const [task, setTask] = useState<1 | 2>(1);
  const key = task === 1 ? "t1" : "t2";
  const min = task === 1 ? 150 : 250;
  const n = words(w[key]);
  return (
    <div className={card}>
      <div className="mb-2 flex gap-2">{([1, 2] as const).map((x) => <button key={x} className={chip(task === x)} onClick={() => setTask(x)}>Task {x}</button>)}</div>
      <p className="text-xs text-ink/60">The task is on the page on the left (Page {task}). Task 1 about 20 min, Task 2 about 40 min.</p>
      <textarea value={w[key]} onChange={(e) => setW({ ...w, [key]: e.target.value })} spellCheck={false} rows={16} className="mt-2 w-full rounded-lg border p-3 text-sm" />
      <div className={`mt-1 text-xs ${n < min ? "text-airmail-red" : "text-stamp-green"}`}>{n} words (minimum {min})</div>
    </div>
  );
}

function SpeakingBox() {
  const [rec, setRec] = useState(false);
  const [url, setUrl] = useState("");
  const [err, setErr] = useState("");
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const [prep, setPrep] = useState(0);
  useEffect(() => { if (prep <= 0) return; const i = setInterval(() => setPrep((p) => p - 1), 1000); return () => clearInterval(i); }, [prep]);

  const toggle = async () => {
    if (rec) { mr.current?.stop(); setRec(false); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => { setUrl(URL.createObjectURL(new Blob(chunks.current, { type: "audio/webm" }))); stream.getTracks().forEach((x) => x.stop()); };
      r.start(); mr.current = r; setRec(true); setErr("");
    } catch { setErr("The microphone is blocked. Allow it in the browser, or record on your phone."); }
  };
  return (
    <div className={card}>
      <p className="text-sm text-ink/70">The questions are on the page on the left. Answer Part 1, then Part 2, then Part 3. Speak out loud.</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button className={btn} onClick={toggle}>{rec ? "Stop recording" : "Start recording"}</button>
        <button className="rounded-full bg-ink/8 px-4 py-2 text-sm" onClick={() => setPrep(60)}>1-minute Part 2 notes timer</button>
        {prep > 0 && <span className="font-mono text-lg">{fmt(prep)}</span>}
      </div>
      {rec && <p className="mt-2 text-sm text-airmail-red">● Recording…</p>}
      {err && <p className="mt-2 text-sm text-airmail-red">{err}</p>}
      {url && <audio controls src={url} className="mt-3 w-full" />}
      <p className="mt-3 text-xs text-ink/60">After the test, listen back and mark yourself with the descriptors. The recording is not saved or uploaded.</p>
    </div>
  );
}
