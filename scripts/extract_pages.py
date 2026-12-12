"""Renders each Cambridge test's pages (Listening, Reading, Writing, Speaking) to JPEG and writes data/tests.json.
Private study use only: the images come from books you own. Needs: pip install pymupdf
Usage: python scripts/extract_pages.py"""
import json, os, re, warnings
warnings.filterwarnings("ignore")
import pymupdf

BOOKS = {
    15: "_IELTS_15_-_Cambridge_University_Press.pdf",
    17: "__Cambridge_ielts_17_-_University_of_Cambridge.pdf",
    21: "__Cambridge_Ielts_21_-_University_of_Cambridge.pdf",
}
SRC = os.path.expanduser("~/Downloads")
ZOOM = 1.7


def squash(t):
    return re.sub(r"\s+", "", t).upper()


def find(doc):
    n = len(doc)
    txt = [squash(doc[i].get_text()) for i in range(min(n, 120))]
    L = [i for i, t in enumerate(txt) if "LISTENING" in t and "PART1" in t and "QUESTIONS1" in t and i < 100]
    R = [i for i, t in enumerate(txt) if "READINGPASSAGE1" in t]
    W = [i for i, t in enumerate(txt) if "WRITINGTASK1" in t]
    S = [i for i, t in enumerate(txt) if "SPEAKING" in t and "PART1" in t and "PART2" in t and "PART3" in t]
    return L, R, W, S


def main():
    out = []
    for book, fn in BOOKS.items():
        path = os.path.join(SRC, fn)
        if not os.path.exists(path):
            continue
        doc = pymupdf.open(path)
        L, R, W, S = find(doc)
        print(book, "L", L, "R", R, "W", W, "S", S)
        tests = []
        for l in L[:4]:
            r = next((x for x in R if x > l), None)
            w = next((x for x in W if r is not None and x > r), None)
            sp = next((x for x in S if w is not None and x > w), None)
            if None in (r, w, sp):
                continue
            tests.append((l, r, w, sp))
        for t, (l, r, w, sp) in enumerate(tests):
            ranges = {"listening": (l, r), "reading": (r, w), "writing": (w, sp), "speaking": (sp, sp + 1)}
            tid = f"{book}-{t + 1}"
            d = os.path.join("public", "tests", tid)
            os.makedirs(d, exist_ok=True)
            entry = {"id": tid, "book": book, "test": t + 1, "sections": {}}
            for sec, (a, b) in ranges.items():
                files = []
                for j, pg in enumerate(range(a, b)):
                    name = f"{sec}-{j + 1}.jpg"
                    p = os.path.join(d, name)
                    if not os.path.exists(p):
                        pix = doc[pg].get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), colorspace=pymupdf.csRGB)
                        pix.save(p, jpg_quality=72)
                    files.append(f"/tests/{tid}/{name}")
                entry["sections"][sec] = files
            out.append(entry)
            print(tid, {s: len(f) for s, f in entry["sections"].items()})
    os.makedirs("data", exist_ok=True)
    json.dump(out, open("data/tests.json", "w"), indent=1)


main()
