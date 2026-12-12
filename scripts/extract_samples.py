"""Builds data/samples.json: graded Writing samples with examiner comments from the Cambridge PDFs' text.
Usage: python scripts/extract_samples.py <text-dir>. Private study use only."""
import json, re, sys, os

BOOKS = {
    17: "__Cambridge_ielts_17_-_University_of_Cambridge.pdf.txt",
    21: "__Cambridge_Ielts_21_-_University_of_Cambridge.pdf.txt",
}
HDR = re.compile(r"TEST\s*(\d)\s*,?\s*WRITING\s*TASK\s*(\d)", re.I)
BAND = re.compile(r"achieved\s+a\s+Band\s+([\d.]+)", re.I)


def tidy(block):
    lines = []
    for l in block.split("\n"):
        l = l.strip()
        if not l or re.fullmatch(r"\d{1,3}", l) or l.lower() == "sample writing answers" or re.fullmatch(r"\d{1,3}\s+(Sample Writing answers|Writing)", l):
            lines.append("")
            continue
        lines.append(l)
    text = "\n".join(lines)
    text = re.sub(r"\n{2,}", "\n\n", text).strip()
    # re-join hard-wrapped lines inside paragraphs
    paras = [re.sub(r"\s*\n\s*", " ", p).strip() for p in text.split("\n\n")]
    return "\n\n".join(p for p in paras if p)


def parse(path):
    t = open(path, encoding="utf-8", errors="ignore").read()
    i = t.rfind("Sample Writing answers")
    first = t.find("Sample Writing answers", int(len(t) * 0.7))
    t = t[first:]
    heads = list(HDR.finditer(t))
    out = []
    for k, h in enumerate(heads):
        end = heads[k + 1].start() if k + 1 < len(heads) else len(t)
        body = t[h.end():end]
        b = BAND.search(body)
        c = re.search(r"Here is the examiner.?s comment:?", body)
        if not (b and c):
            continue
        essay = tidy(body[b.end():c.start()].split("\n", 1)[1] if "\n" in body[b.end():c.start()] else "")
        cm = body[c.end():]
        cm = cm.split("Sample answer sheets")[0]
        comment = tidy(cm)
        out.append({"test": int(h.group(1)), "task": int(h.group(2)), "band": float(b.group(1)), "essay": essay, "comment": comment})
    return out


if __name__ == "__main__":
    src = sys.argv[1]
    res = []
    for book, fn in BOOKS.items():
        p = os.path.join(src, fn)
        if os.path.exists(p):
            for s in parse(p):
                s["book"] = book
                res.append(s)
    for n, s in enumerate(res):
        s["id"] = n + 1
    json.dump(res, open("data/samples.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    for s in res:
        print(s["id"], f"C{s['book']} T{s['test']} W{s['task']} band {s['band']} essay {len(s['essay'].split())}w comment {len(s['comment'].split())}w")
