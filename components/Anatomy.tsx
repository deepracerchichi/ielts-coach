"use client";
import { useState } from "react";
import { TASK1, TASK2, ESSAY_TYPES, GLUE, CHECK_BEFORE_WRITING } from "@/data/anatomy";
import { SPEAKING, READING, SPEAKING_GLUE } from "@/data/anatomy2";
import type { Anatomy as A } from "@/data/anatomy";
import { card, chip } from "./ui";

export function Anatomy({ task, go }: { task: 1 | 2 | "speaking" | "reading"; go?: (tab: string) => void }) {
  const data: A = task === 1 ? TASK1 : task === 2 ? TASK2 : task === "speaking" ? SPEAKING : READING;
  const [i, setI] = useState(0);
  const p = data.parts[i];

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="font-display text-xl font-bold">{data.title}</div>
        <p className="mt-2 text-sm text-ink/80">{data.intro}</p>
        <div className="mt-3 rounded-lg bg-mustard/25 p-3 text-sm"><b>Order:</b> {data.order}</div>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.parts.map((x, k) => <button key={x.name} onClick={() => setI(k)} className={chip(i === k)}>{x.name}</button>)}
      </div>

      <div className={card}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-display text-2xl font-bold">{p.name}</div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-airmail-red">{p.size}</div>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed"><b>Its job:</b> {p.job}</p>

        <div className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/60">What to do, step by step</div>
        <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-sm">{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>

        {p.formula && (
          <div className="mt-4 rounded-lg border-2 border-ink bg-white p-3 text-sm">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/60">Sentence pattern</span>
            <div className="mt-1 font-semibold">{p.formula}</div>
          </div>
        )}

        {p.example.length > 0 && (
          <div className="mt-4 space-y-2">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/60">Example, with notes</div>
            {p.example.map((e) => (
              <div key={e.text} className="rounded-lg border-l-4 border-mustard bg-cream p-3 text-sm">
                <p className="italic">“{e.text}”</p>
                <p className="mt-1 text-xs text-ink/70"><b>Why it works:</b> {e.why}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 rounded-lg border-2 border-airmail-red/60 p-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">Common mistakes</div>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{p.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>

        {p.band && <p className="mt-3 text-sm text-ink/75"><b>Marks:</b> {p.band}</p>}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          {i > 0 && <button className="underline" onClick={() => setI(i - 1)}>← Previous part</button>}
          {i < data.parts.length - 1 && <button className="font-semibold underline" onClick={() => setI(i + 1)}>Next part →</button>}
          {p.link && <a href={p.link[1]} target="_blank" rel="noreferrer" className="text-airmail-blue underline">{p.link[0]} ↗</a>}
        </div>
      </div>

      {task === 2 && (
        <>
          <div className={card}>
            <div className="font-display text-xl font-bold">What goes in each part, by question type</div>
            <p className="mt-1 text-sm text-ink/70">First find out which type the question is. Then fill your plan using this table.</p>
            <div className="mt-3 space-y-3">
              {ESSAY_TYPES.map((t) => (
                <div key={t.type} className="rounded-lg border-2 border-ink/20 p-3 text-sm">
                  <div className="font-bold">{t.type} <span className="font-normal text-ink/55">· {t.looks}</span></div>
                  <ul className="mt-2 space-y-1">
                    <li><b>Introduction:</b> {t.thesis}</li>
                    <li><b>Body 1:</b> {t.b1}</li>
                    <li><b>Body 2:</b> {t.b2}</li>
                    <li className="text-airmail-red"><b>Watch out:</b> {t.trap}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {task !== "reading" && <div className={card}>
        <div className="font-display text-xl font-bold">{task === "speaking" ? "Useful phrases while you speak" : "Words that join the parts"}</div>
        <ul className="mt-2 divide-y divide-ink/15 text-sm">{(task === "speaking" ? SPEAKING_GLUE : GLUE).map(([a, b]) => <li key={a} className="py-2"><b>{a}:</b> <span className="text-ink/80">{b}</span></li>)}</ul>
        <p className="mt-2 text-xs text-ink/60">Do not use one at the start of every sentence. Use them where the idea really changes.</p>
        {go && <button className="mt-3 text-sm font-semibold underline" onClick={() => go("Vocabulary")}>See more phrases for every situation in Vocabulary →</button>}
      </div>}

      {task === 2 && (
        <div className={card}>
          <div className="font-display text-xl font-bold">Before you start writing</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{CHECK_BEFORE_WRITING.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}

      {go && (
        <div className={`${card} bg-mustard/25`}>
          <b className="text-sm">{task === 1 || task === 2 ? "See all the parts working together" : "Practise it now"}</b>
          <p className="mt-1 text-sm">{task === "speaking" ? "Do a Speaking mock, or read the annotated Speaking answers." : task === "reading" ? "Do a timed Reading section from a real Cambridge test, or see worked examples." : "Open a full model answer. Tap each coloured part to see why it works."}</p>
          <div className="mt-2 flex flex-wrap gap-4">
            {task === "speaking" && <button className="text-sm font-semibold underline" onClick={() => go("Speaking")}>Speaking mock →</button>}
            {task === "reading" && <button className="text-sm font-semibold underline" onClick={() => go("Take a test")}>Take a Reading test →</button>}
            <button className="text-sm font-semibold underline" onClick={() => { try { localStorage.setItem("ielts-models-tab", JSON.stringify(task === 1 ? "Writing Task 1" : task === 2 ? "Writing Task 2" : task === "speaking" ? "Speaking" : "Reading & Listening")); } catch {} go("Model answers"); }}>Open model answers →</button>
          </div>
        </div>
      )}
    </div>
  );
}
