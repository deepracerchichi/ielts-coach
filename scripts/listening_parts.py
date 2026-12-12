"""Adds listeningParts (which Listening part each page belongs to) to data/tests.json.
Needs the Cambridge PDFs in your Downloads folder and: pip install pymupdf. Private study use only."""
import json, os, re, warnings
warnings.filterwarnings("ignore")
import pymupdf

BOOKS = {
    15: "_IELTS_15_-_Cambridge_University_Press.pdf",
    17: "__Cambridge_ielts_17_-_University_of_Cambridge.pdf",
    21: "__Cambridge_Ielts_21_-_University_of_Cambridge.pdf",
}
SRC = os.path.expanduser("~/Downloads")
sq = lambda t: re.sub(r"\s+", "", t).upper()

tests = json.load(open("data/tests.json"))
for book, fn in BOOKS.items():
    doc = pymupdf.open(os.path.join(SRC, fn))
    txt = [sq(doc[i].get_text()) for i in range(min(len(doc), 120))]
    L = [i for i, t in enumerate(txt) if "LISTENING" in t and "PART1" in t and "QUESTIONS1" in t and i < 100]
    R = [i for i, t in enumerate(txt) if "READINGPASSAGE1" in t]
    for n, l in enumerate(L[:4]):
        r = next((x for x in R if x > l), None)
        parts, cur = [], 1
        for pg in range(l, r):
            found = [m for m in range(1, 5) if f"PART{m}" in txt[pg]]
            if found:
                cur = found[0]
            parts.append(cur)
        for t in tests:
            if t["book"] == book and t["test"] == n + 1:
                assert len(parts) == len(t["sections"]["listening"]), (t["id"], parts)
                t["listeningParts"] = parts
                print(t["id"], parts)
json.dump(tests, open("data/tests.json", "w"), indent=1)
