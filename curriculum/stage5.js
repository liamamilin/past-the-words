/* Stage 5 — Judgment, comparison, and writing that keeps the reading. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t20",
      stage: 5,
      seed: "You can describe how a poem is made, and how a writer’s extra choices show. What appears only when two whole works are held together?",
      seedGloss: "单篇的做法能说了。只有把两篇完整的作品放在一起，才看得见什么？",
      chips: ["Same hand, new plot.", "Same job, different hands.", "A prediction has to be able to lose."],
      endTitle: "Two works show a hand, a shared job, and a turn you can risk.",
      nextSeed: "You can compare works and predict a turn with evidence. How do a description, an argument, a picture, and a chart survive the same evidence test?",
      findings: [
        ["01", "One author", "A style cluster can hold across two plots. The shared events are not the evidence. The repeated choices are."],
        ["02", "Two authors", "Similar works by different writers share a form and split on choices the form did not require."],
        ["03", "A prediction from the middle", "You predict from evidence in this story, then you let the continuation kill or keep the guess."],
        ["04", "Character and setting", "Analysis names the methods and the load-bearing place, in a story you have not used for those definitions."]
      ],
      steps: [
        {
          id: "t20s1",
          concepts: ["same-author"],
          tag: "THE SEED · 01",
          title: "The plot changed. The hand did not.",
          intro: "One passage can show a habit. Two passages can show it is a habit.",
          bridgeTitle: "L. Ortega will not name a feeling in the gate story or in the cup story",
          bridge: "To compare two works by the same author, first understand each work on its own. Then put them side by side and look for choices that repeat even though the plots are different. Notice sentence length, favorite kinds of detail, repeated images, and whether the writer names feelings or lets actions show them. In the gate story and the cup story, the plots differ, but both use short sentences and hands instead of direct feeling words. One repeated detail is not enough to prove a style. Look for a pattern across both works, and be ready to change your claim if another work does not fit.",
          anchor: "List choices that survive the change of plot. If a choice appears only once, do not call it the author’s habit yet.",
          eyebrow: "PLAY 01 · TWO BY ONE",
          playTitle: "What is the fingerprint?",
          playLead: "Both passages are by L. Ortega. The events are not the same.",
          focus: "Hands and short sentences are candidates. The gate itself is not.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              passages: [
                { h: "Gate", t: "He gave the name. The gate opened. His hand stayed on the iron." },
                { h: "Cup", t: "Nell set the cup down. Her hand stayed flat. Cal looked." }
              ],
              prompt: "What can you fairly call Ortega’s habit across both?",
              options: [
                { t: "She always writes about gates.", ok: false, say: "The cup story has no gate. A topic that does not survive is not the cross-work habit. Comparing works of the same author looks for what repeats when the subject changes." },
                { t: "Short sentences, and attention to hands, with no emotion word named.", ok: true, say: "That cluster is in both. It is style evidence across works, not one lucky paragraph. You still have only two samples. “Always” would be a bigger claim than two stories can pay." },
                { t: "She writes limericks.", ok: false, say: "Neither passage is a limerick. You imported a form from another lesson." }
              ]
            },
            {
              kind: "choice",
              label: "A third story that breaks it",
              prompt: "A third piece signed Ortega is a long sentence full of “afraid” and “joy,” with no hands. What do you do?",
              options: [
                { t: "Ignore it. Two stories already proved she can only write one way.", ok: false, say: "Two stories suggested a cluster. A third can limit it. Style claims have to be able to lose, like any reading." },
                { t: "Narrow the claim. The cluster fits the two short scenes and does not describe this third piece.", ok: true, say: "Comparing works includes the one that does not match. You do not protect a fingerprint by hiding a counterexample. Maybe the third is a different mode. Say so." },
                { t: "Decide the third is by someone else, because it feels different.", ok: false, say: "The signature is the evidence you were given. Disliking the break is not a reason to reassign the author." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · Two Visits to the Pond",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-two-pond-visits",
                  "label": "Narrative · Two Visits to the Pond",
                  "type": "narrative",
                  "passage": "On the first visit, Mara reached the pond before sunrise. Mist covered the water, and a single duck crossed the pale surface. She sat on the wooden step and listened until the town began to wake.\n\nThree weeks later, she returned at noon. The water was clear, the reeds moved in a warm wind, and children were throwing small stones near the bank. Mara sat on the same step. This time she opened her notebook and drew the line where the reeds met the water.\n\nShe wrote two sentences beneath the drawings: \"The pond keeps its own time.\" The place had not changed its name, but the light and the people made it feel different. Mara kept both visits in the same notebook.",
                  "wordCount": 123,
                  "questions": [
                    {
                      "prompt": "Which detail is repeated to connect the two visits?",
                      "options": [
                        {
                          "t": "Mara sits on the same wooden step beside the pond",
                          "ok": true,
                          "say": "The repeated place links the scenes while the time, light, and activity change."
                        },
                        {
                          "t": "A duck crosses the water on both visits",
                          "ok": false,
                          "say": "The duck appears only in the first visit."
                        },
                        {
                          "t": "Children throw stones during both visits",
                          "ok": false,
                          "say": "The children appear only in the second visit."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Works by the same author", body: "Comparing works by one author means looking for choices that hold when the plot changes, and for choices that do not. A repeated cluster — sentence length, what gets named, what never gets named — is evidence of style. A repeated topic is evidence of interest, not automatically of style. Two works are a start, not a law. A later work can limit the claim. You describe the cluster. You do not grade the author." },
          exit: "You can see a hand across plots. Two writers can attempt the same kind of job and still not share that hand."
        },
        {
          id: "t20s2",
          concepts: ["different-authors"],
          tag: "GROWTH · 02",
          title: "The form is shared. The hand is not.",
          intro: "Similar works are the fair comparison. A fable and a recipe are not similar works.",
          bridgeTitle: "Two fables about flattery, two last lines, two different snaps",
          bridge: "Now keep the kind of work the same and change the author. Two fables may both use animals, a simple problem, and a lesson. Those are features of the form. One writer may end with a gentle warning; another may use a sharp joke. One may tell the events slowly; another may use three short sentences. To compare them fairly, name what the shared form requires first. Then name the choices each writer made differently. Do not call the form itself a writer's personal style. The form gives the frame; the writer makes choices inside it.",
          anchor: "First say what the kind requires. Then say what each writer added.",
          eyebrow: "PLAY 02 · SAME JOB",
          playTitle: "What was required, and what was chosen?",
          playLead: "Both are fables about a crow, cheese, and flattery.",
          focus: "If you only say “both are fables,” you have not compared the writers.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              passages: [
                { h: "Chen", t: "The crow sang, and the cheese fell, and the afternoon filled with the tragedy of wanting to be heard." },
                { h: "Adey", t: "The crow sang. The cheese fell. Praise that is bait is not praise." }
              ],
              prompt: "What is a fair comparison?",
              options: [
                { t: "They are identical, because both have a crow.", ok: false, say: "The crow is the shared material. The sentences and the morals’ tones differ. Identical is the comparison that refuses to look." },
                { t: "Both meet a fable’s job. Chen leans on a named tragedy. Adey stays blunt and states the lesson as a hard line.", ok: true, say: "Similar works, different authors: the form is the shared permission, and the style is the split. You can prefer one and still describe both. The description is the work." },
                { t: "Only Adey wrote a fable, because she is shorter.", ok: false, say: "Chen also walks one fault to a lesson. Length is not the fable test. You used a style preference as a genre ruling." }
              ]
            },
            {
              kind: "choice",
              label: "An unfair pair",
              prompt: "Is it a fair “similar works” comparison to set Adey’s fable beside a recipe for soup?",
              options: [
                { t: "Yes. Both are texts, so they are similar.", ok: false, say: "Any two texts can be contrasted. “Similar works” means they share a kind or a job: two fables, two mysteries, two poems in a form. A recipe is sequential informative writing. The pair does not isolate the author’s choice inside a shared permission." },
                { t: "No. Similar here means a shared kind. Otherwise you are only saying they differ, which you already knew.", ok: true, say: "The comparison earns its keep when the form is held still and the writers move. Pick the pair that makes a writer’s choice visible." }
              ]
            }
          ],
          name: { title: "Similar works, different authors", body: "Comparing similar works by different authors means holding the kind still — two fables, two realistic stories, two poems in a related form — and then naming what each writer did that the kind did not force. The shared form is not a shared style. The comparison should say both: what the form required, and where the hands split. A pair that does not share a kind can still be contrasted, and it will not answer this question." },
          exit: "You can hold two finished works apart. A story stopped in the middle asks you to risk a next event before the text spends it."
        },
        {
          id: "t20s3",
          concepts: ["predict-plot"],
          tag: "GROWTH · 03",
          title: "From the middle, the next event is not a wish",
          intro: "You predicted a cup once. Now the prediction is about a plot’s development, and then the story continues.",
          bridgeTitle: "Nell is on the wrong side of the closed bridge, with the confession unsaid",
          bridge: "A prediction about the next event should grow from what the story has already shown. Look at three things: what the character wants, what is stopping them, and what question remains unanswered. Nell is on one side of a closed bridge; Cal is waiting on the other side and still believes the crack was his fault. A reasonable prediction might explain how she could get the truth to him. It should also say what new detail would make you change your mind. A prediction is not a wish for an exciting ending. It is a claim you are willing to test when the next part arrives.",
          anchor: "Evidence now. A possible next event. The line that would defeat it.",
          eyebrow: "PLAY 03 · THE UNWRITTEN NEXT",
          playTitle: "What can the next chapter do?",
          playLead: "Bridge closed. Confession unsaid. Cal still holds the blame. Nell has wet shoes and no other road in this chapter.",
          focus: "A helicopter is not on the page.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which prediction is built from this chapter?",
              options: [
                { t: "A helicopter she never mentioned will lift her across.", ok: false, say: "Nothing supports a helicopter. That is a wish for speed. A plot prediction has to be possible inside the evidence you have." },
                { t: "She will have to wait, find another way, or speak only after the bridge opens. The closed bridge is the constraint.", ok: true, say: "The setting is doing plot work, so the prediction has to respect it. Several next events still fit. The prediction is a range the evidence allows, not a single movie ending." },
                { t: "She has already told him. The climax happened offstage.", ok: false, say: "The chapter says the confession is unsaid. Predicting backward against the text is not a prediction. It is a rewrite." }
              ]
            },
            {
              kind: "choice",
              label: "The continuation",
              prompt: "Next chapter: she waits until morning, the water drops, she crosses, and she tells him. What happens to the prediction?",
              options: [
                { t: "It was illegal, because you guessed before the text finished.", ok: false, say: "Guessing forward is the skill. It becomes illegal only when it ignores evidence. This continuation sits inside the range you allowed." },
                { t: "It holds. Waiting and then crossing fits the closed bridge and the unsaid confession.", ok: true, say: "You keep the prediction because the new chapter spends it rather than killing it. If she had swum the flood at night with no setup, you would narrow what you thought the bridge allowed. Updating is part of the skill." },
                { t: "It fails, because morning is a new day and new days erase evidence.", ok: false, say: "A new scene can continue a constraint. Morning does not delete the closed bridge. You would be punishing the prediction for the story doing the ordinary next thing." }
              ]
            }
          ],
          name: { title: "Predicting plot developments", body: "Predicting what happens next is an inference from the evidence already on the page: character want, setting limits, and what has not yet been answered. It is not a wish for a louder event. A useful prediction can say what would defeat it. When the continuation arrives, keep or revise the prediction in public. Do not pretend you knew a detail the text never offered. Do not treat a fair prediction that later loses as a failure of reading. Treat a prediction that ignored the bridge as one." },
          exit: "You can risk a next event. A finished short story you have not used before still needs a character reading and a setting reading, together."
        },
        {
          id: "t20s4",
          concepts: ["character-setting-analysis"],
          reviewOf: ["characterization", "setting", "protagonist"],
          tag: "GROWTH · 04",
          title: "A new story, the same two questions",
          intro: "Definitions you can repeat are not analysis until you use them on a page that did not teach them.",
          bridgeTitle: "The library closes in an hour, and Priya will not say why she needs the book",
          bridge: "This is a longer story, so do not try to hold all twelve chapters in your head at once. Follow one question as you read: how does Niko's understanding of the marks on the bench change? At first he wants to sand them away and finish quickly. Later, people offer memories and a photograph, but none of them explains every mark. Watch how Niko learns to separate what is known, what is possible, and what remains unknown. Also notice how the bus stop, the detour, the weather, and the town's repair plan change what the characters can do. When you write about the story, use moments from different chapters rather than relying on the first scene alone.",
          anchor: "Name the person, the methods, and the load-bearing place or time. Leave the old stories out of the evidence.",
          eyebrow: "PLAY 04 · A NEW PAGE",
          playTitle: "Who, how you know, and what the hour does",
          playLead: "Priya will not say why she needs the book. Her brother asks. The sign says the library closes in an hour. She starts walking.",
          focus: "The brother’s questions are pressure. The hour is the setting’s work.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "Who is the protagonist, and what is the main method by which you know her want?",
              options: [
                { t: "The brother, because he speaks more. You know him by his questions.", ok: false, say: "He supplies pressure. The want that moves the walk is hers, and you know it by what she does — she walks — and by what she withholds. Speech count is the old trap." },
                { t: "Priya. Action and refusal to speak show the want. The brother is secondary pressure.", ok: true, say: "In this story the events are organized around Priya. Her want and her walk are how you see that. A want that drives events is a clue here, not a requirement for every protagonist. The brother supplies pressure." },
                { t: "The library, because buildings are important.", ok: false, say: "The library is a place. It is not a person the events are organized around. You will deal with it as setting, not as protagonist." }
              ]
            },
            {
              kind: "choice",
              label: "The hour",
              prompt: "Delete “closes in an hour.” She can go tomorrow. What did that detail do?",
              options: [
                { t: "Nothing. Time of day is always paint.", ok: false, say: "This time limit is why she starts walking now. Delete it and the urgency breaks. That is load-bearing setting, not paint." },
                { t: "It is setting doing plot work: the deadline makes waiting a real cost.", ok: true, say: "Character and setting analysis together: her withholding is the character evidence, and the hour is the setting evidence. Deletion here shows a structural role. A place or a time that the events could survive would still be the setting. A reading that mentions only her personality misses why she moves now." },
                { t: "It is the climax. Clocks are always climaxes.", ok: false, say: "The climax would be the turn, which has not happened. A deadline can build rising action. It is not automatically the pivot." }
              ]
            },
            {
              kind: "write",
              label: "A twelve-chapter story and book response",
              minWords: 150,
              prompt: "Read all twelve chapters. Write a short book response with a brief plot summary, an analysis of how Niko changes, and an explanation of how the bus stop and its users shape the events. Use evidence from at least three different chapters. Separate what the story confirms from what remains unknown. The page cannot grade this. Check each line, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Bench at Maple Stop — Chapter One: Sandpaper", t: "On Saturday morning, Niko carried a tin of green paint to Maple Stop. His uncle Tomas carried brushes, a scraper, and a roll of masking tape. The old bench stood under a shelter with a cracked plastic roof. Rain had left dark stripes on the boards. The neighborhood group had asked them to repaint it before the first winter storms.\n\nNiko wanted to finish by lunch. His friends were meeting at the basketball court, and he had promised to arrive before the teams were picked. He began sanding the backrest. Under the loose paint, thin lines appeared: names, dates, and marks like the ones a family makes on a doorframe to measure a child's height.\n\n“Those are scratches,” Niko said. “I'll make the board smooth.”\n\n“Maybe,” Uncle Tomas said. “But don't take them off until we know what they are.”\n\n“It's a bus bench.”\n\n“It's also where people wait.”\n\nNiko looked at the timetable. The number 6 came every twenty minutes. He could not see what waiting had to do with scratches. He pressed the sandpaper harder. A pale line vanished. Beside it, a small set of letters stayed: L.B. Under the letters was a date, but the last number had worn away." },
                { h: "Chapter Two: The Rain", t: "By noon, clouds covered the rooftops. Niko and Tomas moved the paint tin to the dry end of the shelter. Mrs. Bell arrived carrying a paper bag. She looked at the backrest and stopped.\n\n“You found the marks,” she said.\n\n“Do you know who made them?” Niko asked.\n\n“Some of them.” She touched L.B. “My brother Luis and I waited here when we were children. Our mother worked at the hospital. We took the number 6 to meet her after her shift. Luis marked our heights while we waited.”\n\nShe pointed to a line beside L.B. “That one might be mine. I remember standing on tiptoe, but I can't tell which mark is which.”\n\n“Did you make all of these?” Niko asked.\n\nMrs. Bell shook her head. “No. I don't know these names. A bench collects more than one family's time.”\n\nA bus pulled in. The doors folded open, and a man stepped down with a small girl. The girl ran her finger along the lowest mark.\n\n“That's my name,” she said. The letters were MIA, written in blue pen, not cut into the wood.\n\nHer father laughed. “You wrote it last week.”\n\n“It still counts,” she said.\n\nWhen the bus left, Mrs. Bell took her paper bag and crossed the street. Niko looked at the marks again. Some had a story. Some did not." },
                { h: "Chapter Three: The Strip", t: "After the rain, Niko and Tomas finished the seat and legs. They scraped the loose paint but did not sand the backrest flat. Tomas brushed clear sealant over the old lines so the wood would not split. The marks looked smaller under the shine, but they were still there.\n\nNiko made a paper label for the shelter: “Some marks are known. Some are not. Please do not cut new ones into the bench.” He placed it beside the timetable, where the rain could not reach.\n\nOn Monday, the first bus arrived late. Niko was waiting with his school bag. Mrs. Bell sat at one end of the bench. A boy he had never seen stood beside her and watched the bus turn the corner.\n\n“Is that a height mark?” the boy asked, pointing to the backrest.\n\n“I don't know,” Niko said. “Some of them are older than us.”\n\nThe boy looked at the line, then at his own shoes. He did not touch it.\n\nThe bus stopped. Mrs. Bell climbed aboard. Niko let the boy go first. When he sat down, the fresh green paint on the legs was still bright. The old marks stayed in the wood, uneven and hard to read. Niko had not finished making the bench new. He had made it ready for another day." },
                {
                  "h": "Chapter Four: The Notice",
                  "t": "On Tuesday, a notice appeared beside the timetable. The number 6 would use a temporary stop while workers repaired the road. The shelter at Maple Stop would be removed for two weeks. A second line said the old bench might be replaced because one leg had begun to split.\n\nNiko read the notice twice. He had thought the bench would stay where it was after the paint dried. Now he imagined the backrest going into a truck and the marks disappearing under new boards.\n\nAt home, he told Uncle Tomas. Tomas did not promise that the town would keep it. He asked Niko what he knew. Niko named the marks Mrs. Bell remembered, the blue letters Mia had written, and the lines nobody could explain.\n\n\"Those are three different kinds of information,\" Tomas said. \"Put them in three different places before you ask anyone to decide.\""
                },
                {
                  "h": "Chapter Five: The Photograph",
                  "t": "Niko went to the public library after school. The local history shelf held folders of photographs donated by people who had lived near the creek. A librarian named Ms. Ortiz helped him search the labels.\n\nOne photograph showed Maple Stop before the road was widened. The shelter looked different, but the bench had the same curved backrest and a pale knot near its left end. The date on the folder was 1987.\n\n\"That tells us the bench was here then,\" Niko said.\n\n\"It tells us a bench like this was here,\" Ms. Ortiz replied. \"We should not claim more than the photograph shows.\"\n\nNiko copied the date and the folder number. He did not write that every mark was from 1987. The photograph could not tell him who had made them. It gave him one firm piece of history, not every answer he wanted."
                },
                {
                  "h": "Chapter Six: Three Columns",
                  "t": "Mrs. Bell met Niko at the library on Saturday. She brought a small envelope of family photographs. In one picture, she and her brother Luis stood beside a bus shelter. The backrest was partly hidden by a coat, so the marks could not be seen.\n\nMrs. Bell recognized the shelter roof, but she could not prove that the bench in the picture was the same one. Niko wrote that down. Then they made three columns on a sheet of paper: Known, Possible, and Unknown.\n\nL.B. belonged in Known as a mark Mrs. Bell connected to her family, though she could not identify every line beside it. The old photograph belonged in Known as evidence that a similar bench stood there in 1987. The other names stayed in Unknown.\n\nNiko wanted the columns to fill quickly. Instead, the empty spaces made the record more honest."
                },
                {
                  "h": "Chapter Seven: The Detour",
                  "t": "During the road work, the number 6 stopped two streets away. The temporary stop stood beside a grocery store, where there was no bench. People waited with bags in their hands. Some leaned against the wall; others stood under the narrow shop awning when rain began.\n\nNiko went there with Mrs. Bell. A man named Mr. Alvarez remembered waiting at Maple Stop after his evening shift. He said his daughter used to count the boards on the bench while they waited. He did not know whether she had made any of the marks.\n\nA woman remembered the shelter but not the bench. A boy had never used the old stop at all. Their memories did not fit into one story, and Niko did not force them together.\n\nWhen the bus arrived, the line moved forward. The empty place where a bench should have been was easy to notice."
                },
                {
                  "h": "Chapter Eight: The Record",
                  "t": "Ms. Ortiz helped Niko make a record that could travel with the bench. They listed the photograph's date and folder number. They wrote Mrs. Bell's account of L.B., using the words \"she remembers\" rather than \"the mark proves.\" They added Mr. Alvarez's memory of waiting with his daughter, but did not connect it to a particular scratch.\n\nNiko drew a simple outline of the backrest. He marked the places they could describe and left question marks beside the marks no one could identify. The drawing was not a map of every person's life. It was a record of what the group had actually seen and heard.\n\nAt first Niko disliked the question marks. They looked like unfinished work. Ms. Ortiz said a question mark could be useful when an answer was not known. It kept a guess from pretending to be a fact."
                },
                {
                  "h": "Chapter Nine: The Meeting",
                  "t": "The neighborhood group met in the school library. Some people wanted a new bench because the old one had a split leg. Others wanted to keep the backrest because it carried memories. The town worker explained that the bench could not be used until it was safe.\n\nNiko stood beside the paper record. His hands shook, so he held the top corners. He showed the photograph, Mrs. Bell's account, and the list of marks that remained unknown. He did not say that every scratch was important. He said the group had enough evidence to know that the bench had been used by different people for many years.\n\nA neighbor asked whether the old marks could be copied onto a new bench. Niko said a copy would not be the same wood. He could not tell the group what to choose. He could show them what would be lost if the backrest disappeared."
                },
                {
                  "h": "Chapter Ten: The Repair Plan",
                  "t": "The town worker brought a plan the following week. The split leg would be replaced, and the loose boards under the seat would be repaired. The backrest could stay if the crew cleaned it gently and checked that the wood was sound. The shelter roof would be fixed at the same time.\n\nThe plan did not promise that every mark would survive. Some lines were already too faint to read. The worker said sanding the whole backrest would make the surface smooth but erase the remaining marks. The group chose careful cleaning instead.\n\nNiko watched Tomas read the plan. Tomas pointed to the note about the backrest. \"This is a decision based on what we know,\" he said. \"It is not a promise about what we cannot know.\"\n\nNiko put the plan beside the record. For once, the next step was clear even though some questions remained."
                },
                {
                  "h": "Chapter Eleven: The Storm",
                  "t": "A hard storm arrived before the repair crew finished. Rain pushed through a gap in the temporary covering, and water reached the end of the backrest. The workers moved the bench into the storage room and set it on blocks so air could move around the wood.\n\nNiko arrived after school. He saw the wet floor and the paper record in a plastic folder. For a moment he thought the marks had been ruined. The worker showed him that the water had reached only the end board. The old lines were still visible.\n\nThey waited until the wood had dried enough for the repair to continue. Niko helped carry the folder to a higher shelf, away from the damp wall. He could not stop the storm or hurry the wood. He could protect the record and wait for the right time to work."
                },
                {
                  "h": "Chapter Twelve: Another Day",
                  "t": "When Maple Stop reopened, the bench stood under a repaired roof. One leg was new, and the seat boards had been secured. The backrest was not smooth. Its old lines remained uneven, some clear and some almost gone.\n\nThe paper record rested in a weatherproof case beside the timetable. It listed what was known, what people remembered, and what remained unknown. A new note asked visitors not to cut fresh names into the wood.\n\nOn the first afternoon, a child pointed to a short line near the end. \"Is that my height?\" she asked.\n\nNiko looked carefully. He did not recognize the mark. \"I don't know,\" he said. \"We can ask, but we shouldn't pretend.\"\n\nThe child nodded and sat beside him. A bus came around the corner. Niko moved his bag so she could have room. The bench was ready for another person, and the record was ready for another question."
                }
              ],
              rubric: [
                "You summarize the main event chain without retelling every chapter.",
                "You explain Niko's change from wanting to sand the bench smooth to protecting evidence he cannot fully identify.",
                "You use evidence from at least three different chapters.",
                "You explain how waiting, buses, road work, and weather shape the events.",
                "You distinguish confirmed facts, a person's memory, and details that remain unknown.",
                "Your response has a clear order and more than one paragraph."
              ],
              reference: "Niko begins by wanting to finish the bench quickly and sand away the marks. Mrs. Bell's memory and the old photograph show that the bench has a history, but neither source identifies every mark. During the road work, Niko hears different accounts and learns to record them without turning guesses into facts. At the meeting, he presents what is known, possible, and unknown. The town repairs the bench and keeps the backrest because the evidence supports preserving it. Niko changes from treating the marks as scratches to treating them as traces that deserve careful questions. The bus stop shapes the story because waiting, arrivals, detours, and weather bring people and decisions together.",
              okSay: "The twelve chapters show Niko learning to protect evidence without inventing answers. The response is book-report practice; the page did not grade its quality."
            }
          ],
          name: { title: "Character and setting analysis", body: "Analyzing character and setting means using evidence from the story, not reciting definitions. In The Bench at Maple Stop, Niko first wants to finish before lunch. His actions—sanding the marks, listening to Mrs. Bell, and choosing to protect marks he cannot identify—show how his understanding changes. The bus stop is more than a backdrop: waiting, arrivals, and the timetable bring different people into the story. Do not claim the marks all belong to one family; the story explicitly leaves some unknown. Name what is stated, infer only what the evidence supports, and explain what the setting contributes." },
          exit: "You can compare works and predict a turn with evidence. A description that never states its judgment, an argument that mixes fact and push, a picture, and a chart still have to be held to evidence."
        }
      ]
    },
    {
      id: "t21",
      stage: 5,
      seed: "You can compare works and predict a turn with evidence. How do a description, an argument, a picture, and a chart survive the same evidence test?",
      seedGloss: "作品能比较，情节也能预测了。描写、劝说、图片和图表，怎样接受同一种依据检验？",
      chips: ["The room never says lonely.", "A fact beside a push.", "The crop hides the cups."],
      endTitle: "Evidence still has to be pointable, even when the text is a picture or a chart.",
      nextSeed: "You can judge with a piece of the text in your hand. How do you write so the reading you just did stays in the structure of the piece?",
      findings: [
        ["01", "Description", "A description can imply a judgment it never states. The implication is an inference. The judgment you add is an evaluation."],
        ["02", "Persuasion", "Separate the checkable claim, the opinion, and the conclusion the writer wants. A conclusion can be stronger than the facts."],
        ["03", "Pictures", "A drawing can add what the caption denies. A crop can push a claim by leaving something out. A drawing is not a photograph’s kind of promise."],
        ["04", "A plan", "A labeled plan is evidence for a route. The route has to match the marks, not your preferred shortcut."],
        ["05", "Word web", "A branch stays only if a line in the passage supports it."],
        ["06", "Venn and a second reader", "Put only pointable likeness and difference in the diagram. A second reading has to be answered with evidence, not with loyalty."]
      ],
      steps: [
        {
          id: "t21s1",
          concepts: ["descriptive-conclusions"],
          tag: "THE SEED · 01",
          title: "The paragraph never says “lonely”",
          intro: "Descriptive writing can lead you to a conclusion it does not state. You still have to mark the step.",
          bridgeTitle: "Cold tea, one chair, a lamp she does not turn on",
          bridge: "A description gives details about a person, place, or thing. Those details may lead you to an inference, but the inference is not the same as a stated fact. Read: “The tea skinned over. One chair was pulled out. She did not turn the lamp on.” The text states those details. You may infer that the person is alone or sad, but the text has not used those words. If you then say, “The writer is cruel,” you have made an evaluation of the writing. Keep the steps visible: what is stated, what you infer from it, and what you judge. Do not make the last two sound like quotations.",
          anchor: "What is stated? What is a fair inference? What is your judgment of the writing or the person?",
          eyebrow: "PLAY 01 · UNSTATED",
          playTitle: "How far does the description actually go?",
          playLead: "The tea skinned over. One chair was pulled out. She did not turn the lamp on.",
          focus: "Lonely is not on the page. The details that suggest it are.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Three claims",
              prompt: "Sort the claims about this descriptive paragraph.",
              bins: [
                { id: "stated", label: "Stated" },
                { id: "infer", label: "Inference" },
                { id: "eval", label: "Evaluation" }
              ],
              items: [
                { id: "tea", t: "The tea had a skin, and the lamp stayed off.", bin: "stated", wrong: { infer: "You can point at both details. No step is required.", eval: "Nothing here judges the writer or the woman." } },
                { id: "lone", t: "She is likely alone and unwilling to brighten the room.", bin: "infer", wrong: { stated: "The paragraph never says alone or unwilling. You stepped from the chair, the tea, and the lamp.", eval: "This explains the scene. It does not yet say the writing is cruel or kind." } },
                { id: "cruel", t: "The writer is cruel to linger on the cold tea.", bin: "eval", wrong: { stated: "Cruel is not a word in the paragraph.", infer: "An inference would be about the room or the woman. This judges the writer’s choice. That is evaluation." } }
              ],
              okSay: "The details are stated. The loneliness is a step. The cruelty is your judgment. Descriptive reading needs all three drawers.",
              hint: "Point, step, or judge. The paragraph’s job was to make the step tempting."
            },
            {
              kind: "choice",
              label: "A conclusion that overreaches",
              prompt: "“Therefore she has no friends in the city.” Is that a warranted conclusion?",
              options: [
                { t: "Yes. One chair proves a friendless life.", ok: false, say: "One chair supports a guess about this moment. A whole city’s worth of friends is not on the page. The conclusion outruns the evidence." },
                { t: "No. You can infer a lonely moment. You cannot inventory her life from a chair.", ok: true, say: "Drawing a conclusion from description means stopping where the details stop. A wider conclusion needs wider evidence. This is the same “able to lose” rule, applied to a picture of a room." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · The Dry Creek Bed",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-dry-creek",
                  "label": "Informational · The Dry Creek Bed",
                  "type": "informational",
                  "passage": "A dry creek bed may look like an empty strip of stones, but it still has a job. During a storm, water can move through the channel and away from nearby paths. When the weather is dry, the stones and sand remain visible, and small plants may grow between them.\n\nThe banks are often higher than the center. That shape helps guide water through the channel instead of across the surrounding ground. After heavy rain, a person may see fresh leaves caught between stones or a new line of mud along the bank.\n\nThe creek bed is not broken because it is dry today. Its shape shows where water can travel when rain returns.",
                  "wordCount": 114,
                  "questions": [
                    {
                      "prompt": "What can a reader infer from the mud line along the bank after rain?",
                      "options": [
                        {
                          "t": "Water recently moved through the creek bed",
                          "ok": true,
                          "say": "The mud line is evidence left by moving water."
                        },
                        {
                          "t": "The creek bed has been paved",
                          "ok": false,
                          "say": "The passage describes stones, sand, and plants, not pavement."
                        },
                        {
                          "t": "The plants have stopped growing forever",
                          "ok": false,
                          "say": "The text says small plants may grow there during dry weather."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Conclusions from description", body: "Descriptive text often implies what it does not state. An inference draws that implication from sensory evidence. An evaluation judges the person or the writing. A conclusion is warranted only as far as the details reach. “The lamp stays off” can support a reading of this moment. It cannot, alone, support a biography. Say which drawer you are in. Do not write “the text says she is lonely” when the text says the lamp stayed off." },
          exit: "You can stop a descriptive conclusion where the details stop. An argument is built to push a conclusion, and it will mix checkable claims with judgments on purpose."
        },
        {
          id: "t21s2",
          concepts: ["persuasive-conclusions"],
          tag: "GROWTH · 02",
          title: "The fine is checkable. “Unfair” is doing the pushing.",
          intro: "Persuasive text wants a conclusion. Your job is to see the push without obeying it automatically.",
          bridgeTitle: "Forty cents is a fact-shaped claim. “The library hates children” is not.",
          bridge: "Persuasive writing tries to move the reader toward a belief or action. It may use facts, opinions, and conclusions together. Start by finding the main claim: what does the writer want the reader to believe or do? Then separate the checkable facts from judgments. A fee of forty cents can be checked against a fee schedule. Calling it unfair is an opinion that needs reasons. Saying the library hates children is a much larger conclusion and does not follow from the fee alone. A careful reader does not agree just because a fact is true, or reject everything because one opinion seems unfair. First examine the support; then decide whether the conclusion is reasonable.",
          anchor: "Mark the checkable claim, the judgment, and the conclusion. Ask whether the conclusion is bigger than its support.",
          eyebrow: "PLAY 02 · THE PUSH",
          playTitle: "What is holding up the last sentence?",
          playLead: "The fine is forty cents. Forty cents is unfair. Therefore the library hates children.",
          focus: "A true fee does not prove a hatred.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Three parts",
              prompt: "Sort the sentences.",
              bins: [
                { id: "fact", label: "Checkable claim" },
                { id: "opin", label: "Opinion" },
                { id: "conc", label: "Conclusion that overreaches" }
              ],
              items: [
                { id: "fee", t: "The fine is forty cents.", bin: "fact", wrong: { opin: "A fee can be looked up. It is not a judgment of worth.", conc: "This sentence does not yet say what anyone should conclude about hate." } },
                { id: "unfair", t: "Forty cents is unfair.", bin: "opin", wrong: { fact: "Unfair judges. A schedule cannot prove unfairness the way it can prove an amount.", conc: "This is the push’s value word, not yet the claim that the library hates children." } },
                { id: "hate", t: "Therefore the library hates children.", bin: "conc", wrong: { fact: "Hatred is not on a fee schedule.", opin: "It is a judgment, and it is also a conclusion that leaps past the fee. The “therefore” is the overreach." } }
              ],
              okSay: "The amount can be checked. The unfairness is a judgment. The hatred does not follow. Persuasive reading is this separation.",
              hint: "A therefore that arrives with more weight than the premises is the conclusion to doubt."
            },
            {
              kind: "choice",
              label: "A tighter argument",
              prompt: "“The posted fine is forty cents. Priya has thirty. She cannot check out the book tonight.” Does the conclusion follow?",
              options: [
                { t: "No. Money arguments never follow.", ok: false, say: "You refused the form instead of checking the fit. These premises do support “not tonight,” if the amounts are right. That is a conclusion that fits." },
                { t: "Yes, if the amounts are right. This conclusion stays inside the evidence. It does not claim hatred.", ok: true, say: "You inferred and concluded from persuasive or practical text without swallowing a larger push. Fit is the test. A later evaluation may still say the policy is unkind. That evaluation is extra, and labeled." }
              ]
            },
            {
              kind: "choice",
              label: "A whole letter",
              prompt: "Read Mara’s letter. Which reading of it is fair?",
              passages: [
                { h: "Keep the Creek Path Open", t: "To the town board:\n\nPlease keep the creek path open after school. Children use it to walk home when the bus is gone. Last October the path was the dry way around the flooded bend for three days. I counted twelve students on it in one afternoon. You can ask the school office about that same afternoon. The count is something a person can check.\n\nThe path is the route that stays when the road ditch fills. Closing it would push walkers onto the bend the town already blocks in high water.\n\nI think a closed path is unfair to anyone without a ride. That is my judgment. You may not share it. It does not, by itself, prove that the board dislikes children. A fair decision can look at the twelve walkers, the flood days, and the cost of a gate. Please do not close the path until those numbers are posted.\n\nMara Ell" }
              ],
              options: [
                { t: "The letter proves the board dislikes children, because Mara feels the closing would be unfair.", ok: false, say: "Mara labels unfair as her judgment, and she says that feeling does not prove dislike. Treating her judgment as proof of hatred is the leap she already refused." },
                { t: "She asks the board not to close the path yet. Her checkable support is the October count and the flooded bend. “Unfair” is her judgment, and she does not let it carry a claim about dislike.", ok: true, say: "That is persuasive reading on a complete letter. The claim asks for an action. The count and the flood are the support a reader can ask about. The judgment is marked as a judgment. The letter’s own limit is part of the evidence." },
                { t: "It is only a story about twelve children, so it has no claim.", ok: false, say: "The twelve are evidence inside a request. The first sentence asks the board to keep the path open. A narrative can contain a count. This piece is organized to persuade." }
              ]
            }
          ],
          name: { title: "Conclusions from persuasive text", body: "Persuasive text aims at a conclusion or an action. It may mix checkable claims and opinions. Reading it means separating fact, opinion, and the conclusion, then asking whether the conclusion follows from the support or leaps past it. A true fact can be recruited for a bad leap. A conclusion that stays inside the evidence can still be one you evaluate as unkind. Analysis first: what follows. Evaluation second: what you judge. Do not skip to agreement or outrage before the separation." },
          exit: "You can take an argument apart. A picture can assert something the caption denies, and a crop can assert by omission."
        },
        {
          id: "t21s3",
          concepts: ["illustrations"],
          tag: "GROWTH · 03",
          title: "The caption says empty. The drawing does not.",
          intro: "An illustration is evidence. It is not automatically a fact about the world, and it is not decoration you skip.",
          bridgeTitle: "Someone captioned the kitchen “empty” and left the cups in the drawing",
          bridge: "When a passage includes a picture, read the picture as well as the words. Ask what objects are shown, where they are placed, and what the artist or photographer has chosen to include. Then compare the image with its caption. A caption that says “empty room” conflicts with a drawing that shows cups and a coat. A drawing is an illustration made by someone; a photograph records a view through a camera, but it can still be staged, cropped, or paired with a misleading caption. Look at the frame and ask what may have been left outside it. An image adds evidence, but it does not answer every question by itself.",
          anchor: "Say what the picture adds, what the words say, and what kind of promise the image makes.",
          eyebrow: "PLAY 03 · LOOK",
          playTitle: "What does the picture show that the caption leaves out?",
          playLead: "Use the drawing, not your memory of the story.",
          focus: "A crop is a choice. What it cuts is part of the meaning.",
          next: "Continue",
          tasks: [
            {
              kind: "picture",
              scene: "kitchen",
              label: "The drawing",
              caption: "Caption under the drawing: “The room was empty.”",
              prompt: "The caption says the room was empty. What does the drawing show instead?",
              options: [
                { t: "An empty room. Drawings only repeat captions.", ok: false, say: "The lamp, the cups, and the coat are visible. A picture can contradict a caption. Skipping the image is an incomplete reading." },
                { t: "Objects the caption denies: cups, a coat, a lamp, a door. The drawing is not an empty room.", ok: true, say: "You used the illustration as evidence. It is a drawing, so it shows what the maker included, not a camera’s proof that Nell’s kitchen existed. The contradiction with the caption is still real inside the page." },
                { t: "A photograph of the author’s house.", ok: false, say: "Nothing says a camera was there. Treating a drawing as a photograph upgrades its promise. Analyze the image you have, and name the kind of image it is." }
              ]
            },
            {
              kind: "choice",
              label: "A crop",
              prompt: "A later version crops the drawing to the closed door and captions it, “She had nothing with her.” What did the crop do?",
              options: [
                { t: "It made the claim more complete, because less picture is clearer.", ok: false, say: "Less picture can hide the cups and the coat, which were the evidence that the room was not bare. A crop can push a claim by omission." },
                { t: "It hides the cups and the coat, so the caption’s “nothing” gets easier and less honest.", ok: true, say: "Analyzing a photo or a drawing includes what was framed out. A photograph’s crop can do this to a real scene. A drawing’s crop does it to a composed one. Either way, the omission is part of the argument." },
                { t: "It proves she owns no coat.", ok: false, say: "Absence from a frame is not absence from the world, and this frame is a drawing. You turned a crop into a fact it cannot pay." }
              ]
            }
          ],
          name: { title: "Illustrations and photos", body: "An illustration or a photograph can add evidence the words do not give, or contradict them. Read the image: what is shown, what is emphasized, what a caption claims. A drawing is a made picture. A photograph claims that something faced a camera, and it can still be cropped, staged, or captioned to push. Neither image is automatically a fact about the world beyond its promise. Ask what the frame leaves out. The omitted cups were doing as much work as the door that remained." },
          exit: "You can catch a caption and a crop. A labeled plan of rooms is a picture that claims a route, and the route is either in the marks or it is your invention."
        },
        {
          id: "t21s4",
          concepts: ["figure-map"],
          tag: "GROWTH · 04",
          title: "The plan already has the only door",
          intro: "A simple floor plan is a text. Reading it is not the same as wishing a shortcut.",
          bridgeTitle: "Nell starts in the hall. The yard door is on the kitchen’s far wall. There is no third exit.",
          bridge: "A plan or simple map is a text made from labels, lines, and symbols. Begin with the title or key so you know what the marks represent. Find the starting point. Then trace the route exactly as it is drawn, following the connections and labels. Do not add a door, road, or shortcut just because it would make the journey easier. If the written directions say one thing and the plan shows another, notice the conflict instead of silently fixing it. You are not being asked to guess what the designer meant. You are being asked to read the information that is actually present.",
          anchor: "Trace only the openings the figure gives. Then say the order of the rooms.",
          eyebrow: "PLAY 04 · THE PLAN",
          playTitle: "Which route is on the figure?",
          playLead: "Start at the dot in the hall. The yard door is marked on the kitchen side.",
          focus: "A faster route that is not drawn is not a reading.",
          next: "Continue",
          tasks: [
            {
              kind: "picture",
              scene: "plan",
              label: "The floor plan",
              caption: "Start in the hall. The only yard door is marked on the kitchen’s outer side.",
              prompt: "Which route does the plan support?",
              options: [
                { t: "Out through a hall window, because it is faster.", ok: false, say: "No window exit is marked. Faster is a wish. The figure’s evidence is the labeled door." },
                { t: "Hall, then kitchen, then the marked yard door.", ok: true, say: "You followed the marks. A plan, map, or diagram is read by its labels and connections, not by the route you would prefer. The order is sequential: it is the order of doing." },
                { t: "Kitchen first, because kitchens are more important.", ok: false, say: "Importance does not move the start dot. She starts in the hall. The figure says so." }
              ]
            },
            {
              kind: "choice",
              label: "A conflict",
              prompt: "The paragraph says she left by the hall’s outer door. The plan shows no such door. What do you do?",
              options: [
                { t: "Trust the paragraph and redraw the plan in your head without saying anything.", ok: false, say: "Silent redrawing hides a contradiction. The two texts disagree. A reading names the disagreement." },
                { t: "Name the conflict. The paragraph claims a door the figure does not have. You cannot honestly follow both.", ok: true, say: "Figures and sentences can contradict, like captions and drawings. The disciplined move is to notice, not to pick the convenient one in secret. If this were a real building, one of the two would be wrong. Here, both are texts you were given." }
              ]
            }
          ],
          name: { title: "Reading a plan or simple map", body: "A labeled plan or map is a text made of marks. You read the labels, the connections, and the start. A route is sequential evidence: the order the figure allows. A shortcut that is not drawn is not in the text. If a paragraph and a figure disagree, say so. Do not silently repair one of them. This is not a full geography course. It is the reading skill of taking a figure as evidence." },
          exit: "You can follow marks. A word web is the next figure, and it is made of the passage’s ideas rather than of rooms."
        },
        {
          id: "t21s5",
          concepts: ["word-web"],
          tag: "GROWTH · 05",
          title: "A branch with no line under it is not in the web",
          intro: "A word web organizes what the passage supports around one word. It is not a cloud of associations.",
          bridgeTitle: "“Bridge” in the middle. “Helicopter” wants a branch. The passage never earned it.",
          bridge: "A word web helps organize information around one central subject. Put the subject in the middle, then add branches for details the passage supports. If the chapter says the bridge is closed, the creek has risen, and Nell is on the near side, those can become branches. “The bridge is made of gold” cannot, because the passage gives no evidence for it. For every branch, ask: Which sentence supports this? A word web is a way to arrange what you have read, not a place to add facts from memory or imagination. When a branch has no supporting line, remove it or label it as a question.",
          anchor: "Every branch must point at a line. If it cannot, it leaves the web.",
          eyebrow: "PLAY 05 · THE WEB",
          playTitle: "Which branches earn a place?",
          playLead: "The chapter: the west bridge is closed, the creek is over it, Nell is on the near side, Cal waits on the far side. Nothing else is said about the bridge.",
          focus: "A web feels creative. The branches are still evidence.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Branches",
              prompt: "Sort each possible branch.",
              bins: [
                { id: "keep", label: "Supported" },
                { id: "drop", label: "Not in the passage" }
              ],
              items: [
                { id: "closed", t: "Closed", bin: "keep", wrong: { drop: "The chapter states that the bridge is closed. A web that drops a stated branch is incomplete." } },
                { id: "creek", t: "Creek over the path of the bridge", bin: "keep", wrong: { drop: "The creek is the stated reason the bridge is closed. It belongs." } },
                { id: "gold", t: "Made of gold", bin: "drop", wrong: { keep: "Gold is not in the chapter. A word web is not a list of decorations you like." } },
                { id: "heli", t: "Helicopter pad", bin: "drop", wrong: { keep: "You already know this wish has no evidence. Putting it on the web does not create evidence." } }
              ],
              okSay: "The web now matches the passage. Supported branches stay. Wishes leave.",
              hint: "If you cannot point at a sentence, the branch is yours, not the text’s."
            },
            {
              kind: "choice",
              label: "A use",
              prompt: "What is a word web for, once the false branches are gone?",
              options: [
                { t: "Replacing the passage, so you never have to read it again.", ok: false, say: "The web is a chart of a reading, not a substitute that deletes the source. You should be able to return from a branch to a line." },
                { t: "Showing the cluster of ideas the passage actually attaches to one word, so a gap or a false addition is visible.", ok: true, say: "That is the tool. Word webs, like outlines, are for organizing evidence. They do not add facts. They make the ones you have easier to see and the ones you smuggled easier to remove." }
              ]
            }
          ],
          name: { title: "Word web", body: "A word web puts a central word in the middle and branches for what the passage supports around it. A branch stays only if you can point at a line. Associations, wishes, and later chapters you have not read do not get branches yet. The web is a chart, not a new source of facts. Use it to see a cluster, to notice a missing branch, and to catch an extra one. Then go back to the passage." },
          exit: "You can attach ideas to a word without smuggling. A Venn diagram asks you to do the same honesty with two subjects at once."
        },
        {
          id: "t21s6",
          concepts: ["venn", "collaboration"],
          tag: "GROWTH · 06",
          title: "The overlap has to be pointable, and so does the other reader",
          intro: "A diagram and a disagreement are the same discipline: no item without a source.",
          bridgeTitle: "Nell and Cal both touch the cup. Only one of them hid it. A classmate says they are “basically the same.”",
          bridge: "A Venn diagram compares two subjects. Write one subject above each circle. Put a detail in the overlap only when it is true of both; put a difference in the outer part of the circle it belongs to. For example, if both Nell and Cal are in the kitchen, that can be a shared detail. If only Nell hides the cup, that belongs on her side. Before comparing, make sure the details come from the text. If another reader offers a different comparison, ask them to point to their evidence. The purpose is not to win an argument; it is to see which claims the text can support.",
          anchor: "Every region of the diagram needs a line. Every rival reading needs its best evidence before you answer it.",
          eyebrow: "PLAY 06 · TWO CIRCLES",
          playTitle: "Where does each fact sit?",
          playLead: "Nell hid the cracked cup. Cal did not know. Both are in the kitchen. Both end the scene beside the cup.",
          focus: "“Basically the same” is not a region.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "classify",
              label: "The diagram",
              prompt: "Sort each statement into the Venn diagram.",
              bins: [
                { id: "nell", label: "Only Nell" },
                { id: "both", label: "Both" },
                { id: "cal", label: "Only Cal" }
              ],
              items: [
                { id: "hid", t: "Hid the cup", bin: "nell", wrong: { both: "Cal did not hide it. The overlap would be a lie.", cal: "The hider is Nell. Putting it on Cal reverses the plot." } },
                { id: "room", t: "In the kitchen at the end", bin: "both", wrong: { nell: "Cal is there too. Only-Nell drops a stated likeness.", cal: "Nell is there too. Only-Cal drops her." } },
                { id: "blame", t: "Took the blame while not knowing", bin: "cal", wrong: { both: "Nell knows. She did not take the blame in ignorance.", nell: "She let the blame happen. She did not unknowingly take it. The unknowing is his." } }
              ],
              okSay: "The overlap is only what both actually do. The outer parts keep the difference. That is a Venn diagram doing compare-and-contrast with evidence.",
              hint: "Likeness in the middle. If only one person did it, it does not go in the middle."
            },
            {
              kind: "pair",
              label: "Solo adaptation, or two readers",
              prompt: "Choose one path. Alone, say so, then answer. With another person, each of you writes a different reading, then judge the text.",
              solo: {
                label: "I am alone. This is not a live discussion.",
                prompt: "A classmate says they are the same person, morally, because both care about cups. What is the careful answer?",
                options: [
                  { t: "They are wrong because I do not like their tone.", ok: false, say: "Tone is not evidence. Even on the solo path, you still use the text. And this path is an adaptation, not collaboration." },
                  { t: "Their strongest point is that both end beside the cup. The text still will not show that both hid it or both were ignorant.", ok: true, say: "You used the text. You also marked that you are alone. That is a solo adaptation of a discussion. It is not collaborative learning, because nobody else responded." },
                  { t: "Add “both are saints” to the overlap.", ok: false, say: "The diagram does not grow to rescue a claim. Unsupported overlap is still the error." }
                ]
              },
              pair: {
                label: "Two of us, one keyboard",
                minWords: 8,
                promptA: "Reader A: in one or two sentences, what do Nell and Cal share, using only this scene?",
                promptB: "Reader B: in one or two sentences, where do they differ? Do not copy Reader A.",
                options: [
                  { t: "A shared sentence can go in the overlap only if the scene states it. A difference stays outside.", ok: true, say: "You each wrote, and the sentences were not the same. The page still does not grade those sentences. It checks that two people put different readings on the page, and that you know where a claim is allowed to sit." },
                  { t: "If both people agree, every claim belongs in the overlap.", ok: false, say: "Agreement is not evidence. Two readers can share a mistake. The scene still decides the overlap." }
                ]
              }
            }
          ],
          name: { title: "Venn diagrams and a second reader", body: "A Venn diagram charts likeness and difference. Only pointable items go in. The discussion task has two paths. The solo path is an adaptation: you answer another reading alone, and you say that you are alone. It is not collaborative learning. The two-reader path needs two different sentences from two people at one keyboard. The page checks that the sentences exist and differ, and that you know what the overlap is allowed to hold. It does not grade the quality of either sentence." },
          exit: "You can judge with a piece of the text, a picture, or a chart in your hand. The next work is to write so the structure you mean is the structure a reader can check."
        }
      ]
    },
    {
      id: "t22",
      stage: 5,
      seed: "You can judge with a piece of the text in your hand. How do you write so the reading you just did stays in the structure of the piece?",
      seedGloss: "依据已经能拿在手里了。怎样写，才能让你刚读懂的那种结构真的留在文章里？",
      chips: ["Show the act.", "A picture can move.", "Steps are not a diary."],
      endTitle: "The paragraph contains the slots the structure promised.",
      nextSeed: "You can build a short piece in the structure you mean. Here is a passage whose words you already know. What will you do past the words?",
      findings: [
        ["01", "Narrative craft", "A narrative shows an act and a turn. Naming a trait is not a substitute for the act."],
        ["02", "Description", "Descriptive writing presents features and sensory experience. Movement can serve that picture. The “then” test is a check, not a ban."],
        ["03", "Compare", "Both subjects stay. The likeness or difference is stated."],
        ["04", "Cause, then response", "A cause paragraph explains why. Add a response and the structure becomes problem and solution."],
        ["05", "Steps and time", "The same apples can be directions or a diary. The shape is the difference."],
        ["06", "Informative", "An informative paragraph explains, and it does not invent facts that were not in the source notes."]
      ],
      steps: [
        {
          id: "t22s1",
          concepts: ["writing-techniques", "write-narrative"],
          tag: "THE SEED · 01",
          title: "“She was brave” did not show the turn",
          intro: "You can name narrative structure. A draft that only names a trait has not written it.",
          bridgeTitle: "The reader cannot see a confession that never appears as an act",
          bridge: "A narrative lets a reader follow events. When you write one, give the reader a person to follow, a situation or problem, actions that change the situation, and a turn or ending. Do not rely only on trait words such as brave, kind, or honest. Show the character doing something that lets the reader judge. Compare “Nell was brave” with “Nell put the cup on the table and told Cal, ‘It was me.’” The second version gives the reader an event. Choose verbs that match the action, keep the events in an order the reader can follow, and make sure the ending grows from what happened.",
          anchor: "If a stranger cannot retell what happened, you have not written a narrative yet.",
          eyebrow: "PLAY 01 · SHOW THE TURN",
          playTitle: "Write the act, not only the medal",
          playLead: "Nell, the cup, the delay, the telling. Four beats at most.",
          focus: "The reference is one way. Yours does not have to match its words.",
          next: "Continue",
          tasks: [
            {
              kind: "write",
              label: "A short narrative",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences. Nell has cracked a cup. She delays. Then she tells Cal. Show the acts. Do not rely on the word brave. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "Something happens that a stranger could retell.",
                "There is a delay and then a telling, so a turn exists.",
                "You did not replace the acts with only “she was brave.”",
                "The cup or the blame is specific enough to picture.",
                "The sentences make one paragraph about this situation."
              ],
              reference: "Nell had cracked the cup that morning, and she hid it in her sleeve while Cal blamed himself. She stood in the doorway for a long time and did not speak. Cal waited at the table with his hands flat. Then she set the cracked cup down and said it was her fault. Cal looked up, and the false blame ended when they washed the cup together.",
              okSay: "The draft has to carry acts. The reference shows one way to do the delay and the telling without handing the reader an adjective instead of a scene."
            },
            {
              kind: "choice",
              label: "A medal draft",
              prompt: "“Nell was brave, honest, and kind in the kitchen.” Has this writer written a narrative?",
              options: [
                { t: "Yes. Three traits make a plot.", ok: false, say: "A stranger cannot retell an event. Traits without acts are a character label, not a narrative. The technique of showing was skipped." },
                { t: "No. There is no act and no turn. The structure’s slots are empty.", ok: true, say: "You caught the empty slot. Good narrative writing, at this level, shows the act, keeps a turn, and uses words whose force matches the event. Adjectives may visit. They may not replace the scene." }
              ]
            },
            {
              kind: "write",
              label: "A different turn",
              minWords: 40,
              prompt: "New situation, from a story you can picture without copying it. Rosa put her name on a graph she did not measure. At the fair she told the judge. On Saturday she timed the cups herself. Write one paragraph that shows those acts. Do not rely on the word honest. The page cannot grade it. Check the lines, revise any unmet line, then look at one possible answer.",
              rubric: [
                "A stranger could retell the copying, the telling, and the new trial.",
                "There is a turn from the copied graph to her own numbers.",
                "You did not replace the acts with only “she was honest.”",
                "The graph or the timer is specific enough to picture.",
                "The sentences make one paragraph."
              ],
              reference: "Rosa copied Mina’s graph and wrote her own name above the line. At the fair she told the judge the numbers were not hers and turned the board to the curtain. Mina said the line had to stay hers. On Saturday Rosa bought a timer and ran the cups at her own sink. The new line was crooked, and it was the one she had timed.",
              okSay: "The reference is one way to show the copy, the speech, and the new trial. Yours can use other true acts from that situation. The page did not grade the paragraph."
            }
          ],
          name: { title: "Writing a narrative", body: "A short narrative contains events, a problem, and a turn a reader can retell. Techniques that serve that job: show the act instead of only naming a trait, choose verbs with the right force, and do not wander into a different day. This is not a full composition course. It is the transfer from reading narrative structure to writing a piece whose structure a reader can check. If the draft can be summarized only as “she was good,” it is not finished." },
          exit: "You can put a turn on the page. A picture of a place can include a movement and still not be that kind of turn."
        },
        {
          id: "t22s2",
          concepts: ["write-descriptive"],
          tag: "GROWTH · 02",
          title: "A moving picture is not yet a confession",
          intro: "Description’s job is what a reader can sense. Movement does not, by itself, cancel that job.",
          bridgeTitle: "The lamp can fade, and the paragraph can still be a picture of the hall",
          bridge: "A description helps the reader picture a person, place, or thing. Choose what the reader should notice, then select details that appeal to the senses: what can be seen, heard, touched, smelled, or tasted? Put the details in an order that helps the reader imagine the scene, such as moving from the doorway across the room. A description can include movement or change; it does not have to freeze everything. But its main job is to present the features of the subject. “The room was nice” gives almost no picture. “Cold air slipped under the door; the lamp made a yellow circle on the table” gives the reader something to experience.",
          anchor: "Judge the purpose, the organization, and what the reader can sense. A confession sequence is narrative-led. A fading lamp can stay description-led.",
          eyebrow: "PLAY 02 · THE PICTURE",
          playTitle: "Write the room, not the confession",
          playLead: "Cold, a fading lamp, a coat, steam. A small movement may show the room. Nobody confesses in this paragraph.",
          focus: "Purpose first. The “then” test is a check you can use, not the assignment.",
          next: "Continue",
          tasks: [
            {
              kind: "write",
              label: "The room",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences whose main job is to let a reader sense the kitchen or hall. You may include a movement or a change if it shows the place, such as steam rising or a lamp fading. Do not turn the paragraph into a confession. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "A reader can sense the place, person, or thing.",
                "The organizing purpose is description, not a plot turn.",
                "At least two senses appear, or one sense plus a concrete feature.",
                "A small action or change may serve the picture. A confession sequence would make narrative the main job.",
                "The sentences make one paragraph about this place."
              ],
              reference: "The kitchen was still warm from the oven, and a square of late light stopped at the table leg. The air smelled of bread crust and of the cold metal sink. A blue cup sat in a ring of water, and the crack in its side caught a thin bright line. A damp towel dripped slowly onto the wooden chair. From the hall came the tick of the cooling stove and the wool smell of an empty coat.",
              okSay: "A description lets someone sense the room. The reference includes a fading lamp and thinning steam, and the main job stays the place. Yours can be another room. A confession sequence would be a different job."
            },
            {
              kind: "choice",
              label: "A mix",
              prompt: "“The hall was cold. Then she confessed. Then Cal smiled.” What is this draft?",
              options: [
                { t: "Description from start to finish, because it contains the word cold.", ok: false, say: "The first sentence describes. One sensory word does not name the whole draft. The next two sentences are events." },
                { t: "Mixed, and narrative-led. The opening describes the hall. The confession and the smile are the main job.", ok: true, say: "Description and narrative can sit in one draft. Judge the purpose and the organization. Here the reader mainly gets a turn, not a picture of the hall. Fixing it means deciding which job you meant, not banning the word “then.”" },
                { t: "Not description in any part, because an action or the word “then” is forbidden in description.", ok: false, say: "Action, change, and time order are allowed inside description when they serve the picture. This draft’s problem is the main job, not the presence of a verb." }
              ]
            }
          ],
          name: { title: "Writing a description", body: "Descriptive writing presents the features and sensory experience of a person, place, or thing. Action, time order, and change are not forbidden. A passage may be description-led, narrative-led, or mixed. The “then” test is a supporting check: if “then” invents a sequence you did not mean, look again at the purpose. It is not the definition. Judge a draft mainly by its purpose, its organization, and the experience the reader gets. Specific sensory detail does more than “nice” or “bad.” You may write this kind of paragraph as its own piece or as a part inside a narrative." },
          exit: "You can write a picture, including one that moves, and still keep description as the main job. Two subjects will collapse if the draft names only one of them."
        },
        {
          id: "t22s3",
          concepts: ["write-compare"],
          tag: "GROWTH · 03",
          title: "Name both, or you wrote a different structure",
          intro: "Compare-and-contrast writing keeps two subjects and a hinge.",
          bridgeTitle: "A paragraph about “wood” deleted the pine on purpose, and that is the failure",
          bridge: "A comparison paragraph must keep both subjects visible. First decide what you are comparing: size, use, cost, appearance, or another feature. Then collect details about each subject using the same basis. For example, if you compare oak and pine as doors, do not describe only oak. Explain what oak does, what pine does, and how they are alike or different. Words such as both, while, unlike, and however can help the reader follow the relationship. A Venn diagram can help you plan, but the paragraph itself must state the comparison in complete sentences. Do not merge two different subjects into a vague statement such as “wood is useful.”",
          anchor: "Both subjects. One stated hinge. No silent deletion.",
          eyebrow: "PLAY 03 · BOTH NAMES",
          playTitle: "Write the split",
          playLead: "Oak and pine, heat and air. You may add a likeness if you can keep it honest.",
          focus: "If one name disappears, start again.",
          next: "Continue",
          tasks: [
            {
              kind: "write",
              label: "The pair",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences comparing oak and pine as door wood. Keep both names. State at least one difference. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "Oak and pine are both named.",
                "A difference is stated, not left for the reader to invent.",
                "You did not merge them into “wood is good” and stop.",
                "Any likeness, if you included one, is actually shared.",
                "The sentences make one paragraph about these two woods."
              ],
              reference: "Oak and pine can both be cut into door wood, and both can hang on the same kind of hinge. Oak is denser, so it keeps a room’s heat in for longer. Pine lets more air and heat pass, so the room cools faster. Oak also feels heavier when you lift a plank. Pine is lighter to carry, but it dents more easily if a cart hits the door.",
              okSay: "Both names and a difference are the slots. The reference fills them one way. Your sentences may use other true contrasts, and they still have to keep both woods."
            },
            {
              kind: "choice",
              label: "A vanished side",
              prompt: "“Oak is strong and handsome and traditional.” Where is the comparison?",
              options: [
                { t: "It is implied. Pine is the opposite of every adjective.", ok: false, say: "Implied opposites are how a side gets deleted. The paragraph never looks at pine. A comparison has to bring the other subject on stage." },
                { t: "It is missing. One subject, several qualities, no hinge to a second subject.", ok: true, say: "That draft may be descriptive or informative about oak. It is not compare-and-contrast until pine, or some second wood, is actually in the sentences." }
              ]
            }
          ],
          name: { title: "Writing a comparison", body: "A compare-and-contrast paragraph keeps two subjects visible and states how they are alike, how they differ, or both. Planning with a Venn diagram is allowed. The paragraph still has to say the hinge. A list of compliments about one side is not the structure. Do not invent a difference you cannot support; do not erase a difference the pair actually has by merging them into one comfortable noun." },
          exit: "You can keep two subjects. A reason and a response are two slots of a different kind, and a draft can fill one while pretending to fill both."
        },
        {
          id: "t22s4",
          concepts: ["write-cause"],
          reviewOf: ["write-problem", "structure-cause"],
          tag: "GROWTH · 04",
          title: "Why is not the same sentence as what she did about it",
          intro: "You have written a response before. Now you have to write the cause and know which one you wrote.",
          bridgeTitle: "“The card is blocked because of the fine” still leaves Priya outside the library",
          bridge: "Cause-and-effect writing explains why something happened or what followed from it. Problem-and-solution writing adds a response to a difficulty. Start with the cause version: “Priya's card was blocked because she owed a fine, so she could not borrow the book.” That explains the problem and its result. To make it problem and solution, add what someone does about it: “She paid the fine, and the librarian restored the card.” The response does not have to succeed, but it must be an action meant to address the problem. “It was sad” is a judgment, not a solution. Make the added response easy to point to.",
          anchor: "If nobody acts on the trouble, you have not written a solution. If no cause is claimed, you have not written cause and effect.",
          eyebrow: "PLAY 04 · WHY, NOT YET THE FIX",
          playTitle: "Write the cause. Then recognize the response.",
          playLead: "Forty cents. A blocked card. A book she cannot take tonight.",
          focus: "Do not smuggle a payment into the cause paragraph.",
          next: "Continue",
          tasks: [
            {
              kind: "write",
              label: "Cause only",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences that explain why Priya cannot take the book tonight. Do not describe her paying or borrowing the money. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "A cause is stated: the fine, the block, or the missing money.",
                "A result is stated: she does not get the book tonight.",
                "No one solves it in this paragraph.",
                "You did not switch into a story about a different errand.",
                "The sentences make one paragraph about this cause."
              ],
              reference: "Priya cannot take the book home tonight because her library card is blocked. The card is blocked because she still owes a forty-cent fine. She has only thirty cents in her pocket, so she cannot pay the whole fine. The desk will not check a book out while that record stays open. She leaves without the book, and nobody pays the fine in this account.",
              okSay: "Cause and result, no rescue. If your draft secretly paid the fine, it became the other structure. The reference keeps the block in place."
            },
            {
              kind: "choice",
              label: "What was added",
              prompt: "New version: “She borrowed a dime from her brother and paid the fine, so the card worked.” What changed?",
              options: [
                { t: "Nothing. Payment is just more cause.", ok: false, say: "Payment meets the trouble. That is a response. Calling it “more cause” hides the solution slot you already learned to require." },
                { t: "A response was added. The structure is now problem and solution, built on the earlier cause.", ok: true, say: "You can write either on purpose. Cause and effect explains. Problem and solution acts on the trouble. Knowing which one you wrote is the skill. Accidental rescue is how the structures get blurred." }
              ]
            }
          ],
          name: { title: "Writing cause and effect, beside a solution", body: "A cause-and-effect paragraph states a cause and a result. It does not need a hero. A problem-and-solution paragraph keeps a trouble and adds what someone does about it. You should be able to write the cause version without accidentally solving it, and you should be able to point at the sentence that turns it into a solution. “It is sad” is neither a cause nor a solution. It is an opinion." },
          exit: "You can choose not to solve. An order of steps and an order of clock time still look alike if you only glance at the word then."
        },
        {
          id: "t22s5",
          concepts: ["write-sequential", "write-chronological"],
          tag: "GROWTH · 05",
          title: "The apples become directions, or they become a morning",
          intro: "You sorted these as a reader. The draft has to choose one and stay there.",
          bridgeTitle: "“Wash, slice, bake” is not “at 8 she washed, at 9 the power died”",
          bridge: "Sequential writing tells the reader what to do and in what order. It often uses commands: wash, slice, bake. Chronological writing tells what happened and when. It often uses time clues: at eight, later, the next morning. The same subject can support both forms. “Wash the apples, slice them, and bake them” is a set of directions. “At eight Nell washed the apples; at nine the power failed” is a record of events. Before you write, decide whether the reader should follow your steps or understand when events happened. Keep that promise throughout the paragraph.",
          anchor: "Commands in working order, or time marks of events. Do not do half of each.",
          eyebrow: "PLAY 05 · PICK AN ORDER",
          playTitle: "Write one order, and name it",
          playLead: "Apples, a knife, an oven. Either a recipe or a morning. Not both.",
          focus: "The second task checks whether you know which one you built.",
          next: "Continue",
          tasks: [
            {
              kind: "write",
              label: "One order",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences. Make it either directions for baking apple slices or a chronological account of a morning with apples. Do not mix commands with a diary. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "A stranger can tell whether to follow it or to remember it.",
                "The order matters: swap two parts and something goes wrong or the clock lies.",
                "You did not mix “then bake” commands with “at 9 the power failed.”",
                "Apples are actually in the paragraph.",
                "The sentences make one paragraph in one order."
              ],
              reference: "Wash the apples under cool water until the skins are clean. Cut out the cores, and then slice the apples thin so they cook evenly. Spread the slices in one layer in a shallow pan. Bake them until they are soft and the edges turn a little gold. Let the pan cool for a few minutes before anyone eats the apples.",
              okSay: "The reference shows both shapes so you can see which one you approached. Your draft was asked to be only one of them."
            },
            {
              kind: "choice",
              label: "Name a mixed draft",
              prompt: "“Wash the apples. At 9 the power failed, which was sad. Then bake.” What is wrong?",
              options: [
                { t: "Nothing. Time words make any paragraph better.", ok: false, say: "The power failure is not a step a cook can perform, and the commands are not a diary. The reader has two jobs and no way to choose." },
                { t: "It mixes sequential commands with a chronological accident. The structure is not stable.", ok: true, say: "You can feel the seam. A revision would become either a recipe, dropping the power failure, or a diary, dropping the commands. Writing the structure means choosing." }
              ]
            }
          ],
          name: { title: "Writing steps and writing time", body: "Sequential writing gives directions or a process in the order of doing. Chronological writing gives events in time order. They can share a topic and even the word “then.” They do not share a promise. Directions promise that someone can follow them. A chronology promises that this is the order things happened. A mixed draft breaks both promises. Pick one, signal it with commands or with time marks, and keep the other shape out." },
          exit: "You can keep an order honest. An explanation has one more constraint: you do not get to invent a fact that the notes do not contain."
        },
        {
          id: "t22s6",
          concepts: ["write-informative"],
          tag: "GROWTH · 06",
          title: "The notes do not mention a bird",
          intro: "Informative writing explains. It also stays inside the evidence you were given.",
          bridgeTitle: "A hinge has two leaves and a pin. It does not sing.",
          bridge: "Informative writing explains a subject so the reader learns something accurate. Begin with the notes or sources you have. Sort the information into a useful order: what the thing is, what its parts do, how it works, or what happens first and next. Use clear, specific sentences. Do not invent a history, number, or character to make the explanation more interesting. If the notes say a hinge has two leaves and a pin, explain those parts and what they do. If you add something that is not in the notes, either verify it with a source or clearly mark it as your own idea. The reader should be able to trust the limits of your explanation.",
          anchor: "Every claim in the paragraph should be traceable to the notes. A guess must wear a label.",
          eyebrow: "PLAY 06 · ONLY THE NOTES",
          playTitle: "Explain the hinge without adopting a bird",
          playLead: "Notes: two leaves; one on the frame, one on the door; a pin lets them swing.",
          focus: "Clear sentences. No new facts.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "write",
              label: "From the notes",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences explaining what a hinge is and how it lets a door move. Use only the notes. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "Both leaves and the pin appear.",
                "A reader could explain why a door can swing.",
                "You did not add a history, a bird, or a person the notes do not contain.",
                "The sentences inform. They do not become a story about Nell.",
                "The sentences make one paragraph from the notes."
              ],
              reference: "A hinge is a small metal piece that lets a door swing. It has two flat leaves and a pin that joins them. One leaf is screwed to the door frame, and the other leaf is screwed to the door. The pin lets the two leaves turn against each other. Because the leaves can turn, the door can open and close without leaving the frame.",
              okSay: "The reference stays inside the notes. Your wording can differ. A singing hinge or a grandmother would be a new, unsupported claim."
            },
            {
              kind: "choice",
              label: "A smuggled fact",
              prompt: "“A hinge has two leaves and a pin, and it was invented in 1927.” The notes say nothing about 1927. What is the problem?",
              options: [
                { t: "None. Dates make writing informative.", ok: false, say: "A date can be informative when it is sourced. This date was not in the notes. You imported a year from the bridge story. That is an invented claim." },
                { t: "The year is unsupported. The leaves and pin are fine. The extra fact has to come out or be labeled as a guess.", ok: true, say: "Informative writing transfers the evidence rule into your own sentences. What you do not have a source for, you do not state as fact. Clarity does not license invention." }
              ]
            }
          ],
          name: { title: "Writing to inform", body: "Informative writing explains what something is, how it works, or how to think about it, in an order a reader can follow. At this stage the discipline is the source: claims should come from the notes you were given. Specific, plain sentences help. Invented history, invented numbers, and story characters do not. If you must guess, say you are guessing. The structure can be definition, steps, cause, or comparison. The promise is the same: a reader could rely on it only as far as the evidence goes." },
          exit: "You can build a short piece in the structure you mean. What remains is a passage whose words you already know, and the question of what you will do past them."
        }
      ]
    },
    {
      id: "t23",
      stage: 5,
      seed: "You can build a short piece in the structure you mean. Here is a passage whose words you already know. What will you do past the words?",
      seedGloss: "结构已经能写了。这一篇的单词你都认识。字以外，你还会做什么？",
      chips: ["Match the words.", "Point, then step.", "Do not force five boxes."],
      endTitle: "Past the words is a set of moves you can actually make.",
      nextSeed: "A page nobody prepared is still a page with a job. This workbench does not open that page for you.",
      findings: [
        ["01", "The prose", "Accuracy, structure, evidence, and the difference between a stated event, an inference, and a judgment, on one new page."],
        ["02", "The poem", "Line break, sound, and a figure, without calling free verse a chopped sentence or a limerick a mood."],
        ["03", "The script", "What an audience could know, and what a theme sentence would have to pay."]
      ],
      steps: [
        {
          id: "t23s1",
          concepts: ["review-prose"],
          reviewOf: ["accuracy", "structure-narrative", "textual-evidence", "inference", "fact-opinion", "main-idea"],
          tag: "THE SEED · 01",
          title: "You know every word. The reading is still unfinished.",
          intro: "This is the seed, on a page that did not appear in the early lessons.",
          bridgeTitle: "Skipping “not,” calling the whole thing a recipe, and treating “coward” as a fact are three different failures",
          bridge: "This new passage is a chance to use the reading skills together. Read it once to understand the situation. On a second pass, check that you have read every word, including small words such as not. Ask what kind of passage it is and point to the details that show its main structure. Separate what the passage states from what you infer and what you judge. Then write the main idea as one clear sentence supported by the important parts. Do not begin with a lesson about life and force the passage to fit it. Let the words, structure, and evidence lead you to the point.",
          anchor: "Do the moves. Do not recap the course.",
          eyebrow: "PLAY 01 · A NEW PAGE",
          playTitle: "What will you do past these words?",
          playLead: "Read it as if the workbench had not hinted.",
          focus: "A wrong drawer is still a wrong drawer on a fresh page.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              passages: [
                { h: "The page", t: "Priya did not run. She walked into the library eleven minutes before it closed, set her thirty cents on the desk, and said the fine was unfair. The card stayed blocked. She took no book." }
              ],
              prompt: "Which reading matches the page and does not add a verdict?",
              options: [
                { t: "Priya ran in, paid nothing, and was a coward.", ok: false, say: "“Not” was on the page, so “ran” is inaccurate. She set thirty cents down. “Coward” is a judgment the events do not state. Three misses, and they are the early ones." },
                { t: "She walked in before closing, put thirty cents down, called the fine unfair, and left without a book. The card stayed blocked.", ok: true, say: "That matches the words. Unfair is her spoken judgment, reported. The blocked card is the result. You have not yet inferred a motive or evaluated the library. Those can be next. They are not required to read what is stated." },
                { t: "This is a recipe for using a library.", ok: false, say: "No one is being given steps to follow. The dominant structure is narrative: she does things in an order, and the outcome is that she leaves without the book. A recipe reading invents the wrong job." }
              ]
            },
            {
              kind: "choice",
              label: "A step and a point",
              prompt: "What is a fair inference, and what is a main idea that stays with this page?",
              options: [
                { t: "Inference: she will never read again. Main idea: people should abolish fines everywhere.", ok: false, say: "The inference leaps past one evening. The “main idea” is a rule for the world. Both are larger than this page can pay." },
                { t: "Inference: thirty cents was not enough to clear the fine, if the card stayed blocked after she set the money down. Main idea: Priya challenges the fine and still leaves without the book.", ok: true, say: "The inference can lose if a later line says the card was blocked for a different reason. The main idea keeps the challenge and the result. It does not preach. That is the seed, answered on a new page: past the words, you match, infer carefully, and stop at the point the parts hold." }
              ]
            },
            {
              kind: "oral",
              label: "Read a whole story aloud",
              prompt: "Read “The Cup on the Table” aloud, twice. The timer only checks that you stayed with the words for at least fifty seconds. It does not grade volume, poise, expression, or fluency. If you can, also read it once to another person. Their ear is a check this page cannot do. A microphone, if you turn one on, is still only a rough mirror.",
              passage: "Wednesday evening, Nell stood in the cold hall with the cracked cup in her sleeve. She had knocked it off the shelf that morning. The crack ran from the rim to the foot. Cal had been in the kitchen, and he thought his elbow had done it.\n\nA dog barked once in the lane and went quiet. Nell did not go to the door. She watched the lamp flicker over the table, where Cal sat with his hands flat, waiting for her to say he could stop apologizing.\n\nThe west bridge was the long way home, and its rail was still green from the summer’s paint. Nell was already inside. What held her was the lie she had not corrected. If she stayed quiet, Cal would keep a blame that was not his. If she spoke, she would have to hear it out loud.\n\nShe set the cup on the table. “It was me,” she said. The lamp flickered again, and neither of them looked at it. Cal’s hands opened. They washed the cup together at the sink. The crack was still there. The false blame was not.",
              minSeconds: 50,
              repeats: 2,
              checks: [
                { id: "words", prompt: "I said the words on the page, including the crack and the false blame." },
                { id: "pause", prompt: "I paused where the paragraphs and sentences end, not in the middle of a phrase." },
                { id: "stress", prompt: "I used stress to mark a point a listener could hear, such as the blame or the words “It was me.” I did not give every word the same push." },
                { id: "volume", prompt: "A person a few steps away could have heard me without shouting." }
              ],
              question: {
                prompt: "Comprehension, graded from the words: what is still true after they wash the cup?",
                options: [
                  { t: "The crack is still in the cup, and the false blame is not.", ok: true, say: "The page can check this against the story. It still cannot hear whether your pauses or your volume worked. Those stay in your marks, or in another person’s ear." },
                  { t: "The green rail caused the confession, so the rail is gone too.", ok: false, say: "The rail is mentioned, and it does not cause the confession. The last sentences are about the crack and the blame." },
                  { t: "Cal had cracked the cup after all.", ok: false, say: "Nell says it was her. Washing the cup does not move the blame back onto Cal." }
                ]
              },
              limit: {
                prompt: "What has this page actually measured about this reading?",
                options: [
                  { t: "My expression, volume, and fluency, because the story was long.", ok: false, say: "Length does not give the page an ear. The boxes are your report. A microphone transcript, if you used one, is not a score." },
                  { t: "Whether I answered from the story, and that I spent at least fifty seconds twice. Not my voice.", ok: true, say: "That is the limit. The two timings are a floor so the reading cannot be skipped. They are not a rate contest and not a fluency grade." }
                ]
              },
              okSay: "You read the whole story twice and answered what the ending keeps. The page did not grade the sound."
            },
            {
              kind: "log",
              label: "Silent reading, two kinds",
              prompt: "Read each passage silently. Record the seconds and the words you missed. Write 0 if you missed none. Then answer. The rate is information. It is not a prize, and it does not count if the meaning check fails. Two entries are not a whole year of timed reading.",
              entries: [
                {
                  id: "jun",
                  label: "A story",
                  wordCount: 223,
                  passage: "Rain had already filled the ditch beside the school shed when Jun heard the thin cry. His science-fair board was under his coat, and the last bus home left in ten minutes. If he missed it, he would have to walk the creek path in the dark, and the board would get wet.\n\nThe cry came from a crate under the shed steps. Mrs. Adey’s orange cat, Brick, was shut in, one paw caught in the slat. Jun knew the cat. Brick followed the lunch smells and got into places he could not get out of.\n\nJun looked at the bus stop. Two children were already there. He set the board on a dry step, worked the slat loose, and lifted Brick out. The cat bit his thumb and then went still against his jacket. The bus doors hissed shut before Jun reached them.\n\nHe walked Brick to Mrs. Adey’s porch. She was on the step with a towel, calling into the rain. When she saw the cat, she sat down hard and laughed once, the way people laugh when they have been afraid. Jun’s board was soft at one corner. The fair was in the morning. He did not feel like a hero. He felt like someone who had chosen the cat, lost the bus, and could still explain the soft corner.",
                  questions: [
                    {
                      prompt: "What did Jun lose by freeing the cat?",
                      options: [
                        { t: "The last bus, and a dry corner of his board.", ok: true, say: "Both are in the story. The meaning check is about those results, not about how fast you read." },
                        { t: "The cat, because Brick ran away at the porch.", ok: false, say: "Mrs. Adey sees the cat. Jun does not lose Brick. He loses the bus." },
                        { t: "Nothing. He felt like a hero, so the bus did not matter.", ok: false, say: "The story says he did not feel like a hero, and the doors shut before he reached them." }
                      ]
                    }
                  ]
                },
                {
                  id: "leaves",
                  label: "An explanation",
                  wordCount: 218,
                  passage: "In summer a green leaf is busy. It makes food from sunlight, water, and air. The green comes from chlorophyll, the substance that catches the light. Other colors are in the leaf too, but the green covers them.\n\nWhen days grow shorter in autumn, the tree gets a signal that winter is coming. It stops replacing chlorophyll. The green fades. Yellow and orange colors that were already in the leaf, called carotenoids, can then be seen. That is why many leaves turn gold.\n\nRed is different, and not every tree makes it. In some species the leaf makes a new red pigment in autumn. That pigment is called anthocyanin. Bright days and cool nights that are not a hard freeze help, because sugars stay in the leaf. Cold alone does not paint a leaf red. A leaf kept in a dark box will not turn red just because the air is chilly.\n\nBrown is a later change, and it is not the same in every tree. As a leaf dies, its cells break down. Compounds called tannins, and what remains of the other pigments, can turn the leaf tan or brown. Oaks often brown this way. Brown is not leftover trash. Raking does not cause the color. The change happens on the tree, before the leaf lets go.",
                  questions: [
                    {
                      prompt: "According to the article, why do many leaves look gold?",
                      options: [
                        { t: "Chlorophyll fades, and yellow and orange colors that were already in the leaf can be seen.", ok: true, say: "That is the explanation’s main cause and result. Your time is stored beside this answer. It does not replace it." },
                        { t: "Cold paint covers the leaf, and raking finishes the color.", ok: false, say: "The article says cold alone does not color a leaf, and raking is not the cause." },
                        { t: "The leaf turns gold because someone tells a story about it.", ok: false, say: "This passage explains a process. It does not depend on a character." }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          name: { title: "Past the words, in prose", body: "On a new passage, the reading is the set of moves: match the words including the small ones, name the structure you can evidence, keep stated events, inferences, and judgments in separate drawers, and say a main idea that the parts support. Recognizing every word is the start. It is not the finish. A conclusion that cannot lose is a slogan. A structure you cannot point at is a costume." },
          exit: "Prose will take those moves. A few lines with breaks will ask for sound and a figure, which the library paragraph did not need."
        },
        {
          id: "t23s2",
          concepts: ["review-poem"],
          reviewOf: ["free-verse", "imagery", "metaphor", "repetition"],
          tag: "GROWTH · 02",
          title: "The line break is not a typo, and the fish is not dinner",
          intro: "You do not need a new poetry unit. You need the tests on a short piece.",
          bridgeTitle: "If you pull “refused” up into the first line, the silence moves",
          bridge: "Read a poem more than once. The first reading helps you hear its overall movement. The next reading lets you notice the poet's choices: where the lines stop, whether the ends rhyme, whether a steady beat returns, and which images or repeated sounds matter. Do not force every poem into a form it does not use. Free verse may rely on line breaks rather than a regular meter. A poem may use imagery without a simile, or repeat a word without using end rhyme. Name only the devices you can point to, and explain what each choice makes the reader notice.",
          anchor: "Name the device you can test. Refuse the device that does not fit.",
          eyebrow: "PLAY 02 · THE SAME POEM",
          playTitle: "What is this poem using?",
          playLead: "Do not call it blank verse unless you can count a steady meter and show the missing rhyme as a pair.",
          focus: "A device has to be in this poem. Do not import a repeat from a different draft.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: ["his true name", "is refused", "", "not by a shout", "by the quiet", "after the gate", "clicks", "", "the key in his hand", "a cold fish", "", "he does not", "throw it"],
              prompt: "Which description fits this same poem?",
              options: [
                { t: "A limerick, because it is a poem and the key image repeats.", ok: false, say: "No AABBA, no 3-3-2-2-3, and no five-line snap. The cold-fish image also appears only once. You brought a box, and a repeat, that this poem does not have." },
                { t: "Free-verse breaks that isolate “refused,” and a metaphor of the key as a cold fish. That image appears once, so it is not repetition.", ok: true, say: "The break puts weight on the refusal. The fish is not a literal animal in his hand. It is the cold slip of the key, a metaphor and an image. The poem does not bring that image back, so do not call it repetition." },
                { t: "Blank verse in iambic pentameter.", ok: false, say: "The lines are too short and uneven for a five-beat meter, and you did not show a count. No-rhyme alone is not blank verse. Free verse is the better fit because the breaks are the chosen rhythm." }
              ]
            },
            {
              kind: "choice",
              label: "Move the break",
              prompt: "You join the first two lines into “his true name is refused” with no break. What is lost?",
              options: [
                { t: "Nothing. Poems are about spelling.", ok: false, say: "The refusal no longer gets a line’s silence. In free verse that loss is a change in pressure. Spelling was never the device." },
                { t: "The pause that made “refused” a stop of its own. The metaphor of the cold fish is still later in the poem, and it is not repeated.", ok: true, say: "You separated the tools. One change damages the break and leaves the metaphor. This poem never repeats the fish, so a revision of the break does not remove a repetition." }
              ]
            }
          ],
          name: { title: "Past the words, in a poem", body: "A poem asks for the sound and line tests, not for every test you know. Check the break, the beat if there is one, the rhyme if there is some, and the figures. Say no when a form does not fit. Free verse is a chosen stop, not a leftover. A metaphor can also be imagery. Repetition presses. None of that is a substitute for reading the words that are there." },
          exit: "Lines will take those tools. A script will refuse a narrator’s inside view unless someone speaks it."
        },
        {
          id: "t23s3",
          concepts: ["review-drama"],
          reviewOf: ["genre-drama", "stage-directions", "theme", "textual-evidence"],
          tag: "GROWTH · 03",
          title: "The audience never heard “brave,” and the theme still has to be paid",
          intro: "Last page. The seed, in a form that will not narrate for you.",
          bridgeTitle: "If you add a narrator’s sentence, you are no longer reading the script",
          bridge: "A play gives you a different kind of evidence. Read the character names, dialogue, and stage directions separately. The audience hears the spoken lines and sees the actions the script provides; it does not automatically hear a character's private thoughts. In this scene, Nell says, “It was me,” sets the cup down, and does not look up. Cal answers that he is not the one who cracked it. You can infer that the blame has shifted, but do not add a narrator's sentence saying Nell is brave if the script never says it. Explain the theme only when the events and words support it.",
          anchor: "What could the audience see or hear? Which sentence about blame does this turn pay? What will you not pretend the script said?",
          eyebrow: "PLAY 03 · THE LAST SCRIPT",
          playTitle: "Finish without writing the play for the author",
          playLead: "NELL: It was me. (She sets the cup down. She does not look up.) CAL: Then I am not the one who cracked it.",
          focus: "A theme sentence is allowed. An invented stage direction is not.",
          next: "Finish this trail",
          share: {
            kicker: "PAST THE WORDS",
            title: "You did not stop at the words.",
            text: "Match them. Then do the next honest thing the page allows, and stop where the evidence stops."
          },
          tasks: [
            {
              kind: "choice",
              prompt: "What is a fair account of the script?",
              options: [
                { t: "Nell says, “It was me. She sets the cup down. She does not look up.” Cal calls her brave.", ok: false, say: "The directions are not her line, and Cal never says brave. You wrote a different script. Accuracy and drama’s split between speech and direction both failed." },
                { t: "Nell says only “It was me,” sets the cup down, and does not look up. Cal says the crack was not his. Bravery is not stated.", ok: true, say: "That is what an audience gets. You can infer that he is releasing himself from the blame. You cannot quote a compliment that was not spoken. The wall is the script." },
                { t: "A narrator explains that the cup symbolizes every secret in the town.", ok: false, say: "No narrator speaks, and the town is not in the scene. A symbol you inflate past the cup in her hand is a topic you brought. The cup can carry the blame between these two lines. It cannot carry a town the page never opened." }
              ]
            },
            {
              kind: "choice",
              label: "A sentence the turn can pay",
              prompt: "Which theme-sentence can this short scene pay?",
              options: [
                { t: "You should always confess in public, immediately, and without looking down.", ok: false, say: "That moral adds always, public, immediately, and a rule about looking. The scene shows one confession and a lowered gaze. It does not run the experiments that moral needs." },
                { t: "A false blame can shift when the person who cracked the cup says so.", ok: true, say: "The turn pays that sentence and not much more. It can lose if the next scene has Cal keep the blame anyway. You stopped where the evidence stops. That is the whole course, in one choice: past the words, a claim the page will stand behind." },
                { t: "Libraries should erase fines.", ok: false, say: "There is no library in the scene. You carried a conclusion from another passage because it was recent. Recency is not evidence." }
              ]
            }
          ],
          name: { title: "Past the words", body: "The seed was: you can recognize every word and still not have understood. Understanding, in this course, is a set of moves you can perform and check. Match the words. Respect the form in front of you. Point at evidence. Infer where a step is earned, and let it lose. Keep judgments labeled. Say the point the turn pays, not the sermon you prefer. Then stop. A page nobody prepared for you is read the same way. This workbench will not open that page. You will." },
          exit: "You can start from a familiar line and do the next honest thing. That is the reading this course can hand you. The rest of the pages are yours."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
