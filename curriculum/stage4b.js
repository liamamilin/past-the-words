/* Stage 4b — Character, setting, plot as a tool. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t10",
      stage: 4,
      seed: "You can tell the author, the narrator, and a character apart, and you can test what the voice can know. Who is the story about, and what is the place doing?",
      seedGloss: "声音已经分清了，这个故事到底是谁的，这个地方又在干什么？",
      chips: ["The cost lands on her.", "One adjective cannot hold both acts.", "Delete the bridge and the choice dies."],
      endTitle: "A person and a place earn their names by the work they do.",
      nextSeed: "You can name when and where, and say whether that setting changes the events. Which events organize the story, and which shape should you refuse to force?",
      findings: [
        ["01", "Protagonist", "The protagonist is the central character, or one of them, around whom the main events are organized. They may drive events or be pushed by them. Admirable, successful, and loudest are not the test."],
        ["02", "Secondary", "A secondary character can supply pressure, help, information, or contrast. The difference is structural position, not importance or moral worth."],
        ["03", "Dimensions", "One-dimensional is one trait doing a job. Multidimensional is more than one trait, and they can conflict. Neither is an insult by itself."],
        ["04", "Characterization", "You learn a person from acts, speech, thoughts, others’ reactions, and what the narrator states."],
        ["05", "Development", "Development is a change the events pay for. Layers without change are not development."],
        ["06", "Setting", "Setting is the time, the place, and the conditions that come with them. Saying what it does is a further question. It need not drive the plot."]
      ],
      steps: [
        {
          id: "t10s1",
          concepts: ["protagonist", "main-character"],
          tag: "THE SEED · 01",
          title: "The loudest person was not the one the turn belonged to",
          intro: "You can list every name and still not know whose story you are in.",
          bridgeTitle: "The neighbor fills the doorway, and the cost lands on Nell",
          bridge: "The protagonist is the central character in a story—the person whose experience or choices organize the main events. The loudest character is not automatically the protagonist. In this scene, the neighbor talks and blocks the doorway, but the important decision belongs to Nell: whether she will tell Cal the truth. The cost of that decision falls on her. To find the protagonist, ask whose problem or choice the story keeps following. Do not choose by counting dialogue, choosing the nicest person, or picking the character who wins.",
          anchor: "Whose experience, choices, or actions stand at the center of the main events?",
          eyebrow: "PLAY 01 · THE COST",
          playTitle: "Who is the story following?",
          playLead: "Nell is deciding whether to confess. The neighbor blocks the door and talks about rain. Cal waits at the table.",
          focus: "Noise is not the test. Neither is being right.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Who is the protagonist of this scene?",
              options: [
                { t: "The neighbor. He has the doorway and the most noise.", ok: false, say: "He applies pressure. The main events are Nell’s decision, not his noise. Loud is not protagonist (主角)." },
                { t: "Nell. In this story the events are organized around her choice, and the cost lands on her.", ok: true, say: "In this story her want, to hide or to tell, does drive the scene, and she bears the cost. That is a clue here, not the definition. The protagonist is the central character around whom the main events are organized. Main character (主要人物) usually names that same role. She does not have to be the kindest person in the room." },
                { t: "Cal, because someone should be the hero, and he is quiet.", ok: false, say: "Quiet is not a crown, and neither is being the hero you prefer. In this scene the events are organized around Nell’s decision, not around Cal." }
              ]
            },
            {
              kind: "choice",
              label: "A story that does not admire her",
              prompt: "Nell lies for the whole story, gets what she wants, and never pays. Can she still be the protagonist?",
              options: [
                { t: "No. A protagonist must be admirable, or must fail and pay.", ok: false, say: "Admirable and successful are judgments. The protagonist is the person the main events are organized around. A selfish central character who gets away with it is still the protagonist." },
                { t: "Yes. The events are still organized around her, even if you think she is wrong and she never pays.", ok: true, say: "Keep role and judgment apart. Protagonist is the structural place. In this version her want does drive the events. That clue is not a requirement that every protagonist succeed, suffer, or be good." }
              ]
            },
            {
              kind: "choice",
              label: "Pushed into the events",
              prompt: "A flood takes a boy’s boat. He did not choose the water. The story stays with what happens to him and how he responds. His sister on the bank has more lines and tells him what to do. Who is the protagonist?",
              options: [
                { t: "The sister. She talks more, and she is the one giving directions.", ok: false, say: "More lines and more instructions are pressure and information. They do not move the center. The main events are organized around the boy in the boat." },
                { t: "The boy. The flood pushed him, and the story is organized around his experience and his response.", ok: true, say: "A protagonist may drive events through goals or choices, or be pushed into them by circumstances and respond. He had no want that started the flood. The center is still his. A want that drives the plot is a clue in some stories, including Nell’s. It is not a necessary condition." },
                { t: "Nobody. Without a want that starts the trouble, there is no protagonist.", ok: false, say: "That rule would erase people the story follows because something happened to them. The structural place does not require them to have caused the events." }
              ]
            }
          ],
          name: { title: "Protagonist (主角) and main character (主要人物)", body: "The protagonist is the central character, or one of the central characters, around whom the main events are organized. They may drive events through their goals or choices, or be pushed into events by circumstances and respond to them. They do not have to be admirable, successful, or the loudest character. In most Grade 5 stories, “main character” names the same role. A want that drives the plot, and the cost a person bears, can be clues in a particular story. In Nell’s scene both clues point to her. They are not the definition. 主角是故事中占据中心位置的人物，主要事件围绕其经历、选择或行动组织起来。主角可以主动推动事件，也可以被事件推动，并对发生的事情作出回应。主角不一定是好人、不一定成功，也不一定是最活跃或话最多的人。" },
          exit: "You can find the center. Other people are in the room, and “not the protagonist” is not the same as “useless.”"
        },
        {
          id: "t10s2",
          concepts: ["secondary"],
          tag: "GROWTH · 02",
          title: "Delete him and you lose the pressure, not the person who decides",
          intro: "A secondary character can matter and still not own the turn.",
          bridgeTitle: "The neighbor is the reason the confession is hard, and the confession is still hers",
          bridge: "A secondary character helps shape the story but is not at its center. The neighbor makes Nell's confession harder by creating pressure. If we remove him, Nell may still need to tell Cal, but the decision becomes easier. If we remove Nell, there is no confession for the story to follow. That is a useful test: what changes if this character is removed? A secondary character can be memorable, important, or powerful. “Secondary” describes the character's role in the story, not the character's worth.",
          anchor: "Delete them. If you lose pressure, help, information, or contrast, they were working. If you lose the person the events are organized around, you deleted the protagonist.",
          eyebrow: "PLAY 02 · PRESSURE",
          playTitle: "What does the neighbor supply?",
          playLead: "He blocks the door, talks, and leaves. Nell still has to face Cal.",
          focus: "Help and pressure are both real jobs.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the neighbor in this scene?",
              options: [
                { t: "The protagonist, because the scene feels different while he is there.", ok: false, say: "Feeling different is the pressure. Pressure is what a secondary character can supply. In this scene the main events are organized around Nell’s decision. His noise does not move that center." },
                { t: "A secondary character. He supplies pressure, and the events are still organized around Nell.", ok: true, say: "Secondary character (次要人物) means a character who is not the structural center. They may supply pressure, help, information, or a contrast. Delete them and the protagonist’s story can still be told, though it may get easier or thinner. Memorable is not the same as central." },
                { t: "Not a character, because he is not the main one.", ok: false, say: "He speaks and acts. He is a character. “Secondary” is a role, not a way of saying he does not exist." }
              ]
            },
            {
              kind: "choice",
              label: "A helper",
              prompt: "Priya slips Nell the forty cents for the library fine, then leaves the story. What is Priya?",
              options: [
                { t: "The protagonist, because money solves things.", ok: false, say: "She helped. The events are organized around Nell’s blocked card and Nell’s choice. Priya supplied a means. Help does not move the center, and neither does being useful." },
                { t: "A secondary character who supplies help.", ok: true, say: "Help is as real a secondary job as pressure. The term is not an insult and not a prize. It locates the person relative to the turn." },
                { t: "The setting, because she is only there for a moment.", ok: false, say: "Setting is time and place, not a person who acts. A brief person is still a character." }
              ]
            }
          ],
          name: { title: "Secondary characters (次要人物)", body: "A secondary character is a character who is not the structural center. The main events are organized around someone else. They may supply pressure, help, information, or a contrast. They can be memorable, admirable, louder, or more active than the protagonist. None of that is the difference. The difference is position in the story, not importance and not moral worth. Deletion is a supporting check: if removing the person removes the one the events are organized around, they were not secondary. If removing them removes pressure, help, information, or contrast, and the center remains, they were. A want that drives events can be a clue in some stories. It is not the definition of either role." },
          exit: "You can place people around a center. One adjective is about to fail a person who does two things that will not share a label."
        },
        {
          id: "t10s3",
          concepts: ["dimensions"],
          tag: "GROWTH · 03",
          title: "“Honest” dies on the lie, and “liar” dies on the truth",
          intro: "A one-note person can be a tool. A person with two real traits is a different build.",
          bridgeTitle: "She tells Cal the truth, then tells the neighbor Cal was never there",
          bridge: "A one-dimensional character is shown with a narrow set of traits, often one main quality. A multidimensional character has several sides, and those sides may conflict. Nell tells Cal the truth but later lies to the neighbor. If we call her only honest, we ignore the lie. If we call her only a liar, we ignore the confession. We need to ask what she does in each situation and what pressure she faces. A character does not become multidimensional just because the writer gives them a long description. We discover different sides through choices, speech, thoughts, and actions.",
          anchor: "List the acts before you pick the adjective. One trait is a design, not always a failure.",
          eyebrow: "PLAY 03 · BOTH ACTS",
          playTitle: "What do the two acts support?",
          playLead: "Truth at the table. A cover at the door, so the neighbor will not walk in.",
          focus: "Do not repair a label by deleting an act.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which reading keeps both acts?",
              options: [
                { t: "She is honest. The lie was small enough to ignore.", ok: false, say: "An adjective that needs you to ignore an act has already lost. That is how a one-dimensional label gets forced onto a person who will not fit it." },
                { t: "She is only a liar. The truth at the table did not count.", ok: false, say: "The truth is an act too. Same cheat, other direction." },
                { t: "Truth in the kitchen, a cover at the door, so he will not be walked in on.", ok: true, say: "More than one trait is in play, and they conflict. That is multidimensional (多面). You did not need a slogan. You needed both acts." }
              ]
            },
            {
              kind: "choice",
              label: "The neighbor",
              prompt: "In this story the neighbor only ever talks about rain and never wants anything else. What is a fair description?",
              options: [
                { t: "Badly written, because every character must be multidimensional.", ok: false, say: "A story may use a one-dimensional character as pressure, a helper, or a type. The form is allowed. Not every person in a plot has to be a full portrait." },
                { t: "One-dimensional on purpose: one trait, one job.", ok: true, say: "One-dimensional (单面) means built around a single trait or job. It is a description of the build, not an insult you are required to make. The protagonist in a fable is often one-dimensional. Nell, in the two-act scene, is not." },
                { t: "The protagonist, because simple people are the real center.", ok: false, say: "Simplicity does not move the center. The center is the person the main events are organized around. A one-dimensional neighbor can still be secondary." }
              ]
            }
          ],
          name: { title: "One-dimensional and multidimensional (单面与多面)", body: "A one-dimensional character is built around one trait or one job. A multidimensional character has more than one trait, and those traits can pull apart, as truth-telling and covering can. One-dimensional is not a synonym for “bad,” and multidimensional is not a synonym for “good person.” They describe the build. Do not ignore an act so that a favorite adjective can survive. Do not demand a full inner life from every figure who only needs to block a door." },
          exit: "You can say whether one trait is enough. You still need the list of ways a text actually shows a person, because a label is not a method."
        },
        {
          id: "t10s4",
          concepts: ["characterization"],
          tag: "GROWTH · 04",
          title: "The narrator called her brave, and the act said otherwise",
          intro: "Characterization is the set of ways you learn the person. One way can contradict another.",
          bridgeTitle: "“Brave Nell” is one method. The sleeve is another.",
          bridge: "Writers reveal character in more than one way. Direct characterization tells us about a character: “Nell was brave.” Indirect characterization lets us work it out from what the character does, says, thinks, or how others respond. Nell keeps the cracked cup hidden in her sleeve and avoids looking at Cal. Those actions may complicate the narrator's statement that she is brave. When you analyze characterization, do not stop at an adjective. Point to the action or words that show the trait, and ask whether another moment supports or challenges it.",
          anchor: "List the methods before you accept the adjective.",
          eyebrow: "PLAY 04 · HOW YOU KNOW",
          playTitle: "Which piece is doing the showing?",
          playLead: "The narrator says she is brave. The cup stays in the sleeve. Cal says, “You will not even look at me.”",
          focus: "A stated trait is evidence of a kind. It is not the only kind.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Methods",
              prompt: "Sort each piece by how it characterizes Nell.",
              bins: [
                { id: "direct", label: "Direct statement" },
                { id: "act", label: "Action" },
                { id: "other", label: "Someone else’s reaction" }
              ],
              items: [
                { id: "brave", t: "The narrator says, “Nell was brave.”", bin: "direct", wrong: { act: "Nobody has acted in this sentence. The voice states a trait.", other: "The narrator is not another character reacting. It is a direct statement (直接描写)." } },
                { id: "sleeve", t: "She keeps the cup hidden in her sleeve.", bin: "act", wrong: { direct: "The sentence shows an action. It does not name the trait.", other: "Cal is not the one acting here." } },
                { id: "look", t: "Cal says, “You will not even look at me.”", bin: "other", wrong: { direct: "This is Cal’s speech about her, not the narrator naming a trait from outside.", act: "It is evidence about her, delivered through someone else’s reaction, not through her own movement in this sentence." } }
              ],
              okSay: "Statement, action, and another person’s reaction are three ways in. They can conflict. The conflict is information.",
              hint: "Who is doing the characterizing: the narrator naming it, the body doing it, or another person responding?"
            },
            {
              kind: "choice",
              label: "Which to trust first",
              prompt: "The adjective and the sleeve conflict. What is the careful reading?",
              options: [
                { t: "Always trust the narrator’s adjective. Actions are decoration.", ok: false, say: "Then a story could call anyone brave and never show it. Characterization that cannot be challenged by an act is a sticker." },
                { t: "Hold both. The statement claims bravery. The sleeve shows hiding. The gap is the characterization, until a later act settles it.", ok: true, say: "Characterization (人物塑造) is the total of the methods. When they conflict, you do not delete the inconvenient one. You read the gap. A later confession could change the balance. This moment does not let the adjective erase the sleeve." },
                { t: "Ignore both. Characters cannot be known.", ok: false, say: "They can be known partially, from evidence. Refusing every method is not careful. It is quitting." }
              ]
            },
            {
              kind: "write",
              label: "A whole person",
              minWords: 40,
              prompt: "Read the story. In one paragraph of your own words, say what Rosa does, what that action shows, and whether she is the same at the end as on Thursday night. Point to at least two moments. Do not call her brave and stop. The page cannot grade this paragraph. Check the lines yourself, revise any line you mark unmet, then look at one possible answer.",
              passages: [
                { h: "The Blank Side", t: "The science fair was on Friday, in the gym that smelled of floor wax. Rosa’s question was small and real: which cup keeps water warm longer, a foam cup or a glass one? She had planned three trials. On Thursday the kitchen timer stuck at 2:11. Her brother tipped the pot. The only numbers she had were a puddle and a clock that would not move.\n\nMina, at the next table, had a graph in light pencil, a line that rose and then went flat. “Use mine,” Mina said, not looking up. “Change the title. Nobody reads the numbers.”\n\nRosa copied the line that night. She titled the board Foam Against Glass and wrote her own name at the top. The pencil was Mina’s. In the morning she stood in the wax smell and watched a judge’s finger stop on the flat part, the part she had never timed.\n\nMina was two tables down, explaining her own board in a steady voice. She had not ordered Rosa to lie. She had offered a shortcut. Rosa could hear the difference now.\n\nShe spoke before the judge wrote a score. “Those numbers are not mine. I copied Mina’s graph. My timer broke. I don’t have a result.” The pen stopped. Mina looked over, not angry and not kind. “Then say that,” Mina said. “Don’t put my line under your name.”\n\nRosa turned the board so the graph faced the curtain. She told the next judge the same sentence. There was no ribbon. She walked home with the blank side out. On Saturday she bought a cheap timer with her own money, ran the three trials at the sink, and wrote the crooked numbers on a new sheet. They were not as smooth as Mina’s line. They were the ones the water had made.\n\nOn Sunday she pinned the new sheet over the old board. Mina’s pencil still made a ridge under the paper. Rosa left the ridge. Covering a copied line was not the same as pretending she had never copied it. Her brother asked who won. “Nobody,” she said. “I told them the first line was stolen. The second line is short.” He shrugged. The shrug was not a prize. The timer on the counter still worked, and the sink still smelled faintly of the warm water." }
              ],
              rubric: [
                "You say what Rosa does on Friday and what she does on Saturday.",
                "You use at least two moments from the story, not only the word honest.",
                "You say whether she changes, and you do not invent a feeling the story never shows.",
                "You do not copy a whole paragraph of the story.",
                "The sentences make one paragraph."
              ],
              reference: "On Thursday night Rosa copies Mina’s graph and puts her own name on it. On Friday she tells the judge the numbers are not hers and turns the board around. On Saturday she runs the trials herself and keeps the crooked results. The copying shows she wanted a smooth board more than a true one. The speech and the new timer show she will not leave Mina’s line under her name. She is not the same at the end, because she replaces the stolen line with her own.",
              okSay: "One reading can point to the copied line, the speech in the gym, and the Saturday timer. Yours may weigh those moments differently. The page did not grade the paragraph."
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Lunch Box",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-lunchbox",
                  "label": "Narrative · The Lunch Box",
                  "type": "narrative",
                  "passage": "Every morning, Asha packed two apples in her lunch box. Her brother said she should take one because he never wanted fruit. On Wednesday, she noticed that he had left his sandwich on the counter.\n\nAt lunch, Asha opened her box and placed one apple beside his sandwich. She did not say anything about the forgotten food. When he came back from the playground, she had already gone to return a library book.\n\nThe next morning, two apples were in her brother's lunch box. He had packed them himself. Asha saw them when he closed the lid, but she did not point them out. She only moved the lunch boxes closer together in the bag.",
                  "wordCount": 115,
                  "questions": [
                    {
                      "prompt": "Which action most strongly shows Asha's character?",
                      "options": [
                        {
                          "t": "She quietly places an apple beside her brother's forgotten sandwich",
                          "ok": true,
                          "say": "The action shows care without a speech telling the reader what kind of person she is."
                        },
                        {
                          "t": "Her brother says he never wants fruit",
                          "ok": false,
                          "say": "That tells us about the brother's preference, not Asha's character."
                        },
                        {
                          "t": "Asha returns a library book",
                          "ok": false,
                          "say": "That is an ordinary action and gives less evidence about how she treats her brother."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Characterization (人物塑造)", body: "Characterization is how a text builds a person in the reader’s mind. The usual methods are direct statement (“she was brave”), action, speech, private thought, and other characters’ reactions. Direct statement is fast. Action and speech let you test it. If the methods conflict, keep the conflict. Do not let the adjective delete the act. Character analysis is this work: list the methods, then say what they support together or where they split." },
          exit: "You can show how a person is built at one moment. A change from the beginning of the story to the end is a different claim."
        },
        {
          id: "t10s5",
          concepts: ["development"],
          tag: "GROWTH · 05",
          title: "Layers are not a change",
          intro: "She can be complicated at breakfast and the same kind of complicated at supper.",
          bridgeTitle: "Two traits at once are not yet a change across the story",
          bridge: "A character can have several traits without changing. Nell may be frightened and caring at the beginning, and still be frightened and caring at the end. Character development means that something about the character changes through the events. Perhaps Nell begins unwilling to speak and later finds a way to tell the truth. To show development, compare the beginning with the ending: What did the character believe, want, or do first? What do they believe, want, or do later? Which event helped bring about the change? More traits mean complexity; a changed belief or action means development.",
          anchor: "Compare the beginning and the end. If the events did not pay for a difference, do not invent one.",
          eyebrow: "PLAY 05 · A DIFFERENCE THAT ARRIVES",
          playTitle: "Did she change, or only show two traits?",
          playLead: "Opening: she will not speak. Ending: she tells Cal and does not take the lie back.",
          focus: "Development needs a before and an after the plot paid for.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What can you fairly call development here?",
              options: [
                { t: "She was multidimensional, so she developed.", ok: false, say: "Layers are a build. Development (人物发展) is a change over the story. You used the wrong word and lost the question of change." },
                { t: "She moves from refusing to speak to telling the truth and standing by it.", ok: true, say: "That is a change the events pay for. You can point at the opening refusal and the closing speech. That is development." },
                { t: "She was always perfect, so the change is that others noticed.", ok: false, say: "The opening is a refusal. “Always perfect” deletes the before. Development needs the before." }
              ]
            },
            {
              kind: "choice",
              label: "No change",
              prompt: "A different ending: she hides the cup at the start and hides it at the end. The neighbor remains only a talker. What developed?",
              options: [
                { t: "Nell developed, because time passed.", ok: false, say: "Time is not change. The hiding is the same. Do not award development for reaching the last page." },
                { t: "Neither Nell nor the neighbor, on the evidence given. A static character is allowed.", ok: true, say: "A character can be multidimensional or simple and still not change. Static is a fair description when the before and the after match. The plot may still have a turn in the events around them." },
                { t: "The neighbor developed into the protagonist.", ok: false, say: "Nothing in the ending moves the center. You renamed roles because you wanted development somewhere." }
              ]
            }
          ],
          name: { title: "Character development (人物发展)", body: "Character development is a change in a character from earlier in the story to later, paid for by the events. It is not the same as being multidimensional. A person can have conflicting traits and not change. A person can be one-dimensional and still change from one version of that trait to another, though many simple figures do not. If you cannot point at a before and an after, say the character is static in this story. Static is not an insult." },
          exit: "You can say whether a person changed. The hall and the bridge are still being treated as wallpaper."
        },
        {
          id: "t10s6",
          concepts: ["setting"],
          tag: "GROWTH · 06",
          title: "Delete the bridge and the choice dies",
          intro: "Naming the place is not the same as saying what the place does.",
          bridgeTitle: "The closed bridge limits the choice. The green rail is still the place.",
          bridge: "Setting includes when and where a story happens, along with the conditions of that place and time. A setting can simply help us picture the scene, or it can change what characters are able to do. Nell can reach Cal only by the west bridge, but the bridge is closed because the creek has risen. That condition changes her choices. The green rail is also part of the setting, but removing its color does not change the route or the decision. Ask two questions: Where and when are we? What does this place or time make possible, difficult, or impossible?",
          anchor: "First say when and where. Then ask what that setting does. Deletion answers only the structural question.",
          eyebrow: "PLAY 06 · THE PLACE AND ITS JOB",
          playTitle: "What is the bridge doing?",
          playLead: "Wednesday evening. The west bridge is closed. The rail is green. Cal is on the far side.",
          focus: "A setting detail can matter to atmosphere or theme and still leave the events intact.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "Delete the closed bridge. What happens?",
              options: [
                { t: "Nothing. If a place can be deleted, it was never the setting.", ok: false, say: "Deletion does not decide whether something is the setting. It decides whether this element changes the events. The closed bridge does change them. A place that survived deletion would still be where the story happens." },
                { t: "The pressure breaks. She could go to him. This part of the setting has a structural role.", ok: true, say: "Setting (背景) is the time and place, plus the conditions that matter there. Here the closed bridge limits the choice, so it has a structural role. That is one kind of setting analysis, not the definition of setting." },
                { t: "The bridge becomes the protagonist.", ok: false, say: "A place can act on the plot without being a person. Do not promote it into a character unless the story gives it a will. This one gives it high water." }
              ]
            },
            {
              kind: "choice",
              label: "Paint",
              prompt: "The story also says the bridge rail was green. Delete the green. The bridge stays closed. What was the color?",
              options: [
                { t: "Not setting, because the events survive.", ok: false, say: "The events survive, so the color has no structural role in the plot. It is still a detail of the place. Setting does not have to drive the plot to count as setting." },
                { t: "Still setting: part of the place. It does not change the events, and it can still affect how the scene looks or feels.", ok: true, say: "Identifying setting and analyzing its role are different jobs. The green rail locates and colors the scene. The deletion test says it is not holding the events up. It might still do work for atmosphere or, later, for a theme." },
                { t: "A character trait of Nell.", ok: false, say: "The rail’s color is not her trait. You left the place and grabbed a person word." }
              ]
            }
          ],
          name: { title: "Setting (背景)", body: "Setting is the time and place in which the story happens, and the conditions that come with them. Identifying setting is saying when and where. Analyzing setting is saying what that time and place does. It may shape events, atmosphere, mood, or a theme, or it may simply locate the scene. Setting does not have to drive the plot. Use deletion only for the structural question: if removing an element breaks the events, that element had a structural role. If the events survive, the element can still be setting and can still matter to atmosphere or theme. A setting is not a character unless the story treats it as one." },
          exit: "You can name when and where, and say whether that setting changes the events. You cannot yet say which events organize the story, or which plot shape to refuse."
        }
      ]
    },
    {
      id: "t11",
      stage: 4,
      seed: "You can name when and where, and say whether that setting changes the events. Which events organize the story, and which shape should you refuse to force?",
      seedGloss: "时间和地点已经能说清了。哪些事件在组织这个故事？哪种情节形状不该硬套？",
      chips: ["Not every event weighs the same.", "The turn is not automatically the last line.", "A joke can be finished without five stages."],
      endTitle: "Plot is a chain. The five-stage picture is a tool, not a law.",
      nextSeed: "You can describe a plot without forcing every story into the same five boxes. What kind of world is this, and what feeling is the room building?",
      findings: [
        ["01", "Plot", "Plot is a chain of events organized around a core event, conflict, goal, or situation. It may be resolved, unresolved, or open. A list of equal details is not yet a plot."],
        ["02", "Climax", "The climax is the turn, where the outcome pivots. It is not automatically the last sentence or the loudest noise."],
        ["03", "Five stages", "Introduction, rising action, climax, falling action, and conclusion fit many stories. Use them when the story has those parts."],
        ["04", "The limit", "A short anecdote, a story that stops at the climax, or an episodic chapter may not have all five. Do not invent the missing boxes."],
        ["05", "Flashback", "A flashback tells an earlier scene after the present line has started. The present may need that scene, or the scene may be a detour."],
        ["06", "Foreshadowing", "Foreshadowing is an earlier hint or preparation for later development. A detail the ending cannot do without is one case, not the definition."]
      ],
      steps: [
        {
          id: "t11s1",
          concepts: ["plot"],
          tag: "THE SEED · 01",
          title: "“And then” made every event weigh the same",
          intro: "A list of true events can still hide which event the story cannot lose.",
          bridgeTitle: "The green rail and the confession are not equal events",
          bridge: "Plot is the connected sequence of important events in a story. It is not every detail in the order you notice it. In Nell's story, the false blame over the cracked cup creates the central trouble. The green rail and a barking dog may be details, but they do not carry that trouble forward. To trace the plot, ask what the main problem is, which events make it harder, what changes the situation, and what follows. A useful plot summary keeps the events that affect the central problem and leaves out details that do not change it.",
          anchor: "Ask which events the story is organized around. Deleting a side detail is one check, not the definition.",
          eyebrow: "PLAY 01 · NOT EQUAL",
          playTitle: "Which event is holding the plot?",
          playLead: "Read the whole story first. The dog, the lamp, and the green rail are in it. So is the confession.",
          focus: "Plot is not “everything that is narrated.”",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Read the story. Which event is part of the plot, not a side detail?",
              passages: [
                { h: "The Cup on the Table", t: "Wednesday evening, Nell stood in the cold hall with the cracked cup in her sleeve. She had knocked it off the shelf that morning. The crack ran from the rim to the foot. Cal had been in the kitchen, and he thought his elbow had done it.\n\nA dog barked once in the lane and went quiet. Nell did not go to the door. She watched the lamp flicker over the table, where Cal sat with his hands flat, waiting for her to say he could stop apologizing.\n\nThe west bridge was the long way home, and its rail was still green from the summer’s paint. Nell was already inside. What held her was the lie she had not corrected. If she stayed quiet, Cal would keep a blame that was not his. If she spoke, she would have to hear it out loud.\n\nShe set the cup on the table. “It was me,” she said. The lamp flickered again, and neither of them looked at it. Cal’s hands opened. They washed the cup together at the sink. The crack was still there. The false blame was not." }
              ],
              options: [
                { t: "The dog barks.", ok: false, say: "Delete the dog and the false blame can still be corrected. It may set a mood. It is not holding the problem." },
                { t: "She tells him the truth after letting him take the blame.", ok: true, say: "Plot (情节) organizes events around a core situation. Here that situation is the false blame, and the telling belongs to it. The lamp and the dog can be cut as side details. Cutting them is a check, not the definition, and a version that never answers the blame would still be a plot." },
                { t: "The lamp flickers.", ok: false, say: "A flicker is a detail. You chose it because it is vivid, not because the blame depends on it." }
              ]
            },
            {
              kind: "choice",
              label: "A chain",
              prompt: "Which list is a plot, not a pile?",
              options: [
                { t: "Green rail, barking dog, flickering lamp.", ok: false, say: "Three details, with no core situation organizing them. A pile of images is not a plot. Order of mention is not yet plot organization." },
                { t: "She hides the crack, he takes the blame, and the chapter ends with her still silent.", ok: true, say: "The events are organized around the false blame, and the blame is unresolved. Plot may be resolved, partly resolved, unresolved, or open. Solving the problem is not required. The order things happen is not the same question as how the plot organizes them." },
                { t: "A definition of porcelain, then a definition of blame.", ok: false, say: "Those are explanations. They are informative sentences, not a chain of events." }
              ]
            },
            {
              kind: "choice",
              label: "How it grows",
              prompt: "In “The Cup on the Table,” how does the conflict develop?",
              options: [
                { t: "The dog starts it, and the green rail forces her to speak.", ok: false, say: "The bark and the rail are in the story, and the confession does not depend on them. Treating them as the cause invents a chain the paragraphs do not claim." },
                { t: "She hides the crack, Cal carries the blame, and the pressure lasts until she says it was her. Washing the cup shows the result. It does not start the trouble.", ok: true, say: "The core situation is the false blame. Hiding creates it, the wait hardens it, and the spoken truth turns it. The ending answers that situation. A different story could stop before the answer and still have a plot." },
                { t: "Nothing develops. A cracked cup is only a picture.", ok: false, say: "The cup is concrete, and the events around it change what Cal is blamed for. A picture of the cup would not need the confession." }
              ]
            }
          ],
          name: { title: "Plot (情节)", body: "Plot is a chain of events organized around a core event, conflict, goal, or situation. The order in which events happen is not the same thing as the way the plot organizes them: a telling can start in the middle and still have a plot. A plot may be resolved, partly resolved, unresolved, or open-ended. Tragedy, an open ending, and an episodic chapter can all have plot. Solving a problem is common and not necessary. Not every narrated moment is part of that chain. Deleting a detail is one way to see whether it belongs to the core. It is not the only test, and a moment is not “not plot” merely because the problem would survive without an answer. A plot is more than a topic and more than a setting. It is not yet a theme." },
          exit: "You can separate the organizing chain from the pile, including a chain that does not resolve. When a story has a turn, that turn still needs a name, because the last sentence is often not it."
        },
        {
          id: "t11s2",
          concepts: ["climax"],
          tag: "GROWTH · 02",
          title: "The last sentence was only the washing",
          intro: "Readers call the ending the climax because it is last. Last is a position, not a turn.",
          bridgeTitle: "The confession changes what is possible. The clean cup does not.",
          bridge: "The climax is the turning point where the central conflict reaches its decisive moment. It is not automatically the loudest event or the last thing that happens. In Nell's story, the confession changes the situation: before she speaks, Cal is blamed for something he did not do; after she says “It was me,” that false blame cannot continue honestly. Washing the cup happens later, but it does not create the same change. To find the climax, ask: Which event changes what can happen next? What is different before and after it?",
          anchor: "Find the moment after which the old path is no longer available.",
          eyebrow: "PLAY 02 · THE PIVOT",
          playTitle: "Which moment is the climax?",
          playLead: "Hiding. False blame. “It was me.” Washing the cup. A quiet kitchen.",
          focus: "If nothing pivots, a loud noise is not the climax.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Where is the climax?",
              options: [
                { t: "The quiet kitchen, because it is last.", ok: false, say: "Last is the conclusion’s neighborhood. The outcome has already pivoted. The quiet is what remains, not the turn." },
                { t: "“It was me.” After that, the false blame cannot honestly stand.", ok: true, say: "Climax (高潮) is the turn of greatest tension where the outcome pivots. The confession is that moment. The washing is result, not pivot." },
                { t: "The hiding, because it is first and therefore important.", ok: false, say: "The hiding starts the problem. A start is not a climax. You would not yet know whether she tells." }
              ]
            },
            {
              kind: "choice",
              label: "A loud non-turn",
              prompt: "A truck crashes outside during the washing. Nobody changes course. Is the crash the climax?",
              options: [
                { t: "Yes. It is the loudest event.", ok: false, say: "Loud is not the test. Nothing about the blame pivots because of the truck. You would be naming a noise." },
                { t: "No. The outcome of the blame does not pivot there. The confession still does.", ok: true, say: "A climax is a structural turn, not a volume peak. If the crash later caused her to tell, you would move the climax. As written, it does not." }
              ]
            }
          ],
          name: { title: "Climax (高潮)", body: "The climax is the moment of greatest tension at which the outcome pivots: after it, the old path is no longer the path the story can honestly take. It is not automatically the last sentence, the first sentence, or the loudest event. Find the pivot when the story has one. The events before it build toward that turn. When a story goes on, the events after it show the result: falling action and a conclusion name that aftermath, and they are parts of the five-stage tool, not a rule that every plot must solve its problem. An open or tragic ending can still be a plot and may have no resolution to name. If you cannot find a pivot, do not invent one." },
          exit: "You can find a turn. A five-part picture of a story is useful, and it is about to be treated as if every story owed it all five parts."
        },
        {
          id: "t11s3",
          concepts: ["plot-stages"],
          tag: "GROWTH · 03",
          title: "One picture that fits this story",
          intro: "The five-stage model is a tool for stories that actually have those stretches.",
          bridgeTitle: "You can find the turn, and you still cannot say what the stretches around it are called",
          bridge: "Many stories can be understood through five broad parts. The introduction gives us the characters and situation. Rising action develops the problem and builds pressure. The climax is the turning point. Falling action shows what follows that turn. The conclusion gives the story's ending or final state. In Nell's story, the false blame is introduced, pressure builds as she delays, the confession is the turn, and the shared cleanup follows. These names help us discuss a story. They are not labels to memorize without reading: you must point to the actual events that belong in each part.",
          anchor: "Use the five names only where you can point at five different jobs.",
          eyebrow: "PLAY 03 · THE TOOL",
          playTitle: "Put this story’s parts in tool order",
          playLead: "This particular story has all five. The next step will show you a story that does not.",
          focus: "Order the jobs, not the sentences you happen to like.",
          next: "Continue",
          tasks: [
            {
              kind: "order",
              label: "The five jobs",
              prompt: "Order the parts from the start of the problem to what is left.",
              items: [
                { id: "c", t: "Climax: she says it was her crack." },
                { id: "e", t: "Conclusion: they share the kitchen without the false blame." },
                { id: "a", t: "Introduction: she cracked the cup and has not spoken." },
                { id: "d", t: "Falling action: they wash the cup and the excuse is useless." },
                { id: "b", t: "Rising action: Cal takes the blame and she stays silent." }
              ],
              correct: ["a", "b", "c", "d", "e"],
              okSay: "Introduction, rising action, climax, falling action, conclusion. Five jobs, and this story actually contains each one.",
              why: {
                c: "The climax is the pivot. It cannot lead, and it cannot follow the washing that depends on it.",
                e: "What is left standing comes last. The conclusion is not the turn.",
                d: "Falling action is the cost and result after the pivot, before the settled end.",
                b: "Rising action hardens the trouble. It comes after the introduction and before the pivot.",
                a: "The introduction lets the trouble exist. Later pressure depends on it."
              },
              hint: "The pivot you already found goes in the middle of the tool, not at the end."
            },
            {
              kind: "choice",
              label: "Name one stretch",
              prompt: "Cal takes the blame and Nell stays silent, before she speaks. Which stage is that?",
              options: [
                { t: "Conclusion. Silence means the story is over.", ok: false, say: "The story has not answered the blame. An unfinished silence is pressure, not a conclusion (结局)." },
                { t: "Rising action. The trouble is hardening.", ok: true, say: "Rising action (发展) is the stretch where the problem grows and choices get harder, before the pivot. Introduction (开端) only set the cracked cup in place. Falling action (回落) has not started, because she has not told." },
                { t: "Climax, because silence is tense.", ok: false, say: "Tension is not the pivot. The pivot is the telling, which has not happened in this stretch." }
              ]
            }
          ],
          name: { title: "Elements of plot (情节阶段)", body: "A useful tool for many stories has five parts: introduction (the situation is set), rising action (pressure hardens), climax (the pivot), falling action (results and costs), and conclusion (what is left standing, including a resolution when there is one). Use the tool when you can point at those different jobs. Falling action and conclusion describe aftermath. They do not mean a plot must solve its problem. The names are a picture of shape, not five equal events, and not a moral. The next step is the limit: some stories do not have all five, and forcing the picture invents parts." },
          exit: "You can use the tool on a story that fits it. A finished joke is about to be squeezed into five boxes it does not have."
        },
        {
          id: "t11s4",
          concepts: ["plot-stage-limits"],
          tag: "GROWTH · 04",
          title: "The tool does not fit, and the story is still finished",
          intro: "A model that cannot be refused will invent stages.",
          bridgeTitle: "The anecdote ends on the punch and has no falling action to point at",
          bridge: "The five-part plot model is a useful map, not a rule every story must obey. A very short anecdote may build toward one sharp turn and end immediately. An episodic story may pause while a larger problem is still open. If you force every story into introduction, rising action, climax, falling action, and conclusion, you may invent parts that are not there. First describe what the story actually does. Then use the five-part model if it helps. A good model makes the text clearer; it should never make you pretend the text contains events it does not.",
          anchor: "If you cannot point at a stage, say the tool does not fit. Do not write the missing stage yourself and pretend it was there.",
          eyebrow: "PLAY 04 · DO NOT INVENT THE BOX",
          playTitle: "Where does the tool stop fitting?",
          playLead: "Nell opened the lunch box. The sandwich was the note she had been afraid to write. She laughed once. The story ends.",
          focus: "Finished is not the same as five-staged.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the honest account of this anecdote’s shape?",
              options: [
                { t: "It has a full falling action and conclusion. They are just invisible.", ok: false, say: "Invisible stages are invented stages. You cannot point at them. The five-part tool has a limit, and this is one." },
                { t: "It has a short setup and a turn, and it stops. Forcing falling action would add a scene the text does not have.", ok: true, say: "The five-stage model is a tool with limits. Some stories end at the climax. Some anecdotes are too short to have all five jobs. Say what is there. Refuse the missing boxes." },
                { t: "It has no plot, because it lacks five labels.", ok: false, say: "Plot is the organizing chain, which this short piece has: fear, discovery, laugh. The labels are the tool. Missing labels are not a missing plot, and an unresolved chain would still be a plot." }
              ]
            },
            {
              kind: "choice",
              label: "An episodic chapter",
              prompt: "A chapter ends with Nell still on the wrong side of the closed bridge. No confession yet. What should you not do?",
              options: [
                { t: "You should invent the confession so the chapter has a climax.", ok: false, say: "That rewrites the chapter. A serial or episodic piece may leave the main pivot for later. Pretending it happened is not analysis." },
                { t: "You should not glue on a climax or a conclusion the chapter does not contain. You may say the larger plot is unfinished here.", ok: true, say: "The limit again: the tool describes shapes stories sometimes have. It does not require you to complete the author’s chapter for them. “Unfinished in this chapter” is a real description." }
              ]
            }
          ],
          name: { title: "Limits of the five-stage model", body: "Introduction, rising action, climax, falling action, and conclusion are a tool for many complete stories. They are not a law. A joke or anecdote may end on the turn and have no falling action. An episodic chapter may stop before the climax. A story may have two peaks. If you cannot point at a stage in the text, do not invent it. Forcing every narrative into five boxes creates events the author did not write. Use the tool where it fits. Say “this story does not have that part” where it does not." },
          exit: "You can refuse a box. The page can still tell Wednesday first and a winter from years ago second, and the clock and the page will not match."
        },
        {
          id: "t11s5",
          concepts: ["flashback"],
          tag: "GROWTH · 05",
          title: "A later page tells an earlier scene",
          intro: "Page order and time order just split. Deleting the early scene is not the only honest move.",
          bridgeTitle: "Wednesday is told first. The bent key, three winters earlier, arrives second.",
          bridge: "A flashback takes the reader from the story's current time to an earlier scene. The story may begin on Wednesday, then show a winter three years earlier when a key was bent. That earlier scene helps explain why the key matters now. A flashback is more than a character remembering to bring a coat or thinking about yesterday. Look for a shift in the events being shown: Are we now watching something that happened before the present scene? Then ask why the writer placed that earlier moment here. It may explain a cause, reveal a relationship, or change how we understand the present.",
          anchor: "Does the present turn need the scene, or is it a detour?",
          eyebrow: "PLAY 05 · THE REACH BACK",
          playTitle: "Name the form, then judge whether the present needs it",
          playLead: "On Wednesday the key would not turn. Three winters earlier, she had forced the same key until the lock bent.",
          focus: "A memory-word is not automatically a scene.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "What it is",
              prompt: "What is the bent-lock scene doing in a telling that opened on Wednesday?",
              options: [
                { t: "A mistake. Delete it so the page matches the clock.", ok: false, say: "The page order is a choice. The clock still has the winter first. Deleting a scene to protect page order throws away a tool." },
                { t: "A flashback: an earlier scene told after the present line has started.", ok: true, say: "Flashback (倒叙) is that shape. Present first on the page, earlier scene second. Now ask whether Wednesday needs it. The name does not make the scene good." },
                { t: "The climax. The winter is louder.", ok: false, say: "The winter explains a lock. It is not, by itself, the pivot of Wednesday. Do not rename every important scene a climax." }
              ]
            },
            {
              kind: "choice",
              label: "Need",
              prompt: "The bent lock is never mentioned again, and Wednesday’s door opens at once with a different key. What is the winter scene?",
              options: [
                { t: "Still essential. Every earlier scene matters.", ok: false, say: "The present turn did not use it. A flashback is not important by being old." },
                { t: "A detour. This present door does not need the old damage.", ok: true, say: "The test is need. The scene can be a flashback in form and still be a detour in this story. Name the form, then judge the need." },
                { t: "Foreshadowing, because it is earlier.", ok: false, say: "It is told later, about an earlier time, and then unused. Foreshadowing is an earlier hint that prepares a later development. This scene is not that hint. Do not swap the names." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Station Clock",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-station-clock",
                  "label": "Narrative · The Station Clock",
                  "type": "narrative",
                  "passage": "Mina stood beneath the station clock and watched the minute hand move. The platform had changed since she last came: the old wooden bench was gone, and a bright sign listed the new train times.\n\nThe clock reminded her of another morning. She was six, holding her mother's hand while they waited for the first train to the coast. Her mother had given her a paper bag with two warm rolls. Mina had dropped one, and a station worker had picked it up before it reached the track.\n\nThe memory ended when a train pulled in. Mina stepped back from the yellow line and checked the sign again. She was traveling alone this time, but she still carried a paper bag.",
                  "wordCount": 121,
                  "questions": [
                    {
                      "prompt": "Which part is the flashback?",
                      "options": [
                        {
                          "t": "The memory of waiting at the station with her mother when she was six",
                          "ok": true,
                          "say": "The story leaves the present and briefly shows an earlier event."
                        },
                        {
                          "t": "Mina watching the minute hand move now",
                          "ok": false,
                          "say": "That is part of the present scene."
                        },
                        {
                          "t": "The train pulling in at the end",
                          "ok": false,
                          "say": "That returns the story to the present after the memory."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Flashback (倒叙)", body: "A flashback is a scene from earlier in the story’s time, told after the present line of the story has already started. Page order and clock order disagree on purpose. The present turn either needs the scene or it does not. A single verb of memory (“she remembered her coat”) is not a flashback scene. Do not delete a flashback only to make the page match the clock. Do not keep it only because the dates were careful." },
          exit: "You can let the page leave the present and come back. An early detail that looks idle is a different problem: the ending may be the thing that gives it a job."
        },
        {
          id: "t11s6",
          concepts: ["foreshadowing"],
          tag: "GROWTH · 06",
          title: "The ribbon prepared the coat, and the sleeve could have done the job alone",
          intro: "An early hint is not the same as a part the ending cannot do without.",
          bridgeTitle: "Delete the ribbon and the sleeve can still identify the coat",
          bridge: "Foreshadowing is an earlier clue that prepares the reader for something that matters later. A blue ribbon may appear in a boy's pocket, then help someone recognize a coat near the end. The ribbon is not necessarily the only clue; a torn sleeve might also identify the coat. Foreshadowing does not have to be the one cause the ending depends on. It works by preparing our attention so the later event feels connected rather than random. To test a possible clue, ask: Does it return or become meaningful later? If nothing connects it to a later event, it may simply be a detail.",
          anchor: "The core is an earlier hint. Deletion is one way to judge a hint, not the definition.",
          eyebrow: "PLAY 06 · THE HINT",
          playTitle: "What is the ribbon doing?",
          playLead: "Early: a blue ribbon in the pocket. Late: the sleeve would identify the coat alone, and the ribbon had already pointed you there.",
          focus: "A hint can build expectation without being indispensable.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              label: "Used",
              prompt: "The sleeve could identify the coat without the ribbon. The ribbon, earlier, had already made you watch for the coat. What is the ribbon?",
              options: [
                { t: "Not foreshadowing. If you can delete it and the ending still works, it was only color.", ok: false, say: "Deletion is a supporting check. If the later hinge breaks without the detail, that is one reason to call it foreshadowing. The ending can also survive and the early detail can still have been a hint." },
                { t: "Foreshadowing: an earlier hint that prepared the coat, even though the sleeve could carry the identification alone.", ok: true, say: "Foreshadowing (伏笔) is an earlier hint or preparation for later development. It can build expectation, prepare an action, or make you reread the pocket. It does not have to be a cause the ending cannot do without." },
                { t: "The climax, moved to page one.", ok: false, say: "The later recognition is the turn. The pocket prepared it. A hint is not the pivot." }
              ]
            },
            {
              kind: "choice",
              label: "Unused",
              prompt: "The ribbon is never connected to any later event. A torn sleeve, described early and noticed in every scene, identifies the coat. What is the ribbon?",
              options: [
                { t: "Still foreshadowing, because it was early and blue.", ok: false, say: "Early and specific is not enough. Nothing later develops from the ribbon. An early detail that never returns is not foreshadowing." },
                { t: "Ordinary unused detail. The sleeve was already working in scene after scene, so it is ongoing description, not a hint waiting in silence.", ok: true, say: "Foreshadowing prepares a later development. A detail with no later connection is ordinary detail. A detail that keeps doing its job from the start is background or ongoing plot, not a hint." },
                { t: "A flashback. It came from the past.", ok: false, say: "Nothing jumped back in time. The ribbon is an object in the present scene. You swapped a plot term for a time term." }
              ]
            },
            {
              kind: "write",
              label: "Another hint",
              minWords: 40,
              prompt: "Read this story, which you have not used for the ribbon. In one paragraph, say whether the blue thread is foreshadowing, and why. Remember that a hint need not be the only way the ending could happen. The page cannot grade this. Check the lines, revise any unmet line, then look at one possible answer.",
              passages: [
                { h: "The Blue Thread", t: "On Monday Lila found a blue thread on the stair and wound it around her finger. She did not know which coat it had left. She put it in a cup by the sink and forgot it.\n\nOn Friday her brother came home without his scarf. He was shivering, and he was angry at himself. “It caught on the bridge rail,” he said. “The rail has a splinter that grabs blue.” Lila looked at the cup. The thread was the same blue as the scarf. She held it out. He did not need it to know the scarf was gone. The splinter and his bare neck already told that. Still, when he saw the thread, he stopped being angry at the whole morning and laughed once. “So it came home ahead of me,” he said.\n\nThe thread had sat in the cup all week, doing nothing, until that sentence made the Monday stair worth reading again." }
              ],
              rubric: [
                "You say what the thread does on Monday and what it does on Friday.",
                "You judge it as a hint, not as the only cause of the lost scarf.",
                "You do not call every early detail foreshadowing. This one earns it.",
                "You use the story, not the ribbon example.",
                "The sentences make one paragraph."
              ],
              reference: "The blue thread on Monday looks idle in a cup. On Friday it matches the scarf the rail tore, and it makes Lila reread the stair. Her brother could already tell the scarf was gone from the splinter and his cold neck, so the thread is not the cause the ending must have. It is still foreshadowing, because it prepared the moment and changed how the earlier detail feels.",
              okSay: "The cup and the Friday match are the hint. The splinter shows the ending could stand without the thread. The page did not grade the paragraph."
            }
          ],
          name: { title: "Foreshadowing (伏笔)", body: "Foreshadowing is an earlier hint or preparation for later development. It can suggest what is coming, build expectation, prepare a character’s action, or make an earlier detail worth rereading. It often looks idle at first. It does not have to be a cause the ending cannot do without. Deletion is a supporting judgment: if removing the detail breaks a later hinge, that is one reason to call it foreshadowing, not the definition. A detail the text never connects to a later development is ordinary detail, not foreshadowing. A detail that is already working in every scene is background or ongoing plot, not a hint waiting. Do not call a guess on page one foreshadowing until the text gives it something later to prepare." },
          exit: "You can describe a plot without forcing every story into five boxes, and you can tell a plant from a detour. You cannot yet say what kind of world the story is in, or what feeling the room is building besides the facts."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
