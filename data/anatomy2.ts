import type { Anatomy } from "./anatomy";
// Speaking and Reading guides in plain English. Examples are written for this app.
// Ideas follow the public teaching on IELTS Liz (ieltsliz.com).

export const SPEAKING: Anatomy = {
  title: "Speaking: the three parts of the test",
  intro: "The Speaking test is a face-to-face talk with an examiner, 11 to 14 minutes. It has 3 parts and it is recorded. You are marked on four equal things: fluency and coherence, vocabulary, grammar, and pronunciation. The examiner marks your English, not your ideas.",
  order: "Part 1 (4–5 min) → Part 2 (3–4 min) → Part 3 (4–5 min)",
  parts: [
    {
      name: "Part 1: Questions about you",
      size: "4–5 minutes · answers of 2–3 sentences",
      job: "Easy warm-up questions about you: home, work or study, hobbies, food, daily life. The examiner wants to hear natural, relaxed English.",
      steps: [
        "Answer the question directly in the first few words.",
        "Add a reason ('because…').",
        "Add a small example or detail ('For instance, last week…').",
        "Stop after 2 or 3 sentences. Do not give one-word answers, and do not talk for a minute.",
      ],
      formula: "Answer + because + example.",
      example: [
        { text: "Do you like cooking? — Yes, I do, mostly because it helps me relax after a long day. At the weekend I often try new recipes with my sister.", why: "Direct answer, a reason, and a small personal example. About 25 words, which is the right size." },
        { text: "Do you work or study? — I work as a nurse at a city hospital. It can be tiring, but I really enjoy helping people.", why: "Short, clear, with a feeling added." },
      ],
      mistakes: [
        "Answers that are too short: 'Yes.' or 'I like it.' You must show your English.",
        "Answers that are too long (more than about 4 sentences).",
        "Learning answers by heart. Examiners notice it, and it lowers your fluency score.",
        "Saying 'I don't know' without trying. Say: 'I've never really thought about it, but I suppose…'",
      ],
      band: "Part 1 sets the first impression. Relax: it is the easiest part.",
      link: ["IELTS Liz: Part 1 topics", "https://ieltsliz.com/ielts-speaking-part-1-topics/"],
    },
    {
      name: "Part 2: The cue card",
      size: "1 minute to prepare · speak for up to 2 minutes",
      job: "You get a topic card. You talk alone, with no questions, for up to 2 minutes. The examiner stops you. This part shows if you can speak for a long time without stopping.",
      steps: [
        "Use the 1 minute to write 5–6 KEY WORDS only (not full sentences), one for each bullet on the card.",
        "Start with a clear opening: 'I'd like to talk about…'.",
        "Follow the bullet points on the card in order. They are your outline.",
        "Use the story pattern: what it is, when and where, what happened, why it matters to you.",
        "If you finish early, add a feeling or a result ('Looking back, I think…'). Aim for the full 2 minutes.",
        "Use past tense for past events. Do not change tense by mistake.",
      ],
      formula: "I'd like to talk about [topic]. It was [when/where]. [What happened.] The reason it is special is… Overall, I feel…",
      example: [
        { text: "I'd like to talk about a teacher who influenced me. Her name was Mrs Okafor, and she taught me English when I was 14.", why: "Clear opening. Answers the first bullet (who). Uses past tense." },
        { text: "What I remember most is how patient she was. For example, when I was too shy to speak, she let me read aloud in a small group first.", why: "Gives a reason and a specific example. This is how you fill 2 minutes." },
        { text: "Looking back, I think she is the reason I am studying English today.", why: "A closing line with a feeling and a result. It finishes the talk well." },
      ],
      mistakes: [
        "Stopping after 40 seconds. Keep going: add details, feelings, examples.",
        "Writing full sentences in the prep minute. You waste time. Keywords only.",
        "Going off topic. Stay with the card.",
        "Panicking at a pause. A one-second pause is fine. Say 'Let me think…'.",
        "Worrying that the story must be true. It does not. The examiner is not checking facts.",
      ],
      band: "Long, connected answers with past, present and future grammar help you move from Band 6 to Band 7.",
      link: ["IELTS Liz: Going off topic in Part 2", "https://ieltsliz.com/going-off-topic-in-ielts-speaking-part-2/"],
    },
    {
      name: "Part 3: Discussion",
      size: "4–5 minutes · answers of 4–6 sentences",
      job: "The examiner asks harder, more general questions linked to the Part 2 topic. They are about society, not about you. You need longer, more developed answers and your opinion.",
      steps: [
        "Give your opinion first: 'I think…' or 'In my view…'.",
        "Give a reason. Then an example about people in general or about your country.",
        "Look at the question word. Why → reasons. How is it different → compare past and now. What will happen → future. Should → opinion with reasons.",
        "Use more advanced language: 'tend to', 'on the whole', 'it depends on'.",
        "If you do not know, say something general and give a reason. Do not stay silent.",
      ],
      formula: "I think [opinion]. This is mainly because [reason]. For example, [general example]. That said, [other side].",
      example: [
        { text: "Why do some people prefer to work from home? — I think it mainly comes down to saving time and money, because people don't have to commute. For example, in big cities, travelling to work can take two hours a day. That said, some people miss the social side of an office.", why: "Opinion, reason, general example, and a balanced ending. About 50 words: a strong Part 3 answer." },
      ],
      mistakes: [
        "Using Part 1 style short answers. Part 3 needs developed answers.",
        "Talking only about yourself. Talk about people in general.",
        "Not explaining your idea. Always ask yourself: why?",
        "Repeating the same word again and again. Use synonyms.",
      ],
      band: "Bands 7 and above are often decided here: ideas explained clearly, with a range of vocabulary and grammar.",
      link: ["IELTS Liz: Common mistake in Part 3", "https://ieltsliz.com/common-mistake-in-speaking-part-3/"],
    },
    {
      name: "The 4 marking criteria",
      size: "Each is worth 25%",
      job: "The examiner scores you on these four. Know them so you can train each one.",
      steps: [
        "Fluency and coherence: keep talking at a steady pace with few long pauses. Link ideas with because, but, so, although. Small corrections are fine.",
        "Vocabulary: use a range of words, including topic words and some less common ones, used correctly. If you forget a word, explain it in other words.",
        "Grammar: mix simple and complex sentences (if, when, because, although). Accuracy matters, but small mistakes are allowed at Band 7.",
        "Pronunciation: be clear. Stress the important words and let your voice go up and down. You do NOT need a British or American accent.",
      ],
      example: [],
      mistakes: [
        "Speaking too fast to look fluent. Clear and steady is better.",
        "Using very rare words that you cannot say or use correctly.",
        "Trying to hide your accent. Clarity is what matters.",
      ],
      link: ["IELTS Liz: Fillers (umm, ahh)", "https://ieltsliz.com/saying-umm-ahh-in-ielts-speaking/"],
    },
    {
      name: "Sounding natural",
      size: "Use throughout",
      job: "Small phrases that make you sound relaxed and give you thinking time.",
      steps: [
        "Thinking time: 'That's an interesting question…', 'Let me think…', 'Well, to be honest…'.",
        "Giving an opinion: 'In my view…', 'As far as I'm concerned…', 'I'd say…'.",
        "Adding a reason: 'The main reason is…', 'That's because…'.",
        "Correcting yourself: 'Sorry, I mean…', 'What I meant was…'. Self-correction is normal and good.",
        "Not knowing a word: 'It's a kind of…', 'It's something you use to…'.",
      ],
      example: [],
      mistakes: ["Using the same filler ('you know', 'like') in every sentence."],
      link: ["IELTS Liz: Self-correction", "https://ieltsliz.com/ielts-speaking-self-correction/"],
    },
  ],
};

export const READING: Anatomy = {
  title: "Reading: how to beat each question type",
  intro: "Reading has 3 passages and 40 questions in 60 minutes. Each question is one mark. The passages get harder, so do not spend more than about 20 minutes on each. Check with your test centre how the computer test handles transfer time, and do not count on extra time.",
  order: "Method first, then each question type",
  parts: [
    {
      name: "Method and timing",
      size: "About 20 minutes per passage",
      job: "A simple plan so you do not run out of time.",
      steps: [
        "Read the questions first (about 30 seconds). See what kind they are.",
        "Skim the passage for 2 minutes: the title, the first line of each paragraph, the last line. Get the main idea and where things are.",
        "Answer in question order for most types. Find each answer by scanning for key words, numbers and names, and their synonyms.",
        "Never spend more than about 1.5 minutes on one question. Guess, move on, and come back if you have time.",
        "Write an answer for every question. There is no penalty for a wrong answer.",
        "Spelling counts. Check spelling and the word limit (for example: NO MORE THAN TWO WORDS).",
      ],
      example: [],
      mistakes: [
        "Reading every word slowly. You will not finish.",
        "Using your own knowledge. The answer is always in the text.",
        "Looking for the same words as the question. The text almost always uses different words (synonyms).",
      ],
      band: "Most students lose marks because of time, not English. Practise with a timer.",
      link: ["IELTS Liz: Improve your score", "https://ieltsliz.com/ielts-reading-tips-how-can-i-improve-my-score/"],
    },
    {
      name: "True / False / Not Given",
      size: "Usually 5–7 questions · answers in text order",
      job: "Check if a statement agrees with the text, disagrees, or is not mentioned.",
      steps: [
        "Find the part of the text about the same idea (scan for key words and synonyms).",
        "Read that part carefully.",
        "TRUE: the text says the same thing in different words.",
        "FALSE: the text says the opposite, or clearly something different.",
        "NOT GIVEN: the text does not say enough to decide. It may be true in real life, but it is not in the text.",
        "Watch small words: all, some, only, never, always, most, first, more than.",
      ],
      example: [
        { text: "Text: 'Most of the participants were under 30.'  Statement: 'All participants were under 30.'", why: "FALSE. 'Most' means not all, so the text says something different from 'all'." },
        { text: "Text: 'The experiment was repeated twice.'  Statement: 'The experiment was successful.'", why: "NOT GIVEN. Repeating it says nothing about success." },
      ],
      mistakes: [
        "Choosing FALSE when the answer is NOT GIVEN. FALSE needs the text to say the opposite.",
        "Using your general knowledge.",
        "Not reading the whole sentence. One small word can change the meaning.",
      ],
      band: "This type costs many students marks. Practise it often.",
      link: ["IELTS Liz: True False Not Given tips", "https://ieltsliz.com/ielts-true-false-not-given-essential-tips/"],
    },
    {
      name: "Matching headings",
      size: "Usually 5–7 questions · NOT in text order",
      job: "Match a heading to each paragraph. The heading must give the MAIN IDEA of the whole paragraph.",
      steps: [
        "Read the list of headings first. Underline the key idea of each one.",
        "Read the first and last sentence of paragraph A. Skim the middle.",
        "Ask: what is this paragraph mostly about? Not: what is one detail inside it?",
        "Choose the heading that covers the whole paragraph. Cross it out.",
        "Do the easy paragraphs first. Fewer headings are left for the hard ones.",
        "There are more headings than paragraphs, so some headings will not be used.",
      ],
      example: [
        { text: "Heading: 'A busy brain at night'. Paragraph: explains how the brain stays active during sleep and what it does.", why: "The main idea matches. Another heading might repeat one word from the paragraph but cover only a small detail. That is a trap." },
      ],
      mistakes: [
        "Matching a heading because one word repeats. Match the idea.",
        "Skipping the list of headings.",
        "Using the same heading twice. Each one is used only once.",
      ],
      link: ["IELTS Liz: Matching headings", "https://ieltsliz.com/ielts-reading-matching-headings/"],
    },
    {
      name: "Sentence and summary completion",
      size: "Usually 4–8 questions · in text order",
      job: "Fill gaps with words from the passage. Follow the word limit exactly.",
      steps: [
        "Read the sentence with the gap. What kind of word is missing: noun, verb, number, adjective?",
        "Scan for the key words around the gap, then find the same idea in the text.",
        "Copy the exact word(s) from the text. Do not change the form.",
        "Check the word limit. 'NO MORE THAN TWO WORDS' means 1 or 2 words. A number counts as one word.",
        "Read the sentence again with your answer. Does it make sense and fit the grammar?",
      ],
      example: [
        { text: "Gap: 'Plants in this region store water in their ______.'  Text: 'The thick leaves hold moisture for long periods.'", why: "Answer: 'leaves'. 'store water' and 'hold moisture' mean the same. The answer is a noun taken from the text." },
      ],
      mistakes: [
        "Writing too many words. It is marked wrong.",
        "Spelling mistakes in a word that is right there in the passage.",
        "Changing the word form (for example 'leaf' for 'leaves').",
      ],
      link: ["IELTS Liz: Reading overview", "https://ieltsliz.com/ielts-reading/"],
    },
    {
      name: "Multiple choice",
      size: "Usually 3–6 questions · in text order",
      job: "Choose the best answer. Wrong choices look attractive because they use words from the text.",
      steps: [
        "Read the question, then find the part of the text. Read all of it, not one line.",
        "Cross out answers that are clearly wrong.",
        "Check each remaining answer against the text. Wrong answers often use words from the passage but change the meaning.",
        "Choose the one that matches the meaning, not the words.",
      ],
      example: [],
      mistakes: ["Choosing an answer because a word from the text appears in it.", "Not reading the whole paragraph."],
      link: ["IELTS Liz: Reading overview", "https://ieltsliz.com/ielts-reading/"],
    },
    {
      name: "Matching information and features",
      size: "Usually 4–7 questions · NOT in text order",
      job: "Find which paragraph has a piece of information, or match items (people, places) to statements.",
      steps: [
        "Read the statements first. Underline key words.",
        "Do the ones with names, dates or unusual words first. They are the easiest to find.",
        "For each one, scan the passage, then read the sentences around it carefully. The idea is paraphrased.",
        "In 'matching features', a letter may be used more than once. Check the instructions.",
      ],
      example: [],
      mistakes: ["Spending too long on one hard item.", "Matching on one repeated word instead of the full idea."],
      link: ["IELTS Liz: Reading overview", "https://ieltsliz.com/ielts-reading/"],
    },
  ],
};

export const SPEAKING_GLUE: [string, string][] = [
  ["Starting your answer", "Well, … / Actually, … / To be honest, … / I'd say…"],
  ["Giving a reason", "The main reason is… / That's because… / The thing is…"],
  ["Giving an example", "For example… / For instance… / Like when I…"],
  ["Showing contrast", "On the other hand,… / However,… / Having said that,…"],
  ["Buying time", "That's an interesting question… / Let me think… / Hmm, good question."],
];
