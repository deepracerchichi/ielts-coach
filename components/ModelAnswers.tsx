"use client";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SPEAKING, TAGS, TASK1, TASK2, UPGRADES, WORKED } from "@/data/models";
import type { Model, Seg, Tag } from "@/data/models";
import { btn, card, chip, useStore } from "./ui";

const TABS = ["Writing Task 1", "Writing Task 2", "Band 6 → 7", "Speaking", "Reading & Listening"] as const;
export const MODELS_TAB_KEY = "ielts-models-tab";

export function ModelAnswers() {
  const [tab, setTab] = useStore<string>(MODELS_TAB_KEY, "Writing Task 1");
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={chip(tab === t)}>{t}</button>)}</div>
      {tab === "Writing Task 1" && <ModelList models={TASK1} intro="Read the chart first, then the answer. Tap the coloured parts to see why each sentence works." />}
      {tab === "Writing Task 2" && <ModelList models={TASK2} intro="Notice how each paragraph has one main idea, an explanation and an example. Tap the coloured parts for the reason." />}
      {tab === "Band 6 → 7" && <Upgrades />}
      {tab === "Speaking" && <ModelList models={SPEAKING} intro="Say these answers out loud. Notice: answer first, then a reason, then an example. Do not memorise them. Use your own life." />}
      {tab === "Reading & Listening" && <Worked />}
    </div>
  );
}

function ModelList({ models, intro }: { models: Model[]; intro: string }) {
  const [id, setId] = useState(models[0].id);
  const m = models.find((x) => x.id === id) ?? models[0];
  return (
    <div className="space-y-5">
      <p className="max-w-2xl text-sm text-ink/70">{intro}</p>
      <div className="flex flex-wrap gap-2">{models.map((x) => <button key={x.id} onClick={() => setId(x.id)} className={chip(m.id === x.id)}>{x.title}</button>)}</div>
      <Annotated key={m.id} m={m} />
    </div>
  );
}

function ChartView({ m }: { m: Model }) {
  const c = m.chart;
  if (!c) return null;
  const axis = { fontSize: 11, fontFamily: "var(--font-typewriter)" };
  return (
    <div className="mt-4 h-64 rounded-lg border-2 border-ink bg-white p-3">
      <ResponsiveContainer>
        {c.type === "line" ? (
          <LineChart data={c.rows} margin={{ left: -10, right: 10 }}>
            <CartesianGrid stroke="#14213d22" strokeDasharray="3 4" /><XAxis dataKey={c.xKey} tick={axis} /><YAxis tick={axis} unit="%" /><Tooltip /><Legend />
            {c.series.map((x) => <Line key={x.key} dataKey={x.key} name={x.label} stroke={x.color} strokeWidth={3} dot={{ r: 4 }} />)}
          </LineChart>
        ) : (
          <BarChart data={c.rows} margin={{ left: -10, right: 10 }}>
            <CartesianGrid stroke="#14213d22" strokeDasharray="3 4" /><XAxis dataKey={c.xKey} tick={axis} /><YAxis tick={axis} /><Tooltip /><Legend />
            {c.series.map((x) => <Bar key={x.key} dataKey={x.key} name={x.label} fill={x.color} />)}
          </BarChart>
        )}
      </ResponsiveContainer>
      <div className="-mt-1 text-center font-mono text-[10px] uppercase text-ink/50">{c.unit}</div>
    </div>
  );
}

function Annotated({ m }: { m: Model }) {
  const [sel, setSel] = useState<Seg | null>(null);
  const [colours, setColours] = useState(true);
  const [all, setAll] = useState(false);
  const notes = m.paragraphs.flat().filter((x) => x.note);
  const used = Array.from(new Set(notes.map((x) => x.tag).filter(Boolean))) as Tag[];

  return (
    <div className="space-y-5">
      <div className={card}>
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-airmail-red">The question</div>
        <p className="mt-2 text-[15px] font-medium leading-relaxed">{m.question}</p>
        <ChartView m={m} />
        {m.lists && <div className="mt-4 grid gap-4 sm:grid-cols-2">{m.lists.map((l) => <div key={l.title} className="rounded-lg border-2 border-ink bg-white p-3"><div className="font-display text-lg font-bold">{l.title}</div><ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{l.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>}
        {m.chart || m.lists ? <p className="mt-3 text-xs text-ink/55">This data is invented for practice. Real tests use pictures like this one.</p> : null}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className={card}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="font-display text-xl font-bold">Model answer <span className="ml-2 font-mono text-xs font-normal text-ink/55">{m.band}</span></div>
            <div className="flex gap-3 text-xs">
              <button className="underline" onClick={() => setColours(!colours)}>{colours ? "Hide colours" : "Show colours"}</button>
              <button className="underline" onClick={() => setAll(!all)}>{all ? "Hide all notes" : "Show all notes"}</button>
            </div>
          </div>
          <div className="space-y-4 text-[15px] leading-[1.75]">
            {m.paragraphs.map((p, pi) => (
              <p key={pi}>
                {p.map((seg, si) => seg.note ? (
                  <button
                    key={si}
                    onClick={() => setSel(seg)}
                    className={`rounded px-0.5 text-left transition ${colours && seg.tag ? TAGS[seg.tag].cls : "bg-transparent"} ${sel === seg ? "outline outline-2 outline-ink" : "hover:outline hover:outline-1 hover:outline-ink/60"}`}
                  >{seg.t}</button>
                ) : <span key={si}>{seg.t}</span>)}
              </p>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 border-t-2 border-ink/15 pt-3">
            {used.map((t) => <span key={t} className={`rounded px-2 py-0.5 text-[11px] font-semibold ${TAGS[t].cls}`}>{TAGS[t].label}</span>)}
          </div>
        </div>

        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className={`${card} min-h-40`}>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-airmail-red">Why it works</div>
            {sel ? (
              <div className="mt-3">
                {sel.tag && <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${TAGS[sel.tag].cls}`}>{TAGS[sel.tag].label}</span>}
                <p className="mt-2 border-l-4 border-ink/40 pl-3 text-sm italic text-ink/80">“{sel.t.trim()}”</p>
                <p className="mt-3 text-[15px] leading-relaxed">{sel.note}</p>
              </div>
            ) : <p className="mt-3 text-sm text-ink/60">Tap any coloured part of the answer. The reason appears here.</p>}
          </div>
        </div>
      </div>

      {all && (
        <div className={card}>
          <div className="mb-3 font-display text-xl font-bold">All the notes, in order</div>
          <ol className="space-y-3 text-sm">{notes.map((n, i) => <li key={i} className="flex gap-3"><span className="font-mono text-ink/45">{i + 1}</span><div><div className="italic text-ink/70">“{n.t.trim()}”</div><div>{n.note}</div></div></li>)}</ol>
        </div>
      )}

      <div className={card}>
        <div className="mb-2 font-display text-xl font-bold">What to copy into your own writing</div>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">{m.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}

function Upgrades() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div className="space-y-4">
      <p className="max-w-2xl text-sm text-ink/70">These are typical band 6 sentences. Try to improve each one in your head first. Then reveal the stronger version and the reason.</p>
      {UPGRADES.map((u, i) => (
        <div key={i} className={card}>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/55">Band 6</div>
          <p className="mt-1 text-[15px]">{u.before}</p>
          {open[i] ? (
            <div className="mt-3 rounded-lg border-2 border-ink bg-mustard/25 p-3">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/70">Band 7+</div>
              <p className="mt-1 text-[15px] font-medium">{u.after}</p>
              <p className="mt-2 text-sm text-ink/80"><b>Why:</b> {u.why}</p>
            </div>
          ) : <button className={`${btn} mt-3`} onClick={() => setOpen({ ...open, [i]: true })}>Show the better version</button>}
        </div>
      ))}
    </div>
  );
}

function Worked() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <div className="space-y-5">
      <p className="max-w-2xl text-sm text-ink/70">Short practice examples with full explanations. Try each question first. Then open the answer and read why.</p>
      {WORKED.map((w) => (
        <div key={w.id} className={card}>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">{w.type}</div>
          <div className="font-display text-xl font-bold">{w.title}</div>
          <div className="mt-3 whitespace-pre-line rounded-lg border-2 border-ink bg-white p-3 text-sm leading-relaxed">{w.text}</div>
          <div className="mt-4 space-y-4">
            {w.questions.map((q, i) => {
              const k = `${w.id}-${i}`;
              return (
                <div key={k}>
                  <div className="text-sm font-medium">{i + 1}. {q.q}</div>
                  {open[k] ? (
                    <div className="mt-2 rounded-lg border-2 border-ink bg-mustard/25 p-3 text-sm"><b>Answer: {q.answer}</b><p className="mt-1">{q.why}</p></div>
                  ) : <button className="mt-2 text-sm underline" onClick={() => setOpen({ ...open, [k]: true })}>Show the answer and the reason</button>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
