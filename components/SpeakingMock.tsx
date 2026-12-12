"use client";
import { useEffect, useRef, useState } from "react";
import { SPEAK_P1, SPEAK_P2 } from "@/data/bank";
import type { Part2 } from "@/data/bank";
import { RubricRater } from "./Rubric";
import { btn, card, chip } from "./ui";

type Step = { part: 1 | 2 | 3; text: string; card?: Part2 };
type Mode = "full" | "p1" | "p2" | "p3";
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const fmt = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

function build(mode: Mode): Step[] {
  const t1 = SPEAK_P1.slice().sort(() => Math.random() - 0.5).slice(0, 2);
  const card2 = pick(SPEAK_P2);
  const p1: Step[] = t1.flatMap((t) => t.qs.slice(0, 3).map((q) => ({ part: 1 as const, text: q })));
  const p2: Step[] = [{ part: 2, text: card2.title, card: card2 }];
  const p3: Step[] = card2.follow.map((q) => ({ part: 3 as const, text: q }));
  return mode === "p1" ? p1 : mode === "p2" ? p2 : mode === "p3" ? p3 : [...p1, ...p2, ...p3];
}

function Recorder() {
  const [rec, setRec] = useState(false);
  const [url, setUrl] = useState("");
  const [err, setErr] = useState("");
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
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
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button className={btn} onClick={toggle}>{rec ? "Stop recording" : "● Record my answer"}</button>
      {rec && <span className="text-sm font-semibold text-airmail-red">Recording…</span>}
      {err && <span className="text-sm text-airmail-red">{err}</span>}
      {url && <audio controls src={url} className="h-10" />}
    </div>
  );
}

export function SpeakingMock({ add, say }: { add: (s: { skill: "speaking"; band: number; note: string }) => void; say: (m: string) => void }) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"prep" | "talk">("prep");
  const [secs, setSecs] = useState(60);
  const [said, setSaid] = useState("");
  const [rate, setRate] = useState([6, 6, 6, 6]);
  const band = Math.round((rate.reduce((a, b) => a + b, 0) / 4) * 2) / 2;
  const step = steps[i];
  const running = !!step?.card;

  const start = (m: Mode) => { setSteps(build(m)); setI(0); setPhase("prep"); setSecs(60); setSaid(""); };
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [running, i]);
  useEffect(() => {
    if (running && secs <= 0 && phase === "prep") { setPhase("talk"); setSecs(120); }
  }, [secs, phase, running]);
  const go = () => { setI(i + 1); setPhase("prep"); setSecs(60); };

  const copy = async () => {
    const qs = steps.map((x) => `Part ${x.part}: ${x.text}`).join("\n");
    const txt = [
      "Please mark my IELTS Speaking answers like a strict examiner. This is a typed version of what I said.",
      "1) Give a band (0.5 steps) for Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy. You cannot judge Pronunciation from text, so say what you can.",
      "2) Explain each score in simple English with examples from my words.",
      "3) List my 5 most important mistakes with corrections.",
      "4) Give better versions of my weakest sentences.",
      "5) Tell me how to extend my answers, and what to practise next.",
      "",
      "Questions:",
      qs,
      "",
      "What I said:",
      said,
    ].join("\n");
    try { await navigator.clipboard.writeText(txt); say("Copied. Paste it into the chat with Claude to get it marked."); } catch { say("Could not copy. Select the text and copy it yourself."); }
  };

  if (!steps.length) {
    return (
      <div className="space-y-5">
        <div className={card}>
          <p className="max-w-2xl text-sm text-ink/70">Practise like the real test. You get random questions, a card with a 1-minute preparation timer, and a 2-minute talk timer. Record yourself, listen back, and rate yourself. Speak <b>out loud</b>. Writing your answers does not train your speaking.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className={btn} onClick={() => start("full")}>Full mock (about 14 min)</button>
            <button className={chip(false)} onClick={() => start("p1")}>Part 1 only</button>
            <button className={chip(false)} onClick={() => start("p2")}>Part 2 only</button>
            <button className={chip(false)} onClick={() => start("p3")}>Part 3 (needs Part 2 first)</button>
          </div>
        </div>
        <div className={card}>
          <div className="font-display text-xl font-bold">What the examiner marks</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li><b>Fluency and Coherence:</b> keep going without long pauses. Organise your ideas.</li>
            <li><b>Vocabulary:</b> natural phrases, and paraphrase when you forget a word.</li>
            <li><b>Grammar:</b> a mix of simple and complex sentences, with few mistakes.</li>
            <li><b>Pronunciation:</b> clear sounds, stress and rhythm. Speak clearly, not fast.</li>
          </ul>
          <p className="mt-3 text-sm text-ink/70">See sample answers with notes in <b>Model answers → Speaking</b>.</p>
        </div>
      </div>
    );
  }

  if (i >= steps.length) {
    return (
      <div className="space-y-5">
        <div className={card}>
          <div className="font-display text-2xl font-bold">Finished. Now check yourself.</div>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
            <li>Listen to your recording. Count how many times you said "umm", stopped for a long time, or repeated the same word.</li>
            <li>Type or paste what you said below. It helps you see your own mistakes, and you can get it marked.</li>
            <li>Rate yourself with the official descriptors.</li>
          </ol>
          <Recorder />
          <textarea value={said} onChange={(e) => setSaid(e.target.value)} rows={8} spellCheck={false} className="mt-4 w-full p-3 text-sm leading-relaxed" placeholder="Type what you said (optional)…" />
          <div className="mt-3 flex flex-wrap gap-3">
            <button className={btn} disabled={!said.trim()} onClick={copy}>Copy a marking request for Claude</button>
            <button className={chip(false)} onClick={() => setSteps([])}>New mock</button>
          </div>
        </div>
        <div className={card}>
          <div className="mb-3 font-display text-xl font-bold">Rate yourself</div>
          <RubricRater kind="speaking" rate={rate} setRate={setRate} />
          <button className={`${btn} mt-4`} onClick={() => { add({ skill: "speaking", band, note: "Speaking mock (self-rated)" }); }}>Save Band {band}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-ink/60">
        <span>Part {step.part} · question {i + 1} of {steps.length}</span>
        <button className="underline" onClick={() => setSteps([])}>Stop</button>
      </div>
      <div className={`${card} !p-6`}>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">{step.part === 2 ? "Part 2 · Cue card" : `Part ${step.part}`}</div>
        <p className="mt-2 font-display text-3xl font-bold leading-snug">{step.text}</p>
        {step.card && (
          <div className="mt-4">
            <p className="text-sm font-semibold">You should say:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-[15px]">{step.card.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="rounded-md bg-[#0a1226] px-4 py-1 font-mono text-3xl font-semibold tracking-widest text-mustard">{fmt(secs)}</span>
              <span className="font-semibold">{phase === "prep" ? "Preparation: write 5 or 6 key words" : "Talk now. Keep going until the time ends."}</span>
              {phase === "prep" && <button className={chip(false)} onClick={() => { setPhase("talk"); setSecs(120); }}>Start talking now</button>}
            </div>
          </div>
        )}
        <Recorder />
        <div className="mt-6 flex gap-3"><button className={btn} onClick={go}>{i + 1 === steps.length ? "Finish" : "Next →"}</button></div>
      </div>
      <p className="text-xs text-ink/60">{step.part === 1 ? "Answer in 2–3 sentences: answer + reason + example." : step.part === 2 ? "Use all four points. Try to speak for the full 2 minutes." : "Give a longer answer: reason, example, and your opinion. Compare past and present, or two groups."}</p>
    </div>
  );
}
