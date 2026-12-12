// Original model answers written for this app. The task data is invented for practice.
// Each part of an answer can carry a short note that explains WHY it works (simple English on purpose).

export type Tag = "intro" | "position" | "overview" | "idea" | "detail" | "example" | "link" | "vocab" | "grammar" | "conclusion" | "answer" | "reason" | "extend";
export type Seg = { t: string; tag?: Tag; note?: string };
export type Model = {
  id: string;
  title: string;
  question: string;
  band: string;
  // Data shown with the question (Task 1 only)
  chart?: { type: "line" | "bar"; unit: string; xKey: string; series: { key: string; label: string; color: string }[]; rows: Record<string, number | string>[] };
  lists?: { title: string; items: string[] }[];
  paragraphs: Seg[][];
  takeaways: string[];
};

const s = (t: string, tag?: Tag, note?: string): Seg => ({ t, tag, note });

export const TAGS: Record<Tag, { label: string; cls: string }> = {
  intro: { label: "Introduction", cls: "bg-sky-200/70" },
  position: { label: "Your position", cls: "bg-indigo-200/70" },
  overview: { label: "Overview", cls: "bg-rose-200/70" },
  idea: { label: "Main idea", cls: "bg-emerald-200/70" },
  detail: { label: "Data / detail", cls: "bg-lime-200/80" },
  example: { label: "Example", cls: "bg-orange-200/80" },
  link: { label: "Linking", cls: "bg-amber-200/90" },
  vocab: { label: "Good vocabulary", cls: "bg-fuchsia-200/70" },
  grammar: { label: "Complex grammar", cls: "bg-teal-200/70" },
  conclusion: { label: "Conclusion", cls: "bg-cyan-200/70" },
  answer: { label: "Direct answer", cls: "bg-emerald-200/70" },
  reason: { label: "Reason", cls: "bg-indigo-200/70" },
  extend: { label: "Extension", cls: "bg-orange-200/80" },
};

/* ---------------------------------------------------------------- Writing Task 1 */

export const TASK1: Model[] = [
  {
    id: "t1-line",
    title: "Line graph",
    question: "The graph shows the percentage of households with internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    band: "About band 7.5–8",
    chart: {
      type: "line", unit: "% of households", xKey: "year",
      series: [{ key: "A", label: "Country A", color: "#1d4e9e" }, { key: "B", label: "Country B", color: "#d7263d" }, { key: "C", label: "Country C", color: "#2f7d5b" }],
      rows: [{ year: 2000, A: 20, B: 5, C: 10 }, { year: 2005, A: 45, B: 15, C: 12 }, { year: 2010, A: 70, B: 35, C: 20 }, { year: 2015, A: 88, B: 62, C: 30 }, { year: 2020, A: 95, B: 85, C: 38 }],
    },
    paragraphs: [
      [s("The line graph compares the percentage of households with internet access in three countries over a twenty-year period, from 2000 to 2020.", "intro", "Paraphrase the title. 'compares' is the verb. 'percentage of households' says what is measured. 'over a twenty-year period' says the time. Do not copy words from the question.")],
      [
        s("Overall, internet access increased in all three countries,", "overview", "'Overall' tells the examiner: this is the overview. Start with the main trend. Everything went up.") ,
        s(" but the rise was much greater in Country A and Country B than in Country C.", "overview", "Second key feature, a comparison. No numbers here. Numbers go in the detail paragraphs."),
        s(" Country A had the highest figure throughout, while Country B showed the fastest growth.", "overview", "Two more key features: the highest line, and the biggest change. A good overview has 2 to 4 key features."),
      ],
      [
        s("In 2000, Country A already had the highest figure, at 20%,", "detail", "Start with the first year. Write the number with its unit. 'at 20%' uses the right preposition for a value."),
        s(" followed by Country C at 10% and Country B at just 5%.", "vocab", "'followed by' is a clear way to rank things. 'just' shows the number is small."),
        s(" Over the next decade, Country A's figure rose steeply to 70% in 2010,", "vocab", "verb + adverb + 'to' + number. Use 'to' for the new level."),
        s(" and the rate of growth then slowed, reaching 95% by 2020.", "grammar", "'reaching 95%' is a participle phrase. It joins two ideas in one sentence. This is a complex structure."),
      ],
      [
        s("Country B started from a much lower base but grew rapidly, climbing from 5% to 35% in 2010 and then to 85% in 2020.", "vocab", "'but' joins a contrast. 'from … to …' shows start and end. Different verbs (grew, climbing) avoid repeating 'rose'."),
        s(" This was the biggest increase of the three countries, at 80 percentage points.", "detail", "Compare the changes: 5 → 85 is 80. Use 'percentage points' for a change in percentages, not '%'."),
        s(" By contrast,", "link", "Shows a difference. Use linkers inside the paragraph. Do not start every sentence with one."),
        s(" Country C's growth was slow and steady. Its figure edged up from 10% to 20% in the first decade and reached only 38% in 2020,", "vocab", "'edged up' = a very small rise. 'only' shows the number is low."),
        s(" which was less than half the level of the other two countries.", "grammar", "'which' refers to the whole idea before it. A relative clause that also makes a comparison."),
      ],
    ],
    takeaways: [
      "4 paragraphs: introduction, overview, two detail paragraphs. No conclusion.",
      "The overview has no numbers. It names the main trend, the highest, and the biggest change.",
      "The details are grouped (A first, then B and C), not listed year by year.",
      "Vary your verbs: rose, climbed, grew, edged up. Always use the right preposition: at, to, from.",
      "Past dates → past tense.",
    ],
  },
  {
    id: "t1-bar",
    title: "Bar chart",
    question: "The chart shows the average number of hours per week that people in two age groups spend on four leisure activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    band: "About band 7.5",
    chart: {
      type: "bar", unit: "hours per week", xKey: "activity",
      series: [{ key: "young", label: "Aged 16–24", color: "#1d4e9e" }, { key: "old", label: "Aged 55+", color: "#d7263d" }],
      rows: [{ activity: "Watching TV", young: 9, old: 18 }, { activity: "Social media", young: 16, old: 4 }, { activity: "Exercise", young: 6, old: 5 }, { activity: "Reading", young: 2, old: 8 }],
    },
    paragraphs: [
      [s("The bar chart compares how many hours a week people aged 16 to 24 and people over 55 spend on four leisure activities.", "intro", "Paraphrase: 'average number of hours' → 'how many hours'. 'two age groups' → the actual groups.")],
      [
        s("Overall, the younger group spends most of its free time on social media,", "overview", "Main feature 1: the biggest activity for young people."),
        s(" whereas older people devote most of theirs to watching television.", "overview", "Main feature 2: the biggest activity for older people. 'whereas' joins two opposite ideas."),
        s(" Exercise is the only activity where the two groups are similar. In total, both groups have roughly the same amount of leisure time, about 33 and 35 hours, but they spend it very differently.", "overview", "Grouping data: adding the totals (9+16+6+2 = 33 and 18+4+5+8 = 35) gives a smart summary. This is a real 'key feature'."),
      ],
      [
        s("Young people use social media for 16 hours a week,", "detail", "Start with the biggest bar for the young group."),
        s(" which is four times the figure for the older group (4 hours).", "grammar", "'which is four times …' is a relative clause with a comparison. 16 ÷ 4 = 4, so it is correct."),
        s(" By contrast, the over-55s watch 18 hours of television weekly, double the 9 hours recorded for 16 to 24-year-olds.", "vocab", "'double' and 'four times' show the size of a difference without extra numbers. 'recorded for' is a natural data phrase."),
      ],
      [
        s("The gap is much smaller for exercise, with 6 and 5 hours respectively.", "detail", "'respectively' keeps the order of two numbers clear (young 6, old 5). Use it only when the order is clear."),
        s(" Reading is the least popular activity among younger people, at just 2 hours, while older people read for 8 hours, four times as much.", "grammar", "'while' joins two groups in one sentence. 'four times as much' is an exact comparison."),
      ],
    ],
    takeaways: [
      "Group the data by comparison (young vs old), not by listing every bar.",
      "Use 'double', 'four times', 'half' to show differences clearly.",
      "Totals can be a good key feature when they are easy to see.",
      "'respectively', 'whereas', 'while' help you join comparisons inside a sentence.",
    ],
  },
  {
    id: "t1-map",
    title: "Map (two periods)",
    question: "The maps show the village of Hartley in 1995 and the same village today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    band: "About band 7.5",
    lists: [
      { title: "Hartley in 1995", items: ["A farm in the east", "A small park in the north", "A school in the centre (small)", "Houses in the west", "A river in the south, with a narrow bridge", "A footpath from the school to the park"] },
      { title: "Hartley today", items: ["The farm has gone. A shopping centre is in the same place (east)", "The park is smaller (north), with a new car park beside it", "The school is bigger, with a new sports field", "Houses in the west, plus new houses in the east near the shopping centre", "The river in the south has a wider bridge", "A new road from the shopping centre to the school", "The footpath from the school to the park is still there"] },
    ],
    paragraphs: [
      [s("The two maps illustrate the changes that have taken place in the village of Hartley between 1995 and the present day.", "intro", "Paraphrase. 'illustrate' = show. 'changes that have taken place' tells the reader this is a change map.")],
      [
        s("Overall, the village has become more developed,", "overview", "Main idea: a rural place became more built-up."),
        s(" with farmland replaced by commercial and residential buildings, and the school and transport links have been improved.", "overview", "Other key features: shops and houses replaced the farm; school and roads improved. 'with + noun + participle' is a compact complex structure."),
      ],
      [
        s("The most significant change is in the east of the village, where the farm has been demolished and replaced by a shopping centre.", "detail", "Start with the biggest change. Use the passive ('has been demolished and replaced by'). It is natural for maps."),
        s(" New houses have also been built nearby,", "vocab", "'nearby' = close to the shopping centre. Use location words to be clear."),
        s(" and a new road now links the shopping centre to the school.", "link", "'and' + a new feature. Put features that are connected in the same sentence."),
      ],
      [
        s("In the centre, the school has been extended, and a sports field has been added next to it.", "detail", "Group everything about the school together."),
        s(" In the north, the park is smaller than before because part of it has become a car park.", "grammar", "'smaller than before' compares the two periods. 'because' gives the reason for the change."),
        s(" Finally, the narrow bridge over the river in the south has been widened, while the houses in the west have not changed.", "vocab", "'while' contrasts something that changed with something that did not. Mentioning what stayed the same is a good detail."),
        s(" The footpath linking the school to the park remains in use, so the west of the village is the only area that is largely unchanged.", "detail", "Another thing that stayed the same. 'remains in use' is a natural phrase. 'so' links the detail to a conclusion about the whole map."),
      ],
    ],
    takeaways: [
      "Maps use the passive: has been built, has been replaced, has been widened.",
      "Say where things are: in the east, in the centre, next to the school, nearby.",
      "Describe what changed AND what stayed the same.",
      "Group changes by area (east, centre, north), not by listing every item.",
    ],
  },
];

/* ---------------------------------------------------------------- Writing Task 2 */

export const TASK2: Model[] = [
  {
    id: "t2-opinion",
    title: "Opinion essay",
    question: "Some people say that universities should teach practical job skills instead of academic subjects. To what extent do you agree or disagree?",
    band: "About band 7.5",
    paragraphs: [
      [
        s("It is often argued that universities should prepare students for the world of work rather than concentrate on academic theory.", "intro", "Paraphrase the question. 'It is often argued that' is a safe, formal start. It is better than 'Nowadays…'."),
        s(" I partly agree with this view, because practical skills are essential for employment, although academic knowledge still has an important place.", "position", "A clear position, given in the introduction. 'partly agree' is allowed, but you must explain both parts. This sentence also tells the examiner what the two body paragraphs will be."),
      ],
      [
        s("On the one hand, practical training gives graduates a clear advantage in the job market.", "idea", "Main idea of paragraph 2 in the first sentence. One idea per paragraph."),
        s(" Employers increasingly complain that new graduates know a great deal of theory but cannot apply it in a real workplace.", "detail", "Explain the idea. 'a great deal of' and 'apply it' are good, natural phrases."),
        s(" For example, a business student who has completed an internship can write reports and work in a team from the first day, whereas a student with only lectures behind them may need months of training.", "example", "A specific example makes the idea convincing. 'who has completed…' and 'whereas' are complex structures."),
        s(" Some universities already cooperate with local companies to offer work placements, and graduates from these programmes often find jobs more quickly.", "detail", "A second piece of support. 'cooperate with' and 'work placements' are exact words for this topic."),
        s(" Courses that include practical projects therefore make graduates more employable.", "link", "The last sentence links back to the main idea. 'therefore' shows the result."),
      ],
      [
        s("On the other hand, it would be a mistake to abandon academic subjects completely.", "idea", "The second idea: the other side. 'it would be a mistake to' is a strong, formal way to give an opinion."),
        s(" Subjects such as history, mathematics and philosophy teach students to think critically and solve complex problems, and these abilities are valuable in almost every career.", "detail", "'such as' introduces examples. 'think critically' is a good collocation."),
        s(" In addition, scientific progress depends on academic research, which is mostly carried out in universities.", "grammar", "'which is mostly carried out' is a relative clause with a passive. A second reason, so 'In addition' fits here."),
        s(" If universities focused only on job skills, society would lose the knowledge that leads to new medicines and technologies.", "example", "A second conditional ('If … focused … would lose') shows a result. Good grammar range."),
        s(" Graduates who understand the principles behind their work are also better able to adapt when industries and technology change.", "detail", "A final reason for the body paragraph. 'better able to adapt' shows a comparison and a precise verb."),
      ],
      [
        s("In conclusion, universities should combine both approaches.", "conclusion", "Restate your position in one sentence. No new ideas."),
        s(" Practical experience should be part of every degree, but academic study must remain at its core.", "position", "'but' balances the two sides, and matches the 'partly agree' position from the introduction."),
      ],
    ],
    takeaways: [
      "Position in the introduction, repeated in the conclusion, and the same in both.",
      "Each body paragraph: idea → explain → example → link back.",
      "Linkers are used inside the paragraph, and only some sentences start with one.",
      "Formal phrases (it is often argued, a great deal of, it would be a mistake to) replace 'Nowadays', 'a lot of', 'I think'.",
    ],
  },
  {
    id: "t2-discuss",
    title: "Discussion essay",
    question: "Some people think children should start school at a very early age, while others believe they should not start formal education until they are older. Discuss both views and give your opinion.",
    band: "About band 7.5",
    paragraphs: [
      [
        s("People disagree about the right age for children to begin formal schooling.", "intro", "A general opening sentence about the debate. It does not copy the question."),
        s(" While some argue that an early start gives children an advantage, others believe that they should be allowed to play until they are around seven.", "grammar", "'While … , others …' shows two sides in one sentence. It matches the question: 'Discuss both views'."),
        s(" This essay will discuss both views before explaining why I support a later start.", "position", "Tells the examiner the plan AND your opinion. You must give your opinion in a discussion essay."),
      ],
      [
        s("Supporters of early schooling make two main points.", "idea", "Introduces the paragraph and tells the reader there will be two points."),
        s(" First, young children learn languages and basic skills quickly, so starting at the age of three or four may help them to read and count before their peers.", "detail", "'so' shows result. 'their peers' = children of the same age."),
        s(" Second, early education can help working parents, since children are looked after in a safe environment during the day.", "link", "'Second' and 'since' (= because) link the ideas. 'are looked after' is a passive."),
        s(" In countries where nursery schools are common, children from poorer families often catch up with their classmates more easily.", "example", "A general example from the real world. Be careful: only write facts you are sure about."),
        s(" As a result, they may feel more confident when they start primary school.", "link", "'As a result' links the example to a result. 'may' keeps the claim careful."),
      ],
      [
        s("However, many experts believe that formal lessons are not suitable for very young children.", "idea", "'However' starts the opposite view. 'not suitable for' is a good formal phrase."),
        s(" At this age, children need time to play, move and explore, and these activities develop their social and creative skills.", "detail", "A clear explanation with three verbs in a list."),
        s(" In Finland, for instance, children do not begin school until the age of seven, yet the country has long been admired for its education system.", "example", "A real example. 'yet' shows a surprising contrast: they start late and still do well. 'has long been admired' is a present perfect passive."),
        s(" Pressure to sit still and study may also make children dislike learning, which can harm them later.", "grammar", "'which' refers to the whole idea. 'may' shows you are careful, not too sure."),
      ],
      [
        s("In my opinion, a gentle introduction through play is better than formal education at a very young age.", "position", "Your opinion, clearly. Also in the introduction, so it is consistent."),
        s(" Children who start school later are usually more motivated and mature, and they can catch up quickly.", "detail", "Reason for your opinion. 'usually' is careful language."),
        s(" Play-based activities such as drawing, building and storytelling also teach children to cooperate with others.", "detail", "More support for your opinion. A list of three examples after 'such as'."),
        s(" Therefore, governments should delay formal lessons while still offering play-based nurseries.", "conclusion", "A final recommendation. 'therefore' signals the conclusion. This paragraph is short, which is fine."),
      ],
    ],
    takeaways: [
      "Discussion = both views get a paragraph each, and you must give your own opinion.",
      "Use careful words: may, often, usually, many experts. Do not write 'all' or 'everyone'.",
      "Use real examples, but only facts you are sure about.",
      "Your opinion appears in the introduction and the conclusion.",
    ],
  },
  {
    id: "t2-problem",
    title: "Problem and solution essay",
    question: "In many cities, traffic congestion is becoming a serious problem. What are the main causes, and what measures can be taken to reduce it?",
    band: "About band 7.5",
    paragraphs: [
      [
        s("Traffic jams have become a daily reality in cities around the world.", "intro", "Shows the problem exists. Present perfect ('have become') fits a change up to now."),
        s(" Apart from wasting time, they increase stress and air pollution.", "detail", "'Apart from' + -ing adds a second effect. It shows why the problem is serious."),
        s(" This essay will examine the main causes of congestion and suggest some practical solutions.", "position", "Tells the examiner you will answer BOTH parts of the question: causes and solutions."),
      ],
      [
        s("The most important cause is the rapid growth in car ownership.", "idea", "Main cause first, in the first sentence of the paragraph."),
        s(" As incomes rise, more families buy their own vehicles, and many people drive alone even for short journeys.", "detail", "'As' + a clause shows a reason. 'even for short journeys' adds a detail."),
        s(" Delivery vans and taxis add to the problem, particularly during the morning and evening rush hours.", "detail", "A small extra detail. 'particularly' stresses the important time. 'rush hours' is an exact word."),
        s(" A second cause is poor public transport.", "link", "A new cause, introduced simply. No need for 'Firstly / Secondly / Thirdly'."),
        s(" In cities where buses and trains are slow, overcrowded or unreliable, commuters feel they have no alternative to driving.", "vocab", "'commuters' and 'no alternative to' are exact, topic-specific words. Three adjectives in a list."),
        s(" Finally, badly planned cities force people to travel long distances, because homes, offices and shops are far apart.", "detail", "The third cause. 'because' is in the middle of the sentence, not at the start."),
      ],
      [
        s("Several measures could reduce the problem.", "idea", "A clear topic sentence for the solutions paragraph."),
        s(" Firstly, governments should invest in fast, affordable public transport, such as metro lines and bus lanes, so that people choose to leave their cars at home.", "grammar", "'so that' shows purpose. 'such as' gives examples. 'should' is the right modal for a recommendation."),
        s(" Secondly, authorities could charge drivers a fee for entering the city centre, as London has done since 2003.", "example", "A real example (London's congestion charge). It makes the solution believable."),
        s(" This discourages unnecessary journeys and raises money for transport projects.", "vocab", "'discourages' and 'raises money for' explain WHY the solution works."),
        s(" In addition, employers could allow staff to work from home on some days, which would take cars off the road at peak times.", "grammar", "'which would take…' is a relative clause that gives the effect of the solution."),
        s(" Finally, cities could build safer cycle lanes and wider pavements to encourage short journeys on foot or by bike, which would also improve public health.", "detail", "A fourth solution with a purpose ('to encourage…') and an extra benefit. 'also' adds a second advantage."),
      ],
      [
        s("In conclusion, congestion is mainly caused by too many private cars, weak public transport and poor planning.", "conclusion", "Summarise the causes in one sentence."),
        s(" A combination of better buses and trains, road charges and flexible working would make cities easier to move around.", "position", "Summarise the solutions. Do not add new ideas."),
      ],
    ],
    takeaways: [
      "Answer every part of the question: causes AND solutions.",
      "Each cause or solution is explained and supported, not only listed.",
      "Use modals for solutions: should, could, would.",
      "Vary linking: 'A second cause is…', 'Finally,', 'In addition,'. Not 'Firstly, Secondly, Thirdly' in a pattern.",
    ],
  },
];

/* ---------------------------------------------------------------- Band 6 → Band 7+ upgrades */

export type Upgrade = { before: string; after: string; why: string };
export const UPGRADES: Upgrade[] = [
  { before: "Nowadays, many people use cars.", after: "Car ownership has risen sharply in recent decades.", why: "'Nowadays' is overused. A precise sentence with a collocation (rise sharply) sounds stronger." },
  { before: "Kids are lazy because of games.", after: "Children who spend long hours gaming tend to become physically inactive.", why: "'Kids' and 'lazy' are informal. A relative clause and 'tend to' make the idea careful and formal." },
  { before: "Firstly, it is bad. Secondly, it is bad for health. Thirdly, it costs money.", after: "It is harmful in several ways. Not only does it damage health, but it also places a financial burden on families.", why: "Instead of a list of short sentences, join ideas with 'not only … but also'. Fewer, better sentences." },
  { before: "This is good because people can get a job.", after: "This is beneficial because it improves graduates' chances of finding employment.", why: "'good' is vague. 'beneficial' + a specific idea shows precise vocabulary." },
  { before: "Pollution is a big problem. It is bad for the environment.", after: "Pollution is a serious problem, which causes lasting damage to the environment.", why: "Join two short sentences with 'which'. 'big problem' → 'serious problem' (a natural collocation)." },
  { before: "Many people think that technology makes life easy.", after: "Many people believe that technology has made daily life considerably easier.", why: "Present perfect fits a change over time. 'considerably easier' is more precise than 'easy'." },
  { before: "I think that the government must do something.", after: "In my view, the government should introduce stricter laws.", why: "'do something' is vague. Say exactly what: 'introduce stricter laws'. 'should' is more suitable than 'must'." },
  { before: "People who exercise are healthy. For example, my friend is healthy.", after: "Regular exercise reduces the risk of heart disease. For instance, people who walk daily are less likely to suffer from high blood pressure.", why: "A personal example about one friend is weak. A general, specific example supports the idea much better." },
  { before: "Because it is expensive, people don't buy it.", after: "Owing to the high cost, fewer people can afford it.", why: "Do not start a sentence with 'Because'. 'Owing to' + noun phrase is formal. 'can afford' is a natural collocation." },
  { before: "In conclusion, I think I have shown many reasons.", after: "In conclusion, the benefits of this approach clearly outweigh the drawbacks.", why: "A conclusion should restate your position, not talk about the essay. 'outweigh' is a strong, useful verb." },
];

/* ---------------------------------------------------------------- Speaking */

export const SPEAKING: Model[] = [
  {
    id: "s-p1",
    title: "Part 1: short answer",
    question: "Do you enjoy cooking?",
    band: "About band 7",
    paragraphs: [[
      s("Yes, I do,", "answer", "Answer the question first and directly. Do not start with a long story."),
      s(" mostly because it helps me relax after a long day.", "reason", "Add a reason. 'mostly because' sounds natural."),
      s(" For example, on weekends I usually make rice and stew for my family, and I love trying new recipes from online videos.", "example", "A real, personal example. 'For example' is fine in speaking."),
      s(" I'm not an expert, though, so sometimes the results are a bit unusual!", "extend", "A small funny detail makes you sound natural. 'though' at the end is common in speech. Keep the answer 2 to 4 sentences."),
    ]],
    takeaways: ["Answer → reason → example. About 2 to 4 sentences.", "Natural words (mostly, usually, a bit) are better than difficult words.", "Do not memorise. Say your own true answer."],
  },
  {
    id: "s-p2",
    title: "Part 2: the long talk",
    question: "Describe a place you like to visit. You should say: where it is, how often you go there, what you do there, and explain why you like it.",
    band: "About band 7–7.5",
    paragraphs: [
      [
        s("I'd like to talk about a beach near my city, where I go with friends a few times a year.", "answer", "Start by answering the card: say WHAT you will talk about. Use the first bullet (where)."),
        s(" It's about two hours away by car, so we usually leave early in the morning to avoid the traffic.", "detail", "Covers 'where' and 'how often'. 'so' links the reason for the early start."),
      ],
      [
        s("Once we get there, we normally spend the whole day swimming, playing football on the sand and eating grilled fish at a small stall.", "extend", "Covers 'what you do'. A list of three activities with detail. Be specific: 'grilled fish at a small stall' is better than 'eat food'."),
        s(" What I enjoy most is that it's completely different from my daily routine.", "grammar", "'What I enjoy most is that…' is a cleft sentence. It is a complex structure and sounds natural."),
      ],
      [
        s("We usually take a picnic and a football, and the younger ones in the group always try to organise a match.", "detail", "More detail about 'what you do'. 'the younger ones in the group' gives a picture of the people."),
        s(" Even if we lose, it's great fun, and nobody really cares about the score.", "extend", "'Even if' is a complex structure, and the comment sounds natural."),
        s(" In the afternoon, I like to walk along the shore on my own for a while, collecting shells and just thinking.", "vocab", "'on my own for a while' and the -ing phrase ('collecting shells') add a relaxed, natural detail."),
        s(" One thing I don't like is the crowds during holidays, so I try to go on weekdays when it's much quieter.", "grammar", "A small negative point makes the talk more real. 'when it's much quieter' is a relative clause of time."),
      ],
      [
        s("The main reason I like it is that it helps me switch off from work and study.", "reason", "Covers 'why'. A clear reason."),
        s(" The sea is calm and the air is fresh, and I always come home feeling relaxed.", "vocab", "Simple adjectives (calm, fresh) used accurately. 'come home feeling relaxed' is natural."),
        s(" I remember one trip last year when we stayed until sunset, and the sky turned orange. It was one of the best days I've had.", "example", "A short story (past simple) gives you more to say and shows you can use different tenses. You can use the time you have left."),
        s(" So, overall, it's a place I really look forward to visiting.", "link", "Finish with a short closing sentence. 'look forward to' is a good phrase. Aim to speak for about 2 minutes."),
      ],
    ],
    takeaways: ["Follow the four bullets in order. They are your plan.", "Use the 1-minute preparation to write 5 or 6 key words, not full sentences.", "Use different tenses: present (habit), past (a story), and a feeling.", "Keep talking until the examiner stops you. Use the full 2 minutes."],
  },
  {
    id: "s-p3",
    title: "Part 3: the discussion",
    question: "Why do people travel more than they did in the past?",
    band: "About band 7",
    paragraphs: [[
      s("I think there are a few reasons.", "answer", "Start with a short signpost. It gives you thinking time and organises the answer."),
      s(" First of all, travel has become much cheaper and easier, because low-cost airlines and online booking mean that almost anyone can plan a trip.", "reason", "A clear reason with detail. 'much cheaper and easier' is a comparison (past vs now), which Part 3 often needs."),
      s(" Also, people have more contact with other cultures through social media, so they feel curious about seeing places for themselves.", "extend", "A second reason. 'Also' is natural in speech. 'feel curious about' is a good phrase."),
      s(" For instance, my cousin booked a trip to Japan after watching a travel vlog.", "example", "A short personal example proves the point."),
      s(" On the other hand, some people argue that too much travel damages the environment, so I think we should travel more responsibly.", "grammar", "Part 3 likes balance and opinion. 'On the other hand' shows another side. 'so I think…' gives your view."),
    ]],
    takeaways: ["Part 3 answers are longer: reason + reason + example + a balanced idea.", "Compare past and present, young and old, or here and other countries.", "Give your own opinion, and use careful words: probably, I think, may."],
  },
];

/* ---------------------------------------------------------------- Reading and Listening worked examples */

export type Worked = { id: string; title: string; type: string; text: string; questions: { q: string; answer: string; why: string }[] };
export const WORKED: Worked[] = [
  {
    id: "r-tfng",
    title: "Reading: True / False / Not Given",
    type: "Reading",
    text: "The city of Marlow opened its first public library in 1895. At that time, membership cost two shillings a year, and only about 400 residents joined. By 1950, membership was free, and the library had more than 12,000 members. Today, most of its books are available in digital form, although the original building is still used for children's events.",
    questions: [
      { q: "The library charged a fee when it first opened.", answer: "TRUE", why: "The text says membership 'cost two shillings a year'. A fee = a cost. The statement means the same as the text." },
      { q: "More than half of Marlow's residents joined the library in 1895.", answer: "NOT GIVEN", why: "The text says about 400 residents joined. It does not say how many people lived in Marlow, so we cannot know if that is more than half." },
      { q: "The original library building is no longer used.", answer: "FALSE", why: "The text says the building 'is still used for children's events'. The statement says the opposite." },
      { q: "The library has more members now than in 1950.", answer: "NOT GIVEN", why: "The text gives members for 1895 and 1950 but not for today. We cannot compare." },
    ],
  },
  {
    id: "r-heading",
    title: "Reading: Matching headings",
    type: "Reading",
    text: "Paragraph A: Many people think that sleep is a time when the body simply switches off. In fact, during sleep the brain is very active, sorting memories from the day and removing waste products.\n\nParagraph B: Most adults need between seven and nine hours of sleep. However, surveys suggest that a third of workers regularly sleep for less than six hours, often because of long working hours or late-night screen use.\n\nParagraph C: Researchers have found that people who sleep badly are more likely to suffer from heart disease and depression. Some doctors now describe good sleep as being as important as diet and exercise.",
    questions: [
      { q: "Choose a heading for Paragraph A: (i) A busy brain at night  (ii) Why sleep matters for health  (iii) Too little sleep among workers", answer: "(i) A busy brain at night", why: "The MAIN IDEA is that the brain is active during sleep. Do not choose a heading just because it shares one word with the paragraph. Check the whole idea." },
      { q: "Choose a heading for Paragraph B: (i) A busy brain at night  (ii) Why sleep matters for health  (iii) Too little sleep among workers", answer: "(iii) Too little sleep among workers", why: "The paragraph says adults need 7 to 9 hours, but many workers sleep less than six. The main idea is a lack of sleep." },
      { q: "Choose a heading for Paragraph C: (i) A busy brain at night  (ii) Why sleep matters for health  (iii) Too little sleep among workers", answer: "(ii) Why sleep matters for health", why: "The paragraph links bad sleep with heart disease and depression. The main idea is the importance of sleep for health." },
    ],
  },
  {
    id: "l-distractor",
    title: "Listening: the speaker changes the answer",
    type: "Listening",
    text: "Woman: So the class is on Thursday, isn't it?\nMan: Yes — well, actually, it was Thursday, but they've moved it to Friday at six p.m. because of the holiday.\nWoman: Oh, that's better for me.",
    questions: [
      { q: "The class is on ________ at 6 p.m.", answer: "Friday", why: "'Thursday' is a distractor: it was the old day. The speaker corrects it with 'actually' and 'but they've moved it'. Always wait for the final answer. Listen for words like actually, sorry, I mean, in fact, but." },
    ],
  },
  {
    id: "l-spelling",
    title: "Listening: spelling, numbers and a correction",
    type: "Listening",
    text: "Man: Could I take your name, please?\nWoman: It's Karen Whitlock — that's W-H-I-T-L-O-C-K.\nMan: And a contact number?\nWoman: 07700 900 346.\nMan: And you'd like two tickets?\nWoman: Actually, three tickets, please.",
    questions: [
      { q: "Surname: ________", answer: "Whitlock", why: "The speaker spells the word. Write the letters you hear: W-H-I-T-L-O-C-K. A wrong letter means no mark." },
      { q: "Number of tickets: ________", answer: "3 (or three)", why: "'Two' is a distractor. 'Actually, three' is the correction. The last information is the answer." },
    ],
  },
];
