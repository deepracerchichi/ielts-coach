"""Builds data/keys.json (answer keys) from the Cambridge IELTS PDFs.
Each answer-key page is read by POSITION: a question number, and the text on the same row to its
right is its answer. Headings and neighbouring columns never end up inside an answer.
(Some pages are rotated, so positions are corrected for that first.)
Needs the PDFs in your Downloads folder and: pip install pymupdf. Private study use only.
Run from the project folder:  python scripts/extract_keys.py"""
import json, os, re, warnings
warnings.filterwarnings("ignore")
import pymupdf

BOOKS = {
    15: "_IELTS_15_-_Cambridge_University_Press.pdf",
    17: "__Cambridge_ielts_17_-_University_of_Cambridge.pdf",
    21: "__Cambridge_Ielts_21_-_University_of_Cambridge.pdf",
}
SRC = os.path.expanduser("~/Downloads")

NUM = re.compile(r"^(\d{1,2})$")
NUMLET = re.compile(r"^(\d{1,2})\s+([A-J])$")
PAIR = re.compile(r"^(\d{1,2})\s*&\s*(\d{1,2})\b")
EITHER = re.compile(r"^IN\s*EITHER\s*ORDER", re.I)
HEAD = re.compile(r"^(Part \d|Reading Passage|Questions \d|Answer key|in Resource|If you score|TEST \d|LISTENING|READING|Listening and Reading|Sample Writing|you |acceptab|score |condition|examination|that you|more practice|institutions|before you|recommend|English before|of time|a lot|\d{1,2}\s*[-–]\s*\d{1,2}$|\d{3}$|[-•]$)", re.I)


def page_lines(page):
    out = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            r = pymupdf.Rect(l["bbox"]) * page.rotation_matrix
            r.normalize()
            t = "".join(s["text"] for s in l["spans"]).replace("­", "")
            t = re.sub(r"[  \t]+", " ", t).strip()
            if t:
                out.append({"x0": r.x0, "x1": r.x1, "y": (r.y0 + r.y1) / 2, "t": t, "used": False})
    return out


def parse_page(page):
    L = page_lines(page)
    res = {}
    # 1. markers: a number alone on its line (the left one of a pair of number-only lines on the same row)
    marks = []
    for l in L:
        m = PAIR.match(l["t"])
        if m and ("INEITHERORDER" in re.sub(r"\s", "", l["t"]).upper() or l["t"].replace(" ", "") == f"{m.group(1)}&{m.group(2)}"):
            marks.append((l, "pair", int(m.group(1)), int(m.group(2))))
            l["used"] = True
            continue
        m = NUM.match(l["t"])
        if m:
            near = [k for k in L if k is not l and NUM.match(k["t"]) and abs(k["y"] - l["y"]) < 4 and 0 < l["x0"] - k["x0"] < 160]
            if not near:
                marks.append((l, "num", int(m.group(1)), None))
                l["used"] = True
            continue
        m = NUMLET.match(l["t"])
        if m:
            res[int(m.group(1))] = m.group(2)
            l["used"] = True
    # 2. pairs: the next lines below, in the same column, are the two answers
    for l, kind, a, b in marks:
        if kind != "pair":
            continue
        cand = [k for k in L if not k["used"] and k["y"] > l["y"] and k["y"] - l["y"] < 70 and l["x0"] - 5 <= k["x0"] <= l["x0"] + 80 and not HEAD.match(k["t"]) and not EITHER.match(k["t"]) and not NUM.match(k["t"])]
        cand.sort(key=lambda k: k["y"])
        ans = []
        for k in cand[: b - a + 1]:
            k["used"] = True
            ans.append(k["t"])
        if len(ans) == b - a + 1:
            for n in range(a, b + 1):
                res[n] = "/".join(ans)  # either order: each of the two questions accepts either answer
    # 3. single numbers: the text to the right on the same row, plus wrapped lines directly under it
    for l, kind, n, _ in marks:
        if kind != "num":
            continue
        row = [k for k in L if not k["used"] and abs(k["y"] - l["y"]) < 4.5 and 0 <= k["x0"] - l["x1"] < 90 and not HEAD.match(k["t"])]
        row.sort(key=lambda k: k["x0"])
        if not row:
            continue
        first = row[0]
        first["used"] = True
        parts = [first["t"]]
        last = first
        while True:
            nxt = [k for k in L if not k["used"] and not any(abs(m[0]["y"] - k["y"]) < 4.5 and m[0]["x0"] < k["x0"] for m in marks) and 0 < k["y"] - last["y"] < 14 and abs(k["x0"] - first["x0"]) < 4 and not HEAD.match(k["t"]) and not NUM.match(k["t"]) and not PAIR.match(k["t"]) and not EITHER.match(k["t"])]
            if not nxt:
                break
            last = min(nxt, key=lambda k: k["y"])
            last["used"] = True
            parts.append(last["t"])
        res[n] = " ".join(parts)
    return res


# The 2015 PDF text has stray spaces inside some words. These are fixed by hand.
FIX = {
    "preservat ion": "preservation", "dangero us": "dangerous", "genet ic traits": "genetic traits", "(insulati ng) fat": "(insulating) fat",
    "delive ries": "deliveries", "s ize": "size", "journa list": "journalist", "Stau nfirth": "Staunfirth", "informat ion": "information",
    "park ing": "parking", "wea lth": "wealth", "text ile(s)": "textile(s)", "mach ines": "machines", "loca l": "local", "light ing": "lighting",
    "Advert ising": "Advertising", "tech nology": "technology", "diseas e(s)": "disease(s)", "(unique) exped itions": "(unique) expeditions",
    "ownersh ip": "ownership", "car(-) sharing": "car(-)sharing",
    "1 / one year": "1 year / one year",
    "IN EITHER ORDER (BOTH REQUIRED FOR ONE MARK) leaves (and) bark": "leaves (and) bark",
}
TF = {"TRUE": "TRUE", "FALSE": "FALSE", "NOTGIVEN": "NOT GIVEN", "YES": "YES", "NO": "NO"}


def clean(a):
    a = re.sub(r"\s+", " ", a).strip()
    a = re.sub(r"\s+I\s+", " / ", a)  # the PDF prints "/" as a capital I in some keys
    a = re.sub(r"\(\s*([^)]*?)\s*\)", lambda m: "(" + m.group(1) + ")", a)
    a = FIX.get(a, a)
    squashed = re.sub(r"\s+", "", a).upper()
    return TF.get(squashed, a)


def run():
    res = {}
    for book, fn in BOOKS.items():
        path = os.path.join(SRC, fn)
        if not os.path.exists(path):
            print("missing", fn)
            continue
        doc = pymupdf.open(path)
        test, sec, started = None, None, False
        for pn in range(len(doc)):
            page = doc[pn]
            txt = page.get_text()
            if not started:
                if "answer keys" in txt and pn > 60:
                    started = True
                else:
                    continue
            if "Sample Writing answers" in txt:
                break
            for b in page.get_text("blocks"):
                t = b[4].strip().split("\n")[0].strip()
                m = re.match(r"^TEST\s+(\d)$", t)
                if m:
                    test, sec = int(m.group(1)), None
                if t == "LISTENING":
                    sec = "listening"
                if t == "READING":
                    sec = "reading"
            if test is None or sec is None:
                continue
            d = res.setdefault(f"{book}-{test}-{sec}", {})
            for n, a in parse_page(page).items():
                if 1 <= n <= 40 and n not in d:
                    d[n] = clean(a)
    if "15-4-reading" in res:  # Q7 and Q8: the two answers can be given in either order
        both = "leaves (and) bark/(its / huarango / the) trunk"
        res["15-4-reading"][7] = res["15-4-reading"][8] = both
    out = {k: {str(n): a for n, a in sorted(v.items())} for k, v in res.items()}
    os.makedirs("data", exist_ok=True)
    json.dump(out, open("data/keys.json", "w"), indent=1)
    for k, v in out.items():
        miss = [n for n in range(1, 41) if str(n) not in v]
        print(k, len(v), "missing:", miss)


if __name__ == "__main__":
    run()
