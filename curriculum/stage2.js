/* Stage 2 — Read relationships. Sentence sense does not explain how a passage is built. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t4",
      stage: 2,
      seed: "You can settle what the words mean in one sentence. Why can the next sentence still be the wrong next sentence?",
      seedGloss: "每一句都懂了，为什么下一句仍可能接错？",
      chips: ["after is not because", "first the water, then the path", "the path closed because"],
      endTitle: "Time order, step order, and a cause are different hinges.",
      nextSeed: "You can tell a time order from a cause. What is a paragraph for when putting “then” between its parts would be a lie?",
      findings: [
        ["01", "The hinge", "“After” orders two events. “Because” claims a reason. The words can otherwise match."],
        ["02", "Chronological", "A chronological passage is organized by time: what happened earlier, then later."],
        ["03", "Sequential", "A sequential passage is organized as steps to do or make something."],
        ["04", "Cause and effect", "A cause-and-effect passage is organized to show why, not merely what came next."],
        ["05", "Three passages", "The same rain can be a clock, a set of steps, or a reason. The evidence is in the passage."]
      ],
      steps: [
        {
          id: "t4s1",
          concepts: ["hinge"],
          tag: "THE SEED · 01",
          title: "Each sentence is clear. The link is not.",
          intro: "You can paraphrase both sentences and still lie about how they connect.",
          bridgeTitle: "“After” and “because” are not two spellings of the same job",
          bridge: "Let’s compare two sentences: “She closed the door after he asked” and “She closed the door because he asked.” The first tells us when she closed it: his request came earlier. It does not tell us why she closed it. The second makes a stronger claim: his request was the reason. I can test the difference by asking, “Could she have closed the door for another reason?” If yes, the word after still fits. Because says the events are connected by a reason. Read the linking word carefully; it tells you what relationship the writer is claiming.",
          anchor: "An order is not a cause. Point at the word that claims a reason.",
          eyebrow: "PLAY 01 · THE HINGE",
          playTitle: "Tap the word that does the linking",
          playLead: "First find the word that only puts two events in order. Then find the word that claims a reason.",
          focus: "“After” does not apply for the job of “because.”",
          next: "Continue",
          tasks: [
            {
              kind: "mark",
              label: "Order only",
              prompt: "Which one word orders the events without claiming a cause?",
              words: ["She", "closed", "the", "door", "quietly", "after", "he", "asked"],
              expect: [5],
              okSay: "“After” places his asking earlier and her closing later. It does not say the asking made her do it.",
              hint: "“Quietly” only says how. The order word is the small one between the two events."
            },
            {
              kind: "mark",
              label: "A reason",
              prompt: "Same people, same door. Now which word claims a reason?",
              words: ["She", "closed", "the", "door", "quietly", "because", "he", "asked"],
              expect: [5],
              okSay: "“Because” takes the stronger job. It claims she closed the door for that reason, not merely after the asking.",
              hint: "Look for the word that would be a lie if the asking had nothing to do with the closing."
            }
          ],
          name: { title: "Sequence and cause, in one sentence", body: "A sequence word such as “after,” “then,” or “later” places events in order. A cause word such as “because,” “so,” or “therefore” claims a reason. The rest of the sentence can match. If you cannot point at the word that claims the reason, you have an order, and a guess beside it. This is the hinge between two events. It is not yet the shape of a whole passage." },
          exit: "You can test one link. A passage can be built entirely out of time, and you still have to say what that whole shape is for."
        },
        {
          id: "t4s2",
          concepts: ["structure-chronological"],
          tag: "GROWTH · 02",
          title: "The page is a clock",
          intro: "One “after” is a hinge. A chronological passage is a series of hinges organized by time.",
          bridgeTitle: "Knowing “after” does not yet put Wednesday after the winter",
          bridge: "A whole passage can tell events in the order they happened. To find that order, I look for time clues such as dates, days, before, later, and finally. Then I arrange the events from earliest to latest. In the door account, the lock stuck three winters ago, it was replaced last spring, and the key worked on Wednesday. The order is not the order in which the sentences happen to appear in a list; it is the timeline the passage describes. A chronological passage helps the reader understand when events happened and how the situation changed over time.",
          anchor: "List the time marks the text gives. Earliest first. Do not invent a year.",
          eyebrow: "PLAY 02 · THE CLOCK",
          playTitle: "Put the whens in time order",
          playLead: "Ignore which sentence you would rather meet first.",
          focus: "No time mark, no chronological order.",
          next: "Continue",
          tasks: [
            {
              kind: "order",
              label: "Earliest first",
              prompt: "Put these events in chronological order, earliest first.",
              items: [
                { id: "c", t: "Wednesday: the new key worked." },
                { id: "a", t: "Three winters earlier: the old key stuck." },
                { id: "b", t: "Last spring: the lock was replaced." }
              ],
              correct: ["a", "b", "c"],
              okSay: "Winters, then spring, then Wednesday. That is chronological order (时间顺序): the passage is organized by when things happened.",
              why: {
                c: "Wednesday is the latest time mark. It cannot lead a list that still has “three winters earlier” and “last spring.”",
                b: "Last spring is after the winter of the stuck key, and before Wednesday. Check which time mark is earlier than this one.",
                a: "“Three winters earlier” is the earliest mark on the page. If it is not first, a later event is standing in its slot."
              },
              hint: "Use only the time marks. “Earlier,” “last spring,” and “Wednesday” are the clock."
            },
            {
              kind: "choice",
              label: "A passage without a clock",
              prompt: "“She likes oak. She likes pine. She dislikes plastic.” Is this chronological?",
              options: [
                { t: "Yes. The sentences are in a row, so time is implied.", ok: false, say: "A row on the page is not a clock. Nothing says one liking happened later than another. Calling it chronological invents time." },
                { t: "No. There is no time mark, so the order is not a timeline of events.", ok: true, say: "Chronological structure needs events and time. Preferences in a list are a different job. You will meet that job soon. This step only refuses the fake clock." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · A Rain Gauge at Work",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-rain-gauge",
                  "label": "Informational · A Rain Gauge at Work",
                  "type": "informational",
                  "passage": "A rain gauge measures how much rain has fallen at one place. The simplest kind is a straight-sided container with a marked scale. The sides need to stay upright so the water level can be read fairly.\n\nOn Monday morning, Ms. Chen placed the gauge in an open part of the school garden, away from the roof and trees. At the end of the day, she read the water line and wrote down the amount. On Tuesday, she checked it again at the same time. The second amount was smaller because less rain had fallen.\n\nAfter each reading, she emptied the gauge and returned it to the same spot. By keeping the place and checking time steady, she could compare one day with another.",
                  "wordCount": 124,
                  "questions": [
                    {
                      "prompt": "Why did Ms. Chen return the gauge to the same spot each day?",
                      "options": [
                        {
                          "t": "So the readings could be compared fairly",
                          "ok": true,
                          "say": "Keeping the place and checking time steady makes the daily readings more useful to compare."
                        },
                        {
                          "t": "So the gauge would collect water from the roof",
                          "ok": false,
                          "say": "The passage says she placed it away from the roof and trees."
                        },
                        {
                          "t": "So the second day would always show less rain",
                          "ok": false,
                          "say": "The amount depends on the rain, not on the place being reused."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Chronological structure (时间顺序)", body: "A chronological passage is organized by time. The evidence is time marks: dates, “earlier,” “then,” “the next morning.” You put events in the order they happened, which may or may not be the order you noticed them. A list of opinions, or a list of steps with no claim about when a story happened, is not chronological just because the sentences sit in a row." },
          exit: "You can rebuild a clock. A recipe is also an order, and it is not the story of a day."
        },
        {
          id: "t4s3",
          concepts: ["structure-sequential"],
          tag: "GROWTH · 03",
          title: "The order is the order of doing",
          intro: "Steps can be strict without being a story’s clock.",
          bridgeTitle: "The diary and the recipe use the same apples and not the same order",
          bridge: "A set of directions has a different kind of order. It tells the reader what to do first, next, and last so a task will work. A diary tells what happened; a recipe tells what to do. Compare these: “At eight, Nell washed the apples. At nine, the power failed.” That is a record of events. “Wash the apples, slice them, then bake them.” That is a sequence of steps. If you swap the steps in a recipe, the job may fail. If you rearrange a diary, you change the order of the account. Ask whether the reader is meant to remember events or follow instructions.",
          anchor: "Sequential order tells you what to do next. Chronological order tells you what happened when.",
          eyebrow: "PLAY 03 · STEPS",
          playTitle: "Which order is a set of steps?",
          playLead: "Same kitchen. Different job.",
          focus: "If swapping two parts ruins the process, you are in steps.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The card",
              prompt: "“Wash the apples. Slice them. Bake them until soft.” What is this structure?",
              options: [
                { t: "Chronological. Apples have a history.", ok: false, say: "The card is not telling you when Nell’s morning happened. It is telling you the order of the work. A history of apples would need time marks of events, not commands." },
                { t: "Sequential. These are steps, and the order is the order of doing.", ok: true, say: "Sequential structure (步骤顺序) organizes a process or a set of directions. Do this, then this. It can sit inside a single morning, and it is still not the same shape as a diary of that morning." },
                { t: "A cause. Washing makes the apples exist.", ok: false, say: "No reason is claimed. The card claims an order of actions. A cause would say why, not merely what to do next." }
              ]
            },
            {
              kind: "choice",
              label: "The diary line",
              prompt: "“At 8 she washed apples. At 9 the power failed. At 10 she ate one raw.” Why is this not sequential directions?",
              options: [
                { t: "Because it uses clocks, and a clock is never an order.", ok: false, say: "Clocks are exactly what chronological order uses. The miss is not “it has times.” The miss is treating a record of a morning as instructions." },
                { t: "Because it records when events happened, including a power failure she did not “do” as a step.", ok: true, say: "A diary of events is chronological. The power failure is not a step in a recipe. You would not follow it to bake. That difference is the whole point of keeping the two names." },
                { t: "Because three sentences are too short to have a structure.", ok: false, say: "Length is not the test. Three commands can be sequential. Three time-stamped events can be chronological." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · A Paper Bridge Test",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-paper-bridge",
                  "label": "Informational · A Paper Bridge Test",
                  "type": "informational",
                  "passage": "A paper bridge can show how shape affects strength. Begin with two books placed a short distance apart. Lay one flat sheet of paper across them. Put a coin in the middle and watch what happens. The flat sheet bends quickly.\n\nNow fold a second sheet into a row of narrow ridges. Keep the books the same distance apart and place the folded sheet across them. Add coins one at a time. The ridges help the paper resist bending, so the bridge may hold more weight.\n\nFor a fair test, change only the paper's shape. Use the same books, the same gap, and the same kind of coin. If you change several things at once, you cannot tell which change made the difference.",
                  "wordCount": 123,
                  "questions": [
                    {
                      "prompt": "What should stay the same in order to test the effect of the paper's shape?",
                      "options": [
                        {
                          "t": "The books, the gap, and the kind of coin",
                          "ok": true,
                          "say": "The passage says to change only the paper's shape and keep those other conditions steady."
                        },
                        {
                          "t": "The paper's shape and the number of coins",
                          "ok": false,
                          "say": "The paper's shape is the feature being tested, and the coins are added one at a time."
                        },
                        {
                          "t": "The number of folds and the distance between the books",
                          "ok": false,
                          "say": "The folds are part of the shape being tested. The gap should stay the same."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Sequential structure (步骤顺序)", body: "In this course, sequential structure means the order of steps in a process or a set of directions: first do this, then that. Chronological structure means the time order of events that happened. People sometimes use “sequence” for both. The split matters because a recipe and a diary can share a topic and still be organized differently. Swapping steps ruins a process. Swapping diary times falsifies a clock. Those are different mistakes." },
          exit: "You can tell steps from a clock. A reason can wear the costume of “after” and still be a claim about why."
        },
        {
          id: "t4s4",
          concepts: ["structure-cause"],
          tag: "GROWTH · 04",
          title: "The path closed after the rain, and “after” is not enough",
          intro: "Time order tempts you to invent a cause. Sometimes the passage really is claiming one.",
          bridgeTitle: "Two rains, two jobs",
          bridge: "A cause-and-effect passage explains why something happened or what happened because of it. Watch the difference: “The path was muddy after the rain” gives a time relationship. “The creek rose because of the rain, so the town closed the path” explains a cause and a result. The words because and so are clues, but the whole relationship matters more than one signal word. Ask: What happened? What made it happen? What followed? Do not call two events a cause and effect just because one came first. The passage must give a reason or a result connection.",
          anchor: "A cause-and-effect structure is organized to show why or what followed from a cause. A timeline is not automatically that.",
          eyebrow: "PLAY 04 · WHY",
          playTitle: "Which passage is doing cause and effect?",
          playLead: "Signal words are evidence. They are not the definition by themselves.",
          focus: "If no reason is claimed, do not promote an order into a cause.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Two paragraphs",
              prompt: "Which passage is organized as cause and effect?",
              passages: [
                { h: "A", t: "After the rain, the path was muddy. Later, Nell turned back. Then she was home." },
                { h: "B", t: "The path closed because the rain lifted the creek over it. The town then blocked the gate so no one would use the flooded bend." }
              ],
              options: [
                { t: "A. It uses after, later, and then.", ok: false, say: "Those are time links. Nobody claims the rain made her go home. You would be inventing the cause because it feels natural." },
                { t: "B. It claims the rain made the path close, and the flood made the town block the gate.", ok: true, say: "Cause and effect (因果) as a structure means the passage is organized to show reasons and results. “Because” and “so” are the evidence here. The name is the job, not the mere presence of a storm." },
                { t: "Both. Rain is always a cause.", ok: false, say: "Rain can be a setting, a time mark, or a cause. The passage has to claim the link. Topic is not structure." }
              ]
            },
            {
              kind: "choice",
              label: "A sneaky after",
              prompt: "“After the lamp died, the room went dark.” Is the cause claimed, or only the time?",
              options: [
                { t: "Only the time. “After” never carries a cause.", ok: false, say: "Often “after” is only time. Here the second event, darkness, is what a dead lamp produces. The cause is in the events, not only in a favorite signal word. Still, you should be able to say why you are promoting it." },
                { t: "The cause is claimed by the events: a dead lamp brings the dark. The word “after” is weaker evidence than “because,” and the result still gives it away.", ok: true, say: "Signal words help. They are not the whole test. Ask whether the passage is built to explain why the result happened. Here the dark is the effect of the dead lamp, not a separate event that merely followed." },
                { t: "Neither. Darkness cannot be an effect.", ok: false, say: "Darkness is exactly the kind of result a cause-and-effect passage can explain. Refusing every result makes the structure impossible to use." }
              ]
            },
            {
              kind: "choice",
              label: "A full explanation",
              prompt: "Read the article. Which cause does it actually claim for the gold color of many autumn leaves?",
              passages: [
                { h: "Why Leaves Change Color", t: "In summer a green leaf is busy. It makes food from sunlight, water, and air. The green comes from chlorophyll, the substance that catches the light. Other colors are in the leaf too, but the green covers them.\n\nWhen days grow shorter in autumn, the tree gets a signal that winter is coming. It stops replacing chlorophyll. The green fades. Yellow and orange colors that were already in the leaf, called carotenoids, can then be seen. That is why many leaves turn gold.\n\nRed is different, and not every tree makes it. In some species the leaf makes a new red pigment in autumn. That pigment is called anthocyanin. Bright days and cool nights that are not a hard freeze help, because sugars stay in the leaf. Cold alone does not paint a leaf red. A leaf kept in a dark box will not turn red just because the air is chilly.\n\nBrown is a later change, and it is not the same in every tree. As a leaf dies, its cells break down. Compounds called tannins, and what remains of the other pigments, can turn the leaf tan or brown. Oaks often brown this way. Brown is not leftover trash. Raking does not cause the color. The change happens on the tree, before the leaf lets go." }
              ],
              options: [
                { t: "Cold weather paints the leaves, so any chill is the cause.", ok: false, say: "The article refuses that cause. It says cold alone does not color a leaf. You imported a familiar story the paragraphs contradict." },
                { t: "Shorter days lead the tree to stop replacing chlorophyll, so yellow and orange that were already there can be seen.", ok: true, say: "That is the cause-and-effect chain the article is built to explain. The result is the gold color. Raking is not the cause, and the article says so." },
                { t: "People rake the leaves, and raking turns them gold.", ok: false, say: "The last paragraph says the change happens on the tree, before the leaf lets go. Raking is a later action. It is not the cause the article claims." }
              ]
            },
            {
              kind: "log",
              label: "A longer silent article",
              prompt: "Read this article silently. Record seconds and missed words. Write 0 if you missed none. Then answer. The rate is not a prize, and it does not count without the meaning check. This is one more record, not a whole year.",
              entries: [
                {
                  id: "monarch",
                  label: "Monarchs",
                  wordCount: 210,
                  passage: "In late summer, many monarch butterflies in eastern North America fly south. The butterflies that make this trip belong to a special generation. They live much longer than the summer monarchs, long enough to reach the mountains of central Mexico. There they gather in forests of oyamel fir. It is one of the longest insect journeys people have measured.\n\nThey do not learn the route from a printed map. Scientists have shown that they use the sun’s position together with a clock inside their bodies. That pairing lets them hold a direction while the sun moves across the sky. The same butterfly does not fly the whole way back north in one life. The spring return takes more than one generation. Children and grandchildren move north in stages.\n\nMilkweed is the plant the caterpillars eat. Without milkweed, that part of the life stops, even if the fir forests are still standing. A cold night does not, by itself, aim the butterfly. Weather can help or hurt the trip. The direction comes from the sun, the inner clock, and the chain of generations. This account is about the eastern population. Monarchs along the Pacific coast have a different overwintering place, on the California coast, and this article is not their map.",
                  questions: [
                    {
                      prompt: "Why can the eastern fall migration reach Mexico, according to the article?",
                      options: [
                        { t: "A special long-lived generation flies south, using the sun and an inner clock, and later generations carry the trip back north.", ok: true, say: "That is the cause the article gives. Your time sits beside the answer. It does not replace it." },
                        { t: "One butterfly flies to Mexico and back in the same life, because the cold aims it.", ok: false, say: "The article says the same butterfly does not fly the whole return, and a cold night does not aim it." },
                        { t: "They read a map printed in the fir forest.", ok: false, say: "The article says they do not learn the route from a printed map." }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          name: { title: "Cause and effect (因果结构)", body: "A cause-and-effect passage is organized to show why something happened or what result followed from a cause. A chronological passage can include the same events and only order them in time. “After” is a clue that often means time. Promote it to a cause only when the passage is actually claiming a reason, the way “because” and “so” do more openly. An order of events is not automatically a cause." },
          exit: "You can separate time, steps, and causes in examples that wear their labels. The next rain will not wear a label."
        },
        {
          id: "t4s5",
          concepts: ["structure-evidence"],
          reviewOf: ["structure-chronological", "structure-sequential", "structure-cause"],
          tag: "GROWTH · 05",
          title: "Same rain. You have to show which shape it is.",
          intro: "A structure name without evidence is a guess you like.",
          bridgeTitle: "Three cards about one storm, and the topic cannot sort them",
          bridge: "The topic cannot tell you the structure. Three passages can all be about the same storm. One may tell what happened hour by hour. Another may explain why the creek flooded. A third may describe the dark clouds, wet road, and smell of rain. Same topic; different jobs. To identify the structure, ask what the writer wants the reader to follow: a timeline, a reason and result, or a picture made from details. Then point to the part of the passage that proves your choice. A label without evidence is only a guess.",
          anchor: "Name the structure. Then point at the evidence that would be a lie if you had the wrong name.",
          eyebrow: "PLAY 05 · THREE CARDS",
          playTitle: "Sort the rain",
          playLead: "The topic is not the evidence.",
          focus: "A label you cannot point for is not a reading yet.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "classify",
              label: "Three cards",
              prompt: "Sort each card.",
              bins: [
                { id: "time", label: "Chronological" },
                { id: "steps", label: "Sequential" },
                { id: "why", label: "Cause and effect" }
              ],
              items: [
                { id: "a", t: "At noon the rain started. At one the creek rose. At two the path closed.", bin: "time", wrong: { steps: "These are not instructions. Nobody is told to make the creek rise.", why: "The times record what happened. They do not, by themselves, say the rain caused the closing." } },
                { id: "b", t: "Check the creek. If it covers the third stone, close the gate. Then post the sign.", bin: "steps", wrong: { time: "This is what to do, not a diary of a day that already happened.", why: "A reason is not the job. The job is the order of actions." } },
                { id: "c", t: "The path closed because the creek rose over it, so the town blocked the gate.", bin: "why", wrong: { time: "“Because” and “so” claim reasons and results, not merely a clock.", steps: "This tells you why the gate was blocked. It does not tell a worker the steps to perform." } }
              ],
              okSay: "Each card kept its own evidence. Time marks, commands in working order, and because/so are different proofs.",
              hint: "Ask what the card is for: when it happened, what to do next, or why it happened."
            },
            {
              kind: "choice",
              label: "A fourth card",
              prompt: "“Rain is useful. Rain is cold. Rain is loud.” Which structure is it?",
              options: [
                { t: "Chronological, because three things are listed.", ok: false, say: "A list is not a clock. There is no time mark and no event chain." },
                { t: "Cause and effect, because rain has effects in real life.", ok: false, say: "Real life may contain causes. This card does not claim any. It lists qualities. You will need a different name for that job." },
                { t: "None of the three. No time, no steps, and no reason is claimed.", ok: true, say: "Good. The three structures you have do not cover every paragraph. The next question starts exactly where this card refuses them." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · The Footpath After Rain",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-footpath",
                  "label": "Informational · The Footpath After Rain",
                  "type": "informational",
                  "passage": "The footpath beside Miller Creek used to stay open after ordinary rain. This spring, workers found water covering the lowest section. People began walking through the grass, and a second muddy track appeared beside the first.\n\nThe town checked the path after three storms. Each time, water flowed from the paved parking lot toward the same low point. Leaves had also gathered over the drain. When the drain was blocked, water stayed on the path longer.\n\nWorkers cleared the drain and added a shallow channel that led water toward a planted area. The path did not become dry during every storm, but the water now moved away sooner. The town kept the channel because it addressed the cause instead of merely closing the muddy track.",
                  "wordCount": 125,
                  "questions": [
                    {
                      "prompt": "Which detail best explains why water stayed on the path?",
                      "options": [
                        {
                          "t": "The blocked drain kept water from leaving the low section",
                          "ok": true,
                          "say": "The passage connects the blocked drain with water remaining on the path longer."
                        },
                        {
                          "t": "People began walking through the grass",
                          "ok": false,
                          "say": "That created a second muddy track, but it did not cause the water to cover the path."
                        },
                        {
                          "t": "The town checked the path after three storms",
                          "ok": false,
                          "say": "The checks provided evidence. They did not cause the flooding."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Evidence for a structure", body: "You identify a structure by what the passage is organized to do, and you support it with evidence: time marks, steps, or a claimed reason. The topic cannot choose. If a different label would survive the same evidence, you do not have the structure yet." },
          exit: "You can tell a time order from a cause, and steps from both. You cannot yet say what a paragraph is for when “then” between its parts would be a lie."
        }
      ]
    },
    {
      id: "t5",
      stage: 2,
      seed: "You can tell a time order from a cause. What is a paragraph for when putting “then” between its parts would be a lie?",
      seedGloss: "如果在各部分之间加上 then 会变成假话，这段话到底在干什么？",
      chips: ["The hall was cold.", "A hinge is a small metal piece.", "Oak keeps heat. Pine lets air through."],
      endTitle: "A paragraph has a job, and “then” cannot do all of them.",
      nextSeed: "You can name the job a paragraph is doing. What changes when the same facts are built in a different shape?",
      findings: [
        ["01", "Description", "Description presents features and sensory experience. The “then” test can catch an invented clock. It does not ban movement, and a mixed passage is named by its main job."],
        ["02", "Informative", "Informative nonfiction explains a subject. The name is the job, not a promise that every sentence is true."],
        ["03", "Compare and contrast", "Two subjects stay visible, joined by one likeness or difference."],
        ["04", "Problem and solution", "A trouble, and what meets it. A failed response can still be the structure."],
        ["05", "Narrative", "Someone doing things in an order the text claims. Qualities and definitions are different jobs."]
      ],
      steps: [
        {
          id: "t5s1",
          concepts: ["structure-descriptive"],
          tag: "THE SEED · 01",
          title: "“Then” would be a lie",
          intro: "Not every group of details is a timeline in disguise.",
          bridgeTitle: "The cold, the lamp, and the coat are in the room together",
          bridge: "Description helps a reader picture a person, place, object, or moment. It gives details that let us notice what something looks, sounds, feels, smells, or tastes like. Read: “The hall was cold. The lamp was out. A wet coat hung by the door.” These details can all be true at the same time. Putting then between them would invent an order the writer did not give. Ask what the details help you imagine. If the passage is mainly building a picture, it is descriptive, even if it uses verbs and mentions things changing.",
          anchor: "If “then” is dishonest, you are not in a sequence of events.",
          eyebrow: "PLAY 01 · THE THEN TEST",
          playTitle: "What is this sentence for?",
          playLead: "The hall was cold, the lamp was out, and the coat still held her shape.",
          focus: "A quality can be true and still not be an event.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the sentence organized to do?",
              options: [
                { t: "A chronology: cold, then the lamp, then the coat.", ok: false, say: "“Then” is a lie here. The three qualities are in the room together. You added a clock because the last trails were full of clocks." },
                { t: "A description: qualities hung on the hall so you can stand in it.", ok: true, say: "Description (描写) organizes details so a reader can sense a person, place, or thing. No event has to take a next turn. The job is the picture." },
                { t: "A cause: the cold put the lamp out.", ok: false, say: "No word claims that cause. You supplied it because it would make a familiar kind of sense." }
              ]
            },
            {
              kind: "choice",
              label: "A transfer",
              prompt: "“The soup was thick, peppery, and too hot to stir.” Which test does it pass?",
              options: [
                { t: "The “then” test. Thick happened, then pepper, then heat.", ok: false, say: "Those are qualities of one pot at one moment. “Then” invents a story the sentence does not tell." },
                { t: "The description test. The details let you sense the soup.", ok: true, say: "New subject, same job. Sensory details organized to show a thing are description, even when no hall and no coat are involved." },
                { t: "Sequential steps for a cook.", ok: false, say: "A cook is not being told what to do next. The sentence is not a recipe. It is a picture of the result." }
              ]
            },
            {
              kind: "choice",
              label: "A whole room",
              prompt: "Read “After Supper.” The paragraphs move from the light on the floor, to the cup and towel, to the coat in the hall. What is that order doing?",
              passages: [
                { h: "After Supper", t: "The kitchen still held the heat of the oven. A square of late light lay on the floorboards and stopped at the table leg, as if it had decided not to climb. The air smelled of bread crust and the metal of the sink.\n\nOn the table, a blue cup sat in a ring of water. The crack in its side caught the light in a thin bright line. A damp towel was folded once and left crooked, one corner dripping onto the chair. The drip was slow. It darkened one corner of the towel and spotted the chair.\n\nFrom the hall came the tick of the cooling stove and the wool smell of a coat on the hook. The coat held the shape of someone’s shoulders. No one was in it. The room was a picture of what had just been used: heat, water, bread, a cracked cup, and the quiet after the water stopped running." }
              ],
              options: [
                { t: "A plot. The drip is the conflict, and the empty coat is the ending that solves it.", ok: false, say: "The drip and the coat help you sense the room. Nobody acts, and nothing is solved. Calling it a plot because details are in a row invents events." },
                { t: "A description organized by where a reader looks. “Then” between the paragraphs would invent a timeline the piece does not claim.", ok: true, say: "The main job is the picture: heat, smell, water, cloth, and the quiet. The order guides the eye. A slow drip is a small change inside the picture, not a confession plot." },
                { t: "A recipe, because a towel and a cup could be ingredients.", ok: false, say: "No one is told what to do next. The sentences show what is already in the room." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · Inside the Boat Shed",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-boatshed",
                  "label": "Informational · Inside the Boat Shed",
                  "type": "informational",
                  "passage": "The boat shed stands at the end of a narrow wooden pier. Its gray boards are rough where years of salt air have lifted the paint. A wide door faces the water, and a smaller green door opens toward the path.\n\nInside, ropes hang from dark hooks. A row of life jackets rests on a shelf above a workbench. The floor smells of wet wood and oil. Near the back wall, a round window lets in a strip of pale light that falls across three oars.\n\nNothing in the room is arranged for display. Each object has a place because someone needs to find it quickly. The shed is plain, close to the water, and ready for work.",
                  "wordCount": 118,
                  "questions": [
                    {
                      "prompt": "Which detail most clearly shows that the shed is arranged for practical use?",
                      "options": [
                        {
                          "t": "Each object has a place so someone can find it quickly",
                          "ok": true,
                          "say": "That sentence explains the purpose behind the arrangement."
                        },
                        {
                          "t": "The gray boards have rough paint",
                          "ok": false,
                          "say": "That describes the building's condition, not how tools are organized."
                        },
                        {
                          "t": "A strip of light falls across three oars",
                          "ok": false,
                          "say": "That creates a picture of the room but does not explain its practical arrangement."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Descriptive structure (描写)", body: "Description organizes features and sensory details so the reader can picture or sense a person, place, or thing. Action, time order, and change are not banned. A lamp fading or steam thinning can still serve a picture. The “then” test is a supporting check: if adding “then” invents a clock the passage never claimed, you are not looking at a chronology. It is not the definition, and it is not a ban on movement. Description is not “has adjectives.” A passage may be description-led, narrative-led, or mixed. Name the main job, and say when a part is doing the other one. An event can carry adjectives and still be an event." },
          exit: "You can hang qualities on a thing. You can still meet a paragraph with no scene at all, whose job is to say what a thing is."
        },
        {
          id: "t5s2",
          concepts: ["structure-informative"],
          tag: "GROWTH · 02",
          title: "Nobody is in the scene, and the job is still real",
          intro: "No hall. No one to stand in it. The sentence tells you what a hinge is.",
          bridgeTitle: "“A hinge is a small metal piece” fails the “then” test and also fails the picture test",
          bridge: "Informative nonfiction teaches the reader something about a real subject. It may name a thing, explain how it works, give facts, or describe a process. For example: “A hinge has two metal leaves joined by a pin. One leaf attaches to the door frame and the other to the door. The pin lets the door swing.” The writer is not telling a story about a hinge or trying to make you buy one. The writer is explaining what it is and what it does. Ask: What information would a reader learn from this passage? A passage can be informative even when it is simple, and it can still contain an error that should be checked.",
          anchor: "Informative nonfiction’s job is to explain a subject. Check whether the parts hold that job.",
          eyebrow: "PLAY 02 · WHAT IT IS",
          playTitle: "Which next sentence stays inside the job?",
          playLead: "A hinge is a small metal piece with two leaves, and it lets a door swing.",
          focus: "The name “informative” does not mean “true.” It means this is the job the passage is attempting.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which next sentence stays inside an informative explanation of a hinge?",
              options: [
                { t: "She oiled it, then shut the door on him.", ok: false, say: "A person and a story event have started. The job is no longer “what a hinge is.”" },
                { t: "One leaf is screwed to the frame, and the other to the door.", ok: true, say: "That part holds the same account. You are still being told how a hinge works. That is informative nonfiction (说明性非虚构) when the subject is presented as a real thing, not as a character’s private moment." },
                { t: "The hall was cold and the lamp was out.", ok: false, say: "That is a picture of a room. It does not hold the account of the hinge." }
              ]
            },
            {
              kind: "choice",
              label: "A false explanation",
              prompt: "“A hinge is a kind of bird, and it lets a door swing by singing.” What is the structure, if we ignore whether it is true?",
              options: [
                { t: "It has no structure, because it is false.", ok: false, say: "False informative writing is still organized as an explanation. Truth is a separate question. You will separate fact from claim later. Do not make “true” the definition of the structure." },
                { t: "It is still trying to inform: it says what a hinge supposedly is and does.", ok: true, say: "The job is explanation. The content is wrong. Keeping those apart stops you from calling every true sentence “informative structure” and every false one “nothing.”" },
                { t: "It is description, because birds are vivid.", ok: false, say: "A bird can be described. This sentence is defining and explaining. Vivid is not the test." }
              ]
            },
            {
              kind: "choice",
              label: "A real subject",
              prompt: "Read the article. Which job is it doing?",
              passages: [
                { h: "How a Library Card Works", t: "A library card shows the library who the borrower is. It is an identification card, not a list of books. When you check a book out, the library’s system records your name, that book’s title, and the due date. The card identifies you. The system keeps the loans. The due date is the day the book is supposed to come back, because someone else may be waiting.\n\nIf a book comes back late, many libraries charge a fine. A fine is a fee. It is not a grade for how well you read. The amount is posted at the desk or on the library’s site. You can check it. It is not the same amount in every town.\n\nSome libraries block new checkouts when the system still shows a late book or an unpaid fine. The block is meant to get materials back. It does not decide whether you like reading. Paying the fine, or returning the book, usually clears the block. Saying the fine feels unfair does not clear the record. The desk needs the payment or the book, because those are what the library can verify.\n\nThe card does not choose your books. You do. The card only tells the library who you are. The system uses that name so the loan stays honest for the next reader." }
              ],
              options: [
                { t: "A story about Priya, because libraries appear in stories.", ok: false, say: "No character acts. The article explains what a card, a due date, a fine, and a block are. A familiar topic is not a plot." },
                { t: "Informative nonfiction. It explains how a card and a fine work, and it keeps “many libraries” and “usually” where the practice is not the same everywhere.", ok: true, say: "The job is explanation. The card identifies the borrower. The library system records the loans and the due dates. A fine is a fee you can look up, not a fact that every town charges the same amount." },
                { t: "Persuasion. Any mention of a fine is an argument to erase fines.", ok: false, say: "The article does not ask the reader to do something about fines. It explains how the card identifies a borrower and how the system records loans. A later letter could argue. This piece does not." }
              ]
            },
            {
              kind: "write",
              label: "A stream changed by beavers",
              minWords: 50,
              prompt: "Read the article. In one paragraph, explain how a beaver dam changes a stream. Include one effect that can create habitat and one effect that changes or removes habitat. Do not claim that every dam helps every species. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "What a Beaver Dam Changes", t: "Beavers build dams across some streams. They gather branches, sticks, and mud, then place the material across moving water. The dam does not make the stream disappear. It slows the flow, and water spreads behind the barrier to form a pond.\n\nA beaver's home is not the dam. The beaver builds a lodge from sticks and mud in or beside the pond. The lodge has entrances under water. A pond with deep water can help protect the beaver as it enters and leaves its home.\n\nThe pond changes more than the beaver's home. Wetland plants can grow where the water spreads. Fish, birds, insects, and other animals may use the new habitat. A dam can also catch some of the soil carried by the stream.\n\nBut not every plant can live with wet roots. Some trees die when the ground stays flooded, while plants that prefer wet ground may spread. The same change can help one species and make life harder for another. A beaver dam is not simply good or bad for every living thing. Its effects depend on the stream, the land around it, and the species that live there." },
                { h: "Source note", t: "This course article is an original summary of National Park Service information about beavers, their lodges, and the habitat changes caused by dams. It is not a quotation from a park page." }
              ],
              rubric: [
                "You explain that the dam slows water and forms a pond.",
                "You distinguish the dam from the beaver's lodge.",
                "You name one way the pond can create habitat.",
                "You name one way flooding changes or removes habitat.",
                "The sentences make one paragraph."
              ],
              reference: "A beaver dam slows a stream and allows water to spread into a pond. The beaver lives in a lodge with underwater entrances, not in the dam itself. The pond can support wetland plants, fish, birds, and other animals, and the dam can catch some sediment. But flooding can kill trees that cannot grow in wet ground. The effects depend on the place and the species.",
              okSay: "The dam changes the water, and the changed water changes the habitat. The page did not grade the paragraph."
            }
          ],
          name: { title: "Informative nonfiction (说明性非虚构)", body: "Informative nonfiction is organized to explain a real subject: what it is, how it works, or how to think about it. It often contains facts, definitions, and sometimes steps or causes inside it. The structure name is the job, not a medal for truth. A passage can be informative in shape and still be mistaken. A story about a person using a hinge is not informative nonfiction just because a hinge is real." },
          exit: "You can tell an explanation from a picture. You cannot yet keep two subjects from collapsing into one."
        },
        {
          id: "t5s3",
          concepts: ["structure-compare"],
          tag: "GROWTH · 03",
          title: "One account erased a split",
          intro: "Two subjects are the point. Merging them is the failure.",
          bridgeTitle: "Explain only oak, and the pine vanishes",
          bridge: "A comparison passage explains how two or more things are alike, different, or both. The writer must keep both subjects in view. Suppose the passage says, “Oak helps a room hold heat. Pine allows more air to pass through.” A summary that says only “Wood is useful in houses” loses the comparison. I would underline each subject first, then mark the detail given about it. Next I would ask what relationship the writer wants me to see: same, different, or both. The topic may be wood, but the structure is the relationship between oak and pine.",
          anchor: "Name both subjects, and say whether the hinge is likeness or difference.",
          eyebrow: "PLAY 03 · TWO SUBJECTS",
          playTitle: "What is the hinge between them?",
          playLead: "Oak keeps a room’s heat in. Pine lets the room breathe.",
          focus: "A single-subject explanation will quietly delete one side.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is this pair organized to do?",
              options: [
                { t: "A chronology. Oak, then pine.", ok: false, say: "Nothing happened next. The two woods are being set side by side." },
                { t: "A contrast: what each wood does with heat and air.", ok: true, say: "Compare-and-contrast structure (比较对照) keeps two subjects and organizes the passage around likeness, difference, or both. Here the hinge is a difference." },
                { t: "One explanation: wood is useful in houses.", ok: false, say: "That merge is what the split refuses. The paragraph is not about wood in general. A compare-contrast reading has to be able to name both sides." }
              ]
            },
            {
              kind: "choice",
              label: "A likeness",
              prompt: "“Oak and pine both burn. Oak burns longer.” What must a reading keep?",
              options: [
                { t: "Only the difference. Likeness does not belong in this structure.", ok: false, say: "Compare and contrast includes both. A passage may be built on a likeness, a difference, or a likeness that sets up a difference." },
                { t: "Both the shared fact and the difference. Drop either one and you have changed the passage.", ok: true, say: "They are alike in burning and different in how long. That is the structure doing its job. “Both” is evidence of likeness. “Longer” is evidence of difference." },
                { t: "A recipe for a fire.", ok: false, say: "No steps are given. You would be changing the structure into a sequential one." }
              ]
            },
            {
              kind: "write",
              label: "Two bees",
              minWords: 40,
              prompt: "Read the article. In one paragraph, keep both bees, state one likeness, and state one difference. Do not collapse them into “bees are useful.” The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "Two Bees, One Flower", t: "Honeybees and bumblebees both visit flowers, and both can carry pollen from one bloom to another. That shared work is why a garden can use either visitor.\n\nThey do not live the same way. A honeybee colony can last through the winter, with a queen and thousands of workers stored on honey they made. A bumblebee colony usually dies off by winter. Only young queens survive, each one starting a new nest in the spring.\n\nTheir bodies differ too. A bumblebee is often larger and fuzzier, which helps it fly in cooler air. A honeybee is slighter. It is more likely to live in a human-made hive. A bumblebee more often nests in the ground or in a thick clump of grass.\n\nIf a paragraph says only “bees pollinate,” it has erased the winter, the size, and the nest. Those are the splits." }
              ],
              rubric: [
                "Honeybees and bumblebees are both named.",
                "You state a likeness the article supports, such as pollen.",
                "You state a difference the article supports, such as winter or nest.",
                "You do not add a fact the article does not give.",
                "The sentences make one paragraph."
              ],
              reference: "Honeybees and bumblebees both carry pollen from flower to flower. A honeybee colony can last through the winter on stored honey, while a bumblebee colony usually dies and new queens start again in spring. Bumblebees are often larger and more likely to nest in the ground. Saying only that bees are useful would hide those differences.",
              okSay: "Both names, one likeness, and one difference are the job. Your pair of facts can be the hive and the fuzz, if the article gave them. The page did not grade the paragraph."
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · Two Ways to Store Seeds",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-seed-storage",
                  "label": "Informational · Two Ways to Store Seeds",
                  "type": "informational",
                  "passage": "Gardeners often save seeds for the next growing season. Some seeds are kept in paper envelopes, while others are stored in sealed containers. Both methods keep different kinds of seeds together and make them easier to label.\n\nPaper envelopes allow air to move around the seeds. They can work well when the seeds are already dry and the storage room is not damp. A sealed container gives more protection from outside moisture, but seeds must be dry before they are closed inside. Otherwise, trapped moisture can cause trouble.\n\nNeither container fixes poor storage conditions. Seeds last longer when they are kept cool, dry, and away from direct sunlight. The best container depends on the seed and the place where it will be stored.",
                  "wordCount": 123,
                  "questions": [
                    {
                      "prompt": "What is one important difference between paper envelopes and sealed containers?",
                      "options": [
                        {
                          "t": "Paper allows air to move; a sealed container blocks outside moisture",
                          "ok": true,
                          "say": "The passage names the different jobs of the two storage methods."
                        },
                        {
                          "t": "Paper envelopes make seeds grow faster",
                          "ok": false,
                          "say": "The passage discusses storage, not faster growth."
                        },
                        {
                          "t": "Sealed containers make damp seeds safe",
                          "ok": false,
                          "say": "The text warns that trapped moisture can cause trouble."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Compare and contrast (比较对照)", body: "Compare-and-contrast structure keeps two or more subjects visible and organizes the writing around how they are alike, how they differ, or both. A summary that merges them into one subject has missed the structure. A timeline of one subject is a different shape. The evidence is the pairing: both, while, unlike, more, less, or two names kept in play." },
          exit: "You can hold a split. A trouble can sit in a paragraph with nobody meeting it, and that is still not this structure."
        },
        {
          id: "t5s4",
          concepts: ["structure-problem"],
          tag: "GROWTH · 04",
          title: "A trouble, and what meets it",
          intro: "A why can sit there with nobody doing anything about it.",
          bridgeTitle: "“Because the door was pine” explains. It does not meet the cold.",
          bridge: "A problem-and-solution passage does more than explain why something went wrong. It presents a difficulty and a response intended to address it. Read: “The room stayed cold because the old door let air through. The family fitted a better-sealed door.” The first sentence explains the problem and its cause. The second gives a response. The response may work or fail; it is still a proposed solution. When you read, look for both parts: What is wrong, and what does someone do about it? If the passage only explains why the room is cold, it is cause and effect, not yet problem and solution.",
          anchor: "Point at the trouble. Point at what meets it. A failed meeting still counts.",
          eyebrow: "PLAY 04 · THE RESPONSE",
          playTitle: "Which line has a response, not only a cause?",
          playLead: "Do not upgrade “solution” into “victory.”",
          focus: "“Because” answers why. The response answers what was done about it.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which line is problem and solution?",
              options: [
                { t: "The room was cold because the door was pine.", ok: false, say: "A why, and nobody meets it. That is cause and effect, which you already know. There is no response." },
                { t: "The room would not hold heat, so they hung an oak door.", ok: true, say: "A trouble, and a response. Problem-and-solution structure (问题与解决) is organized around that pair. You do not need the room to warm up before the structure counts." },
                { t: "Oak keeps heat better than pine.", ok: false, say: "Two subjects, a difference, no trouble being met. That is compare and contrast." }
              ]
            },
            {
              kind: "choice",
              label: "A failed response",
              prompt: "They hung the oak door. The room stayed cold because the window was open. Is the problem-solution structure gone?",
              options: [
                { t: "Yes. A solution has to work, or the name is a lie.", ok: false, say: "You are adding a success rule the structure does not have. The passage still shows a trouble and an attempt to meet it. The attempt can fail." },
                { t: "No. The response is there. Its failure is a result, not a change of structure.", ok: true, say: "Keep the name. Then you can say the response did not work, which is a further claim. Structure first. Success second." },
                { t: "It became description, because cold is a feeling.", ok: false, say: "Cold here is the trouble, not a list of qualities. The open window is a cause of the remaining cold. The hung door is still the response." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · The Blocked Drain",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-blocked-drain",
                  "label": "Informational · The Blocked Drain",
                  "type": "informational",
                  "passage": "After a windy night, leaves covered the drain beside the playground. When rain began, water spread across the walking path. Students had to step around the puddle, and mud collected near the classroom door.\n\nThe school first placed a warning cone beside the water. That kept people from slipping, but it did not remove the puddle. A caretaker then lifted the drain cover and pulled out the leaves. Water began to move through the opening. The caretaker also fitted a simple metal screen that could be lifted and cleaned.\n\nThe cone reduced the immediate danger. Clearing the leaves and maintaining the screen addressed the problem that caused the water to collect. Both actions mattered, but they solved different parts of the situation.",
                  "wordCount": 122,
                  "questions": [
                    {
                      "prompt": "Which action addressed the cause of the puddle rather than only reducing the danger?",
                      "options": [
                        {
                          "t": "Removing the leaves and fitting a cleanable screen",
                          "ok": true,
                          "say": "Those actions let water enter the drain and help prevent another blockage."
                        },
                        {
                          "t": "Placing a warning cone beside the water",
                          "ok": false,
                          "say": "The cone warned people about the danger but did not make the water drain away."
                        },
                        {
                          "t": "Stepping around the puddle",
                          "ok": false,
                          "say": "That avoids the water temporarily; it does not solve the blocked drain."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Problem and solution (问题与解决)", body: "Problem-and-solution structure presents a trouble and what is done about it. The response does not have to succeed. Keep it off pure cause and effect: a cause answers why, and this structure also answers what meets the trouble. Keep it off compare and contrast: a difference is not yet a response. The evidence is the pair you can point at." },
          exit: "You can see a response. You still need the name for a passage that is someone doing things, in an order, where “then” is honest."
        },
        {
          id: "t5s5",
          concepts: ["structure-narrative", "narrative-elements"],
          tag: "GROWTH · 05",
          title: "Someone does the things",
          intro: "The door sentences were never a definition, a contrast, or a list of qualities.",
          bridgeTitle: "Delete the person, and the closing has nobody",
          bridge: "A narrative tells about events involving people or characters. A narrative usually gives us someone, a situation, and actions that happen in some order. “She closed the door after he asked” can be one event in a narrative, but by itself it does not give us a whole story. A fuller narrative may show who asked, why the door mattered, what the person decided, and what happened next. As you read, follow the events and ask how one moment leads to another. Do not mistake every sentence with an action verb for a complete narrative; look at the job of the whole passage.",
          anchor: "A narrative is an event chain. A quality list is not. A definition is not.",
          eyebrow: "PLAY 05 · THE CHAIN",
          playTitle: "What breaks if you delete it?",
          playLead: "She closed the door quietly after he asked.",
          focus: "Paint can be true and still not be the chain.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              label: "Delete “she”",
              prompt: "Delete the person. What happens to the event?",
              options: [
                { t: "Nothing important. The door can close itself in the sentence.", ok: false, say: "Without a doer, this closing has nobody to perform it. The chain breaks. A story can later give a door a will. This sentence does not." },
                { t: "The event chain breaks. Someone has to do the closing.", ok: true, say: "Narrative structure (记叙) organizes a passage as events, usually with someone acting through a problem. The person is one of its elements, not a sticker added at the end." }
              ]
            },
            {
              kind: "choice",
              label: "Delete “quietly”",
              prompt: "Delete “quietly.” What remains?",
              options: [
                { t: "The closing still happens, after the asking.", ok: true, say: "The detail was hanging on the event. It was description inside a narrative. The chain survives. A narrative’s elements here are the person, the event, and the order. “Quietly” is not holding them." },
                { t: "The whole sentence becomes impossible.", ok: false, say: "Quiet is manner, not the doer and not the order. Cutting paint is not cutting the structure." },
                { t: "It becomes informative nonfiction about doors.", ok: false, say: "It is still one person acting. You did not turn it into an explanation of what a door is." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Missing Bell",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-missing-bell",
                  "label": "Narrative · The Missing Bell",
                  "type": "narrative",
                  "passage": "At the start of the school fair, the small brass bell was missing from the welcome table. Mara had polished it the afternoon before and placed it beside the sign-in book. Now the book was there, but the bell was not.\n\nShe searched under the table and checked the supply box. Her friend Leon looked toward the stage. A volunteer was carrying a box of paper cups, and something inside it made a faint metal sound.\n\nMara asked before reaching in. The volunteer stopped and opened the box. The bell lay beneath the cups, wrapped in a cloth. Someone had moved it to keep it from being scratched. Mara set it back on the table, this time with a note saying where it belonged.",
                  "wordCount": 124,
                  "questions": [
                    {
                      "prompt": "What event changes Mara's search from guessing to finding the bell?",
                      "options": [
                        {
                          "t": "She hears a metal sound from the box and asks the volunteer to open it",
                          "ok": true,
                          "say": "The sound gives her new evidence, and asking reveals the bell."
                        },
                        {
                          "t": "She polishes the bell the afternoon before",
                          "ok": false,
                          "say": "That explains why she knows the bell, but it does not help her find it now."
                        },
                        {
                          "t": "She checks under the table",
                          "ok": false,
                          "say": "That is one search attempt, but it does not lead to the discovery."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Narrative structure (记叙)", body: "A narrative is organized as events: someone does things in an order the text claims, usually around a problem. Its elements are the people, the place when the place changes what can happen, the problem, and the events that answer it. Description can ride along inside it, as “quietly” does, without becoming the structure. A definition, a contrast, a set of steps, and a cause can also appear inside a story. The dominant job of a narrative passage is the event chain." },
          exit: "You can name the job a paragraph is doing. You cannot yet show what changes when the same facts are rebuilt in another shape."
        }
      ]
    },
    {
      id: "t6",
      stage: 2,
      seed: "You can name the job a paragraph is doing. What changes when the same facts are built in a different shape?",
      seedGloss: "同一组事实，换成另一种结构，读者被要求理解的东西为什么变了？",
      chips: ["Same storm, two shapes.", "A detail does not rename the whole.", "Write the response, not only the cause."],
      endTitle: "Structure is a choice that changes the meaning.",
      nextSeed: "You can show how a passage is built, and you can build a short one. Which claims is that passage willing to stand behind?",
      findings: [
        ["01", "Side by side", "Two problem-solution passages can share a shape and not share a trouble."],
        ["02", "Same facts, new shape", "A description and a cause-and-effect account of one storm ask the reader for different work."],
        ["03", "The dominant job", "A descriptive sentence inside a narrative does not turn the narrative into a description."],
        ["04", "Write the shape", "You can build a short problem-and-solution paragraph, then check it against the pair it had to hold."]
      ],
      steps: [
        {
          id: "t6s1",
          concepts: ["structure-compare-passages"],
          tag: "THE SEED · 01",
          title: "Same shape. The trouble is not the same.",
          intro: "Naming “problem and solution” once does not mean you can see the shape in a second passage.",
          bridgeTitle: "The oak door and the library fine are the same machine",
          bridge: "Let’s carry the problem-and-solution idea into a new subject. A door that lets cold air into a room is one problem. A blocked library card that stops Priya borrowing a book is another. The subjects are different, but both passages can have the same structure: a difficulty appears, then someone responds to it. Do not memorize “oak door” as the example of problem and solution. Learn the pattern well enough to recognize it in a school, a garden, a machine, or a library. At the same time, keep the actual problem clear. A shared structure does not mean the two problems are identical.",
          anchor: "Say what is shared. Say what is not. Evidence for both.",
          eyebrow: "PLAY 01 · THE SHARED MACHINE",
          playTitle: "What matches, and what does not?",
          playLead: "Hold both passages.",
          focus: "Similar structure is not similar topic.",
          next: "Continue",
          passagesNote: "",
          tasks: [
            {
              kind: "choice",
              label: "What is shared",
              prompt: "Passage A: the room would not hold heat, so they hung an oak door. Passage B: Priya’s card was blocked, so she paid the fine and it worked. What is the same?",
              options: [
                { t: "The topic. Both are about houses.", ok: false, say: "The library card is not a house. Topic-matching is the old mistake, moved to a new pair." },
                { t: "The structure. Each has a trouble and a response.", ok: true, say: "Similar structures can carry different subjects. You compare the machine: trouble, then what meets it. That is what “similar structure” means." },
                { t: "The ending. Both fail.", ok: false, say: "The card works. The door’s result is not even stated. You invented a shared ending." }
              ]
            },
            {
              kind: "choice",
              label: "What is not shared",
              prompt: "What must you not merge?",
              options: [
                { t: "The troubles. Heat and a blocked card are different problems.", ok: true, say: "Comparing structures includes seeing the limit of the likeness. Same shape, different trouble, different response. A merge would fake a shared topic." },
                { t: "Nothing. Same structure means same meaning.", ok: false, say: "Structure is not the whole meaning. It is how the meaning is built. The meanings here are about different troubles." },
                { t: "The responses. Paying and hanging a door are the same act.", ok: false, say: "They are the same kind of slot in the structure, and they are not the same act. The slot is what matches." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · Two Reports on a Leaking Roof",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-roof-rain",
                  "label": "Informational · Two Reports on a Leaking Roof",
                  "type": "informational",
                  "passage": "The school roof leaked during Tuesday's storm. The caretaker's note records the order of events: rain began at noon, water appeared in the west hallway, and the class moved its book boxes before dismissal. The note helps readers know when each event happened.\n\nThe repair report asks a different question. It explains that a cracked seam allowed water under the roof covering. The water followed the slope of the roof and reached a ceiling joint above the hallway. The report recommends sealing the seam and checking nearby joints.\n\nBoth texts describe the same leak. One organizes events by time. The other explains how the leak happened and what repair may prevent it.",
                  "wordCount": 112,
                  "questions": [
                    {
                      "prompt": "How are the two reports organized differently?",
                      "options": [
                        {
                          "t": "One gives the order of events; the other explains a cause and a repair",
                          "ok": true,
                          "say": "The first is chronological. The second explains the leak's cause and a response."
                        },
                        {
                          "t": "Both give only instructions for repairing a roof",
                          "ok": false,
                          "say": "The caretaker's note records events, not repair steps."
                        },
                        {
                          "t": "One describes a fictional storm; the other reports a real one",
                          "ok": false,
                          "say": "The passage says both describe the same school roof leak."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Comparing similar structures", body: "When two passages share a structure, name the shared slots and keep the subjects apart. Problem and solution can organize a door and a library card. The likeness is the shape. The difference is what fills it. Evidence is the pair you can point at in each passage, not a shared vocabulary that is not actually there." },
          exit: "You can see a shared shape. You have not yet watched one set of facts change jobs when the shape changes."
        },
        {
          id: "t6s2",
          concepts: ["structure-shape-meaning"],
          tag: "GROWTH · 02",
          title: "Same storm. The reader is asked for a different job.",
          intro: "Structure is not a label pasted on after the meaning is finished. It decides which meaning is available.",
          bridgeTitle: "One report lets you stand in the rain. The other tells you why the street closed.",
          bridge: "The same facts can be arranged for different purposes. Imagine a storm: rain falls, the road shines, buses stop, and the creek rises. One writer describes the wet road, dark sky, and smell of wool. That helps you picture the storm. Another explains that heavy rain raised the creek, so the town closed the bus route. That helps you understand why the route closed. The facts overlap, but the structure changes what the reader is asked to do. Do not stop at “both are about a storm.” Ask whether the passage mainly builds a picture or explains a cause and result.",
          anchor: "Ask what question the shape forces the reader to answer.",
          eyebrow: "PLAY 02 · TWO BUILDS",
          playTitle: "What does each shape make you do?",
          playLead: "The facts may overlap. The job does not.",
          focus: "“It is about the storm” is too cheap for both.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Passage A",
              prompt: "“The street went dark. The road shone. Wet wool smelled in the doorway.” What is the reader being asked to do?",
              options: [
                { t: "Explain why the bus line closed.", ok: false, say: "The bus line is not even in this version. You imported a cause from the other shape." },
                { t: "Sense the storm. The details are qualities, and “then” would be a lie.", ok: true, say: "The descriptive shape makes sensory understanding the point. The same rain, built this way, does not argue a cause." },
                { t: "Follow steps to close a street.", ok: false, say: "There are no directions. Darkness is not a step you perform." }
              ]
            },
            {
              kind: "choice",
              label: "Passage B",
              prompt: "“The creek rose because of the rain, so the town closed the bus line.” What changed?",
              options: [
                { t: "Nothing. It is still a picture of rain.", ok: false, say: "The picture is gone. A reason and a result replaced it. Saying “still the storm” ignores the new job." },
                { t: "The reader is now asked to follow a cause to a decision.", ok: true, say: "Same broad topic, different structure, different meaning-work. How a passage is built changes what there is to understand. That is the analysis, not a second copy of the definition." },
                { t: "The town became a character in a long story.", ok: false, say: "A decision is mentioned. You do not yet have a narrative chain with a person you could follow through scenes. Do not inflate it." }
              ]
            }
          ],
          name: { title: "How structure shapes meaning", body: "Analyze structure by asking what question the shape forces. Description asks you to sense. Cause and effect asks you to follow why and what resulted. The facts can overlap while the understanding does not. “It is about X” is not an analysis. An analysis says what the shape makes the reader able to do, and what it leaves out." },
          exit: "You can watch a shape change the job. A single sensory sentence inside a story is about to tempt you to rename the whole story."
        },
        {
          id: "t6s3",
          concepts: ["structure-dominant"],
          tag: "GROWTH · 03",
          title: "One cold sentence did not rename the story",
          intro: "Passages mix jobs. The whole piece still has a dominant one.",
          bridgeTitle: "“The hall was cold” is sitting inside an event chain",
          bridge: "A paragraph can contain more than one kind of sentence. One sentence may describe the hall, while the rest tells what Nell did. To name the dominant structure, look at the whole paragraph and ask which job organizes its main information. In “The hall was cold. Nell put the key on the chair, opened the door, and told Cal the cup was her fault,” the cold hall is a description, but the main event is Nell’s confession. Calling the whole paragraph descriptive would hide the event. Do not force every sentence into one box. Notice the supporting detail, then name the main job.",
          anchor: "A local detail of another type does not rename the passage.",
          eyebrow: "PLAY 03 · THE DOMINANT JOB",
          playTitle: "What is the whole paragraph organized to do?",
          playLead: "The hall was cold. Nell put the key on the chair, opened the door, and told Cal the cup was her fault.",
          focus: "Point at the chain, and do not pretend the cold sentence is absent.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the dominant structure?",
              options: [
                { t: "Description, because the hall is cold.", ok: false, say: "The cold is one sentence. The paragraph is organized so that Nell acts and tells the truth. One descriptive sentence does not take over." },
                { t: "Narrative. The descriptive opening serves the moment when she tells him.", ok: true, say: "Dominant structure is the organizing job of the whole passage. Here the events carry it. The cold hall is a detail inside the narrative, and it can still matter as feeling without renaming the piece." },
                { t: "Cause and effect. Cold caused the confession.", ok: false, say: "The passage never claims that. You promoted a mood into a cause." }
              ]
            },
            {
              kind: "choice",
              label: "A recipe with a smell",
              prompt: "“The peel smells sharp. Then slice the apples, then bake.” What is dominant?",
              options: [
                { t: "Description. The peel is the real point.", ok: false, say: "The smell is a lead-in. The passage is organized as steps. A cook who only remembers the smell cannot make the dish." },
                { t: "Sequential. The smell is a detail on the way into the steps.", ok: true, say: "Same rule, new mix. The dominant job is the order of doing. Description can open a set of directions without becoming the structure." },
                { t: "Chronological diary of Nell’s morning.", ok: false, say: "No clock times of a lived morning are given. Commands are steps, not a diary." }
              ]
            }
          ],
          name: { title: "Dominant structure", body: "A passage may use more than one kind of sentence. Name the dominant structure: the job the whole passage is organized to do. A descriptive sentence can open a narrative. A cause can sit inside a problem-and-solution piece. Do not let a local detail rename the whole, and do not pretend the detail is not there. Say both: the part, and the job of the whole." },
          exit: "You can protect the dominant job. You have not yet built a paragraph that has to hold a trouble and a response."
        },
        {
          id: "t6s4",
          concepts: ["write-problem"],
          tag: "GROWTH · 04",
          title: "Build the pair, not a paragraph that only explains",
          intro: "Finding a structure and making one are the same knowledge, used in opposite directions.",
          bridgeTitle: "The facts do not include a response until you write one",
          bridge: "Now try writing the missing part yourself. You know these facts: Priya’s library card is blocked, the fine is forty cents, and she wants the book tonight. If you write, “Her card is blocked because she owes forty cents,” you have explained why the problem exists. You have not yet given a solution. To make it problem and solution, add a response, such as paying the fine or asking the librarian about another way to borrow the book. Keep the facts separate from what you invent. The reader should be able to point to the problem and to the action meant to address it.",
          anchor: "A problem-solution paragraph has a trouble and something done about it.",
          eyebrow: "PLAY 04 · WRITE THE RESPONSE",
          playTitle: "Write the shape you were asked for",
          playLead: "Use the facts. Add a response Priya could actually do. Do not turn it into a story about her whole week.",
          focus: "The page will not grade your style. It will make you look at a reference that keeps both slots.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "write",
              label: "Your paragraph",
              minWords: 40,
              prompt: "Write one paragraph of at least five sentences. The card is blocked because of a forty-cent fine, and Priya needs the book tonight. Include what she does about it. If a check below is not met, change the paragraph and mark that line again.",
              rubric: [
                "The trouble is on the page: the card, the fine, or both.",
                "A response is on the page: something Priya does, even if it is small.",
                "You did not replace the response with only “because.”",
                "You did not wander into a different day or a different problem.",
                "The sentences make one paragraph about this situation."
              ],
              reference: "Priya’s library card was blocked because she still owed a forty-cent fine, and she needed one book before the library closed. She counted the coins in her coat and found she was short. She asked her brother for one dime and promised to pay him back the next day. At the desk she paid the whole fine, and the librarian cleared the block. The card worked again, so she checked the book out and carried it home that night.",
              okSay: "You kept a draft and looked at one way to hold both slots. Your sentences do not have to match the reference. They have to contain a trouble and a response."
            },
            {
              kind: "choice",
              label: "Check a stranger’s draft",
              prompt: "Someone writes: “The card was blocked because the fine was forty cents, and fines are annoying.” Did they write problem and solution?",
              options: [
                { t: "Yes. A feeling about fines is a solution.", ok: false, say: "Annoyance is a reaction, not a response that meets the blocked card. The book is still unavailable. The cause is there. The solution slot is empty." },
                { t: "No. They explained the cause and added an opinion. Nobody acts on the trouble.", ok: true, say: "You can now catch the missing slot in someone else’s paragraph, which is the same test you used on your own. Cause and effect plus an opinion is not yet problem and solution." },
                { t: "Yes, because forty cents is a fact.", ok: false, say: "A fact can sit in any structure. The fact does not supply the missing response." }
              ]
            }
          ],
          name: { title: "Writing a problem-and-solution paragraph", body: "To write this structure, put a trouble on the page and put a response on the page. A reason alone is cause and effect. An opinion about the trouble is not a response. The response does not need to be heroic. It needs to be something done about the trouble. Other structures will get their own writing later. This one is the pattern: the shape has slots, and the draft has to fill them." },
          exit: "You can show how a passage is built, and you can build a short one. You can still not say which claims the passage is willing to stand behind."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
