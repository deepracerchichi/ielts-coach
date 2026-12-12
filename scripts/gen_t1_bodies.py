"""Adds "Body paragraph 1" and "Body paragraph 2" stages to every Task 1 example (data/build-bank.json -> "t1extra").
Charts, tables and pies are written FROM THE DATA, so the figures in the model always match the picture.
Maps and the base bar chart are hand-written. [[answer|wrong|wrong|why]] marks a blank.
Run from the project folder AFTER scripts/gen_build.py and scripts/gen_t2_bodies.py:  python scripts/gen_t1_bodies.py"""
import json, re, math


def parse(markup):
    blanks = []

    def sub(m):
        p = m.group(1).split("|")
        blanks.append({"answer": p[0], "options": [p[0]] + p[1:-1], "why": p[-1]})
        return f"[[{len(blanks)}]]"

    cloze = re.sub(r"\[\[(.+?)\]\]", sub, markup)
    model = re.sub(r"\[\[(.+?)\]\]", lambda m: m.group(1).split("|")[0], markup)
    return model, cloze, blanks


def st(n, ask, markup, points, lo=40, hi=120):
    model, cloze, blanks = parse(markup)
    wc = len(model.split())
    lo, hi = min(lo, round(wc * 0.9)), max(hi, wc * 2 + 20)
    return {"name": f"Body paragraph {n}", "kind": "t1body", "ask": ask, "model": model, "points": points, "cloze": cloze, "blanks": blanks, "min": lo, "max": hi}


def names(xs):
    return xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + " and " + xs[-1]


def num(v):
    return str(int(v)) if float(v).is_integer() else str(v)


def sentence(s):
    return s[0].upper() + s[1:]


# ---- blanks
ROSE = "[[rose|rises|raised|The years are in the past, so use the past tense. 'raised' needs an object.]]"
FELL = "[[fell|falls|has fell|The years are in the past, so use the past tense: fell.]]"
FROM = "[[from|since|between|We say 'rose from X to Y'.]]"
TO = "[[to|at|until|We say 'rose from X to Y'.]]"
SIM = "[[Similarly|However|Because|The next item changed in the same way, so use 'Similarly'.]]"
CON = "[[In contrast|Similarly|As a result|The next item went the other way, so use 'In contrast'.]]"
WHER = "[[whereas|because|so|'whereas' contrasts the highest and the lowest.]]"
BEFORE = "[[before|during|between|'before' shows the order: first one thing, later another.]]"
STAY = "[[stayed|stay|staying|The years are in the past, so use the past tense: stayed.]]"
PLAIN = {"up": ["increased", "went up", "grew"], "down": ["decreased", "dropped", "declined"]}

PTS_NUM = ["It gives exact figures, with the unit and the year: 'from X in 2000 to Y in 2020'.", "It groups similar items together, so the paragraph has one clear topic.", "Linking words (similarly, in contrast, whereas) join the sentences. There are no opinions."]


# ---- units: (prefix, suffix, say-in-lead)
U = {
    "line": ("", "%", ""), "bar": ("", " hours", ""), "pie": ("", "%", ""), "table": ("", "%", ""),
    "line-electric": ("", " thousand kWh", ""), "line-tourists": ("", " million", ""), "line-unemploy": ("", "%", ""),
    "line-cars": ("", "", " cars per 1,000 people"), "line-water": ("", " litres", ""), "line-coffee": ("", " million", ""),
    "bar-transport": ("", "%", ""), "bar-lang": ("", " students", ""), "bar-energy": ("", "%", ""), "bar-spend": ("£", "", ""), "bar-recycle": ("", " kg", ""),
    "table-pop": ("", " million", ""), "table-subj": ("", "%", ""), "table-tour": ("$", " billion", ""),
}


def V(v, u, last=True):
    pre, suf, _ = u
    s = pre + num(v)
    return s + suf if (last or suf == "%") else s


# ---- pair data (two years): bar, table, pie
def pair_bodies(ents, p1, p2, u):
    """ents = [(name, v1, v2)]"""
    d = lambda e: "up" if e[2] > e[1] else "down" if e[2] < e[1] else "same"
    ch = lambda e: abs(e[2] - e[1])
    ups = sorted([e for e in ents if d(e) == "up"], key=lambda e: -ch(e))
    downs = sorted([e for e in ents if d(e) == "down"], key=lambda e: -ch(e))
    same = [e for e in ents if d(e) == "same"]
    if ups and (downs or same):
        g1, g2 = ups, downs + same
    elif downs and same:
        g1, g2 = downs, same
    else:
        allg = ups or downs
        k = math.ceil(len(allg) / 2)
        g1, g2 = allg[:k], allg[k:]
    top = max(ents, key=lambda e: e[2])
    low = min(ents, key=lambda e: e[2])

    def para(group, closing):
        out = []
        for i, e in enumerate(group):
            n, a, b = e[0], e[1], e[2]
            k = d(e)
            span = f"{FROM} {V(a, u, False)} in {p1} {TO} {V(b, u)} in {p2}"
            if i == 0:
                if k == "same":
                    out.append(f"{n} {STAY} the same at {V(a, u)} in both years")
                else:
                    out.append(f"{n} {ROSE if k == 'up' else FELL} {span}")
            elif i == 1:
                link = SIM if d(group[0]) == k else CON
                if k == "same":
                    out.append(f"{link}, {n} stayed at {V(a, u)} in both years")
                else:
                    out.append(f"{link}, {n} {PLAIN[k][0]} from {V(a, u, False)} to {V(b, u)}")
            else:
                if k == "same":
                    out.append(f"{n} also stayed at {V(a, u)}")
                else:
                    out.append(f"{n} {PLAIN[k][i % 3]} from {V(a, u, False)} to {V(b, u)}")
        text = ". ".join(sentence(x) if j == 0 else x[0].upper() + x[1:] if x[:2] != "[[" else x for j, x in enumerate(out)) + "."
        if len(group) == 1 and d(group[0]) != "same" and len([e for e in ents if d(e) == d(group[0])]) == 1:
            text += f" This was the only {'increase' if d(group[0]) == 'up' else 'decrease'}."
        if closing:
            text += f" In {p2}, {top[0]} was the highest figure at {V(top[2], u)}, {WHER} {low[0]} was the lowest at {V(low[2], u)}."
        return text

    return (para(g1, False), g1, para(g2, True), g2)


# ---- line graphs (several years)
def pat(v):
    n, dd = len(v), v[-1] - v[0]
    mx, mn = max(v), min(v)
    if 0 < v.index(mx) < n - 1 and mx > v[0] and mx > v[-1]:
        return "peak"
    if 0 < v.index(mn) < n - 1 and mn < v[0] and mn < v[-1]:
        return "dip"
    if abs(dd) < 0.05 * max(abs(v[0]), 1e-9):
        return "flat"
    return "up" if dd > 0 else "down"


def line_bodies(ys, series, u):
    ents = sorted(series.items(), key=lambda kv: -kv[1][-1])
    k = math.ceil(len(ents) / 2)
    g1, g2 = ents[:k], ents[k:]
    top, low = ents[0], ents[-1]

    def one(n, v, first, link):
        p = pat(v)
        y0, yn = ys[0], ys[-1]
        a, b = V(v[0], u, False), V(v[-1], u)
        if p == "up" or p == "down":
            vb = (ROSE if p == "up" else FELL) if first else PLAIN[p][0]
            body = f"{n} {vb} {FROM if first else 'from'} {a} in {y0} {TO if first else 'to'} {b} in {yn}"
        elif p == "peak":
            i = v.index(max(v))
            vb = ROSE if first else "increased"
            body = f"{n} {vb} {FROM if first else 'from'} {a} in {y0} {TO if first else 'to'} a peak of {V(max(v), u)} in {ys[i]}, {BEFORE if first else 'before'} falling to {b} in {yn}"
        elif p == "dip":
            i = v.index(min(v))
            vb = FELL if first else "decreased"
            body = f"{n} {vb} {FROM if first else 'from'} {a} in {y0} {TO if first else 'to'} a low of {V(min(v), u)} in {ys[i]}, {BEFORE if first else 'before'} recovering to {b} in {yn}"
        else:
            body = f"{n} {STAY if first else 'stayed'} almost the same, at around {b}"
        return (link + ", " if link else "") + body

    def para(group, closing):
        out = []
        for i, (n, v) in enumerate(group):
            link = ""
            if i == 1:
                link = SIM if pat(group[0][1]) == pat(v) else CON
            out.append(one(n, v, i < 2, link))
        text = ". ".join(x if x[:2] == "[[" else x[0].upper() + x[1:] for x in out) + "."
        if closing:
            text += f" By {ys[-1]}, {top[0]} was the highest at {V(top[1][-1], u)}, {WHER} {low[0]} was the lowest at {V(low[1][-1], u)}."
        return text

    return para(g1, False), [n for n, _ in g1], para(g2, True), [n for n, _ in g2]


# ---- processes
SEQ1 = ["[[First|Finally|Meanwhile|The first stage starts the process, so use 'First'.]]", "[[Then|Before|Previously|'Then' shows the next stage.]]", "[[After that|Before that|At first|'After that' continues the order.]]"]
SEQ2 = ["[[Next|Previously|At first|'Next' moves to the following stage.]]", "[[Following this|Before this|Instead|'Following this' continues the order.]]", "[[Finally|First|Meanwhile|The last stage needs 'Finally'.]]"]


def proc_bodies(steps):
    k = math.ceil(len(steps) / 2)
    a, b = steps[:k], steps[k:]
    low = lambda s: s[0].lower() + s[1:]
    t1 = " ".join(f"{SEQ1[i]}, {low(s)}." if i else f"{SEQ1[0]}, {low(s)}." for i, s in enumerate(a[:3]))
    seq2 = SEQ2[-len(b):] if len(b) < 3 else SEQ2
    t2 = " ".join(f"{seq2[i]}, {low(s)}." for i, s in enumerate(b[:3]))
    return t1, a, t2, b


PTS_PROC = ["Each stage starts with a sequencing word (first, then, after that, next, finally).", "The sentences use the passive (is dried, are removed) because the people are not important.", "It follows the order of the diagram and says nothing that is not in it."]


# ---- hand-written maps and the base bar chart
HAND = {
    "map": (
        "The most noticeable change took place in the [[north-west|north-east|south-west|The farm fields were at the top left of the map, so they were in the north-west.]] of the village, where the farm fields were [[replaced|replace|replacing|Passive, past tense: were replaced.]] by a new housing estate. In addition, a supermarket was built to the east of the school, on the land where the houses had stood.",
        "In the south-east, the woodland was [[converted|convert|converting|Passive, past tense: was converted.]] into a park, and a bridge was built across the river. [[However|For example|Therefore|The idea changes: these things did not change.]], the main road stayed the same, and the school remained in its position, although it became bigger.",
    ),
    "map-school": (
        "The main building stayed in the north-west of the campus, but it was [[extended|extend|extending|Passive, past tense: was extended.]] by 2025. In the north-east, the playground was [[replaced|replace|replacing|Passive, past tense: was replaced.]] by a new sports hall, and a cafe was [[added|add|adding|Passive, past tense: was added.]] to the library in the east.",
        "The car park, which was in the west of the campus in 2005, moved to the [[south|north|east|The football field was at the bottom of the map, so the car park is now in the south.]], where the football field used to be. The old car park area became a garden. [[As a result|For example|However|The new car park took the place of the field, so the field is gone.]], there is no longer a football field on the site.",
    ),
    "map-town": (
        "The biggest change was in the north-west of the town centre, where the open market was [[replaced|replace|replacing|Passive, past tense: was replaced.]] by a shopping centre. The cinema, in the north-east, [[stayed|stay|staying|The change happened in the past, so use the past tense.]] in the same place and is still open today.",
        "The high street, which ran across the middle of the map, was [[closed|close|closing|Passive, past tense: was closed.]] to traffic and is now only for pedestrians. In the south, the houses were replaced by apartments, [[while|because|so|'while' joins two different changes.]] the bus station became a car park.",
    ),
    "map-island": (
        "In 2000, most of the east of the island was covered by forest. By 2020, part of this forest had been [[cleared|clear|clearing|Passive, past perfect: had been cleared.]], and a hotel and a golf course had been [[built|build|building|Passive, past perfect: had been built.]] in the same area.",
        "Along the coast, new facilities appeared. A jetty was built in the north, a port was constructed in the south, and restaurants were opened on the beach in the west. [[However|Therefore|For example|The idea changes: the village is the one thing that did not change.]], the fishing village stayed exactly the same.",
    ),
    "bar": (
        "In the youngest group (16 to 24), men exercised for 4.5 hours a week, [[compared with|compare with|comparing to|We say 'compared with' to put two figures side by side.]] 3.6 hours for women. Both figures [[fell|fall|falls|The data is in the past, so use the past tense.]] in the 25 to 34 group, [[to|at|until|We say 'fell to' a new figure.]] 3.8 hours for men and 3.1 hours for women.",
        "The gap between men and women became smaller with age. Among people aged 35 to 44, the figures were [[almost|most|much|'almost the same' means very close.]] the same (3.0 and 2.8 hours). [[However|Therefore|For example|The pattern changes: now women are ahead.]], in the two oldest groups women exercised slightly [[more|most|much|Compare two groups: 'more … than'.]] than men, with 2.4 hours against 2.2 hours for those aged 55 and over.",
    ),
}
PTS_HAND = {
    "bar": ["It starts with the youngest group and compares men with women using exact figures.", "The second paragraph shows how the gap closes, then reverses (However).", "'compared with', 'almost the same' and 'slightly more than' are useful comparing phrases."],
    "map": ["Each sentence says WHAT changed, WHERE (north-west, south-east) and uses the passive: was replaced, was built.", "Paragraph 1 gives the biggest changes. Paragraph 2 gives the smaller changes and what stayed the same.", "Direction words (north, east, in the same place) help the reader find each change on the map."],
}

BASE = {
    "line": dict(kind="line", ys=[2000, 2005, 2010, 2015, 2020], series={"Country A": [20, 45, 70, 88, 95], "Country B": [5, 15, 35, 62, 85], "Country C": [10, 12, 20, 30, 38]}),
    "table": dict(kind="pair", p=("2005", "2015"), ents=[("Germany", 48, 66), ("Brazil", 12, 35), ("Canada", 22, 28), ("Japan", 20, 20)]),
    "pie": dict(kind="pair", p=("1990", "2020"), ents=[("Food", 35, 20), ("Housing", 25, 35), ("Transport", 15, 15), ("Leisure", 10, 20), ("Other", 15, 10)]),
    "process": dict(kind="proc", steps=["Used paper is collected", "Paper is sorted by type", "Paper is mixed with water and chemicals to make pulp", "Ink is removed from the pulp", "Pulp is pressed and dried into sheets", "Sheets are rolled and cut"]),
}


def build(item_id, spec):
    if spec["kind"] == "line":
        t1, g1, t2, g2 = line_bodies(spec["ys"], spec["series"], U.get(item_id) or U[item_id.split("-")[0]])
        ask = "Write about {} with exact figures: the start, the end and any turning point. Add the year each time."
        pts = PTS_NUM
    elif spec["kind"] == "pair":
        t1, g1, t2, g2 = pair_bodies(spec["ents"], spec["p"][0], spec["p"][1], U.get(item_id) or U[item_id.split("-")[0]])
        ask = "Write about {} with exact figures and both years. Compare them; give no opinions."
        pts = PTS_NUM
    else:
        t1, g1, t2, g2 = proc_bodies(spec["steps"])
        ask = "Describe stages {} in order. Start each stage with a sequencing word."
        pts = PTS_PROC
    if spec["kind"] == "proc":
        k = len(g1)
        a1, a2 = ask.format(f"1 to {k}"), ask.format(f"{k + 1} to {k + len(g2)}")
    else:
        a1, a2 = ask.format(names([g[0] for g in g1])), ask.format(names([g[0] for g in g2]))
    return [st(1, a1, t1, pts), st(2, a2, t2, pts)]


bank = json.load(open("data/build-bank.json", encoding="utf-8"))
extra = {}

# Base examples (defined in data/build.ts)
for iid, spec in BASE.items():
    extra[iid] = build(iid, spec)
for iid in ("map", "bar"):
    b1, b2 = HAND[iid]
    pts = PTS_HAND["map" if iid == "map" else "bar"]
    extra[iid] = [
        st(1, "Write about the biggest changes (or the youngest group). Give exact figures or places." if iid == "bar" else "Write about the biggest changes: what was replaced or built, and where.", b1, pts),
        st(2, "Write about the smaller changes, and say what stayed the same." if iid == "map" else "Write about the older groups and how the gap between men and women changes.", b2, pts),
    ]

# Bank examples
for x in bank["t1"]:
    iid, v = x["id"], x["visual"]
    if v["type"] == "line":
        ys = [r["year"] for r in v["rows"]]
        series = {s["key"]: [r[s["key"]] for r in v["rows"]] for s in v["series"]}
        spec = dict(kind="line", ys=ys, series=series)
    elif v["type"] == "bar":
        k1, k2 = [s["key"] for s in v["series"]]
        spec = dict(kind="pair", p=(k1, k2), ents=[(r["cat"], r[k1], r[k2]) for r in v["rows"]])
    elif v["type"] == "table":
        spec = dict(kind="pair", p=(v["head"][1], v["head"][2]), ents=[(r[0], float(r[1]), float(r[2])) for r in v["rows"]])
    elif v["type"] == "pie":
        a, b = v["pies"]
        bv = {s["name"]: s["value"] for s in b["slices"]}
        spec = dict(kind="pair", p=(a["title"], b["title"]), ents=[(s["name"], s["value"], bv[s["name"]]) for s in a["slices"]])
    elif v["type"] == "process":
        spec = dict(kind="proc", steps=v["steps"])
    else:
        b1, b2 = HAND[iid]
        extra[iid] = [
            st(1, "Write about the biggest changes: what was replaced or built, and where.", b1, PTS_HAND["map"]),
            st(2, "Write about the smaller changes, and say what stayed the same.", b2, PTS_HAND["map"]),
        ]
        continue
    extra[iid] = build(iid, spec)

bank["t1extra"] = extra
json.dump(bank, open("data/build-bank.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
need = [x["id"] for x in bank["t1"]] + list(BASE) + ["map", "bar"]
print("covered:", len(extra), "missing:", [i for i in need if i not in extra])
