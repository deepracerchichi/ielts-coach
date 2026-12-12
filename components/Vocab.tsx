"use client";
import { useMemo, useState } from "react";
import { DECKS } from "@/data/vocab";
import { SCENARIOS } from "@/data/phrasebook";
import type { Scenario } from "@/data/phrasebook";
import { btn, card, chip, today, addDays, useStore } from "./ui";

type Prog = Record<string, { box: number; due: string; first?: string }>;
const NEW_PER_DAY = 15;
const GAP = [0, 1, 3, 7, 14, 30];
const AREAS = ["Task 1", "Task 2", "Speaking"] as const;

export const useVocabProgress = () => useStore<Prog>("ielts-vocab", {});

// Reviews that are due, plus up to 15 new cards a day so the pile never explodes.
export function dueCount(p: Prog) {
  const t = today();
  let reviews = 0, fresh = 0;
  for (const d of DECKS) for (const c of d.cards) { const s = p[`${d.id}:${c.term}`]; if (!s) fresh++; else if (s.due <= t) reviews++; }
  const introduced = Object.values(p).filter((x) => x.first === t).length;
  return reviews + Math.min(fresh, Math.max(0, NEW_PER_DAY - introduced));
}

export function Vocab({ prog, setProg }: { prog: Prog; setProg: (f: (p: Prog) => Prog) => void }) {
  const [view, setView] = useStore<"situation" | "cards">("ielts-vocab-view", "situation");
  const [deckId, setDeckId] = useState("all");
  const studyDeck = (id: string) => { setDeckId(id); setView("cards"); window.scrollTo({ top: 0 }); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className={chip(view === "situation")} onClick={() => setView("situation")}>By situation (learn when to use it)</button>
        <button className={chip(view === "cards")} onClick={() => setView("cards")}>Flashcards (practise daily)</button>
      </div>
      {view === "situation" ? <Situations study={studyDeck} /> : <Cards prog={prog} setProg={setProg} deckId={deckId} setDeckId={setDeckId} />}
    </div>
  );
}

/* ------------------------------------------------------------ By situation */

function Situations({ study }: { study: (deckId: string) => void }) {
  const [area, setArea] = useStore<(typeof AREAS)[number]>("ielts-vocab-area", "Task 1");
  const [sid, setSid] = useStore<string>("ielts-vocab-scenario", "t1-start");
  const list = SCENARIOS.filter((s) => s.area === area);
  const sc: Scenario = list.find((s) => s.id === sid) ?? list[0];

  return (
    <div className="space-y-5">
      <div className={card}>
        <p className="max-w-2xl text-sm text-ink/70">Knowing a word is not enough. You must know <b>when</b> to use it. Choose where you are writing or speaking. Then pick the situation (a type of chart, a part of an essay). Each phrase has an example and a note.</p>
        <div className="mt-3 flex flex-wrap gap-2">{AREAS.map((a) => <button key={a} className={chip(area === a)} onClick={() => { setArea(a); setSid(SCENARIOS.find((s) => s.area === a)!.id); }}>{a === "Task 1" ? "Writing Task 1 (charts, maps)" : a === "Task 2" ? "Writing Task 2 (essays)" : "Speaking"}</button>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">{list.map((s) => <button key={s.id} className={`x-press rounded-lg border-2 px-3 py-1.5 text-sm font-semibold ${sc.id === s.id ? "border-ink bg-mustard" : "border-ink/40 bg-cream"}`} onClick={() => setSid(s.id)}>{s.title}</button>)}</div>
      </div>

      <div className={`${card} bg-mustard/25`}>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-airmail-red">When to use this</div>
        <p className="mt-1 text-[15px] leading-relaxed">{sc.when}</p>
        <button className={`${btn} mt-3`} onClick={() => study(`pb-${sc.id}`)}>Practise these as flashcards</button>
      </div>

      {sc.groups.map((g) => (
        <div key={g.label} className={card}>
          <div className="font-display text-xl font-bold">{g.label}</div>
          <ul className="mt-3 divide-y divide-ink/15">
            {g.items.map(([phrase, eg, note]) => (
              <li key={phrase} className="py-3">
                <div className="text-[15px] font-bold">{phrase}</div>
                <div className="mt-1 text-sm italic text-ink/80">“{eg}”</div>
                {note && <div className="mt-1 text-xs text-ink/60"><span className="font-mono font-semibold uppercase tracking-widest">Note · </span>{note}</div>}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className={`${card} border-airmail-red`}>
        <div className="font-display text-xl font-bold">Common mistakes here</div>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">{sc.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Flashcards */

function Cards({ prog, setProg, deckId, setDeckId }: { prog: Prog; setProg: (f: (p: Prog) => Prog) => void; deckId: string; setDeckId: (id: string) => void }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [browse, setBrowse] = useState(false);
  const t = today();

  const queue = useMemo(() => {
    type Q = { key: string; deck: string; ctx?: string; term: string; meaning: string; use: "W" | "S" | "B"; eg?: string; gctx?: string };
    const reviews: Q[] = [], fresh: Q[] = [];
    for (const d of DECKS) {
      if (deckId !== "all" && d.id !== deckId) continue;
      for (const c of d.cards) {
        const key = `${d.id}:${c.term}`;
        const s = prog[key];
        const item: Q = { key, deck: d.title, ctx: d.ctx, gctx: c.ctx, term: c.term, meaning: c.meaning, use: c.use, eg: c.eg };
        if (!s) fresh.push(item);
        else if (s.due <= t) reviews.push(item);
      }
    }
    const introduced = Object.values(prog).filter((x) => x.first === t).length;
    return [...reviews, ...fresh.slice(0, Math.max(0, NEW_PER_DAY - introduced))];
  }, [deckId, prog, t]);

  const c0 = queue[0];
  const grade = (good: boolean) => {
    if (!c0) return;
    const box = good ? Math.min(5, (prog[c0.key]?.box ?? 0) + 1) : 0;
    setProg((p) => ({ ...p, [c0.key]: { box, due: addDays(t, good ? GAP[box] : 0), first: p[c0.key]?.first ?? t } }));
    setShow(false);
    setI(i + 1);
  };
  const deck = DECKS.find((d) => d.id === deckId);
  const nextGap = c0 ? GAP[Math.min(5, (prog[c0.key]?.box ?? 0) + 1)] : 0;
  const nextWord = nextGap === 1 ? "tomorrow" : `in ${nextGap} days`;
  const USE = { W: "Writing", S: "Speaking only", B: "Writing and Speaking" } as const;
  // The date of the next card that is due, so "all done" can say when to come back.
  const nextDue = Object.values(prog).map((x) => x.due).filter((d) => d > t).sort()[0];

  return (
    <div className="space-y-5">
      <div className={`${card} bg-mustard/25`}>
        <div className="font-display text-lg font-bold">How this works (3 steps)</div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
          <li>You see a word or phrase. Say out loud what it means, and make a short sentence with it.</li>
          <li>Press <b>Show answer</b>. Read the meaning, the example, and when to use it.</li>
          <li>Press <b>I forgot</b> or <b>I knew it</b>. If you knew it, the card comes back later (1, 3, 7, 14 days). If you forgot, it comes back again today.</li>
        </ol>
        <p className="mt-2 text-xs text-ink/65">Each day you get up to 15 new cards, plus old cards that are ready to review. Do 10 minutes every day. It works better than one long session.</p>
      </div>

      <div className={card}>
        <label className="block text-sm font-semibold">What do you want to practise?
          <select value={deckId} onChange={(e) => { setDeckId(e.target.value); setShow(false); }} className="mt-1 block w-full max-w-xl px-3 py-2 text-sm">
            <option value="all">Everything (mixed)</option>
            {["Task 1", "Task 2", "Speaking"].map((a) => (
              <optgroup key={a} label={a === "Task 1" ? "Writing Task 1 (charts, maps)" : a === "Task 2" ? "Writing Task 2 (essays)" : "Speaking"}>{DECKS.filter((d) => d.area === a).map((d) => <option key={d.id} value={d.id}>{d.title.replace(`${a}: `, "")}</option>)}</optgroup>
            ))}
            <optgroup label="Topic words and grammar">{DECKS.filter((d) => !d.area).map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</optgroup>
          </select>
        </label>
        {deck?.ctx && <p className="mt-3 rounded-lg bg-mustard/25 p-3 text-sm"><b>Where to use these:</b> {deck.ctx}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">{queue.length === 0 ? "No cards left today" : `${queue.length} card${queue.length === 1 ? "" : "s"} left today`}</span>
          <button className={chip(browse)} onClick={() => setBrowse(!browse)}>{browse ? "Back to the cards" : "See the full list"}</button>
        </div>
      </div>

      {!browse && (
        <div className={`${card} min-h-52`}>
          {c0 ? (
            <>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/55">{c0.deck} · use in: {USE[c0.use]}</div>
              <div className="mt-3 font-display text-3xl font-bold">{c0.term}</div>
              {show ? (
                <div className="mt-4 space-y-3 text-[15px]">
                  {c0.meaning && <p><span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/55">Meaning</span><br />{c0.meaning}</p>}
                  {c0.eg && <p><span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/55">Example</span><br /><i>“{c0.eg}”</i></p>}
                  {(c0.gctx || c0.ctx) && <p className="rounded-lg bg-mustard/25 p-2 text-sm"><b>Use it when:</b> {c0.gctx ?? c0.ctx}</p>}
                </div>
              ) : <p className="mt-3 text-sm text-ink/55">Say it out loud: what does it mean, and when would you use it? Make one sentence. Then press Show answer.</p>}
              <div className="mt-5 flex flex-wrap gap-3">
                {!show ? <button className={btn} onClick={() => setShow(true)}>Show answer</button> : (<>
                  <button className="rounded-lg border-2 border-ink bg-airmail-red/15 px-5 py-2 text-sm font-bold text-airmail-red" onClick={() => grade(false)}>✗ I forgot <span className="block text-[11px] font-normal">see it again today</span></button>
                  <button className={btn} onClick={() => grade(true)}>✓ I knew it <span className="block text-[11px] font-normal normal-case">see it {nextWord}</span></button>
                </>)}
              </div>
            </>
          ) : (
            <div className="text-sm text-ink/75">
              <div className="font-display text-2xl font-bold">All done for today ✓</div>
              <p className="mt-2">{nextDue ? `Your next cards are ready on ${nextDue}.` : "Come back tomorrow for new cards."} You can also choose another deck above.</p>
            </div>
          )}
        </div>
      )}

      {browse && (
        <div className={card}>
          {(deckId === "all" ? DECKS : DECKS.filter((d) => d.id === deckId)).map((d) => (
            <div key={d.id} className="mb-6">
              <div className="font-display text-lg font-bold">{d.title}</div>
              <ul className="mt-2 space-y-2 text-sm">{d.cards.map((c) => <li key={c.term}><b>{c.term}</b> <span className="text-xs text-ink/45">({USE[c.use]})</span>{c.eg ? <span className="block italic text-ink/75">“{c.eg}”</span> : null}{c.meaning ? <span className="block text-ink/70">{c.meaning}</span> : null}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
