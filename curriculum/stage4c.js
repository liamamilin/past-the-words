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
          bridge: "Same year, same bridge, same closing. One page reports it and moves on. Another stays with the unlit kitchen, the tea skinning over, the boy awake. Delete the tea and the dark and the plot facts remain. The pressure does not. Those sensory details are atmosphere. The feeling they invite — dread, stillness, worry — is the mood. Atmosphere is the cause in the setting. Mood is the feeling. Do not skip to a theme about loneliness. The air is not yet a sentence about how people work.",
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
          bridge: "“The door told me to leave” can be a loan: she felt pushed. Then the neighbor thanks the door and goes downstairs, and nobody treats this as odd. The room is obeying speech as how doors work. That stretch is not ordinary reality. A metaphor does not change what the other characters treat as normal. A later paragraph can switch back: she wakes, the door is wood, the neighbor knocks in the ordinary way. The switch has to be marked, or you will mis-file the stretch.",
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
          bridge: "Page A: “In 1927 the west bridge closed. This article uses the city record.” Page B: “In 1927 the west bridge closed. Mara told her brother a story so he would sleep.” Page B may use a real year and still invent Mara’s kitchen. Fiction is made, even when it borrows real facts. Nonfiction claims to tell about the real world. It can still be wrong or one-sided. Genre is the kind of text, and the kind decides what would count as cheating.",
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
          bridge: "Both stories are fiction. In one, Nell cracks a cup and confesses. Nothing breaks ordinary cause. It could happen, and it did not happen to a real Nell you can look up. That is realistic fiction. In the other, the town treats speaking doors as ordinary. That is fantasy as a genre, not one metaphor in a realistic kitchen. Do not call a vivid realistic story fantasy because it is imaginative. Imagination is how fiction is made. The test is whether the world’s rules leave ordinary cause.",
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
          bridge: "“In 1927, with the bridge closed, a mother told her son a story so he would sleep.” The year and the closed bridge can be checked against a record. The sentence at the bedside cannot. If you say the year makes every word nonfiction, you erase the invention. If you say the invention makes the year a fantasy, you erase a checkable frame. Historical fiction keeps both: a past a record could contradict, and private scenes the writer builds.",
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
          bridge: "A real printer named Ida Voss lived in a real town. Book A is written by her granddaughter from letters and a diary, and it does not invent Tuesday’s dialogue. Book B begins, “I set the type myself,” and Ida wrote it. Book C gives Ida thoughts on a Tuesday no letter records, and the preface says the scenes are imagined. All three are “about a life.” The promises differ: biography, autobiography, and a biographical novel.",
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
          bridge: "A community tells of a turtle who steals pepper from a pot and is caught by the lid. There is no palace, no transformation, no “long ago a ruler.” The story has been passed on, not written by A. Okonkwo last year. That is a folktale. A different traditional story begins long ago, a youngest child speaks to a spoon that answers, and a curse breaks. That is a fairy tale. Fairy tales belong to folk literature. Not every folktale is a fairy tale. Magic is the split, not “old.”",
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
          bridge: "The town still says a bell rang under the water and the children followed it. Another text gives 1927, the west bridge, and a mark on a wall. The bell tempts you to use the fantasy test and throw it out of history entirely. The date tempts you to call everything a record. A legend is a traditional story told as if it belongs to a particular past, place, or deed. It mixes what might have happened with what cannot be checked or what breaks ordinary possibility. It is not the wall’s measurement. It is not a modern novelist’s invented Tuesday, either.",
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
          bridge: "A fox praises a crow’s voice until she sings and drops the cheese. The fox eats it. The last line says: people who live on praise lose what they were holding. Nothing was withheld as a puzzle. The text is not claiming a fact about crow biology. One human fault — hunger for praise — is walked by simple figures, and the stated lesson matches the events. That is a fable. Add a cub, a childhood, and a change of heart, and you have started a different text.",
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
          bridge: "The blue ribbon belongs to the boy. Mud on the stairs matches his sister’s shoes. He was on the far bank the whole hour. You want the boy to be the culprit because the ribbon is his and ribbons feel important. The form withholds the cause, pays you in clues before the solution, and is allowed to distract you with a tempting wrong trail. A fair mystery lets a contradictory clue kill a guess. A culprit who was never on the page is you writing a sequel.",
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
          bridge: "A traveler’s true name is refused at a gate. A useful name lets him in. Later the friend who knew the true name does not recognize him. You can retell the surface. The parts keep matching a second line: the name a life will accept, and what that costs. There is no last-line moral in the fable’s way. There is no withheld culprit. If you decide the gate is also the national budget, and money is never mentioned, that second line is yours, not the text’s. A teaching aid: if you cannot keep matching parts from the page, do not call it an allegory. The aid is not a rule that “three matches” are the definition.",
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
          bridge: "You are used to a narrator who can say the hall was cold. A script instead gives you a cast, then names, then lines, and a few words in italics: “Nell does not look at him.” Those italics are not dialogue. They are stage directions. The cast is the list of performers’ roles. If you read the direction aloud as Nell’s speech, you put the writer’s instruction into her mouth.",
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
          bridge: "You can read one confession. A longer play may break into acts, the major divisions, and into scenes, smaller units that often change place or time. “Scene 2: the kitchen, the next morning” is not a new cast and not a new genre. It is a scene change. A short play can be one scene and still be a play. Forcing every script into three acts invents structure the way forcing every story into five plot stages does.",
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
          bridge: "In prose you were told, “I could tell him and still keep the door, she thought.” In the play you get only: Nell: Awful rain. The direction: She almost speaks again. She stops. You do not get the thought’s words. If you announce the exact hope, you imported the prose version. A play can include a soliloquy, a speech the character says aloud while alone, and then you do hear it. This script does not give you one.",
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
