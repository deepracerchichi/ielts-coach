"use client";
import { useEffect, useState } from "react";

export const card = "x-card p-5";
export const btn = "x-press inline-flex items-center justify-center rounded-lg border-2 border-ink bg-airmail-blue px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-cream shadow-[3px_3px_0_var(--ink)] disabled:cursor-not-allowed disabled:opacity-40";
export const chip = (on: boolean) => `x-press rounded-lg border-2 border-ink px-4 py-1.5 text-sm font-semibold shadow-[2px_2px_0_var(--ink)] ${on ? "bg-ink text-cream" : "bg-cream text-ink hover:bg-mustard/40"}`;

// Saves to this browser only. Falls back to the initial value if storage is blocked.
export const useStore = <T,>(key: string, init: T) => {
  const [v, setV] = useState<T>(init);
  const [loaded, setLoaded] = useState(false);
  // Load once after mount. Writing only starts after the saved value is in place,
  // so the starting value can never overwrite something you saved earlier.
  useEffect(() => {
    try { const s = localStorage.getItem(key); if (s) setV(JSON.parse(s)); } catch {}
    setLoaded(true);
  }, [key]);
  useEffect(() => { if (loaded) try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v, loaded]);
  return [v, setV] as const;
};

export type ErrorItem = { id: number; date: string; src: string; prompt: string; given: string; key: string };
export const today = () => new Date().toISOString().slice(0, 10);
export const daysBetween = (a: string, b: string) => Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
export const addDays = (d: string, n: number) => new Date(new Date(d).getTime() + n * 86400000).toISOString().slice(0, 10);

export type PlanT = { start: string; exam: string; target: number };
export const PLAN_INIT: PlanT = { start: "", exam: "", target: 7 };
