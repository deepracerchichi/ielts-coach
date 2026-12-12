"use client";
import { useState } from "react";
import { btn, card, ErrorItem } from "./ui";

// Every wrong answer lands here. Try to recall the right answer before revealing it.
export function Errors({ items, remove, clear }: { items: ErrorItem[]; remove: (id: number) => void; clear: () => void }) {
  const [shown, setShown] = useState<Record<number, boolean>>({});
  return (
    <div className="space-y-4">
      <div className={card}>
        <p className="text-sm text-ink/70">Your mistakes from marked tests and writing checks. Review these every day: the same errors cost you marks again and again until you fix the pattern.</p>
        {items.length > 0 && <button className="mt-2 text-xs text-airmail-red" onClick={() => confirm("Clear the whole error log?") && clear()}>Clear all</button>}
      </div>
      {items.length === 0 && <div className={card}><p className="text-sm text-ink/60">Nothing logged yet. Mark a test or run the writing checker.</p></div>}
      {items.map((e) => (
        <div key={e.id} className={card}>
          <div className="text-xs text-ink/60">{e.date} · {e.src}</div>
          <div className="mt-1 text-sm font-medium">{e.prompt}</div>
          {e.given && <div className="mt-1 text-sm text-airmail-red">You wrote: {e.given}</div>}
          {shown[e.id] ? <div className="mt-1 text-sm text-stamp-green">{e.key}</div> : <button className="mt-2 text-sm underline" onClick={() => setShown({ ...shown, [e.id]: true })}>Reveal the fix</button>}
          <div className="mt-3"><button className={btn} onClick={() => remove(e.id)}>I’ve got this</button></div>
        </div>
      ))}
    </div>
  );
}
