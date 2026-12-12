"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Visual } from "@/data/build";

const KIND: Record<string, string> = { water: "#9cc7e8", field: "#d9e8b0", house: "#f2c9a0", shop: "#f0a8a8", school: "#c9b6e8", road: "#b8b8b8", park: "#9fd3a3" };
const PIE = ["#1d4e9e", "#d7263d", "#2f7d5b", "#e0a526", "#7a7a7a"];

export function VisualView({ v }: { v: Visual }) {
  if (v.type === "line" || v.type === "bar") {
    return (
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-ink/55">{v.unit}</div>
        <div className="h-72 w-full">
          <ResponsiveContainer>
            {v.type === "line" ? (
              <LineChart data={v.rows} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey={v.xKey} /><YAxis /><Tooltip /><Legend />
                {v.series.map((s) => <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2.5} dot={{ r: 3 }} />)}
              </LineChart>
            ) : (
              <BarChart data={v.rows} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey={v.xKey} /><YAxis /><Tooltip /><Legend />
                {v.series.map((s) => <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} />)}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    );
  }
  if (v.type === "pie") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {v.pies.map((p) => (
          <div key={p.title}>
            <div className="text-center font-display text-lg font-bold">{p.title}</div>
            <div className="h-56 w-full">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={p.slices} dataKey="value" nameKey="name" outerRadius={80} label={(e) => `${e.name} ${e.value}%`} labelLine={false} stroke="#17233f" strokeWidth={1.5}>
                    {p.slices.map((_, i) => <Cell key={i} fill={PIE[i % PIE.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
        <div className="font-mono text-[10px] uppercase tracking-widest text-ink/55 sm:col-span-2">{v.unit}</div>
      </div>
    );
  }
  if (v.type === "table") {
    return (
      <div className="overflow-x-auto">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-ink/55">{v.caption}</div>
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead><tr>{v.head.map((h) => <th key={h} className="border-2 border-ink bg-mustard/60 px-3 py-2 text-left">{h}</th>)}</tr></thead>
          <tbody>{v.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`border-2 border-ink px-3 py-2 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (v.type === "map") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {v.maps.map((m) => (
          <div key={m.title}>
            <div className="mb-1 text-center font-display text-lg font-bold">{m.title}</div>
            <svg viewBox="0 0 100 100" className="w-full rounded-lg border-2 border-ink bg-[#fbf7ea]" role="img" aria-label={`Map ${m.title}`}>
              {m.things.map((t) => (
                <g key={t.label}>
                  <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={KIND[t.kind]} stroke="#17233f" strokeWidth="0.5" />
                  <text x={t.x + t.w / 2} y={t.y + t.h / 2 + 1.5} textAnchor="middle" fontSize="4.2" fill="#17233f">{t.label}</text>
                </g>
              ))}
            </svg>
          </div>
        ))}
      </div>
    );
  }
  const steps = (v as Extract<Visual, { type: "process" }>).steps;
  return (
    <ol className="flex flex-wrap items-stretch gap-2">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <div className="max-w-[170px] rounded-lg border-2 border-ink bg-cream px-3 py-2 text-sm"><span className="font-mono text-[10px] font-bold text-airmail-red">STEP {i + 1}</span><br />{s}</div>
          {i < steps.length - 1 && <span className="text-xl text-ink/50">→</span>}
        </li>
      ))}
    </ol>
  );
}
