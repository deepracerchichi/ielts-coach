// What each part of a Writing answer does, in plain English. All examples are written for this app.
// Ideas follow the public teaching on IELTS Liz (ieltsliz.com). Open her pages for more.

export type Part = {
  name: string;
  size: string; // how long it should be
  job: string; // what this part is for
  steps: string[]; // what to write, in order
  formula?: string; // a sentence pattern
  example: { text: string; why: string }[]; // example sentences with a note on each
  mistakes: string[];
  band?: string; // what it earns
  link?: [string, string];
};

export type Anatomy = { title: string; intro: string; parts: Part[]; order: string };

export const TASK1: Anatomy = {
  title: "Writing Task 1: the parts of a good report",
  intro: "Task 1 is a short report of 150+ words in about 20 minutes. It is NOT an essay. You describe what you see. You never give opinions and you never write a conclusion.",
  order: "Introduction → Overview → Body 1 → Body 2",
  parts: [
    {
      name: "1. Introduction",
      size: "1 sentence (about 20–25 words)",
      job: "Tell the reader what the chart shows. You do this by changing the words in the question. This is called paraphrasing.",
      steps: [
        "Read the question title: it says what, where and when.",
        "Change the verb: 'shows' → 'illustrates', 'compares', 'gives information about'.",
        "Change the nouns where you safely can: 'percentage' → 'proportion', 'people' → 'residents'.",
        "Keep the numbers, years and places the same. Never change these.",
      ],
      formula: "The [chart type] [illustrates / compares] [what] in [where] [when].",
      example: [
        { text: "The line graph illustrates how the proportion of households with internet access changed in three countries between 2000 and 2020.", why: "Question said: 'The graph shows the percentage of homes with the internet'. 'Percentage' became 'proportion' and 'homes' became 'households'. The years stay the same." },
      ],
      mistakes: [
        "Copying the question word for word. The examiner sees it as zero effort.",
        "Writing 3 or 4 sentences. One sentence is enough.",
        "Adding your own ideas or reasons. You were not asked.",
      ],
      band: "Needed for the first impression, but the Overview is worth much more.",
      link: ["IELTS Liz: Task 1 introductions", "https://ieltsliz.com/ielts-writing-task-1-introduction/"],
    },
    {
      name: "2. Overview",
      size: "2–3 sentences (about 30–50 words)",
      job: "Tell the reader the BIG picture. What is the main trend, the biggest or smallest, or the biggest change? This is the most important part of Task 1.",
      steps: [
        "Look at the whole chart for 1 minute. Ask: what is the one big story?",
        "Pick 2 or 3 main features only (for example: the highest, the lowest, the overall direction).",
        "Write them with NO detailed numbers. Numbers go in the body paragraphs.",
        "Start with a clear signal: 'Overall,' or 'It is clear that'.",
        "Put it as its own paragraph so the examiner can find it easily.",
      ],
      formula: "Overall, [the biggest feature]. In addition / However, [the second feature].",
      example: [
        { text: "Overall, internet access rose in all three countries, and Country A had the highest level throughout the period.", why: "It gives the trend (rose) and the comparison (highest). There are no numbers, so it is a real overview." },
        { text: "However, the increase was much faster in Country C than in the other two.", why: "A second feature that stands out. Two features are enough." },
      ],
      mistakes: [
        "Having no overview at all. This is the most common reason people stay at Band 5 for Task Achievement.",
        "Putting the overview only at the very end as a 'conclusion'. Put it right after the introduction.",
        "Giving small numbers here. Keep the big picture only.",
        "Writing 'In conclusion' for Task 1. It is not needed.",
      ],
      band: "A clear overview is needed for Band 7 in Task Achievement. A missing one holds you back to about Band 5.",
      link: ["IELTS Liz: Paragraphs and overview", "https://ieltsliz.com/writing-task-1-paragraphs/"],
    },
    {
      name: "3. Body paragraph 1",
      size: "3–5 sentences (about 60–80 words)",
      job: "Give the details for the FIRST group of information. Back up your overview with exact numbers.",
      steps: [
        "Group the data. For example: one paragraph for the biggest items and one for the smaller ones. Or one paragraph for the start of the time and one for the end.",
        "Start with the main point of the group, then add numbers.",
        "Use data from the chart to support each sentence (a number, a year, a place).",
        "Compare things. Do not only list them: 'higher than', 'twice as much as', 'by contrast'.",
        "Use the correct tense for the dates (past dates → past tense).",
      ],
      formula: "[Subject] [verb of change] from [number] in [year] to [number] in [year], [comparison].",
      example: [
        { text: "In 2000, Country A already had 40% of households online, compared with only 10% in Country C.", why: "Starts the group with a clear year, gives two exact numbers, and compares them." },
        { text: "By 2010, the figure for Country A had reached 70%, while Country C stood at 25%.", why: "'while' joins a contrast. 'had reached' and 'stood at' are good verbs for describing figures." },
      ],
      mistakes: [
        "Listing every number in the chart. Pick the key ones.",
        "Describing the data in the same order as the chart without grouping. It looks like a list, not a report.",
        "Giving reasons or opinions ('because people like the internet'). You can't know this from the chart.",
        "Wrong numbers. Always check every number against the chart.",
      ],
      band: "Good grouping and accurate numbers move you to Band 7 for Coherence and Task Achievement.",
      link: ["IELTS Liz: Grouping data", "https://ieltsliz.com/organising-information-in-bar-chart/"],
    },
    {
      name: "4. Body paragraph 2",
      size: "3–5 sentences (about 60–80 words)",
      job: "Give the details for the SECOND group. Same job as paragraph 1, but for the other half of the data.",
      steps: [
        "Start with a different feature or time from paragraph 1.",
        "Show how it is different or similar to what you already described.",
        "End with the most interesting last point (the end of the time period, or the smallest group).",
      ],
      formula: "In contrast, / Meanwhile, / By the end of the period, [subject] [verb] [number].",
      example: [
        { text: "By contrast, Country C started far behind but grew fastest, climbing from 10% to 60% over the 20 years.", why: "A clear comparison with the first paragraph. 'from … to …' gives the start and the end figure." },
      ],
      mistakes: [
        "Repeating the same sentence pattern every time (for example 'X rose... Y rose... Z rose...'). Mix your verbs and structures.",
        "Running out of time. If you are short on time, write fewer sentences, but do not skip the overview.",
      ],
      link: ["IELTS Liz: Line graph vocabulary", "https://ieltsliz.com/ielts-line-graph-vocabulary/"],
    },
    {
      name: "No conclusion",
      size: "None",
      job: "Task 1 is a report. A conclusion is not needed. Your overview already says the main message.",
      steps: ["After body paragraph 2, stop. Use the spare minutes to check your numbers and your grammar."],
      example: [],
      mistakes: ["Writing 'In conclusion, the chart shows…'. It repeats the overview, wastes time, and does not earn marks."],
    },
  ],
};

export const TASK2: Anatomy = {
  title: "Writing Task 2: the parts of a good essay",
  intro: "Task 2 is an essay of 250+ words in about 40 minutes. It counts for about two-thirds of your Writing score. Every essay has the same skeleton: Introduction, two body paragraphs, Conclusion.",
  order: "Introduction → Body 1 → Body 2 → Conclusion",
  parts: [
    {
      name: "1. Introduction",
      size: "2 sentences (about 35–50 words)",
      job: "Show you understand the question and tell the reader your answer (your 'thesis').",
      steps: [
        "Sentence 1, background: say the topic in your own words (paraphrase the question).",
        "Sentence 2, thesis: answer the question directly. For 'Do you agree?' say if you agree. For 'Discuss both views' say you will look at both and give your opinion. For 'Problems and solutions' say what you will discuss.",
        "Do NOT give examples or long details here.",
      ],
      formula: "It is often said that [topic in new words]. This essay will argue that / I strongly agree that [your answer].",
      example: [
        { text: "These days, many people believe that children should learn a second language at primary school instead of later in life.", why: "Background sentence. The question words were changed ('nowadays' → 'these days', 'young children' → 'children')." },
        { text: "I completely agree with this view, because it improves their memory and prepares them for a global future.", why: "A clear answer plus two short reasons. The examiner knows exactly what to expect." },
      ],
      mistakes: [
        "Copying the question. Paraphrase it.",
        "Not answering the question in the introduction. The examiner must see your opinion clearly.",
        "Starting with a very general line like 'Since the beginning of time…'. It wastes words.",
        "Long introductions (4 or 5 sentences). Keep it short.",
      ],
      band: "A clear position from the start is needed for Band 7 Task Response.",
      link: ["IELTS Liz: Introductions", "https://ieltsliz.com/ielts-essay-introduction-content-model/"],
    },
    {
      name: "2. Body paragraph 1",
      size: "5–7 sentences (about 90–110 words)",
      job: "Develop ONE main idea fully. Quality is more important than quantity: one idea explained well beats three ideas mentioned quickly.",
      steps: [
        "Point: a topic sentence that gives the one main idea.",
        "Explain: say why or how. Use 'This is because' or 'As a result'.",
        "Example: give a specific example (a country, a study, a common situation). Use 'For example' or 'In Japan, …'. It is fine to use general knowledge or a believable example.",
        "Link: one sentence that goes back to the question.",
        "Remember the shortcut PEEL: Point, Explain, Example, Link.",
      ],
      formula: "One key reason is that [point]. This is because [explain]. For example, [example]. Therefore, [link].",
      example: [
        { text: "One key reason is that young children learn languages more easily than adults.", why: "POINT. One clear idea." },
        { text: "This is because their brains are still developing, so they copy new sounds and patterns naturally.", why: "EXPLAIN. Gives the 'why'." },
        { text: "For example, children who move to a new country often speak the local language fluently within a year.", why: "EXAMPLE. Real, believable, specific." },
        { text: "Therefore, starting early gives students a real advantage.", why: "LINK. Connects back to the question." },
      ],
      mistakes: [
        "Two or three ideas in one paragraph, none explained. This keeps you at Band 5 or 6.",
        "A paragraph with an idea but no example.",
        "Examples like 'my friend…' only. Better: use a general example that many people know.",
        "A paragraph that is too short (2 or 3 sentences).",
      ],
      band: "Fully developed ideas with examples are what separates Band 6 from Band 7.",
      link: ["IELTS Liz: Body paragraphs", "https://ieltsliz.com/ielts-opinion-essay-body-paragraphs/"],
    },
    {
      name: "3. Body paragraph 2",
      size: "5–7 sentences (about 90–110 words)",
      job: "Develop a SECOND idea in the same way. What it contains depends on the question type (see the table below).",
      steps: [
        "Use a new topic sentence that clearly starts a new idea: 'Another important point is…', 'Secondly,' (sparingly).",
        "Same PEEL pattern: Point, Explain, Example, Link.",
        "Keep your opinion the same as in the introduction.",
      ],
      formula: "Another reason is that [point]. This means that [explain]. For instance, [example]. As a result, [link].",
      example: [
        { text: "Another benefit is that bilingual people often find it easier to get good jobs.", why: "A different idea from paragraph 1, clearly introduced." },
        { text: "Many international companies look for employees who can speak more than one language, so these workers usually have more choices and higher salaries.", why: "Explanation with a result. Notice 'so' joins cause and result." },
      ],
      mistakes: [
        "Repeating the same idea with different words.",
        "Changing your opinion halfway.",
        "Using the same linking word at the start of every sentence.",
      ],
      link: ["IELTS Liz: Essay types", "https://ieltsliz.com/types-of-ielts-essays/"],
    },
    {
      name: "4. Conclusion",
      size: "2 sentences (about 25–40 words)",
      job: "Remind the reader of your answer in a short, final summary. No new ideas.",
      steps: [
        "Start with 'In conclusion,' or 'To sum up,'.",
        "Say your opinion again in different words (not copy and paste from the introduction).",
        "Add a very short summary of the main reasons.",
        "Stop. Do not add a new idea.",
      ],
      formula: "In conclusion, [your opinion again in new words], because [two reasons in short].",
      example: [
        { text: "In conclusion, I believe that learning a foreign language in primary school is highly beneficial, as it makes learning easier and improves future job prospects.", why: "Same answer as the introduction, in new words, with both reasons in short." },
      ],
      mistakes: [
        "Bringing in a new idea. Save it or leave it out.",
        "No conclusion at all. Leave 2 minutes for it.",
        "Contradicting your introduction. Check they match.",
      ],
      band: "A short, clear conclusion helps Coherence. Missing it costs marks.",
      link: ["IELTS Liz: Last 5 minutes", "https://ieltsliz.com/ielts-writing-task-2-last-5-mins/"],
    },
  ],
};

// What goes in the thesis and the two body paragraphs for each question type.
export type EssayType = { type: string; looks: string; thesis: string; b1: string; b2: string; trap: string };

export const ESSAY_TYPES: EssayType[] = [
  {
    type: "Opinion (agree or disagree)",
    looks: "'To what extent do you agree or disagree?'",
    thesis: "Say clearly: I agree / I disagree / I partly agree. Choose one and keep it.",
    b1: "Your strongest reason for your opinion, with an example.",
    b2: "Your second reason, with an example. (Optional: briefly say what the other side thinks and why you still disagree.)",
    trap: "Changing your opinion in the conclusion, or not saying clearly what you think.",
  },
  {
    type: "Discussion (both views)",
    looks: "'Discuss both views and give your opinion.'",
    thesis: "Say you will look at both sides, and say which one you agree with.",
    b1: "View 1 explained with an example.",
    b2: "View 2 explained with an example. Show which is stronger.",
    trap: "Forgetting to give your own opinion. The question asks for it, so you must.",
  },
  {
    type: "Problem and solution",
    looks: "'What are the problems? What can be done?'",
    thesis: "Say you will explain the main problems and then suggest solutions.",
    b1: "The problem(s) or cause(s), explained with an example.",
    b2: "Solution(s) that match the problems. Say who should act (government, schools, people) and what happens next.",
    trap: "Solutions that do not match the problems you described.",
  },
  {
    type: "Two-part question",
    looks: "Two direct questions, e.g. 'Why is this happening? Is this a good or bad development?'",
    thesis: "Give a short answer to both questions.",
    b1: "Answer question 1 fully, with an example.",
    b2: "Answer question 2 fully, with an example.",
    trap: "Answering only one question, or giving both equal short answers in one paragraph.",
  },
  {
    type: "Advantages and disadvantages",
    looks: "'Do the advantages outweigh the disadvantages?'",
    thesis: "Say which side is stronger (if the question asks 'outweigh') or that you will cover both.",
    b1: "Advantages with examples.",
    b2: "Disadvantages with examples. Say which side is stronger.",
    trap: "Giving 3 weak points on each side instead of one or two strong points that are fully explained.",
  },
];

// The linking words that connect the parts, and when to use them.
export const GLUE: [string, string][] = [
  ["Starting an idea", "One key reason is that… / A further advantage is that… / Another point to consider is…"],
  ["Explaining", "This is because… / This means that… / As a result,… / Consequently,…"],
  ["Giving an example", "For example,… / For instance,… / A good example is… / In Japan,…"],
  ["Showing contrast", "However,… / Although…, … / While some people…, others… / On the other hand,…"],
  ["Ending", "In conclusion,… / To sum up,… / Overall,…"],
];

export const CHECK_BEFORE_WRITING = [
  "Read the question twice. Underline the key words and the instruction words (discuss, agree, causes, solutions).",
  "Plan for 3 to 5 minutes: opinion, idea 1 + example, idea 2 + example.",
  "Write the introduction last in your head, but write it first on the page.",
  "Aim for about 270 words. Under 250 loses marks.",
  "Keep the last 3 to 5 minutes for checking spelling, plurals, and 'a/the'.",
];
