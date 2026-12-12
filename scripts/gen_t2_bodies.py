"""Adds Body 1, Body 2 and Conclusion stages for every Task 2 example. Writes data/build-bank2.json.
Each paragraph follows Point -> Explain -> Example -> Link. [[answer|wrong|wrong|why]] marks a blank.
Run from the project folder AFTER scripts/gen_build.py:  python scripts/gen_t2_bodies.py"""
import json, re
from t2_more import XT, CL


def parse(markup):
    blanks = []

    def sub(m):
        p = m.group(1).split("|")
        blanks.append({"answer": p[0], "options": [p[0]] + p[1:-1], "why": p[-1]})
        return f"[[{len(blanks)}]]"

    cloze = re.sub(r"\[\[(.+?)\]\]", sub, markup)
    model = re.sub(r"\[\[(.+?)\]\]", lambda m: m.group(1).split("|")[0], markup)
    return model, cloze, blanks



# Linking words are turned into extra blanks when a paragraph has fewer than it needs.
RULES = [
    ("For example,", ["However", "Therefore"], "An example follows, so use 'For example'."),
    ("For instance,", ["However", "Therefore"], "An example follows, so use 'For instance'."),
    ("However,", ["For example", "Therefore"], "The idea changes (contrast), so use 'However'."),
    ("Nevertheless,", ["For example", "Therefore"], "The idea changes (contrast), so use 'Nevertheless'."),
    ("Therefore,", ["However", "For example"], "A result or conclusion follows, so use 'Therefore'."),
    ("As a result,", ["However", "For example"], "A result follows, so use 'As a result'."),
    ("In addition,", ["However", "Therefore"], "It adds another point, so use 'In addition'."),
    ("Moreover,", ["However", "Therefore"], "It adds another point, so use 'Moreover'."),
    ("Furthermore,", ["However", "Therefore"], "It adds another point, so use 'Furthermore'."),
    ("In conclusion,", ["For example", "However"], "A conclusion starts with 'In conclusion'."),
    ("To sum up,", ["For example", "However"], "A conclusion starts with 'To sum up'."),
    (" because ", ["although", "so"], "'because' introduces the reason."),
    (" although ", ["because", "so"], "'although' shows a contrast."),
    (" whereas ", ["because", "so"], "'whereas' contrasts two ideas."),
]


def autoblank(markup, need):
    have = len(re.findall(r"\[\[.+?\]\]", markup))
    if have >= need:
        return markup
    parts = re.split(r"(\[\[.+?\]\])", markup)
    for phrase, wrong, why in RULES:
        if have >= need:
            break
        for i, seg in enumerate(parts):
            if seg.startswith("[[") or phrase not in seg:
                continue
            if phrase.strip() in ("because", "although", "whereas"):
                rep = f" [[{phrase.strip()}|{wrong[0]}|{wrong[1]}|{why}]] "
            else:
                rep = f"[[{phrase.rstrip(',')}|{wrong[0]}|{wrong[1]}|{why}]],"
            parts[i] = seg.replace(phrase, rep, 1)
            have += 1
            break
    return "".join(parts)


def st(name, kind, ask, markup, points, lo, hi):
    if kind == "t2body":
        markup = autoblank(markup, 3)
    elif kind == "t2conc":
        markup = autoblank(markup, 2)
    model, cloze, blanks = parse(markup)
    return {"name": name, "kind": kind, "ask": ask, "model": model, "points": points, "cloze": cloze, "blanks": blanks, "min": lo, "max": hi}


ASK_B = "Write ONE body paragraph with ONE main idea. Use this order: Point (main idea) → Explain (why) → Example → Link back to the question."
ASK_C = "Write a short conclusion (2 sentences): say your answer again in NEW words, and add a very short summary of your reasons. No new ideas."
PTS_B = ["Point: the first sentence gives ONE clear idea.", "Explain: the next sentence says why or how.", "Example: a specific, believable example.", "Link: the last sentence goes back to the question."]
PTS_C = ["Starts with 'In conclusion,' or 'To sum up,'.", "Repeats your answer in different words (not copied from the introduction).", "Summarises the reasons briefly. No new ideas."]

# id -> (body1, body2, conclusion)
T = {
 "opinion": (
  "One key reason is that financial education [[prepares|prepare|preparing|The subject 'education' is singular, so the verb ends in -s.]] young people for adult life. [[Without|Unless|Despite|'Without + noun' means 'if they do not have it'.]] these skills, school leavers often struggle to manage a salary or a rent payment. For example, many graduates leave university not knowing how to budget, which leads to stress and poor decisions. Therefore, teaching this subject early gives students a real advantage.",
  "Another important benefit is that it helps people to avoid debt. Many young adults borrow money on credit cards [[without|with|for|'without understanding' = they do not understand.]] understanding the interest they must pay. As a [[result|reason|cause|The fixed phrase is 'As a result'.]], small loans can quickly become serious problems. If students learned about saving and borrowing at school, they would make wiser choices.",
  "In conclusion, I [[firmly|firm|firmness|An adverb before the verb 'believe'.]] believe that schools should teach money management, because it prepares students for adult life and protects them from debt."),
 "discussion": (
  "On the one hand, supporters of new roads argue that they are [[essential|essence|essentially|After 'are', use an adjective.]] for economic growth. Roads allow lorries to deliver goods quickly and let people travel to places that trains cannot reach. For instance, many rural areas have no railway, so a good road is the only link to the nearest town. This is a valid point.",
  "On the other hand, I believe that public transport is the [[better|best|good|Two options are compared, so use the comparative.]] investment. Buses and trains carry far more people than cars, so they reduce traffic and pollution. [[For example|However|Therefore|An example follows, so use 'For example'.]], cities such as Singapore have improved air quality by encouraging people to use trains. Overall, public transport benefits more people.",
  "To sum up, although roads have some advantages, I [[maintain|maintains|maintaining|After 'I' use the base verb.]] that governments should spend more on public transport because it is cleaner and serves more people."),
 "problem": (
  "One major cause of obesity is the [[availability|available|avail|After 'the' we need a noun.]] of cheap, processed food. Fast food is often cheaper than fresh vegetables, so families on low incomes choose it. [[In addition|On the contrary|Instead|It adds another cause, so use 'In addition'.]], many people now have desk jobs and do very little exercise. For example, an office worker may sit for eight hours a day. As a result, calories are not burned.",
  "To solve this problem, governments can take several steps. Firstly, they could tax sugary drinks, which has already [[reduced|reduce|reducing|'has + past participle': has reduced.]] consumption in some countries. Schools should also teach children about healthy eating and offer daily sport. If these measures are combined, people would find it easier to maintain a healthy weight.",
  "In conclusion, obesity is [[mainly|main|mostly of|An adverb before 'caused by'.]] caused by cheap unhealthy food and inactive lifestyles, and it can be reduced through taxes and education."),
 "twopart": (
  "The main reason why young people read less is the popularity of digital entertainment. Video games, streaming and social media are [[designed|design|designing|Passive: are designed.]] to grab attention, and they require much less effort than a book. For example, a teenager can watch a series in an evening, but finishing a novel takes days. As a result, reading loses out.",
  "I believe this is a negative trend. Reading improves vocabulary and concentration, [[whereas|because|so|The two ideas contrast: whereas.]] constant screen use can make it harder to focus. Students who read regularly usually write better essays. Therefore, if fewer young people read, their language skills may suffer in the long term.",
  "To sum up, young people read less mainly because of digital entertainment, and in my opinion this is a [[worrying|worry|worried about|An adjective before 'development'.]] development for education."),
 "advantages": (
  "The most obvious advantage of working from home is flexibility. Employees can [[organise|organises|organising|After 'can' use the base verb.]] their day around family needs, and they save the time and money they would spend commuting. For example, a parent can start work after taking children to school. This often leads to higher productivity and happier workers.",
  "Admittedly, remote work has some [[drawbacks|drawback|drawing|A plural noun after 'some'.]]. Some employees feel isolated and find it hard to separate work from home life. However, these problems can be reduced with regular video meetings and clear working hours. Overall, the benefits are greater than the disadvantages.",
  "In conclusion, although working from home can feel lonely, I believe that its [[benefits|benefit|beneficial|After 'its' use a noun; plural fits 'outweigh'.]] outweigh the drawbacks for most employees."),
 "uniform": (
  "Firstly, uniforms reduce social pressure among students. When everyone wears the same clothes, nobody is judged by [[expensive|expense|expensively|An adjective before the noun 'brands'.]] brands. This is important because teenagers often compare themselves with others. For example, a student from a poor family may feel embarrassed without fashionable shoes. A uniform removes this problem.",
  "Secondly, uniforms promote equality and a sense of belonging. Students who dress alike feel like members of one community, which [[encourages|encourage|encouraging|The subject is 'which' (= the fact), singular: encourages.]] teamwork. In many schools, pupils wearing the same colours also behave more responsibly. In [[short|brief|little|The fixed phrase is 'in short'.]], uniforms help schools to create a fair environment.",
  "In conclusion, I [[strongly|strong|strength|An adverb before 'agree'.]] agree that students should wear uniforms, as they reduce pressure and encourage equality."),
 "homework": (
  "On the one hand, young children need time to play and rest. After a full day at school they are often tired, and extra work can make them dislike learning. For example, a seven-year-old with two hours of homework may have [[little|few|any|'time' is uncountable: little time.]] time for sport or family. This is a strong argument against too much homework.",
  "On the other hand, small tasks such as reading for ten minutes build good habits. These tasks help children to [[develop|developing|developed|After 'to' use the base verb.]] responsibility and let parents see what their child is learning. Therefore, schools should set short, enjoyable activities rather than ban homework completely.",
  "To sum up, I partly agree that young children should not have homework, [[but|because|so|The ideas contrast: some homework is fine, but not much.]] I think brief, simple tasks are useful."),
 "zoos": (
  "Critics say that zoos are cruel because animals are kept in small spaces. This may be true of old or badly run zoos. [[However|Therefore|Moreover|The next idea contrasts: however.]], modern zoos give animals large, natural areas and expert care. For example, many wildlife parks now copy the animals' natural habitats. These improvements show that not all zoos should be judged in the same way.",
  "Zoos also play an important role in protecting endangered species. They run breeding programmes that [[save|saves|saving|'programmes' is plural: no -s.]] animals from extinction. For instance, the Arabian oryx was brought back from the edge of extinction through zoo breeding. In addition, zoos teach visitors, especially children, to respect nature.",
  "In conclusion, I disagree that zoos should be closed, because well-managed zoos [[protect|protects|protecting|'zoos' is plural: protect.]] endangered animals and educate the public."),
 "museums": (
  "Free entry makes culture [[accessible|access|accessibly|After 'makes culture' we need an adjective.]] to everyone. Ticket prices can stop low-income families from visiting, even though they have the most to gain. For example, a school group from a poor area may not be able to afford a trip. When entry is free, every child has the chance to learn from history and art.",
  "Free museums also benefit society and the economy. Visitors who do not pay for a ticket often spend money in nearby cafes and shops, which helps local businesses. Some people argue that museums need ticket income. [[Nevertheless|Because|For example|It contrasts with the argument just given.]], governments can cover the costs, as they do for libraries and parks.",
  "To sum up, I believe that museums should be free, as this widens access to culture and [[supports|support|supporting|The subject 'this' is singular: supports.]] local economies."),
 "university": (
  "The main argument for open access is fairness. Education gives people better job opportunities, so everybody should have a [[chance|chances|chanced|'a chance' is a singular noun.]] to study. For example, a talented student from a poor family could become a doctor if university were affordable. Excluding such students wastes talent.",
  "However, university is not suitable for every person. Some students prefer practical training, such as becoming an electrician, and these jobs are just as valuable. Governments should therefore support both [[academic|academy|academically|An adjective before the noun 'courses'.]] and vocational courses so that each person can choose the best path.",
  "In conclusion, everyone should have the opportunity to attend university, [[although|because|so|You are adding a limit to your opinion: although.]] it should not be the only respected route."),
 "arts": (
  "First, creative subjects develop skills that science cannot teach. Music and art encourage imagination, teamwork and confidence. For example, students who take part in a school play often become better public speakers. These abilities are valued by employers in every field, so creative lessons are far from a luxury.",
  "Second, creativity supports success in science itself. Many scientific breakthroughs come from people who [[think|thinks|thinking|'people' is plural: think.]] in new ways. Engineers and designers, for instance, combine art and technology every day. For these reasons, schools should give creative subjects an equal place in the timetable.",
  "To sum up, I [[largely|large|largeness|An adverb before the verb 'agree'.]] agree that creative subjects are as important as science, because both prepare students for life and work."),
 "nuclear": (
  "Supporters of nuclear power argue that it produces a large amount of electricity reliably. Unlike wind or solar energy, a nuclear plant works day and night in any weather. For example, France gets most of its electricity from nuclear plants and has very low carbon emissions. This makes it attractive to governments that want stable power.",
  "Nevertheless, I believe renewable energy is the better long-term option. It does not create dangerous waste, and the cost of solar and wind is [[falling|fall|fell down|'is falling' is the present continuous for a changing trend.]] every year. Accidents such as the one at Fukushima also remind us of the risks of nuclear power. Therefore, investing in renewables is the safer choice.",
  "In conclusion, although nuclear energy is reliable, I [[maintain|maintains|maintaining|After 'I' use the base verb.]] that governments should focus on renewable sources for the future."),
 "homeschool": (
  "Those who favour home education say that children receive individual attention. A parent can adapt lessons to the child's speed and interests. For example, a child who loves animals can learn biology through daily observation. This personal approach can produce excellent academic results.",
  "However, I believe schools provide a better all-round education. At school children meet people from [[different|difference|differently|An adjective before 'backgrounds'.]] backgrounds and learn to cooperate and solve conflicts. They also have access to specialist teachers and laboratories that few parents can offer. Consequently, school prepares children more fully for adult life.",
  "To sum up, home education has some benefits, [[but|because|so|The ideas contrast.]] I think children develop best in a school environment."),
 "shopping": (
  "Online shopping is popular because it is convenient. Customers can compare prices, read reviews and have items delivered to their door. For example, an older person who cannot carry heavy bags can order groceries from home. It also often [[saves|save|saving|'it' is singular: saves.]] money, as web shops have lower costs.",
  "Nevertheless, I think shopping in real shops is the better experience. Customers can try on clothes, test products and receive advice from staff. Shopping in person is also a social activity that helps to keep town centres [[alive|live|living|'keep + object + adjective': keep centres alive.]]. For these reasons, real shops will remain important.",
  "In conclusion, although online shopping is convenient, I believe that visiting shops in person is still more [[satisfying|satisfy|satisfied|After 'more' use an adjective describing the experience.]] for most people."),
 "prison": (
  "Supporters of strict punishment believe that it protects society and discourages crime. If criminals know they will receive a long sentence, they may think twice before breaking the law. For example, serious offenders who are in prison cannot harm the public. This argument has some logic, especially for violent crimes.",
  "However, I believe that rehabilitation works better in the long term. Many prisoners return to crime because they [[receive|receives|receiving|'they' is plural: receive.]] no education or job training. Programmes that teach skills reduce reoffending significantly. As a result, communities become safer and the cost of prisons falls.",
  "To sum up, while punishment has a role, I [[believe|believes|believing|After 'I' use the base verb.]] that helping offenders to change is the more effective approach."),
 "animal": (
  "Those who support animal testing argue that it saves human lives. Before a medicine is given to people, it must be tested to check that it is safe. For example, many vaccines were first tested on animals. Without such research, progress in medicine would be much slower and riskier.",
  "On the other hand, I think this practice should be replaced wherever possible. Animals feel pain, and tests can be [[inaccurate|inaccuracy|inaccurately|After 'can be' use an adjective.]] because animals react differently from humans. Modern alternatives, such as computer models and cell cultures, are becoming more reliable. Therefore, scientists should switch to these methods.",
  "In conclusion, animal testing has helped medicine, but I believe it should be [[phased|phase|phasing|Passive: should be phased out.]] out as better alternatives develop."),
 "space": (
  "Supporters of space exploration say that it brings practical benefits. Research for space missions has led to technologies we use every day, such as satellites for weather forecasts and navigation. For example, GPS began as a space and military project. These advances can improve life on Earth.",
  "Nevertheless, I believe that reducing poverty should come first. Millions of people lack clean water, food and basic healthcare, and these needs are [[urgent|urgency|urgently|After 'are' use an adjective.]]. Spending a small part of space budgets on hospitals and schools could save many lives. Thus, human needs should have priority over exploring other planets.",
  "To sum up, space research is valuable, but I believe that governments should [[prioritise|prioritises|prioritising|After 'should' use the base verb.]] fighting poverty."),
 "traffic": (
  "A key cause of congestion is the [[rapid|rapidly|rapidity|An adjective before the noun 'growth'.]] growth in the number of private cars. As incomes rise, more families buy a vehicle, and city roads cannot cope. In addition, poor public transport forces people to drive. For example, in cities with few buses, almost every commuter uses a car. The result is long delays every day.",
  "To tackle this problem, governments should improve public transport and make driving more expensive in city centres. Charging drivers to enter busy areas, as London does, has reduced traffic significantly. Cheaper, faster buses and trains would also persuade people to leave their cars at home.",
  "In conclusion, traffic jams are caused by too many private cars and weak public transport, and they can be [[reduced|reduce|reducing|Passive after 'can be': reduced.]] by better transport and congestion charges."),
 "plastic": (
  "Plastic waste has increased mainly because plastic is cheap and used for packaging. Supermarkets sell most products in plastic, and many people throw it away after one use. For example, millions of plastic bottles are bought every minute worldwide. Because recycling systems are weak in many countries, much of this waste ends up in the sea.",
  "Solutions should come from both governments and individuals. Governments can ban single-use plastics, as the EU has done for items like straws, and invest in recycling. Individuals can [[carry|carries|carrying|After 'can' use the base verb.]] reusable bottles and bags. If both groups act, plastic pollution would fall considerably.",
  "To sum up, plastic pollution results from cheap packaging and poor recycling, and it can be solved through [[stricter|strict|strictest|Comparing with the present situation: stricter.]] laws and changes in daily habits."),
 "lonely": (
  "Loneliness has serious effects on older people. Those who live alone often have little social contact, which can lead to depression and poor health. For example, studies show that isolated people are more likely to develop heart problems. This also places a [[burden|burdens|burdening|After 'a' use a singular noun.]] on health services.",
  "Communities can help in [[several|severally|severity|A quantity word before the plural noun 'ways'.]] ways. Local councils could organise clubs and volunteer visits, and schools could arrange regular meetings between children and elderly neighbours. Technology can also help, for instance by teaching older people to use video calls. These steps would make older residents feel valued and connected.",
  "In conclusion, loneliness harms the health of older people, but community projects and technology can [[reduce|reduces|reducing|After 'can' use the base verb.]] the problem."),
 "noise": (
  "The main sources of noise in cities are traffic, construction and nightlife. Cars and lorries produce constant background sound, while building sites often work early in the morning. For example, residents near airports and main roads [[suffer|suffers|suffering|'residents' is plural: suffer.]] from stress and sleep problems. In the long term, this affects health and concentration.",
  "Several measures could help. Governments can set noise limits and restrict construction hours, and planners can build noise barriers beside busy roads. Planting trees and creating green areas also absorbs sound. Together, these actions would improve the quality of life in cities.",
  "To sum up, noise pollution comes mainly from traffic and building work, and it can be reduced by [[stricter|strict|strictest|Comparing with now: stricter.]] regulations and better city planning."),
 "water": (
  "One cause of water shortage is climate change, which brings longer droughts to many regions. Population growth also increases demand, and farming uses huge amounts of water. For example, growing cotton in dry areas can drain rivers and lakes. When supplies fall below demand, families cannot get clean water.",
  "To solve this, governments should invest in efficient irrigation and repair leaking pipes, which waste a great deal of water. Desalination plants and rainwater collection can provide extra supplies. In addition, people should be [[encouraged|encourage|encouraging|Passive after 'should be': encouraged.]] to use water carefully at home.",
  "In conclusion, water shortages are caused by climate change and rising demand, and they can be addressed through better [[management|manage|managed|After 'better' use a noun.]] and new technology."),
 "youth": (
  "One reason why young people find it hard to get a job is lack of experience. Employers often ask for several years of work history, which school leavers do not have. In addition, economic slowdowns mean that companies hire fewer new staff. For example, during a recession, graduates often wait many months for their first job.",
  "Governments and businesses can help. Governments could fund apprenticeships and training programmes that give young people practical skills. Companies should offer internships so that graduates can [[gain|gains|gaining|After 'can' use the base verb.]] experience. These steps would make the move from education to work much easier.",
  "To sum up, youth unemployment is caused by a lack of experience and weak job markets, and it can be reduced through training and [[internships|internship|interned|Plural noun: internships.]]."),
 "cities": (
  "The main reason why people move to cities is the search for work. Cities have more companies and a wider range of jobs, with higher wages than rural areas. For example, many young people leave villages to work in factories or offices. Cities also offer better schools, hospitals and entertainment.",
  "I believe this has both positive and negative effects, but overall it is a [[mixed|mix|mixing|An adjective before the noun 'development'.]] development. On the positive side, cities grow richer and more innovative. On the negative side, they become overcrowded and housing is expensive, while villages lose their young people. Therefore, governments should invest in rural areas too.",
  "In conclusion, people move to cities mainly for work and services, and I think the effects are both [[positive|positively|positivity|An adjective after 'are'.]] and negative."),
 "social": (
  "Teenagers use social media mainly to stay in touch with friends. It is a quick, free way to share photos and ideas. For example, a student can chat with classmates after school without leaving home. Many also use it for entertainment, as videos and games are [[available|availability|availably|After 'are' use an adjective.]] at any time.",
  "I think social media has both advantages and disadvantages. It helps teenagers to feel connected and to find information. However, too much use can harm sleep, lower concentration and cause anxiety when they compare themselves with others. Therefore, parents and schools should help teenagers to use it in moderation.",
  "To sum up, teenagers use social media to communicate and relax, and it is neither completely good nor [[bad|badly|badness|After 'nor' use an adjective like 'good'.]]."),
 "face": (
  "A main reason for less face-to-face communication is the spread of smartphones and messaging apps. People can contact anyone instantly, so they often do not need to meet. In addition, many people now work or study online. For example, colleagues who once talked in an office now send messages from home.",
  "In my view, this trend is mostly negative. Face-to-face conversation builds trust and helps us to read emotions, which messages cannot [[replace|replaces|replacing|After 'cannot' use the base verb.]]. People who rarely meet others can feel lonely. Therefore, we should make time for real conversations.",
  "In conclusion, technology has reduced personal contact, and I believe this is a [[worrying|worry|worried|An adjective before 'trend'.]] trend for society."),
 "volunteer": (
  "A main reason for the fall in volunteering is lack of time. Many adults work long hours and have family duties, so they cannot give up free time. In addition, rising living costs mean that some people take extra jobs. For example, a parent with two jobs rarely has an afternoon free to help at a community centre.",
  "To encourage more volunteering, employers could give staff paid time off for charity work, and schools could make community service part of the curriculum. Governments could also provide [[recognition|recognise|recognised|After 'provide' use a noun.]] such as awards or small tax benefits. These steps would show that volunteering is valued.",
  "To sum up, fewer people volunteer because of busy lives, but employers and schools can encourage them to help their [[communities|community|communal|Plural noun after 'their' fits 'people'.]]."),
 "hours": (
  "People in some countries work longer hours mainly because of the high cost of living. Rents and food prices have risen faster than wages, so many workers take overtime or a second job. In addition, competition between companies pushes employees to stay late. For example, in some big cities, 60-hour weeks are normal in certain industries.",
  "Longer hours have a [[negative|negatively|negate|An adjective before 'effect'.]] effect on families. Parents have less time to help with homework or to eat meals together, and tired workers are more likely to feel stress. As a result, relationships can suffer and children may feel neglected. Employers should therefore support flexible working.",
  "In conclusion, people work longer because of rising costs and competition, and this harms family life unless employers offer more [[flexibility|flexible|flexibly|After 'more' use a noun.]]."),
 "lang": (
  "One reason why fewer students study foreign languages is the dominance of English. Many young people think that English is enough for travel, work and the internet. In addition, translation apps make communication easier. For example, a tourist can now order food in another country by using a phone.",
  "I believe this is a problem. Learning a language develops memory and opens doors to other cultures. People who speak only one language [[miss|misses|missing|'people' is plural: miss.]] job opportunities in international companies. Therefore, schools should keep languages as an important part of the curriculum.",
  "To sum up, fewer students study languages because English is common, but I think this is a loss for both individuals and [[society|social|socially|After 'and' use a noun to match 'individuals'.]]."),
 "abroad": (
  "A major advantage of studying abroad is the chance to improve language skills. Living in another country means using the language every day, which is faster than classroom study. For example, a student in Canada hears English in shops, lectures and with friends. This experience also builds independence and confidence.",
  "On the other hand, there are some disadvantages. The cost of fees and living expenses can be very high, and students may feel homesick. [[Despite|Although|Because|'Despite' is followed by a noun phrase: Despite these problems.]] these problems, the personal growth and career benefits are usually worth the effort.",
  "In conclusion, studying abroad has some difficulties, but I believe that its advantages for language, independence and careers are [[greater|great|greatest|Comparing two sides: greater.]]."),
 "tourism": (
  "Tourism brings clear economic benefits. It creates jobs in hotels, restaurants and transport, and it brings foreign money into local communities. For example, many island nations depend on visitors for most of their income. These benefits are especially important in areas with few other industries.",
  "However, I believe the harm to the environment is [[greater|great|greatest|Comparing two sides: greater.]]. Large numbers of visitors damage coral reefs and beaches, increase waste and pollution, and push up prices for local people. Flights also produce large amounts of carbon dioxide. Unless tourism is better controlled, these costs will outweigh the profits.",
  "To sum up, tourism supports local economies, but I think its damage to nature and communities [[outweighs|outweigh|outweighing|The subject 'its damage' is singular: outweighs.]] the gains."),
 "online": (
  "One advantage of online learning is flexibility. Students can study at any time and place, which suits people who work or live far from a college. For example, a parent can attend a lecture after the children are asleep. Courses are also usually cheaper and can be repeated until the material is understood.",
  "However, online learning has drawbacks. Students lose face-to-face contact with teachers and classmates, and some find it hard to stay [[motivated|motivation|motivate|After 'stay' use an adjective.]] without a timetable. Even so, I believe the benefits outweigh these problems for most learners, especially adults.",
  "In conclusion, online courses lack personal contact, but their flexibility and low cost make them a [[valuable|value|valued at|After 'a' use an adjective: valuable.]] option."),
 "ai": (
  "Automation brings significant advantages. Machines can do repetitive or dangerous work quickly and accurately, which reduces costs and accidents. For example, factory robots can lift heavy loads that would injure workers. This allows companies to produce more goods at lower prices.",
  "It is true that automation threatens some jobs. However, new technology also creates new roles, such as robot engineers and data analysts, and it frees people to do more [[creative|creation|creatively|An adjective before 'work'.]] work. If governments invest in retraining, workers can move into these positions. Therefore, the benefits are greater than the risks.",
  "To sum up, although automation may cost some jobs, I believe its advantages in productivity and safety are [[greater|great|greatest|Comparing two sides.]]."),
 "bigcity": (
  "The main advantage of living in a big city is opportunity. There are more jobs, universities and cultural activities than in small towns. For example, a young graduate can find many employers in one area. Public transport is also usually better, so a car is not needed.",
  "Admittedly, city life has disadvantages. Housing is expensive, the air is polluted, and the pace of life can be stressful. [[Nevertheless|Because|For example|It contrasts with the problems just listed.]], I believe these drawbacks are outweighed by better career and education prospects.",
  "In conclusion, big cities can be crowded and costly, but the opportunities they offer are more [[important|importance|importantly|After 'more' use an adjective.]] for most people."),
 "cashless": (
  "A cashless society is convenient and efficient. Paying by card or phone is faster than counting coins, and it reduces the need to carry money. For example, shops can serve customers more quickly. Digital payments also make it harder to commit crimes such as robbery, because there is less cash to steal.",
  "Nevertheless, there are some concerns. Digital payments record every purchase, which raises worries about privacy. Some people, such as older citizens or those without bank accounts, may be [[excluded|exclude|excluding|Passive after 'may be': excluded.]]. Even so, with proper regulation and support for these groups, the benefits remain greater.",
  "To sum up, a cashless society has privacy risks, but its speed and security make it a [[positive|positively|positivity|An adjective after 'a'.]] change."),
}


EX = {'opinion': 'For example, a student who borrows to buy the latest phone may spend years repaying it.', 'problem': "For example, Mexico's tax on sugary drinks led to a clear fall in sales.", 'twopart': 'For example, a student who reads every night often finds long exam questions easier to follow.', 'advantages': 'For example, a worker can hold a short video call each morning to stay in touch with the team.', 'uniform': 'For example, school sports teams wear matching shirts and play together more effectively.', 'museums': 'For example, after London made its national museums free in 2001, visitor numbers rose sharply.', 'homeschool': 'For example, a school science laboratory lets pupils carry out experiments that are hard to do at home.', 'shopping': 'For example, many people enjoy a Saturday trip to the high street with friends.', 'prison': 'For example, prisoners who learn a trade, such as carpentry, are less likely to reoffend after release.', 'space': 'For example, the cost of a single space mission could build hundreds of rural clinics.', 'noise': 'For example, trees planted along a motorway can reduce traffic noise for nearby homes.', 'water': 'For example, repairing leaks in city pipes can save millions of litres every day.', 'youth': "For example, Germany's apprenticeship system helps many young people to move into stable jobs.", 'cities': 'For example, new roads and broadband in villages can create jobs far from the city.', 'social': 'For example, a teenager who scrolls late at night may sleep badly and feel tired in class.', 'face': 'For example, a long conversation over lunch often solves a problem that ten emails cannot.', 'hours': 'For example, a father who works late every night may rarely see his children awake.', 'lang': 'For example, a manager who speaks Japanese may win a contract that an English-only rival cannot.', 'abroad': 'For example, many students pay thousands of pounds a year in fees and rent.', 'tourism': 'For example, coral reefs near popular beaches have been badly damaged by boats and divers.', 'online': 'For example, a student studying alone at home may postpone lessons until the night before an exam.', 'bigcity': "For example, rents in London can take more than half of a young person's salary."}


def add_example(markup, ex):
    """Put the example sentence before the last sentence (outside [[ ]] blanks)."""
    depth, cut = 0, -1
    for i, ch in enumerate(markup):
        if markup.startswith("[[", i):
            depth += 1
        elif markup.startswith("]]", i):
            depth -= 1
        elif ch == "." and depth == 0 and i + 1 < len(markup) and markup[i + 1] == " ":
            cut = i + 2
    return markup[:cut] + ex + " " + markup[cut:] if cut > 0 else markup + " " + ex


EX["traffic"] = "For example, Stockholm introduced a charge in 2006, and traffic in the centre dropped by about 20 percent."

bank = json.load(open("data/build-bank.json", encoding="utf-8"))
extra = {}
for key, (b1, b2, c) in T.items():
    ident = key if key in ("opinion", "discussion", "problem", "twopart", "advantages") else f"t2-{key}"
    if key in EX:
        b2 = add_example(b2, EX[key])
    c = c + " " + CL[key]
    b1 = add_example(b1, XT[key][0])
    b2 = add_example(b2, XT[key][1])
    extra[ident] = [
        st("Body paragraph 1", "t2body", ASK_B, b1, PTS_B, 70, 170),
        st("Body paragraph 2", "t2body", ASK_B, b2, PTS_B, 70, 170),
        st("Conclusion", "t2conc", ASK_C, c, PTS_C, 30, 90),
    ]
bank["t2extra"] = extra
json.dump(bank, open("data/build-bank.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
need = [x["id"] for x in bank["t2"]] + ["opinion", "discussion", "problem", "twopart", "advantages"]
print("covered:", len(extra), "missing:", [i for i in need if i not in extra])
