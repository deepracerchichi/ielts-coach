"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import tests from "@/data/tests.json";
import { PROMPTS } from "@/data/bank";
import { checkWriting, isRight, toBand, whyWrong } from "@/lib/ielts";
import { Calibrate } from "./Calibrate";
import { Drills } from "./Drills";
import { IdeaBank } from "./IdeaBank";
import { SpeakingMock } from "./SpeakingMock";
import { Exam } from "./Exam";
import { Lessons, nextLesson, useLessonProgress } from "./Lessons";
import { ModelAnswers } from "./ModelAnswers";
import { Anatomy } from "./Anatomy";
import { Chunks } from "./Chunks";
import { Build } from "./Build";
import { Errors } from "./Errors";
import { Descriptors, RubricRater } from "./Rubric";
import { Today } from "./Today";
import { Vocab, dueCount, useVocabProgress } from "./Vocab";
import { Shell } from "./Shell";
import { btn, card, chip, daysBetween, ErrorItem, PLAN_INIT, today, useStore } from "./ui";

type Keys = Record<string, Record<string, string>>;
type Skill = "listening" | "reading" | "writing" | "speaking";
type Score = { id: number; date: string; skill: Skill; band: number; note: string };

const SKILLS: Skill[] = ["listening", "reading", "writing", "speaking"];
const COLORS: Record<Skill, string> = { listening: "#2563eb", reading: "#16a34a", writing: "#dc2626", speaking: "#9333ea" };

export default function App({ keys }: { keys: Keys }) {
  const [tab, setTab] = useStore<string>("ielts-tab", "Today");
  // If a test was running when the page was refreshed or closed, go straight back to it (read once, never written here).
  useEffect(() => {
    try {
      const ph = JSON.parse(localStorage.getItem("ielts-exam-session") || "{}").phase;
      if (ph === "intro" || ph === "run") setTab("Take a test");
    } catch {}
  }, [setTab]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [scores, setScores] = useStore<Score[]>("ielts-scores", []);
  const [errors, setErrors] = useStore<ErrorItem[]>("ielts-errors", []);
  const [vp, setVp] = useVocabProgress();
  const [lp] = useLessonProgress();
  const [plan] = useStore("ielts-plan", PLAN_INIT);
  const [focus, setFocus] = useState(false);
  const [toast, setToast] = useState("");
  const say = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2800); };
  const add = (s: Omit<Score, "id" | "date">) => { setScores((p) => [...p, { ...s, id: Date.now(), date: today() }]); say(`Saved: ${s.skill} band ${s.band}. See Progress.`); };
  const log = (items: Omit<ErrorItem, "id" | "date">[]) => { if (!items.length) return; setErrors((p) => [...p, ...items.map((e, k) => ({ ...e, id: Date.now() + k, date: today() }))]); say(`${items.length} item${items.length > 1 ? "s" : ""} added to Errors.`); };

  // Weakest skills first. Skills without a score yet use a neutral 6.5 so the plan still works from day 1.
  const last = latest(scores);
  const order: Skill[] = ["writing", "speaking", "reading", "listening"];
  const ranked = order.slice().sort((a, b) => (last[a] ?? 6.5) - (last[b] ?? 6.5));

  // Dates are read in the browser only, so wait until the page has loaded.
  if (!mounted) return <div className="min-h-screen"><div className="airmail" /><p className="p-8 font-display text-2xl">IELTS Coach…</p></div>;

  return (
    <Shell tab={tab} setTab={setTab} focus={focus && tab === "Take a test"} badge={{ Errors: errors.length }} daysLeft={plan.exam ? daysBetween(today(), plan.exam) : null}>
      {tab === "Today" && <Today ranked={ranked} vocabDue={dueCount(vp)} errorCount={errors.length} lesson={nextLesson(lp)?.title ?? ""} go={setTab} />}
      {tab === "Progress" && <Dashboard scores={scores} target={plan.target} clear={() => setScores([])} />}
      {tab === "Take a test" && <Exam keys={keys} add={add} log={log} onFocus={setFocus} />}
      {tab === "Lessons" && <Lessons go={setTab} />}
      {tab === "Model answers" && <ModelAnswers />}
      {tab === "Quick mark" && <Mark keys={keys} add={add} log={log} />}
      {tab === "Writing" && <Writing add={add} log={log} say={say} />}
      {tab === "Speaking" && <SpeakingMock add={add} say={say} />}
      {tab === "Drills" && <Drills log={log} />}
      {tab === "Idea bank" && <IdeaBank />}
      {tab === "Build" && <Build say={say} />}
      {tab === "Chunks" && <Chunks go={setTab} />}
      {tab === "Vocabulary" && <Vocab prog={vp} setProg={setVp} />}
      {tab === "Calibrate" && <Calibrate />}
      {tab === "Descriptors" && <Descriptors />}
      {tab === "Errors" && <Errors items={errors} remove={(id) => setErrors((p) => p.filter((e) => e.id !== id))} clear={() => setErrors([])} />}
      {tab === "Strategy" && <Strategy go={setTab} />}
      {tab === "Plan" && <Plan scores={scores} />}
      {toast && <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border-2 border-ink bg-ink px-5 py-3 text-sm font-semibold text-cream shadow-[4px_4px_0_var(--mustard)]">✓ {toast}</div>}
    </Shell>
  );
}

const latest = (scores: Score[]) => {
  const out: Partial<Record<Skill, number>> = {};
  for (const s of scores) out[s.skill] = s.band;
  return out;
};

function Dashboard({ scores, target, clear }: { scores: Score[]; target: number; clear: () => void }) {
  const last = latest(scores);
  const have = SKILLS.filter((s) => last[s] !== undefined);
  const weakest = have.length ? have.reduce((a, b) => (last[a]! <= last[b]! ? a : b)) : null;
  const data = useMemo(() => scores.map((s, i) => ({ n: i + 1, [s.skill]: s.band })), [scores]);
  const avg = have.length === 4 ? Math.round((have.reduce((t, s) => t + last[s]!, 0) / 4) * 2) / 2 : null;
  const pct = avg === null ? 0 : Math.max(0, Math.min(100, Math.round(((avg - 4) / (target - 4)) * 100)));
  return (
    <div className="space-y-5">
      <div className={`${card} grid gap-6 !p-6 sm:grid-cols-[auto_1fr]`}>
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/60">Estimated overall</div>
          <div className="font-display text-7xl font-bold leading-none">{avg ?? "–"}</div>
          <div className="mt-2 font-mono text-xs text-ink/60">Target: band {target}</div>
        </div>
        <div className="self-center">
          {avg === null ? <p className="text-sm text-ink/70">Take a full test, or save a score for all four skills, to see your overall band.</p> : (
            <>
              <div className="flex justify-between font-mono text-xs uppercase text-ink/60"><span>Now {avg}</span><span>Goal {target}</span></div>
              <div className="mt-1 h-4 overflow-hidden rounded border-2 border-ink bg-cream"><div className="h-full bg-airmail-red transition-all" style={{ width: `${pct}%` }} /></div>
              <p className="mt-3 text-sm text-ink/80">{avg >= target ? "You have reached your goal. Keep practising to stay there." : `You need +${(target - avg).toFixed(1)} overall.`}</p>
            </>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {SKILLS.map((s) => {
          const gap = last[s] !== undefined ? target - last[s]! : null;
          return (
            <div key={s} className={`${card} relative overflow-hidden`}>
              <div className="absolute inset-x-0 top-0 h-2" style={{ background: COLORS[s] }} />
              <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-ink/60">{s}</div>
              <div className="font-display text-5xl font-bold" style={{ color: COLORS[s] }}>{last[s] ?? "–"}</div>
              <div className="mt-1 text-xs text-ink/70">{gap === null ? "No score yet" : gap <= 0 ? "At or above target" : `+${gap.toFixed(1)} to target`}</div>
              {weakest === s && have.length > 1 && <div className="mt-2 inline-block rounded bg-mustard px-1.5 font-mono text-[10px] font-bold uppercase">Focus here</div>}
            </div>
          );
        })}
      </div>
      <p className="text-xs text-ink/60">Writing and Speaking bands are your own ratings or an examiner's, so treat them as estimates.</p>
      {scores.length > 0 && (
        <div className={card}>
          <div className="mb-3 font-display text-xl font-bold">Your bands over time</div>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={data} margin={{ left: -10, right: 10, top: 8 }}>
                <CartesianGrid stroke="#14213d22" strokeDasharray="3 4" />
                <XAxis dataKey="n" tick={{ fontSize: 11, fontFamily: "var(--font-typewriter)" }} />
                <YAxis domain={[3, 9]} tick={{ fontSize: 11, fontFamily: "var(--font-typewriter)" }} />
                <Tooltip contentStyle={{ border: "2px solid #14213d", borderRadius: 8, background: "#fffaf0" }} />
                <Legend />
                <ReferenceLine y={target} stroke="#d7263d" strokeDasharray="6 4" label={{ value: `target ${target}`, fill: "#d7263d", fontSize: 11, position: "insideTopRight" }} />
                {SKILLS.map((s) => <Line key={s} dataKey={s} stroke={COLORS[s]} strokeWidth={3} connectNulls dot={{ r: 4 }} />)}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      <div className={card}>
        <div className="mb-2 flex items-center justify-between"><div className="font-display text-xl font-bold">History</div>{scores.length > 0 && <button className="text-xs text-airmail-red underline" onClick={() => confirm("Delete all saved scores?") && clear()}>Clear all</button>}</div>
        {scores.length === 0 ? <p className="text-sm text-ink/60">Nothing yet. Start with a full timed test in “Take a test”.</p> : (
          <ul className="divide-y divide-ink/15 text-sm">{[...scores].reverse().map((s) => <li key={s.id} className="flex items-center justify-between gap-3 py-2"><span><span className="font-mono text-xs text-ink/55">{s.date}</span> · <b className="capitalize">{s.skill}</b> · {s.note}</span><b className="font-display text-xl">{s.band}</b></li>)}</ul>
        )}
      </div>
    </div>
  );
}

function Mark({ keys, add, log }: { keys: Keys; add: (s: Omit<Score, "id" | "date">) => void; log: (e: Omit<ErrorItem, "id" | "date">[]) => void }) {
  const ids = Object.keys(keys).sort();
  const [id, setId] = useState(ids[0] ?? "");
  const [ans, setAns] = useState<Record<number, string>>({});
  const [res, setRes] = useState<null | { raw: number; of: number; band: number; wrong: [number, string, string][]; skipped: number }>(null);
  const key = keys[id] ?? {};
  const section = id.endsWith("listening") ? "listening" : "reading";
  const label = (k: string) => { const [b, t, s] = k.split("-"); return `Cambridge ${b} · Test ${t} · ${s}`; };

  const mark = () => {
    let raw = 0, skipped = 0; const wrong: [number, string, string][] = [];
    for (let n = 1; n <= 40; n++) {
      const k = key[String(n)];
      if (k === undefined) { skipped++; continue; }
      if (isRight(ans[n] ?? "", k)) raw++; else wrong.push([n, ans[n] ?? "", k]);
    }
    const of = 40 - skipped;
    setRes({ raw, of, skipped, wrong, band: toBand(section, Math.round((raw / of) * 40)) });
  };

  return (
    <div className={card}>
      <p className="mb-3 text-sm text-ink/70">Do the test on paper or screen under timed conditions, then type your answers here. Spelling must be exact, as in the real test.</p>
      <select value={id} onChange={(e) => { setId(e.target.value); setAns({}); setRes(null); }} className="rounded-lg border px-3 py-2 text-sm">
        {ids.map((k) => <option key={k} value={k}>{label(k)}</option>)}
      </select>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Array.from({ length: 40 }, (_, i) => i + 1).map((n) => (
          <label key={n} className="flex items-center gap-2 text-xs"><span className="w-5 text-ink/45">{n}</span>
            <input value={ans[n] ?? ""} onChange={(e) => setAns({ ...ans, [n]: e.target.value })} className={`w-full rounded border px-2 py-1 text-sm ${key[String(n)] === undefined ? "bg-ink/6" : ""}`} />
          </label>
        ))}
      </div>
      <div className="mt-4 flex gap-3"><button className={btn} onClick={mark}>Mark</button></div>
      {res && (
        <div className="mt-5 space-y-3 text-sm">
          <div className="text-lg font-semibold">{res.raw}/{res.of} · about Band {res.band}</div>
          {res.skipped > 0 && <p className="text-airmail-red">{res.skipped} question(s) have no key here (usually "either order" pairs). Check them in the book; the score is scaled to {res.of}.</p>}
          <ul className="space-y-1.5">{res.wrong.map(([n, g, k]) => { const hint = whyWrong(g, k); return <li key={n}>Q{n}: you wrote “{g || "blank"}” · key: <b>{k}</b>{hint && <span className="block text-xs text-ink/65">{hint}</span>}</li>; })}</ul>
          <button className={btn} onClick={() => { add({ skill: section, band: res.band, note: label(id) + ` (${res.raw}/${res.of})` }); log(res.wrong.map(([n, g, k]) => ({ src: label(id), prompt: `Question ${n}`, given: g || "(blank)", key: k }))); }}>Save score and log mistakes</button>
        </div>
      )}
    </div>
  );
}

function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  const [on, setOn] = useState(false);
  useEffect(() => { setLeft(minutes * 60); setOn(false); }, [minutes]);
  useEffect(() => { if (!on) return; const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000); return () => clearInterval(t); }, [on]);
  return (
    <div className="flex items-center gap-3">
      <span className={`font-mono text-2xl ${left === 0 ? "text-airmail-red" : ""}`}>{String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}</span>
      <button className="rounded-full bg-ink/8 px-3 py-1 text-xs" onClick={() => setOn(!on)}>{on ? "Pause" : "Start"}</button>
      <button className="rounded-full bg-ink/8 px-3 py-1 text-xs" onClick={() => { setOn(false); setLeft(minutes * 60); }}>Reset</button>
    </div>
  );
}


function Writing({ add, log, say }: { add: (s: Omit<Score, "id" | "date">) => void; log: (e: Omit<ErrorItem, "id" | "date">[]) => void; say: (m: string) => void }) {
  const [task, setTask] = useState<1 | 2>(2);
  const [text, setText] = useStore("ielts-draft", "");
  const [promptId, setPromptId] = useStore("ielts-writing-prompt", "17-1");
  const [src, setSrc] = useStore<"cambridge" | "bank">("ielts-writing-src", "cambridge");
  const [bi, setBi] = useStore<number>("ielts-writing-bank", 0);
  const [rate, setRate] = useState<number[]>([6, 6, 6, 6]);
  const out = useMemo(() => (text.trim() ? checkWriting(text, task) : null), [text, task]);
  const band = Math.round((rate.reduce((a, b) => a + b, 0) / 4) * 2) / 2;
  const list = tests as { id: string; book: number; test: number; sections: { writing: string[] } }[];
  const cur = list.find((x) => x.id === promptId);
  const img = cur?.sections.writing[task - 1];
  const useBank = task === 2 && src === "bank";
  const bank = PROMPTS[((bi % PROMPTS.length) + PROMPTS.length) % PROMPTS.length];

  // One click copies a ready-made request. Paste it into the chat with Claude to get a real examiner-style mark.
  const copyRequest = async () => {
    const q = useBank ? bank.q : `Cambridge ${cur?.book} Test ${cur?.test}, Writing Task ${task} (I will paste the question below if you need it)`;
    const lines = [
      `Please mark my IELTS Academic Writing Task ${task} the way a strict examiner would.`,
      `1) Give a band score (0.5 steps) for each criterion: ${task === 1 ? "Task Achievement" : "Task Response"}, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy. Then give an overall band for this task. Use the official band descriptors.`,
      "2) Explain each score in simple English, with examples from my text.",
      "3) List my 5 most costly mistakes, with corrections.",
      "4) Rewrite my weakest paragraph at band 7+ and explain what you changed.",
      "5) Tell me the one thing to practise next.",
      "",
      `Question: ${q}`,
      "",
      `My answer (${out?.wc ?? 0} words):`,
      text,
    ];
    try { await navigator.clipboard.writeText(lines.join("\n")); say("Copied. Paste it into the chat with Claude to get it marked."); } catch { say("Could not copy. Select your essay and copy it yourself."); }
  };

  return (
    <div className="space-y-5">
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {([1, 2] as const).map((t) => <button key={t} onClick={() => setTask(t)} className={chip(task === t)}>Task {t}</button>)}
            {task === 2 && <>
              <button onClick={() => setSrc("cambridge")} className={chip(src === "cambridge")}>Cambridge page</button>
              <button onClick={() => setSrc("bank")} className={chip(src === "bank")}>Practice question</button>
            </>}
            {!useBank && (
              <select value={promptId} onChange={(e) => setPromptId(e.target.value)} className="px-3 py-2 text-sm font-semibold">
                {list.map((x) => <option key={x.id} value={x.id}>Cambridge {x.book} · Test {x.test}</option>)}
              </select>
            )}
          </div>
          <Timer minutes={task === 1 ? 20 : 40} />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {useBank ? (
            <div className="rounded-lg border-2 border-ink bg-white p-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">{bank.type} essay</div>
              <p className="mt-2 text-[15px] font-medium leading-relaxed">{bank.q}</p>
              <p className="mt-3 text-sm text-ink/70">Write at least 250 words. Plan for 5 minutes first: your position, two main ideas, and an example for each. Need ideas? Open the <b>Idea bank</b>.</p>
              <button className={`${chip(false)} mt-4`} onClick={() => setBi(Math.floor(Math.random() * PROMPTS.length))}>New random question</button>
            </div>
          ) : (
            <div className="max-h-[70vh] overflow-auto rounded-lg border-2 border-ink bg-white">{img ? <img src={img} alt={`Writing Task ${task} prompt`} className="w-full" /> : null}</div>
          )}
          <div>
            <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} rows={18} className="w-full p-3 text-sm leading-relaxed" placeholder="Type your answer here. No spellcheck, like the real computer test." />
            <div className={`mt-1 font-mono text-xs ${(out?.wc ?? 0) < (task === 1 ? 150 : 250) ? "text-airmail-red" : "text-stamp-green"}`}>{out?.wc ?? 0} words · minimum {task === 1 ? 150 : 250}</div>
          </div>
        </div>
      </div>

      {out && (
        <div className={card}>
          <div className="mb-2 font-display text-xl font-bold">Automatic checks</div>
          <ul className="space-y-2 text-sm">{out.checks.map((c) => <li key={c.label} className="flex gap-2"><span>{c.ok ? "✅" : "⚠️"}</span><span><b>{c.label}.</b> {c.note}</span></li>)}</ul>
          <p className="mt-3 text-xs text-ink/60">These checks only look at structure and wording patterns. They cannot judge your ideas or your grammar accuracy. For a real examiner-style mark, use the button below.</p>
        </div>
      )}

      <div className={`${card} bg-mustard/25`}>
        <div className="font-display text-xl font-bold">Get a real mark and feedback</div>
        <p className="mt-1 text-sm text-ink/80">The checker above is only a helper. The fastest way to improve is real feedback on every essay. Copy the request, paste it into your chat with Claude, and you get band scores for all four criteria, your biggest mistakes, and a rewritten paragraph.</p>
        <button className={`${btn} mt-3`} disabled={!text.trim()} onClick={copyRequest}>Copy marking request</button>
      </div>

      <div className={card}>
        <div className="mb-3 font-display text-xl font-bold">Rate it with the official descriptors</div>
        <RubricRater kind={task === 1 ? "writing1" : "writing2"} rate={rate} setRate={setRate} />
        <div className="mt-4 flex flex-wrap gap-3">
          <button className={btn} onClick={() => add({ skill: "writing", band, note: `Task ${task}, ${out?.wc ?? 0} words` })}>Save Band {band}</button>
          {out && out.checks.some((c) => !c.ok) && <button className="rounded-lg border-2 border-ink bg-cream px-5 py-2 text-sm font-semibold" onClick={() => log(out.checks.filter((c) => !c.ok).map((c) => ({ src: `Writing Task ${task}`, prompt: c.label, given: "", key: c.note })))}>Add warnings to my Errors</button>}
        </div>
      </div>
    </div>
  );
}

type Tip = { title: string; points: string[]; links: [string, string][] };
// Summaries are paraphrased from IELTS Liz (ieltsliz.com), for personal study. Open her lessons for the full detail and examples.
const STRATEGY: Record<string, Tip[]> = {
  "Writing Task 1": [
    { title: "Structure", points: ["Introduction: one sentence that restates what the visual shows in your own words.", "Overview: a separate, clear paragraph (or clearly distinct part) with 2–4 main features, no detailed figures. It carries a lot of Task Achievement weight.", "Two body paragraphs (sometimes three) that group the details logically.", "No conclusion. Task 1 is a report, not an essay."], links: [["Paragraphs and overview", "https://ieltsliz.com/writing-task-1-paragraphs/"], ["Introductions", "https://ieltsliz.com/ielts-writing-task-1-introduction/"], ["Grouping data", "https://ieltsliz.com/organising-information-in-bar-chart/"]] },
    { title: "Tenses", points: ["Past dates: past tense. Future dates: future forms. A mix of both is fine in one report.", "No date given: present tense (or past, if you stay consistent).", "Don't switch tenses without a reason, and don't force the passive. It fits diagrams, rarely charts."], links: [["Which tense to use", "https://ieltsliz.com/what-tense-to-use-in-ielts-writing-task-1/"], ["Line graph vocabulary", "https://ieltsliz.com/ielts-line-graph-vocabulary/"]] },
    { title: "Chart types", points: ["Practise each type once: line, bar, pie, table, map, process diagram.", "Read a model answer after you write your own, and note how the data is grouped."], links: [["Maps", "https://ieltsliz.com/ielts-map-model-answer/"], ["Diagrams", "https://ieltsliz.com/ielts-diagram/"], ["Pie charts", "https://ieltsliz.com/how-to-ielts-pie-chart-lesson/"]] },
  ],
  "Writing Task 2": [
    { title: "Basics", points: ["Worth about two-thirds of the Writing score. At least 250 words, about 40 minutes.", "Answer every part of the question. Examples should come from general knowledge, not only your own life.", "Decide your opinion early and keep it consistent."], links: [["Band scores 5 to 8", "https://ieltsliz.com/ielts-writing-task-2-band-scores-5-to-8/"], ["Essay types", "https://ieltsliz.com/types-of-ielts-essays/"], ["Planning", "https://ieltsliz.com/ielts-writing-task-2-essay-planning-tips/"]] },
    { title: "Paragraphs", points: ["Introduction with a clear thesis, body paragraphs each with one main idea plus explanation and example, then a short conclusion.", "Use the last 5 minutes to check for errors, not to add new ideas."], links: [["Introductions", "https://ieltsliz.com/ielts-essay-introduction-content-model/"], ["Body paragraphs", "https://ieltsliz.com/ielts-opinion-essay-body-paragraphs/"], ["Last 5 minutes", "https://ieltsliz.com/ielts-writing-task-2-last-5-mins/"]] },
    { title: "Common mistakes", points: ["Informal phrases, weak paraphrasing, unclear sentences, under the word count (penalised), and overusing linking words."], links: [["Sentences to avoid", "https://ieltsliz.com/ielts-writing-tips-sentences-to-avoid/"], ["Paraphrasing", "https://ieltsliz.com/how-to-paraphrase-in-ielts/"], ["Linking words", "https://ieltsliz.com/linking-words-for-writing/"]] },
  ],
  Speaking: [
    { title: "Part 1 (4–5 min)", points: ["Short, natural answers with a reason or a personal example added. Topics are everyday: home, work, hobbies."], links: [["Answer length", "https://ieltsliz.com/ielts-speaking-tips-length-of-answer/"], ["Topics", "https://ieltsliz.com/ielts-speaking-part-1-topics/"]] },
    { title: "Part 2 (cue card)", points: ["1 minute to prepare, then aim to speak for the full 2 minutes. Use the card's bullet points as your outline and stay on topic."], links: [["Going off topic", "https://ieltsliz.com/going-off-topic-in-ielts-speaking-part-2/"], ["Misreading the card", "https://ieltsliz.com/misunderstanding-the-ielts-cue-card/"]] },
    { title: "Part 3 (discussion)", points: ["Longer, developed answers: causes, effects, examples, and a clear opinion. The examiner may challenge you, so be ready to defend an idea."], links: [["Common mistake", "https://ieltsliz.com/common-mistake-in-speaking-part-3/"], ["Why the examiner stops you", "https://ieltsliz.com/why-the-ielts-speaking-examiner-stops-your-answer/"]] },
    { title: "All parts", points: ["Four equal criteria: fluency and coherence, vocabulary, grammar, pronunciation.", "Use linking words, correct yourself calmly, and don't worry about speaking too fast or too slow. Be clear."], links: [["Fillers (umm, ahh)", "https://ieltsliz.com/saying-umm-ahh-in-ielts-speaking/"], ["Self-correction", "https://ieltsliz.com/ielts-speaking-self-correction/"], ["Band 9 tips", "https://ieltsliz.com/andrews-tips-ielts-speaking-band-score-9/"]] },
  ],
  Reading: [
    { title: "Timing and method", points: ["40 questions in 60 minutes, one mark each. You can start with any passage; keep to about 20 minutes each.", "Skim for the main idea, then scan for the words that locate each answer."], links: [["Improve your score", "https://ieltsliz.com/ielts-reading-tips-how-can-i-improve-my-score/"]] },
    { title: "True / False / Not Given", points: ["False means the text contradicts the statement. Not Given means the text doesn't say. Don't use your own knowledge."], links: [["Essential tips", "https://ieltsliz.com/ielts-true-false-not-given-essential-tips/"], ["Practice", "https://ieltsliz.com/true-false-not-given-ielts-reading-practice/"]] },
    { title: "Matching headings", points: ["Match the heading to the meaning of the whole paragraph, not to repeated words."], links: [["Matching headings", "https://ieltsliz.com/ielts-reading-matching-headings/"]] },
  ],
  Listening: [
    { title: "Before and during", points: ["Use the pause to read questions and predict the kind of answer. Answers are often reworded, and distractors are common.", "Follow the word limit exactly and spell correctly. Numbers, names, plurals and times are common traps."], links: [["Predicting answers", "https://ieltsliz.com/ielts-listening-predicting-answers/"], ["Numbers", "https://ieltsliz.com/ielts-listening-problems-with-numbers/"], ["Names", "https://ieltsliz.com/ielts-listening-english-names/"], ["Plurals", "https://ieltsliz.com/ielts-listening-for-plurals-tips-practice/"]] },
    { title: "Computer test", points: ["You type answers as you listen. Per Liz's page you get only about 2 minutes to check at the end (confirm with your test centre), so write answers carefully the first time."], links: [["Listening overview", "https://ieltsliz.com/ielts-listening/"], ["Section 4", "https://ieltsliz.com/ielts-listening-section-4-practice/"]] },
  ],
};

function Strategy({ go }: { go: (t: string) => void }) {
  const [sec, setSec] = useState(Object.keys(STRATEGY)[0]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">{Object.keys(STRATEGY).map((s) => <button key={s} onClick={() => setSec(s)} className={`rounded-full px-4 py-1.5 text-sm ${sec === s ? "bg-ink text-white" : "bg-ink/8"}`}>{s}</button>)}</div>
      {(sec === "Writing Task 1" || sec === "Writing Task 2" || sec === "Speaking" || sec === "Reading") && (
        <>
          <Anatomy key={sec} task={sec === "Writing Task 1" ? 1 : sec === "Writing Task 2" ? 2 : sec === "Speaking" ? "speaking" : "reading"} go={go} />
          <div className="font-display text-xl font-bold">More tips</div>
        </>
      )}
      {STRATEGY[sec].map((t) => (
        <div key={t.title} className={card}>
          <div className="font-medium">{t.title}</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">{t.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noreferrer" className="text-blue-700 underline">{l} ↗</a>)}</div>
        </div>
      ))}
      <p className="text-xs text-ink/60">Summarised from IELTS Liz (ieltsliz.com) for personal study. Her lessons have the full explanations and model answers.</p>
    </div>
  );
}

const WEEK: Record<Skill, string> = {
  listening: "Do Section 3 and 4 of a Cambridge test daily; review every wrong answer by replaying that audio segment. Practise typing answers as you listen.",
  reading: "Time yourself on one passage (20 min) daily. Practise True/False/Not Given and matching headings, since they cost most marks.",
  writing: "Write one Task 2 (40 min) and one Task 1 (20 min) every other day, then compare with the Cambridge sample answers and examiner comments.",
  speaking: "Record Part 2 answers daily (1 min prep, 2 min talk). Listen back for hesitation, repeated words and grammar slips.",
};

function Plan({ scores }: { scores: Score[] }) {
  const last = latest(scores);
  const ranked = SKILLS.slice().sort((a, b) => (last[a] ?? 0) - (last[b] ?? 0));
  const missing = SKILLS.filter((s) => last[s] === undefined);
  return (
    <div className="space-y-4">
      {missing.length > 0 && <div className={card}><b>Week 1: diagnostic.</b> Take one full timed test for each of: {missing.join(", ")}. Mark and save them so the plan can find your weakest skill. Take them on a computer, as in the real exam.</div>}
      {missing.length === 0 && (
        <>
          <div className={card}><b>Focus order:</b> {ranked.join(" → ")}. Spend about 40% of study time on {ranked[0]}, 30% on {ranked[1]}, and 15% each on the others.</div>
          {ranked.map((s) => <div key={s} className={card}><div className="text-xs uppercase text-ink/60">{s} · {last[s]}</div><p className="mt-1 text-sm">{WEEK[s]}</p></div>)}
        </>
      )}
      <Checklist />
      <Backup />
      <div className={card}>
        <b>Every week:</b>
        <ul className="mt-2 list-disc pl-5 text-sm">
          <li>Week 1: diagnostic, then fix the weakest skill.</li>
          <li>Weeks 2–3: daily skill practice, one full mock test per week on a computer.</li>
          <li>Week 4: two full mocks, review errors only, rest the day before the exam.</li>
          <li>Check the Writing and Speaking band descriptors on ielts.org, and IELTS Liz for strategy.</li>
        </ul>
      </div>
    </div>
  );
}

// Your progress lives in this browser. A backup file keeps it safe, and moves it to another computer.
function Backup() {
  const exportAll = () => {
    const o: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i)!; if (k.startsWith("ielts-")) o[k] = localStorage.getItem(k)!; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" }));
    a.download = `ielts-coach-backup-${today()}.json`;
    a.click();
  };
  const importAll = async (f: File) => {
    try {
      const o = JSON.parse(await f.text());
      if (typeof o !== "object" || o === null) throw new Error("bad");
      if (!confirm("Restore this backup? It replaces your current data on this device.")) return;
      for (const [k, v] of Object.entries(o)) if (k.startsWith("ielts-") && typeof v === "string") localStorage.setItem(k, v);
      location.reload();
    } catch { alert("That file is not a valid backup."); }
  };
  return (
    <div className={card}>
      <b className="font-display text-xl">Back up your data</b>
      <p className="mt-1 text-sm text-ink/70">Your scores, mistakes, essays and plan are saved in this browser only. Download a backup now and then. You can restore it on any computer.</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button className={btn} onClick={exportAll}>Download backup</button>
        <label className="x-press cursor-pointer rounded-lg border-2 border-ink bg-cream px-5 py-2.5 text-sm font-bold uppercase tracking-wide shadow-[3px_3px_0_var(--ink)]">Restore from file<input type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) importAll(f); }} /></label>
      </div>
    </div>
  );
}

// A checklist for the last days before the exam. It is saved in this browser.
const CHECKS = [
  "I know my exact test time, test centre address and how to get there.",
  "I have the ID that my test centre asks for (check the booking email).",
  "I have practised at least 3 full tests on a computer, typing my answers.",
  "I can write Task 1 in 20 minutes (150+ words) and Task 2 in 40 minutes (250+ words).",
  "I know how I plan Task 2 in 5 minutes: position, two ideas, examples.",
  "I have practised Speaking out loud, with a timer, at least 5 times.",
  "I know my 5 most common mistakes (see the Errors tab) and I check for them.",
  "I can spell the common words (accommodation, environment, government, necessary...).",
  "I read every word limit carefully. ONE WORD ONLY means one word. A number counts as a word unless the instruction says AND/OR A NUMBER.",
  "I know that in Reading and Listening a wrong answer loses nothing, so I never leave a blank.",
  "I have a plan for the day before: light review only, early sleep.",
  "I know the route, the time to leave, and I will arrive early.",
  "I will not memorise a Speaking answer. I will speak naturally.",
  "I will bring water and wear comfortable clothes (check what the centre allows).",
];

function Checklist() {
  const [done, setDone] = useStore<Record<number, boolean>>("ielts-checklist", {});
  const n = CHECKS.filter((_, i) => done[i]).length;
  return (
    <div className={card}>
      <div className="flex items-center justify-between"><b className="font-display text-xl">Exam readiness checklist</b><span className="font-mono text-sm">{n}/{CHECKS.length}</span></div>
      <div className="mt-2 h-2 overflow-hidden rounded border border-ink bg-cream"><div className="h-full bg-stamp-green transition-all" style={{ width: `${(n / CHECKS.length) * 100}%` }} /></div>
      <ul className="mt-3 space-y-2">
        {CHECKS.map((c, i) => (
          <li key={c}>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input type="checkbox" checked={!!done[i]} onChange={() => setDone({ ...done, [i]: !done[i] })} className="mt-1 h-4 w-4" />
              <span className={done[i] ? "text-ink/50 line-through" : ""}>{c}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
