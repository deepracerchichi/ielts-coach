// Original practice items for the question types that lose the most marks.
// Passages are short and invented. Each answer has a reason, so every attempt teaches something.

export type DrillItem = { q: string; choices?: string[]; answer: string; why: string };
export type Drill = { id: string; type: string; title: string; howto: string; passage?: string; transcript?: boolean; items: DrillItem[] };

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

const BEAVER = `A
For more than 400 years, beavers were absent from Britain. They were hunted for their fur and for a substance used in medicine and perfume, and by the sixteenth century the last animals had disappeared. Their absence went almost unnoticed until scientists began to study how rivers had changed.

B
A beaver is an expert engineer. Using its strong teeth, it cuts down small trees and uses the branches, mud and stones to build a dam across a stream. Behind the dam a pool forms, and in the middle of the pool the beaver builds a lodge where the family sleeps and raises its young.

C
These pools turn out to be valuable for many other species. Frogs, fish and dragonflies all appear in greater numbers around beaver ponds, and birds such as ducks use them for feeding. The dams also hold back water during heavy rain, which reduces the risk of flooding in towns further downstream.

D
Not everyone welcomes the animals. Some farmers report that beavers flood their fields and damage valuable trees, and in a few areas the cost of repairs has been high. Wildlife groups argue that these problems can be solved by simple measures, such as protecting trunks with wire.

E
Several European countries have already returned beavers to the wild with success. In Germany, for instance, the population now exceeds 30,000, and officials there say the benefits clearly outweigh the costs. Experts in Britain are watching these results closely before deciding how widely to release the animals.`;
const BOX = ["dam", "farmers", "Germany", "reduce", "lodge", "fur", "rivers", "doctors"];

export const DRILLS: Drill[] = [
  {
    id: "tfng-bees", type: "True / False / Not Given", title: "Honeybees",
    howto: "TRUE = the text says the same. FALSE = the text says the opposite. NOT GIVEN = the text does not say. Use only the text, not what you know.",
    passage: "Honeybees live in large colonies that can contain up to 60,000 individuals. Each colony has a single queen, who lays as many as 1,500 eggs a day during the summer. Worker bees, which are all female, collect nectar and pollen, and they also clean the hive and protect it from intruders. Male bees, called drones, do not collect food; their only role is to mate with a queen. In winter, the workers form a tight cluster around the queen and shiver to keep her warm. Scientists are still investigating why bee populations have declined in many countries.",
    items: [
      { q: "A colony may have more than one queen.", choices: TFNG, answer: "FALSE", why: "'Each colony has a single queen' means one only. The statement says the opposite." },
      { q: "All worker bees are female.", choices: TFNG, answer: "TRUE", why: "'Worker bees, which are all female' says exactly this." },
      { q: "Drones help to collect nectar.", choices: TFNG, answer: "FALSE", why: "'Male bees, called drones, do not collect food.' Nectar is food, so the text says the opposite." },
      { q: "Pesticides are the main reason for the decline in bee numbers.", choices: TFNG, answer: "NOT GIVEN", why: "The text says scientists are still investigating the reason. Pesticides are never mentioned, so we cannot say true or false." },
      { q: "In winter, the workers keep the queen warm.", choices: TFNG, answer: "TRUE", why: "They 'form a tight cluster around the queen and shiver to keep her warm'." },
    ],
  },
  {
    id: "tfng-remote", type: "True / False / Not Given", title: "Working from home",
    howto: "Watch the small words: more than, most, all, only, mainly. They change the answer.",
    passage: "Since 2020, the number of people working from home at least one day a week has more than doubled in many European countries. A survey of 2,000 employees found that 68 percent said they were more productive at home, mainly because they had fewer interruptions. However, 41 percent also reported feeling isolated from colleagues. Some companies have responded by introducing 'office days', when all staff must attend, while others have closed their offices altogether.",
    items: [
      { q: "Home working has become more common in many European countries.", choices: TFNG, answer: "TRUE", why: "The number 'has more than doubled', so it is more common." },
      { q: "Most of the employees surveyed said they were more productive at home.", choices: TFNG, answer: "TRUE", why: "68 percent is more than half, so 'most' is correct." },
      { q: "More than half of the employees felt isolated.", choices: TFNG, answer: "FALSE", why: "41 percent is less than half." },
      { q: "Companies that closed their offices made higher profits.", choices: TFNG, answer: "NOT GIVEN", why: "The text says some companies closed offices, but says nothing about profits." },
    ],
  },
  {
    id: "ynng-language", type: "Yes / No / Not Given", title: "Children and languages",
    howto: "Yes / No / Not Given is about the WRITER'S opinion or claim, not about facts. Find what the writer thinks.",
    passage: "Many people assume that learning a second language is easier for children, and there is some truth in this. Young children tend to pick up pronunciation more naturally. Nevertheless, I believe the advantage of youth is often exaggerated. Adults have better study skills and a clearer reason for learning, and in the early stages of study they frequently progress faster. What matters most, in my view, is regular practice, not age. Schools should therefore not delay language classes until later years, but nor should they expect young children to learn without effort.",
    items: [
      { q: "The writer agrees that children usually pronounce a new language more naturally.", choices: YNNG, answer: "YES", why: "'There is some truth in this. Young children tend to pick up pronunciation more naturally.' The writer accepts this point." },
      { q: "The writer thinks adults always learn faster than children.", choices: YNNG, answer: "NO", why: "The writer says adults 'frequently' progress faster in the early stages. 'Always' is too strong." },
      { q: "The writer believes regular practice is the most important factor.", choices: YNNG, answer: "YES", why: "'What matters most, in my view, is regular practice.'" },
      { q: "The writer thinks most schools start language classes too late.", choices: YNNG, answer: "NOT GIVEN", why: "The writer says schools should not delay classes, but does not say that most schools do." },
    ],
  },
  {
    id: "headings-shopping", type: "Matching headings", title: "How we shop",
    howto: "Read the whole paragraph. Find its MAIN IDEA. Choose the heading that matches the idea, not one repeated word. There is one extra heading.",
    passage: "Headings:\n(i) The birth of self-service shopping\n(ii) A return to local shops\n(iii) The price of online convenience\n(iv) How supermarkets choose their prices\n\nParagraph A: When the first supermarkets opened in the 1950s, shoppers were amazed. Instead of asking a shop assistant for each item, customers could walk along the shelves and choose goods themselves. The idea spread quickly, and by 1970 self-service shops had replaced most small grocers in many cities.\n\nParagraph B: Today, however, many shoppers are returning to small local shops. They say they value friendly service and fresh produce, and some are willing to pay higher prices for it. Local councils have supported this trend by reducing rents for independent traders.\n\nParagraph C: Online shopping has changed habits again. Orders can now be delivered within hours, and apps recommend products based on previous purchases. Critics warn, though, that this convenience threatens high-street jobs and increases packaging waste.",
    items: [
      { q: "Paragraph A", choices: ["(i)", "(ii)", "(iii)", "(iv)"], answer: "(i)", why: "The main idea is the start of self-service shops. Heading (iv) is the extra heading: prices are never discussed." },
      { q: "Paragraph B", choices: ["(i)", "(ii)", "(iii)", "(iv)"], answer: "(ii)", why: "The paragraph is about shoppers going back to small local shops. 'However' also shows a change from paragraph A." },
      { q: "Paragraph C", choices: ["(i)", "(ii)", "(iii)", "(iv)"], answer: "(iii)", why: "Online delivery is convenient, but the paragraph also lists problems (jobs, waste). That is 'the price of convenience'." },
    ],
  },
  {
    id: "complete-pharos", type: "Sentence completion (word limit)", title: "A famous lighthouse",
    howto: "Write ONE WORD ONLY. Copy the word exactly from the passage. Check the spelling. Check that the sentence is grammatically correct with your word.",
    passage: "The Pharos lighthouse of Alexandria was built around 280 BC on a small island near the harbour. It stood about 100 metres tall, making it one of the tallest structures of its time. A fire burned at the top, and polished bronze mirrors reflected the light out to sea. The tower was damaged by several earthquakes and finally collapsed in the fourteenth century.",
    items: [
      { q: "The lighthouse was built on a small ________ near the harbour. (ONE WORD ONLY)", answer: "island", why: "'on a small island near the harbour'. It is one word and fits the sentence." },
      { q: "Light was reflected out to sea by polished ________ mirrors. (ONE WORD ONLY)", answer: "bronze", why: "'polished bronze mirrors'. 'polished' is already in the question, so the missing word is 'bronze'." },
      { q: "A ________ burned at the top of the tower. (ONE WORD ONLY)", answer: "fire", why: "'A fire burned at the top'. Do not write 'a fire' because 'A' is already in the sentence." },
    ],
  },
  {
    id: "mcq-urban", type: "Multiple choice", title: "Farming in cities",
    howto: "Cross out options that are clearly wrong first. Beware of options that use words from the text but say something different.",
    passage: "Rooftop farms in cities such as New York and Singapore now supply restaurants with fresh vegetables. Supporters argue that growing food close to where it is eaten reduces transport emissions. However, some experts point out that the yield per square metre is small, and that heating and lighting equipment can use large amounts of energy. As a result, urban farms are probably best seen as a supplement to, rather than a replacement for, traditional agriculture.",
    items: [
      { q: "What is the main point of the passage?", choices: ["A. Urban farms will soon replace rural farms.", "B. Urban farms have benefits but also limits.", "C. Urban farming is too expensive to continue.", "D. Restaurants prefer vegetables from the city."], answer: "B. Urban farms have benefits but also limits.", why: "The passage gives a benefit (less transport) and problems (small yield, energy use). 'Replace' in A is the opposite of the final sentence. C and D are not stated." },
      { q: "According to some experts, what is a problem with urban farms?", choices: ["A. They produce little food for the space they use.", "B. They are too far from restaurants.", "C. They need a lot of transport.", "D. They cannot grow vegetables."], answer: "A. They produce little food for the space they use.", why: "'the yield per square metre is small' = little food for the space. B and C are the opposite of the supporters' point." },
    ],
  },
  {
    id: "listen-distractor", type: "Listening: distractors", title: "The speaker changes the answer",
    transcript: true,
    howto: "In the real test you only HEAR this. Here, read the transcript, then notice the signal words (actually, sorry, I mean, but, in fact). The last piece of information is usually the answer.",
    passage: "1.  Receptionist: Your appointment is at ten fifteen on Tuesday.\n    Patient: Tuesday... oh, I'm away then. Could I come on Wednesday?\n    Receptionist: Certainly. Wednesday at ten fifteen is free.\n\n2.  Guide: The tour costs twenty pounds, but students get a discount, so for you it's fifteen pounds.\n\n3.  Customer: I'd like to order the blue one.\n    Assistant: I'm afraid we only have it in green now.\n    Customer: Then I'll take the green, please.",
    items: [
      { q: "1. Appointment day: ________", answer: "Wednesday", why: "'Tuesday' was the first offer, but the patient changed it. The final day agreed is Wednesday." },
      { q: "2. Price for the student: £ ________", answer: "15", why: "£20 is the normal price. 'Fifteen' is the student price. Remember: fifteen (stress on -TEEN) and fifty (stress on FIF) sound different." },
      { q: "3. Colour ordered: ________", answer: "green", why: "The customer first asked for blue, but changed to green. Wait for the final answer." },
    ],
  },
  {
    id: "listen-numbers", type: "Listening: numbers and dates", title: "Write what you hear",
    howto: "Type the answer in the form the test would accept: digits for numbers. If two forms are accepted, either is fine.",
    items: [
      { q: "'oh seven double seven' → write as digits", answer: "0777", why: "'double seven' means 77. So: 0 + 7 + 77 = 0777." },
      { q: "'nineteen ninety-five' (a year) → digits", answer: "1995", why: "Years are said in two pairs: nineteen / ninety-five." },
      { q: "'the fourth of March' → write the date", answer: "4 March / 4th March / March 4", why: "Dates can be written in several forms. All of these are accepted." },
      { q: "'three point five per cent' → digits", answer: "3.5% / 3.5", why: "'point' means the decimal point." },
      { q: "'one thousand two hundred and fifty pounds' → digits", answer: "1250 / 1,250", why: "1,000 + 250 = 1,250. Both forms are accepted." },
      { q: "'fourteen' or 'forty'? The speaker stresses the end: four-TEEN. Which number?", answer: "14", why: "'-teen' with the stress at the end is 13 to 19. '-ty' (FOR-ty) is 40." },
    ],
  },
  {
    id: "spelling", type: "Spelling (costs marks everywhere)", title: "Choose the correct spelling",
    howto: "A wrong spelling = no mark in Listening and Reading, and it lowers your Writing vocabulary score. These are some of the most common mistakes.",
    items: [
      { q: "Which is correct?", choices: ["accommodation", "accomodation"], answer: "accommodation", why: "Double c AND double m: ac-com-mo-da-tion." },
      { q: "Which is correct?", choices: ["neccessary", "necessary"], answer: "necessary", why: "One c, two s: ne-ces-sa-ry." },
      { q: "Which is correct?", choices: ["enviroment", "environment"], answer: "environment", why: "There is an 'n' before 'm': environ-ment." },
      { q: "Which is correct?", choices: ["government", "goverment"], answer: "government", why: "Govern + ment: there is an 'n' in the middle." },
      { q: "Which is correct?", choices: ["seperate", "separate"], answer: "separate", why: "'a rat' in sep-a-rat-e." },
      { q: "Which is correct?", choices: ["definately", "definitely"], answer: "definitely", why: "Definite + ly. The ending is 'itely'." },
      { q: "Which is correct?", choices: ["recieve", "receive"], answer: "receive", why: "'i before e, except after c'. After c comes e then i." },
      { q: "Which is correct?", choices: ["Wensday", "Wednesday"], answer: "Wednesday", why: "Say it as Wed-nes-day when you write it, even though we say 'Wenz-day'." },
    ],
  },
  // ---- Longer, exam-style sets: lettered paragraphs, matching information, word-box summary ----
  {
    id: "match-beaver", type: "Matching information (paragraph letters)", title: "The return of the beaver",
    howto: "Real exam style. Each statement is about ONE paragraph (A to E). Find the paragraph, not the exact words: the text uses different words from the question. A letter may be used more than once in the real test.",
    passage: BEAVER,
    items: [
      { q: "a reason why the animal was hunted", choices: ["A", "B", "C", "D", "E"], answer: "A", why: "Paragraph A: 'hunted for their fur and for a substance used in medicine and perfume'. Those are the reasons." },
      { q: "a description of the home the animal builds", choices: ["A", "B", "C", "D", "E"], answer: "B", why: "Paragraph B: 'builds a lodge where the family sleeps and raises its young'. A home = a lodge." },
      { q: "a way the animal may help to reduce flooding", choices: ["A", "B", "C", "D", "E"], answer: "C", why: "Paragraph C: dams 'hold back water during heavy rain, which reduces the risk of flooding'." },
      { q: "a suggestion for solving a problem the animal causes", choices: ["A", "B", "C", "D", "E"], answer: "D", why: "Paragraph D: problems 'can be solved by simple measures, such as protecting trunks with wire'." },
      { q: "a mention of a country where the animal has been returned to the wild successfully", choices: ["A", "B", "C", "D", "E"], answer: "E", why: "Paragraph E: 'In Germany ... the population now exceeds 30,000'. Germany is the country." },
    ],
  },
  {
    id: "summary-beaver", type: "Summary completion (word box)", title: "The return of the beaver: summary",
    howto: "Choose a word from the box for each gap. The box has more words than you need. The word must fit the grammar of the sentence as well as the meaning. Word box: dam · farmers · Germany · reduce · lodge · fur · rivers · doctors",
    passage: BEAVER,
    items: [
      { q: "Beavers build a ________ across streams using branches, mud and stones.", choices: BOX, answer: "dam", why: "Paragraph B: 'build a dam across a stream'. A 'lodge' is the home, not what crosses the stream." },
      { q: "The ponds attract wildlife, and the dams also help to ________ the risk of flooding.", choices: BOX, answer: "reduce", why: "Paragraph C: 'reduces the risk of flooding'. After 'help to', the base verb 'reduce' is correct." },
      { q: "Some ________ say that beavers flood their fields and damage trees.", choices: BOX, answer: "farmers", why: "Paragraph D: 'Some farmers report that beavers flood their fields'." },
      { q: "In ________, the number of beavers is now above 30,000.", choices: BOX, answer: "Germany", why: "Paragraph E: 'In Germany, for instance, the population now exceeds 30,000'." },
    ],
  },
  {
    id: "tfng-beaver", type: "True / False / Not Given", title: "The return of the beaver: statements",
    howto: "Real exam style, on a longer passage. The statements follow the order of the text. Watch small words such as always, all, completely, most.",
    passage: BEAVER,
    items: [
      { q: "Beavers were missing from Britain for more than four centuries.", choices: TFNG, answer: "TRUE", why: "Paragraph A: 'For more than 400 years, beavers were absent from Britain'." },
      { q: "Beaver fur was worth more money than the substance used in medicine.", choices: TFNG, answer: "NOT GIVEN", why: "Both are mentioned as reasons for hunting, but the text never compares their value." },
      { q: "Beaver dams completely remove the risk of flooding downstream.", choices: TFNG, answer: "FALSE", why: "The text says dams 'reduce' the risk. 'Completely remove' is stronger and is not what the text says." },
      { q: "Wildlife groups believe the damage to farmland can be avoided.", choices: TFNG, answer: "TRUE", why: "Paragraph D: they 'argue that these problems can be solved by simple measures'." },
      { q: "The German government pays farmers for beaver damage.", choices: TFNG, answer: "NOT GIVEN", why: "Paragraph E talks about benefits and costs in Germany, but never says who pays." },
    ],
  },
];
