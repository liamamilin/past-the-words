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
      nextSeed: "You can tell a working character from a label, and a working place from paint. Which event changes what can happen next, and which shape should you refuse to force?",
      findings: [
        ["01", "Protagonist", "The protagonist is the central character whose want drives the plot. The main character is usually that person. Admirable is not the test."],
        ["02", "Secondary", "A secondary character supplies pressure or help. Delete them and the turn can still belong to someone else."],
        ["03", "Dimensions", "One-dimensional is one trait doing a job. Multidimensional is more than one trait, and they can conflict. Neither is an insult by itself."],
        ["04", "Characterization", "You learn a person from acts, speech, thoughts, others’ reactions, and what the narrator states."],
        ["05", "Development", "Development is a change the events pay for. Layers without change are not development."],
        ["06", "Setting", "Setting is time and place. It earns its keep when deleting it breaks what can happen."]
      ],
      steps: [
        {
          id: "t10s1",
          concepts: ["protagonist", "main-character"],
          tag: "THE SEED · 01",
          title: "The loudest person was not the one the turn belonged to",
          intro: "You can list every name and still not know whose story you are in.",
          bridgeTitle: "The neighbor fills the doorway, and the cost lands on Nell",
          bridge: "The neighbor talks, blocks the door, and leaves. He has more lines than Cal. A reader names him the main character because he is noisy. The problem that drives the scene is Nell’s: she is deciding whether to tell the truth. The cost of telling or hiding lands on her. Protagonist names that central character. “Main character” in this grade usually names the same person. Neither name means “the one you like” or “the one who is loudest.”",
          anchor: "Whose want drives the plot, and who pays?",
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
                { t: "The neighbor. He has the doorway and the most noise.", ok: false, say: "He applies pressure. Delete the decision and there is no story, and the decision is not his. Loud is not protagonist (主角)." },
                { t: "Nell. Her want, to hide or to tell, drives the scene, and the cost lands on her.", ok: true, say: "The protagonist is the central character whose want drives the plot. Main character (主要人物) usually names that same person in a Grade 5 story. She does not have to be the kindest person in the room." },
                { t: "Cal, because someone should be the hero, and he is quiet.", ok: false, say: "Quiet is not a crown. His want is not what moves this scene. You picked a person you preferred." }
              ]
            },
            {
              kind: "choice",
              label: "A story that does not admire her",
              prompt: "Nell lies for the whole story, gets what she wants, and never pays. Can she still be the protagonist?",
              options: [
                { t: "No. A protagonist must be admirable.", ok: false, say: "Admirable is a judgment. The term is about whose want drives the plot. A selfish central character is still the protagonist. You may evaluate her later. Do not rename the role because you dislike her." },
                { t: "Yes. The plot is still driven by her want, even if you think she is wrong.", ok: true, say: "Keep role and judgment apart. Protagonist is the structural place. Evaluation is what you think of the person who stands there." }
              ]
            }
          ],
          name: { title: "Protagonist (主角) and main character (主要人物)", body: "The protagonist is the central character whose want drives the plot, the person the main cost concerns. In most Grade 5 stories, “main character” names that same person. The protagonist is not always the most admirable, the loudest, or the one who wins. A story can also follow someone who is not a hero. Use the want and the cost, not your affection." },
          exit: "You can find the center. Other people are in the room, and “not the protagonist” is not the same as “useless.”"
        },
        {
          id: "t10s2",
          concepts: ["secondary"],
          tag: "GROWTH · 02",
          title: "Delete him and you lose the pressure, not the person who decides",
          intro: "A secondary character can matter and still not own the turn.",
          bridgeTitle: "The neighbor is the reason the confession is hard, and the confession is still hers",
          bridge: "If you delete the neighbor, Nell can still decide to tell Cal. The decision gets easier. If you delete Nell, there is no confession to make. The neighbor is secondary: he supplies pressure. Secondary does not mean “small” in the sense of badly written. It means the turn does not belong to them.",
          anchor: "Delete them. If you lose pressure or help, they were working. If you lose the owner of the turn, you deleted the protagonist.",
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
                { t: "The protagonist, because the scene feels different while he is there.", ok: false, say: "Feeling different is the pressure. Pressure is what a secondary character can supply. The want that drives the confession is still Nell’s." },
                { t: "A secondary character. He supplies pressure, and the turn still belongs to Nell.", ok: true, say: "Secondary character (次要人物) means a character who is not the center: they help, hinder, witness, or complicate. Delete them and the protagonist’s story can still be told, though it may get easier or thinner." },
                { t: "Not a character, because he is not the main one.", ok: false, say: "He speaks and acts. He is a character. “Secondary” is a role, not a way of saying he does not exist." }
              ]
            },
            {
              kind: "choice",
              label: "A helper",
              prompt: "Priya slips Nell the forty cents for the library fine, then leaves the story. What is Priya?",
              options: [
                { t: "The protagonist, because money solves things.", ok: false, say: "She helped. If the story is about Nell’s blocked card and Nell’s choice, Priya supplied a means. The want is still Nell’s." },
                { t: "A secondary character who supplies help.", ok: true, say: "Help is as real a secondary job as pressure. The term is not an insult and not a prize. It locates the person relative to the turn." },
                { t: "The setting, because she is only there for a moment.", ok: false, say: "Setting is time and place, not a person who acts. A brief person is still a character." }
              ]
            }
          ],
          name: { title: "Secondary characters (次要人物)", body: "A secondary character is anyone in the story who is not the protagonist. They may supply pressure, help, information, or a contrast. They can be memorable. The test is whose want drives the plot and who pays the main cost. If deleting the person removes the owner of the turn, they were not secondary. If deleting them removes pressure or help and the turn still has an owner, they were." },
          exit: "You can place people around a center. One adjective is about to fail a person who does two things that will not share a label."
        },
        {
          id: "t10s3",
          concepts: ["dimensions"],
          tag: "GROWTH · 03",
          title: "“Honest” dies on the lie, and “liar” dies on the truth",
          intro: "A one-note person can be a tool. A person with two real traits is a different build.",
          bridgeTitle: "She tells Cal the truth, then tells the neighbor Cal was never there",
          bridge: "Nell tells Cal the truth at the table. An hour later she tells the neighbor Cal was never there, so the neighbor will not come in. “Honest” cannot survive the second act unless you ignore it. “Liar” cannot survive the first. One motive — protect the kitchen from the neighbor — can run under both acts. A character built from a single trait is one-dimensional. A character whose traits can conflict is multidimensional. The neighbor who only talks about rain, and only ever talks about rain, can stay one-dimensional on purpose.",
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
                { t: "The protagonist, because simple people are the real center.", ok: false, say: "Simplicity does not move the center. You already placed the center by want and cost." }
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
          bridge: "The narrator says, “Nell was brave.” Nell keeps the cup in her sleeve and will not look at Cal. You now have two methods of characterization: a direct statement, and an action. They do not agree. If you only believe the narrator’s adjective, you never have to look at the sleeve. Characterization is the whole set: actions, speech, thoughts, other people’s reactions, and direct statement. Direct statement is the fastest and the easiest to doubt.",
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
          bridge: "You can call Nell multidimensional because she tells the truth and also covers. That description can be true at the start and still true at the end. Character development is a change the events pay for: she begins unwilling to speak and ends able to speak, or she begins sure and ends unsure. If you use “development” for “has more than one trait,” you can no longer say whether anyone changed.",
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
          intro: "A place-word is not yet a setting. A setting does work.",
          bridgeTitle: "“Quietly” was paint. The flooded path is not.",
          bridge: "You once deleted “quietly” and the door still closed. Try that on this story: Nell can reach Cal only by the west bridge, and the bridge is closed because the creek is over it. Delete the closed bridge and she can walk over and confess before supper. The place changed what was possible. Setting is the time and place of a story. It earns the name when it does that kind of work, not when a noun of location appears.",
          anchor: "Delete the place. If the choice or the events break, the setting was working.",
          eyebrow: "PLAY 06 · LOAD-BEARING PLACE",
          playTitle: "What is the bridge doing?",
          playLead: "Wednesday evening. The west bridge is closed. Cal is on the far side, waiting for an answer Nell cannot carry across.",
          focus: "Time can be load-bearing too. “Wednesday” may matter less than the closed bridge, or more, depending on the story.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "Delete the closed bridge. What happens?",
              options: [
                { t: "Nothing. A bridge is always just mood.", ok: false, say: "In a different story a bridge might be paint. In this one the closing stops her from reaching him. The deletion test fails the “just mood” reading." },
                { t: "The pressure breaks. She could go to him. The setting was doing plot work.", ok: true, say: "Setting (背景) is time and place. Here the place limits the choice. That is setting analysis: say what the time and place make possible or impossible." },
                { t: "The bridge becomes the protagonist.", ok: false, say: "A place can act on the plot without being a person. Do not promote it into a character unless the story gives it a will. This one gives it high water." }
              ]
            },
            {
              kind: "choice",
              label: "Paint",
              prompt: "The story also says the bridge rail was green. Delete the green. The bridge stays closed. What was the color?",
              options: [
                { t: "Load-bearing setting. Color always is.", ok: false, say: "The choice survives the deletion. Color here is a detail. It may become atmosphere later. It is not holding the plot." },
                { t: "A detail. The working setting is the closed bridge on Wednesday evening, not the paint color.", ok: true, say: "Setting analysis separates the time and place that change events from details that only decorate them. You can like the green rail and still not pretend the plot needs it." },
                { t: "A character trait of Nell.", ok: false, say: "The rail’s color is not her trait. You left the setting test and grabbed a person word." }
              ]
            }
          ],
          name: { title: "Setting (背景)", body: "Setting is the time and place in which the events happen. Analyze it by asking what it makes possible, impossible, or urgent. If deleting a place or a time breaks the chain of events, it is working. If deleting a detail leaves the chain, that detail may still color the scene, and it is not the structural setting. A setting is not a character unless the story treats it as one. Do not call every noun a setting just because it is a place." },
          exit: "You can tell a working character from a label, and a working place from paint. You cannot yet say which event changes what is possible after it, without forcing every story into the same five boxes."
        }
      ]
    },
    {
      id: "t11",
      stage: 4,
      seed: "You can tell a working character from a label, and a working place from paint. Which event changes what can happen next, and which shape should you refuse to force?",
      seedGloss: "人物和地点已经能认了，哪一件事改变了后面的可能？哪种情节形状不该硬套？",
      chips: ["Not every event weighs the same.", "The turn is not automatically the last line.", "A joke can be finished without five stages."],
      endTitle: "Plot is a chain. The five-stage picture is a tool, not a law.",
      nextSeed: "You can describe a plot without forcing every story into the same five boxes. What kind of world is this, and what feeling is the room building?",
      findings: [
        ["01", "Plot", "Plot is the chain of events that creates a problem and answers it. A list of equal events is not yet a plot."],
        ["02", "Climax", "The climax is the turn, where the outcome pivots. It is not automatically the last sentence or the loudest noise."],
        ["03", "Five stages", "Introduction, rising action, climax, falling action, and conclusion fit many stories. Use them when the story has those parts."],
        ["04", "The limit", "A short anecdote, a story that stops at the climax, or an episodic chapter may not have all five. Do not invent the missing boxes."],
        ["05", "Flashback", "A flashback tells an earlier scene after the present line has started. The present turn has to need it."],
        ["06", "Foreshadowing", "Foreshadowing is an early detail a later turn spends. Early and specific is not enough."]
      ],
      steps: [
        {
          id: "t11s1",
          concepts: ["plot"],
          tag: "THE SEED · 01",
          title: "“And then” made every event weigh the same",
          intro: "A list of true events can still hide which event the story cannot lose.",
          bridgeTitle: "The green rail and the confession are not equal events",
          bridge: "You can say the setting works and the character changes. You can still retell, “The rail was green, a dog barked, she told the truth, the lamp flickered.” Each item happened. They do not weigh the same. Plot is the chain that creates the problem and answers it. The bark and the rail can fall out. The false blame and the telling cannot.",
          anchor: "If the story’s problem survives the deletion, that event was not plot. It was a detail.",
          eyebrow: "PLAY 01 · NOT EQUAL",
          playTitle: "Which event is holding the plot?",
          playLead: "Nell has let Cal think he cracked the cup. A dog barks. She tells him the truth. The lamp flickers.",
          focus: "Plot is not “everything that is narrated.”",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which event is plot, not a side detail?",
              options: [
                { t: "The dog barks.", ok: false, say: "Delete the dog and the false blame can still be corrected. It may set a mood. It is not holding the problem." },
                { t: "She tells him the truth after letting him take the blame.", ok: true, say: "Plot (情节) is the chain of events that creates the problem and moves it toward an answer. The telling is the event the problem cannot lose. The lamp and the dog are not in that chain unless a later sentence makes them matter." },
                { t: "The lamp flickers.", ok: false, say: "A flicker is a detail. You chose it because it is vivid, not because the blame depends on it." }
              ]
            },
            {
              kind: "choice",
              label: "A chain",
              prompt: "Which list is a plot, not a pile?",
              options: [
                { t: "Green rail, barking dog, flickering lamp.", ok: false, say: "Three details, no problem being answered. A pile of images is not a plot." },
                { t: "She hides the crack, he takes the blame, she tells, the blame ends.", ok: true, say: "Problem created, pressure, answer. That chain is the plot even before you give the parts fancy names." },
                { t: "A definition of porcelain, then a definition of blame.", ok: false, say: "Those are explanations. They are informative sentences, not a narrative chain." }
              ]
            }
          ],
          name: { title: "Plot (情节)", body: "Plot is the chain of events that creates a problem and answers it. Not every narrated moment is plot. Test by deletion: if the problem and its answer survive without the moment, the moment is a detail. A plot is more than a topic and more than a setting. It is not yet a theme. You can retell a plot as a plot summary. You still have not said which event is the turn." },
          exit: "You can separate the chain from the pile. The turn itself still needs a name, because the last sentence is often not it."
        },
        {
          id: "t11s2",
          concepts: ["climax"],
          tag: "GROWTH · 02",
          title: "The last sentence was only the washing",
          intro: "Readers call the ending the climax because it is last. Last is a position, not a turn.",
          bridgeTitle: "The confession changes what is possible. The clean cup does not.",
          bridge: "Order: she hides the crack; he takes the blame; she says “It was me”; they wash the cup; the kitchen is quiet. The quiet is last. The wash is vivid. The moment that pivots the story is the confession: before it, the blame is false; after it, the false blame cannot honestly continue. That pivot is the climax. The loudest or last moment is a guess until you find the pivot.",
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
          name: { title: "Climax (高潮)", body: "The climax is the moment of greatest tension at which the outcome pivots: after it, the old path is no longer the path the story can honestly take. It is not automatically the last sentence, the first sentence, or the loudest event. Find the pivot. The events before it build the problem. The events after it show the result. If you cannot find a pivot, do not invent one to decorate a list." },
          exit: "You can find a turn. A five-part picture of a story is useful, and it is about to be treated as if every story owed it all five parts."
        },
        {
          id: "t11s3",
          concepts: ["plot-stages"],
          tag: "GROWTH · 03",
          title: "One picture that fits this story",
          intro: "The five-stage model is a tool for stories that actually have those stretches.",
          bridgeTitle: "You can find the turn, and you still cannot say what the stretches around it are called",
          bridge: "You know the confession is the pivot. You do not yet have names for the stretch that lets the trouble exist, the stretch that hardens it, the cost after the turn, and what is left. For this story those stretches are real. Introduction, rising action, climax, falling action, and conclusion are the names of that tool. They are names for parts you can point at, not decorations you glue on.",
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
          name: { title: "Elements of plot (情节阶段)", body: "A useful tool for many stories has five parts: introduction (the situation and problem are set), rising action (the problem hardens), climax (the pivot), falling action (results and costs), and conclusion (what is left standing). Use the tool when you can point at those different jobs. The names match a picture of shape. They are not five equal events, and they are not a moral. The next step is the limit: some stories do not have all five, and forcing the picture invents parts." },
          exit: "You can use the tool on a story that fits it. A finished joke is about to be squeezed into five boxes it does not have."
        },
        {
          id: "t11s4",
          concepts: ["plot-stage-limits"],
          tag: "GROWTH · 04",
          title: "The tool does not fit, and the story is still finished",
          intro: "A model that cannot be refused will invent stages.",
          bridgeTitle: "The anecdote ends on the punch and has no falling action to point at",
          bridge: "“Nell opened the lunch box. The sandwich was the note she had been afraid to write. She laughed once.” A reader who must use five stages invents a falling action and a conclusion the text does not contain. The little story ends on its turn. An episodic chapter can also stop in the middle of a larger trouble. The five-stage picture is a teaching tool for stories that have that shape. It is not a law that every narrative must fill every box.",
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
                { t: "It has no plot, because it lacks five labels.", ok: false, say: "Plot is the chain, which this has: fear, discovery, laugh. The labels are the tool. Missing labels are not a missing plot." }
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
          bridge: "You can order a clock when the page is already in time order. This page is not. Wednesday’s stuck key is told first. Then the text goes to a winter three years earlier, when she bent the lock. If you call the winter a mistake and delete it, you may lose the reason Wednesday’s key matters. If you call every memory word a flashback, “she remembered to bring a coat” becomes a scene. A flashback is an earlier scene, shown after the present line has started.",
          anchor: "Does the present turn need the scene, or is it a detour?",
          eyebrow: "PLAY 05 · THE REACH BACK",
          playTitle: "Keep it only if the present uses it",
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
                { t: "Foreshadowing, because it is earlier.", ok: false, say: "It is told later, about an earlier time, and then unused. Foreshadowing is a detail planted for a later turn. You have not met a plant that the ending spends. Do not swap the names." }
              ]
            }
          ],
          name: { title: "Flashback (倒叙)", body: "A flashback is a scene from earlier in the story’s time, told after the present line of the story has already started. Page order and clock order disagree on purpose. The present turn either needs the scene or it does not. A single verb of memory (“she remembered her coat”) is not a flashback scene. Do not delete a flashback only to make the page match the clock. Do not keep it only because the dates were careful." },
          exit: "You can let the page leave the present and come back. An early detail that looks idle is a different problem: the ending may be the thing that gives it a job."
        },
        {
          id: "t11s6",
          concepts: ["foreshadowing"],
          tag: "GROWTH · 06",
          title: "The ribbon looked like paint until the coat was matched",
          intro: "Idle early is not the same as useless. Suspicion on page one is not the same as a plant.",
          bridgeTitle: "Delete the ribbon from the ending and the coat has nothing to match",
          bridge: "A blue ribbon in the boy’s pocket looks like unused description. The ending matches it to a coat: the rescuer knows the coat because of that ribbon. Delete the ribbon and the match breaks. That is foreshadowing: an early detail a later turn spends. A torn sleeve described early and used in every scene is not waiting. It is already working. A ribbon never used is not foreshadowing, no matter how specific it was.",
          anchor: "From the later turn, delete the early detail. If the hinge breaks, it was planted.",
          eyebrow: "PLAY 06 · FROM THE ENDING",
          playTitle: "What is the ribbon?",
          playLead: "Early: a blue ribbon in the pocket, never used. Late: the rescuer knows the coat because of that ribbon.",
          focus: "No later need, no plant.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              label: "Used",
              prompt: "The ending uses the ribbon. What was it?",
              options: [
                { t: "Atmosphere only. Pocket-color, deletable.", ok: false, say: "Delete it and the coat has nothing to match. The ending’s hinge breaks. Atmosphere would survive that deletion." },
                { t: "Foreshadowing: a detail whose job arrives when the coat is matched.", ok: true, say: "Foreshadowing (伏笔) is an early detail that looks idle until a later turn spends it. The test is deletion from the ending, not a mood of suspicion on page one." },
                { t: "The climax, moved to page one.", ok: false, say: "The turn is the match, not the pocket. The pocket waits for the match. A plant is not the pivot." }
              ]
            },
            {
              kind: "choice",
              label: "Unused",
              prompt: "The ribbon is never used. A torn sleeve, described early and noticed in every scene, identifies the coat. What is the ribbon?",
              options: [
                { t: "Still foreshadowing, because it was early and blue.", ok: false, say: "The ending did not spend it. Specific and early is not enough. Color is not a plant." },
                { t: "Unused detail. The sleeve was working the whole time, so it was not a plant waiting in silence.", ok: true, say: "A plant is earned by the later hinge. A detail that is load-bearing from the start is part of the ongoing plot or setting, not foreshadowing. Unused is unused." },
                { t: "A flashback. It came from the past.", ok: false, say: "Nothing jumped back in time. The ribbon is an object in the present scene. You swapped a plot term for a time term." }
              ]
            }
          ],
          name: { title: "Foreshadowing (伏笔)", body: "Foreshadowing is an early detail, line, or event that later turns out to prepare a turn. It often looks idle when you first meet it. The test is from the ending: delete it and see whether a later hinge breaks. A detail that works in every scene is not “waiting.” A detail the ending never uses is not foreshadowing. Do not call a guess on page one foreshadowing until the text spends it." },
          exit: "You can describe a plot without forcing every story into five boxes, and you can tell a plant from a detour. You cannot yet say what kind of world the story is in, or what feeling the room is building besides the facts."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
