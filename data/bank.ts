// Question banks and idea banks, written for this app. Examples stay general so they are safe to use in an essay.

export type Idea = { idea: string; ex: string };
export type Topic = { topic: string; asks: string[]; pro: Idea[]; con: Idea[]; words: string[] };

export const IDEAS: Topic[] = [
  {
    topic: "Education",
    asks: ["Should university be free?", "Should schools teach practical skills?", "Is online learning as good as classroom learning?"],
    pro: [
      { idea: "Education gives people skills that raise their income and the country's economy.", ex: "Graduates in skilled jobs usually earn more and pay more tax." },
      { idea: "Free or low-cost education gives poorer students an equal chance.", ex: "Without scholarships, talented students from poor families may never reach university." },
      { idea: "Online learning is flexible and cheaper, and students can learn at their own pace.", ex: "A parent with a full-time job can study in the evening." },
    ],
    con: [
      { idea: "Free higher education is expensive for governments and may reduce the money for schools and hospitals.", ex: "Taxes may have to rise to pay for it." },
      { idea: "Online learning gives less contact with teachers and classmates, so some students lose motivation.", ex: "Many students find it hard to stay disciplined without a timetable." },
      { idea: "An exam-focused system can reduce creativity and increase stress.", ex: "Students may memorise facts for tests but forget them quickly." },
    ],
    words: ["tuition fees", "compulsory education", "vocational training", "critical thinking", "academic achievement", "lifelong learning"],
  },
  {
    topic: "Environment",
    asks: ["Who is responsible for protecting the environment?", "Should governments ban plastic?", "Is air travel a problem?"],
    pro: [
      { idea: "Governments can make laws and taxes that change the behaviour of whole societies.", ex: "A charge on plastic bags quickly reduced their use in many countries." },
      { idea: "Individuals can reduce waste through everyday choices, and these choices add up.", ex: "Recycling and using public transport lowers the amount of pollution." },
      { idea: "Renewable energy creates new jobs and reduces dependence on fossil fuels.", ex: "Solar and wind farms need engineers, builders and technicians." },
    ],
    con: [
      { idea: "Strict environmental rules can raise costs for businesses and consumers.", ex: "Factories may move to countries with weaker rules." },
      { idea: "Individual action is too small. Big companies cause most of the pollution.", ex: "One factory can produce more waste than thousands of households." },
      { idea: "Developing countries may need to prioritise economic growth first.", ex: "A poor country may choose cheap coal to give people electricity." },
    ],
    words: ["greenhouse gas emissions", "renewable energy", "carbon footprint", "deforestation", "sustainable development", "raise awareness"],
  },
  {
    topic: "Technology",
    asks: ["Has technology made life better?", "Are children spending too much time on screens?", "Will robots take people's jobs?"],
    pro: [
      { idea: "Technology makes communication faster and cheaper, so families and businesses stay connected.", ex: "Video calls let people see relatives living abroad." },
      { idea: "Automation increases productivity and removes dangerous or boring tasks.", ex: "Machines can do heavy lifting in factories." },
      { idea: "Technology improves healthcare through better diagnosis and treatment.", ex: "Doctors can use scans to find illnesses earlier." },
    ],
    con: [
      { idea: "Too much screen time can harm health, sleep and concentration.", ex: "Many teenagers stay up late on their phones and feel tired at school." },
      { idea: "Automation may remove jobs, especially for low-skilled workers.", ex: "Self-service checkouts need fewer shop assistants." },
      { idea: "People may become dependent on technology and lose face-to-face skills.", ex: "Some people prefer to message friends than to meet them." },
    ],
    words: ["automation", "digital literacy", "social media", "artificial intelligence", "dependence on", "privacy concerns"],
  },
  {
    topic: "Health and fitness",
    asks: ["Who should pay for healthcare?", "Should unhealthy food be taxed?", "Is prevention better than cure?"],
    pro: [
      { idea: "Prevention (exercise and diet) is cheaper than treating serious illness.", ex: "Regular exercise lowers the risk of heart disease and diabetes." },
      { idea: "Public healthcare means everyone, including poor people, can get treatment.", ex: "A worker on a low salary does not have to avoid the doctor because of the cost." },
      { idea: "A tax on sugary or fatty food can encourage healthier choices and raise money.", ex: "Higher prices on sugary drinks may make people buy less of them." },
    ],
    con: [
      { idea: "Free healthcare is costly, and long waiting times can be a problem.", ex: "Patients may wait months for non-urgent operations." },
      { idea: "Food taxes can hurt poorer families, who spend more of their income on food.", ex: "A cheap meal may become more expensive for low-income households." },
      { idea: "Many people know what is healthy but choose convenience because of busy lives.", ex: "Fast food is quick for people working long hours." },
    ],
    words: ["balanced diet", "sedentary lifestyle", "obesity", "preventive care", "public healthcare", "life expectancy"],
  },
  {
    topic: "Work and careers",
    asks: ["Is job satisfaction more important than salary?", "Should people work from home?", "Should the retirement age be raised?"],
    pro: [
      { idea: "Working from home saves commuting time and can improve work-life balance.", ex: "Employees can spend more time with family." },
      { idea: "A satisfying job improves motivation and mental health, so people perform better.", ex: "Staff who enjoy their work often stay longer with a company." },
      { idea: "A higher retirement age helps pension systems cope with an ageing population.", ex: "People are living longer, so pensions must last for more years." },
    ],
    con: [
      { idea: "Working from home can cause isolation and make it harder to separate work from rest.", ex: "Some people feel lonely without colleagues." },
      { idea: "A good salary provides security, and many people cannot choose a job only for enjoyment.", ex: "Someone with a family to support may take a better-paid job." },
      { idea: "Raising the retirement age is hard for people in physically demanding jobs.", ex: "A construction worker may struggle to work until 67." },
    ],
    words: ["work-life balance", "job security", "career prospects", "commute", "flexible working hours", "workforce"],
  },
  {
    topic: "Crime and punishment",
    asks: ["Is prison the best way to punish criminals?", "Should punishments be harsher?", "What causes crime?"],
    pro: [
      { idea: "Prison protects the public by keeping dangerous people away from society.", ex: "Violent offenders cannot harm others while they are in prison." },
      { idea: "Rehabilitation (education and training) reduces re-offending.", ex: "A prisoner who learns a trade is more likely to find a job after release." },
      { idea: "Strong punishments can act as a deterrent.", ex: "Fear of a long sentence may stop some people from committing crimes." },
    ],
    con: [
      { idea: "Prison is expensive, and prisoners often learn more criminal behaviour from others.", ex: "Young first-time offenders may mix with more experienced criminals." },
      { idea: "Poverty and unemployment are major causes of crime, so punishment alone does not solve the problem.", ex: "Areas with few jobs often have higher crime rates." },
      { idea: "Community service is cheaper and helps offenders contribute to society.", ex: "Cleaning public parks is useful and lets offenders keep their jobs." },
    ],
    words: ["deterrent", "re-offend", "rehabilitation", "a custodial sentence", "community service", "law and order"],
  },
  {
    topic: "Government and public money",
    asks: ["Should governments spend money on the arts or on essentials?", "Should the government fund space exploration?", "Should public transport be free?"],
    pro: [
      { idea: "Public money should go first to essential services such as healthcare, education and housing.", ex: "A new hospital helps many more people than a new theatre." },
      { idea: "Investment in science brings long-term benefits to everyone.", ex: "Research for space missions has led to useful technologies in daily life." },
      { idea: "Free or cheap public transport reduces traffic and pollution.", ex: "More people may leave their cars at home." },
    ],
    con: [
      { idea: "Culture and the arts improve quality of life and attract tourists, so they also deserve funding.", ex: "A famous museum can bring visitors and income to a city." },
      { idea: "Free services must be paid for by taxes, and not everyone uses them equally.", ex: "People who never use buses still pay for them." },
      { idea: "Governments sometimes waste money on large projects that do not help ordinary people.", ex: "An expensive stadium may stay empty after a major event." },
    ],
    words: ["public spending", "taxpayers", "a priority", "invest in", "allocate funds", "essential services"],
  },
  {
    topic: "Family and children",
    asks: ["Should parents be responsible for children's behaviour?", "Is it better for children to grow up in a large family?", "Should older people live with their families?"],
    pro: [
      { idea: "Parents shape values and habits during the early years, so they have the main responsibility.", ex: "A child who sees respectful behaviour at home usually copies it." },
      { idea: "Living with extended family gives emotional and practical support to all generations.", ex: "Grandparents can look after children while parents work." },
      { idea: "Brothers and sisters teach children to share, cooperate and solve conflicts.", ex: "Children in large families often learn to compromise early." },
    ],
    con: [
      { idea: "Schools, friends and the media also strongly influence children, so parents cannot control everything.", ex: "A teenager may copy behaviour seen on social media." },
      { idea: "Older people may value independence and privacy, and nursing homes can give professional care.", ex: "Some older people prefer their own home with regular visits." },
      { idea: "A large family can be expensive, and parents may have less time for each child.", ex: "Housing, food and education for many children cost a lot." },
    ],
    words: ["upbringing", "extended family", "peer pressure", "role model", "generation gap", "independence"],
  },
  {
    topic: "Transport and cities",
    asks: ["How can traffic be reduced?", "Is city life better than country life?", "Should private cars be banned from city centres?"],
    pro: [
      { idea: "Better public transport gives people an alternative to driving and reduces congestion.", ex: "A fast metro can carry thousands of passengers an hour." },
      { idea: "Cities offer more jobs, education and entertainment.", ex: "Universities and large companies are often located in big cities." },
      { idea: "Banning cars from city centres cuts pollution and makes streets safer and quieter.", ex: "Pedestrian zones make it pleasant to walk and shop." },
    ],
    con: [
      { idea: "Cities are crowded, noisy and expensive, and air pollution affects health.", ex: "Rent in capital cities is often very high." },
      { idea: "Banning cars can harm shops and make life hard for disabled and elderly people.", ex: "A person with limited mobility may find it hard to reach the centre." },
      { idea: "Country life is quieter and healthier, but there are fewer jobs and services.", ex: "A village may have no hospital nearby." },
    ],
    words: ["traffic congestion", "public transport", "urbanisation", "commuters", "infrastructure", "pedestrian zones"],
  },
  {
    topic: "Globalisation and culture",
    asks: ["Is globalisation a good thing?", "Are traditional cultures disappearing?", "Does tourism help or harm a country?"],
    pro: [
      { idea: "Trade between countries gives consumers more choice and lower prices.", ex: "Fruit from many countries is available in local shops all year." },
      { idea: "Tourism creates jobs and brings foreign money into the economy.", ex: "Hotels, guides and restaurants all depend on visitors." },
      { idea: "Contact between cultures increases understanding and tolerance.", ex: "Students who study abroad often learn about other ways of life." },
    ],
    con: [
      { idea: "Local traditions and languages may disappear as global brands and languages dominate.", ex: "Young people may prefer international fast food to traditional dishes." },
      { idea: "Tourism can damage the environment and push up prices for local residents.", ex: "Popular beaches may become crowded and polluted." },
      { idea: "Small local businesses may not be able to compete with multinational companies.", ex: "A family shop may close when a large supermarket opens." },
    ],
    words: ["multinational companies", "cultural identity", "mass tourism", "cultural exchange", "local traditions", "global trade"],
  },
  {
    topic: "Media and advertising",
    asks: ["Does advertising have a bad influence on children?", "Is the news less reliable than before?", "Should celebrities be role models?"],
    pro: [
      { idea: "Advertising informs people about products and supports free media and sport.", ex: "Many websites and TV channels are free because of advertisements." },
      { idea: "The internet gives access to many sources of news, so people can compare opinions.", ex: "A reader can check the same event in several newspapers." },
      { idea: "Famous people can inspire young people to work hard or support good causes.", ex: "An athlete who trains every day shows the value of discipline." },
    ],
    con: [
      { idea: "Children cannot always tell the difference between information and persuasion, so advertising can pressure them.", ex: "Colourful adverts for sweets can make children demand them." },
      { idea: "Fake news spreads quickly on social media and can mislead people.", ex: "A false story may be shared thousands of times before it is corrected." },
      { idea: "Celebrity lifestyles can seem unrealistic and cause young people to feel dissatisfied.", ex: "Edited photos may create unrealistic ideas about appearance." },
    ],
    words: ["mass media", "peer pressure", "target audience", "consumerism", "misinformation", "influence"],
  },
];

/* ------------------------------------------------------------------ Task 2 practice questions */

export type Prompt = { type: string; q: string };
export const PROMPTS: Prompt[] = [
  { type: "Opinion", q: "Some people think that the government should spend money on public transport rather than on building new roads. To what extent do you agree or disagree?" },
  { type: "Opinion", q: "Many believe that children should learn to cook and manage money at school. Do you agree or disagree?" },
  { type: "Opinion", q: "It is better for a country to import food than to produce its own. To what extent do you agree or disagree?" },
  { type: "Opinion", q: "Some people say that museums and historical sites should be free for everyone. To what extent do you agree or disagree?" },
  { type: "Discussion", q: "Some people prefer to live in a big city, while others prefer to live in a small town. Discuss both views and give your own opinion." },
  { type: "Discussion", q: "Some people think that young people should do a year of community work before starting university or a job. Others disagree. Discuss both views and give your opinion." },
  { type: "Discussion", q: "Some people believe that animals should never be used in scientific research. Others think it is necessary for medical progress. Discuss both views and give your opinion." },
  { type: "Discussion", q: "Some people think that team sports are better for children than individual sports. Others disagree. Discuss both views and give your opinion." },
  { type: "Advantages / disadvantages", q: "More and more people are choosing to study abroad. What are the advantages and disadvantages of this trend?" },
  { type: "Advantages / disadvantages", q: "Many people now do their shopping online. Do the advantages of this outweigh the disadvantages?" },
  { type: "Advantages / disadvantages", q: "In many countries, people are living longer than before. Is this a positive or a negative development?" },
  { type: "Problem / solution", q: "In many countries, young people are spending less time outdoors. What problems does this cause, and what can be done about it?" },
  { type: "Problem / solution", q: "Many people throw away food that is still good to eat. What are the causes of this problem, and what measures can be taken?" },
  { type: "Problem / solution", q: "Noise pollution is a growing problem in cities. What are the main causes, and what can be done to reduce it?" },
  { type: "Two-part question", q: "Some people choose to work for the same company for their whole career. Why do some people do this? Is it a good idea?" },
  { type: "Two-part question", q: "Many people find it difficult to learn a foreign language. Why is this? What can be done to make it easier?" },
  { type: "Two-part question", q: "Fewer people read printed newspapers today. Why is this happening? Is it a positive or negative change?" },
  { type: "Opinion", q: "Some people argue that university students should choose their subjects freely, while others say they should study subjects that the country needs. To what extent do you agree or disagree?" },
  { type: "Discussion", q: "Some people think that robots and machines will improve our lives, while others fear they will cause problems. Discuss both views and give your opinion." },
  { type: "Problem / solution", q: "Obesity is increasing among children in many countries. What are the causes, and what solutions can you suggest?" },
];

/* ------------------------------------------------------------------ Speaking bank */

export type Part2 = { title: string; bullets: string[]; follow: string[] };
export const SPEAK_P1: { topic: string; qs: string[] }[] = [
  { topic: "Home", qs: ["Do you live in a house or an apartment?", "What is your favourite room at home?", "Is there anything you would like to change about your home?", "Who do you live with?"] },
  { topic: "Work or study", qs: ["What do you do: work or study?", "Why did you choose that job or subject?", "What do you enjoy most about it?", "Would you like to change it in the future?"] },
  { topic: "Hometown", qs: ["Where is your hometown?", "What is it famous for?", "Has your hometown changed in recent years?", "Would you like to live there in the future?"] },
  { topic: "Food and cooking", qs: ["What kind of food do you enjoy?", "Do you like cooking?", "Do you prefer eating at home or in restaurants?", "What was your favourite food as a child?"] },
  { topic: "Free time", qs: ["What do you like to do in your free time?", "Do you prefer to relax at home or go out?", "Have your hobbies changed since you were a child?", "Is there a hobby you would like to try?"] },
  { topic: "Technology", qs: ["How often do you use your phone?", "What do you mostly use the internet for?", "Do you think technology has made life easier?", "Is there any technology you find difficult to use?"] },
  { topic: "Transport", qs: ["How do you usually travel to work or school?", "Do you prefer buses or taxis?", "Is traffic a problem in your city?", "Would you like to own a car in the future?"] },
  { topic: "Weather and seasons", qs: ["What is the weather like in your country?", "What is your favourite season?", "Does the weather affect your mood?", "Do you prefer hot or cold weather?"] },
  { topic: "Friends", qs: ["Do you have many friends?", "How often do you see your friends?", "What do you like to do with them?", "Is it easy for you to make new friends?"] },
  { topic: "Shopping", qs: ["Do you enjoy shopping?", "Do you prefer shopping online or in shops?", "What was the last thing you bought?", "Do you like shopping alone or with others?"] },
  { topic: "Reading and music", qs: ["Do you like reading?", "What kind of music do you enjoy?", "Did you learn a musical instrument as a child?", "Do you prefer books or films?"] },
  { topic: "Health and sport", qs: ["Do you do any sport or exercise?", "Do you think you have a healthy lifestyle?", "What do you do when you feel stressed?", "Is it easy to stay healthy in your country?"] },
];

export const SPEAK_P2: Part2[] = [
  { title: "Describe a person who has helped you.", bullets: ["who the person is", "how you know them", "how they helped you", "and explain how you felt about it"], follow: ["Why do some people find it hard to ask for help?", "Do you think people help each other less than in the past?", "Should children be taught to help others at school?"] },
  { title: "Describe a place you would like to visit.", bullets: ["where it is", "how you know about it", "what you would do there", "and explain why you want to visit it"], follow: ["Why do people like to visit other countries?", "Does tourism help or harm local places?", "How has travel changed in the last fifty years?"] },
  { title: "Describe a skill you learned recently.", bullets: ["what the skill is", "how you learned it", "why you learned it", "and explain how it has been useful"], follow: ["Is it easier for children or adults to learn new skills?", "What skills will be important in the future?", "Should schools teach practical skills?"] },
  { title: "Describe a time when you were very busy.", bullets: ["when it was", "why you were busy", "what you did", "and explain how you felt about it"], follow: ["Do people today have enough free time?", "How can people manage their time better?", "Is stress at work a serious problem?"] },
  { title: "Describe a piece of technology you use often.", bullets: ["what it is", "how often you use it", "what you use it for", "and explain why it is important to you"], follow: ["How has technology changed the way people communicate?", "Are there any disadvantages to modern technology?", "Will people depend even more on technology in the future?"] },
  { title: "Describe a memorable meal you had.", bullets: ["where and when you had it", "who you ate with", "what you ate", "and explain why it was memorable"], follow: ["Are family meals important?", "Why are eating habits changing in many countries?", "Should schools teach children about healthy food?"] },
  { title: "Describe a building you like.", bullets: ["where it is", "what it looks like", "what it is used for", "and explain why you like it"], follow: ["Should old buildings be kept or replaced with new ones?", "What makes a city attractive?", "How do buildings affect the people who use them?"] },
  { title: "Describe an occasion when you received a gift.", bullets: ["when it was", "who gave it to you", "what the gift was", "and explain how you felt about it"], follow: ["Why do people give gifts?", "Is it better to give money or a present?", "Are gifts becoming more expensive?"] },
  { title: "Describe a book or film that you enjoyed.", bullets: ["what it was", "what it was about", "when you read or watched it", "and explain why you enjoyed it"], follow: ["Why do people enjoy stories?", "Do films have too much influence on young people?", "Will people read fewer books in the future?"] },
  { title: "Describe a time you had to wait for something.", bullets: ["what you were waiting for", "where you were", "how long you waited", "and explain how you felt about it"], follow: ["Why are people so impatient today?", "Is waiting ever a good thing?", "How can waiting times be reduced in public services?"] },
  { title: "Describe a sport or activity you would like to try.", bullets: ["what it is", "where you would do it", "who you would do it with", "and explain why you want to try it"], follow: ["Why do some people dislike sport?", "Should governments invest in sports facilities?", "Do sports help build character?"] },
  { title: "Describe a teacher who influenced you.", bullets: ["who the teacher was", "what they taught", "what they were like", "and explain how they influenced you"], follow: ["What makes a good teacher?", "How has teaching changed over time?", "Will technology replace teachers?"] },
];
