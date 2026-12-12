"use client";
import { useState } from "react";
import { LESSONS } from "@/data/lessons";
import { btn, card, useStore } from "./ui";

type Progress = Record<string, { score: number; total: number }>;
export const useLessonProgress = () => useStore<Progress>("ielts-lessons", {});

export function nextLesson(p: Progress) {
  return LESSONS.find((l) => !p[l.id]);
}

const PRACTICE: Record<string, { tab: string; label: string }> = {
  l2: { tab: "Reading & Listening", label: "Listening examples with explanations" },
  l3: { tab: "Reading & Listening", label: "Reading examples with explanations" },
  l4: { tab: "Writing Task 1", label: "Annotated Task 1 model answers" },
  l5: { tab: "Writing Task 2", label: "Annotated Task 2 model answers" },
  l6: { tab: "Speaking", label: "Speaking sample answers" },
  l7: { tab: "Band 6 → 7", label: "Band 6 → 7 sentence upgrades" },
  g1: { tab: "Band 6 → 7", label: "Band 6 → 7 sentence upgrades" },
};

export function Lessons({ open, go }: { open?: string; go?: (t: string) => void }) {
  const [prog, setProg] = useLessonProgress();
  const [id, setId] = useState<string | null>(open ?? null);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const lesson = LESSONS.find((l) => l.id === id);

  if (!lesson) {
    const next = nextLesson(prog);
    return (
      <div className="space-y-3">
        <div className={card}>
          <p className="text-sm text-ink/70">Do the lessons in order. Each one is short and ends with a quick check. Lesson 1 explains the whole IELTS test.</p>
        </div>
        {LESSONS.map((l) => (
          <button key={l.id} onClick={() => { setId(l.id); setPicked({}); setChecked(false); }} className={`${card} w-full text-left ${next?.id === l.id ? "ring-2 ring-4 ring-mustard" : ""}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-display text-lg font-bold">{l.title}</div>
                <div className="mt-1 text-xs text-ink/60">{l.minutes} minutes {next?.id === l.id ? "· ★ next for you" : ""}</div>
              </div>
              <div>{prog[l.id] ? <span className="stamp h-16 w-16 text-[10px] text-stamp-green">Passed<br />{prog[l.id].score}/{prog[l.id].total}</span> : <span className="rounded-lg border-2 border-ink bg-mustard px-3 py-1.5 text-xs font-bold uppercase">Start</span>}</div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const score = lesson.quiz.filter((q, i) => picked[i] === q.answer).length;
  const index = LESSONS.findIndex((l) => l.id === lesson.id);
  const following = LESSONS[index + 1];

  return (
    <div className="space-y-4">
      <button className="text-sm underline" onClick={() => setId(null)}>← All lessons</button>
      <div className={card}>
        <h2 className="text-xl font-semibold">{lesson.title}</h2>
        <p className="mt-2 text-sm text-ink/70">{lesson.intro}</p>
      </div>
      {lesson.sections.map((s) => (
        <div key={s.h} className={card}>
          <div className="font-medium">{s.h}</div>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
      {PRACTICE[lesson.id] && go && (
        <div className={`${card} flex flex-wrap items-center justify-between gap-3 bg-mustard/25`}>
          <div><div className="font-display text-lg font-bold">See it in practice</div><div className="text-sm text-ink/70">{PRACTICE[lesson.id].label}</div></div>
          <button className={btn} onClick={() => { try { localStorage.setItem("ielts-models-tab", JSON.stringify(PRACTICE[lesson.id].tab)); } catch {} go("Model answers"); window.scrollTo({ top: 0 }); }}>Open model answers</button>
        </div>
      )}
      <div className={card}>
        <div className="font-medium">Check yourself</div>
        <div className="mt-3 space-y-5">
          {lesson.quiz.map((q, qi) => (
            <div key={q.q}>
              <div className="text-sm font-medium">{qi + 1}. {q.q}</div>
              <div className="mt-2 space-y-1">
                {q.options.map((o, oi) => {
                  const right = checked && oi === q.answer;
                  const wrong = checked && picked[qi] === oi && oi !== q.answer;
                  return (
                    <label key={o} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${right ? "border-green-600 bg-green-50" : wrong ? "border-red-500 bg-red-50" : ""}`}>
                      <input type="radio" name={`q${qi}`} disabled={checked} checked={picked[qi] === oi} onChange={() => setPicked({ ...picked, [qi]: oi })} />{o}
                    </label>
                  );
                })}
              </div>
              {checked && <p className="mt-1 text-xs text-ink/70">{q.why}</p>}
            </div>
          ))}
        </div>
        {!checked ? (
          <button className={`${btn} mt-4`} disabled={Object.keys(picked).length < lesson.quiz.length} onClick={() => { setChecked(true); setProg({ ...prog, [lesson.id]: { score, total: lesson.quiz.length } }); }}>Check my answers</button>
        ) : (
          <div className="mt-4 flex items-center gap-4 text-sm">
            <b>{score} of {lesson.quiz.length} correct.</b>
            {following ? <button className={btn} onClick={() => { setId(following.id); setPicked({}); setChecked(false); window.scrollTo(0, 0); }}>Next lesson →</button> : <button className={btn} onClick={() => setId(null)}>Back to lessons</button>}
          </div>
        )}
      </div>
    </div>
  );
}
