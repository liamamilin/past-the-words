/* Stage 1 — Read accurately. From recognizing words to reading them correctly. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t1",
      stage: 1,
      seed: "I can recognize every word. Why might I still not have truly understood the passage?",
      seedGloss: "我明明认识所有的单词，为什么仍然可能没有真正读懂一篇文章？",
      chips: ["The milk is not in the fridge.", "A skipped not flips the note.", "She left?"],
      endTitle: "Knowing the words was never the whole reading.",
      nextSeed: "You can match the page, group the words, and obey the marks. What is a listener actually grading when you read aloud, and what is a timer not allowed to decide alone?",
      findings: [
        ["01", "The move", "The same known words can answer a problem in the room, or leave that problem waiting."],
        ["02", "Accuracy", "Accuracy (准确) means the words you read match the page. It is not the same as understanding."],
        ["03", "Phrasing", "Phrasing (意群) groups words that work together. A perfect word list can still hide the meaning."],
        ["04", "Punctuation", "The marks tell you where a move ends, turns, or asks. Skipping them can change the move."]
      ],
      steps: [
        {
          id: "t1s1",
          concepts: ["speech-act"],
          tag: "THE SEED · 01",
          title: "The words are finished. Is the reading?",
          intro: "Do not start with a definition. Start with a note you can already read.",
          bridgeTitle: "Every word is familiar, and the listener is still waiting",
          bridge: "Let’s read the note in two steps. First, read the sentence itself: “The milk is in the fridge.” Those words tell us where the milk is. Now ask what happened just before the note was written. Cal had been accused of drinking the milk. In that situation, the note is not merely a location report; it answers the accusation. Try the same sentence in another situation: if Priya is searching for her project, “It is in your bag” answers her search. The words matter, and the situation helps us understand what the speaker is doing with them. Ask three questions: Who is speaking? To whom? What problem or need are they answering?",
          anchor: "Knowing the words is not the same as seeing what the note did.",
          eyebrow: "PLAY 01 · THE NOTE",
          playTitle: "What did the note do?",
          playLead: "You told your brother Cal he finished the milk. He wrote this and walked out: “The milk is in the fridge.”",
          focus: "The listener is either still waiting, or the charge has been answered.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "In the kitchen",
              prompt: "Which reading is actually finished?",
              options: [
                { t: "A fridge report. The milk has been located. Reading complete.", ok: false, say: "The words are easy. The accusation is still in the room. A location, by itself, does not answer a charge." },
                { t: "A defense. He is saying the milk was not drunk. Look.", ok: true, say: "The words did not change. The problem in the room did. The note answers the charge, so you are not waiting for a grocery update." },
                { t: "A symbol. The milk stands for a cold relationship.", ok: false, say: "Nothing in those words is about a relationship. The situation may choose among jobs the words can bear. It cannot invent a new subject." }
              ]
            },
            {
              kind: "choice",
              label: "A different room",
              prompt: "Priya left her project on the desk. Nell writes only: “It is in your bag.” What did Nell’s note do?",
              options: [
                { t: "It described a bag, and the reading can stop there.", ok: false, say: "Priya was missing a project, not asking for a description of bags. The note is answering that problem." },
                { t: "It tells Priya where the project went, so the search has an answer.", ok: true, say: "Same test, new room. The words are plain. The finished reading is the one that meets the problem that was actually there." },
                { t: "It means Nell is tired of Priya.", ok: false, say: "The note never says that. You added a feeling the words do not carry." }
              ]
            }
          ],
          name: { title: "The move", body: "A message is a move: who is speaking, to whom, and what problem they are answering. You can recognize every word and still miss the move. The dictionary finishes a different job." },
          exit: "You can see that a note does a job. You can still misread the words themselves, and then the job you recover is a different note."
        },
        {
          id: "t1s2",
          concepts: ["accuracy"],
          tag: "GROWTH · 02",
          title: "Almost the same words are a different note",
          intro: "The move only counts if you read the words that were written.",
          bridgeTitle: "Cal dropped one word, and the charge flipped",
          bridge: "Now keep the situation, but read every word on the page. The note says, “The milk is not in the fridge.” If a reader skips the small word “not,” the sentence becomes “The milk is in the fridge.” That is not a small change. It says the opposite. When I check accuracy, I put the spoken words beside the printed words and compare them one by one. Did the reader leave anything out, replace a word, or add a word? Understanding the situation cannot repair a sentence that was read incorrectly. First match the page; then work out what the sentence means.",
          anchor: "Accuracy asks whether the words match the page. It does not ask whether you understand the fight.",
          eyebrow: "PLAY 02 · THE SMALL WORD",
          playTitle: "Who read what was written?",
          playLead: "A reader can know a word and still not read it.",
          focus: "A skipped “not” is not a small slip of style. It is a different sentence.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The milk note",
              prompt: "The page says, “The milk is not in the fridge.” Who was accurate?",
              options: [
                { t: "Cal. The sentence is still about milk and a fridge.", ok: false, say: "He dropped “not.” The sentence he spoke is the opposite of the sentence on the page. Sharing a topic is not accuracy." },
                { t: "Nell. She read every word that was written, including “not.”", ok: true, say: "Accuracy (准确) means the words you read match the words on the page. You do not skip, swap, or add. Nell has not yet explained the kitchen fight. That is a different job, and this step does not grade it." },
                { t: "Both. They already knew all the words.", ok: false, say: "Recognizing a word on a list is not the same as reading the words that are there. Cal’s skip flipped the meaning." }
              ]
            },
            {
              kind: "choice",
              label: "A new line",
              prompt: "The page says, “Priya did not take the last orange.” Which reading is accurate?",
              options: [
                { t: "“Priya took the last orange.”", ok: false, say: "“Not” was on the page. Leaving it out is an inaccurate reading, even if the rest of the words look familiar." },
                { t: "“Priya did not take the last orange.”", ok: true, say: "The reading matches the page. You still have not been asked what Priya was like, or why the orange mattered. Accuracy stops at the words." },
                { t: "“Priya hates oranges.”", ok: false, say: "That idea is not on the page. Adding it is not a more careful reading. It is a different sentence." }
              ]
            }
          ],
          name: { title: "Accuracy (准确)", body: "Accuracy means the words you read match the page. Small words count. Accuracy is not comprehension. You can read every word correctly and still not know what problem the sentence is answering. You can also grasp the topic and still be inaccurate, if the words you say are not the words that were written." },
          exit: "Matching the page is a real skill, and it is not the whole reading. Correct words can still arrive as a pile."
        },
        {
          id: "t1s3",
          concepts: ["phrasing"],
          tag: "GROWTH · 03",
          title: "Every word was right, and the line still fell apart",
          intro: "Accuracy can be perfect while the groups are wrong.",
          bridgeTitle: "Nell’s accurate reading still sounded like a word list",
          bridge: "A sentence is not meant to arrive as a bag of separate words. Readers group words that belong together. Listen: “She closed the door / after he asked.” The first group tells us what she did. The second tells us when she did it. A small pause between those groups helps the listener hold the first idea before receiving the second. If you pause after every word, the listener has to rebuild the sentence from pieces. If you group words in the wrong places, the relationships become harder to hear. Read in meaningful groups, not one word at a time.",
          anchor: "Phrasing puts together the words that do one job.",
          eyebrow: "PLAY 03 · THE GROUPS",
          playTitle: "Which groups keep the meaning?",
          playLead: "Do not reward a reading only because it is slow.",
          focus: "A break in the wrong place cuts a job in half.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The door",
              prompt: "Which reading is phrased so the meaning stays visible?",
              options: [
                { t: "She / closed / the / door / quietly / after / he / asked.", ok: false, say: "Every word matches, so this reading is accurate. It is still a list. “After he asked” is one group, and the list hides that." },
                { t: "She closed the door / quietly / after he asked.", ok: true, say: "Phrasing (意群) groups words that work together, the way a breath would if the meaning were in charge. Accuracy asked a different question, and this reading can pass accuracy and phrasing at once." },
                { t: "Either. The words are the same, so the reading is the same.", ok: false, say: "The words match. The grouping is extra information the listener needs. Same words, worse phrasing, harder meaning." }
              ]
            },
            {
              kind: "choice",
              label: "The jar",
              prompt: "The sentence is “The old key in the blue jar is not yours.” Which grouping should you keep?",
              options: [
                { t: "The old key / in the blue jar / is not yours.", ok: true, say: "Each group is a real unit: the thing, where it is, and whose it is not. A listener can check the claim." },
                { t: "The old / key in the / blue jar is not / yours.", ok: false, say: "Those cuts are not units of meaning. “In the blue jar” belongs together. “Is not yours” belongs together. Accuracy can survive this reading. Phrasing does not." },
                { t: "The old key in the blue jar is / not yours / and she is angry.", ok: false, say: "The last group was never on the page. Phrasing organizes the words you have. It does not add a new claim." }
              ]
            }
          ],
          name: { title: "Phrasing (意群)", body: "Phrasing is grouping words that belong together. It is not accuracy. Accuracy asks whether the words match the page. Phrasing asks whether the groups match the meaning. A word-perfect list can still be badly phrased. A smooth group that skips a word can be well phrased and inaccurate. Score them separately." },
          exit: "You can keep the words and the groups. A mark on the page can still turn the move, and a reading that ignores the mark has not finished the line."
        },
        {
          id: "t1s4",
          concepts: ["punctuation"],
          tag: "GROWTH · 04",
          title: "The words stayed. The mark changed the move.",
          intro: "Punctuation is part of what is written, not decoration after the reading.",
          bridgeTitle: "“She left” can report, ask, or keep going",
          bridge: "The words “She left” can be spoken in more than one way. “She left.” tells us something. “She left?” asks whether it happened. “She left!” adds strong feeling. The words stay the same, but the punctuation tells the reader how the sentence is being used. Before reading aloud, look at the mark at the end. A period usually gives the sentence a finished statement; a question mark asks for an answer; an exclamation mark signals strong feeling or force. Do not make every sentence rise like a question or fall like a statement. Let the mark and the meaning guide your voice.",
          anchor: "A period ends a move. A question mark makes it ask. A comma can keep you inside one move, or turn to a person.",
          eyebrow: "PLAY 04 · THE MARK",
          playTitle: "What did the mark change?",
          playLead: "Read the mark as part of the line.",
          focus: "Equal treatment of every mark is a way of reading none of them.",
          next: "Finish this trail",
          share: {
            kicker: "PAST THE WORDS",
            title: "The words were on the page. The reading was not finished.",
            text: "Match the words. Group them. Then let the mark do its job."
          },
          tasks: [
            {
              kind: "choice",
              label: "Three lines",
              prompt: "Which line is asking, not reporting?",
              options: [
                { t: "She left.", ok: false, say: "The period ends the move. The leaving is offered as done. You are not being asked to confirm it." },
                { t: "She left?", ok: true, say: "The question mark turns a report into a question. The words did not have to change. A reader who ignores the mark reports something the line was asking." },
                { t: "She left, and the lamp stayed on.", ok: false, say: "The comma keeps you inside a larger move, and the second part adds an event. The line does not ask." }
              ]
            },
            {
              kind: "choice",
              label: "A name",
              prompt: "Nell wants Cal to wait. Which line does that job?",
              options: [
                { t: "Wait, Cal.", ok: true, say: "The comma marks a direct address. She is speaking to Cal and telling him to wait. The mark is doing the pointing." },
                { t: "Wait. Cal.", ok: false, say: "The period ends the command before the name. What is left sounds like two separate moves, and “Cal” is standing alone. That is not the same request." },
                { t: "Wait Cal?", ok: false, say: "The question mark makes it a question, and the missing comma never shows that “Cal” is the person being spoken to. Both the ask and the address are wrong." }
              ]
            }
          ],
          name: { title: "Punctuation (标点)", body: "Punctuation tells you where a move ends, where it turns, and whether it asks. Alertness means you let the marks change the reading. You can say every word accurately, in neat phrases, and still perform the wrong move if you skip the mark. The mark is not a prize for expression. It is part of the line." },
          exit: "You can match the page, group the words, and obey the marks. A listener may still not hear which word is doing the work, and a timer still cannot tell you whether the reading held."
        }
      ]
    },
    {
      id: "t2",
      stage: 1,
      seed: "You can match the page, group the words, and obey the marks. What is a listener actually grading when you read aloud, and what is a timer not allowed to decide alone?",
      seedGloss: "字已经读对了，别人听的时候到底在评什么？计时器又不能单独做主什么？",
      chips: ["Stress follows the point.", "Clear is not shouting.", "Fast and lost is not a better rate."],
      endTitle: "The voice, the timer, and the meaning are three scores.",
      nextSeed: "You can read a line accurately, at a pace that still holds the meaning, aloud or silently. Why can a word you already recognize still break the sentence?",
      findings: [
        ["01", "Expression", "Expression (重读与语气) uses sentence stress for new information, contrast, or intent. No one word is the stress in every context. Lexical stress is the strong syllable inside a word."],
        ["02", "Volume and poise", "Volume (音量) is clear enough to hear. Poise (镇定) is steady. Neither one is accuracy."],
        ["03", "Fluency", "Fluency (流畅) is accuracy, automaticity, and prosody together. A smooth reading of the wrong words is not fluency."],
        ["04", "Rate", "Rate (语速) is a speed. A higher number that drops the words or the meaning is not progress."],
        ["05", "Oral and silent", "A listener can grade the voice. A silent quiz can grade speed and understanding. Those checks do not swap."],
        ["06", "The log", "A reading log keeps time, misses, and a meaning check together. The fastest line with a blank meaning is not your best rate."]
      ],
      steps: [
        {
          id: "t2s1",
          concepts: ["expression", "oral-reading"],
          tag: "THE SEED · 01",
          title: "Every word got the same weight",
          intro: "A listener can hear a list even when you caught the words.",
          bridgeTitle: "Equal weight hid the point, and the point was not glued to one word",
          bridge: "Sentence stress is the extra weight your voice gives to the word that carries the important contrast. Read “Shut the window on the rain.” If someone is about to open it, stress SHUT: “SHUT the window.” If someone is about to shut the door instead, stress WINDOW: “Shut the WINDOW.” The important word changes with the situation. Now notice a different kind of stress inside the word “window”: the first syllable is naturally stronger. That word-level pattern does not change when the sentence contrast changes. When you read, ask: which word needs emphasis here, and which syllable is naturally strong inside that word?",
          anchor: "Lexical stress sits inside the word. Sentence stress sits on the point: new information, contrast, or intent.",
          eyebrow: "PLAY 01 · THE WEIGHT",
          playTitle: "Where does the voice lean?",
          playLead: "The words can stay. The point still has to be chosen.",
          focus: "Equal weight stresses nothing. One required word teaches the wrong lesson.",
          next: "Continue",
          tasks: [
            {
              kind: "mark",
              label: "This contrast",
              prompt: "The listener already knows the action is to shut something. The news is which thing, not the door. In “Shut the window on the rain,” mark the word that carries that news.",
              words: ["Shut", "the", "window", "on", "the", "rain"],
              expect: [2],
              okSay: "In this context “window” is the news. “Shut” would take the weight if the contrast were shut, not open. Sentence stress follows the point. It is not a fixed word.",
              hint: "Lexical stress is the strong syllable inside a word, such as WIN-dow, and it stays put. Sentence stress is the word this context is pointing at. Here the context already gave you the action."
            },
            {
              kind: "choice",
              label: "A function word",
              prompt: "The line is “Shut the window, not a window.” Which stress keeps this contrast?",
              options: [
                { t: "Lean on “Shut.” A command always stresses the verb, and a little word cannot carry the point.", ok: false, say: "“Shut” would fit a different contrast, such as shut rather than open. This line contrasts “the” with “a.” A function word can take sentence stress when it is the point." },
                { t: "Lean on “the.” The contrast is which window is meant.", ok: true, say: "Expression (重读与语气) is the voice showing the move. Here the move is a contrast, and the contrasted word is a function word. Sentence stress marks new information, contrast, or intent." },
                { t: "Give every word the same push, so the line sounds even.", ok: false, say: "Even stress hides this contrast. That is one way to be accurate and still inexpressive. It is not a rule that “the” is never allowed to be loud." }
              ]
            },
            {
              kind: "choice",
              label: "Another contrast",
              prompt: "The line is “I wanted the small key, not the new one.” Which stress keeps this contrast?",
              options: [
                { t: "Lean on “wanted.” The feeling is always the point of a want.", ok: false, say: "This sentence is contrasting two keys. Stressing the wanting hides which key is which. A different sentence could make the wanting the news." },
                { t: "Lean on “small” and “new.” Those are the two sides of this contrast.", ok: true, say: "In this line the move is a contrast between keys. The voice marks those two words. A different contrast could move the stress, including onto a function word." },
                { t: "Lean on both “the”s, because function words are never the point, so an even phrase is safer.", ok: false, say: "These two “the”s are not the contrast, so stressing them hides “small” and “new.” In “the window, not a window,” “the” would be the point. Function words are not banned from stress." }
              ]
            }
          ],
          name: { title: "Expression (重读与语气)", body: "Expression is how the voice shows the move: sentence stress, pause, and tone that match the meaning. Sentence stress highlights new information, a contrast, or the speaker’s intent. It is not a fixed list of which word must be loud. Lexical stress is the strong syllable inside a word, such as WIN-dow, and it does not change with the point of the sentence. A function word can take sentence stress when the contrast is there. Flat, equal weight hides the point. Expression is not volume, and it is not a performance added after the meaning is lost. You can be accurate and still be inexpressive." },
          exit: "The stress can match the point and still fail to reach the room, or reach it in a rush that will not hold still."
        },
        {
          id: "t2s2",
          concepts: ["volume", "poise"],
          tag: "GROWTH · 02",
          title: "They heard nothing, or they heard a rush",
          intro: "Being right about the words does not put the voice in the room.",
          bridgeTitle: "Nell’s reading was accurate, and the back row missed it",
          bridge: "A good oral reading must reach the listener. Whispering may be clear to you but too quiet for the back row. Shouting may be loud enough, but it can make the words hard to listen to. Aim for a voice that is clear and strong enough for the room. Your body helps too: stand or sit steadily, keep your face available to the audience, and avoid movements that distract from the reading. Poise does not mean standing like a statue or feeling no nerves. It means staying composed enough to keep reading and let the audience hear you. Volume and poise are judged by what the listener can actually hear and see.",
          anchor: "Loud enough is not as loud as possible. Steady is not the same as correct.",
          eyebrow: "PLAY 02 · THE ROOM",
          playTitle: "What can the room actually use?",
          playLead: "Separate the voice that arrives from the words that are correct.",
          focus: "Shouting is not poise. A whisper the room cannot hear is not enough volume.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Volume",
              prompt: "Who has a fitting volume for a class that needs to hear the reading?",
              options: [
                { t: "Nell. A quiet voice is always the polite one.", ok: false, say: "Volume (音量) means loud enough to be heard clearly by the people who are supposed to hear. Polite and audible can go together. Too quiet fails this part even when every word is right." },
                { t: "Cal. Louder is more confident.", ok: false, say: "Past clear, louder does not add meaning. Shouting makes the room flinch. It is not the goal." },
                { t: "Priya. She is clear, and she is not shouting.", ok: true, say: "Fitting volume is the level at which the listeners can follow without strain. It is a separate check from accuracy and from expression." }
              ]
            },
            {
              kind: "choice",
              label: "Poise",
              prompt: "Which description is poise?",
              options: [
                { t: "Cal’s energy. Moving around shows he cares.", ok: false, say: "Poise (镇定) is a steady, calm delivery. Rushing and fidgeting fight it. Energy is not the same thing." },
                { t: "Priya’s quiet stance and even pace, so the listener can attend to the reading.", ok: true, say: "Poise lets the reading be the event in the room. It is not accuracy. A poised reader can still say the wrong word, and then accuracy fails on its own." },
                { t: "Knowing the definition of every word.", ok: false, say: "That is word knowledge. Poise is how you hold yourself while you read aloud. A definition list cannot stand in for it." }
              ]
            }
          ],
          name: { title: "Volume (音量) and poise (镇定)", body: "Volume is being loud enough to be heard clearly, and no louder than that. Poise is a steady body and a steady pace, so the reading can be followed. Neither one means the words were right, and neither one means the meaning was understood. A whispered accurate reading fails volume. A shouted accurate reading can fail poise. A poised reading can still be inaccurate." },
          exit: "The room can hear a steady voice and still be listening to a stumble, or to a smooth line that is the wrong line."
        },
        {
          id: "t2s3",
          concepts: ["fluency"],
          tag: "GROWTH · 03",
          title: "Smooth is not the whole of fluency",
          intro: "A voice can sound finished and still have read a different sentence.",
          bridgeTitle: "Ada sounded finished. She had read the wrong winter.",
          bridge: "Fluency brings several reading skills together. A fluent reader reads the words accurately, recognizes familiar words without stopping at each one, groups words into meaningful phrases, and uses a voice that helps the meaning come through. Compare three readers. One reads smoothly but changes “winter” to “window”: smoothness cannot fix the wrong word. Another reads every word correctly but stops and pushes each word out separately: accuracy alone does not make the reading fluent. A third reads the printed words correctly, recognizes them without laborious stops, and groups them so the sentence makes sense. Fluency is the combination, not just speed or smooth sound.",
          anchor: "Fluency needs accurate words, little effort to recognize them, and expression that fits.",
          eyebrow: "PLAY 03 · THREE READERS",
          playTitle: "Who is actually fluent?",
          playLead: "Do not give the name to the smoothest voice.",
          focus: "Prosody that rides on the wrong words is not fluency.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Who is fluent",
              prompt: "Who is reading fluently?",
              options: [
                { t: "Ada. The line moved in a phrase, and she did not get stuck.", ok: false, say: "The voice was smooth, and the word was wrong. Fluency includes accuracy: the words have to be the words on the page. A smooth misreading is not prosody either. Prosody (韵律) — stress, pause, and expression — needs the right words and some grasp of the meaning." },
                { t: "Bo. Every word was correct, so the reading was fluent.", ok: false, say: "Bo was accurate, and he understood when asked. He was not automatic: he stopped to work the words out. He was not using prosody. Accuracy is one part of fluency. It is not the whole." },
                { t: "Chen. The words match, he recognizes them without grinding to a halt, and the phrasing fits the meaning.", ok: true, say: "Fluency (流畅) is reading with accuracy, automaticity (自动化认词), and prosody together. Automaticity means the words come with little effort, at a pace that leaves room for the meaning. Prosody is the stress, intonation, pause, and phrasing — aloud or in your head — and it depends on getting the words right. Chen has all three. Ada has a smooth voice only. Bo has accuracy only." }
              ]
            },
            {
              kind: "choice",
              label: "Bo speeds up",
              prompt: "Bo reads faster. He is still pausing inside phrases, and now he skips a line. What did the speed give him?",
              options: [
                { t: "Fluency. Faster feels smoother.", ok: false, say: "Speed is not fluency, and a faster voice that skips a line has lost accuracy. Automaticity is effortless recognition of the words that are there, not a hurry past them." },
                { t: "Nothing that counts as fluency. He is still not grouping the words, and a line is gone.", ok: true, say: "Fluency still needs the right words, recognition that is not a struggle, and phrasing that fits. A faster stumble is none of those. Understanding the story, if he still could, would be a separate check." },
                { t: "Accuracy, because he tried to be quick and careful.", ok: false, say: "He skipped a line. Accuracy failed. Trying is not a third definition that covers the miss." }
              ]
            }
          ],
          name: { title: "Fluency (流畅)", body: "Reading fluency is reading with accuracy, automaticity, and prosody. Accuracy is reading the words correctly. Automaticity is recognizing those words with little effort, so attention can move to the meaning. Prosody is the stress, intonation, pausing, phrasing, and expression that fit the meaning, aloud or silently in your head. Prosody requires the words to be right and some understanding of them. A smooth reading of the wrong words is not fluent. An accurate reading that stops on every word is not fluent either. Fluency frees attention for comprehension. It is not itself the comprehension score. You can still understand a text you read slowly and with effort, and you still ask a question to check meaning after a fluent reading." },
          exit: "You can describe the voice without yet knowing whether a faster clock is a better reading."
        },
        {
          id: "t2s4",
          concepts: ["rate"],
          tag: "GROWTH · 04",
          title: "The fastest clock lost the passage",
          intro: "Words per minute are a measurement. They are not a prize.",
          bridgeTitle: "Cal finished in half Nell’s time and could not say what she had decided",
          bridge: "A timer measures time. It does not measure the whole quality of reading. Imagine three readers with the same 80-word passage. Nell takes 40 seconds, misses no words, and explains what the character decided. Cal takes 20 seconds, misses six words, and gives the wrong answer. Priya takes 55 seconds, misses no words, and explains the decision correctly. Cal is fastest, but his reading did not carry the passage accurately or preserve its meaning. A useful reading check considers time, missed words, and comprehension together. Speed can improve, but it is not the prize if accuracy and understanding fall away.",
          anchor: "The fitting rate is as quick as you can go while the words and the meaning still hold.",
          eyebrow: "PLAY 04 · THE CLOCK",
          playTitle: "Which speed counts as progress?",
          playLead: "Do not crown a number that dropped the passage.",
          focus: "There is no universal words-per-minute that replaces understanding.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Three clocks",
              prompt: "Which rate is too fast to count as progress on this passage?",
              options: [
                { t: "Nell’s. Forty seconds is neither the fastest nor the slowest.", ok: false, say: "Nell’s rate kept the words and the meaning. A middle number can be a fitting rate. The clock is not in trouble just because someone else was quicker." },
                { t: "Cal’s. Half the time, six misses, and the meaning is gone.", ok: true, say: "Rate (语速) is speed, often words per minute. A higher speed that drops accuracy and comprehension is not a better rate. Cal’s clock is information about a reading that did not hold." },
                { t: "Priya’s. She was the slowest, so the rate failed.", ok: false, say: "A slower rate that keeps the words and the meaning is still a real reading. You may practice toward a smoother pace. You do not call understanding a failure because it took longer." }
              ]
            },
            {
              kind: "choice",
              label: "A rule people want",
              prompt: "Nell and Priya both read accurately and understood. Which rule is the sound one?",
              options: [
                { t: "Only a rate over 200 words a minute is real Grade 5 reading.", ok: false, say: "There is no universal number hiding in the definition. Readers differ. A number that loses the passage is not the standard." },
                { t: "Both rates are usable. Work for a pace where the words stay correct and start to feel effortless, while the meaning still holds.", ok: true, say: "The fitting rate is as quick as this reader can go on this passage without dropping words or meaning. That ease is automaticity, one part of fluency. The fastest reading that breaks the words is not the goal." },
                { t: "Always choose the slowest accurate reading. Speed is never allowed.", ok: false, say: "Rate is allowed to improve. The limit is the checks, not a ban on speed. Appropriate speed is speed that still carries the reading." }
              ]
            }
          ],
          name: { title: "Rate (语速)", body: "Rate is how fast you read. It is a measurement, not a virtue. The fitting rate is as quick as you can go while accuracy and comprehension still hold. Faster than that is not improvement. Slower, if those checks hold, is still reading. You learn your own usable rate by keeping a record. You do not copy someone else’s number." },
          exit: "A clock and a meaning check still do not tell you whether the voice was steady. A steady voice does not tell you the silent quiz score."
        },
        {
          id: "t2s5",
          concepts: ["silent-reading", "oral-silent-assess"],
          tag: "GROWTH · 05",
          title: "She graded a voice she never heard",
          intro: "Oral reading and silent reading both need comprehension. They do not offer the same evidence.",
          bridgeTitle: "The silent quiz was perfect, and poise was still invisible",
          bridge: "Silent reading and oral reading are related, but they do not show the same evidence. When a student reads silently, a teacher cannot hear pronunciation, phrasing, expression, or volume. A comprehension answer may show that the student understood the passage, but it cannot show how the student sounded while reading aloud. When a student reads aloud, the teacher can listen to accuracy, pace, phrasing, expression, and volume, and can observe poise. Do not use a silent quiz as proof of oral-reading skill, or an expressive voice as proof that the passage was understood. Each kind of reading needs the evidence it can actually provide.",
          anchor: "What you can observe depends on whether a voice was in the room.",
          eyebrow: "PLAY 05 · TWO SCORES",
          playTitle: "Which task can actually show it?",
          playLead: "Do not move a score from the silent page onto the voice.",
          focus: "A lively voice still has to answer a comprehension question.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "What she can hear",
              prompt: "Ms. Adey wants evidence of expression, volume, and poise. Which task gives it?",
              options: [
                { t: "The timed silent quiz, because the score was high.", ok: false, say: "A silent quiz can show comprehension and speed. It cannot show volume, poise, or expression. No voice was there to hear." },
                { t: "An oral reading she can hear, with a question afterward so comprehension is not assumed.", ok: true, say: "Oral reading (朗读) is where accuracy in the voice, phrasing, expression, volume, and poise can be heard. Comprehension still needs a question. A smooth voice does not prove understanding." },
                { t: "Either. Reading is reading, so the scores match.", ok: false, say: "The practices support each other. The scores do not swap. What you can observe is different, so the assessment is different." }
              ]
            },
            {
              kind: "choice",
              label: "What silence can show",
              prompt: "What can a timed silent reading honestly be used to grade?",
              options: [
                { t: "Poise and volume.", ok: false, say: "Those are features of a heard voice. Silence does not display them. Pretending it does inflates the quiz." },
                { t: "Rate and comprehension, if you time the reading and ask about the meaning. You still have not heard volume, poise, or the spoken phrasing.", ok: true, say: "Silent reading (默读) is checked with a clock and with questions. Prosody can also happen in the reader’s head, but a silent page does not let you score volume or poise. A smooth silent time is not an oral grade." },
                { t: "The author’s private feelings.", ok: false, say: "A quiz does not open an author’s mind. It checks what this reader understood at this pace." }
              ]
            }
          ],
          name: { title: "Oral reading and silent reading (朗读与默读)", body: "Both oral reading and silent reading are supposed to include comprehension. They are not the same assessment. Oral reading lets a listener hear accuracy, phrasing, expression, volume, and poise, and the listener still asks a question to check meaning. Silent reading is timed and questioned. A high silent score does not award poise. A lively oral reading does not award comprehension until the questions are answered. Practice them as two skills." },
          exit: "You know which score belongs to which task. You still need a way to record your own time, your misses, and your meaning check together."
        },
        {
          id: "t2s6",
          concepts: ["reading-log"],
          tag: "GROWTH · 06",
          title: "The fastest line had an empty meaning box",
          intro: "A rate with no meaning check is a number about a blur.",
          bridgeTitle: "Cal’s log named a speed and hid the miss",
          bridge: "A reading record is useful when it keeps the important information together. Write down how long the passage took, how many words were missed, and whether the reader understood its meaning. Then look at the three pieces together. If the time gets shorter but missed words increase, the reader may be rushing. If accuracy stays high but the reading is very slow, the next practice may be recognizing familiar words more readily and grouping them into phrases. If the words and pace are sound but the meaning is lost, return to the passage and discuss what happened. The record helps a teacher choose the next practice; it is not a race score.",
          anchor: "Record the pace. Record the misses. Then prove the meaning. Keep the rate only if those hold.",
          eyebrow: "PLAY 06 · THE LOG",
          playTitle: "Read it aloud, then read two others silently",
          playLead: "First read one short passage aloud, twice. Then keep a silent log for a story and for an explanation. The page can time you and check meaning. It cannot grade your voice.",
          focus: "A log is a record you can add to. One finished box is not a year’s rate.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "oral",
              label: "Read aloud, twice",
              prompt: "Read this passage aloud. Start the timer, read every word, then stop. Mark what you noticed. Do it a second time and look at what changed. If the browser can use a microphone, the transcript is a rough mirror, not a score.",
              passage: "The winter window stuck. Nell held the key and did not call out. She waited, then said it was her fault.",
              minSeconds: 8,
              repeats: 2,
              checks: [
                { id: "words", prompt: "I said the words on the page, including did not." },
                { id: "pause", prompt: "I paused at the periods." },
                { id: "stress", prompt: "I used stress to mark a point a listener could hear, such as what stuck, what she did not do, or whose fault it was. I did not give every word the same push." },
                { id: "volume", prompt: "A person a few steps away could have heard me without shouting." }
              ],
              question: {
                prompt: "Comprehension check, graded by the page: what did Nell finally say?",
                options: [
                  { t: "That it was her fault.", ok: true, say: "The page can check this answer against the passage. It cannot check whether your voice was loud enough. That part stays in your own marks." },
                  { t: "That Cal should fix the window.", ok: false, say: "Cal is not in the passage. The comprehension check has to come from the words you just read." },
                  { t: "Nothing. She stayed silent.", ok: false, say: "She waited, and then she said it was her fault. Silent was only the middle." }
                ]
              },
              limit: {
                prompt: "What has this page actually measured?",
                options: [
                  { t: "My volume, poise, and fluency, because I clicked the boxes.", ok: false, say: "The boxes are your report. The page did not hear you. Clicking them does not make them a grade." },
                  { t: "Whether I answered the meaning question, and that I spent long enough twice to have read the lines aloud. Not my voice.", ok: true, say: "That is the limit. Two timings and a right meaning answer are system checks. Accuracy of your voice, volume, and expression are self-checks unless a person heard you. A microphone transcript, if you used one, is a rough mirror, not a fluency score." }
                ]
              },
              okSay: "You read the same lines twice and answered what they say. The page did not grade the sound."
            },
            {
              kind: "log",
              label: "Two silent records",
              prompt: "Read each passage silently. Record seconds and missed words for each one. Write 0 if you missed none. Then answer. These are two entries in one log, not one task standing in for a whole year of timed reading.",
              entries: [
                {
                  id: "story",
                  label: "A short story",
                  passage: "Nell stood in the hall with the key in her fist. The kitchen light was on, and Cal's bowl was still on the table. She had come to say that the cracked cup was her fault. The words stayed behind her teeth. She set the key on the chair, turned the light off, and left the bowl where it was. In the morning Cal found the key and the dark kitchen, and he did not know what she had decided.",
                  wordCount: 80,
                  questions: [
                    {
                      prompt: "What did Nell fail to do?",
                      options: [
                        { t: "She failed to say that the cracked cup was her fault.", ok: true, say: "The passage states that she had come to say it, and that the words stayed behind her teeth. Your speed does not replace that." },
                        { t: "She failed to find the kitchen.", ok: false, say: "She was in the hall, and the kitchen light was on. The thing she did not do was speak." },
                        { t: "She lost the key in the street.", ok: false, say: "She set the key on the chair. A fast time does not make a wrong event right." }
                      ]
                    }
                  ]
                },
                {
                  id: "explain",
                  label: "A short explanation",
                  passage: "A hinge is a small metal piece with two leaves and a pin. One leaf is screwed to the door frame. The other leaf is screwed to the door. The pin lets the leaves turn, so the door can swing open and shut. If the pin is missing, the leaves stay apart and the door will not swing. A hinge does not decide who may come in. It only makes the swinging possible.",
                  wordCount: 73,
                  questions: [
                    {
                      prompt: "What does the pin do?",
                      options: [
                        { t: "It lets the two leaves turn so the door can swing.", ok: true, say: "That is stated. This second entry is a different kind of text and a different length. The log can hold both. It still is not twenty-five timed quizzes." },
                        { t: "It chooses who may open the door.", ok: false, say: "The passage says a hinge does not decide who may come in. The pin’s job is the swing." },
                        { t: "It keeps the door from ever moving.", ok: false, say: "Without the pin, the door will not swing. With the pin, it will. The missing pin is the case that stops the swing." }
                      ]
                    }
                  ]
                }
              ],
              okSay: "Two silent entries are stored: a story and an explanation. Each has a time, a miss note, and a meaning check. Words per minute sit beside those. They are not a score by themselves, and two entries are not a full year of timed reading."
            },
            {
              kind: "choice",
              label: "Cal’s old log",
              prompt: "Cal wrote 30 seconds, 90 words, and left the comprehension line blank. He said it was his best rate because it was his fastest. What is wrong with that log?",
              options: [
                { t: "Nothing. A blank meaning line means the reading was obvious.", ok: false, say: "A blank is not a pass. The log never checked the meaning, so the speed has nothing to stand next to." },
                { t: "The log has a speed and no meaning check, so it cannot name a best rate.", ok: true, say: "A reading log (阅读记录) keeps time, missed words, and comprehension together. Fastest without the other two is not the rate you were asked to find." },
                { t: "The log should record only the words he liked.", ok: false, say: "The log is not a list of favorites. It is a check on pace, accuracy, and understanding." }
              ]
            }
          ],
          name: { title: "A reading log (阅读记录)", body: "A useful reading log can hold more than one attempt. For each attempt it records time, words you missed, and a meaning check. Words per minute are information beside those, and only beside those. The oral passes above are your own marks plus a system check of the meaning and of the time you spent. They are not a grade of volume, poise, or fluency. Two silent entries, one story and one explanation, show that the log can take different texts. They do not replace a year of timed reading." },
          exit: "You can read a line accurately, at a pace that still holds the meaning, aloud or silently. A word you recognize on sight can still be the wrong sense in this sentence."
        }
      ]
    },
    {
      id: "t3",
      stage: 1,
      seed: "You can read a line accurately, at a pace that still holds the meaning, aloud or silently. Why can a word you already recognize still break the sentence?",
      seedGloss: "这一句里的词你都认识，为什么还可能读错意思？",
      chips: ["Which bat?", "Which bank?", "The sentence does not say."],
      endTitle: "A familiar spelling can still be the wrong sense.",
      nextSeed: "You can settle what the words mean in one sentence. Why can the next sentence still be the wrong next sentence?",
      findings: [
        ["01", "Context", "The sentence decides which sense a familiar word is using."],
        ["02", "The fitting definition", "A true definition of the other sense is still a wrong reading here."],
        ["03", "Transfer", "A new passage does not get to keep yesterday’s sense by habit."],
        ["04", "Not settled", "If the sentence allows two senses, you do not guess and call it knowledge."]
      ],
      steps: [
        {
          id: "t3s1",
          concepts: ["vocabulary-context"],
          tag: "THE SEED · 01",
          title: "You knew the word. You brought the wrong thing.",
          intro: "Recognition is not a sense. The sentence has to choose.",
          bridgeTitle: "“Bat” walked into the room, and two different animals arrived",
          bridge: "A word can have more than one meaning. The sentence around it helps you choose the meaning that fits. Read: “Nell grabbed the bat and ran to the field.” A bat can be a flying animal, but people do not usually grab one and run to a sports field to play a game. In this sentence, bat most likely means the piece of equipment used to hit a ball. Notice the method: do not choose a meaning just because you know it. Read the whole sentence, notice the action and setting, and ask which meaning makes the sentence fit without adding an imaginary event.",
          anchor: "Find the words in the sentence that rule a sense out.",
          eyebrow: "PLAY 01 · TWO BATS",
          playTitle: "Which bat is this sentence using?",
          playLead: "Do not bring the sense from the last story you liked.",
          focus: "A clue is a word that makes one sense hard to keep.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The field",
              prompt: "“Nell grabbed the bat and ran to the field.” Which sense fits?",
              options: [
                { t: "The flying animal. “Grabbed” can happen to an animal.", ok: false, say: "It can, in some sentence. This sentence adds “the field.” People take a sports bat to a field. A flying animal is not what that errand is for. Context (语境) is the rest of the sentence doing that ruling-out." },
                { t: "The stick used in the game. The field is the clue.", ok: true, say: "You already knew both senses. The sentence, not your memory of the spelling, picked this one. That is vocabulary in reading: meaning decided in context." },
                { t: "Both at once. A word keeps every sense it has ever had.", ok: false, say: "A dictionary may list both. A sentence is using one, unless it is a joke that needs both. This sentence is not that joke." }
              ]
            },
            {
              kind: "mark",
              label: "The bridge",
              prompt: "“A small bat hung under the bridge.” Mark the one word that most strongly makes this the animal, not the sports stick.",
              words: ["A", "small", "bat", "hung", "under", "the", "bridge"],
              expect: [3],
              okSay: "“Hung” is the clue that does the work. A sports bat can be small, and it can be under a bridge if someone left it there. It does not hang the way this sentence means. Context is often one verb.",
              hint: "“Small” fits both senses. Look for the action a stick does not do."
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Crane at the Marsh",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-crane",
                  "label": "Narrative · The Crane at the Marsh",
                  "type": "narrative",
                  "passage": "At low tide, Eli walked beside the marsh with his aunt. A tall crane stood in the shallow water. It held still for so long that Eli thought it was a wooden post. Then the bird lifted one leg, bent its long neck, and stepped toward a fish.\n\n\"Is that a crane?\" Eli asked.\n\nHis aunt pointed to the bird's narrow beak. \"Yes. The word can also name a machine that lifts heavy things, but this one is alive.\"\n\nA truck was unloading boards near the bridge. Its crane swung a bundle of timber over the road. Eli watched the machine, then the bird. The same word named two things. The marsh and the beak helped him choose the right one.",
                  "wordCount": 121,
                  "questions": [
                    {
                      "prompt": "In the first paragraph, what does the word “crane” name?",
                      "options": [
                        {
                          "t": "A tall bird standing in shallow water",
                          "ok": true,
                          "say": "The long neck, narrow beak, and movement toward a fish identify a bird."
                        },
                        {
                          "t": "A machine lifting timber beside the bridge",
                          "ok": false,
                          "say": "That machine appears later. The first crane is standing in the marsh and moving like a bird."
                        },
                        {
                          "t": "A wooden post used to mark the tide",
                          "ok": false,
                          "say": "Eli first mistakes the bird for a post, but it moves and catches a fish."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Vocabulary in context (语境中的词义)", body: "A word you recognize can still be the wrong meaning. Context is the other words in the sentence or passage, used as evidence for which sense is working. You do not prove a sense by saying you have seen the word before. You prove it by showing which nearby words rule the other senses out." },
          exit: "You can feel which sense fits. A printed definition can still be the true definition of the sense this sentence is not using."
        },
        {
          id: "t3s2",
          concepts: ["vocabulary-definitions"],
          tag: "GROWTH · 02",
          title: "The glossary was true, and it was the wrong line",
          intro: "A definition has to fit this sentence, not the word in the abstract.",
          bridgeTitle: "“Land along a river” is a real definition, and the picnic is the test",
          bridge: "The word “bank” has more than one ordinary meaning. It can mean the land beside a river, or a place where people keep money. Read the whole sentence: “They picnicked on the bank until the water rose.” The picnic and the rising water are clues. They fit the land beside a river, not a building where money is kept. A glossary can give you several true definitions, but it cannot choose for you. You must return to the sentence and test each meaning against the surrounding words. Keep the meaning that makes the whole sentence sensible; do not simply select the first definition.",
          anchor: "Match the definition to the clues. A true definition of another sense is still a miss.",
          eyebrow: "PLAY 02 · THE GLOSSARY",
          playTitle: "Which definition is this sentence cashing?",
          playLead: "The glossary is a tool. The sentence is the judge.",
          focus: "Do not stop at “I found the word.”",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The picnic",
              prompt: "“They picnicked on the bank until the water rose.” Which definition fits?",
              options: [
                { t: "A place that keeps money.", ok: false, say: "That definition is true of another sense. This sentence has a picnic and rising water. A money-bank does not rise like that. A correct dictionary line can still be the wrong reading." },
                { t: "Land along a river.", ok: true, say: "The definition fits the clues. Vocabulary work in reading is this match: word, definition, and the sentence that has to be able to use it." },
                { t: "A pile of dirt, because “bank” sometimes means that in other books.", ok: false, say: "You left the glossary and imported a sense the sentence does not need. Rising water and a picnic point at the river edge, not at a new invention." }
              ]
            },
            {
              kind: "choice",
              label: "The coins",
              prompt: "“She put her coins in the bank on Oak Street.” Which reading is now right?",
              options: [
                { t: "Land along a river. The last answer was river, so this one stays.", ok: false, say: "Yesterday’s sense does not travel. Coins and a street address rule the river out. Loyalty to the last lesson is a miss." },
                { t: "A place that keeps money.", ok: true, say: "Same spelling, new sentence, new match. A definition earns its place one sentence at a time." },
                { t: "Both. She buried coins by a river on Oak Street.", ok: false, say: "The sentence does not say that. Combining senses is not more careful. It is two readings at once, and neither clue supports the mix." }
              ]
            }
          ],
          name: { title: "Words and definitions (词与释义)", body: "A definition is the sense you are willing to use. In reading, you choose the definition that this passage can actually bear. A definition can be perfectly true of the word and still be the wrong choice here, because it is a different sense. Check the definition against the clues. Then be ready to drop it when the next sentence uses the word another way." },
          exit: "You can match a definition to a clue. A fresh passage will try to sell you yesterday’s match again."
        },
        {
          id: "t3s3",
          concepts: ["vocabulary-transfer"],
          reviewOf: ["vocabulary-context", "vocabulary-definitions"],
          tag: "GROWTH · 03",
          title: "The word “solution” walked into a new room",
          intro: "Transfer means the old example does not get to decide.",
          bridgeTitle: "The puzzle sense will not pour into a jar",
          bridge: "The same word can move into a different subject and carry a different meaning. “We found the solution to the puzzle” uses solution to mean an answer. “The cleaner is a solution of soap and water” uses solution to mean a liquid mixture. The spelling is identical, so spelling alone cannot decide. Look at the words around it: puzzle and found point toward an answer; cleaner, soap, and water point toward a mixture. This is the same strategy you used for bat and bank, but now the context has changed. A useful reader carries the method to a new word instead of memorizing yesterday’s answer.",
          anchor: "Name the clue before you name the sense.",
          eyebrow: "PLAY 03 · A NEW WORD",
          playTitle: "Which solution is in the jar?",
          playLead: "Do not reuse the sense from the first sentence.",
          focus: "If you cannot point at the clue, you are guessing.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The puzzle",
              prompt: "“Cal saw the solution once Priya said the middle clue.” What does solution mean here?",
              options: [
                { t: "A liquid in a jar.", ok: false, say: "Nothing is being poured. A clue in a puzzle is the context. The liquid sense is real and unused." },
                { t: "The answer to the problem.", ok: true, say: "“Clue” settles it. You transferred the context test to a word the earlier steps did not use." },
                { t: "A promise that everyone will be happy.", ok: false, say: "The sentence does not say that. A hopeful mood is not a definition." }
              ]
            },
            {
              kind: "mark",
              label: "The jar",
              prompt: "“She poured the solution into the jar until it fizzed.” Mark the one word that most strongly makes this a liquid.",
              words: ["She", "poured", "the", "solution", "into", "the", "jar"],
              expect: [1],
              okSay: "“Poured” is an action an answer-to-a-riddle does not take. The jar helps, and the pour is the word that rules the puzzle sense out.",
              hint: "Find the action. A puzzle answer is not poured."
            }
          ],
          name: { title: "Using the test on a new word", body: "Context and a fitting definition are a method, not a list of examples. On a new word, point at the clue that rules out the other sense, then choose the definition that survives. If you cannot point, you do not yet have the sense." },
          exit: "The method works when a clue is there. It also has to survive a sentence that refuses to choose."
        },
        {
          id: "t3s4",
          concepts: ["context-limit"],
          tag: "GROWTH · 04",
          title: "The sentence will not choose",
          intro: "Guessing is not a bold reading. It is a claim the line did not make.",
          bridgeTitle: "“Nell went to the bank” can still be either place",
          bridge: "Sometimes the sentence does not give enough information to choose. Read: “Nell went to the bank.” Does bank mean the place that keeps money or the land beside a river? Nothing in this sentence tells us. If the next sentence says she deposited a check, the money meaning becomes clear. If it says she watched ducks near the water, the river meaning becomes clear. Until that clue appears, both meanings remain possible. A careful reader does not pretend to know what the text has not told them. Keep both possibilities open, then use the next useful clue.",
          anchor: "If two senses survive, say that the sense is not settled.",
          eyebrow: "PLAY 04 · NOT YET",
          playTitle: "What are you allowed to claim?",
          playLead: "Do not let the last lesson’s river, or the usual money-bank, cast a vote.",
          focus: "Unsettled is an accurate result.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              label: "No clue",
              prompt: "The whole sentence is “Nell went to the bank.” What is the accurate decision?",
              options: [
                { t: "It is the money-bank. That is the usual meaning.", ok: false, say: "Usual is not a clue inside this sentence. You would be right only by luck, and the reading would not show its work." },
                { t: "It is the river. The earlier picnic used a river.", ok: false, say: "That clue was in a different sentence. It does not travel. Bringing it here is how a familiar word breaks a new line." },
                { t: "The sense is not settled. You need another clue before you pick a definition.", ok: true, say: "This is the boundary. Context can decide, and context can be too thin to decide. Saying “I cannot tell yet” is more accurate than a confident guess." }
              ]
            },
            {
              kind: "choice",
              label: "Add a clue",
              prompt: "Which added sentence settles the sense?",
              options: [
                { t: "“Nell went to the bank and fed the ducks.”", ok: true, say: "Ducks settle it as the river edge. The method is the same. The difference is that a clue has finally arrived." },
                { t: "“Nell went to the bank and thought about her day.”", ok: false, say: "Thinking can happen in either place. The sentence got longer and stayed unsettled. Length is not a clue." },
                { t: "“Nell went to the bank, which is a word with two meanings.”", ok: false, say: "That sentence talks about the word. It does not show which sense Nell’s trip used." }
              ]
            }
          ],
          name: { title: "When context is not enough", body: "If the sentence allows more than one sense, you do not guess and call the guess knowledge. You mark the word unsettled and read on for a clue. A definition is earned by evidence in the passage. Familiarity, the last story, and “what it usually means” are not evidence." },
          exit: "You can settle the words in one sentence, and you can tell when they are not settled. You still cannot explain why the next sentence is the one that had to follow."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
