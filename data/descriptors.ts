// Paraphrased from the public IELTS band descriptors (Writing: version updated May 2023; Speaking: public version).
// Always check ielts.org for the current wording.

export type Criterion = { name: string; bands: Record<number, string>; jump: string };
export type DescSet = { title: string; criteria: Criterion[] };

export const DESC: Record<"writing1" | "writing2" | "speaking", DescSet> = {
  writing1: {
    title: "Writing Task 1 (Academic)",
    criteria: [
      {
        name: "Task Achievement",
        bands: {
          9: "Every requirement is fully and appropriately met. Content lapses are extremely rare.",
          8: "Covers all requirements appropriately and sufficiently. Key features are skilfully selected, clearly presented, highlighted and illustrated. Occasional omissions only.",
          7: "Covers the task. Content is relevant and accurate, with a clear overview. Data is categorised sensibly and main trends or differences are identified. Key features could be illustrated more fully.",
          6: "Focuses on the task. Key features are adequately covered and a relevant overview is attempted. Data is used to support points, but some details may be missing, excessive or inaccurate.",
          5: "Generally addresses the task, but key features are not adequately covered. Detail is mechanical and there may be no data to support it. There may be no clear overview.",
        },
        jump: "6 → 7: write a clear overview of the main trends or differences, and group the data instead of listing every number.",
      },
      {
        name: "Coherence and Cohesion",
        bands: {
          9: "Message followed effortlessly. Cohesion rarely draws attention. Paragraphing is skilful.",
          8: "Followed with ease. Information is logically sequenced and cohesion well managed. Paragraphing is sufficient and appropriate.",
          7: "Logically organised with clear progression. A range of cohesive devices, including reference and substitution, is used flexibly, with some over- or under-use.",
          6: "Generally coherent with clear overall progression. Cohesive devices are used, but linking may be faulty or mechanical, and reference or substitution may be unclear or repetitive.",
          5: "Organisation is evident but not wholly logical. Ideas can be followed, but sentences aren't fluently linked. Cohesive devices are limited or overused and may be inaccurate.",
        },
        jump: "6 → 7: stop starting most sentences with a linker. Use reference words (this, these, the latter) and vary how you connect ideas.",
      },
      {
        name: "Lexical Resource",
        bands: {
          9: "Full flexibility and precise use. Very natural, sophisticated control. Spelling and word-formation errors extremely rare.",
          8: "A wide resource fluently and flexibly used for precise meaning. Skilful use of uncommon or idiomatic items despite occasional slips in word choice or collocation.",
          7: "Enough resource for some flexibility and precision. Some less common items, with awareness of style and collocation, though inappropriacies occur. Only a few spelling or word-formation errors.",
          6: "Generally adequate for the task. Meaning is clear despite a restricted range or imprecise word choice. Risk-takers show wider vocabulary with more errors. Some spelling and word-formation errors.",
          5: "Limited but minimally adequate. Simple words may be accurate, but the range allows little variation. Frequent word-choice errors. Spelling errors may be noticeable.",
        },
        jump: "6 → 7: vary your data language (rose, climbed, peaked), use correct collocations, and make sure every less common word is right.",
      },
      {
        name: "Grammatical Range and Accuracy",
        bands: {
          9: "A wide range used with full flexibility and control. Errors are extremely rare.",
          8: "A wide range flexibly and accurately used. The majority of sentences are error-free. Occasional non-systematic errors.",
          7: "A variety of complex structures with some flexibility and accuracy. Error-free sentences are frequent. A few errors persist but don't impede communication.",
          6: "A mix of simple and complex forms, but flexibility is limited. Complex structures are less accurate than simple ones. Errors occur but rarely impede communication.",
          5: "A limited, repetitive range. Complex sentences are attempted but tend to be faulty. Errors may be frequent and punctuation faulty.",
        },
        jump: "6 → 7: write complex sentences (although, which, while) and make most sentences error-free. Proofread for articles, plurals and tense.",
      },
    ],
  },
  writing2: {
    title: "Writing Task 2",
    criteria: [
      {
        name: "Task Response",
        bands: {
          9: "The prompt is addressed and explored in depth. A clear, fully developed position directly answers the question. Ideas are relevant, fully extended and well supported.",
          8: "The prompt is appropriately and sufficiently addressed. A clear, well-developed position. Ideas are relevant, well extended and supported, with occasional lapses.",
          7: "Main parts of the prompt are addressed. A clear, developed position. Main ideas are extended and supported, but there may be over-generalising or a lack of focus and precision in support.",
          6: "Main parts are addressed, though some more fully than others. A position is presented but conclusions may be unclear or repetitive. Some ideas are underdeveloped or the support is weak.",
          5: "Main parts are incompletely addressed. A position is expressed but development is not always clear. Ideas are limited and underdeveloped, with irrelevant detail.",
        },
        jump: "6 → 7: answer every part of the question, state a clear position, and extend each main idea with a specific explanation or example.",
      },
      {
        name: "Coherence and Cohesion",
        bands: {
          9: "Followed effortlessly. Cohesion rarely attracts attention. Paragraphing is skilfully managed.",
          8: "Followed with ease. Ideas are logically sequenced and cohesion is well managed. Paragraphing is sufficient and appropriate.",
          7: "Logically organised with clear progression. A range of cohesive devices is used flexibly, with some over- or under-use. Paragraphing is generally effective.",
          6: "Generally coherent with clear overall progression. Cohesive devices are used to some effect but can be faulty or mechanical. Paragraphing may not always be logical.",
          5: "Organisation is evident but not wholly logical. Linking is limited or overused. Paragraphing may be inadequate or missing.",
        },
        jump: "6 → 7: one central idea per paragraph, and link with variety, not 'Firstly… Secondly… Moreover…' at the start of every sentence.",
      },
      {
        name: "Lexical Resource",
        bands: {
          9: "Full flexibility and precision. Very natural, sophisticated control of vocabulary. Errors extremely rare.",
          8: "Wide resource used fluently and flexibly. Skilful use of uncommon or idiomatic items despite occasional collocation slips.",
          7: "Sufficient for some flexibility and precision. Some less common items; awareness of style and collocation, though inappropriacies occur. Few spelling or word-formation errors.",
          6: "Generally adequate. Meaning is clear despite a restricted range or imprecision. Risk-taking brings more variety and more errors. Some spelling and word-formation errors.",
          5: "Limited but minimally adequate. Simple words may be accurate but allow little variation. Frequent word-choice errors. Spelling may cause some difficulty.",
        },
        jump: "6 → 7: use topic vocabulary and natural collocations (take risks, pose a threat), avoid informal words, and keep spelling accurate.",
      },
      {
        name: "Grammatical Range and Accuracy",
        bands: {
          9: "A wide range with full flexibility and control. Errors extremely rare.",
          8: "A wide range flexibly and accurately used. The majority of sentences are error-free. Occasional non-systematic errors.",
          7: "A variety of complex structures with some flexibility and accuracy. Frequent error-free sentences. A few errors persist but don't impede.",
          6: "A mix of simple and complex forms with limited flexibility. Complex structures less accurate. Errors occur but rarely impede communication.",
          5: "Limited, repetitive structures. Complex sentences tend to be faulty. Errors may be frequent and punctuation faulty.",
        },
        jump: "6 → 7: use conditionals, relative clauses and passives accurately, and make error-free sentences the norm.",
      },
    ],
  },
  speaking: {
    title: "Speaking",
    criteria: [
      {
        name: "Fluency and Coherence",
        bands: {
          9: "Fluent, with only very occasional repetition or self-correction. Any hesitation is to prepare content, never to find words or grammar. Topic development is fully coherent.",
          8: "Fluent, with only occasional repetition or self-correction. Hesitation is mostly content-related. Topic development is coherent, appropriate and relevant.",
          7: "Keeps going and produces long turns without noticeable effort. Some hesitation, repetition or self-correction, often mid-sentence, but it doesn't affect coherence. Uses discourse markers and connectives flexibly.",
          6: "Keeps going and is willing to produce long turns, though coherence may be lost at times through hesitation, repetition or self-correction. Uses discourse markers, not always appropriately.",
          5: "Usually keeps going but relies on repetition, self-correction or slow speech. Hesitates mid-sentence over basic words or grammar. Overuses certain connectives.",
        },
        jump: "6 → 7: speak for the full time without long searches for words, and recover smoothly when you stumble.",
      },
      {
        name: "Lexical Resource",
        bands: {
          9: "Total flexibility and precise use in all contexts. Sustained, accurate, idiomatic language.",
          8: "Wide resource, readily and flexibly used for all topics. Skilful use of less common or idiomatic items despite occasional slips. Effective paraphrase.",
          7: "Flexible across a variety of topics. Some less common and idiomatic items, with awareness of style and collocation. Effective paraphrase as required.",
          6: "Enough to discuss topics at length. Vocabulary may be inappropriate at times but meaning is clear. Generally able to paraphrase successfully.",
          5: "Enough for familiar and unfamiliar topics, but with limited flexibility. Attempts paraphrase, not always successfully.",
        },
        jump: "6 → 7: use topic-specific words and natural phrases, and paraphrase smoothly when you can't recall a word.",
      },
      {
        name: "Grammatical Range and Accuracy",
        bands: {
          9: "Precise and accurate structures at all times, apart from native-like slips.",
          8: "A wide range, flexibly used. The majority of sentences are error-free. Occasional non-systematic errors; a few basic errors may persist.",
          7: "A range of structures flexibly used. Error-free sentences are frequent. Simple and complex sentences are used effectively despite some errors.",
          6: "A mix of short and complex forms with limited flexibility. Errors are frequent in complex structures but rarely impede communication.",
          5: "Basic sentence forms are fairly well controlled. Complex structures are attempted but limited and nearly always contain errors.",
        },
        jump: "6 → 7: use complex sentences (if, because, although, relative clauses) with reliable accuracy.",
      },
      {
        name: "Pronunciation",
        bands: {
          9: "Uses a full range of features to convey precise or subtle meaning. Effortlessly understood.",
          8: "Uses a wide range of features. Sustains rhythm and flexible stress and intonation across long utterances. Easily understood; accent has minimal effect.",
          7: "Shows all the positive features of band 6 and some, but not all, of band 8.",
          6: "Uses a range of features with variable control. Chunking is generally appropriate. Some words are mispronounced but this only occasionally causes lack of clarity.",
          5: "Shows all the positive features of band 4 and some, but not all, of band 6.",
        },
        jump: "6 → 7: control rhythm, stress and intonation consistently, and speak in clear chunks, not at a rapid pace.",
      },
    ],
  },
};
