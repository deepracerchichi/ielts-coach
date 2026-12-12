// Phrases organised by SITUATION: where you use them, an example, and common mistakes.
// Written for this app. Data in the examples is invented.

export type PhraseItem = [phrase: string, example: string, note?: string];
export type Group = { label: string; items: PhraseItem[] };
export type Scenario = { id: string; area: "Task 1" | "Task 2" | "Speaking"; title: string; when: string; groups: Group[]; mistakes: string[] };

export const SCENARIOS: Scenario[] = [
  /* ============================================================ TASK 1 */
  {
    id: "t1-start", area: "Task 1", title: "Starting any Task 1 report",
    when: "Every Task 1 answer needs a one-sentence introduction (say what the visual shows, in your own words) and a clear overview (the main picture, with no detailed numbers).",
    groups: [
      { label: "Introduction: say what the visual shows", items: [
        ["The graph shows …", "The graph shows the percentage of households with internet access between 2000 and 2020.", "Choose the right word: graph (lines), bar chart, pie chart, table, map, diagram."],
        ["The chart compares …", "The chart compares the number of students at four universities in 2019.", "'compares' works well when there are two or more groups."],
        ["The table gives information about …", "The table gives information about average rainfall in five cities.", ""],
        ["The two maps illustrate the changes that have taken place in …", "The two maps illustrate the changes that have taken place in the village of Hartley between 1995 and today.", "For maps of two time periods."],
        ["The diagram explains how … is made", "The diagram explains how recycled paper is made.", "For processes."],
        ["over a … period / between X and Y", "…over a twenty-year period, from 2000 to 2020.", "'a twenty-year period': hyphen, and no 's' on year."],
        ["the percentage of / the proportion of / the number of", "the proportion of workers who travel by bicycle", "'number of' + countable nouns. 'amount of' + uncountable (the amount of money)."],
      ] },
      { label: "Overview: the main picture (no detailed numbers)", items: [
        ["Overall, …", "Overall, internet access increased in all three countries.", "The best overview starter. The examiner looks for it."],
        ["It is clear that …", "It is clear that car use fell while train use rose.", ""],
        ["The most striking feature is that …", "The most striking feature is that Country B grew fastest.", "Use for the biggest change or difference."],
        ["X was the highest, while Y was the lowest.", "Tea was the most popular drink, while juice was the least popular.", "Gives two key features in one sentence."],
        ["There was a general upward / downward trend in …", "There was a general upward trend in oil prices.", "For line graphs and any data over time."],
        ["The main difference is that …", "The main difference is that younger people prefer online shopping.", "For comparing groups."],
        ["In general, …", "In general, spending on food fell while spending on housing rose.", ""],
      ] },
    ],
    mistakes: ["Copying the title word for word. Paraphrase it.", "Putting detailed numbers in the overview. Numbers go in the detail paragraphs.", "Writing a conclusion. Task 1 does not need one.", "Giving opinions or reasons that are not on the chart."],
  },
  {
    id: "t1-line", area: "Task 1", title: "Line graphs (change over time)",
    when: "A line graph shows how something changes over time (years, months, days). Use this language whenever data goes up, goes down, or stays the same.",
    groups: [
      { label: "Going up", items: [
        ["rise / increase / grow / climb", "The number of visitors rose from 2 million to 5 million.", "Safe verbs. Use different ones so you do not repeat."],
        ["soar / surge / rocket", "Sales soared in 2015.", "Only for a very big, fast rise."],
        ["a rise / an increase / a growth (noun)", "There was a rise in profits.", "'a rise IN profits'."],
        ["edge up / creep up", "The figure edged up to 12%.", "A very small rise."],
      ] },
      { label: "Going down", items: [
        ["fall / drop / decline / decrease", "Unemployment fell from 9% to 6%.", ""],
        ["plummet / plunge", "Prices plummeted after 2008.", "A very big, fast fall."],
        ["a fall / a drop / a decline (noun)", "There was a sharp decline in sales.", ""],
        ["dip", "The figure dipped slightly in 2012 before recovering.", "A short fall, then it comes back up."],
      ] },
      { label: "No change, and ups and downs", items: [
        ["remain stable / steady / unchanged", "The figure remained stable at 30%.", "Use 'at' + the number."],
        ["level off / plateau", "Growth levelled off after 2010.", "The line stops rising and becomes flat."],
        ["fluctuate (between X and Y)", "Prices fluctuated between $5 and $8.", "Up and down many times."],
        ["peak at / reach a peak of", "Sales peaked at 90,000 in 2015.", "The highest point. A line has only one peak."],
        ["hit a low of / bottom out at", "Prices hit a low of $2 in 2009.", "The lowest point."],
      ] },
      { label: "How much and how fast (adjectives and adverbs)", items: [
        ["slight / slightly", "a slight rise", "A small change."],
        ["gradual / gradually, steady / steadily", "a gradual fall", "Slow and regular change."],
        ["significant / significantly, considerable / considerably", "a significant increase", "A large change."],
        ["sharp / sharply, dramatic / dramatically, rapid / rapidly", "Sales rose sharply.", "A fast, big change."],
      ] },
      { label: "Time phrases", items: [
        ["from … to …", "from 2000 to 2010", ""],
        ["over the period / over the next decade", "Over the next decade, the figure doubled.", ""],
        ["by the end of the period / by 2020", "By 2020, the figure had reached 80%.", "'by' = no later than."],
        ["in the following year / in the first half", "In the following year, sales fell.", ""],
        ["at the beginning of the period", "At the start of the period, only 5% had internet access.", ""],
      ] },
      { label: "Prepositions (a very common mistake)", items: [
        ["rose TO 40%", "The figure rose to 40%.", "TO = the new level."],
        ["rose BY 10%", "The figure rose by 10%.", "BY = the size of the change."],
        ["stood AT 20% / remained AT 20%", "The figure stood at 20%.", "AT = a level."],
        ["a rise OF 10% / a peak OF 90,000", "There was a rise of 10%.", "Noun + OF + amount."],
        ["a rise IN prices", "There was a rise in prices.", "Noun + IN + the thing that changed."],
      ] },
    ],
    mistakes: ["Wrong preposition: 'rose by 40%' when you mean 'rose to 40%'.", "Using 'rocketed' for a small change. Match the word to the size of the change.", "Describing every year one by one. Group the data into periods.", "Using the present tense for past years."],
  },
  {
    id: "t1-bar", area: "Task 1", title: "Bar charts (comparing groups)",
    when: "Bar charts compare categories (countries, age groups, products) at one time or over a few years. The main skill is comparing.",
    groups: [
      { label: "Comparing", items: [
        ["X was higher / lower than Y", "Sales in Spain were higher than in Italy.", "'than' for two things."],
        ["the highest / lowest figure", "The highest figure was recorded in March.", ""],
        ["followed by …", "Tea was the most popular drink, followed by coffee.", "Gives the next item in the ranking."],
        ["in comparison with / compared with", "In comparison with men, women spent less time online.", ""],
        ["whereas / while / by contrast", "Men spent 9 hours, whereas women spent 6.", "Joins a contrast in one sentence."],
        ["similar to / in line with / roughly the same as", "Spending on food was similar to spending on transport.", ""],
        ["the gap between X and Y", "The gap between the two groups was small.", ""],
      ] },
      { label: "How many times bigger (ratios)", items: [
        ["double / twice as high as", "Rent was twice as high as in 2000.", ""],
        ["three times as many as", "There were three times as many students in 2020.", "'as many as' for countable, 'as much as' for uncountable."],
        ["half / a third / a quarter", "Only a quarter of men cooked daily.", ""],
        ["nearly / almost / roughly / approximately", "Nearly 40% of teenagers used the app.", "Use when the number is not exact."],
        ["just over / just under", "Just under half of the students walked to school.", ""],
      ] },
      { label: "Listing and ranking", items: [
        ["accounted for / made up", "Rent accounted for 30% of spending.", ""],
        ["respectively", "The figures were 12 and 8 respectively.", "Only when the order is clear."],
        ["was the least popular / the most common", "Reading was the least popular activity.", ""],
        ["ranked first / second", "Japan ranked first for car production.", ""],
      ] },
    ],
    mistakes: ["Describing every bar one by one. Group them: highest, lowest, similar.", "Saying 'more' without a number. Support every comparison with data.", "Mixing 'number' (countable) and 'amount' (uncountable)."],
  },
  {
    id: "t1-pie", area: "Task 1", title: "Pie charts (shares of a whole)",
    when: "Pie charts show shares of a whole (100%). Use proportion language. If there are two pie charts (two years or two places), compare them.",
    groups: [
      { label: "Saying how big a share is", items: [
        ["accounted for 40%", "Transport accounted for 40% of the budget.", ""],
        ["made up / constituted / represented", "Women made up 60% of the workforce.", "'constituted' is more formal."],
        ["the largest / smallest proportion (share)", "The largest share went to housing.", "proportion, share, segment."],
        ["a quarter / a third / a fifth", "A third of the income came from tourism.", ""],
        ["just over half / nearly two-thirds", "Just over half of the energy came from gas.", ""],
        ["the majority / a minority", "The majority of people travelled by bus.", "Majority = more than 50%."],
        ["a tiny proportion / a small fraction", "Only a tiny proportion used trains.", ""],
      ] },
      { label: "Comparing two pie charts", items: [
        ["In 1990 … whereas in 2020 …", "In 1990, coal supplied 60% of energy, whereas in 2020 it supplied only 20%.", ""],
        ["The proportion of X rose from … to …", "The proportion of renewable energy rose from 5% to 25%.", "Use trend words when there are two times."],
        ["remained the same / stayed constant", "The share of oil remained the same.", ""],
        ["overtook", "Gas overtook coal as the main source.", "Became larger than."],
        ["the biggest change was in …", "The biggest change was in the share of nuclear power.", ""],
      ] },
    ],
    mistakes: ["Using 'number' for percentages. Use 'proportion' or 'percentage'.", "Not checking that the parts add up to about 100%.", "Forgetting to compare when there are two charts."],
  },
  {
    id: "t1-table", area: "Task 1", title: "Tables (many numbers)",
    when: "Tables have many numbers in rows and columns. Choose the key figures: the highest, the lowest, and the big changes. Do not copy the whole table.",
    groups: [
      { label: "Introducing figures", items: [
        ["The table gives / presents / lists …", "The table presents data on the cost of living in six cities.", ""],
        ["The figure for X was …", "The figure for Tokyo was 3,200.", ""],
        ["ranged from … to …", "Rents ranged from $400 to $2,000.", ""],
        ["was recorded in …", "The highest rent was recorded in Sydney.", ""],
      ] },
      { label: "Comparing and ranking", items: [
        ["exceeded", "Spending in Italy exceeded that in Spain.", "= was greater than."],
        ["in terms of", "In terms of population, Delhi was the largest.", ""],
        ["the highest / lowest in the table", "Norway had the highest income in the table.", ""],
        ["approximately / roughly / about", "Roughly 20% of households owned a car.", ""],
        ["…, with … being …", "Prices varied, with Paris being the most expensive.", ""],
      ] },
      { label: "Grouping the data", items: [
        ["Both X and Y …", "Both Japan and Korea spent more than $1,000.", ""],
        ["In contrast / whereas", "Italy spent $800, whereas Spain spent $400.", ""],
        ["the remaining countries", "The remaining countries spent less than $500.", "Puts the smaller figures together."],
      ] },
    ],
    mistakes: ["Describing every number. Select and group.", "Mixing units (percent and number).", "No overview."],
  },
  {
    id: "t1-map", area: "Task 1", title: "Maps (places and changes)",
    when: "Map tasks show a place at two times (before and after) or two plans. Describe where things are, what changed, and what stayed the same. Use the passive.",
    groups: [
      { label: "Where things are", items: [
        ["is located in / to the north of …", "The school is located to the north of the park.", "'in' = inside an area. 'to the north of' = outside, in that direction."],
        ["next to / beside / adjacent to / opposite", "The shop is opposite the station.", ""],
        ["in the centre / in the north-east", "A car park is in the north-east.", ""],
        ["between X and Y / along / across", "A road runs along the river.", ""],
        ["on the banks of", "Houses stand on the banks of the river.", ""],
      ] },
      { label: "What changed (use the passive)", items: [
        ["be built / constructed / developed", "A new hospital was built in the east.", ""],
        ["be demolished / knocked down / cleared", "The old factory was demolished.", ""],
        ["be replaced by / be converted into", "The farm was converted into a shopping centre.", ""],
        ["be extended / expanded / enlarged", "The school has been extended.", ""],
        ["be relocated / moved", "The market was relocated to the south.", ""],
        ["be widened / modernised / renovated", "The bridge has been widened.", ""],
        ["remain unchanged / stay the same", "The park remains unchanged.", ""],
      ] },
      { label: "Overview of the changes", items: [
        ["has become more developed / more urbanised", "Overall, the village has become more urbanised.", ""],
        ["Most of the changes are in …", "Most of the changes are in the east.", ""],
        ["New facilities, such as …, have been added.", "New facilities, such as a gym and a cinema, have been added.", "'facilities' = places people use."],
        ["will be built / will be replaced (a future plan)", "A new road will be built in the north.", "For a map showing a future plan."],
      ] },
    ],
    mistakes: ["Using 'in the north of the park' for something outside the park. Use 'to the north of'.", "Using the active ('they built a school'). Nobody is shown, so use the passive.", "Not saying what stayed the same."],
  },
  {
    id: "t1-process", area: "Task 1", title: "Processes and cycles (how something is made)",
    when: "Process diagrams show how something is made, how something works, or a life cycle. Describe the stages in order, using the passive voice and sequence words.",
    groups: [
      { label: "Starting, ordering and finishing", items: [
        ["The process begins with …", "The process begins with the collection of raw materials.", ""],
        ["First, / Initially, / At the first stage,", "First, the grapes are picked by hand.", ""],
        ["Next, / After that, / Then,", "Next, the juice is filtered.", "Do not start every sentence with 'then'."],
        ["Once … / After + -ing / When …", "Once the mixture has cooled, it is poured into moulds.", "Joins two steps in one sentence."],
        ["Subsequently, / Following this,", "Following this, the bottles are labelled.", "More formal."],
        ["At the same time / while", "While the mixture is heating, the moulds are prepared.", "Two things happening together."],
        ["Finally, / At the last stage,", "Finally, the product is transported to shops.", ""],
      ] },
      { label: "Passive verbs for processes", items: [
        ["is heated / is cooled / is mixed", "The mixture is heated to 100 degrees.", "Present simple passive: is / are + past participle."],
        ["is washed / is filtered / is crushed / is cut", "The fruit is washed and crushed.", ""],
        ["is transported / is delivered / is packaged", "The goods are packaged and delivered.", ""],
        ["is divided into / is separated from", "The liquid is separated from the solids.", ""],
        ["is stored / is left to …", "The mixture is left to cool for two hours.", ""],
      ] },
      { label: "Life cycles", items: [
        ["life cycle / stage", "The life cycle of a frog has four stages.", ""],
        ["develops into / hatches / grows into", "The eggs hatch and develop into tadpoles.", "For natural processes."],
        ["The cycle then repeats itself.", "The adult frog lays eggs, and the cycle then repeats itself.", ""],
        ["the final product / the end result", "The final product is a sheet of paper.", ""],
      ] },
    ],
    mistakes: ["Using the active ('they heat the mixture'). There is no person in the diagram, so use the passive.", "Using only 'then' to order the steps. Vary your sequence words.", "Missing a stage. Count the stages in the diagram.", "Giving an opinion about the process."],
  },
  {
    id: "t1-mixed", area: "Task 1", title: "Two or more charts together",
    when: "Some tasks give two or more visuals (for example a pie chart and a table). Link them, and treat them as one story. Say which visual each number comes from.",
    groups: [
      { label: "Linking different visuals", items: [
        ["The first chart shows … while the second illustrates …", "The first chart shows sales by region, while the second illustrates sales by product.", ""],
        ["Taken together, the charts show …", "Taken together, the charts show that online sales have grown the most.", "Good for the overview."],
        ["This is supported by the table.", "This trend is supported by the table, which shows a 40% rise.", ""],
        ["In contrast to the graph, the table reveals …", "In contrast to the graph, the table reveals that profits fell.", ""],
        ["Both the chart and the table show that …", "Both the chart and the table show that costs rose.", ""],
      ] },
      { label: "Combining numbers", items: [
        ["In total, … accounted for …", "In total, the three largest items accounted for 70%.", "Adding numbers is a strong key feature."],
        ["By comparison, …", "By comparison, the other regions were small.", ""],
        ["The same trend can be seen in …", "The same trend can be seen in Asia.", ""],
      ] },
    ],
    mistakes: ["Describing each visual separately with no link between them.", "Mixing up which visual a number comes from. Name it (the pie chart, the table)."],
  },

  /* ============================================================ TASK 2 */
  {
    id: "t2-position", area: "Task 2", title: "Opening and giving your position",
    when: "The introduction must give a clear position (this is Task Response, a quarter of your mark). Use careful, formal phrases, and keep the same position in the conclusion.",
    groups: [
      { label: "Giving your opinion", items: [
        ["In my opinion, …", "In my opinion, governments should invest more in public transport.", ""],
        ["I firmly believe that …", "I firmly believe that free education benefits society.", "A strong opinion."],
        ["I partly agree with this view, because …", "I partly agree with this view, because practical skills are essential.", "When you agree with one part of the statement."],
        ["I strongly disagree with the idea that …", "I strongly disagree with the idea that children should not play.", ""],
        ["It could be argued that …", "It could be argued that technology isolates people.", "Introduces someone else's view."],
        ["This essay will discuss both views before explaining why …", "This essay will discuss both views before explaining why I support a later start.", "For discussion essays."],
      ] },
      { label: "Rephrasing the question (your first sentence)", items: [
        ["It is often argued that … / It is widely believed that …", "It is widely believed that money brings happiness.", "Safe, formal starters."],
        ["Some people claim that … Others maintain that …", "Some people claim that cities are noisy. Others maintain that they offer more opportunities.", ""],
        ["There is an ongoing debate about …", "There is an ongoing debate about the use of animals in research.", ""],
        ["In recent years, …", "In recent years, more people have chosen to study abroad.", "Better than 'Nowadays' every time."],
      ] },
    ],
    mistakes: ["No clear position, or a different position in the conclusion.", "Copying the question word for word.", "Repeating 'I think' in every paragraph. Vary it."],
  },
  {
    id: "t2-develop", area: "Task 2", title: "Developing ideas and giving examples",
    when: "Each body paragraph needs one main idea, an explanation and an example. These phrases connect the parts.",
    groups: [
      { label: "Explaining and supporting", items: [
        ["One reason for this is that …", "One reason for this is that cars are cheaper than before.", ""],
        ["This is because …", "This is because public transport is slow.", "Do not start a sentence with 'Because'."],
        ["This means that … / As a result, …", "As a result, fewer people drive to work.", ""],
        ["which leads to / which contributes to", "…which leads to higher pollution.", ""],
        ["In other words, …", "In other words, they learn by doing.", "Says the same idea again, more simply."],
        ["This is particularly true for …", "This is particularly true for young people.", ""],
      ] },
      { label: "Giving examples", items: [
        ["For example, / For instance,", "For instance, many universities now offer online courses.", ""],
        ["such as", "Subjects such as history teach critical thinking.", "Followed by a list, no comma needed before it."],
        ["A clear example of this is …", "A clear example of this is the success of online banking.", ""],
      ] },
      { label: "Adding a point", items: [
        ["In addition, / Moreover, / Furthermore,", "Moreover, regular exercise improves mental health.", "Add a point inside a paragraph, not a new main idea."],
        ["Not only … but also …", "Not only does it save money, but it also reduces pollution.", "After 'Not only', the verb comes before the subject."],
        ["as well as", "Cycling reduces traffic as well as pollution.", ""],
      ] },
    ],
    mistakes: ["A list of ideas with no explanation.", "Personal examples ('my friend…'). Use general examples.", "Starting almost every sentence with a linking word."],
  },
  {
    id: "t2-contrast", area: "Task 2", title: "Showing both sides (contrast)",
    when: "In discussion essays and balanced essays, show both sides clearly. Then show which side is stronger.",
    groups: [
      { label: "Contrast words", items: [
        ["On the one hand, … On the other hand, …", "On the one hand, cars are convenient. On the other hand, they cause pollution.", "Using only 'On the other hand' is fine."],
        ["However, / Nevertheless, / Even so,", "However, this view ignores the cost.", "Starts a sentence. Put a comma after it."],
        ["Although / While / Whereas + clause", "Although cars are convenient, they cause pollution.", "Never 'although … but …' in the same sentence."],
        ["Despite / In spite of + noun", "Despite the high cost, many people buy cars.", "After 'despite' use a noun or -ing, not a clause."],
        ["By contrast, / In contrast,", "By contrast, rural areas have fewer services.", ""],
        ["Admittedly, …, but …", "Admittedly, online shops are cheaper, but they cannot replace local shops.", "Admits a point, then gives your stronger view."],
        ["Some people argue that …, but others believe …", "Some people argue that uniforms are useful, but others believe they limit freedom.", ""],
      ] },
    ],
    mistakes: ["'Although … but …' in one sentence.", "'Despite' + a clause (wrong). 'Despite the fact that' + clause is correct.", "Saying both sides are equal when the task asks for your opinion."],
  },
  {
    id: "t2-cause", area: "Task 2", title: "Causes, effects and solutions",
    when: "Use these in problem-and-solution essays, and any essay that explains why something happens or what should be done.",
    groups: [
      { label: "Causes and effects", items: [
        ["is caused by / is due to / results from", "Traffic jams are caused by too many private cars.", ""],
        ["leads to / results in / contributes to", "A poor diet leads to obesity.", ""],
        ["as a consequence / as a result / consequently", "As a result, many local shops have closed.", ""],
        ["tackle / address / deal with a problem", "Governments must tackle the problem of pollution.", ""],
      ] },
      { label: "Solutions and recommendations", items: [
        ["One possible solution is to …", "One possible solution is to improve public transport.", ""],
        ["should be introduced / encouraged / banned", "Stricter laws should be introduced.", "'should' + passive for recommendations."],
        ["Governments could / should invest in …", "Governments should invest in renewable energy.", ""],
        ["This would help to reduce …", "This would help to reduce congestion.", ""],
        ["Several measures can be taken to …", "Several measures can be taken to reduce waste.", ""],
      ] },
    ],
    mistakes: ["Giving only causes, or only solutions, when the question asks for both.", "Vague solutions ('the government should do something').", "Mixing up 'effect' (noun) and 'affect' (verb)."],
  },
  {
    id: "t2-hedge", area: "Task 2", title: "Careful language (not too absolute)",
    when: "IELTS prefers careful, accurate claims. Words like 'everyone', 'always' and 'never' are almost never true, and they make your argument weaker.",
    groups: [
      { label: "Careful words", items: [
        ["tend to", "Young people tend to spend more time online.", ""],
        ["may / might / could", "This may lead to stress.", ""],
        ["It is likely that … / It is possible that …", "It is likely that prices will rise.", ""],
        ["in many cases / in most cases", "In many cases, children copy their parents.", ""],
        ["generally / typically / usually", "Typically, students prefer evening classes.", ""],
        ["to some extent / to a large extent", "To some extent, this is true.", ""],
        ["a growing number of / an increasing number of", "A growing number of people work from home.", "With a plural countable noun and a plural verb."],
        ["the majority of / many people", "The majority of parents agree.", "Instead of 'all people'."],
      ] },
    ],
    mistakes: ["Absolute words: all, everyone, always, never, nobody.", "'People think …' without saying which people. Use 'many people' or 'some experts'."],
  },
  {
    id: "t2-conclude", area: "Task 2", title: "Conclusions",
    when: "The conclusion restates your position in one or two sentences. It does not add new ideas.",
    groups: [
      { label: "Concluding phrases", items: [
        ["In conclusion, …", "In conclusion, the benefits of this trend outweigh its drawbacks.", ""],
        ["To conclude, …", "To conclude, governments must act now.", ""],
        ["For these reasons, I believe that …", "For these reasons, I believe that schools should teach personal finance.", ""],
        ["Overall, … outweigh …", "Overall, the advantages outweigh the disadvantages.", "Good for advantages and disadvantages essays."],
        ["Therefore, … should …", "Therefore, universities should combine both approaches.", ""],
        ["It is clear that …", "It is clear that early education has real benefits.", ""],
      ] },
    ],
    mistakes: ["New ideas in the conclusion.", "Copying the introduction word for word.", "'All in all' and 'to wrap it up' are informal."],
  },

  /* ============================================================ SPEAKING */
  {
    id: "sp-opinion", area: "Speaking", title: "Starting an answer and giving opinions",
    when: "Use these in Part 3 and in any answer where you need thinking time or want to give an opinion in a natural way.",
    groups: [
      { label: "Starting an answer", items: [
        ["Well, …", "Well, I'd say it depends.", "A short, natural starter. Better than 'umm'."],
        ["That's an interesting question.", "That's an interesting question. I think …", "Gives you a moment to think."],
        ["To be honest, …", "To be honest, I rarely cook at home.", ""],
        ["I'd say … / I suppose …", "I suppose it's because people are busier.", ""],
        ["It depends on …", "It depends on the person and their age.", "Good for Part 3 questions that have no single answer."],
        ["As far as I'm concerned, …", "As far as I'm concerned, health is more important than money.", ""],
      ] },
      { label: "Showing you are not completely sure", items: [
        ["I guess / I reckon", "I reckon it will get worse.", "Informal. Fine for speaking."],
        ["probably / maybe / perhaps", "Perhaps people read less than before.", ""],
        ["I'm not sure, but I think …", "I'm not sure, but I think it started in the 1990s.", ""],
        ["more or less / kind of", "It's more or less the same.", ""],
      ] },
    ],
    mistakes: ["'Umm… umm…' many times. Use 'well' or 'let me think'.", "Using formal writing words like 'furthermore' for simple questions."],
  },
  {
    id: "sp-extend", area: "Speaking", title: "Making your answers longer",
    when: "Use these in Part 1 and Part 3 to turn a short answer into a good answer: answer, reason, example.",
    groups: [
      { label: "Extending", items: [
        ["The main reason is …", "The main reason is that it relaxes me.", ""],
        ["For example, …", "For example, last week I cooked for my family.", ""],
        ["Another thing is that …", "Another thing is that it saves money.", ""],
        ["That's partly because …", "That's partly because I work long hours.", ""],
        ["Also, … / as well as that", "Also, it's good exercise.", ""],
        ["…, which means that …", "I can walk to work, which means that I save money.", ""],
        ["It also depends on …", "It also depends on the weather.", ""],
      ] },
    ],
    mistakes: ["One-word answers.", "Memorised long answers that do not match the question."],
  },
  {
    id: "sp-story", area: "Speaking", title: "Part 2: telling a story",
    when: "In Part 2 you talk for up to 2 minutes. Use past tenses for the story and present tenses for how you feel now.",
    groups: [
      { label: "Telling the story", items: [
        ["It all started when …", "It all started when my cousin invited me to the beach.", ""],
        ["I remember … / I'll never forget …", "I'll never forget the first time I saw the sea.", ""],
        ["At that time, … / Back then, …", "Back then, I didn't know how to swim.", ""],
        ["It turned out that …", "It turned out that the food was excellent.", ""],
      ] },
      { label: "Ending and feelings", items: [
        ["What I enjoyed most was …", "What I enjoyed most was the quiet.", ""],
        ["Looking back, … / In hindsight, …", "Looking back, it was a great decision.", ""],
        ["I'd love to do it again.", "I'd love to go there again next year.", ""],
        ["One thing I'll always remember is …", "One thing I'll always remember is the sunset.", ""],
      ] },
    ],
    mistakes: ["Staying in one tense. Mix past (the story) and present (your feelings now).", "Stopping before 2 minutes. Add details: who, what, how you felt."],
  },
  {
    id: "sp-compare", area: "Speaking", title: "Part 3: comparing, giving reasons and predicting",
    when: "Part 3 asks about people in general, not only you. Compare past and present, compare groups, give reasons, and talk about the future.",
    groups: [
      { label: "Comparing", items: [
        ["In the past, … whereas these days, …", "In the past, people wrote letters, whereas these days they send messages.", "'these days' is fine in speaking."],
        ["Younger people tend to …, while older people …", "Younger people tend to use apps, while older people prefer calling.", ""],
        ["Compared with …", "Compared with my parents' generation, I travel much more.", ""],
        ["The main advantage is …, but the downside is …", "The main advantage is speed, but the downside is the cost.", ""],
      ] },
      { label: "Reasons and the future", items: [
        ["It might be because …", "It might be because life is more expensive.", ""],
        ["I think it's likely that …", "I think it's likely that more people will work from home.", ""],
        ["In the future, I imagine …", "In the future, I imagine cities will be greener.", ""],
        ["On the other hand, some people …", "On the other hand, some people enjoy staying at home.", ""],
      ] },
    ],
    mistakes: ["Answering only 'yes' or 'no'.", "Not explaining the reason.", "Talking only about yourself. Part 3 is about people in general."],
  },
  {
    id: "sp-repair", area: "Speaking", title: "Fixing mistakes and missing words",
    when: "Everyone forgets a word or makes a mistake. A calm repair keeps your fluency score high. Stopping completely does not.",
    groups: [
      { label: "Rescuing yourself", items: [
        ["What I mean is …", "What I mean is, a place with lots of trees.", ""],
        ["I mean … / sorry, I mean …", "It was on Monday, I mean, Tuesday.", "Corrects yourself calmly."],
        ["How can I put it …", "It's, how can I put it, very peaceful.", ""],
        ["It's a kind of … / something like …", "It's a kind of small bag for your phone.", "Describe the thing when you forget its name."],
        ["It's the thing you use for …", "It's the thing you use for cutting paper.", ""],
        ["Let me put it another way …", "Let me put it another way: it's cheaper.", ""],
      ] },
    ],
    mistakes: ["Stopping completely when you forget a word. Describe it and keep going.", "Starting the sentence again many times."],
  },
];
