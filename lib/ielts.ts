// Academic band conversions (approximate: the real cut-offs vary slightly by test).
const LISTENING: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
const READING: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];

export const toBand = (section: "listening" | "reading", raw: number) => {
  const table = section === "listening" ? LISTENING : READING;
  return table.find(([min]) => raw >= min)?.[1] ?? 2;
};

// ---------- Marking Listening and Reading answers ----------
// Keys can look like: "10 / ten", "wire(s)", "(the) 13(th) (of) January / 13.01", "(its / huarango / the) trunk".
//  - "/" separates answers that are all accepted (but not inside brackets).
//  - Brackets hold optional parts. Inside brackets, "/" means "any one of these, or none".
// Capital letters, spaces, hyphens and full stops do not matter. Spelling does.
const squash = (s: string) => s.toLowerCase().replace(/[‘’`]/g, "'").replace(/[.,;:!?"]/g, "").replace(/[-‐-–]/g, "").replace(/\s+/g, "");

function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "/" && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

function expand(alt: string): string[] {
  let outs = [""];
  const re = /\(([^)]*)\)|([^()]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(alt))) {
    const opts = m[1] !== undefined ? ["", ...m[1].split("/")] : [m[2]];
    outs = outs.flatMap((o) => opts.map((x) => o + x)).slice(0, 400);
  }
  return outs;
}

// Every answer the key accepts, in squashed form.
export const accepted = (key: string): string[] => [...new Set(splitTop(key).flatMap(expand).map(squash).filter(Boolean))];

const TFNG: Record<string, string> = { t: "true", true: "true", f: "false", false: "false", ng: "notgiven", notgiven: "notgiven", y: "yes", yes: "yes", n: "no", no: "no" };

export const isRight = (given: string, key: string) => {
  let g = squash(given);
  if (!g) return false;
  const ok = accepted(key);
  if (ok.length && ok.every((x) => x in TFNG)) g = TFNG[g] ?? g; // T / F / NG / Y / N are accepted for True-False-Not Given and Yes-No-Not Given
  return ok.includes(g);
};

const lev = (a: string, b: string) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

// A short, plain reason why an answer was marked wrong (or nothing, if there is no useful hint).
export function whyWrong(given: string, key: string): string {
  const g = squash(given);
  const ok = accepted(key);
  if (!g) return "You left this blank. A wrong answer loses nothing, so always write a guess.";
  if (ok.every((x) => x in TFNG)) {
    return key.length > 0 && g in TFNG
      ? "True means the text agrees. False means the text says the opposite. Not Given means the text does not say. Find the sentence in the text and check."
      : "For this type, answer with TRUE / FALSE / NOT GIVEN (or YES / NO / NOT GIVEN).";
  }
  if (/^[a-j]$/.test(ok[0]) && ok.every((x) => /^[a-j]$/.test(x))) return "This is a letter answer. Write only the letter.";
  const near = ok.find((x) => x !== g && lev(x, g) <= (x.length > 6 ? 2 : 1));
  if (near) {
    if (near === g + "s" || near + "s" === g || near === g + "es" || near + "es" === g) return "Check the singular and plural. The answer is the other form.";
    return "Very close. Check your spelling: in the real test a spelling mistake is marked wrong.";
  }
  if (given.trim().split(/\s+/).length > 3 && ok.every((x) => x.length < given.replace(/\s/g, "").length / 2)) return "Your answer is too long. Copy only the word(s) asked for, and check the word limit.";
  return "";
}

// ---------- Writing checker (rules only; it cannot judge ideas or grammar the way an examiner does) ----------

const STOP = new Set("the a an and or but of to in on for with is are was were be been it this that these those as at by from not have has had they them their we you i he she his her its which who will would can could may might do does did so if than then there more most also very".split(" "));
const LINKERS = ["however", "moreover", "furthermore", "in addition", "on the other hand", "for example", "for instance", "as a result", "therefore", "consequently", "in contrast", "whereas", "while", "although", "despite", "nevertheless", "firstly", "secondly", "finally", "in conclusion", "overall", "in summary", "to conclude", "similarly", "by contrast", "in particular"];
const INFORMAL = ["gonna", "wanna", "kids", "a lot of", "lots of", "stuff", "things like that", "etc", "good", "bad", "very", "really", "all in all", "to wrap it up", "before putting my pen down", "a bit"];

export type Check = { label: string; ok: boolean; note: string };

export function checkWriting(text: string, task: 1 | 2) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wc = words.length;
  const min = task === 1 ? 150 : 250;
  const lower = text.toLowerCase();
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const sentences = text.split(/[.!?]+\s/).map((s) => s.trim()).filter(Boolean);
  const avg = sentences.length ? wc / sentences.length : 0;
  const long = sentences.filter((s) => s.split(/\s+/).length >= 25).length;
  const short = sentences.filter((s) => s.split(/\s+/).length <= 8).length;
  const used = LINKERS.filter((l) => new RegExp(`\\b${l}\\b`).test(lower));
  const starts = sentences.map((x) => x.toLowerCase().replace(/^[^a-z]+/, ""));
  const linkerStarts = starts.filter((x) => LINKERS.some((l) => x.startsWith(l + " ") || x.startsWith(l + ",")));
  const badStarts = starts.filter((x) => /^(but|because|and|so)\b/.test(x));
  const overused = ["nowadays", "these days"].filter((w) => (lower.match(new RegExp(`\\b${w}\\b`, "g")) ?? []).length >= 2);
  const firstly = /\bfirstly\b/.test(lower) && /\bsecondly\b/.test(lower) && /\bthirdly\b/.test(lower);
  const freq: Record<string, number> = {};
  for (const w of lower.match(/[a-z']+/g) ?? []) if (w.length > 3 && !STOP.has(w)) freq[w] = (freq[w] ?? 0) + 1;
  const repeated = Object.entries(freq).filter(([, n]) => n >= 4).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const informal = INFORMAL.filter((w) => new RegExp(`\\b${w}\\b`).test(lower));
  // Possible comma splices: two full clauses joined by only a comma (a rule of thumb, not perfect).
  const INTRO = /^(although|though|while|whereas|when|whenever|if|unless|because|since|as|after|before|once|until|even though|despite|in spite|for example|for instance|however|moreover|furthermore|therefore|in addition|overall|in conclusion|firstly|secondly|finally|in contrast|by contrast|on the other hand|as a result|consequently|nevertheless|in particular|to |by |with |without |given |according|in |at |on |from |during |among )/;
  const splices = sentences.filter((x) => {
    const low = x.toLowerCase().replace(/^[^a-z]+/, "");
    return !INTRO.test(low) && /^[^,]{16,},\s+(it|they|he|she|we|this|these|there|people|many|some|most)\s+(is|are|was|were|has|have|had|can|could|will|would|do|does|did|may|might|should|must)\b/.test(low);
  });
  const contractions = (text.match(/\b\w+'(t|s|re|ve|ll|d|m)\b/gi) ?? []).filter((c) => !/'s$/i.test(c));

  const checks: Check[] = [
    { label: `Length (${wc} words)`, ok: wc >= min && wc <= min * 1.6, note: wc < min ? `Under the ${min}-word minimum: this alone lowers your Task ${task === 1 ? "Achievement" : "Response"} score.` : wc > min * 1.6 ? "Much longer than needed; you're probably running out of time and adding weak points." : "Good length." },
    { label: `Paragraphs (${paragraphs})`, ok: task === 1 ? paragraphs >= 3 : paragraphs >= 4, note: task === 1 ? "Aim for 3-4: intro, overview, then 1-2 detail paragraphs." : "Aim for 4-5: intro, 2 body paragraphs, conclusion." },
    task === 1
      ? { label: "Overview", ok: /(overall|in summary|it is clear|it can be seen|the main (trend|change))/.test(lower), note: "Task 1 needs a clear overview of the main trends or changes. No overview caps Task Achievement at about 5-6." }
      : { label: "Clear position", ok: /(i (strongly )?(believe|agree|disagree|think)|in my (opinion|view)|this essay (will )?(argue|discuss))/.test(lower), note: "State your position in the introduction and keep it consistent." },
    task === 2 ? { label: "Conclusion", ok: /(in conclusion|to conclude|in summary|to sum up|overall)/.test(lower), note: "End with a short conclusion that restates your position." } : { label: "No personal opinion", ok: !/\bi (think|believe|feel)\b/.test(lower), note: "Task 1 is description only; leave out opinions." },
    { label: `Linkers (${used.length} kinds, ${linkerStarts.length}/${sentences.length} sentences start with one)`, ok: used.length >= 3 && linkerStarts.length <= Math.max(2, Math.ceil(sentences.length * 0.4)), note: linkerStarts.length > Math.ceil(sentences.length * 0.4) ? "Too many sentences begin with a linker. The Cambridge examiners call this 'mechanical' and it holds you at band 6. Join ideas inside sentences (although, which, while) and use reference words (this, these)." : used.length < 3 ? "Use a few more linkers, but don't start every sentence with one." : `Used: ${used.join(", ")}.${firstly ? " Avoid the firstly/secondly/thirdly pattern." : ""}` },
    { label: "Sentence starters", ok: badStarts.length === 0 && overused.length === 0 && !firstly, note: [badStarts.length ? `${badStarts.length} sentence(s) start with But/Because/And/So. Not for formal writing.` : "", overused.length ? `Overused: ${overused.join(", ")}.` : "", firstly ? "Firstly/secondly/thirdly in a row reads as mechanical." : ""].filter(Boolean).join(" ") || "Good: no informal starters." },
    { label: `Sentence variety (avg ${avg.toFixed(1)} words)`, ok: avg >= 14 && avg <= 26 && long >= 1 && short >= 1, note: `Mix short and long sentences (${long} long, ${short} short). Complex sentences with "although/which/while" are rewarded.` },
    { label: `Comma splices (${splices.length} possible)`, ok: splices.length === 0, note: splices.length ? `Two full sentences may be joined by only a comma. Use a full stop, or add and/but/so/because. Check: “${splices[0].slice(0, 70)}…”` : "No obvious comma splices." },
    { label: "Repeated words", ok: repeated.length === 0, note: repeated.length ? `Overused: ${repeated.map(([w, n]) => `${w} (${n})`).join(", ")}. Find synonyms or restructure.` : "No obvious repetition." },
    { label: "Formal tone", ok: informal.length === 0 && contractions.length === 0, note: [informal.length ? `Informal or vague: ${informal.join(", ")}.` : "", contractions.length ? `Contractions: ${contractions.slice(0, 4).join(", ")}.` : ""].filter(Boolean).join(" ") || "Tone looks formal." },
  ];
  return { wc, checks };
}
