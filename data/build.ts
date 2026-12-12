import bank from "./build-bank.json";

// "Build a paragraph": see a chart, map or question, then write the first paragraph, or fill in the blanks.
// All charts, data and sentences are original and written for this app.

export type Blank = { answer: string; options: string[]; why: string };
export type Stage = {
  name: string; // e.g. "Introduction"
  ask: string; // what to write
  model: string; // a model paragraph
  points: string[]; // why the model works
  cloze: string; // text with [[1]] [[2]] gaps
  blanks: Blank[];
  kind: "t1intro" | "t1overview" | "t1body" | "t2intro" | "t2body" | "t2conc";
  min: number; // suggested word range
  max: number;
};

export type Visual =
  | { type: "line" | "bar"; unit: string; xKey: string; series: { key: string; label: string; color: string }[]; rows: Record<string, number | string>[] }
  | { type: "pie"; unit: string; pies: { title: string; slices: { name: string; value: number }[] }[] }
  | { type: "table"; caption: string; head: string[]; rows: (string | number)[][] }
  | { type: "map"; maps: { title: string; things: { x: number; y: number; w: number; h: number; label: string; kind: "water" | "field" | "house" | "shop" | "school" | "road" | "park" }[] }[] }
  | { type: "process"; steps: string[] };

export type Task1Item = { id: string; title: string; question: string; visual: Visual; stages: Stage[] };
export type Task2Item = { id: string; title: string; kind: string; question: string; stages: Stage[] };

const o = (answer: string, wrong: string[], why: string): Blank => ({ answer, options: [answer, ...wrong], why });

const BASE_T1: Task1Item[] = [
  {
    id: "line",
    title: "Line graph: internet access",
    question: "The graph shows the percentage of households with internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      type: "line", unit: "% of households", xKey: "year",
      series: [{ key: "A", label: "Country A", color: "#1d4e9e" }, { key: "B", label: "Country B", color: "#d7263d" }, { key: "C", label: "Country C", color: "#2f7d5b" }],
      rows: [{ year: 2000, A: 20, B: 5, C: 10 }, { year: 2005, A: 45, B: 15, C: 12 }, { year: 2010, A: 70, B: 35, C: 20 }, { year: 2015, A: 88, B: 62, C: 30 }, { year: 2020, A: 95, B: 85, C: 38 }],
    },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 18, max: 40,
        ask: "Write ONE sentence that says what the graph shows. Change the words of the question. Do not copy it.",
        model: "The line graph compares the proportion of households that had internet access in three countries over a twenty-year period, from 2000 to 2020.",
        points: ["'percentage' became 'proportion', and 'in three countries' stays because it is data.", "'compares' is a good verb. 'illustrates' and 'shows' also work.", "The years stay the same. Never change numbers or dates."],
        cloze: "The [[1]] graph [[2]] the [[3]] of households with internet access in three countries [[4]] 2000 and 2020.",
        blanks: [
          o("line", ["pie", "table"], "The picture has lines that change over years, so it is a line graph."),
          o("compares", ["comparing", "compare"], "A full sentence needs a verb. 'The graph' is singular, so: compares."),
          o("proportion", ["number", "quantity"], "The data is a percentage, so 'proportion' (or 'percentage') is correct. 'number' is for things you can count."),
          o("between", ["during", "since"], "Use 'between X and Y' for two years."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 25, max: 60,
        ask: "Write 2 sentences that give the BIG picture: the main trend, and the highest or biggest change. No detailed numbers.",
        model: "Overall, internet access rose in all three countries, and Country A had the highest level throughout, while Country B showed the fastest growth.",
        points: ["It starts with 'Overall,' so the examiner finds it at once.", "It names three key features: the trend (rose), the highest line, and the fastest growth.", "There are no numbers. Numbers go in the body paragraphs."],
        cloze: "[[1]], internet access [[2]] in all three countries. Country A had the [[3]] level throughout, while Country B showed the [[4]] growth.",
        blanks: [
          o("Overall", ["Firstly", "In conclusion"], "The overview starts with 'Overall'. 'In conclusion' belongs to essays."),
          o("rose", ["will rise", "rising"], "The dates are in the past, so use the past tense."),
          o("highest", ["higher", "high"], "Compare three countries: use the superlative (-est)."),
          o("fastest", ["faster", "fast"], "Again three countries, so the superlative."),
        ],
      },
    ],
  },
  {
    id: "bar",
    title: "Bar chart: exercise and age",
    question: "The chart shows the average number of hours per week that men and women of different ages spend on exercise. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      type: "bar", unit: "hours per week", xKey: "age",
      series: [{ key: "Men", label: "Men", color: "#1d4e9e" }, { key: "Women", label: "Women", color: "#d7263d" }],
      rows: [{ age: "16–24", Men: 4.5, Women: 3.6 }, { age: "25–34", Men: 3.8, Women: 3.1 }, { age: "35–44", Men: 3.0, Women: 2.8 }, { age: "45–54", Men: 2.5, Women: 2.6 }, { age: "55+", Men: 2.2, Women: 2.4 }],
    },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 18, max: 40,
        ask: "Write ONE sentence that says what the chart shows. Use your own words.",
        model: "The bar chart illustrates how many hours men and women of five different age groups spend exercising each week.",
        points: ["'average number of hours per week' became 'how many hours … each week'.", "'of different ages' became 'of five different age groups'. This adds a little detail without opinions.", "'illustrates' replaces 'shows'."],
        cloze: "The bar chart [[1]] how many hours men and women of five [[2]] age groups spend [[3]] each week.",
        blanks: [
          o("illustrates", ["illustrate", "illustrating"], "'The chart' is singular, so the verb ends in -s."),
          o("different", ["difference", "differently"], "You need an adjective before 'age groups'."),
          o("exercising", ["exercise", "to exercised"], "'spend (time) + -ing' is the correct pattern."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 25, max: 60,
        ask: "Write 2 sentences: the main trend for both groups, and one clear comparison. No detailed numbers.",
        model: "Overall, the time spent on exercise falls with age for both men and women. Men exercised more than women in the younger age groups, but the gap disappears among people aged 45 and over.",
        points: ["First sentence = the main trend (falls with age).", "Second sentence = the key comparison, with 'but' to show the change.", "No figures. Good overview."],
        cloze: "Overall, the time spent on exercise [[1]] with age for both men and women. Men exercised [[2]] than women in the younger groups, [[3]] the gap [[4]] among people aged 45 and over.",
        blanks: [
          o("falls", ["fall", "fell down"], "'The time' is singular, so 'falls'. A general trend can use present simple."),
          o("more", ["most", "much"], "Compare two groups: 'more … than'."),
          o("but", ["because", "so"], "The idea changes (men more → no gap). 'but' shows the contrast."),
          o("disappears", ["disappearing", "is disappear"], "A verb is needed: 'the gap disappears'."),
        ],
      },
    ],
  },
  {
    id: "pie",
    title: "Two pie charts: household spending",
    question: "The pie charts show how an average household spent its income in 1990 and in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      type: "pie", unit: "% of income",
      pies: [
        { title: "1990", slices: [{ name: "Food", value: 35 }, { name: "Housing", value: 25 }, { name: "Transport", value: 15 }, { name: "Leisure", value: 10 }, { name: "Other", value: 15 }] },
        { title: "2020", slices: [{ name: "Food", value: 20 }, { name: "Housing", value: 35 }, { name: "Transport", value: 15 }, { name: "Leisure", value: 20 }, { name: "Other", value: 10 }] },
      ],
    },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 18, max: 40,
        ask: "Write ONE sentence that says what the two charts show. Use your own words.",
        model: "The two pie charts compare the proportion of household income spent on five categories in 1990 and in 2020.",
        points: ["'how an average household spent its income' became 'the proportion of household income spent on five categories'.", "Both years are named so the reader knows it is a comparison.", "One sentence, no opinions."],
        cloze: "The two pie charts [[1]] the [[2]] of household income spent [[3]] five categories in 1990 and in 2020.",
        blanks: [
          o("compare", ["compares", "comparing"], "'The charts' is plural, so no -s."),
          o("proportion", ["quantity", "amount of"], "Percentages show a proportion (share)."),
          o("on", ["in", "to"], "We spend money ON something."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 25, max: 60,
        ask: "Write 2 sentences about the biggest changes and the one thing that stayed the same.",
        model: "Overall, housing and leisure took a larger share of income in 2020, while the share spent on food fell sharply. Spending on transport was the only category that stayed the same.",
        points: ["Names the two things that rose and the one that fell sharply.", "Second sentence gives the exception (transport). Examiners like to see this.", "No numbers."],
        cloze: "Overall, housing and leisure took a [[1]] share of income in 2020, while the share spent on food [[2]] sharply. Spending on transport was the [[3]] category that stayed the [[4]].",
        blanks: [
          o("larger", ["largest", "large"], "Compare two years: 'larger' (comparative)."),
          o("fell", ["falls", "has fell"], "2020 is in the past, so use the past tense."),
          o("only", ["most", "every"], "Only one category stayed the same."),
          o("same", ["equal", "similar one"], "'stay the same' is the fixed phrase."),
        ],
      },
    ],
  },
  {
    id: "table",
    title: "Table: recycling rates",
    question: "The table shows the percentage of household waste that was recycled in four countries in 2005 and 2015. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      type: "table", caption: "Household waste recycled (%)", head: ["Country", "2005", "2015"],
      rows: [["Germany", 48, 66], ["Brazil", 12, 35], ["Canada", 22, 28], ["Japan", 20, 20]],
    },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 18, max: 40,
        ask: "Write ONE sentence that says what the table shows.",
        model: "The table gives information about the proportion of household waste that was recycled in four countries in 2005 and 2015.",
        points: ["'percentage of household waste that was recycled' became 'proportion of household waste that was recycled'.", "'gives information about' is a safe verb phrase for tables.", "Both years kept exactly."],
        cloze: "The table [[1]] information about the [[2]] of household waste that was recycled in four countries [[3]] 2005 and 2015.",
        blanks: [
          o("gives", ["give", "giving"], "'The table' is singular: gives."),
          o("proportion", ["number", "total"], "The figures are percentages, so 'proportion' fits."),
          o("in", ["at", "between"], "Two single years named with 'and': 'in 2005 and 2015'."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 25, max: 60,
        ask: "Write 2 sentences: the general trend, the highest country, and one exception.",
        model: "Overall, recycling rates rose in three of the four countries, with Brazil showing the biggest increase, while Germany recycled the most in both years. Japan's figure did not change.",
        points: ["Trend: rose in three of four.", "Two key features: biggest increase (Brazil) and highest overall (Germany).", "The exception (Japan) is mentioned. No exact numbers."],
        cloze: "Overall, recycling rates [[1]] in three of the four countries, with Brazil showing the [[2]] increase. Germany recycled the most in [[3]] years, [[4]] Japan's figure did not change.",
        blanks: [
          o("rose", ["rises", "raised"], "'Rise' has no object, and the years are past: rose. ('raised' needs an object.)"),
          o("biggest", ["bigger", "big"], "Compare four countries: superlative."),
          o("both", ["each", "all"], "There are only two years, so 'both'."),
          o("while", ["because", "so"], "'while' contrasts two facts."),
        ],
      },
    ],
  },
  {
    id: "map",
    title: "Map: a village changes",
    question: "The maps show how a village changed between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      type: "map",
      maps: [
        { title: "2000", things: [
          { x: 0, y: 55, w: 100, h: 8, label: "River", kind: "water" },
          { x: 5, y: 8, w: 40, h: 36, label: "Farm fields", kind: "field" },
          { x: 55, y: 10, w: 16, h: 14, label: "School", kind: "school" },
          { x: 76, y: 10, w: 20, h: 14, label: "Houses", kind: "house" },
          { x: 55, y: 30, w: 41, h: 6, label: "Main road", kind: "road" },
          { x: 55, y: 70, w: 40, h: 24, label: "Woodland", kind: "park" },
        ] },
        { title: "2020", things: [
          { x: 0, y: 55, w: 100, h: 8, label: "River + bridge", kind: "water" },
          { x: 5, y: 8, w: 40, h: 36, label: "New housing estate", kind: "house" },
          { x: 55, y: 10, w: 16, h: 14, label: "School (bigger)", kind: "school" },
          { x: 76, y: 10, w: 20, h: 14, label: "Supermarket", kind: "shop" },
          { x: 55, y: 30, w: 41, h: 6, label: "Main road", kind: "road" },
          { x: 55, y: 70, w: 40, h: 24, label: "Park", kind: "park" },
        ] },
      ],
    },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 18, max: 40,
        ask: "Write ONE sentence that says what the maps show. Use your own words.",
        model: "The two maps illustrate the changes that took place in a village between 2000 and 2020.",
        points: ["'how a village changed' became 'the changes that took place in a village'.", "'took place' is a good way to say 'happened'.", "Both years are named."],
        cloze: "The two maps [[1]] the [[2]] that took place in a village [[3]] 2000 and 2020.",
        blanks: [
          o("illustrate", ["illustrates", "illustrating"], "'The two maps' is plural, so no -s."),
          o("changes", ["change", "changing"], "After 'the', and with 'that took place', use the noun 'changes'."),
          o("between", ["since", "until"], "Use 'between X and Y'."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 25, max: 60,
        ask: "Write 2 sentences: the main change (what was built, what was lost) and what stayed the same.",
        model: "Overall, the village became much more developed, as farmland was replaced by housing and a supermarket appeared. However, the school, the main road and the river remained in the same places.",
        points: ["Names the main change (more development).", "Gives the reason: farmland replaced by housing; new shop.", "Names what did NOT change, using 'However'."],
        cloze: "Overall, the village became much more [[1]], as farmland was [[2]] by housing and a supermarket [[3]]. However, the school, the main road and the river [[4]] in the same places.",
        blanks: [
          o("developed", ["develop", "developing"], "After 'more', use an adjective: more developed."),
          o("replaced", ["replace", "replacing"], "Passive: was replaced (the land did not replace anything)."),
          o("appeared", ["was appeared", "appearing"], "'appear' is not used in the passive. Past simple: appeared."),
          o("remained", ["remains", "were remained"], "Past tense, no passive: remained."),
        ],
      },
    ],
  },
  {
    id: "process",
    title: "Process: recycling paper",
    question: "The diagram shows the process by which used paper is recycled into new paper. Summarise the information by selecting and reporting the main features.",
    visual: { type: "process", steps: ["Used paper is collected", "Paper is sorted by type", "Paper is mixed with water and chemicals to make pulp", "Ink is removed from the pulp", "Pulp is pressed and dried into sheets", "Sheets are rolled and cut"] },
    stages: [
      {
        name: "Introduction", kind: "t1intro", min: 15, max: 40,
        ask: "Write ONE sentence that says what the diagram shows.",
        model: "The diagram illustrates the process by which used paper is recycled to produce new paper.",
        points: ["'shows' became 'illustrates'. 'recycled into new paper' became 'recycled to produce new paper'.", "'the process by which' is a useful phrase for every process diagram.", "Process diagrams use the passive (is recycled)."],
        cloze: "The diagram [[1]] the process [[2]] which used paper is recycled to [[3]] new paper.",
        blanks: [
          o("illustrates", ["illustrate", "illustrated"], "'The diagram' is singular, present simple: illustrates."),
          o("by", ["on", "for"], "The fixed phrase is 'the process by which'."),
          o("produce", ["produced", "producing"], "'to' + base verb: to produce."),
        ],
      },
      {
        name: "Overview", kind: "t1overview", min: 20, max: 55,
        ask: "Write 1 or 2 sentences: how many stages, where it starts and where it ends.",
        model: "Overall, there are six stages in the process, beginning with the collection of used paper and ending with the rolling and cutting of the finished sheets.",
        points: ["Says how many stages (six).", "Says the start and the end, using 'beginning with … and ending with …'.", "No details of the middle stages: those go in the body."],
        cloze: "Overall, there are six [[1]] in the process, [[2]] with the collection of used paper and [[3]] with the rolling and cutting of the finished sheets.",
        blanks: [
          o("stages", ["stage", "step"], "'six' needs a plural noun: stages."),
          o("beginning", ["begin", "begins"], "After a comma, use -ing: beginning with."),
          o("ending", ["end", "ends"], "Same pattern: ending with."),
        ],
      },
    ],
  },
];

const t2 = (id: string, title: string, kind: string, question: string, model: string, points: string[], cloze: string, blanks: Blank[]): Task2Item => ({
  id, title, kind, question,
  stages: [{ name: "Introduction", kind: "t2intro", min: 30, max: 75, ask: "Write the introduction: 1) the topic in your own words, 2) your answer to the question. Do not give examples yet.", model, points, cloze, blanks }],
});

const BASE_T2: Task2Item[] = [
  t2("opinion", "Opinion: school and money", "Agree or disagree",
    "Some people think that schools should teach students how to manage money. To what extent do you agree or disagree?",
    "These days, a growing number of people believe that students should learn about personal finance at school. I strongly agree with this view, because it prepares young people for adult life and helps them avoid debt.",
    ["Sentence 1 repeats the question in new words (a growing number of people believe = some people think).", "Sentence 2 gives a clear answer: 'I strongly agree', plus two short reasons.", "No examples yet. Those go in the body."],
    "These days, a [[1]] number of people believe that students should learn about personal finance at school. I [[2]] agree with this view, [[3]] it prepares young people for adult life.",
    [o("growing", ["grow", "grown up"], "'a growing number of' is a fixed phrase."), o("strongly", ["strong", "strength"], "An adverb is needed before the verb 'agree'."), o("because", ["so", "although"], "The second part gives the REASON for agreeing.")]),
  t2("discussion", "Discussion: public transport or cars", "Discuss both views",
    "Some people think that governments should spend money on public transport, while others believe building more roads is better. Discuss both views and give your own opinion.",
    "People disagree about whether governments should invest in public transport or in new roads. While both options have advantages, I believe that improving public transport is the better choice.",
    ["Sentence 1 shows both views in new words.", "Sentence 2 says you will discuss both, and gives your opinion clearly.", "'While both options have advantages' shows balance. This is what the question asks for."],
    "People [[1]] about whether governments should invest in public transport or in new roads. [[2]] both options have advantages, I believe that improving public transport is the [[3]] choice.",
    [o("disagree", ["agree", "disagreeing"], "The introduction says opinions are different."), o("While", ["Because", "So"], "'While' shows contrast: both have advantages, BUT I prefer one."), o("better", ["best", "good"], "Two options, so the comparative: better.")]),
  t2("problem", "Problem and solution: obesity", "Problems and solutions",
    "In many countries, more and more people are overweight. What are the causes of this problem, and what can be done to solve it?",
    "Obesity is becoming a serious concern in many countries around the world. This essay will explain the main causes of this trend and suggest some practical solutions.",
    ["Sentence 1 puts the topic in new words (becoming a serious concern).", "Sentence 2 tells the reader the plan: causes, then solutions. This matches the question exactly.", "'practical solutions' is a useful phrase."],
    "Obesity is becoming a [[1]] concern in many countries around the world. This essay will [[2]] the main causes of this trend and [[3]] some practical solutions.",
    [o("serious", ["seriously", "seriousness"], "An adjective goes before the noun 'concern'."), o("explain", ["explaining", "explained"], "After 'will', use the base verb."), o("suggest", ["suggests", "suggesting"], "After 'and' we repeat the base verb form (will … suggest).")]),
  t2("twopart", "Two-part question: reading less", "Two direct questions",
    "Fewer young people today read books for pleasure. Why do you think this is happening? Is this a positive or negative development?",
    "In recent years, fewer young people have been reading books in their free time. This is mainly due to the rise of digital entertainment, and I believe it is a negative trend.",
    ["Sentence 1 repeats the topic: 'fewer young people today read' became 'fewer young people have been reading … in recent years'.", "Sentence 2 answers BOTH questions: why (digital entertainment) and positive or negative (negative).", "Both parts of the question are answered in the introduction."],
    "In recent years, [[1]] young people have been reading books in their free time. This is [[2]] due to the rise of digital entertainment, and I believe it is a [[3]] trend.",
    [o("fewer", ["less", "little"], "'young people' can be counted, so 'fewer'."), o("mainly", ["main", "mostly of"], "An adverb: 'mainly due to'."), o("negative", ["negatively", "negate"], "An adjective before 'trend'.")]),
  t2("advantages", "Advantages and disadvantages: remote work", "Advantages and disadvantages",
    "More and more people are working from home instead of in an office. Do the advantages of this outweigh the disadvantages?",
    "Working from home has become increasingly common in recent years. Although it has some drawbacks, I believe that the benefits outweigh the disadvantages.",
    ["Sentence 1 puts the topic in new words (become increasingly common).", "Sentence 2 answers 'do the advantages outweigh?' with a clear YES: 'the benefits outweigh'.", "'drawbacks' and 'benefits' are good synonyms for disadvantages and advantages."],
    "Working from home has become [[1]] common in recent years. [[2]] it has some drawbacks, I believe that the [[3]] outweigh the disadvantages.",
    [o("increasingly", ["increasing", "increase"], "An adverb before the adjective 'common'."), o("Although", ["Despite", "But"], "'Although' + a full clause (it has some drawbacks)."), o("benefits", ["benefit", "beneficial"], "A plural noun: the benefits outweigh.")]),
];

// More examples, written by scripts/gen_build.py: many charts, tables, maps, processes and essay questions.
// Body paragraphs 1 and 2 are added to every Task 1 introduction and overview (scripts/gen_t1_bodies.py).
const EXTRA_T1 = (bank as unknown as { t1extra: Record<string, Stage[]> }).t1extra ?? {};
export const BUILD_T1: Task1Item[] = [...BASE_T1, ...(bank.t1 as unknown as Task1Item[])].map((x) => ({ ...x, stages: [...x.stages, ...(EXTRA_T1[x.id] ?? [])] }));
// Body paragraphs and conclusions are added to every Task 2 introduction (scripts/gen_t2_bodies.py).
const EXTRA = (bank as unknown as { t2extra: Record<string, Stage[]> }).t2extra ?? {};
export const BUILD_T2: Task2Item[] = [...BASE_T2, ...(bank.t2 as unknown as Task2Item[])].map((x) => ({ ...x, stages: [...x.stages, ...(EXTRA[x.id] ?? [])] }));
