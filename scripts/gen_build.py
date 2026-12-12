"""Builds data/build-bank.json: many Task 1 charts/tables/maps/processes and Task 2 introductions.
Charts, tables and pies get their overview written FROM THE DATA, so the model answer always matches the picture.
Hand-written items use [[answer|wrong|wrong|why]] markup: the answer becomes the model text, and a blank in the cloze.
Run from the project folder:  python scripts/gen_build.py"""
import json, re

# ---------------------------------------------------------------- helpers
def parse(markup):
    blanks = []

    def sub(m):
        parts = m.group(1).split("|")
        blanks.append({"answer": parts[0], "options": [parts[0]] + parts[1:-1], "why": parts[-1]})
        return f"[[{len(blanks)}]]"

    cloze = re.sub(r"\[\[(.+?)\]\]", sub, markup)
    model = re.sub(r"\[\[(.+?)\]\]", lambda m: m.group(1).split("|")[0], markup)
    return model, cloze, blanks


def stage(name, kind, ask, markup, points, lo, hi):
    model, cloze, blanks = parse(markup)
    return {"name": name, "kind": kind, "ask": ask, "model": model, "points": points, "cloze": cloze, "blanks": blanks, "min": lo, "max": hi}


def names(xs):
    return xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + " and " + xs[-1]


def fmt(v):
    return str(int(v)) if float(v).is_integer() else str(v)


ASK_INTRO = "Write ONE sentence that says what it shows. Change the words of the question. Do not copy it."
ASK_OVER = "Write 2 sentences that give the BIG picture: the main trend or change, and the highest or biggest feature. No detailed numbers."
PTS_OVER = ["It starts with 'Overall,' so the examiner finds it at once.", "It gives the main trend, then the highest figure and the biggest change.", "There are no detailed numbers. Those go in the body paragraphs."]
NUMW = {3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight"}

UP = ("rose", ["rises", "raised", "The years are in the past, so use the past tense. 'raised' needs an object."])
DOWN = ("fell", ["falls", "has fell", "The years are in the past, so use the past tense: fell."])


def pattern(v):
    n, d = len(v), v[-1] - v[0]
    mx, mn = max(v), min(v)
    if 0 < v.index(mx) < n - 1 and mx > v[0] and mx > v[-1]:
        return "peak"
    if 0 < v.index(mn) < n - 1 and mn < v[0] and mn < v[-1]:
        return "dip"
    if abs(d) < 0.05 * max(abs(v[0]), 1e-9):
        return "flat"
    return "up" if d > 0 else "down"


VERB = {"up": "rose", "down": "fell", "peak": "rose and then fell", "dip": "fell and then recovered", "flat": "stayed almost the same"}


def verb_blank(p):
    if p == "up":
        return "[[rose|rises|raised|The years are in the past, so use the past tense. 'raised' needs an object.]]"
    if p == "down":
        return "[[fell|falls|has fell|The years are in the past, so use the past tense: fell.]]"
    return VERB[p]


def overview_trend(measure, series, noun, prep="in"):
    pats = {k: pattern(v) for k, v in series.items()}
    groups = {}
    for k, p in pats.items():
        groups.setdefault(p, []).append(k)
    order = sorted(groups.items(), key=lambda kv: -len(kv[1]))
    allc = len(series)
    if len(order) == 1:
        p, ks = order[0]
        return f"[[Overall|Firstly|In conclusion|'Overall' starts the overview. 'In conclusion' belongs to essays.]], {measure} {verb_blank(p)} {prep} all {NUMW.get(allc, allc)} {noun}"
    parts = []
    for i, (p, ks) in enumerate(order):
        if i == 0:
            parts.append(f"{verb_blank(p)} {prep} {names(ks)}")
        else:
            parts.append(f"{VERB[p]} {prep} {names(ks)}")
    return f"[[Overall|Firstly|In conclusion|'Overall' starts the overview. 'In conclusion' belongs to essays.]], {measure} {parts[0]}, whereas it " + ", whereas it ".join(parts[1:]) if len(parts) > 1 else ""


# ---------------------------------------------------------------- line graphs
LINES = [
    dict(id="line-electric", title="Line graph: household electricity", qs="the average amount of electricity used by households in four countries between 1990 and 2020", para="household electricity consumption", where="in four countries", measure="electricity use", noun="countries", unit="thousand kWh per household", years=[1990, 2000, 2010, 2020],
         series={"Canada": [12, 13, 12.5, 11.5], "France": [6, 7.5, 8.5, 9], "India": [1, 1.5, 3, 4.5], "Brazil": [2, 2.5, 3, 3.5]}),
    dict(id="line-tourists", title="Line graph: tourists on three islands", qs="the number of tourists who visited three islands between 2000 and 2020", para="the number of visitors to three islands", where="", measure="visitor numbers", noun="islands", unit="millions of tourists", years=[2000, 2005, 2010, 2015, 2020],
         series={"Island A": [1.2, 1.8, 2.5, 3.1, 3.4], "Island B": [0.8, 1.0, 1.1, 1.6, 2.9], "Island C": [2.0, 2.2, 1.9, 1.5, 1.1]}),
    dict(id="line-unemploy", title="Line graph: unemployment", qs="the unemployment rate in three countries between 2008 and 2020", para="the proportion of people without work", where="in three countries", measure="unemployment", noun="countries", unit="% of the workforce", years=[2008, 2011, 2014, 2017, 2020],
         series={"Spain": [11, 20, 24, 17, 14], "Poland": [7, 9, 9, 5, 3], "Chile": [8, 7, 7, 7, 11]}),
    dict(id="line-cars", title="Line graph: car ownership", qs="the number of cars per 1,000 people in four cities between 1980 and 2020", para="car ownership", where="in four cities", measure="car ownership", noun="cities", unit="cars per 1,000 people", years=[1980, 1990, 2000, 2010, 2020],
         series={"Houston": [620, 640, 660, 650, 640], "Berlin": [310, 380, 450, 480, 470], "Beijing": [10, 25, 60, 180, 330], "Lagos": [30, 45, 70, 85, 110]}),
    dict(id="line-water", title="Line graph: water use", qs="the amount of water used per person each day in three regions between 1960 and 2010", para="daily water consumption per person", where="in three regions", measure="water use", noun="regions", unit="litres per person per day", years=[1960, 1970, 1980, 1990, 2000, 2010],
         series={"North America": [250, 290, 330, 360, 350, 330], "Europe": [120, 150, 190, 210, 215, 205], "Asia": [40, 50, 60, 80, 105, 140]}),
    dict(id="line-coffee", title="Line graph: coffee and tea sales", qs="the sales of coffee and tea in one country between 2005 and 2020", para="how much coffee and tea was sold", where="in a single country", measure="sales", noun="drinks", prep="for", unit="millions of units sold", years=[2005, 2010, 2015, 2020],
         series={"Coffee": [40, 55, 80, 120], "Tea": [100, 95, 85, 70]}),
]


def line_item(s):
    ys = s["years"]
    series = s["series"]
    last = {k: v[-1] for k, v in series.items()}
    ks = list(series)
    H = max(last, key=last.get)
    always = all(max(series, key=lambda k: series[k][i]) == H for i in range(len(ys)))
    B = max(series, key=lambda k: abs(series[k][-1] - series[k][0]))
    d = series[B][-1] - series[B][0]
    word = "increase" if d > 0 else "decrease"
    when = "throughout the period" if always else f"in {ys[-1]}"
    s1 = overview_trend(s["measure"], series, s["noun"], s.get("prep", "in"))
    if H == B and d > 0:
        s2 = f"{H} had the [[highest|higher|high|Compare more than two: use the superlative (-est).]] figure {when} and also showed the [[biggest|bigger|big|Superlative again: biggest.]] {word}."
    else:
        s2 = f"{H} had the [[highest|higher|high|Compare more than two: use the superlative (-est).]] figure {when}, while {B} showed the [[biggest|bigger|big|Superlative again: biggest.]] {word}."
    where = (" " + s["where"]) if s["where"] else ""
    intro = f"The [[line|bar|pie|The picture has lines that change over time, so it is a line graph.]] graph [[compares|comparing|compare|'The graph' is singular, so the verb ends in -s.]] {s['para']}{where} [[between|during|since|Use 'between X and Y' for two years.]] {ys[0]} and {ys[-1]}."
    return {
        "id": s["id"], "title": s["title"],
        "question": f"The graph shows {s['qs']}. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        "visual": {"type": "line", "unit": s["unit"], "xKey": "year", "series": [{"key": k, "label": k, "color": c} for k, c in zip(ks, ["#1d4e9e", "#d7263d", "#2f7d5b", "#c98a00"])], "rows": [dict({"year": y}, **{k: series[k][i] for k in ks}) for i, y in enumerate(ys)]},
        "stages": [
            stage("Introduction", "t1intro", ASK_INTRO, intro, [f"The question said: '{s['qs']}'. The model changes it to '{s['para']}'.", "The verb changes (shows → compares / illustrates).", "Years and numbers stay exactly the same."], 18, 42),
            stage("Overview", "t1overview", ASK_OVER, s1 + ". " + s2, PTS_OVER, 25, 65),
        ],
    }


# ---------------------------------------------------------------- bar charts and tables (two years, many categories)
COMPARE = [
    dict(id="bar-transport", kind="bar", title="Bar chart: how people travel to work", qs="how people in one city travelled to work in 2000 and 2020, using five types of transport", para="the proportion of workers who used five ways of travelling to work in one city", measure="usage", noun="types of transport", cats=["Car", "Bus", "Train", "Bicycle", "Walking"], y=[2000, 2020], vals=[[55, 40], [20, 15], [10, 22], [5, 12], [10, 11]], unit="% of workers", tail=""),
    dict(id="bar-lang", kind="bar", title="Bar chart: foreign languages studied", qs="the number of students studying five foreign languages at a university in 2010 and 2020", para="the number of students learning five foreign languages at one university", measure="enrolment", noun="languages", cats=["Spanish", "French", "German", "Chinese", "Japanese"], y=[2010, 2020], vals=[[420, 510], [380, 300], [250, 180], [120, 340], [90, 160]], unit="students", tail=""),
    dict(id="bar-energy", kind="bar", title="Bar chart: energy sources", qs="the percentage of electricity produced from five sources in a country in 1995 and 2015", para="the share of electricity generated from five energy sources", measure="production", noun="energy sources", cats=["Coal", "Gas", "Nuclear", "Wind", "Solar"], y=[1995, 2015], vals=[[48, 20], [25, 30], [22, 24], [3, 17], [2, 9]], unit="% of electricity", tail=""),
    dict(id="bar-spend", kind="bar", title="Bar chart: students' spending", qs="the average weekly spending of university students on six items in 2005 and 2020", para="how much money university students spent each week on six items", measure="spending", noun="categories", cats=["Rent", "Food", "Books", "Travel", "Leisure", "Phone"], y=[2005, 2020], vals=[[90, 140], [45, 55], [25, 12], [20, 28], [30, 36], [6, 18]], unit="£ per week", tail=""),
    dict(id="table-pop", kind="table", title="Table: city populations", qs="the population of five cities in 1990 and 2020", para="the number of people living in five cities", measure="population", noun="cities", cats=["Lagos", "Dhaka", "Tokyo", "Paris", "Chicago"], y=[1990, 2020], vals=[[4.8, 15.4], [6.6, 21.0], [32.5, 37.4], [9.3, 11.1], [8.3, 8.9]], unit="millions", tail=""),
    dict(id="table-subj", kind="table", title="Table: university subjects", qs="the percentage of students choosing six subjects at a university in 2000 and 2020", para="the proportion of students who chose six university subjects", measure="popularity", noun="subjects", cats=["Computing", "Business", "Medicine", "Law", "History", "Languages"], y=[2000, 2020], vals=[[12, 28], [22, 25], [10, 14], [11, 9], [15, 8], [14, 6]], unit="% of students", tail=""),
    dict(id="table-tour", kind="table", title="Table: tourism income", qs="how much money five countries received from foreign visitors in 2005 and 2015", para="the income that five countries earned from tourism", measure="tourism income", noun="countries", cats=["Spain", "Thailand", "Mexico", "Egypt", "Greece"], y=[2005, 2015], vals=[[48, 60], [10, 49], [12, 17], [7, 6], [14, 15]], unit="billion US dollars", tail=""),
    dict(id="bar-recycle", kind="bar", title="Bar chart: household waste", qs="the amount of five types of household waste thrown away per person in 1990 and 2020", para="the quantity of five kinds of waste produced by each person", measure="waste", noun="kinds", cats=["Paper", "Plastic", "Glass", "Food", "Metal"], y=[1990, 2020], vals=[[85, 60], [20, 48], [30, 22], [95, 72], [14, 10]], unit="kg per person per year", tail=""),
]


def compare_item(s):
    cats, y1, y2 = s["cats"], s["y"][0], s["y"][1]
    v = {c: s["vals"][i] for i, c in enumerate(cats)}
    inc = [c for c in cats if v[c][1] > v[c][0]]
    dec = [c for c in cats if v[c][1] < v[c][0]]
    n = len(cats)
    maj_up = len(inc) >= len(dec)
    maj = inc if maj_up else dec
    big = max(maj, key=lambda c: abs(v[c][1] - v[c][0])) if maj else cats[0]
    word_i = "increase" if maj_up else "decrease"
    vb = verb_blank("up" if maj_up else "down")
    pre = "[[Overall|Firstly|In conclusion|'Overall' starts the overview. 'In conclusion' belongs to essays.]]"
    if len(maj) == n:
        s1 = f"{pre}, {s['measure']} {vb} for all {NUMW.get(n, n)} {s['noun']}"
    else:
        s1 = f"{pre}, {s['measure']} {vb} for {NUMW.get(len(maj), len(maj))} of the {NUMW.get(n, n)} {s['noun']}"
        rest = [c for c in cats if c not in maj and v[c][0] != v[c][1]]
        if rest:
            s1 += f", but {'fell' if maj_up else 'rose'} for {names(rest)}"
    s1 += f", with {big} showing the [[biggest|bigger|big|Compare several items: use the superlative (-est).]] {word_i}"
    t1, t2 = max(cats, key=lambda c: v[c][0]), max(cats, key=lambda c: v[c][1])
    if t1 == t2:
        s2 = f"{t1} had the [[highest|higher|high|Compare several items: superlative.]] figure in [[both|each|all|There are only two years, so 'both'.]] years."
    else:
        s2 = f"{t1} had the highest figure in {y1}, [[but|because|so|The idea changes between the two years, so use a contrast word: but.]] {t2} was the highest in {y2}."
    kindw = "bar chart" if s["kind"] == "bar" else "table"
    if s["kind"] == "bar":
        intro = f"The [[bar|line|pie|The data is in separate bars for each category, so it is a bar chart.]] chart [[illustrates|illustrate|illustrating|'The chart' is singular, so the verb ends in -s.]] {s['para']} in {y1} and {y2}."
        vis = {"type": "bar", "unit": s["unit"], "xKey": "cat", "series": [{"key": str(y1), "label": str(y1), "color": "#1d4e9e"}, {"key": str(y2), "label": str(y2), "color": "#d7263d"}], "rows": [{"cat": c, str(y1): v[c][0], str(y2): v[c][1]} for c in cats]}
    else:
        intro = f"The [[table|chart|graph|The picture is a table of numbers.]] [[gives|give|giving|'The table' is singular, so the verb ends in -s.]] information about {s['para']} in {y1} and {y2}."
        vis = {"type": "table", "caption": s["unit"], "head": ["", str(y1), str(y2)], "rows": [[c, fmt(v[c][0]), fmt(v[c][1])] for c in cats]}
    return {
        "id": s["id"], "title": s["title"],
        "question": f"The {kindw} shows {s['qs']}. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        "visual": vis,
        "stages": [
            stage("Introduction", "t1intro", ASK_INTRO, intro, [f"The question said: '{s['qs']}'. The model says it in new words: '{s['para']}'.", "Both years are kept exactly the same.", "One sentence only. No opinions."], 18, 42),
            stage("Overview", "t1overview", ASK_OVER, s1 + ". " + s2, PTS_OVER, 25, 65),
        ],
    }


# ---------------------------------------------------------------- pie charts (two years)
PIES = [
    dict(id="pie-energy", title="Pie charts: energy sources", qs="the sources of a country's electricity in 1990 and in 2020", para="electricity produced from five sources in one country", measure="share", y=[1990, 2020], cats=["Coal", "Gas", "Nuclear", "Renewables", "Oil"], vals=[[45, 25, 20, 5, 5], [15, 30, 20, 30, 5]]),
    dict(id="pie-time", title="Pie charts: how a teenager spends the day", qs="how a typical teenager spent a weekday in 2000 and in 2020", para="the day that a typical teenager spent on five activities", measure="share", y=[2000, 2020], cats=["School", "Sleep", "Screens", "Sport", "Other"], vals=[[30, 33, 12, 10, 15], [30, 29, 25, 6, 10]]),
    dict(id="pie-waste", title="Pie charts: how waste is treated", qs="the methods used to deal with household waste in a city in 2000 and in 2020", para="household waste dealt with by four methods in one city", measure="share", y=[2000, 2020], cats=["Landfill", "Recycling", "Burning", "Composting"], vals=[[60, 15, 20, 5], [25, 45, 15, 15]]),
    dict(id="pie-market", title="Pie charts: phone market", qs="the percentage of smartphone sales that five companies had in 2012 and in 2022", para="the smartphone market held by five companies", measure="share", y=[2012, 2022], cats=["Company A", "Company B", "Company C", "Company D", "Others"], vals=[[35, 30, 15, 10, 10], [30, 22, 25, 15, 8]]),
]


def pie_item(s):
    cats, y1, y2 = s["cats"], s["y"][0], s["y"][1]
    a, b = s["vals"]
    diff = {c: b[i] - a[i] for i, c in enumerate(cats)}
    inc = max(cats, key=lambda c: diff[c])
    dec = min(cats, key=lambda c: diff[c])
    same = [c for c in cats if diff[c] == 0]
    top1, top2 = cats[a.index(max(a))], cats[b.index(max(b))]
    s1 = f"[[Overall|Firstly|In conclusion|'Overall' starts the overview. 'In conclusion' belongs to essays.]], {inc} took a [[larger|largest|large|Compare two years: use the comparative (-er).]] share in {y2} than in {y1}, while the share of {dec} [[fell|falls|has fell|{y2} is in the past, so use the past tense.]] sharply."
    if len(same) == 1:
        s2 = f"The share of {same[0]} was the [[only|most|every|Only one category stayed the same.]] one that stayed the [[same|equal|similar|The fixed phrase is 'stayed the same'.]]."
    elif same:
        s2 = f"The shares of {names(same)} [[stayed|stay|were stayed|'stay' is not used in the passive: stayed.]] the [[same|equal|similar|The fixed phrase is 'stayed the same'.]]."
    elif top1 == top2:
        s2 = f"{top1} remained the [[largest|larger|large|Compare several categories: superlative.]] category in [[both|each|all|There are only two charts, so 'both'.]] years."
    else:
        s2 = f"{top1} was the largest category in {y1}, [[but|because|so|The idea changes between the two years: contrast.]] {top2} was the largest in {y2}."
    intro = f"The two [[pie|bar|line|The pictures are circles divided into slices.]] charts [[compare|compares|comparing|'The charts' is plural, so there is no -s.]] the [[proportion|quantity|number|A percentage chart shows a proportion (share).]] of {s['para']} in {y1} and {y2}."
    pies = [{"title": str(y), "slices": [{"name": c, "value": vals[i]} for i, c in enumerate(cats)]} for y, vals in zip(s["y"], s["vals"])]
    return {
        "id": s["id"], "title": s["title"],
        "question": f"The pie charts show {s['qs']}. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        "visual": {"type": "pie", "unit": "%", "pies": pies},
        "stages": [
            stage("Introduction", "t1intro", ASK_INTRO, intro, [f"The question said: '{s['qs']}'. The model says it in new words.", "'proportion' is a good word for percentages.", "Both years are named."], 18, 42),
            stage("Overview", "t1overview", ASK_OVER, s1 + " " + s2, PTS_OVER, 25, 65),
        ],
    }


# ---------------------------------------------------------------- maps and processes (hand-written)
def mp(id, title, question, maps, intro, over, ipoints, opoints):
    return {"id": id, "title": title, "question": question, "visual": {"type": "map", "maps": maps},
            "stages": [stage("Introduction", "t1intro", ASK_INTRO, intro, ipoints, 15, 42), stage("Overview", "t1overview", "Write 2 sentences: the main change, and what stayed the same. No small details.", over, opoints, 25, 65)]}


MAPS = [
    mp("map-school", "Map: a school campus", "The maps show a school campus in 2005 and in 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
       [{"title": "2005", "things": [
           {"x": 5, "y": 5, "w": 40, "h": 25, "label": "Main building", "kind": "school"}, {"x": 55, "y": 5, "w": 40, "h": 25, "label": "Playground", "kind": "field"},
           {"x": 5, "y": 40, "w": 40, "h": 25, "label": "Car park", "kind": "road"}, {"x": 55, "y": 40, "w": 40, "h": 25, "label": "Library", "kind": "house"}, {"x": 5, "y": 75, "w": 90, "h": 18, "label": "Football field", "kind": "park"}]},
        {"title": "2025", "things": [
           {"x": 5, "y": 5, "w": 40, "h": 25, "label": "Main building (extended)", "kind": "school"}, {"x": 55, "y": 5, "w": 40, "h": 25, "label": "Sports hall", "kind": "shop"},
           {"x": 5, "y": 40, "w": 40, "h": 25, "label": "Garden", "kind": "park"}, {"x": 55, "y": 40, "w": 40, "h": 25, "label": "Library + cafe", "kind": "house"}, {"x": 5, "y": 75, "w": 90, "h": 18, "label": "Car park", "kind": "road"}]}],
       "The two maps [[show|shows|showing|'The maps' is plural, so no -s.]] how a school campus [[changed|change|changing|The years are 2005 and 2025, so use the past tense: changed.]] between 2005 and 2025.",
       "Overall, the campus became [[larger|largest|large|Compare two years: comparative.]] and more modern, as the playground was [[replaced|replace|replacing|Passive with 'was': was replaced.]] by a sports hall and the car park moved to the bottom of the site. The main building and the library [[remained|remains|were remained|Past tense, no passive: remained.]] in the same places.",
       ["'show how … changed' is a very useful pattern for maps.", "Both years are named."], ["Names the biggest changes (new sports hall, car park moved).", "Names what stayed the same (main building, library).", "Uses the passive: was replaced."]),
    mp("map-town", "Map: a town centre", "The maps show a town centre in 1995 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
       [{"title": "1995", "things": [
           {"x": 5, "y": 8, "w": 35, "h": 30, "label": "Open market", "kind": "park"}, {"x": 50, "y": 8, "w": 45, "h": 30, "label": "Cinema", "kind": "school"},
           {"x": 0, "y": 45, "w": 100, "h": 8, "label": "High street (traffic)", "kind": "road"}, {"x": 5, "y": 60, "w": 40, "h": 30, "label": "Houses", "kind": "house"}, {"x": 55, "y": 60, "w": 40, "h": 30, "label": "Bus station", "kind": "road"}]},
        {"title": "Today", "things": [
           {"x": 5, "y": 8, "w": 35, "h": 30, "label": "Shopping centre", "kind": "shop"}, {"x": 50, "y": 8, "w": 45, "h": 30, "label": "Cinema (still open)", "kind": "school"},
           {"x": 0, "y": 45, "w": 100, "h": 8, "label": "High street (pedestrians only)", "kind": "park"}, {"x": 5, "y": 60, "w": 40, "h": 30, "label": "Apartments", "kind": "house"}, {"x": 55, "y": 60, "w": 40, "h": 30, "label": "Car park", "kind": "road"}]}],
       "The two maps [[illustrate|illustrates|illustrating|'The two maps' is plural, so no -s.]] the changes [[that|what|who|'that' joins a clause to the noun 'changes'.]] took place in a town centre between 1995 and the present day.",
       "Overall, the town centre became more [[modern|modernise|modernly|After 'more' use an adjective.]] and easier for pedestrians. The open market was [[replaced|replace|replacing|Passive: was replaced.]] by a shopping centre and the high street was closed to traffic, while the cinema [[stayed|stay|was stayed|'stay' is not passive: stayed.]] in the same place.",
       ["'the changes that took place' is a flexible opening for any map question.", "'the present day' replaces 'today'."], ["Main changes first, then what did not change.", "Verbs: became, was replaced, was closed, stayed."]),
    mp("map-island", "Map: an island resort", "The maps show an island in 2000 and in 2020, after a tourist resort was built. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
       [{"title": "2000", "things": [
           {"x": 0, "y": 0, "w": 100, "h": 12, "label": "Sea", "kind": "water"}, {"x": 8, "y": 20, "w": 30, "h": 22, "label": "Fishing village", "kind": "house"},
           {"x": 45, "y": 20, "w": 47, "h": 40, "label": "Forest", "kind": "park"}, {"x": 8, "y": 50, "w": 30, "h": 14, "label": "Beach", "kind": "field"}, {"x": 0, "y": 85, "w": 100, "h": 12, "label": "Sea", "kind": "water"}]},
        {"title": "2020", "things": [
           {"x": 0, "y": 0, "w": 100, "h": 12, "label": "Sea + jetty", "kind": "water"}, {"x": 8, "y": 20, "w": 30, "h": 22, "label": "Fishing village", "kind": "house"},
           {"x": 45, "y": 20, "w": 47, "h": 40, "label": "Hotel + golf course", "kind": "shop"}, {"x": 8, "y": 50, "w": 30, "h": 14, "label": "Beach + restaurants", "kind": "field"}, {"x": 0, "y": 85, "w": 100, "h": 12, "label": "Sea + port", "kind": "water"}]}],
       "The maps [[illustrate|illustrates|illustrating|'The maps' is plural: no -s.]] how an island [[developed|develop|developing|2000 and 2020 are past years, so use the past tense.]] into a tourist resort between 2000 and 2020.",
       "Overall, the island became much more [[developed|develop|developing|After 'more' use an adjective: developed.]] for tourism. Part of the forest was [[cleared|clear|clearing|Passive: was cleared.]] to make room for a hotel and a golf course, and new facilities were built along the coast, but the fishing village [[remained|remains|remaining|Past tense: remained.]] unchanged.",
       ["'developed into a tourist resort' says the main idea in one phrase.", "The question gives the reason (a resort was built)."], ["Main change: more developed for tourism.", "Gives two examples (hotel/golf, coast facilities).", "Says what did not change: the village."]),
]

PROCESSES = [
    dict(id="proc-choc", title="Process: making chocolate", q="how chocolate is made from cocoa beans", para="chocolate is produced from cocoa beans", steps=["Cocoa pods are picked from the trees", "Beans are removed and left to ferment", "Beans are dried in the sun", "Beans are roasted and crushed into paste", "Sugar and milk are added to the paste", "The mixture is heated, cooled and moulded into bars"], start="the picking of cocoa pods", end="the moulding of the finished bars"),
    dict(id="proc-hydro", title="Process: hydroelectric power", q="how electricity is produced in a hydroelectric power station", para="a hydroelectric power station generates electricity", steps=["A dam holds back water in a reservoir", "Water is released through a pipe", "The flowing water turns a turbine", "The turbine drives a generator", "The generator produces electricity", "Cables carry the electricity to homes and factories"], start="the storage of water behind a dam", end="the delivery of electricity along cables"),
    dict(id="proc-brick", title="Process: making bricks", q="how bricks are made", para="clay is turned into bricks", steps=["Clay is dug from the ground", "The clay is crushed and mixed with water", "The mixture is pressed into moulds", "The shapes are dried in air", "The bricks are baked in a very hot oven", "The finished bricks are cooled and delivered"], start="the digging of clay", end="the cooling and delivery of the bricks"),
    dict(id="proc-water", title="Process: the water cycle", q="the water cycle in nature", para="water moves between the sea, the air and the land", steps=["The sun heats water in the sea", "Water evaporates and rises as vapour", "The vapour cools and forms clouds", "Rain or snow falls on the land", "Water flows through rivers back to the sea"], start="the heating of sea water by the sun", end="the return of the water to the sea"),
]


def proc_item(s):
    n = len(s["steps"])
    intro = f"The diagram [[illustrates|illustrate|illustrated|'The diagram' is singular: illustrates.]] the process [[by|on|for|The fixed phrase is 'the process by which'.]] which {s['para']}."
    over = f"Overall, there are [[{NUMW[n]}|{NUMW.get(n+1, 'nine')}|{NUMW.get(n-1, 'three')}|Count the stages in the picture: there are {NUMW[n]}.]] [[stages|stage|steps of|With a number above one, use the plural: stages.]] in the process, [[beginning|begin|begins|After a comma use -ing: beginning with.]] with {s['start']} and [[ending|end|ends|Same pattern: ending with.]] with {s['end']}."
    return {"id": s["id"], "title": s["title"], "question": f"The diagram shows {s['q']}. Summarise the information by selecting and reporting the main features.",
            "visual": {"type": "process", "steps": s["steps"]},
            "stages": [stage("Introduction", "t1intro", ASK_INTRO, intro, ["'the process by which' is a useful phrase for every process diagram.", "Process pictures use the passive voice (is made, are heated)."], 15, 42),
                       stage("Overview", "t1overview", "Write 1 or 2 sentences: how many stages there are, where it starts and where it ends.", over, ["Says how many stages.", "Says the start and the end, using 'beginning with … and ending with …'.", "Does not describe the middle steps. Those go in the body."], 20, 60)]}


# ---------------------------------------------------------------- Task 2 introductions
def t2(id, title, kind, q, markup, points):
    ask = {
        "opinion": "Write the introduction: 1) the topic in your own words, 2) your opinion (agree / disagree / partly). No examples yet.",
        "discussion": "Write the introduction: 1) the topic in your own words, 2) say you will discuss both views AND give your own opinion.",
        "problem": "Write the introduction: 1) the topic in your own words, 2) say what the essay will do (explain causes/problems, then suggest solutions).",
        "twopart": "Write the introduction: 1) the topic in your own words, 2) a short answer to BOTH questions.",
        "advantages": "Write the introduction: 1) the topic in your own words, 2) say which side is stronger (or that you will cover both).",
    }[kind]
    return {"id": id, "title": title, "kind": {"opinion": "Agree or disagree", "discussion": "Discuss both views", "problem": "Problems and solutions", "twopart": "Two direct questions", "advantages": "Advantages and disadvantages"}[kind],
            "question": q, "stages": [stage("Introduction", "t2intro", ask, markup, points, 30, 80)]}


T2 = [
    ("opinion", "uniform", "Opinion: school uniform", "Some people think that all school students should wear a uniform. To what extent do you agree or disagree?",
     "It is [[often|ever|hardly|'It is often said that…' is a common opening.]] argued that all students should wear a school uniform. [[Personally|Personal|Person|An adverb introduces your opinion.]], I strongly agree, because uniforms reduce social pressure and [[promote|promotes|promoting|The subject 'uniforms' is plural, so the verb has no -s.]] equality."),
    ("opinion", "homework", "Opinion: homework", "Some people believe that schools should not give homework to young children. To what extent do you agree or disagree?",
     "Many parents [[claim|claims|claiming|'Many parents' is plural: no -s.]] that primary school children should not be given homework. I [[partly|part|party|'partly agree' means you agree with some of the view.]] agree with this view, [[although|because|so|You will give both sides, so use a contrast word: although.]] a small amount of practice can still help children to build good habits."),
    ("opinion", "zoos", "Opinion: zoos", "Some people think that zoos should be closed because it is cruel to keep wild animals in cages. To what extent do you agree or disagree?",
     "It is [[widely|wide|widen|An adverb before 'believed': widely believed.]] believed that keeping wild animals in zoos is cruel. However, I [[disagree|disagreement|disagreeing|After 'I' we need a verb.]] with this view, as well-run zoos protect endangered species and teach the public about nature."),
    ("opinion", "museums", "Opinion: free museums", "Some people think that museums and galleries should be free for everyone. To what extent do you agree or disagree?",
     "A [[growing|grow|grown up|'a growing number of / a growing debate' is a fixed pattern.]] debate surrounds whether museums and galleries should be free to enter. I [[firmly|firm|firmness|An adverb before the verb 'believe'.]] believe that free entry is [[beneficial|benefit|benefiting|After 'is' use an adjective.]] because it makes culture available to everyone."),
    ("opinion", "university", "Opinion: university for all", "Some people think that everyone should have the chance to go to university. Do you agree or disagree?",
     "Higher education has become [[increasingly|increasing|increase|An adverb before the adjective 'important'.]] important in the modern world. In my opinion, university should [[be|being|been|After 'should' use the base verb.]] open to everyone who wants to study, although it is not the right path for every student."),
    ("opinion", "arts", "Opinion: art lessons", "Some people think that creative subjects such as music and art are as important as science at school. To what extent do you agree or disagree?",
     "People often [[debate|debates|debating|'People' is plural: no -s.]] whether creative subjects deserve the same attention as science. I agree to a [[large|big|much|The fixed phrase is 'to a large extent'.]] extent, because creativity is essential for problem-solving in every career."),
    ("discussion", "nuclear", "Discussion: nuclear or renewable power", "Some people think that governments should build nuclear power stations, while others believe they should invest only in renewable energy. Discuss both views and give your opinion.",
     "There is [[ongoing|ongoing to|ongoingly|An adjective before the noun 'debate'.]] debate about how governments should produce electricity. This essay will [[discuss|discussing|discussed|After 'will' use the base verb.]] both views, but I believe that renewable energy is the safer long-term choice."),
    ("discussion", "homeschool", "Discussion: home or school", "Some people believe children should be educated at home, while others think they should go to school. Discuss both views and give your own opinion.",
     "People hold [[different|difference|differently|An adjective before the noun 'views'.]] views on whether children learn best at home or at school. While home education has some benefits, I [[believe|believes|believing|After 'I' use the base form.]] that schools offer a better all-round education."),
    ("discussion", "shopping", "Discussion: online or in-store shopping", "Some people prefer to shop online, while others prefer to visit shops. Discuss both views and give your opinion.",
     "Shopping habits have [[changed|change|changing|'have + past participle': have changed.]] greatly in recent years. [[Although|Despite|Because|'Although' + a full clause.]] buying online is convenient, I believe that visiting real shops is still the better experience for most people."),
    ("discussion", "prison", "Discussion: punishment or rehabilitation", "Some people think that criminals should be punished harshly, while others believe the aim should be to help them change. Discuss both views and give your opinion.",
     "Opinions [[differ|differs|differing|'Opinions' is plural: no -s.]] about how society should deal with people who break the law. This essay will look at both views, and I will argue that [[rehabilitation|rehabilitate|rehabilitating|After 'that' we need a noun: rehabilitation.]] is more effective in the long term."),
    ("discussion", "animal", "Discussion: animal testing", "Some people think animals should be used to test new medicines, while others think it is wrong. Discuss both views and give your own opinion.",
     "The use of animals in medical research is a [[controversial|controversy|controversially|An adjective before the noun 'issue'.]] issue. Although it can save human lives, I believe that it should be [[replaced|replace|replacing|Passive after 'should be': replaced.]] by other methods wherever possible."),
    ("discussion", "space", "Discussion: space or poverty", "Some people think that governments should spend money on space exploration, while others think the money should be used to reduce poverty. Discuss both views and give your opinion.",
     "There is a [[strong|strongly|strength|An adjective before the noun 'disagreement'.]] disagreement over how governments should spend public money. Both sides have a point, but I believe that tackling poverty should be the [[priority|prior|priorly|After 'the' use a noun.]]."),
    ("problem", "traffic", "Problem and solution: traffic jams", "Traffic congestion is a serious problem in many cities. What are the causes, and what can be done to solve it?",
     "Traffic congestion is a [[serious|seriously|seriousness|An adjective before the noun 'problem'.]] problem in many cities today. This essay will explain the main causes and [[suggest|suggests|suggesting|After 'will … and' use the base verb.]] some practical solutions."),
    ("problem", "plastic", "Problem and solution: plastic waste", "Plastic waste is damaging the environment. What are the causes of this problem, and what can be done about it?",
     "Plastic pollution has become a [[major|majority|mainly|An adjective before 'concern'.]] environmental concern. This essay will look at why so much plastic is [[produced|produce|producing|Passive: is produced.]] and what governments and individuals can do about it."),
    ("problem", "lonely", "Problem and solution: loneliness", "Many older people live alone and feel lonely. What problems does this cause, and how can they be solved?",
     "[[Loneliness|Lonely|Alone|After the opening, a noun is needed as the subject.]] among older people is a growing social problem. This essay will explain the effects on their health and suggest ways in which communities [[can|are|have|After 'which' + subject, 'can' + base verb.]] help."),
    ("problem", "noise", "Problem and solution: noise pollution", "Noise pollution is a problem in many cities. What causes it, and what can be done to reduce it?",
     "Noise pollution affects the [[quality|qualify|qualities of|After 'the' use a singular noun: the quality of life.]] of life in many large cities. This essay will outline the main sources of noise and propose some [[effective|effect|effectively|An adjective before the noun 'measures'.]] measures."),
    ("problem", "water", "Problem and solution: water shortage", "Many regions of the world suffer from a lack of fresh water. What are the causes, and what can be done?",
     "A [[shortage|short|shortly|After 'a' we need a noun: shortage.]] of clean water is a problem for millions of people worldwide. This essay will [[identify|identifies|identified|After 'will' use the base verb.]] the main causes and suggest ways to protect water supplies."),
    ("problem", "youth", "Problem and solution: young people without jobs", "In many countries, young people find it hard to get a job. Why is this, and what can be done?",
     "Youth unemployment is a [[widespread|widely|width|An adjective before the noun 'problem'.]] problem in many countries. This essay will explain why young people struggle to find work and [[recommend|recommends|recommending|After 'will … and' use the base verb.]] some solutions."),
    ("twopart", "cities", "Two-part: moving to cities", "More and more people are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
     "In recent years, a [[growing|grow|grown|'a growing number of' is a fixed phrase.]] number of people have moved to cities. This is mainly because of better job opportunities, and I believe that it is a [[mixed|mix|mixing|An adjective before 'development'.]] development."),
    ("twopart", "social", "Two-part: teenagers and social media", "Teenagers spend a lot of time on social media. Why do they do this? Is it a good or bad thing?",
     "Many teenagers now spend several hours a day on social media. This is mostly [[because|because of|due|'because' is followed by a clause: because they want to stay in touch.]] they want to stay in touch with friends, and I think it has both positive and negative effects."),
    ("twopart", "face", "Two-part: less face-to-face talk", "People now communicate less face to face than in the past. What are the reasons? Is this a positive or negative trend?",
     "People today [[communicate|communicates|communicating|'People' is plural: no -s.]] less in person than they did in the past. The main reason is the spread of mobile technology, and in my view this is a mostly negative trend."),
    ("twopart", "volunteer", "Two-part: volunteering", "Fewer people are volunteering to help in their communities. Why is this? How can more people be encouraged to volunteer?",
     "In many places, [[fewer|less|few|'people' can be counted, so use 'fewer'.]] people give their time to help their community. This is largely due to busy working lives, and I believe it can be [[reversed|reverse|reversing|Passive after 'can be': reversed.]] if employers and schools encourage volunteering."),
    ("twopart", "hours", "Two-part: longer working hours", "In some countries, people are working longer hours. Why is this happening? What effect does it have on families?",
     "People in some countries now work [[longer|long|longest|Comparing now with the past: longer.]] hours than before. This is mainly because of rising living costs, and in my opinion it has a [[negative|negatively|negate|An adjective before 'effect'.]] effect on family life."),
    ("twopart", "lang", "Two-part: learning languages", "Fewer students are choosing to study foreign languages. Why is this? Is it a problem?",
     "Fewer students are choosing to study foreign languages [[at|in|on|'at school/university' is the usual phrase.]] school. This is partly because English is widely spoken, but I believe it is a [[problem|problems|problematically|After 'a' use a singular noun.]] because it limits cultural understanding."),
    ("advantages", "abroad", "Advantages and disadvantages: studying abroad", "More students now choose to study abroad. Do the advantages of this outweigh the disadvantages?",
     "Studying abroad has become [[increasingly|increasing|increase|An adverb before the adjective 'popular'.]] popular among young people. Although it has some drawbacks, I believe that the [[advantages|advantage|advantaged|After 'the' we need a plural noun.]] outweigh the disadvantages."),
    ("advantages", "tourism", "Advantages and disadvantages: tourism growth", "International tourism has grown rapidly. Do the advantages outweigh the disadvantages?",
     "International tourism has [[expanded|expand|expanding|'has + past participle': has expanded.]] rapidly over the past few decades. While it brings economic benefits, I believe that the damage to the environment [[outweighs|outweigh|outweighing|The subject 'the damage' is singular: outweighs.]] these gains."),
    ("advantages", "online", "Advantages and disadvantages: online learning", "More and more students are taking courses online instead of in classrooms. Do the advantages outweigh the disadvantages?",
     "Online learning is becoming a popular [[alternative|alternate|alternatively|After 'a popular' use a noun: alternative.]] to classroom education. Although it lacks personal contact, I believe that its flexibility makes it a worthwhile option for most students."),
    ("advantages", "ai", "Advantages and disadvantages: automation at work", "Many jobs are now done by machines and artificial intelligence. Do the advantages of this development outweigh the disadvantages?",
     "More and more tasks are now [[carried|carry|carrying|'carried out' is the phrase: are now carried out.]] out by machines and artificial intelligence. While this [[raises|raise|rise|The subject 'this' is singular: raises.]] concerns about job losses, I believe that the benefits are greater."),
    ("advantages", "bigcity", "Advantages and disadvantages: big cities", "Some people prefer to live in big cities. Do the advantages of living in a big city outweigh the disadvantages?",
     "Many people choose to [[live|living|lived|After 'to' use the base verb.]] in large cities. Although city life can be expensive and stressful, I believe that the opportunities for work and education [[outweigh|outweighs|outweighing|The subject 'the opportunities' is plural: no -s.]] these drawbacks."),
    ("advantages", "cashless", "Advantages and disadvantages: a cashless society", "Some countries are moving towards a society without cash. Do the advantages outweigh the disadvantages?",
     "An increasing number of countries are [[moving|move|moved|'are + -ing': are moving.]] towards a cashless society. Although it raises privacy concerns, I believe that the [[convenience|convenient|conveniently|After 'the' use a noun.]] and security of digital payment make it a positive change."),
]

bank = {
    "t1": [line_item(s) for s in LINES] + [compare_item(s) for s in COMPARE] + [pie_item(s) for s in PIES] + MAPS + [proc_item(s) for s in PROCESSES],
    "t2": [t2(f"t2-{k[1]}", k[2], k[0], k[3], k[4], ["Sentence 1 puts the topic in new words. It does not copy the question.", "Sentence 2 gives your answer clearly. The examiner must know your position.", "No examples yet. They go in the body paragraphs."]) for k in T2],
}
json.dump(bank, open("data/build-bank.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("task1:", len(bank["t1"]), "task2:", len(bank["t2"]))
for it in bank["t1"][:1] + bank["t1"][6:7] + bank["t1"][14:15]:
    for st in it["stages"]:
        print(it["id"], st["name"], "|", st["model"])
