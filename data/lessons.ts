// Lessons are written in simple English on purpose. Facts follow the public IELTS format, the Cambridge books
// and IELTS Liz's lessons. Check ielts.org and your test centre for the newest rules.

export type Quiz = { q: string; options: string[]; answer: number; why: string };
export type Section = { h: string; points: string[] };
export type Lesson = { id: string; title: string; minutes: number; intro: string; sections: Section[]; quiz: Quiz[] };

export const LESSONS: Lesson[] = [
  {
    id: "l1",
    title: "Lesson 1: IELTS from start to finish",
    minutes: 30,
    intro: "Read this first. It explains the whole test, how you get your score, and how this app will help you.",
    sections: [
      {
        h: "What is IELTS Academic?",
        points: [
          "IELTS is an English test. Universities and organisations use it to see if your English is good enough for study or work abroad.",
          "The Academic test is for university study. Its Reading and Writing use academic topics.",
          "Your test: IELTS on computer, at a test centre. You use a keyboard and mouse for Listening, Reading and Writing. Results come in 1–5 days.",
        ],
      },
      {
        h: "The four parts",
        points: [
          "LISTENING: about 30 minutes, 40 questions, 4 recordings. You hear each recording only once.",
          "READING: 60 minutes, 40 questions, 3 long texts. No extra time at the end.",
          "WRITING: 60 minutes, 2 tasks. Task 1: at least 150 words, about 20 minutes. You describe a chart, graph, table, map or process. Task 2: at least 250 words, about 40 minutes. You write an essay.",
          "SPEAKING: 11–14 minutes, face to face with an examiner. 3 parts: questions about you, a short talk from a card, then a discussion.",
          "Listening + Reading + Writing together take about 2 hours 30 minutes. Speaking is booked separately, sometimes on another day. Check your booking.",
        ],
      },
      {
        h: "How scoring works",
        points: [
          "Each part gets a band from 0 to 9. You can get half bands, like 6.5 or 7.5.",
          "Your overall band is the average of the four parts, rounded to the nearest half band. Example: 6.25 becomes 6.5, and 6.75 becomes 7.",
          "Listening and Reading: 1 mark for each right answer, out of 40. Wrong answers do not lose marks, so never leave a blank. Spelling must be correct.",
          "Writing and Speaking: an examiner marks you on 4 things. Each is 25% of your mark.",
          "Writing: Task Achievement/Response, Coherence and Cohesion, Lexical Resource (vocabulary), Grammatical Range and Accuracy.",
          "Speaking: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation.",
          "Task 2 counts about twice as much as Task 1 in Writing, so do not run out of time for it.",
        ],
      },
      {
        h: "What the bands mean",
        points: [
          "Band 9: expert. Band 8: very good. Band 7: good, with some small mistakes. Band 6: competent, with some mistakes. Band 5: modest, with many mistakes.",
          "Aiming high (7+) means: few mistakes, clear ideas, wide vocabulary, and good control in all four parts. One weak part pulls your overall score down.",
        ],
      },
      {
        h: "How this app helps you (4 weeks)",
        points: [
          "Step 1: Take a full timed test. This is your starting point. Do it honestly.",
          "Step 2: Do the lessons, one at a time. They teach each part of the test.",
          "Step 3: Every day, open the Today tab. It tells you what to do. Practise your weakest part most.",
          "Step 4: Take another full test every week or so. Compare your scores to see progress.",
          "Step 5: Keep your mistakes in the Errors tab, and fix them. This is how you improve fast.",
        ],
      },
    ],
    quiz: [
      { q: "How long is the Writing test?", options: ["30 minutes", "45 minutes", "60 minutes", "90 minutes"], answer: 2, why: "Writing is 60 minutes: about 20 for Task 1 and 40 for Task 2." },
      { q: "A wrong answer in Reading or Listening...", options: ["loses a mark", "loses half a mark", "gives no mark but loses nothing", "cancels a right answer"], answer: 2, why: "There is no penalty, so always write an answer." },
      { q: "Your four parts are 7, 7, 6 and 6.5. What is the overall band?", options: ["6.5", "7", "6.75", "6"], answer: 0, why: "The average is 6.625, which rounds to 6.5." },
      { q: "Which part counts for more in Writing?", options: ["Task 1", "Task 2", "They are equal", "The part you write first"], answer: 1, why: "Task 2 is worth about twice as much as Task 1." },
    ],
  },
  {
    id: "l2",
    title: "Lesson 2: Listening",
    minutes: 30,
    intro: "Listening is 30 minutes, 4 recordings, 40 questions. You hear each recording once.",
    sections: [
      {
        h: "The four sections",
        points: [
          "Section 1: a conversation about an everyday thing (a booking, a form). Usually the easiest.",
          "Section 2: one person talking about a normal subject (a tour, a service).",
          "Section 3: 2–4 people talking about study (a student and a teacher).",
          "Section 4: a lecture on an academic subject. Usually the hardest. There is no break between the questions.",
        ],
      },
      {
        h: "How to get marks",
        points: [
          "Use the pause before each part. Read the questions fast. Underline key words and guess what kind of answer you need: a number, a name, a place, a time.",
          "The recording changes words. The answer is often said in different words from the question. This is called paraphrase.",
          "Watch for distractors: the speaker says one answer, then changes it. Wait for the final answer.",
          "Follow the word limit exactly. 'ONE WORD ONLY' means one word. '19' and 'nineteen' are both fine when the key allows it, but check the rule.",
          "Spell correctly. Wrong spelling = no mark. Practise names (letter by letter), numbers, dates, times and plurals (does the answer need an 's'?).",
          "On the computer you type as you listen, and you only get a short time at the end to check (about 2 minutes). Do not leave checking for later. Be careful the first time.",
        ],
      },
      {
        h: "Practice routine",
        points: [
          "Do whole sections, then check every wrong answer with the audioscript at the back of your book. Ask: did I miss the word, or not know it?",
          "Write wrong answers in the Errors tab. Look for patterns: spelling? numbers? distractors?",
        ],
      },
    ],
    quiz: [
      { q: "The speaker says 'Thursday... no, sorry, Friday.' What is the answer?", options: ["Thursday", "Friday", "Either", "Neither"], answer: 1, why: "The speaker changed the answer. This is a distractor." },
      { q: "The question says ONE WORD ONLY. You write 'the library'. Is it right?", options: ["Yes", "No, it is two words", "Only if you spell it correctly", "It depends on the speaker"], answer: 1, why: "You must follow the word limit exactly." },
      { q: "Which section is usually the hardest?", options: ["Section 1", "Section 2", "Section 3", "Section 4"], answer: 3, why: "Section 4 is an academic lecture." },
    ],
  },
  {
    id: "l3",
    title: "Lesson 3: Reading",
    minutes: 30,
    intro: "Reading is 60 minutes with 3 long texts and 40 questions. Time is the biggest problem.",
    sections: [
      {
        h: "Time plan",
        points: [
          "About 20 minutes per text. If a question takes too long, guess and move on. You can come back.",
          "Passage 3 is usually the hardest. Do not spend 30 minutes on Passage 1.",
          "Write your answers on the computer as you go. There is no extra time at the end.",
        ],
      },
      {
        h: "Two skills: skimming and scanning",
        points: [
          "Skimming: read quickly to learn the main idea of the text and each paragraph. Read the title, the first sentence of each paragraph.",
          "Scanning: look for a special word, name, number or date to find an answer. Do not read every word.",
        ],
      },
      {
        h: "Question types that cost marks",
        points: [
          "True / False / Not Given: TRUE = the text says the same. FALSE = the text says the opposite. NOT GIVEN = the text does not say. Do not use your own knowledge.",
          "Yes / No / Not Given: the same idea but for the writer's opinion.",
          "Matching headings: match each heading to the main idea of the paragraph. Look at meaning, not just matching words.",
          "Sentence, summary and note completion: follow the word limit. Copy the words exactly as in the text. Spelling counts.",
          "Multiple choice: remove the clearly wrong options first.",
        ],
      },
      {
        h: "Practice routine",
        points: [
          "Do one passage in 20 minutes. Mark it. For each wrong answer, find the sentence in the text that gives the answer, and say why you missed it.",
          "Look for the same mistake again and again, for example: confusing False with Not Given.",
        ],
      },
    ],
    quiz: [
      { q: "The text does not mention the statement at all. The answer is...", options: ["True", "False", "Not Given", "Yes"], answer: 2, why: "If the text does not say, it is Not Given." },
      { q: "About how long should you spend on each passage?", options: ["10 minutes", "20 minutes", "30 minutes", "40 minutes"], answer: 1, why: "60 minutes divided by 3 passages." },
      { q: "Matching headings: you should match...", options: ["the same words", "the main idea of the paragraph", "the longest heading", "the last sentence"], answer: 1, why: "Headings match meaning, not just words." },
    ],
  },
  {
    id: "l4",
    title: "Lesson 4: Writing Task 1",
    minutes: 40,
    intro: "Task 1 (Academic): describe a chart, graph, table, map or process. At least 150 words, about 20 minutes. Do not give your opinion.",
    sections: [
      {
        h: "Structure (4 paragraphs)",
        points: [
          "Paragraph 1: Introduction. One sentence. Say what the chart shows, in your own words (paraphrase the title).",
          "Paragraph 2: Overview. The 2–3 most important points (biggest, smallest, main change). No small details or numbers. This paragraph is very important for your Task Achievement mark.",
          "Paragraphs 3 and 4: Details. Group the data in a logical way. Use numbers and dates to support each point.",
          "No conclusion. Task 1 is a report, not an essay.",
        ],
      },
      {
        h: "Tenses",
        points: [
          "Dates in the past: use the past tense. Dates in the future: use future forms. No date: use the present tense.",
          "Do not change tense for no reason. Use the passive only when natural (often for processes).",
        ],
      },
      {
        h: "Useful language",
        points: [
          "Going up: rise, increase, climb, grow. Very big: soar, rocket (use only for a very big change).",
          "Going down: fall, drop, decline, decrease.",
          "No change: remain stable, level off. Up and down: fluctuate.",
          "Highest point: peak at / a peak of. Lowest point: hit a low of.",
          "Small change: slight, marginal. Big change: significant, considerable. Slowly: gradually. Quickly: rapidly, dramatically.",
          "Maps: located in the north-east of..., to the south of..., be replaced by..., be demolished, be extended.",
        ],
      },
      {
        h: "Common mistakes",
        points: [
          "No overview. Copying the question. Writing every number (group them instead). Giving opinions. Changing tenses. Writing under 150 words.",
        ],
      },
    ],
    quiz: [
      { q: "Where does the overview go?", options: ["After the conclusion", "After the introduction, in its own paragraph", "In every paragraph", "It is not needed"], answer: 1, why: "A clear overview paragraph after the introduction is best." },
      { q: "Does Task 1 need a conclusion?", options: ["Yes", "No", "Only for maps", "Only for graphs"], answer: 1, why: "Task 1 is a report. It has no conclusion." },
      { q: "The chart shows 1990 to 2010. Which tense?", options: ["Present simple", "Past simple", "Future", "Present perfect only"], answer: 1, why: "Past dates use the past tense." },
    ],
  },
  {
    id: "l5",
    title: "Lesson 5: Writing Task 2",
    minutes: 40,
    intro: "Task 2 is an essay. At least 250 words, about 40 minutes. It is worth more than Task 1, so give it the time it needs.",
    sections: [
      {
        h: "The main essay types",
        points: [
          "Opinion: 'Do you agree or disagree?' Give your clear position.",
          "Discussion: 'Discuss both views and give your opinion.' Explain both sides.",
          "Advantages and disadvantages: write about both. Sometimes you must say which is bigger.",
          "Problem and solution: say the causes or problems, then the solutions.",
          "Two questions: answer both questions in different paragraphs.",
          "Read the question slowly. Answer every part of it. This is Task Response.",
        ],
      },
      {
        h: "Plan first (5 minutes)",
        points: [
          "Decide your opinion. Write 2 main ideas for 2 body paragraphs. Think of one reason or example for each.",
          "A good plan saves time and stops you changing your mind in the middle.",
        ],
      },
      {
        h: "Structure (4–5 paragraphs)",
        points: [
          "Introduction: paraphrase the question, then state your position (your 'thesis').",
          "Body paragraph 1 and 2: one main idea each. Idea → explain → example. Use examples from general knowledge.",
          "Conclusion: restate your position in a short paragraph. No new ideas.",
          "Use the last 5 minutes to read and correct mistakes. Check spelling, articles (a/the) and plurals.",
        ],
      },
      {
        h: "What stops you at band 6",
        points: [
          "Ideas that are not developed. Starting almost every sentence with a linker (Firstly, However, Moreover...). Informal words (kids, a lot of, stuff). Repeating the same words. Many small grammar mistakes. Writing under 250 words.",
          "Do not start a sentence with 'But', 'Because' or 'Because of'. Use 'However' or 'Owing to' instead.",
        ],
      },
    ],
    quiz: [
      { q: "You should put your opinion...", options: ["only in the conclusion", "in the introduction and keep it the same", "in the middle", "nowhere"], answer: 1, why: "Show a clear position early and keep it consistent." },
      { q: "Which is informal and should be avoided?", options: ["children", "approximately", "kids", "consequently"], answer: 2, why: "'Kids' is informal." },
      { q: "A 'mechanical' essay usually...", options: ["uses many different tenses", "starts most sentences with a linker", "is too long", "has no paragraphs"], answer: 1, why: "Using a linker to start nearly every sentence holds you at band 6." },
    ],
  },
  {
    id: "l6",
    title: "Lesson 6: Speaking",
    minutes: 30,
    intro: "Speaking is 11–14 minutes with an examiner. It is recorded. Talk naturally, in clear sentences, and keep going.",
    sections: [
      {
        h: "The three parts",
        points: [
          "Part 1 (4–5 minutes): easy questions about you: home, work, study, hobbies. Give short answers with a reason or example (2–3 sentences).",
          "Part 2 (3–4 minutes): you get a card with a topic and 4 points. You have 1 minute to prepare (write notes), then talk for up to 2 minutes. Try to use the full time.",
          "Part 3 (4–5 minutes): a deeper discussion about the Part 2 topic. Give longer answers with reasons, examples and your opinion. Show that you can compare and explain.",
        ],
      },
      {
        h: "How to sound fluent",
        points: [
          "Keep going. It is better to say a simple sentence than to stop for a long time.",
          "Answer + reason + example. 'I like cooking because it relaxes me. For example, after work I make rice and stew.'",
          "Use natural linkers: and, but, because, also, for example, on the other hand. Repeating them is fine. Do not use formal writing words like 'furthermore' for simple questions.",
          "If you make a mistake, correct yourself calmly and continue.",
          "'Umm' and 'ahh' too many times lowers your score. A short 'well...' is fine.",
        ],
      },
      {
        h: "What the examiner marks",
        points: [
          "Fluency and Coherence: speaking at length, clearly organised ideas.",
          "Vocabulary: a good range, natural phrases, paraphrase when you forget a word.",
          "Grammar: a mix of simple and complex sentences, with few mistakes.",
          "Pronunciation: clear sounds, word stress, rhythm and intonation. Speak clearly, not too fast.",
        ],
      },
      {
        h: "Practice",
        points: [
          "Record yourself on your phone. Listen back. Count 'umm' sounds, repeated words, and grammar errors.",
          "Practise Part 2 with a 1-minute timer for notes and a 2-minute timer for talking.",
        ],
      },
    ],
    quiz: [
      { q: "In Part 2, how long should you try to talk?", options: ["30 seconds", "About 1 minute", "Up to 2 minutes", "5 minutes"], answer: 2, why: "Try to use the full 1–2 minutes." },
      { q: "A good Part 1 answer is...", options: ["one word", "a reason or example added", "very long", "memorised"], answer: 1, why: "Add a reason or an example." },
      { q: "Which do you NOT need to worry about in speaking?", options: ["Repeating 'and' and 'but'", "Long silent pauses", "Speaking very unclearly", "Stopping often"], answer: 0, why: "Repeating simple linkers is fine in speech." },
    ],
  },
  {
    id: "l7",
    title: "Lesson 7: Vocabulary and grammar habits",
    minutes: 30,
    intro: "To reach a high band you need accurate words and sentences, not only difficult words.",
    sections: [
      {
        h: "Vocabulary",
        points: [
          "Learn words in groups (collocations): 'take a risk', 'pose a threat', 'raise awareness'. They sound natural.",
          "Learn all forms: crime, criminal, criminal (adjective), criminalise.",
          "Use words only when you are 100% sure. A simple correct word is better than a difficult wrong word.",
          "Paraphrase carefully. 'People' can stay as 'people'. 'Song' is not a paraphrase of 'music'.",
          "Topics to learn: crime, education, environment, government, cities, technology, health, work. Use the Vocabulary tab every day.",
        ],
      },
      {
        h: "Grammar that costs marks",
        points: [
          "Articles (a/an/the). Plurals. Tenses. Subject-verb agreement. Punctuation.",
          "Uncountable nouns have no 's' and no 'a': information, advice, research, equipment, knowledge, progress. Say 'a piece of advice'.",
          "Mix simple and complex sentences: although..., which..., if..., while...",
          "Proofread: read your writing once only for grammar errors.",
        ],
      },
      {
        h: "Linking words",
        points: [
          "Writing: use a range inside paragraphs (for example, as a result, although, despite). Do not begin nearly every sentence with one.",
          "Speaking: simple is good (and, but, because, so, for example).",
        ],
      },
    ],
    quiz: [
      { q: "Which is correct?", options: ["many informations", "much information", "an information", "informations are"], answer: 1, why: "'Information' is uncountable." },
      { q: "A good way to learn new words is...", options: ["one by one, without examples", "in groups with natural phrases", "only difficult words", "by copying a dictionary"], answer: 1, why: "Collocations help you use words naturally." },
    ],
  },
  {
    id: "g1",
    title: "Lesson 8: Complex sentences (band 7 grammar)",
    minutes: 40,
    intro: "A quarter of your Writing and Speaking marks is Grammatical Range and Accuracy. Band 7 needs a variety of complex sentences, and many sentences with no errors.",
    sections: [
      {
        h: "Why only simple sentences keep you at band 5 or 6",
        points: [
          "Simple sentences (subject + verb) are easy, but too many of them look basic. Examiners want a mix of simple and complex structures.",
          "Complex does not mean long or difficult. It means one sentence joins two ideas with a linking structure.",
          "Accuracy matters as much as range. A short correct sentence is better than a long sentence with mistakes.",
        ],
      },
      {
        h: "Five patterns you can use every time",
        points: [
          "1. Contrast: although / while / whereas. 'Although the cost is high, many people accept it.' (Do not add 'but': Although ..., but ... is wrong.)",
          "2. Relative clauses: who (people), which (things), where (places). 'Cities where public transport is cheap have less traffic.'",
          "3. Reason: since / as, or because in the middle of a sentence. 'Fewer people drive, since buses are cheaper.'",
          "4. If-sentences. Real: 'If governments invest in trains, congestion will fall.' Unreal: 'If universities focused only on job skills, society would lose important research.'",
          "5. Participle and passive: 'Prices rose steadily, reaching 95% by 2020.' 'A new bridge has been built.'",
        ],
      },
      {
        h: "Three errors that cost marks",
        points: [
          "Comma splice: two full sentences joined by a comma. Wrong: 'The cost is high, people still buy it.' Fix: 'Although the cost is high, people still buy it.' or use a semicolon or a full stop.",
          "Fragment: an incomplete sentence. Wrong: 'Because it is expensive.' Fix: 'Many people do not buy it because it is expensive.'",
          "Double connector: although ... but ... / because ... so ... in one sentence. Use only one.",
        ],
      },
      {
        h: "Practice routine",
        points: [
          "Take 5 simple sentences from your last essay. Rewrite each one with one of the five patterns. Compare them with the 'Band 6 → 7' page in Model answers.",
          "After you write, check every sentence has a subject and a verb, and that there is only one connector.",
        ],
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["The cost is high, people still buy it.", "Although the cost is high, people still buy it.", "Although the cost is high, but people still buy it.", "The cost is high although, people still buy it."], answer: 1, why: "Use 'although' OR 'but', not both. The first sentence is a comma splice." },
      { q: "Which uses a relative clause correctly?", options: ["The people which live there are happy.", "The people who live there are happy.", "The place who we visited was quiet.", "The thing who I bought was cheap."], answer: 1, why: "Use 'who' for people, 'which' for things, 'where' for places." },
      { q: "If the government ______ more in trains, congestion would fall.", options: ["invests", "invested", "will invest", "investing"], answer: 1, why: "'would fall' needs the unreal (second) conditional: If + past simple, would + verb." },
      { q: "Which one is NOT a complete sentence?", options: ["Because it is expensive.", "People buy it because it is cheap.", "It is expensive.", "Many people disagree."], answer: 0, why: "'Because it is expensive.' needs a main clause. It is a fragment." },
    ],
  },
  {
    id: "g2",
    title: "Lesson 9: Articles, plurals and agreement",
    minutes: 40,
    intro: "Small words cause many small errors, and small errors stop you reaching band 7 in Grammar. These rules fix the most common ones.",
    sections: [
      {
        h: "a / an / the / no article",
        points: [
          "a / an: one of many, or the first time you mention something. 'A study found that...'",
          "the: something specific or already known, or the only one. 'the government', 'the internet', 'the results of the study'.",
          "No article: general ideas with plural or uncountable nouns. 'Education is important.' 'Children need play.' 'Society benefits from research.'",
          "Common slips: 'the society' (usually just 'society'), 'the education' (general: 'education'), 'a information' (information has no a).",
        ],
      },
      {
        h: "Plurals and uncountable nouns",
        points: [
          "Uncountable nouns have no plural and no 'a': information, advice, research, equipment, progress, traffic, pollution.",
          "Write 'a piece of information', 'a lot of research', 'much traffic'. Do not write 'informations' or 'researches'.",
        ],
      },
      {
        h: "Subject and verb must agree",
        points: [
          "'The number of cars is rising.' (the number = singular). 'A number of cars are parked outside.' (a number of = many, plural).",
          "'Each of the students has a laptop.' 'One of the main reasons is cost.' (Find the real subject: each, one.)",
          "'Neither the teachers nor the student was surprised.' (The verb agrees with the noun nearest to it.)",
          "Uncountable nouns take a singular verb: 'The information is useful.' 'Traffic is a problem.'",
        ],
      },
      {
        h: "Keep the tense steady",
        points: [
          "General statements: present simple. Past data or past events: past simple. Changes up to now: present perfect.",
          "Do not switch tenses in the middle of a paragraph without a reason.",
        ],
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["The education is important for the society.", "Education is important for society.", "An education is important for a society.", "Education are important for society."], answer: 1, why: "General ideas use no article: Education ... society." },
      { q: "A number of students ______ late.", options: ["is", "are"], answer: 1, why: "'A number of' means many. It takes a plural verb." },
      { q: "Which is correct?", options: ["One of the main reason is cost.", "One of the main reasons is cost.", "One of the main reasons are cost.", "One of main reasons is cost."], answer: 1, why: "The subject is 'one', so use 'is'. After 'one of the', use a plural noun (reasons)." },
      { q: "The information ______ useful.", options: ["are", "is"], answer: 1, why: "'Information' is uncountable and takes a singular verb." },
    ],
  },
  {
    id: "g3",
    title: "Lesson 10: Punctuation and sentence control",
    minutes: 30,
    intro: "Punctuation errors are easy to avoid, and they lower both your Grammar and Coherence marks. Learn these rules once.",
    sections: [
      {
        h: "Commas",
        points: [
          "After an opening word or clause: 'However, ...', 'In addition, ...', 'Although it is expensive, ...'.",
          "Around extra information: 'Tokyo, the capital of Japan, is very large.'",
          "In lists: 'schools, hospitals and roads'.",
          "Never join two full sentences with only a comma. Use a full stop, a semicolon, or a connector.",
        ],
      },
      {
        h: "Full stops and sentence length",
        points: [
          "One main idea in each sentence. If a sentence is longer than about 30 words, split it.",
          "Always start a sentence with a capital letter. Write 'I' with a capital.",
        ],
      },
      {
        h: "Apostrophes and formal style",
        points: [
          "its = belongs to it ('the company changed its policy'). it's = it is.",
          "Do not use contractions in formal writing: write 'do not', 'cannot', 'it is'.",
          "Avoid '&', 'etc.', '...', and '!' in Task 1 and Task 2.",
        ],
      },
      {
        h: "Proofreading routine (last 5 minutes)",
        points: [
          "Read once only for grammar (articles, tenses, agreement). Read once for punctuation. Read once for spelling and numbers.",
          "In Task 1, check every number and unit against the chart.",
        ],
      },
    ],
    quiz: [
      { q: "Which punctuation is correct?", options: ["However it is expensive.", "However, it is expensive.", "However; it is expensive.", "However. it is expensive."], answer: 1, why: "Put a comma after an opening linker like 'However'." },
      { q: "The company changed ______ policy.", options: ["it's", "its", "its'", "it is"], answer: 1, why: "'its' shows possession. 'it's' means 'it is'." },
      { q: "Which sentence is formal and correct?", options: ["Many people don't agree.", "Many people do not agree.", "Lots of people dont agree.", "Many people don't agree!"], answer: 1, why: "Avoid contractions and exclamation marks in formal writing." },
      { q: "Which sentence is punctuated correctly?", options: ["The cost is high, many people still buy it.", "The cost is high; many people still buy it.", "The cost is high many people still buy it.", "The cost is high, and, many people still buy it."], answer: 1, why: "A semicolon can join two related full sentences. A comma alone cannot." },
    ],
  },
  {
    id: "l8",
    title: "Lesson 11: Test day on the computer",
    minutes: 20,
    intro: "Be ready for the real day. A calm start gives you extra marks.",
    sections: [
      {
        h: "Before",
        points: [
          "Check your test time, test centre and the ID the centre needs. Go early.",
          "Practise typing essays (no spellcheck) so you are fast and calm on the keyboard.",
          "Sleep well. Do light review only the day before.",
        ],
      },
      {
        h: "During the test",
        points: [
          "Listening: you type answers as you listen. You get only a short time to check at the end.",
          "Reading: watch the clock. Aim for 20 minutes per passage. Guess if you are stuck.",
          "Writing: 20 minutes for Task 1, then 40 for Task 2. Plan Task 2 for 5 minutes. Check the word count.",
          "Speaking: speak clearly, in full sentences. Do not memorise answers, because the examiner can tell.",
        ],
      },
      {
        h: "After",
        points: [
          "Results arrive in 1–5 days. If one part is low, you can plan a retake.",
        ],
      },
    ],
    quiz: [
      { q: "Should you memorise a speaking answer?", options: ["Yes, it is safer", "No, speak naturally", "Only for Part 1", "Only for Part 3"], answer: 1, why: "Memorised answers sound unnatural and can lose marks." },
    ],
  },
];
