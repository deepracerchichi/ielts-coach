"use client";
import { useState } from "react";
import { useStore } from "./ui";
import { Hammer, Layers, ChevronDown, AlertCircle, BookOpen, CalendarDays, ClipboardCheck, FileText, Home, LineChart, Languages, Compass, Lightbulb, Target, ListChecks, Menu, Mic, PanelLeftClose, PanelLeftOpen, PenLine, Scale, SquareCheck, X } from "lucide-react";
import type { ComponentType } from "react";

type Item = { name: string; icon: ComponentType<{ size?: number; className?: string }>; title: string; sub: string };

// Each page gets a plain-English title and one line that says what it is for.
export const NAV: { group: string; items: Item[] }[] = [
  {
    group: "Learn",
    items: [
      { name: "Today", icon: Home, title: "Today", sub: "Your plan for tonight. Do these steps in order." },
      { name: "Take a test", icon: ClipboardCheck, title: "Take a full timed test", sub: "Real Cambridge pages and a real countdown. This shows where you are." },
      { name: "Lessons", icon: BookOpen, title: "Lessons", sub: "Short lessons that teach each part of IELTS. Start with Lesson 1." },
      { name: "Model answers", icon: FileText, title: "Model answers", sub: "Read sample answers with notes that explain why each part works." },
    ],
  },
  {
    group: "Practise",
    items: [
      { name: "Writing", icon: PenLine, title: "Writing practice", sub: "Write an essay with a timer. The app checks it for common problems." },
      { name: "Build", icon: Hammer, title: "Build a paragraph", sub: "See a chart, map or question. Write the first paragraph yourself, or fill in the blanks." },
      { name: "Speaking", icon: Mic, title: "Speaking practice", sub: "Random questions, a cue card with timers, and recording. Like the real test." },
      { name: "Drills", icon: Target, title: "Question drills", sub: "Practise the question types that lose the most marks. Get the reason for every answer." },
      { name: "Vocabulary", icon: Languages, title: "Vocabulary", sub: "Learn which words and phrases to use, and when: for each chart type, each part of an essay, and Speaking." },
      { name: "Chunks", icon: Layers, title: "Chunks: sound fluent", sub: "Learn whole phrases, one paragraph formula, and the read-hide-rewrite method." },
      { name: "Idea bank", icon: Lightbulb, title: "Idea bank for Task 2", sub: "Ideas and examples for the common essay topics, so you never run out of things to write." },
      { name: "Calibrate", icon: Scale, title: "Mark like an examiner", sub: "Read a real graded answer. Guess the band. Then see the examiner's comment." },
      { name: "Quick mark", icon: SquareCheck, title: "Quick mark", sub: "Type your answers from one section and see your score." },
    ],
  },
  {
    group: "Review",
    items: [
      { name: "Progress", icon: LineChart, title: "Your progress", sub: "Your scores for each skill over time." },
      { name: "Errors", icon: AlertCircle, title: "Your mistakes", sub: "Fix these, and you stop losing the same marks again." },
      { name: "Descriptors", icon: ListChecks, title: "What each band means", sub: "What the examiner wants at band 5, 6, 7, 8 and 9." },
      { name: "Strategy", icon: Compass, title: "Strategy and tips", sub: "Short tips for each part of the test, with links to IELTS Liz." },
      { name: "Plan", icon: CalendarDays, title: "Your 4-week plan", sub: "How the four weeks are organised." },
    ],
  },
];

export const findItem = (name: string) => NAV.flatMap((g) => g.items).find((i) => i.name === name);

type Fold = Record<string, boolean>;

// Each group can be folded. By default only the group you are in is open, so the menu fits on screen without scrolling.
function Links({ tab, setTab, badge, close, compact, fold, setFold }: { tab: string; setTab: (t: string) => void; badge: Record<string, number>; close?: () => void; compact?: boolean; fold: Fold; setFold: (f: Fold) => void }) {
  return (
    <nav className="space-y-1.5">
      {NAV.map((g, gi) => {
        const has = g.items.some((i) => i.name === tab);
        const open = fold[g.group] ?? has;
        return (
          <div key={g.group}>
            <button
              onClick={() => setFold({ ...fold, [g.group]: !open })}
              aria-expanded={open}
              aria-label={`${g.group} section`}
              title={compact ? `${g.group} (${open ? "fold" : "open"})` : undefined}
              className={`flex w-full items-center rounded-md px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] ${["text-mustard", "text-lilac", "text-sage"][gi]} transition hover:bg-cream/10 ${compact ? "justify-center" : "gap-2"}`}
            >
              {compact ? <span>0{gi + 1}</span> : <><span className="opacity-70">0{gi + 1}</span>{g.group}<span className="h-px flex-1 bg-cream/20" />{!open && has && <span className="h-2 w-2 rounded-full bg-mustard" />}</>}
              <ChevronDown size={13} className={`shrink-0 transition-transform ${open ? "" : "-rotate-90"} ${compact ? "ml-0.5" : ""}`} />
            </button>
            {open && (
              <ul className="mt-1 space-y-0.5">
                {g.items.map((it) => {
                  const on = tab === it.name;
                  const Icon = it.icon;
                  return (
                    <li key={it.name}>
                      <button
                        onClick={() => { setTab(it.name); close?.(); window.scrollTo({ top: 0 }); }}
                        title={compact ? it.name : undefined} aria-label={it.name} className={`relative flex w-full items-center rounded-lg border-2 py-[5px] text-[13.5px] font-semibold transition ${compact ? "justify-center px-0" : "gap-3 px-3"} ${on ? "border-ink bg-mustard text-ink shadow-[2px_2px_0_var(--cream)]" : "border-transparent text-cream/80 hover:bg-cream/10"}`}
                      >
                        <Icon size={17} className={on ? "text-ink" : "text-cream/50"} />
                        {!compact && <span className="flex-1 text-left">{it.name}</span>}
                        {badge[it.name] ? (compact ? <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border border-ink bg-mustard" /> : <span className={`rounded px-1.5 font-mono text-[11px] ${on ? "bg-ink text-mustard" : "bg-mustard text-ink"}`}>{badge[it.name]}</span>) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

const Logo = ({ small }: { small?: boolean }) => (
  <div className={`stamp ${small ? "h-9 w-9 text-[9px]" : "h-12 w-12 text-[11px]"} !mix-blend-normal text-mustard`} style={{ transform: "rotate(-8deg)" }}>IELTS</div>
);

function Board({ days, compact }: { days: number; compact?: boolean }) {
  const n = String(Math.max(0, days)).padStart(2, "0");
  if (compact) return <div title={`${days} days to exam`} className="flex flex-col items-center rounded-lg border-2 border-cream/30 bg-night py-2"><span className="flex">{n.split("").map((c, i) => <span key={i} className="flap !mr-0.5 !h-7 !text-base">{c}</span>)}</span><span className="mt-1 font-mono text-[9px] uppercase text-cream/60">days</span></div>;
  return (
    <div className="rounded-lg border-2 border-cream/30 bg-night p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60"><span>Departure</span><span className="text-mustard">● {days > 0 ? "on time" : days === 0 ? "boarding" : "gone"}</span></div>
      <div className="flex items-end gap-2"><span>{n.split("").map((c, i) => <span key={i} className="flap">{c}</span>)}</span><span className="pb-1 font-mono text-xs uppercase text-cream/70">days to exam</span></div>
    </div>
  );
}

export function Shell({ tab, setTab, badge, daysLeft, focus, children }: { tab: string; setTab: (t: string) => void; badge: Record<string, number>; daysLeft: number | null; focus?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useStore<boolean>("ielts-sidebar-collapsed", false);
  const [fold, setFold] = useStore<Fold>("ielts-nav-fold", {});
  const item = findItem(tab);
  // Focus mode: during a test the menu and titles are hidden, like the real exam.
  // The page content always stays in the same place in the tree, so the test is never rebuilt.
  return (
    <div className={`min-h-screen ${focus ? "" : "lg:flex"}`}>
      {!focus && (
        <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r-2 border-ink bg-forest py-4 text-cream transition-[width] duration-200 lg:flex ${collapsed ? "w-[76px] px-2.5" : "w-72 px-4"}`}>
          <div className={`mb-4 flex items-center ${collapsed ? "flex-col gap-3" : "gap-3 px-1"}`}>
            <Logo small={collapsed} />
            {!collapsed && <div className="min-w-0 flex-1"><div className="font-display text-xl font-bold leading-tight">IELTS Coach</div><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/55">Academic</div></div>}
            <button onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand menu" : "Collapse menu"} title={collapsed ? "Expand menu" : "Collapse menu"} className="rounded-lg border-2 border-cream/25 p-1.5 text-cream/70 transition hover:bg-cream/10 hover:text-cream">
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          </div>
          <div className="nav-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden pr-1"><Links tab={tab} setTab={setTab} badge={badge} compact={collapsed} fold={fold} setFold={setFold} /></div>
          {daysLeft !== null && <div className="mt-3 shrink-0"><Board days={daysLeft} compact={collapsed} /></div>}
        </aside>
      )}

      <div className="min-w-0 flex-1">
        <div className="airmail" />
        {!focus && <header className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-ink bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center gap-2"><Logo small /><b className="font-display text-lg">IELTS Coach</b></div>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-lg border-2 border-ink bg-cream p-2 shadow-[2px_2px_0_var(--ink)]"><Menu size={20} /></button>
        </header>}

        {!focus && open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-80 overflow-y-auto border-l-2 border-ink bg-forest p-5 text-cream">
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="mb-4 ml-auto block rounded-lg border-2 border-cream/40 p-2"><X size={18} /></button>
              <Links tab={tab} setTab={setTab} badge={badge} close={() => setOpen(false)} fold={fold} setFold={setFold} />
              {daysLeft !== null && <div className="mt-6"><Board days={daysLeft} /></div>}
            </div>
          </div>
        )}

        <main className={focus ? "mx-auto max-w-[1500px] px-3 pb-16 pt-4 sm:px-6" : "mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-8 lg:pt-10"}>
          {!focus && item && (
            <div className="mb-8">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-airmail-blue">{NAV.find((g) => g.items.includes(item))?.group}</div>
              <h1 className="mt-1 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">{item.title}</h1>
              <p className="mt-3 max-w-2xl text-base text-ink/70">{item.sub}</p>
              <div className="mt-5 flex h-[4px] w-32"><span className="flex-1 bg-forest" /><span className="flex-1 bg-airmail-blue" /><span className="flex-1 bg-mustard" /><span className="flex-1 bg-ink" /></div>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
