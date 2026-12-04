/* Stage 4c — Worlds, genres, drama. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t12",
      stage: 4,
      seed: "You can describe a plot without forcing every story into the same five boxes. What kind of world is this, and what feeling is the room building?",
      seedGloss: "情节形状可以不硬套了，可这是一个什么样的世界，房间里又在积什么感觉？",
      chips: ["The tea skins over.", "The neighbor thanks the door.", "A year can be checked. A kitchen speech may be built."],
      endTitle: "A feeling is not a fact, and a made-up world is not a claim about your street.",
      nextSeed: "You can tell a made-up world from a claim about the real one, and a feeling from a fact. Which kind of story is this, and what would cheat that kind?",
      findings: [
        ["01", "Mood and atmosphere", "Atmosphere is the sensory setting that presses on you. Mood is the feeling that pressure invites. Plot facts can stay while both change."],
        ["02", "Fantasy and reality", "Fantasy, in a stretch of story, is what the world of the story treats as normal and ordinary cause would refuse. A metaphor does not change the room’s rules."],
        ["03", "Fiction and nonfiction", "Fiction is made. Nonfiction claims the real world and can still be wrong."],
        ["04", "Realistic and fantasy", "Realistic fiction could happen. Fantasy, as a genre, includes the impossible as real inside the story."],
        ["05", "Historical fiction", "The frame can be checked. The private rooms are invented. That is not a history article and not a legend."]
      ],
      steps: [
        {
          id: "t12s1",
          concepts: ["mood", "atmosphere"],
          tag: "THE SEED · 01",
          title: "The facts survived a cut that the pressure did not",
          intro: "You can list the closed bridge and still not say what the kitchen feels like.",
          bridgeTitle: "Delete the skin on the tea and the year of the flood is still 1927",
          bridge: "Let’s use one event and describe it in two ways. A report says the bridge closed in 1927. A story shows an unlit kitchen, tea growing cold, and a boy who cannot sleep. The report gives facts about what happened. The story’s sensory details create an atmosphere: a dark, quiet, uneasy place. That atmosphere may create a mood of worry or loneliness in the reader. Atmosphere is the feeling of the surroundings as the writer builds them; mood is the feeling the passage creates in us. Do not call every mood a theme. A mood is a feeling, not yet a statement about life.",
          anchor: "Change the sensory details and ask whether the feeling shifts while the facts stay.",
          eyebrow: "PLAY 01 · THE AIR",
          playTitle: "What do the tea and the dark add?",
          playLead: "In 1927 the west bridge closed. In the kitchen the tea skinned over. The boy stayed awake in the dark.",
          focus: "A measurement is not atmosphere. A feeling-detail is.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What do the tea and the dark add?",
              options: [
                { t: "New plot facts. The flood itself is a different event.", ok: false, say: "The bridge still closes in the same year. The summary’s facts survive. You inflated a feeling into a new plot." },
                { t: "Atmosphere that builds a heavier mood. The closing sits in a still, uneasy room.", ok: true, say: "Atmosphere (氛围) is the sensory and setting detail that creates pressure. Mood (情绪基调) is the feeling that pressure invites. Delete the tea and the dark and the facts remain. The mood does not." },
                { t: "A theme about modern loneliness.", ok: false, say: "You skipped a step. The year is 1927, and a mood is not yet a sentence about how people work. Theme comes after you can say what the turn pays. This question only asked about the air." }
              ]
            },
            {
              kind: "choice",
              label: "Same facts, different air",
              prompt: "New details: noon sun, a loud game in the street, bread still warm. The bridge still closes in 1927. What changed?",
              options: [
                { t: "The plot. A warm street cannot share a flood year.", ok: false, say: "The closing and the year can stay. You changed the feeling-details, not the event chain." },
                { t: "The atmosphere, and likely the mood, from still and uneasy to bright and public. The plot facts can match.", ok: true, say: "That is the split working. Mood follows atmosphere. Neither one rewrites the bridge by itself. A later theme might use the mood. It is not required yet." },
                { t: "Nothing. Details never matter.", ok: false, say: "They do not matter to the fact of the closing. They matter to the feeling. “Never” drops half the reading." }
              ]
            }
          ],
          name: { title: "Mood (情绪基调) and atmosphere (氛围)", body: "Atmosphere is built from setting and sensory details: light, sound, smell, weather, the state of a room. Mood is the feeling that atmosphere invites in the reader — uneasy, warm, tense, playful. You can change atmosphere and shift mood while the plot facts stay. Do not call a fact a mood. Do not promote a mood into a theme until a turn spends it as an idea. Paint that does not change the pressure is not atmosphere and not mood. It can still be a setting detail." },
          exit: "You can say what the room is doing to the feeling. A door that speaks, and a neighbor who thanks it, is not a mood. It is a rule of the world."
        },
        {
          id: "t12s2",
          concepts: ["fantasy-reality"],
          tag: "GROWTH · 02",
          title: "The neighbor thanked the door, and nobody was surprised",
          intro: "A figure of speech expects the next sentence to return you to ordinary cause.",
          bridgeTitle: "“The door told me to leave” can be a feeling, until the room obeys it",
          bridge: "A sentence can sound impossible without making the story a fantasy. If a character says, “The door told me to leave,” the door may be a metaphor for feeling unwelcome. The other characters still treat it as an ordinary wooden door. Now imagine that the neighbor thanks the door, and everyone accepts that doors really speak and give instructions. The story’s world is treating the impossible as normal. That is a fantasy world. To decide, look beyond one unusual sentence. Ask how the whole story treats the event: as a figure of speech, a dream, a mistake, or something that really happens under the story’s rules.",
          anchor: "What do the other details treat as normal?",
          eyebrow: "PLAY 02 · THE ROOM’S RULES",
          playTitle: "Figure, or rule of this world?",
          playLead: "The door said, “Not tonight.” The neighbor thanked it and went downstairs.",
          focus: "Your kitchen is not automatically under the story’s rule.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the speaking door in this passage?",
              options: [
                { t: "A metaphor for guilt. Translate it back at once.", ok: false, say: "The neighbor answers it and is not translating. The room is obeying the speaking. A metaphor would not get a thank-you." },
                { t: "A rule of this stretch of story. Inside the story, doors can speak and people treat that as normal.", ok: true, say: "Distinguishing fantasy from reality (幻想与现实) starts here. Fantasy, for that stretch, is a world whose details obey events ordinary cause would refuse. Reality, in this contrast, means the text is obeying ordinary cause." },
                { t: "A fact about your kitchen door too.", ok: false, say: "The rule belongs to the text that obeys it, not to the room you are sitting in. Stated in the story is not a world fact. You already know that boundary. Use it." }
              ]
            },
            {
              kind: "choice",
              label: "The switch",
              prompt: "Next paragraph: she wakes, the door is wood, and the neighbor is knocking in the ordinary way. What do you do with the speaking door?",
              options: [
                { t: "Keep it as the world’s rule. Waking changes nothing.", ok: false, say: "The text switched and marked the return. Ordinary cause is back. Leaving the fantastic rule on after the switch misreads the frame." },
                { t: "Keep the fantastic rule inside the dream, and ordinary cause after the waking.", ok: true, say: "A dream, a tale, or a magical stretch can sit inside a realistic frame. The boundary is the switch the text gives you. Do not call the whole book fantasy, and do not erase the stretch." },
                { t: "Call the waking a metaphor and the door a fact.", ok: false, say: "You reversed the evidence. The waking is the return to ordinary cause. The speaking was the break." }
              ]
            },
            {
              kind: "oral",
              label: "Read a fantasy tale aloud",
              prompt: "Read this tale aloud twice. The timer only checks that you stayed with the words for at least forty seconds each time. It does not grade your voice. If someone can listen, that ear is a check this page cannot do.",
              passage: "In the town of Grey Step, doors kept bargains, and nobody called that strange. Nia needed to cross to the night market before the bread stall closed. The west door said, “Leave your name, and I will open.” She set her name on the stone, the way people set a coin. The door opened. On the far side the stalls were bright, and the bread was still warm.\n\nShe bought one loaf and turned back. The same door said, “A name is not a loan. You may have it at dawn, if you still want a name more than a shortcut.” Nia slept in the market with the loaf under her arm. At dawn the door returned her name in a voice like a hinge. She walked home the long way, through ordinary streets, and did not use that door again. In Grey Step the neighbors nodded. A bargain with a door was a Tuesday. It was not a poem they had to translate.",
              minSeconds: 40,
              repeats: 2,
              checks: [
                { id: "words", prompt: "I said the words that were there, including the dawn return." },
                { id: "pause", prompt: "I paused at the periods, not in the middle of a bargain." },
                { id: "stress", prompt: "I let the stress show a point, such as the name or the shortcut. I did not give every word the same push." }
              ],
              question: {
                prompt: "What does the town treat as normal?",
                options: [
                  { t: "A door that keeps a name overnight, and neighbors who are not surprised.", ok: true, say: "The page can check this against the tale. It still cannot hear your voice. The neighbors’ nod is the rule of this world." },
                  { t: "A metaphor Nia must translate before the door will open.", ok: false, say: "She leaves a name and the door opens. Nobody translates. The town obeys the bargain." },
                  { t: "A fact about every street outside the story.", ok: false, say: "Grey Step is the story’s town. The rule does not become a fact about your own door." }
                ]
              },
              limit: {
                prompt: "What did the page measure?",
                options: [
                  { t: "My expression and fluency, because the tale was odd.", ok: false, say: "Oddness does not give the page an ear. The timer is a floor so the reading is not skipped." },
                  { t: "That I answered from the tale, and that I spent at least forty seconds. Not my voice.", ok: true, say: "That is the limit. Forty seconds is not a rate score and not a grade of the reading aloud." }
                ]
              },
              okSay: "You read the tale and said what the town treats as normal. The page did not grade the sound."
            }
          ],
          name: { title: "Fantasy and reality (幻想与现实)", body: "Inside a story, fantasy is what that stretch treats as normal even though ordinary cause would refuse it. Reality, in this contrast, means the story is obeying ordinary cause: people, doors, and weather do what they do in the world you know. A metaphor or a personification does not change the room’s rules if the other characters do not obey it as a fact. A dream or a tale can open and close. What the text states in a fantasy stretch is not a fact about your street. The test is what the surrounding details treat as normal." },
          exit: "You can file a stretch. You still need the names for a whole work that claims to be made up, and a whole work that claims to tell the real world."
        },
        {
          id: "t12s3",
          concepts: ["fiction-nonfiction", "genre"],
          tag: "GROWTH · 03",
          title: "One of these is allowed to invent the kitchen",
          intro: "Genre starts with the largest split: made, or claimed as real.",
          bridgeTitle: "Both pages mention a flood. Only one promises that the conversation happened.",
          bridge: "Fiction and nonfiction make different promises to the reader. Fiction is an invented work. It may use a real town, a real year, or details from history, while still inventing its characters and scenes. Nonfiction claims to describe the real world and should be supported by evidence. A nonfiction article can still contain mistakes, leave out important facts, or show only one side. Do not decide that a text is nonfiction just because it includes a date, or fiction just because it is interesting. Ask what promise the writer is making and whether the details are presented as real events or invented scenes.",
          anchor: "Ask what the piece promises. A promise to inform about the real world is not a promise a story makes.",
          eyebrow: "PLAY 03 · THE PROMISE",
          playTitle: "Which promise is which?",
          playLead: "Do not grade fiction for failing to be a record. Do not grade a record for failing to be thrilling.",
          focus: "A kind you cannot cheat is a kind you do not yet know.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Page B invents Mara’s bedtime talk inside a real flood year. What is it?",
              options: [
                { t: "Nonfiction, because the year is real.", ok: false, say: "A real year does not make the kitchen conversation a record. Nonfiction (非虚构) would be promising that the talk happened as told, or it would stick to what the record holds." },
                { t: "Fiction. It is allowed to invent people and talk, even inside a real year.", ok: true, say: "Fiction (虚构) is made. Borrowing a real date does not change the promise. You will later call a specific kind of this historical fiction. The large split comes first: the talk is invented." },
                { t: "A lie, and therefore not a genre.", ok: false, say: "Fiction is not a lie in the sense of a trick. It is a kind that does not promise the private scene happened. Genre (体裁) is the set of jobs a kind may do, and the moves that cheat that set." }
              ]
            },
            {
              kind: "choice",
              label: "What would cheat",
              prompt: "An article says it is using the city record, then invents Mara’s exact sentences and presents them as recorded. What broke?",
              options: [
                { t: "Nothing. All writing invents sentences.", ok: false, say: "Fiction may invent them. A nonfiction article that promises a record cheats that promise when it fabricates quoted speech and hides the fabrication." },
                { t: "The nonfiction promise. Invented speech presented as record is a cheat of that kind.", ok: true, say: "Knowing the genre tells you the test. Fiction is allowed the invention. Nonfiction that claims a record is not. The article can still quote a real source. It cannot pretend a made-up kitchen was in the archive." },
                { t: "The fiction promise. Articles are required to be exciting.", ok: false, say: "Excitement is not the nonfiction contract. Accuracy to the kind of evidence it claims is." }
              ]
            }
          ],
          name: { title: "Fiction, nonfiction, and genre (虚构、非虚构、体裁)", body: "Fiction is invented story, even if it feels real or borrows real facts. Nonfiction claims to tell about the real world. It can still be wrong, biased, or incomplete; the claim is the point, not a guarantee. Genre means the kind of text: what it is allowed to do, and what counts as cheating that kind. Fiction and nonfiction are the first split. Smaller genres live inside them. A scene of only speech, with no narrator managing the wall, will be another kind later: a play. The set tells you which test applies. It does not write the sentences for you." },
          exit: "You can tell a made page from a page that claims the world. Inside fiction, “could this happen?” and “does the story include what could not?” are the next split."
        },
        {
          id: "t12s4",
          concepts: ["genre-realistic", "genre-fantasy"],
          tag: "GROWTH · 04",
          title: "Possible is not the same as true",
          intro: "Realistic fiction can feel like the street and still be made. Fantasy makes the impossible normal inside the story.",
          bridgeTitle: "A cracked cup in an apartment could happen. A thanked speaking door could not.",
          bridge: "Realistic fiction is invented, but its people and events fit the ordinary rules of the world. A child may crack a cup, hide it, and later confess. That story could happen, even if the characters are made up. Fantasy is also invented, but its world allows events that ordinary reality does not, such as doors that speak and are treated as living helpers. The important clue is not whether the story is imaginative. All fiction is made by imagination. Ask whether the events follow the ordinary rules of the world or whether the story establishes different rules and expects us to accept them.",
          anchor: "Could the events happen in the real world? Does the story treat the impossible as normal?",
          eyebrow: "PLAY 04 · COULD IT HAPPEN",
          playTitle: "Which genre is the promise?",
          playLead: "Stay inside fiction. Truth is already off the table.",
          focus: "Realistic does not mean “based on a true story.”",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Nell, a made-up girl, cracks a real kind of cup in a real kind of apartment and confesses. No magic. What is the genre?",
              options: [
                { t: "Nonfiction, because cups are real.", ok: false, say: "The cup kind is real. Nell is made. You already refused that trap. Real objects do not make a made person nonfiction." },
                { t: "Realistic fiction. The events could happen, and the people are invented.", ok: true, say: "Realistic fiction (现实小说) is invented story that obeys ordinary cause. It can be about ordinary trouble. “Realistic” describes the rules, not a claim that the plot occurred." },
                { t: "Fantasy, because the author imagined it.", ok: false, say: "All fiction is imagined. Fantasy (奇幻) as a genre is the kind that includes events the real world does not allow, treated as real inside the story. Imagination alone is the wrong test." }
              ]
            },
            {
              kind: "choice",
              label: "The doors",
              prompt: "In another story, every house has a speaking door, and characters plan their day around what the door advises. What is it?",
              options: [
                { t: "Realistic fiction. Houses are real.", ok: false, say: "The advice-giving door is not ordinary cause. The story treats it as normal. That is the fantasy genre, not a realistic story with a lively style." },
                { t: "Fantasy. The impossible is part of the world’s normal rules.", ok: true, say: "That is the genre promise. You read inside those rules. You do not “translate” every door into guilt unless the text marks a figure of speech rather than a rule." },
                { t: "A single metaphor that escaped.", ok: false, say: "One line, “the door told me to leave,” can be a figure if nobody obeys it. A whole town planning around door-advice is a world rule. Scale and obedience are the evidence." }
              ]
            }
          ],
          name: { title: "Realistic fiction and fantasy (现实小说与奇幻)", body: "Realistic fiction is a made story whose events could happen under ordinary cause. It is not a true report. Fantasy, as a genre, is a made story in which events ordinary cause would refuse are treated as real inside the world of the story. One metaphor in a realistic story does not make the story fantasy. A realistic story does not become nonfiction because it is believable. Read fantasy inside its rules. Judge realistic fiction by ordinary possibility, not by whether you have personally done the same errand." },
          exit: "You can split possible fiction from impossible fiction. A real year with an invented kitchen is neither a fantasy nor a plain history article."
        },
        {
          id: "t12s5",
          concepts: ["genre-historical", "genre-biographical-novel"],
          tag: "GROWTH · 05",
          title: "The year can be checked. The bedtime sentence cannot.",
          intro: "Historical fiction borrows a frame a record could touch and invents the rooms the record does not hold.",
          bridgeTitle: "Calling the whole page a record, or throwing the year out, both blur the pieces",
          bridge: "Historical fiction combines an invented story with a real period in the past. Some details can be checked: the year, a bridge, a town record, or the kind of transport people used. Other details may be created by the writer: a private conversation, a family argument, or what a character thought at bedtime. Do not treat the real date as proof that every scene happened. Do not throw away the historical setting just because the characters are invented. Read each claim separately: Which details belong to the historical record, and which are part of the imagined story?",
          anchor: "Piece by piece. The frame and the invented room are different contests.",
          eyebrow: "PLAY 05 · THE FRAME",
          playTitle: "What is mixed?",
          playLead: "Do not give one label to every sentence on the page.",
          focus: "Historical fiction is still fiction.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "What is this passage doing?",
              options: [
                { t: "Nonfiction. The year is doing all the work.", ok: false, say: "The year can be nonfiction material. The bedtime talk, presented as a scene, is built. One label for the whole page blurs the two." },
                { t: "Historical fiction: a checkable past frame, and an invented private scene inside it.", ok: true, say: "Historical fiction (历史小说) borrows the record’s frame and invents the rooms, talk, and inner life the record does not hold. It is fiction. It is not fantasy unless the private scene also breaks ordinary cause." },
                { t: "A biographical novel, because any invented scene set in the past is one real person’s life story.", ok: false, say: "A biographical novel invents private scenes in a real named person’s life. This passage builds a family inside a public flood year. That is historical fiction. The cousin is real: both invent rooms a record does not hold. The subject is different. Age does not make either one fantasy." }
              ]
            },
            {
              kind: "choice",
              label: "A history paragraph",
              prompt: "A textbook says the bridge closed in 1927 and cites the city record. It invents no family. What changed?",
              options: [
                { t: "Nothing. Any mention of 1927 is historical fiction.", ok: false, say: "The textbook is not inventing a private room. It is informing, with a source. That is nonfiction about history, not historical fiction." },
                { t: "The promise. This one claims the record, and it does not invent a kitchen.", ok: true, say: "History-as-nonfiction and historical fiction share a past and not a promise. The textbook cheats if it fabricates the record. The novel cheats if it pretends the invented family is a cited record. Different tests." },
                { t: "It became fantasy, because textbooks are dull.", ok: false, say: "Dull is not a genre test. Ordinary cause plus a source is not fantasy." }
              ]
            },
            {
              kind: "write",
              label: "Frame and rooms",
              minWords: 40,
              prompt: "Read the story. In one paragraph, say what happened to Irena, then separate one detail a city record could check from one detail the story invents. The page cannot grade the paragraph. Check the lines, revise any line you mark unmet, then look at one possible answer.",
              passages: [
                { h: "Saturday on Halsted", t: "In the fall of 1895, Irena was nine and new to Chicago. Her family had a room west of the river. Her mother stitched cuffs until her fingers shone. On Saturdays Irena walked to Hull House, the settlement Jane Addams and Ellen Gates Starr had opened on Halsted Street in 1889, in a house that had belonged to Charles Hull.\n\nThe reading room was warm. A woman showed her how to write her name in English letters, slowly, the I like a fence post. Down the hall, small children sang a counting song. Irena was not in that class. She was there for the books, and because her mother wanted her out of the stitching room for one afternoon.\n\nA boy named Pavel had a kite with a torn cheek. He asked Irena to hold the string while he tied it. She held it. The kite rose as far as the alley and snagged on a wire. Pavel laughed once, then went quiet. “My father made the kite in the old country,” he said. “I told him I would fly it over a street with a name.”\n\nIrena climbed the back fence, which she was not supposed to do, and freed the paper. The cheek tore wider. Pavel did not shout. He wound the string and said, “Now it has a Chicago tear.” They sat on the step and ate bread Irena had brought. She did not tell her mother about the fence.\n\nLater a woman in a dark dress stood with a circle of mothers in the reading room. Irena was too shy to ask her name. The story does not decide whether that woman was Jane Addams. A record can say that Addams lived and worked in the house. It cannot say that this child asked, because this child did not.\n\nNone of that Saturday is in a city ledger. Hull House was real. Halsted Street was real. Jane Addams was a real woman who lived and worked there. Irena, Pavel, the kite, and the torn cheek are this story’s people. A record can show you the house. It cannot show you the bread on the step." }
              ],
              rubric: [
                "You tell what Irena does, including the kite or the fence.",
                "You name something a record could check, such as Hull House or the year.",
                "You name something the story invents, such as Irena or the kite.",
                "You do not treat the invented Saturday as a cited record.",
                "The sentences make one paragraph."
              ],
              reference: "Irena walks to Hull House, helps Pavel free a torn kite, and does not tell her mother about the fence. Hull House on Halsted Street, opened in 1889 by Jane Addams and Ellen Gates Starr, is the kind of fact a record can check. Irena, Pavel, and the kite are invented. The story is historical fiction because the house is borrowed from history and the Saturday is made.",
              okSay: "The house and the founders are the frame. The kite and the fence are the invented rooms. Your paragraph can choose other true details from the story. The page did not grade it."
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Telegraph Runner",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-telegraph-runner",
                  "label": "Narrative · The Telegraph Runner",
                  "type": "narrative",
                  "passage": "In 1890, a message arrived at the railway office just before the afternoon train. The telegraph operator read it twice, then wrote the words on a narrow sheet of paper. The message said that a bridge farther north had been closed after a flood.\n\nTwelve-year-old Ellis was waiting outside with a parcel for the station master. The operator called him in and asked him to carry the notice to the road crew before they reached the bridge. Ellis tucked the paper inside his coat and ran.\n\nAt the first bend, he met a cart moving toward the river road. He waved the driver down and showed him the notice. The cart turned toward town. Ellis kept running until he found the crew. The train was delayed, but the warning reached the people who needed it.",
                  "wordCount": 135,
                  "questions": [
                    {
                      "prompt": "Which detail places this story in a historical setting?",
                      "options": [
                        {
                          "t": "The telegraph operator writes a message on a narrow sheet of paper",
                          "ok": true,
                          "say": "The telegraph office and its message delivery are details of the period shown."
                        },
                        {
                          "t": "Ellis carries a parcel for the station master",
                          "ok": false,
                          "say": "A parcel could be carried in many time periods."
                        },
                        {
                          "t": "The road crew receives a warning about a flood",
                          "ok": false,
                          "say": "The event itself is not unique to the historical period."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Historical fiction (历史小说)", body: "Historical fiction is fiction set in a real past. The frame — dates, public events, places a record could check — is borrowed from history. The private scenes, dialogue, and inner lives are invented or imagined beyond the record. It is not a history article. It is not fantasy unless the story also breaks ordinary cause. It is not a legend, which is a traditional tale a community keeps, not a modern writer’s invented kitchen inside a researched year. A biographical novel is the cousin that invents private scenes in one real person’s life rather than in a public event; the next trail sorts biography, autobiography, and that novel by who holds the pen. Read the frame and the rooms with different amounts of trust." },
          exit: "You can tell a made-up world from a claim about a real one, and a feeling from a fact. You cannot yet say which kind of story you are in when the kind is a life, a traditional tale, a puzzle, or a second meaning."
        }
      ]
    },
    {
      id: "t13",
      stage: 4,
      seed: "You can tell a made-up world from a claim about the real one, and a feeling from a fact. Which kind of story is this, and what would cheat that kind?",
      seedGloss: "世界和感觉已经能分了，这一篇到底是哪一种故事，怎样算骗了这种故事？",
      chips: ["A life told by whom?", "A moral in one line.", "The clue that kills the guess."],
      endTitle: "A kind of story is a set of permissions. Cheating is using a move the set does not allow.",
      nextSeed: "You can sort a story by the job its kind is allowed to do. What changes when the piece is meant to be performed, not narrated?",
      findings: [
        ["01", "Lives", "Biography is someone else’s life, written by another. Autobiography is the writer’s own life. A biographical novel invents scenes."],
        ["02", "Folk and fairy", "A folktale is a traditional story a people pass on. A fairy tale is a traditional wonder story. Fairy tales sit inside folk literature. Not every folktale has magic."],
        ["03", "Legend", "A legend is a traditional story told as if it belongs to a particular past. It is not a measurement and not a modern historical novel."],
        ["04", "Fable", "A fable is short, its figures are simple, often animals acting as people, and it presses one moral the events perform."],
        ["05", "Mystery", "A mystery withholds a cause, pays you in clues, and may distract you. The culprit has to be buildable from the page."],
        ["06", "Allegory", "Allegory keeps a second line of meaning matched across the story. A fable’s printed moral is not the same machine."]
      ],
      steps: [
        {
          id: "t13s1",
          concepts: ["genre-biography", "genre-autobiography"],
          reviewOf: ["genre-biographical-novel"],
          tag: "THE SEED · 01",
          title: "Three ways a life can be told",
          intro: "“It is about a real person” does not say who is speaking, or whether the Tuesday scene was invented.",
          bridgeTitle: "The same life, three promises",
          bridge: "A life story can be told in different ways. A biography is written by someone other than the person whose life is described, using records, interviews, letters, and other evidence. An autobiography is written by the person about their own life. A biographical novel is a work of fiction built around a real person's life; it may invent scenes or dialogue, and it should be presented as a novel rather than a factual record. All three may describe the same person, but they make different promises. Before you trust a scene, ask who wrote it and whether the work claims to be a record or an imagined story.",
          anchor: "Who writes, whose life, and does the book invent the private scene?",
          eyebrow: "PLAY 01 · WHOSE LIFE",
          playTitle: "Which promise is this?",
          playLead: "Do not call every life story a biography.",
          focus: "Autobiography is still about a real life. The writer is the subject.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Three books",
              prompt: "Sort the promises.",
              bins: [
                { id: "bio", label: "Biography" },
                { id: "auto", label: "Autobiography" },
                { id: "novel", label: "Biographical novel" }
              ],
              items: [
                { id: "a", t: "The granddaughter writes Ida’s life from letters and does not invent dialogue.", bin: "bio", wrong: { auto: "The granddaughter is not the subject. Autobiography would be Ida writing her own life.", novel: "This one is refusing to invent the private scene. A biographical novel does the opposite." } },
                { id: "b", t: "Ida writes, “I set the type myself,” about her own life.", bin: "auto", wrong: { bio: "Biography is someone else’s life, written by another person. Here the subject is the writer.", novel: "She is claiming her own life, not an imagined Tuesday." } },
                { id: "c", t: "A novelist invents Ida’s Tuesday thoughts and says the scenes are imagined.", bin: "novel", wrong: { bio: "A biography that invents thoughts and calls them record would be cheating biography. This book admits the imagining. That is a biographical novel.", auto: "Ida did not write this one. The subject is not the author of the book." } }
              ],
              okSay: "Who holds the pen, whose life it is, and whether private scenes are invented: those three questions sort the shelf.",
              hint: "If the writer is the subject, it is not biography. If the Tuesday is imagined on purpose, it is not a straight life record."
            },
            {
              kind: "choice",
              label: "A cheat",
              prompt: "The granddaughter invents Ida’s secret thoughts and still labels the book a biography with no note. What failed?",
              options: [
                { t: "Nothing. Biography may invent anything if the person was real.", ok: false, say: "Then biography and a biographical novel would be the same promise. They are not. Readers trust a biography’s private claims differently." },
                { t: "The biography promise. Invented inner life presented as record breaks that kind.", ok: true, say: "Comparing biography and autobiography includes this honesty test. Autobiography can be wrong about memory, and it is still the subject speaking. A biography that fabricates and hides it cheats. A novel that admits invention does not." },
                { t: "It became fantasy, because thoughts are invisible.", ok: false, say: "Thoughts in ordinary life are not fantasy. The issue is the promise about evidence, not a break in cause." }
              ]
            },
            {
              kind: "write",
              label: "A real life, and a practice voice",
              minWords: 40,
              prompt: "Read both pieces. In one paragraph, tell two facts from the Jemison account that a public record can check, and say how the second piece is a different promise. Do not invent a conversation from launch morning. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "A life on the record", t: "Mae Carol Jemison was born on October 17, 1956, in Decatur, Alabama. She grew up in Chicago. She studied chemical engineering and African and African-American studies at Stanford University, and she earned a medical degree at Cornell University.\n\nShe practiced medicine in Los Angeles. From January 1983 through June 1985 she was the Area Peace Corps Medical Officer for Sierra Leone and Liberia. She looked after the health of Peace Corps volunteers, supervised a pharmacy and a laboratory, and wrote guides for self-care. She also worked on health studies with the National Institutes of Health and the Centers for Disease Control.\n\nNASA selected her in June 1987. From September 12 to September 20, 1992, she flew on the space shuttle Endeavour as a science mission specialist on STS-47, a mission shared by the United States and Japan. She was the first African American woman to travel into space. The crew ran life-science and materials experiments. Jemison was a co-investigator on a bone-cell experiment. NASA’s biographical data records 127 orbits and 190 hours, 30 minutes, and 23 seconds in space. She left NASA in March 1993.\n\nThis page is a biography. Someone else is writing a real person’s life from public records. It does not invent what she said to her family on the morning of the launch. Those words are not in the NASA biography used here." },
                { h: "A practice autobiography, not a real memoir", t: "I am not Mae Jemison, and this paragraph is not her memoir. I am a made voice, so you can hear what an autobiography promises. Call me Irena, grown from the Halsted story.\n\nI remember the kite more clearly than the year. I remember dry bread and a tear in the paper. I may have the fence wrong. Memory does that, and I am still the one speaking about my own life. No one else holds the pen. If I invented a Tuesday I never lived and hid the invention, I would be breaking even this practice promise." }
              ],
              rubric: [
                "You give two checkable facts from the Jemison account, such as a date, a place, or the mission.",
                "You do not add a private conversation the biography does not contain.",
                "You say the second piece is a made first-person voice, not Jemison writing her own life.",
                "You keep the two promises apart.",
                "The sentences make one paragraph."
              ],
              reference: "Jemison was born on October 17, 1956, in Decatur, Alabama, and she flew on Endeavour for STS-47 from September 12 to 20, 1992. Those are facts a public record can check. The biography does not include her family conversation on launch morning, so I will not invent it. The Irena paragraph is a practice autobiography: a made person speaking about her own life. It is not Jemison’s memoir, and it is not a biography written by someone else.",
              okSay: "The dates and the flight are the record. The Irena voice is a different promise, and it says so. Your facts can be others from the same account. The page did not grade the paragraph."
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · Jane Goodall's Field Notes",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-jane-goodall",
                  "label": "Informational · Jane Goodall's Field Notes",
                  "type": "informational",
                  "passage": "Jane Goodall was born in London in 1934. As a child, she was curious about animals and hoped to study them in the wild. In 1960, she began observing chimpanzees in what is now Gombe National Park in Tanzania.\n\nGoodall watched the animals carefully and recorded what they did. She observed chimpanzees making and using tools to reach food. This finding challenged the idea that toolmaking belonged only to humans. She later earned a doctorate in ethology, the study of animal behavior, from the University of Cambridge.\n\nIn 1977, the Jane Goodall Institute was founded to continue work inspired by her research. Her career joined close observation with public efforts to protect animals and their habitats.\n\nSource note: This original summary uses biographical information published by the Jane Goodall Institute.",
                  "wordCount": 130,
                  "questions": [
                    {
                      "prompt": "What made Goodall's observations important to the study of chimpanzees?",
                      "options": [
                        {
                          "t": "She recorded chimpanzees making and using tools",
                          "ok": true,
                          "say": "The passage says this challenged an earlier idea about toolmaking."
                        },
                        {
                          "t": "She trained chimpanzees to write field notes",
                          "ok": false,
                          "say": "The notes were Goodall's records of what she observed."
                        },
                        {
                          "t": "She began her research in London in 1934",
                          "ok": false,
                          "say": "She was born in London in 1934; the chimpanzee research began in 1960 in Tanzania."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Biography and autobiography (传记与自传)", body: "A biography is an account of a real person’s life written by someone else. An autobiography is an account of the writer’s own life. Both claim a real person. A biographical novel, or biographical fiction, uses a real life and invents scenes, dialogue, or thoughts the record does not hold. Compare them by the promise, not by the fact that a life appears. Memory in an autobiography can be shaky and still be autobiography. Hidden invention in a biography is a cheat of that kind." },
          exit: "You can sort lives. A story nobody owns, passed along in a community, is not any of these three."
        },
        {
          id: "t13s2",
          concepts: ["genre-folktale", "genre-fairytale"],
          tag: "GROWTH · 02",
          title: "Passed along is not the same as full of magic",
          intro: "Fairy tales are a kind of traditional story. Traditional stories are the wider set.",
          bridgeTitle: "The turtle who steals the pepper never casts a spell",
          bridge: "A folktale is a traditional story that has been passed from person to person and generation to generation. It may explain a custom, entertain, or show a clever choice. Not every folktale contains magic. A fairy tale is one kind of traditional tale, often with enchantment, magical helpers, spells, or a world where extraordinary events are accepted. So the two terms are related, but they are not identical: fairy tales belong to the wider family of folk stories, while many folktales have no magic at all. Ask how the story was passed along and what kind of events its world allows.",
          anchor: "Traditional and passed on is the wide set. Wonder treated as part of the tale is the fairy-tale set.",
          eyebrow: "PLAY 02 · PASSED ON",
          playTitle: "Which traditional story needs wonder?",
          playLead: "Do not call every animal story a fairy tale. Do not call every fairy tale a modern short story.",
          focus: "An author you can name, writing a new realistic scene, is not passing on a folktale.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "The turtle and the pepper pot, passed on, no magic. What is the best name?",
              options: [
                { t: "A fairy tale, because an animal acts like a person.", ok: false, say: "Animal-as-person can be a fable or a folktale. A fairy tale (童话) is a traditional wonder story: magic, transformation, or the marvelous as part of the tale. This pot has a lid, not a spell." },
                { t: "A folktale: a traditional story passed along, and not every folktale is a fairy tale.", ok: true, say: "Folktale (民间故事) is the wider group. It includes trickster tales and other traditional stories. Fairy tales often sit inside that group. The turtle tale can be folk literature without being a fairy tale." },
                { t: "A biography of a turtle.", ok: false, say: "No real turtle is being documented. A traditional fiction is not a life record." }
              ]
            },
            {
              kind: "choice",
              label: "The spoon",
              prompt: "Long ago, a youngest child breaks a curse when a spoon answers her. The tale is traditional. What else is it?",
              options: [
                { t: "Only a realistic short story by a living author.", ok: false, say: "It is traditional, and a spoon answers. That is not realistic fiction and not one modern author’s private scene presented as new." },
                { t: "A fairy tale, and also folk literature. The wonder is part of the traditional story.", ok: true, say: "You do not have to choose fairy tale or folktale as enemies. A fairy tale is a kind of traditional story that uses wonder. The wider name still applies. The specific name tells you to expect magic as a rule of the tale." },
                { t: "A news article, because “long ago” sounds historical.", ok: false, say: "“Long ago” without a checkable frame, plus a speaking spoon, is the opposite of a news report." }
              ]
            },
            {
              kind: "write",
              label: "A made wonder tale",
              minWords: 40,
              prompt: "This story is new. It is written in the shape of a fairy tale so you can see the shape. It is not a tale a community passed down. In one paragraph, tell what the child gives up and gets back, and say why the wonder is part of the story rather than a joke in one sentence. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Lamp That Would Not Cross", t: "Long ago, in no town a map can name, a child walked into a wood because her street had gone dark. At the first stone a lamp burned with no oil. A spoon in her pocket, which had never spoken at home, said, “If you carry me, I will keep the dark off your feet. Leave your shadow here as the price.”\n\nThe child set her shadow on the stone. It stayed, flat and patient, like a coat. She carried the lamp. The path was bright. Animals moved aside as if light were a person they already knew. When she reached the last stone, the lamp stopped. It would not cross into the fields.\n\n“Give back what is not yours,” the spoon said. The child set the lamp on the stone. Her shadow rose, thin as thread, then as dark as any shadow on a sunny road. The wood let her go. At home the street was still only a street. The spoon was a spoon. She had her shadow, and she had a story she could not prove with a lamp, because the lamp had stayed behind." }
              ],
              rubric: [
                "You tell the trade: shadow for lamp, then the return.",
                "You say the speaking spoon or the staying lamp is treated as a rule of the tale, not as a one-line joke.",
                "You do not claim this tale was collected from a real community.",
                "You do not turn it into a news report.",
                "The sentences make one paragraph."
              ],
              reference: "The child leaves her shadow and carries a lamp that needs no oil, then gives the lamp back and gets the shadow again. The spoon speaks, and the wood treats the light as normal. That wonder runs through the walk, so the shape is a fairy tale’s shape. This telling is new. It is not a folktale a community has passed down, and it is not a report of a real street.",
              okSay: "The trade and the speaking spoon are the wonder. Saying the tale is new keeps the definition honest. The page did not grade the paragraph."
            },
            {
              kind: "write",
              label: "A tale carried across generations",
              minWords: 50,
              prompt: "Read the retelling and its source note. In one paragraph, explain how the repeated bridge encounters build the story, and why the third crossing changes the outcome. Keep the source history separate from the classroom wording. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Three Billy Goats Gruff — a classroom retelling", t: "Three goats lived on a hillside where the grass had grown short. Across a stream stood a green meadow. A narrow bridge was the only easy way to reach it. Under the bridge lived a troll who did not like visitors.\n\nThe youngest goat came first. Trip-trap, trip-trap went the bridge. The troll climbed out and blocked the way.\n\n“I will eat you,” he growled.\n\n“Please wait,” said the little goat. “I am small. My brother is coming, and he is bigger.” The troll thought about the larger meal and let him pass.\n\nSoon the middle goat crossed. Trip-trap, trip-trap. The troll climbed out again.\n\n“I will eat you,” he growled.\n\n“Wait for my older brother,” said the middle goat. “He is bigger than I am.” The troll stepped aside, expecting an even larger meal.\n\nAt last the biggest goat came. The bridge shook under his hooves. Trip-trap, trip-trap. The troll leaped onto the bridge.\n\n“I will eat you,” he shouted.\n\nThe biggest goat did not offer another excuse. He lowered his head and charged. His horns struck the troll, who tumbled off the bridge and into the stream. The troll scrambled out on the far bank and ran into the rocks. He did not return.\n\nThe three goats climbed the hill and ate the fresh grass. The youngest and middle goats had crossed by delaying the troll. The biggest crossed by facing him. The bridge was still narrow, but it was no longer guarded." },
                { h: "Source note", t: "This is a simplified classroom retelling of the Norwegian traditional tale “The Three Billy-Goats Gruff,” collected by Peter Christen Asbjørnsen and Jørgen Moe and translated into English by George Webbe Dasent in Popular Tales from the Norse (1859). The wording here is newly written; it is not a verbatim quotation." }
              ],
              rubric: [
                "You name all three crossings, not only the final fight.",
                "You explain how the first two goats delay the troll and how the third changes the outcome.",
                "You point to the repeated bridge sound or repeated threat as part of the pattern.",
                "You distinguish the traditional source from this classroom retelling.",
                "The sentences make one paragraph."
              ],
              reference: "The youngest and middle goats cross by telling the troll to wait for a bigger goat. The repeated threat makes the third crossing expected, but the biggest goat changes the pattern by charging instead of delaying. The source note identifies a Norwegian tale collected by Asbjørnsen and Moe and translated by Dasent. This classroom wording is a new retelling, not the old translation copied word for word.",
              okSay: "The repeated encounters prepare the third crossing, and the source note tells you what this version is. The page did not grade the paragraph."
            }
          ],
          name: { title: "Folktale and fairy tale (民间故事与童话)", body: "A folktale is a traditional story passed along in a community, not a single modern author’s private invention in the usual way. The group is wide: tricksters, how-something-came-to-be stories, and others. A fairy tale is a traditional wonder story: often an indefinite past, magic or transformation, and a problem solved partly by the marvelous. Fairy tales are part of folk literature. Not every folktale is a fairy tale. An animal that acts like a person is not, by itself, the fairy-tale test. Wonder is." },
          exit: "You can place traditional stories. A tale that claims a particular hero and a particular past, and will not sit still as a measurement, is the next kind."
        },
        {
          id: "t13s3",
          concepts: ["genre-legend"],
          tag: "GROWTH · 03",
          title: "The bell is not the height on the wall",
          intro: "A community can keep a story about its past without that story becoming a record.",
          bridgeTitle: "Someone cites the underwater bell as the measurement of the 1927 flood",
          bridge: "A legend is a traditional story connected to a particular place, person, or event from the past. It may begin with something that could have happened, such as a flood or a journey, then include details that are hard to verify or impossible under ordinary rules. A town may tell a story about a bell ringing underwater while also keeping a real mark showing how high a flood reached. The mark is a measurement; the bell is part of the legend. Do not call the whole story a historical record because it includes a date, or a fairy tale simply because one detail is impossible.",
          anchor: "Ask which contest the text entered: a record, a kept story, or a novel.",
          eyebrow: "PLAY 03 · THE BELL",
          playTitle: "What is the bell story for?",
          playLead: "The town still says a bell rang under the water and the children followed it.",
          focus: "Age does not turn a kept story into a measurement.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Someone cites the bell as the height of the 1927 flood. What went wrong?",
              options: [
                { t: "Nothing. An old story is a record if people repeat it.", ok: false, say: "Repetition keeps a legend. It does not make a measurement. A record would be the kind of mark a wall or a document could contradict." },
                { t: "A legend was asked to do a record’s job. The contests were merged.", ok: true, say: "Legend (传说) is a traditional story tied to a claimed past, place, or hero. You can value it and still refuse it as the height on the wall. It is not historical fiction, which has a modern author inventing private rooms on purpose." },
                { t: "It is autobiography, because the town says “we.”", ok: false, say: "A community’s “we” is not one writer telling their own life. Autobiography has a subject who writes." }
              ]
            },
            {
              kind: "choice",
              label: "Not a novel",
              prompt: "How is the bell story different from a new historical novel about 1927?",
              options: [
                { t: "It is not different. Both are set in the past.", ok: false, say: "The past setting is shared with historical fiction and is not the whole definition. Who made it, and what promise it carries, still differ." },
                { t: "The bell story is a traditional tale the town keeps. The novel is a writer’s invented scenes inside a researched frame.", ok: true, say: "Legend is inherited community story. Historical fiction is an author’s fiction using history. A legend may include the marvelous. A historical novel might too, and then it would be mixing kinds. The bell, as the town tells it, is not one novelist’s preface-noted invention." },
                { t: "The novel is always truer, because it has an author.", ok: false, say: "An author makes the novel’s promise fiction. A named author does not turn invention into a measurement either." }
              ]
            },
            {
              kind: "write",
              label: "Told as if it happened",
              minWords: 40,
              prompt: "This piece is written in the shape of a legend. It is not a tale collected from a real town, and it is not a measurement. In one paragraph, retell what the town claims, and say what you must not cite as a record. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Bell That Walked", t: "The people of West Bend still tell it this way. In the flood year, the creek rose over the west bridge after dark. A bell that had hung in the old school, and that no one had rung since the school moved uphill, sounded once. Then the sound left the building. It walked the lane, door by door, and the houses opened. By morning the bridge was gone. The bell was back on its nail, dry.\n\nNo city book records a sound that walked. The story is kept because the town keeps it. You may repeat it as their legend. You may not point to the walking bell as proof of the water’s height." }
              ],
              rubric: [
                "You retell the bell, the walk, and the morning.",
                "You say the walking sound is not a record you can cite.",
                "You do not call this piece a history article or a historical novel by a named author.",
                "You do not claim the course collected it from a real town.",
                "The sentences make one paragraph."
              ],
              reference: "The town tells that a school bell rang itself, walked the lane, and was dry on its nail after the bridge was gone. That is a legend’s shape: a particular past, told as if it happened, with an event no record can measure. I can retell it as a legend. I cannot cite the walking bell as the height of the flood. This telling was written for the course. It is not a tale collected from a real town.",
              okSay: "The walk is the part that will not sit still as a measurement. Your retelling can be shorter if it keeps that limit. The page did not grade it."
            }
          ],
          name: { title: "Legend (传说)", body: "A legend is a traditional story told as if it happened in a particular past, often about a hero, a place, or a deed. It mixes history-like claims with events that cannot be checked or that leave ordinary cause. It is not a historical record, and age does not make it one. It is not historical fiction: a legend is kept by a community, while historical fiction is a writer’s invented private story inside a frame. You may retell a legend as a legend. You may not cite it as the mark on the wall." },
          exit: "You can refuse a kept story as a measurement. A short animal tale with a stated lesson is a tighter machine than a legend, and it is not trying to be history at all."
        },
        {
          id: "t13s4",
          concepts: ["genre-fable"],
          tag: "GROWTH · 04",
          title: "The fox is not a case study, and the last line is the load",
          intro: "The animals are the carrier. The moral is the point.",
          bridgeTitle: "A report on birds would grade the wrong contest",
          bridge: "A fable is a short story built to make a point about human behavior. Animals may speak and act like people, or the characters may be human. The events are usually simple and lead toward a lesson. In the story of the fox and the crow, the fox uses praise to make the crow open its beak and drop the cheese. The final lesson connects that event to the danger of believing flattery. A fable is not a science report about foxes or birds. Ask what human behavior the story shows and whether the lesson is supported by what happens.",
          anchor: "One fault, simple figures, a lesson the events perform. Often the lesson is stated.",
          eyebrow: "PLAY 04 · THE STATED LESSON",
          playTitle: "What is this text for?",
          playLead: "The fox eats the cheese. The last line names the fault.",
          focus: "A moral the events do not perform is a caption, not a fable’s lesson.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is this text?",
              options: [
                { t: "A mystery about who stole the cheese.", ok: false, say: "The cause is shown as it happens. Nothing is withheld for you to solve. The last line is a lesson, which a mystery does not require." },
                { t: "A fable: one human fault, carried by a simple animal figure, with a matching moral.", ok: true, say: "Fable (寓言) is short. Figures are usually simple, often animals acting as people. The point is one moral the events perform, frequently stated at the end. The fox is not a multidimensional character study." },
                { t: "A science note: crows drop food when they vocalize.", ok: false, say: "The text is not claiming bird facts. You graded the fox in biology. That is the wrong contest, the way the bell was the wrong measurement." }
              ]
            },
            {
              kind: "choice",
              label: "A moral that does not fit",
              prompt: "The events stay the same. Someone captions it, “Always share your food.” Does the fable support that moral?",
              options: [
                { t: "Yes. Any helpful sentence can caption an animal story.", ok: false, say: "The events show flattery and a loss, not sharing. A moral the events do not perform is not this fable’s lesson. You would be pasting a command the story did not pay." },
                { t: "No. The events perform a lesson about living on praise, not about sharing.", ok: true, say: "The moral has to match. This is the same discipline as theme: the turn pays a sentence, or it does not. A fable is stricter because it usually aims at one lesson and says so." },
                { t: "It becomes a fairy tale, because the caption is nice.", ok: false, say: "Niceness is not wonder. No spell entered. You changed a moral, not the world’s rules." }
              ]
            },
            {
              kind: "write",
              label: "The lesson the events pay",
              minWords: 40,
              prompt: "Read the fable. In one paragraph, tell what happens and state the moral the events actually pay. Do not paste a nicer moral the story does not perform. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Moth and the Lantern", t: "A moth told the other insects that fire was only a bright door. “I will live in it,” the moth said, “and come out famous.” The lantern did not argue. It burned the way lanterns burn. The moth flew in. The light closed around it. The other insects waited. The moth did not come out.\n\nMoral: Saying you are safe inside a danger does not make the danger a door." }
              ],
              rubric: [
                "You tell the boast and the flight into the lantern.",
                "Your moral matches that loss, not a different lesson such as sharing.",
                "You keep the moth and the lantern simple. You do not add a long change of heart.",
                "You do not call this a biology report.",
                "The sentences make one paragraph."
              ],
              reference: "The moth boasts that fire is only a door and flies into the lantern. It does not come out. The moral is that calling a danger safe does not make it safe. A moral about sharing would not fit, because nobody shares and nobody is saved. The moth stays one kind of boaster on purpose. That is the fable.",
              okSay: "The boast and the loss pay one lesson. A kinder caption would be a different story. The page did not grade the paragraph."
            }
          ],
          name: { title: "Fable (寓言)", body: "A fable is a short story that walks one human fault or lesson on simple figures, very often animals or objects acting as people, and states or clearly presses one moral that matches the events. The characters are usually one-dimensional on purpose. A fable is not a biology report, not a mystery, and not a novel that happens to include a fox. If you add a long backstory and a change of heart, you have left the form. If the moral does not match the events, it is a caption, not the fable’s lesson." },
          exit: "You can see a lesson that is shown and stated. A story that hides who did it, and dares you to build the answer from clues, is using a different permission."
        },
        {
          id: "t13s5",
          concepts: ["genre-mystery"],
          tag: "GROWTH · 05",
          title: "The ribbon was his, and the far bank killed that guess",
          intro: "Preference is not a solution. A distraction is part of the form.",
          bridgeTitle: "You prefer the quieter boy. The page has his alibi.",
          bridge: "A mystery gives the reader a question to solve, often about who did something or how an event happened. The writer places clues before the answer. Some clues point toward the solution; others may distract us. A fair mystery lets the evidence decide. If a blue ribbon belongs to a boy but another clue shows he was across the river at the time, the alibi matters more than our suspicion. Do not choose a culprit because a character seems interesting or because the ending would be exciting. Keep a list of what is known, what is only possible, and what a new clue rules out.",
          anchor: "A clue that contradicts your person kills the person. The distraction is the clue that tempts you.",
          eyebrow: "PLAY 05 · THE CLUE THAT KILLS",
          playTitle: "Who can still be the one who carried it?",
          playLead: "Culprit means the one responsible. Distraction means the tempting wrong trail.",
          focus: "A solution that needs a fact never on the page has not solved it.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Who can still be the carrier?",
              options: [
                { t: "The boy. The ribbon is his, and ribbons matter.", ok: false, say: "The far bank kills him for that hour. Ownership was the tempting clue. That temptation is the distraction (干扰线索), not the solution." },
                { t: "The sister. His alibi removes him, and the mud fits her shoes.", ok: true, say: "The culprit (肇事者) has to survive the clues. The sister still fits. You did not need her to be the person you liked. A mystery (推理故事) hides the cause and lets a contradictory clue kill a guess." },
                { t: "A stranger the text has never mentioned. More interesting.", ok: false, say: "A person the page never made available is not a fair culprit. The form promises that the solution is buildable from what is on the page." }
              ]
            },
            {
              kind: "choice",
              label: "What would cheat",
              prompt: "The last page says a stranger did it, and no earlier clue mentioned them. What broke?",
              options: [
                { t: "Nothing. Endings may introduce whatever they like.", ok: false, say: "Then the middle’s clues were decoration. The mystery set exists so that is not allowed." },
                { t: "The fair-play rule. A culprit from outside the clues cheats the form.", ok: true, say: "Withholding is allowed. A distraction is allowed. A solution the reader could not build from given clues is the cheat. That is the genre test, the same kind of test you used on biography’s promise." },
                { t: "It became a fable, because someone was guilty.", ok: false, say: "Guilt is not a moral stated for animals. The form was a hidden cause. Do not rename it because it ended." }
              ]
            },
            {
              kind: "write",
              label: "A fair solution",
              minWords: 40,
              prompt: "Read the mystery. In one paragraph, name who moved the cup and the clues that still fit that person. Name one tempting clue that does not survive. Do not bring in a stranger the story never made available. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Left Shoe", t: "The blue cup left the classroom shelf between noon and one. The lost-and-found bin always holds old gym towels, so a gym towel in the bin does not tell you who walked in today.\n\nThe office sign-in, written in ink, shows Rosa from 12:05 to 12:20. A second line, in pencil, puts Mina in the room from 12:22 to 12:40. The clerk says she did not write the pencil line. Mina’s library book is stamped 12:10 to 12:50. The library is across the building. She could not be in both places.\n\nAt 1:10 the cup was in the bin, and a wet print of a small left shoe was on the lid. Rosa’s left shoe had a pale mud star. It had rained at lunch. Mina’s shoes were dry. Mr. Pell, the janitor, wears wide black shoes. His bucket was still in the hall. He had not signed into the room.\n\nRosa said she had gone in for a ruler. At two o’clock the ruler was in her own bag. She had not needed to enter the room for it.\n\nA fresh chip of blue glaze lay on the floor by the shelf, on the side where Rosa had stood. Mina’s table, nearer the window, had no chip. The cup in the bin had a new nick on that same blue edge. Whoever moved it had set it down hard enough to break a flake, and the flake had not been carried across the room." }
              ],
              rubric: [
                "You name one person the clues still allow.",
                "You point to at least two clues that fit that person.",
                "You say which clue is a distraction and why it fails.",
                "You do not add a culprit the page never made available.",
                "The sentences make one paragraph."
              ],
              reference: "Rosa moved the cup. She was in the room in ink, her left shoe matches the wet print, and the ruler she claimed to need was already in her bag. Mina’s pencil sign-in is the distraction. The library stamp keeps her across the building, and her shoes were dry. The gym towel is not a clue, because the bin always holds those towels. A stranger is not a fair answer.",
              okSay: "The ink line, the left shoe, and the ruler are the fair path. The pencil line does not survive the library stamp. The page did not grade the paragraph."
            }
          ],
          name: { title: "Mystery (推理故事)", body: "A mystery is a narrative that withholds a cause, usually a wrong act, and gives clues before the solution. The culprit is the one responsible. A distraction is a tempting false lead. The form is fair when a careful reader could build the solution from clues already on the page, and when a contradictory clue is allowed to kill a guess. A solution from outside the clues cheats it. Predicting the ending is part of reading a mystery, and the prediction has to be able to lose to a clue." },
          exit: "You can play fair with a hidden cause. A story whose people and places keep matching a second meaning, with no detective and no stated moral, is still unfiled."
        },
        {
          id: "t13s6",
          concepts: ["genre-allegory"],
          tag: "GROWTH · 06",
          title: "The matches do not stop, and nobody prints the moral",
          intro: "One metaphor is a sentence. An allegory is a second story that keeps matching.",
          bridgeTitle: "A useful name gets him through the gate, and the friend who knew the true name does not recognize him",
          bridge: "An allegory is a story in which characters, events, or objects carry a second, sustained meaning alongside the literal story. A traveler may seek a name that lets him pass through a gate, while the repeated choices also invite us to think about identity and belonging. The second meaning must connect to details throughout the work. It is not enough to decide that a gate represents the economy or that every blue object represents sadness. Test the interpretation: Can you match several parts of the story to the idea? Does the match help explain the events? If the connection comes only from your imagination, it is not yet supported.",
          anchor: "The surface has to work as a surface. The second line has to be matched from the text, and it has to be able to lose.",
          eyebrow: "PLAY 06 · THE SECOND LINE",
          playTitle: "What is running under the gate?",
          playLead: "Do not add a line the telling never pays.",
          focus: "A fable states a lesson. An allegory sustains a correspondence.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "What do you have in the gate story?",
              options: [
                { t: "A fable about travel safety, even without a last line.", ok: false, say: "Travel safety is not what the names keep matching. A fable’s lesson has to be the lesson the events perform. This surface is doing a different second job." },
                { t: "A surface story about a gate, and a second line about the name a life will accept.", ok: true, say: "Allegory (讽喻) is a story whose people, places, and events keep standing for a second set of meanings. The surface still has to be followable. The matches continue past a single metaphor." },
                { t: "A mystery about who built the gate.", ok: false, say: "The builder is not the puzzle. Nothing is withheld as a culprit. The correspondences are the point." }
              ]
            },
            {
              kind: "choice",
              label: "A line you brought",
              prompt: "You decide the gate is also the national budget. Money is never mentioned. What fails?",
              options: [
                { t: "Nothing. Second stories may be about whatever you care about.", ok: false, say: "Then allegory could not lose, and any topic you like would be “in” the story. That is application pretending to be structure." },
                { t: "The matches are not on the page. That line was not paid, so it is not the allegory.", ok: true, say: "Zero mentions and zero structural matches is zero evidence. The teaching aid — keep matching, or do not claim the second line — is a test, not the definition “there must be exactly three matches.” The definition is a sustained correspondence. This budget line does not have one." },
                { t: "It becomes a fable the moment you care.", ok: false, say: "Caring does not add a stated moral or turn the traveler into a one-trait animal. Kinds do not flip because of your mood." }
              ]
            },
            {
              kind: "write",
              label: "The second line",
              minWords: 40,
              prompt: "Read the story as a story first. Then, in one paragraph, give the second line it keeps matching, and point to three pairs from the text. Do not bring in a topic the page never spends, such as a budget. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Wide Gate", t: "A traveler came to two gates. The narrow one asked for her own name. The road beyond it was steep and hers. The wide one asked only for a useful name, any name that would fit the lock. She gave her sister’s name, because her sister was known in that town. The wide gate opened. The road was smooth. At every mile a toll booth asked again for the sister’s name, and the price went up.\n\nOn the third day she walked back. The narrow gate still wanted her own name. She gave it. The steep road did not charge her for someone else’s life. The wide gate stood open behind her, still willing, still expensive." }
              ],
              rubric: [
                "You can follow the surface: two gates, a borrowed name, a toll, a return.",
                "You state a second meaning the story keeps using.",
                "You match at least three things, such as name, gate, and toll.",
                "You do not add a topic the story never mentions.",
                "The sentences make one paragraph."
              ],
              reference: "On the surface she chooses a wide gate with her sister’s name and pays more at every toll, then returns and gives her own name to the narrow gate. The second line is about living under a borrowed identity. Her name matches the steep road that stays hers. The sister’s name matches the easy gate. The rising toll matches the cost of keeping the borrow. A budget is not in the story, so it is not the allegory.",
              okSay: "Three matches that the text keeps using are enough to show the second line. Your wording of that line can differ if the pairs stay on the page. The page did not grade the paragraph."
            }
          ],
          name: { title: "Allegory (讽喻)", body: "An allegory is a story that works as a surface story and, at the same time, has a second line of meaning: characters, events, and settings stand for ideas or for another story, and the matches continue through the work. It is longer than one metaphor. It is less willing than a fable to print a single moral and stop. A fable can feel allegorical, and the forms are not identical: the fable’s aim is one performed lesson, often stated; the allegory’s aim is the sustained correspondence. If you cannot keep matching the second line from the text, the second line is a topic you brought. “Count to three matches” is only a teaching aid, not the definition." },
          exit: "You can sort a story by the job its kind is allowed to do. You have not yet read a piece that is meant to be performed, where a narrator is no longer the one managing the wall."
        }
      ]
    },
    {
      id: "t14",
      stage: 4,
      seed: "You can sort a story by the job its kind is allowed to do. What changes when the piece is meant to be performed, not narrated?",
      seedGloss: "故事种类能分了，可如果这篇文章是写来演的，而不是讲的，什么变了？",
      chips: ["The cast is not the narrator.", "Italics are not a line she says.", "A scene can change without a new act."],
      endTitle: "A play shows. It does not have a narrator leaning in to manage the wall.",
      nextSeed: "You can read a scene on the page or on a stage. What is a word doing when its ordinary meaning cannot be what happened?",
      findings: [
        ["01", "Cast, dialogue, directions", "The cast lists who performs. Dialogue is what they say. Stage directions are what the audience sees or how a line is played, and they are not spoken as dialogue."],
        ["02", "Act and scene", "An act is a major division. A scene is a smaller unit, often one place and time. A one-scene play is still a play."],
        ["03", "Play and story", "In a play you learn the wall from what is shown and said. There is no narrator sentence quietly reporting her thought unless the script gives you a way to hear it."]
      ],
      steps: [
        {
          id: "t14s1",
          concepts: ["genre-drama", "stage-directions"],
          tag: "THE SEED · 01",
          title: "The italics were never her line",
          intro: "A story can say “she whispered.” A play has to decide who speaks that, and who only does it.",
          bridgeTitle: "If the actor says the stage direction, the kitchen gains a narrator it does not have",
          bridge: "A play is written to be performed. It usually names the characters, gives their spoken lines, and includes stage directions. The character list tells who appears in the play. Dialogue is what the characters say aloud. Stage directions tell actors or directors what can be seen or heard, such as “Nell does not look at him” or “The door closes.” Those directions are not spoken unless the script specifically says so. When you read a script, keep the writer's instructions separate from the characters' words. Ask: Who says this line, and could the audience hear it as dialogue?",
          anchor: "Dialogue is heard as speech. A stage direction is seen, or used by the actor, and not said as the character’s line.",
          eyebrow: "PLAY 01 · THE SCRIPT",
          playTitle: "Who is allowed to say it?",
          playLead: "Cast: NELL, CAL. Nell: It was me. (She sets the cup down. She does not look at him.)",
          focus: "The parentheses are doing a different job from the words before them.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Read the scene. What should an actor playing Nell say aloud from the confession moment?",
              lines: [
                "CAST",
                "NELL",
                "CAL",
                "",
                "The kitchen. Evening. A cracked cup is on the table. Rain at the window.",
                "",
                "NELL: I was going to leave it.",
                "CAL: Leave what?",
                "NELL: The blame. On you.",
                "(She puts her hand on the cup. She does not pick it up.)",
                "CAL: I said I was sorry.",
                "NELL: You were sorry for a thing you did not do.",
                "(A dog barks outside. Neither of them goes to the door.)",
                "NELL: It was me.",
                "(She sets the cup down. She does not look at him.)",
                "CAL: Then I am not the one who cracked it.",
                "NELL: No. You are not.",
                "(They stand. The lamp flickers. Cal reaches for the towel.)"
              ],
              options: [
                { t: "“It was me. She sets the cup down. She does not look at him.”", ok: false, say: "The second half is a stage direction (舞台指示). It tells the action. It is not dialogue (对白). Saying it makes Nell narrate herself, which this script does not ask." },
                { t: "“It was me.” The cup and the look are done, not said.", ok: true, say: "Dialogue is the spoken line. The direction is the action or the manner. Drama (戏剧) is written to be performed, so the page splits what is said from what is shown." },
                { t: "Nothing. Plays have no words.", ok: false, say: "The line is the point of the confession. Refusing all speech erases the play." }
              ]
            },
            {
              kind: "choice",
              label: "The cast",
              prompt: "The cast lists NELL and CAL. A neighbor walks on in your imagination. What is the accurate limit?",
              options: [
                { t: "The cast is a suggestion. Any person may enter.", ok: false, say: "The cast (角色表) is the set of roles the play has. Adding a neighbor rewrites the script. You may imagine the audience. You may not add a speaking part the cast does not contain." },
                { t: "Only Nell and Cal are roles in this play. A neighbor is not available as a performer here.", ok: true, say: "The cast tells you who can be on stage. It is not a narrator, and it is not a theme. It is the list that makes the performance possible." },
                { t: "The cast is the theme of the play.", ok: false, say: "A list of names is not an idea about life. You collapsed a drama term into a literature term you already know." }
              ]
            }
          ],
          name: { title: "Drama: cast, dialogue, stage directions (戏剧)", body: "A play, or drama, is written to be performed. The cast is the list of characters. Dialogue is what those characters say. Stage directions tell action, movement, or how a line is delivered. Directions are not dialogue. They are usually marked off, often in italics or parentheses. There is no narrator paragraph managing the scene in the way a story has, unless the script creates a narrator role on purpose. Read directions as what you would see. Read dialogue as what you would hear." },
          exit: "You can split speech from action on the page. A play can still change place, and the change has a unit smaller than the whole evening."
        },
        {
          id: "t14s2",
          concepts: ["act-scene", "cast"],
          tag: "GROWTH · 02",
          title: "The kitchen went dark, and it was not a new play",
          intro: "Division is part of the form. It is not a new genre.",
          bridgeTitle: "Act II would be a major break. A new scene can be the next morning in the same play.",
          bridge: "A longer play may be divided into acts and scenes. An act is a major section of the play. A scene is a smaller section, often marked by a change in place, time, or the people present. A new scene does not necessarily mean a new play or a new act. For example, Scene 2 may move to the same kitchen the next morning. The characters and larger conflict continue, even though the scene has changed. Some plays have several acts; some are short and use only one scene. Read the labels the playwright provides instead of forcing every play into the same number of parts.",
          anchor: "An act is a major part. A scene is a smaller part. Count only the breaks the script marks.",
          eyebrow: "PLAY 02 · THE BREAK",
          playTitle: "What changed at the top of the next unit?",
          playLead: "Scene 1 ends when Cal leaves the kitchen. Scene 2 is labeled “The kitchen, the next morning.”",
          focus: "A label is evidence. Do not invent Act V.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is Scene 2 in relation to Scene 1?",
              options: [
                { t: "A new play, because time passed.", ok: false, say: "Time passed inside one play. A scene (场) is a smaller unit, often a change of time or place. The cast can return." },
                { t: "A new scene of the same play: same kitchen, later time, continuing situation.", ok: true, say: "You read the label. The scene changed. Nothing required a new act (幕), which would be a major division, often a larger break in the evening." },
                { t: "Author intrusion, because a label appeared.", ok: false, say: "A scene label is a structure mark, like a chapter title. It is not the voice turning to judge Nell." }
              ]
            },
            {
              kind: "choice",
              label: "A one-scene play",
              prompt: "A script is only the confession, with no act number. Is it still drama?",
              options: [
                { t: "No. A play must have at least three acts.", ok: false, say: "That rule would throw out short plays. The form is performance: cast, dialogue, directions. One scene is enough." },
                { t: "Yes. A one-scene play is still a play. Do not invent the missing acts.", ok: true, say: "Same discipline as the five-stage plot tool. Acts and scenes are available divisions. Use the ones the script has. A single scene can hold a full action." },
                { t: "It became a novel, because it is short.", ok: false, say: "Length does not add a narrator. If it is still dialogue and directions, it is still a script." }
              ]
            },
            {
              kind: "oral",
              label: "Read a scene aloud",
              prompt: "Read the scene aloud twice, lines and directions. Say the directions in your own checking voice, not as if the character speaks them. The timer only checks that you stayed at least thirty-five seconds each time. It does not grade the performance.",
              passage: "Scene 2. The library desk, the next afternoon.\n\nROSA: I turned the board around.\nMINA: I heard.\nROSA: The numbers were yours.\nMINA: Then they stay mine.\n(Rosa sets a blank sheet on the desk. She does not look at the old graph.)\nROSA: I bought a timer. The new line is crooked.\nMINA: Crooked is still a line you timed.\n(Mina slides a pencil across. She does not smile.)\nMINA: Write your name on the blank one only.\nROSA: I will.",
              minSeconds: 35,
              repeats: 2,
              checks: [
                { id: "words", prompt: "I read both speakers and did not skip the crooked line." },
                { id: "pause", prompt: "I did not speak the parentheses as if Rosa were saying them." },
                { id: "stress", prompt: "I let the two voices sound different. I did not give every word the same push." }
              ],
              question: {
                prompt: "What can an audience see or hear that a narrator does not explain?",
                options: [
                  { t: "Rosa has a blank sheet, Mina will not smile, and the old numbers stay Mina’s.", ok: true, say: "Those are on the stage: a prop, a direction, and a line. The page can check this. It cannot grade how you sounded." },
                  { t: "Rosa’s private shame, in a sentence the script never gives.", ok: false, say: "No narrator reports a feeling. You would be writing the inside the scene does not speak." },
                  { t: "That this is a new play, because a day has passed.", ok: false, say: "The heading says Scene 2, the next afternoon. Time passed inside one play. It is not a new play." }
                ]
              },
              limit: {
                prompt: "What did the page measure?",
                options: [
                  { t: "Whether I acted well.", ok: false, say: "The page did not see you. A listener could. The timer cannot." },
                  { t: "That I answered from the scene, and that I spent at least thirty-five seconds twice. Not the performance.", ok: true, say: "That is the limit. Reading aloud here is practice, not a scored play." }
                ]
              },
              okSay: "You read the scene twice and stayed with what an audience could get. The page did not grade the voices."
            }
          ],
          name: { title: "Act and scene (幕与场)", body: "The cast is the list of roles who may return when the stage changes. An act is a major division of a play. A scene is a smaller division, often one place and one stretch of time. A scene can change without a new act. A play can be one scene long. Read the script’s labels. Do not invent acts so that the play matches a pattern you prefer. Understanding a scene includes saying what changed: place, time, or who is on stage." },
          exit: "You can see the units. You still learn a play differently from a story, because nobody is narrating the inside of her head unless the script shows it."
        },
        {
          id: "t14s3",
          concepts: ["play-knowledge"],
          reviewOf: ["pov-first", "internal-monologue", "genre-drama"],
          tag: "GROWTH · 03",
          title: "Nobody reported the thought, so you do not have it",
          intro: "The wall in a play is built from what is shown and said.",
          bridgeTitle: "In the story, “she thought” gave you the hope. The script never does.",
          bridge: "A play usually shows what characters say and do. It does not automatically give us their private thoughts. In prose, a narrator might write, “She hoped he would understand.” In a script, we may see only that Nell almost speaks, then stops. We can infer that she is uncertain, but we cannot claim to know the exact words of her thought. A character can reveal private thinking through a soliloquy—a speech spoken aloud while alone—or through another clearly marked device. Unless the script gives us that speech, separate what the audience sees from what you infer about the character's mind.",
          anchor: "In drama, evidence is what an audience could see or hear. Do not paste a narrator’s inside view onto a script that has none.",
          eyebrow: "PLAY 03 · WHAT THE AUDIENCE GETS",
          playTitle: "What are you allowed to claim she hopes?",
          playLead: "Nell: Awful rain. (She almost speaks again. She stops.) Neighbor: Wet enough.",
          focus: "“Almost” is evidence. The exact sentence in her head is not on this page.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "What can you support from this script alone?",
              options: [
                { t: "She hopes she can tell him and still keep the door. The story version said so.", ok: false, say: "That sentence is not in the script. Bringing it from a different genre’s version cheats the play’s evidence. The audience never heard it." },
                { t: "She almost says something more, and she does not. The exact hope is not stated.", ok: true, say: "You can infer that something unsaid is pressing. You cannot quote a thought the script never wrote. Point of view in drama is built from speech, action, and what is withheld." },
                { t: "The neighbor knows her hope, because he is on stage.", ok: false, say: "He answers about the rain. Being on stage is not mind-reading. The wall remains between his ears and her unsaid line." }
              ]
            },
            {
              kind: "choice",
              label: "A soliloquy",
              prompt: "The neighbor leaves. Nell, alone: “I could tell him and still keep the door.” What changed?",
              options: [
                { t: "Nothing. Alone-speech is still a stage direction.", ok: false, say: "It is a line. She says it. A soliloquy is spoken, so the audience hears it. It is not a silent direction." },
                { t: "Now the hope is spoken evidence. The audience hears it. The neighbor, who left, does not.", ok: true, say: "The script chose to let you hear it. That is closer to interior monologue’s information, but it is performed speech. The absent neighbor still does not hear it. Drama can give you the inside by letting a character speak it aloud." },
                { t: "It becomes narration by the author, so the play is over.", ok: false, say: "Nell is still the one speaking. The author wrote the line. The voice on stage is the character. You do not retire the play because a person is briefly alone." }
              ]
            }
          ],
          name: { title: "What a play lets you know", body: "In a story, a narrator can report a thought. In a play, you usually know what an audience could see or hear: dialogue, action in the directions, and silence. Do not import thoughts from a narrator the script does not have. A soliloquy is a speech given aloud, often alone, so the audience hears what other characters may not. Inference is still allowed. Quoting a sentence that was never written is not. The wall test remains: who on stage could know this, and did the audience get it from the script?" },
          exit: "You can read a scene on the page or on a stage. A word can still show up doing a job its ordinary meaning cannot do, and none of the genre names will explain that sentence."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
