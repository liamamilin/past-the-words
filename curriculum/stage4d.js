/* Stage 4d — Figurative language, irony, poetry, style. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t15",
      stage: 4,
      seed: "You can read a scene on the page or on a stage. What is a word doing when its ordinary meaning cannot be what happened?",
      seedGloss: "场面能读了，可如果一个词的普通意思不可能是真的，它在干什么？",
      chips: ["Like is not always a simile.", "The clock is not a person.", "Shrink it. If the job remains, it was size."],
      endTitle: "A loan has a kind. Size, human action, and a sensory picture are not the same kind.",
      nextSeed: "You can tell a simile, a metaphor, a personification, a wild size, and a sensory picture apart. What do you do with a phrase the language has frozen, or with a word that only a trade uses?",
      findings: [
        ["01", "Simile", "Figurative language is the nonliteral job. A simile announces it with like or as. A literal “like” is only a real resemblance."],
        ["02", "Metaphor", "A metaphor calls one thing the other, with no like or as. It does not have to give anyone a human action."],
        ["03", "Personification", "Personification gives a human action, feeling, or speech to something that is not human. It is not the definition of metaphor."],
        ["04", "Hyperbole", "Hyperbole fails by amount, not by kind. Shrink it. If the job remains, it was size."],
        ["05", "Imagery", "Imagery is language that appeals to the senses. It can be literal. It is not the name of every figure of speech."]
      ],
      steps: [
        {
          id: "t15s1",
          concepts: ["figurative", "simile"],
          tag: "THE SEED · 01",
          title: "The ordinary job of “like” can be a real resemblance",
          intro: "Not every “like” is a figure. Not every strange sentence is the same kind of strange.",
          bridgeTitle: "“She looks like her sister” can happen. “The key was like a small cold fish” cannot, as metal.",
          bridge: "A simile compares two things and usually uses like or as. But the word like does not automatically make a simile. “She looks like her sister” may be a literal comparison: the two people really look alike. “The key felt like a small cold fish in her hand” is different. A metal key is not a fish; the writer borrows the image of a fish to help us feel its shape and coldness. When you see like or as, ask whether the comparison is literal or whether one thing is being described through another.",
          anchor: "Like or as is a clue. The clue is not the definition. Ask whether the two sides are a figure.",
          eyebrow: "PLAY 01 · LIKE",
          playTitle: "Which “like” is a simile?",
          playLead: "Both sentences are grammatical. Only one borrows.",
          focus: "If the comparison could be a fact, it is not a simile.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which sentence is a simile?",
              options: [
                { t: "She looks like her sister around the mouth.", ok: false, say: "Like is here, and the resemblance can be literal. Nobody is borrowing a fish or a fire. Like does not automatically make a simile (明喻)." },
                { t: "The key was like a small cold fish in her hand.", ok: true, say: "The comparison is announced with like, and a key is not a fish. That is a simile: a stated figurative comparison. Figurative language (比喻性语言) is the wider name for this kind of nonliteral job." },
                { t: "She left the key on the table.", ok: false, say: "Nothing is compared. The ordinary event can happen. You do not need a figure." }
              ]
            },
            {
              kind: "choice",
              label: "As",
              prompt: "“Cal was as quiet as a shut door.” Simile or literal?",
              options: [
                { t: "Literal. Doors and boys are both quiet sometimes, so this is only a fact.", ok: false, say: "The sentence puts his quiet into the same slot as a shut door’s quiet, as a figure, not as a measurement. You are meant to feel the stillness, not to check a sound meter. The as announces a simile." },
                { t: "A simile. As announces a figurative comparison between his quiet and the door’s.", ok: true, say: "Same test as like. As can introduce a simile. It can also be an ordinary time word (“as she left”). Here it is the comparison frame, and the two sides are a figure." },
                { t: "Personification, because the door is quiet the way a person is.", ok: false, say: "The door is the thing he is compared to. The sentence does not give the door a human action. You reached for a later term too early." }
              ]
            }
          ],
          name: { title: "Figurative language and simile (比喻性语言与明喻)", body: "Figurative language uses words in a nonliteral way: the ordinary event is not what the sentence is claiming. A simile is a comparison that announces itself with like or as, where the two sides are a figure, not a literal fact. “Looks like her sister” can be literal. “Like a small cold fish” is a simile. The announcing word is the clue. The nonliteral comparison is the definition. Other figures live under the same umbrella and are not similes." },
          exit: "You can catch an announced comparison. A sentence can make the comparison by saying one thing is the other, and then there is no like to lean on."
        },
        {
          id: "t15s2",
          concepts: ["metaphor"],
          tag: "GROWTH · 02",
          title: "Nobody said “like,” and the key was still not a fish",
          intro: "Removing the announcing word does not return you to a literal event.",
          bridgeTitle: "“The key was a small cold fish” has the same loan and a different form",
          bridge: "A metaphor also makes a comparison, but it does not announce the comparison with like or as. “The key was a small cold fish in her hand” does not mean she is holding an animal. It asks us to picture the key through the shape and feeling of a fish. “The classroom was a zoo” may mean the room was noisy and uncontrolled. To understand a metaphor, ask what two things are being connected and which qualities are shared. Do not take the sentence literally if the surrounding scene makes that impossible.",
          anchor: "If it says one thing is the other, and the ordinary identity cannot be true, test for metaphor.",
          eyebrow: "PLAY 02 · NO LIKE",
          playTitle: "What is the unannounced comparison?",
          playLead: "The key was a small cold fish in her hand. She set it on the table.",
          focus: "A metaphor can be unpacked. It still has to fit the next sentence.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is “the key was a small cold fish” doing?",
              options: [
                { t: "A literal fact. She brought a fish in from the market.", ok: false, say: "The next act is setting a key down. A fish would be a new object. The realistic scene does not cash a literal fish. The ordinary identity fails." },
                { t: "A metaphor. It calls the key a fish, with no like or as, so you feel the cold living slip of it.", ok: true, say: "Metaphor (隐喻) is a comparison that says one thing is the other, or puts one thing in the other’s place, without like or as. Same image as the simile, different form." },
                { t: "A simile, because all comparisons are similes.", ok: false, say: "Simile is the announced form. If you call every comparison a simile, you cannot see what the missing like changed. The reader has to notice the impossibility alone." }
              ]
            },
            {
              kind: "choice",
              label: "Not a human act",
              prompt: "“The classroom was a zoo.” No animal speaks. Is this still a metaphor?",
              options: [
                { t: "No. A metaphor must give an object a human action.", ok: false, say: "That requirement belongs to a different figure. A metaphor can compare a loud room to a zoo without anyone acting like a person. Do not glue the definitions together." },
                { t: "Yes. The room is called a zoo. The noise and wildness are the loan. Nobody had to speak.", ok: true, say: "The identity is nonliteral. That is enough for metaphor. Human action is a separate question, and this sentence does not raise it." },
                { t: "It is literal, because classrooms can be messy.", ok: false, say: "Messy can be literal. “Was a zoo” is not a literal species claim. The exaggeration of kind-into-kind is the metaphor. Size-only exaggeration is still ahead." }
              ]
            }
          ],
          name: { title: "Metaphor (隐喻)", body: "A metaphor compares by saying or implying one thing is the other, without like or as. The ordinary identity is not true, and the borrowed qualities are the point. A metaphor does not have to personify. “The classroom was a zoo” is a metaphor and not a human action. A simile of the same image would add like or as. If the next sentence treats the identity as literal fact, you misread the figure. If the next sentence returns you to the real object, the metaphor can stand." },
          exit: "You can have a comparison with no human in it. “The clock ate the afternoon” adds a human action, and that addition is not “just another metaphor with the same test.”"
        },
        {
          id: "t15s3",
          concepts: ["personification"],
          tag: "GROWTH · 03",
          title: "The clock did a human thing. That is a further claim.",
          intro: "Metaphor and personification can overlap. They are not the same definition.",
          bridgeTitle: "“The afternoon was sand” borrows a substance. “The clock ate” borrows a human act.",
          bridge: "Personification gives a nonhuman thing a human action, feeling, or ability. “The clock ate the afternoon” gives a clock the human action of eating. A clock cannot literally eat time, but the sentence suggests that the afternoon passed or was used up. Not every metaphor is personification. “The afternoon was sand” compares one thing with another, but sand is not doing a human action. Ask two questions: Is the language nonliteral? And has a nonhuman thing been given something a person can do or feel?",
          anchor: "Find the human act. If there is none, do not say personification just because a metaphor is present.",
          eyebrow: "PLAY 03 · A HUMAN JOB",
          playTitle: "Which sentence gives a human action away?",
          playLead: "Keep the afternoon. Change only the loan.",
          focus: "A thing can be compared without being turned into a person.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which sentence is personification?",
              options: [
                { t: "The afternoon was sand in a cracked jar.", ok: false, say: "Sand is not doing a human action. This is a metaphor. Calling it personification (拟人) because it is figurative erases the human-action test." },
                { t: "The clock ate the afternoon while she was not watching.", ok: true, say: "Eating is a human, or at least a living mouth’s, action given to a clock. That is personification. It is also nonliteral, so it sits under figurative language. It is not “the same thing as metaphor, only people file it differently.” The human act is the difference." },
                { t: "She ate lunch at noon.", ok: false, say: "A person eating is literal. Personification gives the human action to something that is not a person." }
              ]
            },
            {
              kind: "choice",
              label: "A feeling",
              prompt: "“The wind worried at the latch.” Is the human part present?",
              options: [
                { t: "No. Wind can move a latch, so the sentence is only literal.", ok: false, say: "Wind can move a latch. “Worried” is a human feeling and persistence. The verb is the personification. A plain “the wind moved the latch” would have stayed literal." },
                { t: "Yes. Worry is a human action of mind, given to the wind.", ok: true, say: "Personification includes human feelings and speech, not only eating and walking. The latch scene can stay realistic as a whole. One verb can still be a personification inside it." },
                { t: "It is a simile, because worry is a comparison.", ok: false, say: "Nothing is announced with like or as, and the form is not “the wind was a worried person.” The wind is given the worrying. That is the personification test, passed without a simile’s frame." }
              ]
            }
          ],
          name: { title: "Personification (拟人)", body: "Personification gives human actions, feelings, or speech to something that is not human: an animal, an object, a force, an idea. “The clock ate the afternoon” is personification. “The afternoon was sand” is a metaphor and not personification, because sand is not being given a human act. The two can meet in one sentence, and the definitions still differ. Metaphor: a nonliteral identity or substitution. Personification: a human trait given to a nonhuman. Do not teach them as one test with two labels. A realistic story may use either figure without becoming a fantasy world, as long as the other characters do not obey the figure as a fact." },
          exit: "You can separate identity from human action. A mountain of rice is impossible in a different way: the kind of event is ordinary, and only the amount is wild."
        },
        {
          id: "t15s4",
          concepts: ["hyperbole"],
          tag: "GROWTH · 04",
          title: "Shrink it. The plate is still a plate.",
          intro: "Not every impossible word is a new kind of event.",
          bridgeTitle: "The clock could not be saved by making the afternoon shorter. The rice can.",
          bridge: "Hyperbole is deliberate exaggeration. “I have a mountain of rice on my plate” does not mean there is a real mountain in the kitchen. It means there is far more rice than usual. A useful test is to reduce the statement to its ordinary size: “There is a very large serving.” If the meaning survives, the original may be hyperbole. But do not label every unusual image as exaggeration. A real mountain is a real place. A metaphor connects unlike things. Personification gives human actions to nonhuman things. Hyperbole deliberately makes the amount or size too large to be literal.",
          anchor: "If a smaller amount keeps the job, the excess was the point.",
          eyebrow: "PLAY 04 · SHRINK IT",
          playTitle: "Does shrinking save the sentence?",
          playLead: "Two sentences. Only one breaks by size.",
          focus: "Kind and size are different failures.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The rice",
              prompt: "“She had a mountain of rice and still finished before dark.”",
              options: [
                { t: "She was outdoors, on stone.", ok: false, say: "The next beat is a meal and an evening. A real mountain has left the sentence." },
                { t: "More rice than a usual plate. The amount is inflated so you feel it.", ok: true, say: "Hyperbole (夸张) is deliberate exaggeration of amount or degree. Shrink it and the job remains. The kind of act, eating rice, is ordinary." },
                { t: "The same break as the clock. Rice cannot be eaten.", ok: false, say: "Rice can be eaten. Only the amount is wild. You used the personification test on a size problem." }
              ]
            },
            {
              kind: "choice",
              label: "The clock again",
              prompt: "Can you shrink “The clock ate the afternoon” into an ordinary event by making the afternoon shorter?",
              options: [
                { t: "Yes. A short afternoon is edible.", ok: false, say: "No shorter afternoon makes a clock an eater. Size is not the break. You are back to personification, a loan of a human act." },
                { t: "No. At every size, clocks do not eat. This is not hyperbole.", ok: true, say: "If no honest size makes the action possible, you do not have hyperbole. The shrink test is how you tell size from kind." }
              ]
            }
          ],
          name: { title: "Hyperbole (夸张)", body: "Hyperbole is exaggeration for effect, usually of amount or degree. The ordinary kind of act can happen, and only the size will not. Shrink the claim. If the job remains, it was hyperbole. If the act is impossible at every size, you have a different figure, such as personification or metaphor. A literal mountain in a travel paragraph is not hyperbole. The next sentence has to be able to survive the shrink. Hyperbole can be funny or serious. The test is the size, not the smile." },
          exit: "You can tell a wild amount from a wild kind. A sentence can also make you see, hear, or taste, without comparing and without exaggerating."
        },
        {
          id: "t15s5",
          concepts: ["imagery"],
          tag: "GROWTH · 05",
          title: "The tea skinned over, and nothing was compared",
          intro: "Sensory language is imagery. It can be literal. Figurative language can also make an image, and the names still differ.",
          bridgeTitle: "“Justice” does not give you a sense. “The tea skinned over” does.",
          bridge: "Imagery is language that helps the reader sense a scene. It can help you see color and shape, hear a sound, feel a surface, smell food, or taste something. “The tea skinned over” helps us picture a surface forming on the drink. “The kitchen smelled of cold metal” gives a smell. A word such as justice names an idea, but it does not create a sensory picture by itself. Imagery can use a metaphor or simile, but it does not have to. Ask what you can see, hear, feel, smell, or taste because of the words.",
          anchor: "Which sense could check this phrase? If none, it is not imagery yet.",
          eyebrow: "PLAY 05 · A SENSE",
          playTitle: "Which line is imagery?",
          playLead: "Stay with the kitchen. Do not require a comparison.",
          focus: "Atmosphere often uses imagery. The terms are not duplicates. Imagery is the sensory wording. Atmosphere is the pressure those details build.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which line is imagery?",
              options: [
                { t: "The idea of blame is complicated.", ok: false, say: "Complicated blame is an idea. No eye, ear, nose, tongue, or hand can catch it. Imagery (意象) needs sensory language." },
                { t: "The tea skinned over, and the spoon stuck.", ok: true, say: "You can see the skin and feel the stuck spoon. That is imagery, and it is literal. A figure of speech was not required." },
                { t: "Nell is the protagonist.", ok: false, say: "That is a structural name. It does not put a sense in the room." }
              ]
            },
            {
              kind: "choice",
              label: "Figure and image",
              prompt: "“The key was a small cold fish.” Does this metaphor also give you imagery?",
              options: [
                { t: "No. A metaphor cannot be imagery. One sentence, one label.", ok: false, say: "The labels answer different questions. Metaphor names the comparison form. Imagery names the sensory picture. Cold and the slip of a fish are sensory. Both names can be true." },
                { t: "Yes. The cold fish gives touch and sight, and the form is still a metaphor.", ok: true, say: "Use both words when both tests pass. Do not collapse them. A metaphor with no sensory detail (“her mood was a verdict”) can fail the imagery test and pass the metaphor test." },
                { t: "It is only hyperbole, because fish are larger than keys.", ok: false, say: "The point is not a measurable extra size. The point is the kind of thing the key is called. Shrink is the wrong tool here." }
              ]
            }
          ],
          name: { title: "Imagery (意象)", body: "Imagery is language that appeals to the senses: sight, sound, smell, taste, or touch. It can be literal, like tea skinning over. It can be figurative, like a key that is a cold fish. Imagery is not a synonym for figurative language. A figure with no sensory content is not imagery. A sensory sentence with no comparison is not a simile or a metaphor. Atmosphere is the mood-pressure built from such details across a scene. Imagery is the wording that gives you the sense." },
          exit: "You can tell a simile, a metaphor, a personification, a wild size, and a sensory picture apart. A phrase the language has already frozen, and a word that only a trade uses, will not pass these tests cleanly."
        }
      ]
    },
    {
      id: "t16",
      stage: 4,
      seed: "You can tell a simile, a metaphor, a personification, a wild size, and a sensory picture apart. What do you do with a phrase the language has frozen, or with a word that only a trade uses?",
      seedGloss: "比喻的种类能分了，可一句已经被语言冻住的话，或者一行当才用的词，又该怎么处理？",
      chips: ["Leave the heart alone.", "Strike the set.", "I’m fixin’ to is not a mistake."],
      endTitle: "Some meanings are units, some belong to a group, and some clashes are still ahead.",
      nextSeed: "A phrase can be a unit, and a thing in the story can keep a second job. When the words and the situation pull apart on purpose, what kind of pull is it?",
      findings: [
        ["01", "Idiom", "An idiom’s meaning is the unit, not the sum of the parts. Unpack the picture only when the text wakes it."],
        ["02", "Jargon", "Jargon is a special use inside a group or trade. A hard word is not jargon just because it is hard."],
        ["03", "Dialect", "Dialect is a pattern of speech tied to a group or place. It is not “wrong English,” and it can do character work."],
        ["04", "Word usage", "Word usage is the choice of the word that carries the right meaning and force. A near neighbor can change the event."],
        ["05", "Wordplay", "Wordplay keeps two meanings visible at once. Delete one and the play dies."],
        ["06", "Symbol", "A symbol is a concrete thing that also carries a meaning beyond its literal sense. Repetition is evidence, not a requirement. A private association is not evidence."]
      ],
      steps: [
        {
          id: "t16s1",
          concepts: ["idiom"],
          tag: "THE SEED · 01",
          title: "Do not perform surgery on a frozen phrase",
          intro: "The heart test and the shrink test both over-read a unit people already understand.",
          bridgeTitle: "“Get to the heart of the problem” does not invite anatomy",
          bridge: "An idiom is a familiar phrase whose meaning is understood as a whole, not by adding up each word's literal meaning. “Get to the heart of the problem” means find the central part of the problem. It does not ask anyone to find a body organ. Learn the phrase as a unit. Sometimes a writer deliberately wakes up the old picture behind an idiom—for example, by mentioning an actual heart after using the phrase. Until the text gives that extra clue, do not perform a literal word-by-word translation of a familiar expression.",
          anchor: "Leave the unit alone unless the text spends the original picture.",
          eyebrow: "PLAY 01 · ASLEEP OR AWAKE",
          playTitle: "Unpack it, or leave it?",
          playLead: "A unit is a convention. You do not derive why the language picked a heart.",
          focus: "The following lines decide whether the picture is awake.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "“Get to the heart of the problem before you rewrite the ending.”",
              options: [
                { t: "Unpack the anatomy. The problem has an organ.", ok: false, say: "Nothing in the sentence uses a body. You invented the picture. The idiom (习语) means the part that matters." },
                { t: "Keep the unit. It means the central part that matters.", ok: true, say: "The phrase is asleep as a picture. Idioms are learned as wholes. A fresh metaphor would still be building the image. This one is cashed as one piece." },
                { t: "It is hyperbole. The heart is unusually large.", ok: false, say: "Shrinking it does not leave a smaller version of the same claim. Size is not the job." }
              ]
            },
            {
              kind: "choice",
              label: "Awake",
              prompt: "“She had a mountain of work. She packed a rope and started at the south ridge.”",
              options: [
                { t: "Still just the unit “a lot of work.” The rope is a hobby.", ok: false, say: "A rope and a ridge spend the picture as a picture. The unit has been woken into a metaphor the text is actually using." },
                { t: "The text woke the picture. The work is being treated as a mountain you could climb.", ok: true, say: "Unpack when later lines spend the original image. Not before. Some idioms began as metaphors. They stay units until the passage brings the picture back." }
              ]
            }
          ],
          name: { title: "Idiom (习语)", body: "An idiom is a fixed phrase whose meaning is not the total of the ordinary meanings of its words. “Get to the heart of the problem” means “reach what matters.” You do not invent a story about why the language chose a heart. Some idioms started as metaphors and now work as units; a metaphorical phrase in ordinary speech is often this kind of frozen loan. Unpack the picture only when the passage wakes it with further details that spend the image. Until then, translate the unit and move on." },
          exit: "You can leave a frozen phrase asleep. A word can be ordinary in the dictionary and special inside a job, and the special use is not an idiom."
        },
        {
          id: "t16s2",
          concepts: ["jargon"],
          tag: "GROWTH · 02",
          title: "“Strike the set” does not mean hit it",
          intro: "A hard science word and a group’s private verb are not the same problem.",
          bridgeTitle: "The new actor swings a hand at the scenery because nobody translated the verb",
          bridge: "Jargon is specialized vocabulary used by a particular job, subject, or group. In theater, “strike the set” means take down the scenery after a performance. Someone who knows only the everyday meaning of strike may think it means hit the scenery. The word is not meaningless; it has a special meaning in that work setting. When you meet jargon, ask what group is using it and what the word means in that group. A difficult school or science term may simply have a public definition, while jargon often depends on knowing the work or community.",
          anchor: "Ask who is expected to know this use. If the answer is “that trade,” you are in jargon.",
          eyebrow: "PLAY 02 · THE TRADE WORD",
          playTitle: "Which word is jargon here?",
          playLead: "Do not call every unfamiliar word jargon. Do not call an idiom a trade secret.",
          focus: "The ordinary meaning can be actively misleading.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "In the sentence “Strike the set before you go home,” spoken in a theater, what is strike?",
              options: [
                { t: "The ordinary verb. Someone should hit the set.", ok: false, say: "That reading follows the common verb and wrecks the job. In this group, strike means take the set apart. The misleading ordinary sense is the jargon problem." },
                { t: "Jargon. Inside theater, it means take the set down.", ok: true, say: "Jargon (行话) is language with a special meaning for a particular group or trade. You learn it from that group’s use, not by adding up the common senses, and not by calling it an idiom of everyday speech." },
                { t: "A simile. The set is like a match being struck.", ok: false, say: "Nothing compares. You reached for a figure because the verb felt strange. The strangeness is a group meaning." }
              ]
            },
            {
              kind: "choice",
              label: "Not jargon",
              prompt: "A science page says “photosynthesis” and defines it as how plants make food from light. Is that jargon in the same sense?",
              options: [
                { t: "Yes. Any hard word is jargon.", ok: false, say: "Hard is not the test. This word is a public technical term being defined for the reader. It is not a hidden trade verb that means the opposite of its ordinary look." },
                { t: "No. It is a technical term the text is teaching in the open. Jargon is the in-group use that outsiders are expected to already share, or that replaces a plain word.", ok: true, say: "Keep the boundary. Vocabulary you are being taught is not the same as jargon that assumes you are already inside the job. A kitchen “eighty-six the soup” (do not serve it) would be jargon. A defined science word on a student page is a term." },
                { t: "It is dialect, because scientists live in a place.", ok: false, say: "A subject is not a region’s speech pattern. Dialect is the next distinction, and this word is not it." }
              ]
            }
          ],
          name: { title: "Jargon (行话)", body: "Jargon is the special vocabulary of a group, trade, or activity. Inside that group it is efficient. Outside, the ordinary meaning can mislead, as when strike means “take down” rather than “hit.” A hard word with a definition the text explains is a technical term you can learn as vocabulary. It is not jargon merely because it is difficult. An idiom is a fixed phrase of the common language. Jargon belongs to a smaller group. Translate jargon when the group’s meaning is the one the sentence is using." },
          exit: "You can translate a trade. A pattern of grammar and words that marks a home place is not a trade verb, and it is not a mistake to be corrected into nothing."
        },
        {
          id: "t16s3",
          concepts: ["dialect"],
          tag: "GROWTH · 03",
          title: "The meaning survived the pattern",
          intro: "Correcting dialect into textbook English can keep the meaning or quietly change it. Mocking it is not reading.",
          bridgeTitle: "“I’m fixin’ to shut the door” is about to shut the door",
          bridge: "A dialect is a way of speaking used by a community. It may have its own pronunciation, grammar patterns, and vocabulary. A character who says, “I'm fixin' to shut the door,” may mean, “I'm about to shut the door.” The meaning is clear even though the pattern differs from another speaker's English. Dialects are not failed attempts at one correct voice. They can show where a character comes from or how people speak in a family or community. Do not confuse dialect with jargon: jargon is specialized vocabulary; dialect is a broader pattern of speech.",
          anchor: "Ask what the line means, then ask what the pattern shows about the speaker. Do not stop at “this is not how I talk.”",
          eyebrow: "PLAY 03 · THE PATTERN",
          playTitle: "What do you do with Cal’s line?",
          playLead: "I’m fixin’ to shut the door.",
          focus: "Translation can be respectful. Erasing the speaker is not reading.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the accurate reading of Cal’s line?",
              options: [
                { t: "It has no meaning until it is rewritten in a textbook pattern.", ok: false, say: "The meaning is available: he is about to shut the door. Refusing the pattern refuses the speaker. Dialect (方言) is a variety of a language, not a blank." },
                { t: "He is about to shut the door. The pattern is dialect, and it can mark who he is.", ok: true, say: "You keep the meaning and the pattern. Dialect is a way of speaking tied to a region, community, or group. In a story it is often characterization. It is not a mistake you score as inaccurate reading." },
                { t: "It is jargon for carpenters.", ok: false, say: "No trade meaning replaced an ordinary verb. The whole shape of the sentence is a community pattern. That is dialect, not a single job-word." }
              ]
            },
            {
              kind: "choice",
              label: "Narrator and speaker",
              prompt: "The narrator writes, “Cal said he was about to shut the door,” after Cal’s line “I’m fixin’ to.” What is going on?",
              options: [
                { t: "The narrator corrected an error, so the dialect was invalid.", ok: false, say: "The narrator chose a different pattern. That contrast can show distance between the telling voice and Cal. It does not prove Cal’s line was broken English." },
                { t: "Two patterns. The dialogue keeps Cal’s dialect. The narrator uses another. Both can be intentional.", ok: true, say: "Word patterns are choices. Dialect in dialogue is a choice about the character. A narrator who does not share it is a choice about the voice. Read the contrast. Do not “fix” the dialogue and lose the person." },
                { t: "The narrator is using personification.", ok: false, say: "Nobody nonhuman got a human act. You grabbed a figure because two styles were on the page." }
              ]
            }
          ],
          name: { title: "Dialect (方言)", body: "Dialect is a variety of language spoken by a group or region: its words, its sounds as spelling shows them, and its patterns. In reading, dialect is not “incorrect English.” It carries meaning, and it often characterizes a speaker’s place, community, or relationship. You may restate the meaning in another pattern so you can check it. You do not mock the pattern or delete it and pretend the character has no speech. Dialect is not jargon. Jargon is a special vocabulary of a trade. A narrator may use a different dialect from a character on purpose." },
          exit: "You can hear a pattern without erasing it. Two words can share a topic and still not share a force, and the writer’s pick is the next piece of evidence."
        },
        {
          id: "t16s4",
          concepts: ["word-usage"],
          tag: "GROWTH · 04",
          title: "“Whispered” cannot be what she did to the door",
          intro: "Usage here is the reading question: why this word, with this force, and not the neighbor.",
          bridgeTitle: "Shut, slammed, and tapped are three different events",
          bridge: "Word choice affects exactly what action a reader imagines. “She shut the door” gives a plain action. “She slammed the door” adds force and may suggest anger. “She tapped the door” describes a light touch and may not mean she closed it at all. A writer should choose a verb that fits the action and the feeling the passage supports. The reader should check the same thing: does the word fit what actually happened? A vivid word is not automatically a better word. It is better only when its meaning matches the event.",
          anchor: "Swap the near word. If the event’s force changes, the usage was doing work. If the sentence breaks, the word did not fit.",
          eyebrow: "PLAY 04 · THE NEAR WORD",
          playTitle: "Which word can do this job?",
          playLead: "The door, the voice, and the force have to match.",
          focus: "A more exciting verb is not a better usage if it lies about the force.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "The passage shows a small, careful touch so Cal will not wake. Which usage fits?",
              options: [
                { t: "She slammed the door.", ok: false, say: "Slammed brings force and noise. It contradicts the careful quiet. Usage (用词) that fights the situation is the wrong word, even if it is vivid." },
                { t: "She tapped the door shut.", ok: true, say: "Tapped keeps the small force. The right word is the one whose meaning and strength match the event. That is word usage in reading: notice the choice, and notice what a near word would have done instead." },
                { t: "She whispered the door.", ok: false, say: "Whisper needs a listener or words, not a door as the object you whisper. The sentence does not fit English usage. Vivid and ungrammatical-in-role is not the same as a strong verb." }
              ]
            },
            {
              kind: "choice",
              label: "A force change",
              prompt: "The writer changes “Nell said it was her fault” to “Nell admitted it was her fault.” What changed?",
              options: [
                { t: "Nothing. Said and admitted are twins.", ok: false, say: "Admitted carries reluctance or a hard truth. Said is neutral. The event’s social force changed. That is the usage doing work." },
                { t: "The speech is now framed as a hard concession, not a neutral report of talk.", ok: true, say: "You read the choice. Word usage is part of characterization and intent. The fact of the confession can stay while the force shifts." },
                { t: "It became dialect.", ok: false, say: "Both words can live in the same dialect. The change is force, not a community pattern." }
              ]
            }
          ],
          name: { title: "Word usage (用词)", body: "Word usage, in reading, is the fit of a word to its job: the right meaning, the right force, and a role the sentence can actually give it. “Slammed,” “shut,” and “tapped” are not interchangeable, because the event changes. A word that cannot take the object the writer gave it fails usage. Choosing a more specific word is a writer’s technique. Your job is to notice what the chosen word adds or refuses, not to run a separate grammar course. Synonyms are not twins." },
          exit: "You can feel a word’s force. A joke that needs two meanings at once will die if you pick only the “serious” one."
        },
        {
          id: "t16s5",
          concepts: ["wordplay"],
          tag: "GROWTH · 05",
          title: "Both meanings have to stay visible",
          intro: "Wordplay is not just a hard word and not just an idiom. It spends two senses on purpose.",
          bridgeTitle: "“Strike” is a joke only if the theater meaning and the hit both stay in the room",
          bridge: "A pun is wordplay that uses two meanings or two similar-sounding words at once. “Don't strike the actors; strike the set” plays on two meanings of strike: hit someone and take down the scenery. The joke works because both meanings stay active. If you read only the theater meaning, you miss the warning. If you read only the everyday meaning, you miss the instruction. When you find a pun, name both meanings and explain why the sentence needs both. A phrase that has only one intended meaning is not a pun just because one word has several dictionary definitions.",
          anchor: "Name both meanings. If the sentence only works with one, it is not wordplay.",
          eyebrow: "PLAY 05 · BOTH AT ONCE",
          playTitle: "What does the joke need?",
          playLead: "Don’t strike the actors; strike the set.",
          focus: "Clever is not the test. Two live meanings are.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What makes this line wordplay?",
              options: [
                { t: "It uses a long word.", ok: false, say: "Length is not play. Wordplay (文字游戏) needs two meanings working together. Strike is short and still does it." },
                { t: "Strike means “hit” for the actors and “take down” for the set, and the line wants both.", ok: true, say: "A pun is wordplay that keeps two senses visible. The semicolon is doing a turn from one sense to the other. Lose either sense and the sentence becomes a plain warning or a plain instruction." },
                { t: "It is an idiom, so you should ignore both pictures.", ok: false, say: "An idiom wants the unit and not the picture. This line wants you to notice the picture of hitting and the jargon. That is the opposite instruction." }
              ]
            },
            {
              kind: "choice",
              label: "Not a pun",
              prompt: "“Strike the set before you go.” No second meaning is hinted. Is it still wordplay?",
              options: [
                { t: "Yes. Any jargon is a joke.", ok: false, say: "Jargon can be confusing. It is not automatically playful. Nobody invited the “hit” meaning. Reading a joke that is not there is the twin of missing one that is." },
                { t: "No. Only the theater meaning is active. One live meaning is not wordplay.", ok: true, say: "Wordplay dies when the second meaning is not in play. This is jargon in a plain instruction. You already know how to translate it." }
              ]
            }
          ],
          name: { title: "Wordplay (文字游戏)", body: "Wordplay uses language’s double possibilities on purpose: a pun, a twist, a name that means two things. Both meanings have to stay visible for the effect to work. If you choose only the “serious” meaning, you miss the play. If the context never wakes the second meaning, do not invent a pun. Wordplay is not an idiom, which cashes one unit, and not jargon alone, which cashes the group’s meaning. It is the moment the text spends more than one meaning at once." },
          exit: "You can keep two senses alive in one line. An object can also stay itself and carry a further meaning. That is no longer a pun, and a repeat is not what will decide it."
        },
        {
          id: "t16s6",
          concepts: ["symbolism"],
          tag: "GROWTH · 06",
          title: "The cup stayed a cup, and it kept a second job",
          intro: "A symbol is not every object, and it is not a metaphor you translate once and throw away.",
          bridgeTitle: "The cup stays a cup. A blue shelf is not sadness just because you think of sadness.",
          bridge: "A symbol is an object, person, place, or action that carries meaning beyond its literal role in the story. The cracked cup is still a cup: Nell hides it, it causes a false blame, and the characters wash it. The story may also use the cup to represent the hidden mistake and the truth that is eventually brought into the open. That second meaning is supported by how the cup returns and changes across the story. Do not assign a symbol because you personally associate a color or object with an idea. Point to the repeated use, contrast, or character reaction that gives it a second job.",
          anchor: "It stays itself and carries more. Point at the text. Do not require a repeat, and do not accept a private code.",
          eyebrow: "PLAY 06 · THE SECOND JOB",
          playTitle: "What can the cup carry?",
          playLead: "Hidden, it holds a false blame. Washed in the open, the blame ends. It is still a cup.",
          focus: "Repetition is one kind of evidence. A single placed weight can be another. A mood you brought is neither.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "What is the careful reading of this cup?",
              options: [
                { t: "Only a cup. Objects never mean more than themselves.", ok: false, say: "The story matches the cup’s state to the blame’s state. Refusing a second job ignores that evidence. Symbolism (象征) is a concrete thing carrying meaning beyond its literal sense. The literal cup still has to stay." },
                { t: "A real cup that also carries the blame they will not name. It stays a cup. The repetition is evidence, not a rule that a symbol must repeat.", ok: true, say: "A symbol remains itself and carries a further meaning the text supports. Here the repeated match of cup and blame is the evidence. A different text could support a symbol that appears once. You do not throw away the washing." },
                { t: "Not a cup at all. The word only means “guilt,” so there is nothing to wash.", ok: false, say: "That is how a metaphor can work in one sentence. A symbol in a story is still in the story as a thing. If there is nothing to wash, you deleted the surface. Literal and symbolic meaning can both stand." }
              ]
            },
            {
              kind: "choice",
              label: "One mention",
              prompt: "Two shelves appear once each. Shelf A is “a blue shelf,” and nothing else points at it. A reader says blue means sadness. Shelf B is the only thing she will not look at, and the paragraph ends on that refusal. Which reading is fair?",
              options: [
                { t: "Shelf A is a symbol of sadness, because blue always means that.", ok: false, say: "A color tradition or a private association is not evidence inside this paragraph. You cannot declare a symbol from that alone." },
                { t: "Neither can be a symbol, because each appears only once.", ok: false, say: "Recurrence is one kind of evidence, not a necessary condition. A single appearance can carry meaning beyond itself when the text places weight on it." },
                { t: "Shelf B has textual evidence: the refusal and the closing placement. Shelf A does not. One appearance is allowed.", ok: true, say: "A symbol is a concrete thing with a meaning beyond its literal sense, supported by context, placement, contrast, or a character’s reaction. Repetition can help and is not required. “Blue means sadness” is speculation unless this text spends it." }
              ]
            }
          ],
          name: { title: "Symbolism (象征)", body: "A symbol is a concrete thing in the work — an object, a place, an event — that stays itself and also carries a meaning beyond its literal sense. The cracked cup can remain a cup and carry the blame. Literal and symbolic meaning can coexist. Recurrence is one kind of evidence, not a necessary condition. A single appearance can be symbolic when context, placement, contrast, or a character’s reaction supports the further meaning. A personal association, or a tradition the text never uses, is not enough. Symbolism is not one metaphor you translate and then throw away, and it is not a private code in which every blue object means sadness." },
          exit: "A thing in the story can keep a second job, and a phrase can be a unit. When the words and the situation pull apart on purpose, you still need the kind of pull."
        }
      ]
    },
    {
      id: "t17",
      stage: 4,
      seed: "A phrase can be a unit, and a thing in the story can keep a second job. When the words and the situation pull apart on purpose, what kind of pull is it?",
      seedGloss: "短语可以是一个整体，事物也可以另有一职。可如果话和局面故意拧着，这是哪一种拧？",
      chips: ["Lovely weather, and he shuts the window.", "The plan produces the opposite.", "You know. She does not."],
      endTitle: "Irony has forms. A lie, a surprise, and a clash are not interchangeable.",
      nextSeed: "You can name the kind of clash. How does a poem make a stop, a rhyme, or a beat that a plain paragraph does not?",
      findings: [
        ["01", "Verbal irony", "The speaker says something unlike what they mean, and the situation shows they want the gap noticed. A lie wants to be believed."],
        ["02", "Situational irony", "What happens is sharply unlike what was intended or expected. Not every surprise qualifies."],
        ["03", "Dramatic irony", "The audience knows something important that a character does not, and the character’s words are heard against that knowledge."]
      ],
      steps: [
        {
          id: "t17s1",
          concepts: ["irony-verbal"],
          tag: "THE SEED · 01",
          title: "He does not want you to believe the weather report",
          intro: "A clash the speaker means you to notice is not the same as a lie.",
          bridgeTitle: "“Lovely weather,” and the window shuts on the rain",
          bridge: "Verbal irony happens when a speaker's words are different from what the speaker really means, and the speaker expects the listener to notice the difference. “Lovely weather,” he says while rain pours through the open window. He is not trying to convince anyone that the weather is lovely. The mismatch is the point. A lie is different: a person who says “I did not take the milk” while knowing they did wants others to believe the false statement. When you read a possible example of verbal irony, ask whether the speaker intends the words literally or wants the contrast to be noticed.",
          anchor: "Point at both sides of the gap. Then ask whether the speaker wants the gap seen.",
          eyebrow: "PLAY 01 · THE GAP IN THE WORDS",
          playTitle: "Is the clash one he wants noticed?",
          playLead: "A suspicion that people sometimes joke is not yet irony.",
          focus: "If the next act agrees, do not invent a trick.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "“Lovely weather,” he said, and shut the window on the rain.",
              options: [
                { t: "He likes the rain. Believe the adjective.", ok: false, say: "He shuts the window on it. The adjective and the act pull apart. Believing the adjective ignores the act." },
                { t: "Verbal irony. The words say pleasant. The rain and the window say he means the opposite, and he wants that gap noticed.", ok: true, say: "Verbal irony (言语反讽) is saying something clearly unlike what you mean, with the situation or tone showing the real point. He is not filing a weather report." },
                { t: "A lie. He hopes you will pack for sunshine.", ok: false, say: "A liar wants the false side believed. He shuts the window in front of you, which spends the truth. The gap is the point, so it is irony, not a deception." }
              ]
            },
            {
              kind: "choice",
              label: "No gap",
              prompt: "“Perfect,” she said, and asked for a second bowl.",
              options: [
                { t: "There must be verbal irony. Praise is often a joke.", ok: false, say: "A possible joke in life is not a clash the text has spent. Her second bowl agrees with the praise. Do not import irony from a habit." },
                { t: "No verbal irony. The next act agrees with the words.", ok: true, say: "Both sides match. Verbal irony needs a gap the text shows. Agreement is a sincere line, or at least a line you have no evidence to flip." }
              ]
            }
          ],
          name: { title: "Verbal irony (言语反讽)", body: "Verbal irony is a speaker saying something unlike what they mean, while the situation, the tone, or the next act shows the gap and shows that they want it noticed. It is one form of irony (反讽), not the whole of it. A lie is not verbal irony: a liar wants to be believed, and an ironic speaker wants the clash understood. Sarcasm is a sharp, often biting kind of verbal irony, not a separate opposite. If you cannot point at both sides of the gap, you have a sincere sentence and a suspicion." },
          exit: "You can hear a speaker spend a gap. A plan can also spend a gap without anyone saying the opposite: the result itself is the opposite of the aim."
        },
        {
          id: "t17s2",
          concepts: ["irony-situational"],
          tag: "GROWTH · 02",
          title: "The fire drill started the only fire",
          intro: "Nobody has to say the opposite. The outcome does the clashing.",
          bridgeTitle: "They moved the lamp away from the curtain so the house would be safe, and the move knocked it into the curtain",
          bridge: "Situational irony happens when the result sharply reverses what someone intended or what the situation led us to expect. Nell moves a lamp away from a curtain to prevent a fire. The cord catches, the lamp falls, and the curtain catches fire. The action meant to make the room safer causes the danger. That reversal is more than an ordinary surprise. Rain on a picnic may be disappointing, but it is not automatically irony. Ask: What did the person expect or intend? What actually happened? Is the difference a sharp reversal?",
          anchor: "Name the aim or the fitted expectation. Name the result. The result has to undo that aim, not merely add bad luck.",
          eyebrow: "PLAY 02 · THE AIM AND THE RESULT",
          playTitle: "Which outcome is situational irony?",
          playLead: "Sincere words can sit inside an ironic situation.",
          focus: "Bad luck is not automatically irony.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which is situational irony?",
              options: [
                { t: "She studies so she will pass, and she passes.", ok: false, say: "The result matches the aim. Situational irony (情境反讽) needs a sharp reversal, not a success." },
                { t: "She moves the lamp to prevent a fire, and that move starts the fire.", ok: true, say: "The aim was safety. The result is the fire she was preventing. The situation contradicts the intention. Nobody had to speak an opposite adjective." },
                { t: "She says “lovely weather” in the rain.", ok: false, say: "That is verbal irony, which you already separated. The clash is in the words, not in a plan’s result." }
              ]
            },
            {
              kind: "choice",
              label: "Mere surprise",
              prompt: "The picnic is rained out. Nobody had said it would be dry as part of a plan the rain then reverses in a pointed way. It just rains. Is that situational irony?",
              options: [
                { t: "Yes. Any disappointment is irony.", ok: false, say: "Then the word would mean “something unfortunate,” and you could not pick out a reversal. Irony is narrower." },
                { t: "No. A surprise or a disappointment is not irony unless the result undoes an aim or a strongly fitted expectation.", ok: true, say: "Keep the boundary. Situational irony is a reversal of intention or of what the situation itself seemed to promise. Weather can be part of one, as when a rainmaker’s demonstration floods the dry festival. Rain alone is weather." }
              ]
            }
          ],
          name: { title: "Situational irony (情境反讽)", body: "Situational irony is a gap between what is intended or strongly expected and what happens. The result undoes the aim. It does not require a speaker to say the opposite. It is not every surprise and not every disappointment. Verbal irony lives in what is said. Situational irony lives in what results. A sentence can contain both only if both gaps are actually there. Name the aim, name the result, and show the reversal. If you cannot, you have an event, not this form." },
          exit: "You can see a result undo a plan. A third gap appears when you know something a person on the page does not, and their confident line is heard against your knowledge."
        },
        {
          id: "t17s3",
          concepts: ["irony-dramatic"],
          tag: "GROWTH · 03",
          title: "You saw the cup in her sleeve. He praises her for being careful with dishes.",
          intro: "If the reader does not know either, the gap is suspense, not dramatic irony.",
          bridgeTitle: "Cal’s compliment is sincere, and it is painful because you know where the cup is",
          bridge: "Dramatic irony happens when the audience knows something important that a character does not. We see Nell hide the cracked cup in her sleeve. Cal does not see it, so he sincerely praises her for being careful with dishes. The reader understands his words differently because we know what he does not. If the reader also does not know where the cup is, there is suspense instead: we are waiting to discover the answer. Verbal irony depends on a speaker's meaning; dramatic irony depends on a gap between the audience's knowledge and a character's knowledge.",
          anchor: "Who knows? If you and a character know the same amount, you do not have dramatic irony yet.",
          eyebrow: "PLAY 03 · YOU KNOW",
          playTitle: "Who is inside the gap?",
          playLead: "You have seen the sleeve. Cal has not.",
          focus: "Knowledge the audience has and the character lacks: that is the form.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "Cal calls her careful, and you have seen the hidden crack. What is that?",
              options: [
                { t: "Verbal irony, because someone is wrong.", ok: false, say: "Cal means his words. He is not spending a gap he knows about. The gap is between his knowledge and yours. That is dramatic irony (戏剧性反讽), not verbal irony." },
                { t: "Dramatic irony. You know about the cup. He does not. His praise is heard against that.", ok: true, say: "The audience’s extra knowledge changes the line. The character is sincere. The scene is not, for you. The form is the unequal knowledge." },
                { t: "Situational irony, because compliments are nice.", ok: false, say: "A compliment is not a reversed plan by itself. The structure here is who knows. Situational irony would be a result undoing an aim, which is a different machine." }
              ]
            },
            {
              kind: "choice",
              label: "Suspense instead",
              prompt: "The story never shows the sleeve. You and Cal both think she is careful. A crack is revealed only at the end. What did the middle have?",
              options: [
                { t: "Dramatic irony the whole time, because a secret existed in the author’s mind.", ok: false, say: "If the audience does not know, there is no dramatic irony yet. The author’s private plan is not knowledge you are using while you read the compliment." },
                { t: "Suspense or a later surprise, not dramatic irony. You did not know more than Cal when he praised her.", ok: true, say: "Dramatic irony requires the audience to know. A hidden ending can shock you later. The name for the middle, while you share Cal’s ignorance, is not dramatic irony. The forms stay separate so you can say who held the knowledge." }
              ]
            }
          ],
          name: { title: "Dramatic irony (戏剧性反讽)", body: "Dramatic irony is the gap between what the audience knows and what a character knows. The character speaks or plans without that knowledge, and the audience hears the line against it. It does not require the character to mean the opposite; that would be verbal irony. It does not require the plan’s result to have already reversed; that would be situational irony. If the audience does not know either, you have suspense or a future surprise, not dramatic irony. The name “dramatic” does not mean it only happens in plays. Stories use it whenever the telling lets you know more than a character does." },
          exit: "You can name the kind of clash. A poem can make a stop, a rhyme, or a beat that a plain paragraph does not, and the clash terms will not describe that stop."
        }
      ]
    },
    {
      id: "t18",
      stage: 4,
      seed: "You can name the kind of clash. How does a poem make a stop, a rhyme, or a beat that a plain paragraph does not?",
      seedGloss: "反讽的种类能说了。一首诗又怎么制造停顿、押韵或节拍，做出普通段落做不到的事？",
      chips: ["A stanza is a group, not a sentence.", "hill / shell is not exact.", "The silent sea slid."],
      endTitle: "Sound and grouping are doing work you can point at.",
      nextSeed: "You can hear rhyme and a beat. What is the difference between a line break chosen for pressure, a steady unrhymed beat, and a five-line snap?",
      findings: [
        ["01", "Stanza", "A stanza is a group of lines set off as a unit. A break between stanzas is larger than a line break. Some poems have one stanza."],
        ["02", "Rhyme scheme", "A rhyme scheme is the pattern of end rhymes, labeled with letters. Exact rhyme shares the ending sound."],
        ["03", "Internal and near", "Internal rhyme is inside the line. Near rhyme is close and not exact. They are not the end-rhyme scheme."],
        ["04", "Meter", "Meter is a pattern of beats you can count. “It feels nice” is not a meter."],
        ["05", "Repetition and alliteration", "Repetition brings a word or line back on purpose. Alliteration repeats a beginning consonant sound close by. Neither one is rhyme."]
      ],
      steps: [
        {
          id: "t18s1",
          concepts: ["stanza"],
          tag: "THE SEED · 01",
          title: "The blank line did more than the period",
          intro: "A poem’s groups are part of the meaning, and a paragraph does not mark them this way.",
          bridgeTitle: "Two groups, and the second group answers the first",
          bridge: "A stanza is a group of lines in a poem, often separated from another group by a blank line. It is a way of organizing the poem, somewhat like a paragraph organizes prose. A stanza is not the same as a sentence: one stanza may contain several sentences, or one sentence may continue across a stanza break. When you read a poem, notice where each group begins and ends. Then ask what the grouping does. Does the next stanza answer, contrast with, or continue the first? The blank line is a visible clue to the poem's structure.",
          anchor: "A stanza is a grouped set of lines. Say what the group is doing, not only that a blank line exists.",
          eyebrow: "PLAY 01 · THE GROUP",
          playTitle: "What does the break between groups do?",
          playLead: "Look at the gap. Then say what each group holds.",
          focus: "A stanza break is larger than a pause inside a line.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: ["The gate takes the useful name", "and swings.", "", "The friend who knew the true one", "walks past."],
              prompt: "What is the blank line doing?",
              options: [
                { t: "Nothing. A poem is a paragraph with accidents.", ok: false, say: "The gap splits a bargain from a loss. If you close it, the walk-past arrives too fast. The group is a stanza (诗节)." },
                { t: "It separates two stanzas: the gate’s bargain, then the cost.", ok: true, say: "A stanza is a group of lines treated as a unit. Here each group has a job. The break is structural, closer to a paragraph break than to a comma." },
                { t: "It is a rhyme. Blank space rhymes.", ok: false, say: "Nothing is matching a sound. You named a sound-tool for a grouping-tool." }
              ]
            },
            {
              kind: "choice",
              label: "One group",
              prompt: "A four-line poem has no blank line inside it. Does it have a stanza?",
              options: [
                { t: "No. Stanzas must come in pairs.", ok: false, say: "A poem can be one stanza. The group is the whole poem. Pairs are a pattern some poems use, not the definition." },
                { t: "Yes. The whole poem is one stanza, one group of lines.", ok: true, say: "You do not invent a second stanza to satisfy a diagram. One unit is allowed. Later, rhyme may organize lines inside that unit." }
              ]
            },
            {
              kind: "oral",
              label: "Read a poem aloud",
              prompt: "Read both stanzas aloud, twice. The blank line is a pause, not a word you say. The timer only checks twenty-five seconds each time. It does not grade the poem or your voice.",
              passage: "The last bus left her at the gate.\nThe road beyond was dry.\nShe found a letter, torn and late,\nand did not walk on by.\n\nThe name inside she did not know.\nShe walked until a light.\nShe knocked, and gave the letter so\nthe name could have the night.",
              minSeconds: 25,
              repeats: 2,
              checks: [
                { id: "words", prompt: "I read both stanzas, including the letter and the knock." },
                { id: "pause", prompt: "I paused at the blank line between the stanzas." },
                { id: "stress", prompt: "I let an end word take weight when the rhyme asked for it. I did not flatten every word." }
              ],
              question: {
                prompt: "What does the second stanza do that the first does not?",
                options: [
                  { t: "She finds the letter and stops. The second stanza is only the same event again.", ok: false, say: "The first stanza is the finding and the choice to stop. The second is the walk, the knock, and the giving." },
                  { t: "She carries the letter to a house and gives it to the name. That is a new step, not a repeat of the gate.", ok: true, say: "Two groups, two jobs. The page can check that split. It cannot hear whether your pause at the break was clear." },
                  { t: "It explains the poet’s private childhood.", ok: false, say: "No childhood is in the poem. The second stanza is an action, not a biography." }
                ]
              },
              limit: {
                prompt: "What did the page measure?",
                options: [
                  { t: "The beauty of my reading.", ok: false, say: "Beauty is not a score this page can make. It did not hear you." },
                  { t: "That I answered from the poem, and that I spent at least twenty-five seconds twice. Not my voice.", ok: true, say: "The timer is a floor. A person listening could say more. The page cannot." }
                ]
              },
              okSay: "You read the poem twice and said what the second stanza adds. The page did not grade the sound."
            },
            {
              kind: "choice",
              label: "A published poem: the wind",
              prompt: "Read the complete poem. What does the second stanza repeat and change?",
              passages: [
                { h: "Who Has Seen the Wind? — Christina Rossetti", t: "Who has seen the wind?\nNeither I nor you.\nBut when the leaves hang trembling,\nThe wind is passing through.\n\nWho has seen the wind?\nNeither you nor I.\nBut when the trees bow down their heads,\nThe wind is passing by." },
                { h: "Source note", t: "Christina Rossetti, from Sing-Song: A Nursery Rhyme Book. This poem is in the public domain; the text is checked against the Academy of American Poets." }
              ],
              options: [
                { t: "It repeats the question but changes the order of the speakers and gives a second visible sign: trees bowing instead of leaves trembling.", ok: true, say: "The repeated question holds the poem together. The second stanza changes the order of the speakers and gives another sign of wind. The wind stays unseen; its effects are the evidence." },
                { t: "It introduces a new speaker who says that the wind can be seen directly.", ok: false, say: "Neither stanza claims to see the wind itself. Both point to what leaves and trees do when it passes." },
                { t: "It changes the subject from wind to a storm that destroys the trees.", ok: false, say: "The poem gives no destruction. The trees bow, and the wind passes by. Do not add an event the lines do not state." }
              ]
            }
          ],
          name: { title: "Stanza (诗节)", body: "A stanza is a group of lines in a poem, set off as a unit, often by a blank line. It works a little like a paragraph: it holds a step of the poem. A break between stanzas is larger than a line break inside the group. A poem may have one stanza or many. Do not call every line a stanza. Do not call the blank line a rhyme. When you read a stanza, say what that group is doing that the next group is not." },
          exit: "You can see the groups. The ends of the lines may also be talking to each other by sound, which the stanza break did not explain."
        },
        {
          id: "t18s2",
          concepts: ["rhyme-scheme"],
          tag: "GROWTH · 02",
          title: "The ends answer each other",
          intro: "Exact rhyme is a shared ending sound, not a shared spelling and not a shared topic.",
          bridgeTitle: "Gate and late share a sound. Gate and door share a topic and do not rhyme.",
          bridge: "Rhyme is a match in sound, usually at the ends of lines. Read these line endings aloud: day, night, play, light. Day and play rhyme; night and light rhyme. The pattern is ABAB: the first and third lines share one sound, while the second and fourth share another. That pattern is called the rhyme scheme. Listen to the sound, not just the spelling. Through and blue rhyme even though their spellings differ. Through and though look alike but do not rhyme in the same way. A rhyme scheme records sound patterns, not shared topics or letters.",
          anchor: "Label only end sounds. Same sound, same letter. A new sound gets the next letter.",
          eyebrow: "PLAY 02 · THE ENDS",
          playTitle: "What is the pattern?",
          playLead: "Read the ends aloud. Ignore the spelling if the sound disagrees.",
          focus: "ABAB is not “better” than AABB. It is a different pattern.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: [
                "She waited half the day",
                "and kept the porch light.",
                "She did not know what to say.",
                "The cup was still in sight.",
                "",
                "The bus had shut its door.",
                "The rain began to tick.",
                "She could not ask for more",
                "than one dry path of brick.",
                "",
                "A coat was on the chair.",
                "The wool was cold and wet.",
                "She kept the porch light there",
                "and would not leave it yet."
              ],
              prompt: "What is the rhyme scheme of the line-ends, stanza after stanza?",
              options: [
                { t: "AABB. The first two lines rhyme, then the next two.", ok: false, say: "Day rhymes with say, not with light. Light rhymes with sight. The pairs are alternating. You labeled a couplet pattern the ends do not have." },
                { t: "ABAB. Day/say and light/sight, then door/more and tick/brick, then chair/there and wet/yet.", ok: true, say: "Rhyme scheme (韵式) is the pattern of end rhymes. Same ending sound, same letter, in order. Each stanza alternates: A B A B. Exact rhyme means the ending sounds match. The poem is about waiting, and the topic is not what makes the pattern." },
                { t: "No rhyme. The lines are about waiting, and topics are not sounds.", ok: false, say: "The topic is not the rhyme. The sounds at the ends match in pairs. You refused the ear." }
              ]
            },
            {
              kind: "choice",
              label: "A trap",
              prompt: "Do “through” and “though” rhyme?",
              options: [
                { t: "Yes. They share most of their letters.", ok: false, say: "Rhyme is sound. Those two do not share an ending sound in ordinary speech. Spelling is the trap." },
                { t: "No. The ending sounds differ. Letters are not the test.", ok: true, say: "Exact rhyme is an ending sound you can hear: day/say, light/sight. A rhyme scheme is built from those heard matches. If you label by spelling, you will invent a pattern the poem does not sound." }
              ]
            },
            {
              kind: "choice",
              label: "A complete published poem",
              prompt: "Read all three stanzas. What is the end-rhyme scheme of the first stanza?",
              passages: [
                { h: "The Swing — Robert Louis Stevenson", t: "How do you like to go up in a swing,\nUp in the air so blue?\nOh, I do think it the pleasantest thing\nEver a child can do!\n\nUp in the air and over the wall,\nTill I can see so wide,\nRiver and trees and cattle and all\nOver the countryside—\n\nTill I look down on the garden green,\nDown on the roof so brown—\nUp in the air I go flying again,\nUp in the air and down!" },
                { h: "Source note", t: "Robert Louis Stevenson, from A Child’s Garden of Verses (1885). This poem is in the public domain; the text is checked against the Academy of American Poets." }
              ],
              options: [
                { t: "AABB: swing/blue, then thing/do.", ok: false, say: "Swing rhymes with thing, and blue rhymes with do. The first and third lines answer each other; the second and fourth do too." },
                { t: "ABAB: swing/thing and blue/do.", ok: true, say: "The first stanza alternates its end sounds: swing and thing are A; blue and do are B. That is ABAB." },
                { t: "ABCB: only the last two lines rhyme.", ok: false, say: "The first and third lines rhyme too. Check the sounds at all four line ends." }
              ]
            }
          ],
          name: { title: "Rhyme scheme (韵式)", body: "A rhyme scheme is the pattern of rhymes at the ends of lines. Label the first ending sound A, the next new sound B, and reuse a letter when the sound returns. ABAB alternates. AABB makes couplets. Exact rhyme means the stressed ending sounds match. It does not mean the words look alike, and it does not mean the lines share a topic. The scheme is a description, not a prize. A poem can have no end rhyme and still be a poem." },
          exit: "You can label ends. A sound can also rhyme inside a line, or come close without arriving, and the end-label will miss both."
        },
        {
          id: "t18s3",
          concepts: ["internal-rhyme", "near-rhyme"],
          tag: "GROWTH · 03",
          title: "The match is not at the end, or it is not exact",
          intro: "End rhyme is one place a sound can answer another. It is not the only place, and not every answer is exact.",
          bridgeTitle: "Clock and lock rhyme before the line ends. Hill and shell only come close.",
          bridge: "Not all rhyme happens at the end of a line. In “The clock took the lock,” clock and lock rhyme inside the line; that is internal rhyme. Sometimes two words have similar but not identical ending sounds. Hill and shell may be heard as near rhyme, also called slant rhyme, depending on pronunciation. Do not mark near rhyme as an exact rhyme. When studying a poem, listen to the whole line. End rhyme helps you find the rhyme scheme; internal rhyme adds sound within a line; near rhyme creates an imperfect echo.",
          anchor: "Where is the match, and is the vowel the same?",
          eyebrow: "PLAY 03 · INSIDE AND ALMOST",
          playTitle: "Name the kind of match",
          playLead: "Exact end rhyme you already know. These two are the leftovers that are not leftovers.",
          focus: "Close is a real category. It is not “wrong rhyme” you must correct.",
          next: "Continue",
          tasks: [
            {
              kind: "mark",
              label: "Inside the line",
              prompt: "Mark the two words that rhyme with each other inside this line.",
              words: ["The", "clock", "took", "the", "lock", "and", "would", "not", "give", "it", "back"],
              expect: [1, 4],
              okSay: "Clock and lock rhyme inside the line. That is internal rhyme (行内韵). Back is an end word and does not rhyme with them. The scheme of ends would not record this chime.",
              hint: "Listen for two words before the end that share an ending sound. “Took” is a near miss, not the pair."
            },
            {
              kind: "choice",
              label: "Almost",
              lines: ["The hill held the wind", "in a thin green shell."],
              prompt: "Hill and shell: what kind of rhyme is the end pair?",
              options: [
                { t: "Exact rhyme. They both end with the letter l.", ok: false, say: "The consonant is shared. The vowel sound is not: hill and shell. Exact rhyme needs the ending sound, vowel included. Letters are the old trap." },
                { t: "Near rhyme. The sounds are close and not exact.", ok: true, say: "Near rhyme (近似韵) is a deliberate closeness: shared consonants, different vowel, or another near miss. It can be a choice, not an error. Do not give it the same letter you would give an exact pair if you are marking exact scheme, unless you note that it is near." },
                { t: "Internal rhyme, because the poem is short.", ok: false, say: "Both words are at the ends of lines. Internal means inside a line. Short is not the test." }
              ]
            }
          ],
          name: { title: "Internal rhyme and near rhyme (行内韵与近似韵)", body: "Internal rhyme is a rhyme inside a line, or between a word in the middle and another word, not only between line-ends. It can work even when the rhyme scheme of the ends is plain. Near rhyme, or slant rhyme, is an inexact match: the sounds are close and not the same, as with hill and shell. It is a tool, not a failed exact rhyme you must “fix.” Exact end rhyme, internal rhyme, and near rhyme answer different questions: where, and how exact. A scheme labeled only with exact end letters will miss the other two unless you note them." },
          exit: "You can hear matches. A regular pulse under the words is still unnamed, and “it flows” will not count as a description of it."
        },
        {
          id: "t18s4",
          concepts: ["meter"],
          tag: "GROWTH · 04",
          title: "You can tap the beats, or you are only saying you liked it",
          intro: "Meter is a counted pattern. A feeling of smoothness is not yet a count.",
          bridgeTitle: "Four beats, then four again, is a pattern. “It sounds nice” is a mood.",
          bridge: "Meter is a repeated pattern of strong and weak beats in poetry. You can hear it by reading aloud and tapping the stressed syllables. A line may have a steady pulse even when its end words do not rhyme. “It sounds nice” is not enough to prove a meter; you need to hear a pattern that returns across lines. Start by listening for the beat before memorizing technical names. Then compare lines: do they keep a similar rhythm, or does one line deliberately break it? A poem can use rhyme, meter, both, or neither.",
          anchor: "Tap the strong beats. A pattern you can count is meter. A mood is not.",
          eyebrow: "PLAY 04 · THE PULSE",
          playTitle: "How many strong beats?",
          playLead: "Say the line. Hit the stresses. Do not count every syllable as equal.",
          focus: "A teaching aid: clap the words that punch. Then see whether the next line punches the same number of times.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: ["The LAMP was OUT. She STOOD beside the DOOR."],
              prompt: "The capitals mark the strong beats the line is using. How many strong beats is that?",
              options: [
                { t: "Two. Only the first half matters.", ok: false, say: "Lamp, out, stood, and door all take a beat in this reading. Stopping at two ignores half the line. Meter (格律) counts the pattern actually sounded." },
                { t: "Four. The line keeps four strong beats.", ok: true, say: "Four punches: lamp, out, stood, door. A meter is a repeating beat pattern. If the next line also gives four, you have evidence of a pattern, not just a mood." },
                { t: "It cannot be meter, because the line does not rhyme.", ok: false, say: "Rhyme and meter are separate. A line can have a beat and no rhyme. You will meet that on purpose when blank verse arrives. Do not make rhyme a requirement for a pulse." }
              ]
            },
            {
              kind: "choice",
              label: "A break in the count",
              prompt: "Line 2 is “Wait.” One strong beat, and the poem had been in fours. What can you say?",
              options: [
                { t: "The meter is still four, because you prefer four.", ok: false, say: "Preference does not put beats into a one-word line. You would be inventing pulses the way a forced plot stage invents scenes." },
                { t: "The pattern breaks on purpose, or the poem is not keeping that meter. One beat is the evidence.", ok: true, say: "Meter is what you can count. A break can be meaningful, like a line break. It is still a break. Name the count. Then say whether the poem returns to it." },
                { t: "One word cannot be in a poem.", ok: false, say: "A one-word line is allowed. Its beat count is small. That is information, not a disqualification." }
              ]
            }
          ],
          name: { title: "Meter (格律)", body: "Meter is a regular pattern of stressed and unstressed syllables. You can describe it, at this stage, by the number of strong beats in a line and by whether that number holds. A teaching aid is to clap the punches; the aid is not the formal definition, which is the pattern itself. Meter is not rhyme. Meter is not “the poem feels smooth.” If you cannot count a pattern, do not claim a meter. A deliberate break in the count is a choice you can describe. The name for a poem that does not keep a set meter belongs to the next trail." },
          exit: "You can count a beat. A word or a consonant can also return on purpose, and that return is not a beat and not a rhyme."
        },
        {
          id: "t18s5",
          concepts: ["repetition", "alliteration"],
          tag: "GROWTH · 05",
          title: "The word came back, and the consonants leaned on each other",
          intro: "Repetition and alliteration are sound tools that do not need rhyme or meter to be real.",
          bridgeTitle: "“Wait” returns. The sea-line hisses. Neither one is ABAB.",
          bridge: "Poets can make sound matter by repeating a word or repeating a beginning sound. In “Wait, said the gate. Wait,” the repeated word wait makes the idea press on the reader. In “The silent sea slid over the stones,” several nearby words begin with the s sound. That is alliteration. These are not the same as rhyme, which matches sounds at word endings, or meter, which repeats a beat pattern. Ask what the sound draws your attention to. If changing the repeated word or sound would weaken the line, it is probably doing deliberate work.",
          anchor: "Repetition: the same word or phrase returns. Alliteration: the same beginning consonant sound clusters. Ask what the return does.",
          eyebrow: "PLAY 05 · THE RETURN",
          playTitle: "What is the sound device?",
          playLead: "Do not call every repeated idea a rhyme.",
          focus: "If you can swap the sound and nothing is lost, it was probably an accident.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              lines: ["Wait, said the gate. Wait."],
              prompt: "What is the second “Wait” doing?",
              options: [
                { t: "Rhyming with gate. The scheme is the point.", ok: false, say: "Wait and gate do not rhyme. The repeated word is the device. Repetition (反复) brings a word, phrase, or line back on purpose to press it." },
                { t: "Repetition. The return makes the command hard to pass.", ok: true, say: "The second wait does not add a new fact. It adds pressure. That is the test: a return that works. A word repeated by a printing error, with no pressure, is not the device." },
                { t: "Alliteration, because wait has a w.", ok: false, say: "One w is not a cluster. Alliteration needs the beginning consonant sound repeated close by, across words. This line’s tool is the whole word coming back." }
              ]
            },
            {
              kind: "mark",
              label: "The cluster",
              prompt: "Mark every word that joins the repeated beginning s sound in a way that clusters.",
              words: ["The", "silent", "sea", "slid", "over", "the", "stones"],
              expect: [1, 2, 3, 6],
              okSay: "Silent, sea, slid, and stones share the starting s, close together. That cluster is alliteration (头韵). Over does not join it. The is unstressed and not part of the stack.",
              hint: "Listen for s at the start of the content words. A vowel-starting word is not in this cluster."
            }
          ],
          name: { title: "Repetition and alliteration (反复与头韵)", body: "Repetition is the intentional return of a word, phrase, line, or structure so that the return itself presses on the reader. Alliteration is the repetition of the same beginning consonant sound in words close together, as in “silent sea slid.” Alliteration is not rhyme. Rhyme matches endings. Repetition of a whole word is not alliteration, which is specifically a starting consonant sound. Neither device requires a rhyme scheme or a meter. A single shared letter far apart is weak evidence. The cluster has to be close enough to hear as a choice." },
          exit: "You can hear rhyme and a beat, and you can hear a return that is neither. The next question is what a line break is for when there is no set drumbeat, what an unrhymed drumbeat is called, and what a five-line snap requires."
        }
      ]
    },
    {
      id: "t19",
      stage: 4,
      seed: "You can hear rhyme and a beat. What is the difference between a line break chosen for pressure, a steady unrhymed beat, and a five-line snap?",
      seedGloss: "韵和节拍能听出来了。为了压力而断开的行、不押韵的稳定节拍，和五行的那一下转折，分别是什么？",
      chips: ["The break is a chosen stop.", "Five beats, no rhyme.", "AABBA, and the last line turns."],
      endTitle: "Three poem-shapes, and a hand you can recognize without a new plot.",
      nextSeed: "You can describe how a poem is made, and how a writer’s extra choices show. What appears only when two whole works are held together?",
      findings: [
        ["01", "Free verse", "Free verse does not keep a set meter or a rhyme scheme. Its line break is a chosen stop. It is not “breaks wherever.”"],
        ["02", "Blank verse", "Blank verse keeps a regular meter and does not rhyme. It is not free verse. In English it is often five beats to a line."],
        ["03", "Limerick", "A limerick has five lines, rhymes AABBA, beats 3-3-2-2-3, and the last line turns the setup."],
        ["04", "Style", "Style is the pattern of choices the plot did not require. Same events, different hands."]
      ],
      steps: [
        {
          id: "t19s1",
          concepts: ["free-verse"],
          tag: "THE SEED · 01",
          title: "The break is a chosen stop",
          intro: "Short is not the test. A changed pressure is. “Wherever” is not a craft.",
          bridgeTitle: "Run the refusal as a paragraph and it hurries. Break after “refused” and the refusal gets a silence.",
          bridge: "Free verse is poetry that does not follow a regular rhyme scheme or a fixed meter. It is not simply prose with random line breaks. In free verse, the poet chooses where a line ends to control pace, emphasis, or silence. Read “his true name / is refused.” The break makes the refusal stand alone for a moment. If the line ended only because it reached the edge of the page, the break would not have the same purpose. When reading free verse, look at the exact place the poet stops the line and ask what that pause makes you notice.",
          anchor: "If any break would do, none of them is a choice. If moving the break would move the pressure, the break is doing the job.",
          eyebrow: "PLAY 01 · THE BREAK",
          playTitle: "What does this break add?",
          playLead: "his true name\nis refused",
          focus: "A mechanical count is not a choice about meaning.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: ["his true name", "is refused", "", "not by a shout", "by the quiet", "after the gate", "clicks", "", "the key in his hand", "a cold fish", "", "he does not", "throw it"],
              prompt: "The line breaks after “name,” so “refused” stands alone before the quiet. What does that do?",
              options: [
                { t: "Nothing. It is the same sentence either way.", ok: false, say: "In a block, the refusal runs onward. The break makes you arrive on “refused” as its own beat of attention. The silence is the line’s job." },
                { t: "A stop the sentence’s period had not spent. The refusal gets its own weight.", ok: true, say: "Free verse (自由诗) does not keep a set meter or a required rhyme scheme. It uses the line break as a chosen stop. Moving this break to the middle of “refused” would wreck the pressure. That is the test." },
                { t: "A rhyme. It is a poem because the line is short.", ok: false, say: "Nothing here rhymes. Short is not the test. Free verse is not “short lines wherever you feel like chopping.”" }
              ]
            },
            {
              kind: "choice",
              label: "A fake break",
              prompt: "Every line breaks after exactly eight letters, including in the middle of “refused.” What is that?",
              options: [
                { t: "Free verse, because there are breaks and no rhyme.", ok: false, say: "No rhyme is not enough. A letter-count is in charge. The break is an accident of the count. Free verse’s break has to be a choice about the language, not a grid laid over it." },
                { t: "A counting rule, not a stop chosen for the pressure. This fails the free-verse test.", ok: true, say: "If you may not move the break to the word that matters, the break is not doing the job. “Breaks wherever” and “breaks by a mechanical count” are both failures. The real tool is a chosen stop." }
              ]
            }
          ],
          name: { title: "Free verse (自由诗)", body: "Free verse is poetry that does not keep a regular meter and does not require a rhyme scheme. Its line breaks are chosen stops: where the break falls changes the pressure. It is not “just line breaks wherever,” and it is not prose sliced by a letter count or by a random enter key. The test is whether moving the break would move the meaning or the pressure. If any break would do, none of them is a choice. Free verse can still use imagery, repetition, and the occasional rhyme. Those visits do not turn it into a set form." },
          exit: "You can recognize a chosen stop with no set drum. A steady unrhymed drum is the opposite shape, and calling it free verse would erase the beat you just learned to count."
        },
        {
          id: "t19s2",
          concepts: ["blank-verse"],
          tag: "GROWTH · 02",
          title: "The beat holds. The ends do not chime.",
          intro: "No rhyme plus a regular meter is a form with a name. It is not free verse.",
          bridgeTitle: "You can tap five beats and find no end rhyme, and the lines are still in a form",
          bridge: "Blank verse has a regular meter but does not use end rhyme. A common English form is iambic pentameter: about five repeated pairs of syllables, with an unstressed syllable followed by a stressed one. Read the line aloud and listen for the five main beats. The line may not sound like a nursery rhyme because its ends do not chime. That is the distinction: free verse does not keep a fixed meter; rhymed verse matches end sounds; blank verse keeps the meter but leaves the end words unrhymed. Hear the pattern before you worry about the name.",
          anchor: "Count the beats. Check the ends. Regular meter, no rhyme: blank verse.",
          eyebrow: "PLAY 02 · THE UNRHYMED DRUM",
          playTitle: "What form is this?",
          playLead: "Tap the stresses. Then test the ends.",
          focus: "Five beats you can count are the evidence. “It sounds old” is not.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: [
                "The lamp was out. She stood beside the door",
                "and held the key she could not turn again.",
                "The hall was cold. She counted five slow breaths",
                "and did not call the name she came to say."
              ],
              prompt: "These lines keep about five strong beats and do not rhyme at the ends. What are they?",
              options: [
                { t: "Free verse, because they do not rhyme.", ok: false, say: "No rhyme is only half the test. Free verse also lacks a set meter. These lines keep a drum. Calling them free verse throws away the count." },
                { t: "Blank verse: a regular meter without rhyme.", ok: true, say: "Blank verse (无韵诗) is verse with a regular meter and without end rhyme. In English the usual meter is iambic pentameter, five beats with the stress on the second syllable of each pair. You can hear the five pulses. The ends door/again/breaths/say do not rhyme. Both facts are required." },
                { t: "A limerick, because it is a poem with rules.", ok: false, say: "A limerick is five lines with a different beat pattern and a rhyme scheme. This is four unrhymed lines in one meter. A rule is not the same rule." }
              ]
            },
            {
              kind: "choice",
              label: "Add rhyme and lose the name",
              prompt: "You rewrite the ends so door rhymes with floor and again with rain, and you keep the five beats. What happened to blank verse?",
              options: [
                { t: "It is still blank verse. Rhyme does not matter.", ok: false, say: "Blank means unrhymed. Add a rhyme scheme and you have left the form, even if the meter stays. The two requirements are a pair." },
                { t: "It is no longer blank verse. It is rhymed metrical verse. The meter survived. The blank did not.", ok: true, say: "You changed one of the two defining facts. Meter without rhyme is blank verse. Meter with rhyme is a different form. Free verse would have dropped the meter. The names stay useful only if you keep the pair of tests." }
              ]
            }
          ],
          name: { title: "Blank verse (无韵诗)", body: "Blank verse is poetry with a regular meter and without rhyme. In English it is traditionally iambic pentameter: five beats to a line, each beat an unstressed syllable followed by a stressed one, as in “and HELD the KEY she COULD not TURN a-GAIN.” The teaching aid is to tap five strong beats and then check that the line-ends do not rhyme. The aid is not the whole definition. The definition is metrical and unrhymed. Blank verse is not free verse, which does not keep a set meter. It is not rhymed couplets. If a poem has a strong meter and no rhyme, do not call it free. If it rhymes, do not call it blank." },
          exit: "You can tell an unrhymed drum from a chosen free break. A five-line joke-shape has both a rhyme scheme and a beat pattern, and a last line that has to turn."
        },
        {
          id: "t19s3",
          concepts: ["limerick"],
          tag: "GROWTH · 03",
          title: "Five lines, a box of beats, and a snap",
          intro: "A funny five-line poem is not automatically a limerick. The box is specific.",
          bridgeTitle: "The last line has to turn, and the beats have to be 3, 3, 2, 2, 3",
          bridge: "A limerick is a short comic poem with five lines and a recognizable pattern. Lines 1, 2, and 5 rhyme with one another; lines 3 and 4 rhyme with one another. This is written AABBA. The rhythm usually gives the first, second, and fifth lines three strong beats, while the shorter third and fourth lines have two. The last line often delivers a twist or punch. Five lines alone do not make a limerick. Check the rhyme pattern, listen to the rhythm, and see whether the final line turns the joke.",
          anchor: "Check three things: AABBA, beats 3-3-2-2-3, and a last line that turns.",
          eyebrow: "PLAY 03 · THE BOX",
          playTitle: "Does this one earn the name?",
          playLead: "Tap the beats. Label the ends. Then ask whether line 5 spends the setup.",
          focus: "Humor helps the tradition. The structure is the definition.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              lines: [
                "There once was a cook from Dunree",
                "who salted the soup by the sea.",
                "The guests took a bite,",
                "went pale, then turned white,",
                "and the salt had the last word, not she."
              ],
              prompt: "Does this poem fit a limerick’s box?",
              options: [
                { t: "No. It has no repeated words, so it has no form.", ok: false, say: "Repetition is a different device. This poem’s form is in the rhymes and the beats. Dunree/sea/she, bite/white, and the long-short-long shape are the box." },
                { t: "Yes. AABBA, three beats then two then three, and the last line turns the cook’s claim.", ok: true, say: "Limerick (五行打油诗): five lines, rhyme scheme AABBA, lines 1, 2, and 5 with three strong beats, lines 3 and 4 with two, and a closing turn. The cook swore by the salt’s success in the setup; the last line gives the salt the victory over her. That is the snap." },
                { t: "It is blank verse, because it is traditional.", ok: false, say: "Blank verse does not rhyme and keeps one ongoing meter, often five beats. This rhymes and changes the beat count on purpose. Tradition is not one form." }
              ]
            },
            {
              kind: "choice",
              label: "A near miss",
              prompt: "Someone writes five funny lines, all the same length, rhymed ABCDE, with no turn at the end. Is it a limerick?",
              options: [
                { t: "Yes. Five lines and a joke are the whole definition.", ok: false, say: "Five and funny are not the box. Without AABBA, without the 3-3-2-2-3 beats, and without a closing turn, it is some other comic verse. The name is structural." },
                { t: "No. The rhyme, the beat pattern, and the turn are all missing. A joke in five lines is not enough.", ok: true, say: "You kept the definition tight. A limerick can be silly and still has to fit the box. A serious poem that happens to fit the box would be structurally a limerick and tonally unusual. The structure is what you can check." }
              ]
            }
          ],
          name: { title: "Limerick (五行打油诗)", body: "A limerick is a five-line poem with the rhyme scheme AABBA. Lines 1, 2, and 5 rhyme with each other and carry three strong beats; they are the longer lines. Lines 3 and 4 rhyme with each other and carry two strong beats; they are shorter. The last line turns the setup, usually as a punch. All three checks matter: the rhyme, the rhythm, and the turn. A funny poem with a different shape is not a limerick. Five equal lines are not a limerick. The bounce is a rule you can learn directly. You do not need a story about why the language chose this box. You need to be able to tap it and to hear whether the last line earns the snap." },
          exit: "You can check a box. Two writers can tell the same gate story and still not sound like the same hand, and the plot will not explain the difference."
        },
        {
          id: "t19s4",
          concepts: ["authors-style"],
          tag: "GROWTH · 04",
          title: "The plot did not choose the sentences",
          intro: "Same gate. Same outcome. Different hands.",
          bridgeTitle: "One telling will not land a sentence without “perhaps.” The other will not waste a word.",
          bridge: "Style is the pattern of choices a writer makes when telling a story or explaining an idea. Two writers can describe the same events but choose different sentence lengths, words, details, and rhythms. One may use short sentences and leave feelings unstated. Another may explain every feeling and use longer sentences. To compare style, first identify what the two passages have in common—the events or subject. Then look at choices that are not required by those shared facts. Point to examples. Do not use “good style” as an empty compliment; explain what the writer chose and what effect that choice has on the reader.",
          anchor: "Point at three choices the events did not force. Say how they push.",
          eyebrow: "PLAY 04 · THE HAND",
          playTitle: "What is free, relative to the plot?",
          playLead: "Perhaps he gave, perhaps, the useful name, and perhaps the gate, in its way, allowed him. The other telling: “He gave the useful name. The gate opened. He did not look back.”",
          focus: "Style is not whether you like the hand.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "What shows style here, rather than plot?",
              options: [
                { t: "The gate. Both tellings had to include it.", ok: false, say: "The gate is plot. Shared events are not the fingerprint. Style (作者风格) is what could have been otherwise while the events stayed." },
                { t: "The hedging “perhaps,” against the other hand’s short blows.", ok: true, say: "The plot allows a plain “He gave the name.” The hedge is a repeated choice, and it pushes differently from the short sentences. That pattern is style. You describe the push: hesitation versus finality. You do not have to rank them." },
                { t: "The theme. A theme is always a style.", ok: false, say: "The theme can stay while the sentences change. That is how you see the hand. If style and theme were the same word, this contrast would be invisible." }
              ]
            },
            {
              kind: "choice",
              label: "A third hand",
              prompt: "A third telling uses the short sentences and also never names a feeling, only the hands and the gate. The second telling already used short sentences but said “he was afraid.” What can you say?",
              options: [
                { t: "They are the same style, because both are short.", ok: false, say: "Length is one choice. Refusing emotion-words is another. Same length, different habit about feelings: not the same fingerprint." },
                { t: "They share short sentences and split on whether fear is named. Style can share one habit and not another.", ok: true, say: "Describe the pattern you can point at. Style is a cluster of choices, not one adjective such as “good” or “flowery.” Two authors can share a tool and still be separable." },
                { t: "The third one has no style, because it is plain.", ok: false, say: "Plain is a style. It is a pattern of refusal: no extra hedge, no named feeling. Invisible-to-you is not absent." }
              ]
            }
          ],
          name: { title: "Author’s style (作者风格)", body: "Author’s style is the pattern of choices the plot did not require: sentence length, rhythm, whether feelings are named, how much is hedged, which images return, how dialect or formality is used. You describe it by how those choices push — hesitant, blunt, sensory, abstract — not by whether you like them. Same plot and same theme can wear different styles. That is the evidence. One shared habit is not a whole style. Look for a cluster. Comparing two works by one author, later, asks whether the cluster holds when the plot changes." },
          exit: "You can describe how a poem is made, and how a writer’s extra choices show. What you cannot yet see is what appears only when two whole works are held together."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
