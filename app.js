const app = document.querySelector("#app");

const trails = [
  {
    seed: "You already recognize every word. Why might the meaning still not have been read?",
    endTitle: "A word list is not a reading.",
    findings: [
      ["01", "The move", "The same known words can answer different problems. A move the words cannot bear does not count."],
      ["02", "The hinge", "Sequence (顺序) only orders events. Cause and effect (因果) is claimed by a word that says why."],
      ["03", "The wall", "Point of view (视角) is what this voice can know. First person (第一人称) and third person (第三人称) are clues. The wall is the test."],
      ["04", "A reading that can lose", "Evidence (依据) is the piece you can point at. If nothing could kill the claim, it is not a reading yet."],
      ["05", "Fact and verdict", "A fact (事实) is stated. An inference (推断) steps past it and can lose. An opinion (意见) is a judgment, even when the text says it."]
    ],
    nextSeed: "What happens when a word shows up in a job its ordinary meaning cannot do?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The words are finished. Is the reading?",
        intro: "Do not reach for a definition. Someone left a note you can already read.",
        bridgeTitle: "Where do we start?",
        bridge: "You can say every word on the note. That used to be the whole job. It stops being enough when the same words still leave a listener waiting, or when they answer a problem that is actually in the room.",
        anchor: "Knowing the words is not the same as recovering the move.",
        eyebrow: "PLAY 01 · THE NOTE",
        playTitle: "What did the note do?",
        playLead: "You accused your brother of finishing the milk. He wrote this and walked out: “The milk is in the fridge.” Which reading is actually finished?",
        focus: "The listener is either still waiting, or the charge has been answered.",
        next: "Continue: the hinge →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "A fridge report. The milk has been located. Reading complete.", ok: false, say: "The words are finished. The accusation is still in the room. A location does not answer a charge." },
            { t: "A defense. “I didn’t drink it. Look.”", ok: true, say: "The words did not change. The problem in the room did. The note answers the charge, so the listener is not waiting for a dairy update." },
            { t: "A symbol of emotional cold. The milk is the relationship.", ok: false, say: "Nothing in those words can carry that subject. The situation may choose among moves the words can bear. It cannot invent a new subject." }
          ]
        }],
        name: { title: "The move", body: "A message is a move someone made: who is speaking, to whom, and what problem they are answering. The dictionary finishes a different job." }
      },
      {
        tag: "GROWTH · 02",
        title: "What is holding the words together?",
        intro: "Take the kitchen away. The people are gone. Only the line is left.",
        bridgeTitle: "Why this had to grow",
        bridge: "The note worked because you could see the room. A bare line has no brother and no morning. If you invent a situation until the line feels meaningful, you have decorated it. The move has to be rebuilt from how the words hold each other.",
        anchor: "A pile of known words is not yet a move.",
        eyebrow: "PLAY 02 · THE HINGE",
        playTitle: "Tap the word that does the linking",
        playLead: "First find the word that only puts two events in order. Then find the word that claims a reason.",
        focus: "“After” does not apply for the job of “because.”",
        next: "Continue: where the voice stands →",
        tasks: [
          {
            kind: "mark",
            label: "Task A",
            prompt: "Which one word orders the events without claiming a cause?",
            words: ["She", "closed", "the", "door", "quietly", "after", "he", "asked."],
            expect: [5],
            okSay: "“After” places his asking earlier and her closing later. It does not say the asking made her do it.",
            hint: "The event is the closing. “Quietly” only hangs on how. The order word is still the small one."
          },
          {
            kind: "mark",
            label: "Task B",
            prompt: "Same people, same door. Now which word claims a reason?",
            words: ["She", "closed", "the", "door", "quietly", "because", "he", "asked."],
            expect: [5],
            okSay: "“Because” takes the stronger job. She closed it for him, not merely after him.",
            hint: "Look for the word that would be a lie if the asking had nothing to do with the closing."
          }
        ],
        name: { title: "Sequence (顺序) and cause and effect (因果)", body: "An order is not a cause. If you cannot point at the word that claims a reason, you have a guess standing next to an order." }
      },
      {
        tag: "GROWTH · 03",
        title: "Someone is standing in the sentence",
        intro: "The hinge can stay the same while the meaning moves.",
        bridgeTitle: "Why this had to grow",
        bridge: "“She closed the door after he asked” and “I closed the door after he asked” are the same relation. They are not the same meaning. One of them is standing inside the person who shut the door.",
        anchor: "Could this voice know that?",
        eyebrow: "PLAY 03 · THE WALL",
        playTitle: "What can this side of the door know?",
        playLead: "The telling is from the hall: “The door closed. I was still holding the question I had not asked.”",
        focus: "A pronoun is a hint. The wall is the test.",
        next: "Continue: make a reading that can lose →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Which of these can this voice actually know?",
            options: [
              { t: "She wanted the quiet.", ok: false, say: "Wanting is on the other side of the wood. The latch did not report it. This voice would be guessing." },
              { t: "I had not asked yet.", ok: true, say: "The unasked question is in this speaker’s hands. That is on their side of the door." },
              { t: "What the door itself wanted.", ok: false, say: "The door has a latch, not a motive. You gave a thing a mind the sentence does not have." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "A different telling: “She closed the door. She did not know he was still outside.” What does that “she” allow?",
            options: [
              { t: "This voice knows everyone’s reasons, because it is not “I.”", ok: false, say: "Standing outside a person is not the same as seeing through the wall. This voice just admitted a limit." },
              { t: "This voice follows her knowledge, and it cannot claim what she does not know.", ok: true, say: "The pronoun changed. The test did not. Could this voice know that? Here, it tells you it could not." }
            ]
          }
        ],
        name: { title: "Point of view (视角)", body: "First person (第一人称) usually stands inside one person. Third person (第三人称) can still be locked to one person’s knowledge. The useful test is the wall, not the pronoun list." }
      },
      {
        tag: "GROWTH · 04",
        title: "A reading has to be able to lose",
        intro: "Two readings can respect the same wall.",
        bridgeTitle: "Why this had to grow",
        bridge: "From the hall, “the meaning is the unfinished question” and “a nosy person got what they deserved” can both stay on the legal side of the wall. A position does not choose. Until a reading can lose, you have picked a favorite.",
        anchor: "Point at the piece. Then name what would kill the claim.",
        eyebrow: "PLAY 04 · THE PIECE THAT HOLDS",
        playTitle: "Which claim survives the cups?",
        playLead: "She filled one cup. She left the other empty and said, “Yours, when you want it.”",
        focus: "A claim that cannot say what would defeat it is not answerable to the text.",
        next: "Continue: when a step becomes a verdict →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Which claim is the text holding up?",
            options: [
              { t: "She forgot the second cup.", ok: false, say: "She looks at the empty cup and calls it his. Forgetting does not make a speech." },
              { t: "She is leaving the next move with him.", ok: true, say: "“When you want it” puts the next move on him. That piece can hold the claim. Now see what would kill it." },
              { t: "She is refusing him the drink.", ok: false, say: "Naming the cup as his and tying it to his wanting is the opposite of a refusal." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Your claim is that she leaves the choice with him. Which next line makes that claim fail?",
            options: [
              { t: "“Don’t you dare drink it.”", ok: true, say: "That line takes the next move away from him. The choice reading has to be given up." },
              { t: "She nudges the empty cup an inch toward him.", ok: false, say: "The cup is still his to take. Your reading survives this line. Pick the one that kills it." }
            ]
          }
        ],
        name: { title: "Evidence (依据)", body: "The piece you point at is evidence. What the text states can hold a step past it, and the step is allowed only while that piece still holds. A reading without a way to lose is a preference." }
      },
      {
        tag: "GROWTH · 05",
        title: "A step can become a verdict",
        intro: "Pointing is not the same as judging the person.",
        bridgeTitle: "Why this had to grow",
        bridge: "From “he shut the door after she asked, and he would not look at her,” it is easy to walk to “he is a coward.” The door is in the text. The verdict is a sentence about the person the text never made.",
        anchor: "Being written down does not turn a judgment into a fact.",
        eyebrow: "PLAY 05 · FACT OR VERDICT",
        playTitle: "What is actually stated?",
        playLead: "Keep the event. Refuse the promotion.",
        focus: "A reported opinion is still a report.",
        next: "Finish this trail",
        share: {
          kicker: "PAST THE WORDS",
          title: "You read past the words.",
          text: "The shutting was in the sentence. The verdict was not."
        },
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "“He shut the door after she asked. He is a coward.” What can you point at?",
            options: [
              { t: "Both are facts. They are written in the text.", ok: false, say: "Being written is not the test. A text is allowed to contain a judgment. Containing it does not make the judgment a fact." },
              { t: "The shutting is stated. “Coward” is a judgment the events have not earned.", ok: true, say: "You can point at the door. You cannot point at a settled trait. The step was promoted into a verdict." },
              { t: "Both are opinions, because the past is always uncertain.", ok: false, say: "An event can be offered as settled. Refusing every past sentence makes the difference useless." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "“She said the bridge was ugly. The bridge opened in 1920.” What is the text itself claiming?",
            options: [
              { t: "The text claims the bridge is ugly.", ok: false, say: "It claims that she said so. Her opinion stays inside the report. The text has not adopted it." },
              { t: "It claims she said that, and it claims a year a record could check.", ok: true, say: "The year is offered as checkable. The ugliness remains hers. A reported opinion is not yet the text’s own claim." }
            ]
          }
        ],
        name: { title: "Fact (事实), inference (推断), opinion (意见)", body: "A fact is offered as settled. An inference is a step past it that can still lose. An opinion is a judgment of worth or character. Stating it, or reporting that someone holds it, does not promote it into a fact." }
      }
    ]
  },
  {
    seed: "What happens when a word shows up in a job its ordinary meaning cannot do?",
    endTitle: "A loan still has to survive the next sentence.",
    findings: [
      ["01", "The loan", "When the ordinary job cannot happen, a familiar experience is borrowed. Simile (明喻) announces it with like or as. Metaphor (隐喻) does not. Personification (拟人) is the same test."],
      ["02", "Size", "Hyperbole (夸张) fails by amount, not by kind. Shrink it. If the job remains, it was size."],
      ["03", "The unit", "A metaphor phrase (隐喻短语) is a convention. Unpack it only when the text wakes the picture."],
      ["04", "The gap", "Irony (反讽) is a clash the text spends: words against the situation, or an aim against the result."]
    ],
    nextSeed: "You can do this to a sentence you stop on. What happens when the line will not hold still?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The ordinary job cannot happen",
        intro: "Fact and verdict do not help a sentence whose event is impossible.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The clock ate the afternoon.” You can point at it. You can refuse to call the clock a coward. The event still cannot happen. Something in the sentence is doing a job that is not its ordinary job.",
        anchor: "Try the ordinary job first. Borrow only when it fails.",
        eyebrow: "PLAY 01 · ON LOAN",
        playTitle: "What is “ate” doing?",
        playLead: "The next sentence is: she looked up, and the light on the table was already thin.",
        focus: "A handsome substitution still has to survive the next sentence.",
        next: "Continue: when only the size is impossible →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "Keep it ordinary. Clocks get hungry.", ok: false, say: "No clock eats, at any size. The ordinary job cannot happen, so it cannot be the reading you keep." },
            { t: "“Ate” is borrowed from eating. The afternoon went in pieces while she was not watching. The thin light still fits.", ok: true, say: "The clock is still a clock. The light changed. The borrowed job survives: time passed while she was elsewhere." },
            { t: "She smashed the clock.", ok: false, say: "Nothing says the clock broke. The light changed. That reading brought a different event." }
          ]
        }],
        name: { title: "Simile (明喻) and metaphor (隐喻)", body: "If the sentence announces the loan with like or as, the borrowing is labeled. If it simply seats the strange word in the job, you have to notice the impossibility yourself. A thing doing a human action — the clock ate — is the same mechanism. Lists sometimes file that case as personification (拟人). The test does not change." }
      },
      {
        tag: "GROWTH · 02",
        title: "The size is the part that cannot happen",
        intro: "Not every strange word is a new kind of event.",
        bridgeTitle: "Why this had to grow",
        bridge: "“She had a mountain of rice and still finished before dark.” Treat “mountain” as stone and altitude, and the next clause is a plate. Shrink it to “more than a usual serving” and the job remains. The clock could not be saved that way.",
        anchor: "If a smaller amount keeps the job, the excess was the point.",
        eyebrow: "PLAY 02 · SHRINK IT",
        playTitle: "Does shrinking save the sentence?",
        playLead: "Two sentences. Only one breaks by size.",
        focus: "Kind and size are different failures.",
        next: "Continue: when the phrase is already a unit →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "“She had a mountain of rice and still finished before dark.”",
            options: [
              { t: "She was outdoors, on stone.", ok: false, say: "The next beat is a plate and an evening. A real mountain has left the sentence." },
              { t: "More rice than a usual plate. The amount is inflated so you feel it.", ok: true, say: "Shrink it and the job remains: too much rice, finished anyway." },
              { t: "Same break as the clock. Rice cannot be eaten.", ok: false, say: "Rice can be eaten. The kind of act is ordinary. Only the amount is wild." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "“The clock ate the afternoon.” Can you shrink this one into an ordinary event?",
            options: [
              { t: "Yes. Make the afternoon shorter and a clock can eat it.", ok: false, say: "No shorter afternoon makes a clock an eater. Size is not the break." },
              { t: "No. At every size, clocks do not eat.", ok: true, say: "If no honest size makes the action possible, you do not have a size-loan. You are back to a loan of kind." }
            ]
          }
        ],
        name: { title: "Hyperbole (夸张)", body: "The ordinary kind of act can happen, and only the amount will not. It still has to survive the next sentence. A mountain with a slope and a sunrise is a place, not a joke." }
      },
      {
        tag: "GROWTH · 03",
        title: "Some phrases are already units",
        intro: "Do not invent a poem the phrase is not having.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Get to the heart of the problem” does not shrink into a smaller heart, and it does not invite anatomy. The size test and the fresh-loan test both over-read it. Some borrowings froze into units people use without seeing the picture.",
        anchor: "Leave the unit alone unless the text wakes the picture.",
        eyebrow: "PLAY 03 · ASLEEP OR AWAKE",
        playTitle: "Unpack it, or leave it?",
        playLead: "A unit is a convention. You learn it. You do not derive why the language picked a heart.",
        focus: "The following lines decide whether the picture is awake.",
        next: "Continue: when the words and the room pull apart →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "“Get to the heart of the problem before you rewrite the ending.”",
            options: [
              { t: "Unpack the anatomy. The problem has an organ.", ok: false, say: "Nothing in the sentence uses a body. You invented the picture." },
              { t: "Keep the unit. It means the part that matters.", ok: true, say: "The phrase is asleep. There is no picture to recover until the text draws one." },
              { t: "It is hyperbole. The heart is unusually large.", ok: false, say: "Shrinking it does not leave a smaller version of the same claim. Size is not the job." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "“She had a mountain of work. She packed a rope and started at the south ridge.”",
            options: [
              { t: "Still just the unit “a lot of work.”", ok: false, say: "A rope and a ridge spend the picture as a picture. The unit has been woken." },
              { t: "The text woke the picture. The work is being treated as a mountain you could climb.", ok: true, say: "Unpack when later lines spend the original image. Not before." }
            ]
          }
        ],
        name: { title: "Metaphor phrase (隐喻短语)", body: "A frozen loan that ordinary speech cashes as one piece is learned as a unit. Do not force a story about why the phrase exists. The only reasoning is the boundary: asleep until the text wakes it." }
      },
      {
        tag: "GROWTH · 04",
        title: "The words and the situation pull apart",
        intro: "A sincere report and a clash are different objects.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Lovely weather,” he said, and shut the window on the rain. The words are ordinary, the size is not wild, and there is no frozen picture to unpack. What he said and what is so do not match, and the sentence uses that mismatch.",
        anchor: "Point at both sides of the gap, or you do not have one.",
        eyebrow: "PLAY 04 · THE GAP",
        playTitle: "Is the clash actually on the page?",
        playLead: "A suspicion that people sometimes joke is not yet a gap the text has spent.",
        focus: "If the next act agrees with the words, do not invent a trick.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "“Lovely weather,” he said, and shut the window on the rain.",
            options: [
              { t: "He likes the rain. Believe the adjective.", ok: false, say: "He shuts the window on it. The adjective and the act pull apart." },
              { t: "The words say pleasant. The rain and the window say it is not. The meaning is that gap.", ok: true, say: "He is not reporting the weather. The clash is the point." },
              { t: "“Lovely” is a dead phrase and means nothing.", ok: false, say: "It means the opposite of the room, on purpose. Empty is the wrong reading." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "“Perfect,” she said, and asked for a second bowl.",
            options: [
              { t: "There must be a gap. Praise is often a joke.", ok: false, say: "A possible joke is not a clash the text has spent. Her second bowl agrees with the praise." },
              { t: "No gap. The next act agrees with the words.", ok: true, say: "Irony has to be in the text’s clash, not in your suspicion." }
            ]
          }
        ],
        name: { title: "Irony (反讽)", body: "One shape: the words and the situation disagree. Another: the aim and the result disagree. If you cannot point at the clash, you have a sincere sentence and a suspicion." }
      }
    ]
  },
  {
    seed: "You can do this to a sentence you stop on. What happens when the line will not hold still?",
    endTitle: "A pace counts only while the checks still fire.",
    findings: [
      ["01", "The surviving check", "Fluency (流畅) is the job of the line still being there after the words move. Accuracy (准确) is catching that job. Rate (语速) is whatever speed still catches it."],
      ["02", "The lift", "Punctuation (标点) marks the turn. Expression (语调) makes it audible, out loud or inwardly. Oral reading (朗读) and silent reading (默读) are the same score."]
    ],
    nextSeed: "All of that assumes the paragraph is made of events in a row. What if “then” would be a lie?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The checks have to survive the pace",
        intro: "Time spent is not care. Speed is not the goal.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can take “Lovely weather” apart if it sits still. A paragraph does not sit still. One reader finishes fast and can still say what the gap is. Another takes longer and comes away with “a man and the weather.”",
        anchor: "After the line has moved, can you still say the job it did?",
        eyebrow: "PLAY 01 · AFTER IT MOVES",
        playTitle: "Who actually kept the reading?",
        playLead: "Ada finishes quickly and can state the gap. Bo takes longer and reports “a man, weather.”",
        focus: "The clock is only a clue. The checks are the test.",
        next: "Continue: the marks and the weight →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Who kept the reading alive?",
            options: [
              { t: "Only Bo. Care lives in taking longer.", ok: false, say: "Bo lost the gap and kept the topic. Time spent is not the check." },
              { t: "Ada, because speed is the point.", ok: false, say: "Speed is not the point. Ada happened to keep the gap. Another fast reader might not." },
              { t: "Whoever can still say what the gap was, at the pace it took them.", ok: true, say: "The checks survived the movement. That is the whole question." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Bo speeds up and now reports only “a window.”",
            options: [
              { t: "He is fluent now, because he is faster than before.", ok: false, say: "He dropped even the job. Faster, and the checks died." },
              { t: "That pace is too fast for him on this line. The rate that counts is the one that still catches the gap.", ok: true, say: "Rate is personal to the checks. There is no universal number hiding in the definition." }
            ]
          }
        ],
        name: { title: "Fluency (流畅), accuracy (准确), rate (语速)", body: "Fluency is the checks you already have staying awake while the words move. Accuracy is catching the job, not pronouncing every syllable. The appropriate rate is the fastest pace at which you still catch it, and no faster." }
      },
      {
        tag: "GROWTH · 02",
        title: "Every word was given the same weight",
        intro: "A listener can hear a list even when you caught the meaning.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can catch the gap and still say every word alike. Out loud, the act disappears. Silently, the inner voice does the same if nothing lifts. The marks on the page were instructions for where the voice turns, and they were treated as decoration.",
        anchor: "A period ends a move. A question mark makes it ask. Stress marks the word that works.",
        eyebrow: "PLAY 02 · WHERE THE VOICE TURNS",
        playTitle: "What did the mark change?",
        playLead: "The words can stay. The move can change.",
        focus: "Equal weight is a way of stressing nothing.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Which line is asking, not reporting?",
            options: [
              { t: "She left.", ok: false, say: "The period ends the move. The leaving is offered as done." },
              { t: "She left?", ok: true, say: "The mark turned a report into a question. The words did not have to change." },
              { t: "She left, and the lamp stayed on.", ok: false, say: "The comma keeps you inside one move, and the second clause adds an event. It does not ask." }
            ]
          },
          {
            kind: "mark",
            label: "Task B",
            prompt: "Read “Shut the window on the rain” aloud in your head. Tap the word that has to take the weight, or the act disappears.",
            words: ["Shut", "the", "window", "on", "the", "rain."],
            expect: [0],
            okSay: "“Shut” is the act. Hit that, and a listener can hear the job. The rain is the topic, not the lift.",
            hint: "A function word like “the” cannot carry the act. The thing acted on is not the act."
          }
        ],
        name: { title: "Punctuation (标点) and expression (语调)", body: "Punctuation marks the hinges and the turns. Expression is using those marks. Oral reading (朗读) lets a listener test you. Silent reading (默读) is the same score, heard by you. Pace without this is a metronome. This without the checks is theater." }
      }
    ]
  },
  {
    seed: "All of that assumes the paragraph is made of events in a row. What if “then” would be a lie?",
    endTitle: "A paragraph has a job, and not every noun is doing it.",
    findings: [
      ["01", "Qualities", "Description (描写) hangs qualities. If “then” is a lie, it is not a sequence."],
      ["02", "What it is", "Exposition (说明) tells what something is or how it works. It can be wrong and still be an explanation."],
      ["03", "The split", "Compare-contrast (比较对照) keeps two subjects and one hinge of likeness or difference."],
      ["04", "The response", "Problem-solution (问题与解决) is a trouble and what meets it. A failed response still counts. A cause does not."],
      ["05", "The doer", "Narrative (记叙) is someone doing things in an order. A character (人物) or setting (背景) earns the name when deleting it breaks the chain."]
    ],
    nextSeed: "You can name the job. What if two aims still fit the same events?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "“Then” would be a lie",
        intro: "Not every group of details is a sequence wearing a disguise.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The hall was cold, the lamp was out, and the coat still held her shape.” Your order-tool wants a clock. Put “then” between the cold and the lamp and you have invented time.",
        anchor: "If “then” is dishonest, you are not in a sequence.",
        eyebrow: "PLAY 01 · THE THEN TEST",
        playTitle: "What is this sentence for?",
        playLead: "The hall was cold, the lamp was out, and the coat still held her shape.",
        focus: "A quality can be true and still not be an event.",
        next: "Continue: when nobody is in the scene →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "A sequence: cold, then the lamp, then the coat.", ok: false, say: "“Then” is a lie here. The three qualities are in the room together." },
            { t: "Hanging qualities on the hall so you can stand in it.", ok: true, say: "No event takes a next turn. The job is the picture of the place." },
            { t: "A cause: the cold put the lamp out.", ok: false, say: "No word claims that cause. You supplied it because it would make sense." }
          ]
        }],
        name: { title: "Description (描写)", body: "The name files the “then” test. It does not mean “has adjectives.” An event can carry adjectives and still be an event." }
      },
      {
        tag: "GROWTH · 02",
        title: "The job is to say what a thing is",
        intro: "No hall. No one to stand in it.",
        bridgeTitle: "Why this had to grow",
        bridge: "“A hinge is a small metal piece with two leaves, and it lets a door swing.” “Then” is still a lie, and there is also no scene. The sentence tells you what the thing is and what it is for.",
        anchor: "The parts should hold the “what.” If a character walks in, the job has changed.",
        eyebrow: "PLAY 02 · WHAT IT IS",
        playTitle: "Which next sentence stays inside the job?",
        playLead: "A hinge is a small metal piece with two leaves, and it lets a door swing.",
        focus: "An explanation can be false and still be an explanation.",
        next: "Continue: when one account erases a split →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "She oiled it, then shut the door on him.", ok: false, say: "A person and an event have started. The job is no longer a what-it-is." },
            { t: "One leaf is screwed to the frame, and the other to the door.", ok: true, say: "That part holds the same account. You are still being told what a hinge is." },
            { t: "The hall was cold and the lamp was out.", ok: false, say: "That is a picture of a room. It does not hold the account of the hinge." }
          ]
        }],
        name: { title: "Exposition (说明)", body: "Writing whose job is to explain what something is, how it works, or how to think about it. The name is not a compliment. Check whether the parts hold the claim, not whether you like it." }
      },
      {
        tag: "GROWTH · 03",
        title: "One account erased a split",
        intro: "Two subjects are the point. Merging them is the failure.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Oak keeps a room’s heat in. Pine lets the room breathe.” Explain only oak and the pine vanishes. Explain “wood” and the split vanishes. The paragraph exists so the two will not collapse.",
        anchor: "Name both subjects, and say whether the hinge is likeness or difference.",
        eyebrow: "PLAY 03 · TWO SUBJECTS",
        playTitle: "What is the hinge?",
        playLead: "Oak keeps a room’s heat in. Pine lets the room breathe.",
        focus: "“Then” is still a lie. This is not oak happening first.",
        next: "Continue: a trouble, and what meets it →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "A sequence. Oak, then pine, in time.", ok: false, say: "Nothing happened next. The jobs are being set side by side." },
            { t: "A difference: what each wood does with heat and air.", ok: true, say: "Two subjects, one difference. That is the paragraph’s whole work." },
            { t: "One explanation: wood is useful in houses.", ok: false, say: "That merge is what the split refuses. The paragraph is not about wood in general." }
          ]
        }],
        name: { title: "Compare-contrast (比较对照)", body: "Keep the two subjects and say the hinge out loud: alike in this, or different in that. A single-subject explanation will quietly delete one side." }
      },
      {
        tag: "GROWTH · 04",
        title: "A trouble, and what meets it",
        intro: "A why can sit there with nobody doing anything about it.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can say how oak and pine differ. “The room would not hold heat, so they hung an oak door” is not that difference, and it is not only a cause. Someone meets a trouble. The meeting can fail and still be a meeting.",
        anchor: "“Because” answers why. The response answers what was done about it.",
        eyebrow: "PLAY 04 · THE RESPONSE",
        playTitle: "Which line has a response, not only a cause?",
        playLead: "Do not upgrade “solution” into “victory.”",
        focus: "Point at the trouble. Point at what meets it.",
        next: "Continue: someone does the things →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "The room was cold because the door was pine.", ok: false, say: "A why, and nobody meets it. That is a cause, and you already know that hinge." },
            { t: "The room would not hold heat, so they hung an oak door.", ok: true, say: "A trouble, and a response. You do not need the room to warm up before the job counts." },
            { t: "Oak keeps heat better than pine.", ok: false, say: "Two subjects, a difference, no trouble being met." }
          ]
        }],
        name: { title: "Problem-solution (问题与解决)", body: "Trouble plus what meets it, including a meeting that fails. Keep it off the cause hinge." }
      },
      {
        tag: "GROWTH · 05",
        title: "Someone does the things",
        intro: "The early door sentences still needed a name that separates them from these other jobs.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can now tell an event-chain from a definition, a comparison, or a list of qualities. What you cannot yet do is say whether the person and the place are doing work or sitting there as paint. Remove the doer and the closing has nobody. Remove a spare detail and the closing remains.",
        anchor: "Delete it. If the event breaks, it was working.",
        eyebrow: "PLAY 05 · DELETE IT",
        playTitle: "What is load-bearing?",
        playLead: "She closed the door quietly after he asked.",
        focus: "A noun is not yet a character. A place-word is not yet a setting.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Delete “she.” What happens to the event?",
            options: [
              { t: "Nothing important. The door can close itself in the sentence.", ok: false, say: "Without a doer the closing has nobody to perform it. The chain breaks." },
              { t: "The event-chain breaks. The closing has no one to do it.", ok: true, say: "The person is working. That is what makes a character here, not an adjective glued on from outside." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Delete “quietly.” What remains?",
            options: [
              { t: "The closing still happens, after the asking.", ok: true, say: "The detail was hanging on the event. It was not holding the chain. Paint can be true and still not be the structure." },
              { t: "The whole sentence becomes impossible.", ok: false, say: "Quiet is manner, not the doer and not the order. The chain survives the cut." }
            ]
          }
        ],
        name: { title: "Narrative (记叙)", body: "An event-chain — someone doing things in an order the text claims — is narrative, and that shape is its narrative structure (叙事结构). A character (人物) or a setting (背景) earns the name when deletion breaks the chain." }
      }
    ]
  },
  {
    seed: "You can name the job. What if two aims still fit the same events?",
    endTitle: "Shape, clock, and the sentence the turn will pay.",
    findings: [
      ["01", "The payment", "Author’s purpose (作者意图) is the aim the lines keep paying for. It can lose."],
      ["02", "Two orders", "A timeline (时间线) is the clock. Sequence (顺序) is the path of the page. They may disagree."],
      ["03", "The reach back", "A flashback (倒叙) is an earlier scene told after the present line has started. The present turn has to need it."],
      ["04", "The turn", "A complete plot (情节) is a shape: exposition (开端), rising action (发展), climax (高潮), falling action (回落), resolution (结局)."],
      ["05", "Narrower than the retelling", "The main idea (主旨) is the claim the parts hold. It is not a rule for living."],
      ["06", "How people work", "A theme (主题) is a sentence the turn pays. A single word is only a topic."]
    ],
    nextSeed: "The theme used her as a role. What if one adjective cannot hold both of her acts?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "What the lines keep paying for",
        intro: "The structure named the job-type. It did not name the aim.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The hall was cold. She stood with her hand on the door.” You can call it narrative. You cannot yet say whether it was built to make you feel the cold, to report an errand, or to get you to shut doors.",
        anchor: "Name the aim. Then find the line that would bankrupt it.",
        eyebrow: "PLAY 01 · THE PAYMENT",
        playTitle: "What do these lines refuse to leave?",
        playLead: "The hall was cold and the lamp was out. She stood with her hand on the door and did not turn it yet. Her coat still held yesterday’s shape.",
        focus: "A purpose with no line that could kill it is a wish.",
        next: "Continue: the dates are their own line →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "A push: you ought to shut doors in winter.", ok: false, say: "Nobody is addressed, and no instruction appears. You imported the push." },
            { t: "The feeling of a room someone has not left yet.", ok: true, say: "Cold, lamp, coat, the hand not yet turning. The lines spend themselves on that room." },
            { t: "An explanation of how lamps work.", ok: false, say: "The lamp is a quality in the room, not a what-it-is about lamps." }
          ]
        }],
        name: { title: "Author’s purpose (作者意图)", body: "The aim the lines keep paying for. Infer it, and make it able to lose. If a later line spends itself on a different aim, the one you named is over." }
      },
      {
        tag: "GROWTH · 02",
        title: "The dates are their own line",
        intro: "Page order is not the clock.",
        bridgeTitle: "Why this had to grow",
        bridge: "The purpose can be “to tell what happened,” and the page can still say Wednesday’s knock and then “three winters earlier.” Sequence files the sentences. The dates file a different order.",
        anchor: "List only the time-marks the text gives. Do not invent a year.",
        eyebrow: "PLAY 02 · THE CLOCK",
        playTitle: "Put the whens in clock order",
        playLead: "Ignore which sentence you would meet first. Earliest first.",
        focus: "“After” with no date is sequence, not a timeline.",
        next: "Continue: a later page tells an earlier scene →",
        tasks: [{
          kind: "order",
          prompt: "Earliest first.",
          items: [
            { id: "c", t: "Wednesday: the knock" },
            { id: "a", t: "Three winters earlier: the key stuck" },
            { id: "b", t: "Last spring: the lock was replaced" }
          ],
          correct: ["a", "b", "c"],
          okSay: "Winters, then spring, then Wednesday. That is the clock, not the page."
        }],
        name: { title: "Timeline (时间线)", body: "The dates or “earliers,” in clock order. Sequence is the order the telling claims as it moves. No time-mark, no timeline. When the two disagree, stop at the clash before you name it." }
      },
      {
        tag: "GROWTH · 03",
        title: "A later page tells an earlier scene",
        intro: "Throwing the early scene out is not the only honest move.",
        bridgeTitle: "Why this had to grow",
        bridge: "Wednesday’s knock is told first. The stuck key, three winters earlier, arrives second. Delete the early scene and the knock can lose the history that makes the key matter.",
        anchor: "Does the present turn need the scene, or is it a detour?",
        eyebrow: "PLAY 03 · THE REACH",
        playTitle: "Keep it only if the present uses it",
        playLead: "On Wednesday the key would not turn. Three winters earlier, she had forced the same key until the lock bent.",
        focus: "A memory-word is not automatically a scene.",
        next: "Continue: one event is the turn →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "What is the bent-lock scene doing in a telling that opened on Wednesday?",
            options: [
              { t: "A mistake. Delete it so the clock matches the page.", ok: false, say: "The page order is a choice. The clock still has the winter first. Deleting it is not required." },
              { t: "A reach back to an earlier scene, after the present line has started.", ok: true, say: "Present first on the page, earlier scene second. Now ask whether Wednesday needs it." },
              { t: "The present. Wednesday is a figure for winter.", ok: false, say: "The text gave you dates. Do not launder them into a figure." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "The bent lock is never mentioned again, and Wednesday’s door opens at once.",
            options: [
              { t: "Still essential. Every earlier scene matters.", ok: false, say: "The present turn did not use it. Importance is not automatic." },
              { t: "A detour. This present door does not need the old damage.", ok: true, say: "The test is need. Unused is unused, even if the dates were careful." }
            ]
          }
        ],
        name: { title: "Flashback (倒叙)", body: "A scene from earlier on the clock, told after the present line has started. The name does not make the scene good. The present turn either needs it or does not." }
      },
      {
        tag: "GROWTH · 04",
        title: "One event is the turn",
        intro: "“And then” makes every event weigh the same. They do not.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can order the knock, the silence, the opened door, the dead excuse, the breakfast. Sequence cannot say which event changes what is possible after it.",
        anchor: "Find the turn first. The other parts are the road to it and the road away.",
        eyebrow: "PLAY 04 · THE SHAPE",
        playTitle: "Put the shape in order",
        playLead: "From what lets the trouble exist, to what is left standing.",
        focus: "If the text stops before the turn, do not invent the ending.",
        next: "Continue: the retelling is too big →",
        tasks: [{
          kind: "order",
          prompt: "Start, then pressure, then the turn, then the cost, then what remains.",
          items: [
            { id: "c", t: "The turn: she opens the door and says the thing she had refused to say." },
            { id: "e", t: "What is left: they eat without the excuse between them." },
            { id: "a", t: "What lets it start: he is in the hall because of the unanswered note." },
            { id: "d", t: "The cost: the old excuse will not work again." },
            { id: "b", t: "The trouble hardens: he knocks a second time, and she stays silent." }
          ],
          correct: ["a", "b", "c", "d", "e"],
          okSay: "Start, pressure, turn, cost, what remains. One shape, not five equal events."
        }],
        name: { title: "Plot (情节)", body: "What lets the trouble exist is the exposition (开端). The hardening is rising action (发展). The turn is the climax (高潮). The cost is falling action (回落). What is left standing is the resolution (结局). Five names, one machine. If the turn never happens, the shape is unfinished. Do not glue a moral on to fake it." }
      },
      {
        tag: "GROWTH · 05",
        title: "The retelling is bigger than the point",
        intro: "Remembering every part is not yet saying what they hold.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can walk the shape. Ask what it is mostly about, and repeating all five parts only proves you remember them. The claim has to be narrower. It is also not yet a rule for how to live.",
        anchor: "The claim needs the turn, and it does not preach.",
        eyebrow: "PLAY 05 · THE HELD CLAIM",
        playTitle: "Which sentence is the main idea?",
        playLead: "She opens the door, says the thing, and the old excuse cannot be used again.",
        focus: "Too small is a detail. Too large is a sermon.",
        next: "Continue: a sentence about how people work →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "The lamp was out.", ok: false, say: "A detail. Remove it and the turn still happens. It is not what the parts are holding." },
            { t: "She answers him, and the excuse does not survive the answer.", ok: true, say: "Remove the turn and this claim collapses. It does not tell you how to live in general." },
            { t: "People should always open doors to the truth.", ok: false, say: "That is a rule for living. The telling did not have to settle “always.”" }
          ]
        }],
        name: { title: "Main idea (主旨)", body: "The claim the parts are actually holding. In a narrative it needs the turn. In an explanation it is the what-it-is the parts support. Narrower than a retelling. Smaller than a rule for living." }
      },
      {
        tag: "GROWTH · 06",
        title: "A sentence about how people work",
        intro: "Two readers can share the main idea and still split.",
        bridgeTitle: "Why this had to grow",
        bridge: "“She answers, and the excuse dies” can be the main idea. One reader says the story presses that trust starts when the excuse is dropped. Another says it presses that silence is the real kindness. The main idea cannot choose.",
        anchor: "A theme is a sentence the turn pays. A word is a topic.",
        eyebrow: "PLAY 06 · WHAT THE TURN PAYS",
        playTitle: "Which sentence can this turn pay?",
        playLead: "She opens the door, says the thing, and they eat in the same room. The excuse is dead.",
        focus: "Change the turn and you must rebuild the sentence.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Which sentence does this turn pay?",
            options: [
              { t: "Trust.", ok: false, say: "A word. You have not said what the story claims about it." },
              { t: "The excuse had to be dropped before they could stay in the same room.", ok: true, say: "A sentence about how these people work, paid by the opened door and the dead excuse." },
              { t: "Silence is the real kindness.", ok: false, say: "The turn is speech, not silence. That sentence loses." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "The text stops with her hand on the unopened door, excuse still in her mouth.",
            options: [
              { t: "The same theme. Themes travel.", ok: false, say: "The turn that paid it never happens. A portable theme is a slogan." },
              { t: "That sentence no longer holds. This ending does not drop the excuse.", ok: true, say: "Change the turn and the sentence has to be rebuilt. That is the test working." }
            ]
          }
        ],
        name: { title: "Theme (主题)", body: "A sentence about how people or the world work, which this turn actually pays. You may dislike it. Disliking it is not a reason to replace it with a nicer one the lines do not pay." }
      }
    ]
  },
  {
    seed: "The theme used her as a role. What if one adjective cannot hold both of her acts?",
    endTitle: "A person, a thought, a world’s rules, a record, an air.",
    findings: [
      ["01", "Both acts", "Characterization (人物塑造) keeps acts that will not fit one adjective. A layer (性格层次) is a motive the text pays under more than one act. The protagonist (主角) pays the cost. A secondary character (次要人物) supplies pressure."],
      ["02", "Unheard", "Interior monologue (内心独白) is wording the room does not receive. It can still be false."],
      ["03", "The room’s rules", "Fantasy (幻想) is what the other details treat as normal. Reality (现实) obeys ordinary cause. A metaphor does not change the room’s rules."],
      ["04", "Which contest", "Historical fact (史实) can lose to a record. Legend (传说) is a story a place keeps. Historical fiction (历史小说) borrows the record and invents the rooms."],
      ["05", "The air", "Atmosphere (氛围) changes the pressure without changing the plot facts."]
    ],
    nextSeed: "An early detail looked idle. What if the ending cannot stand without it?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "One adjective cannot hold both acts",
        intro: "“Honest” dies on the lie. “Liar” dies on the truth.",
        bridgeTitle: "Why this had to grow",
        bridge: "The theme needed “someone who drops an excuse.” Then she tells a neighbor he was never there, so the neighbor will not come in. One label cannot keep both acts. And the neighbor is not the one who pays.",
        anchor: "List the acts before you pick the adjective.",
        eyebrow: "PLAY 01 · BOTH ACTS",
        playTitle: "What do the two acts support?",
        playLead: "She tells him the truth at the door. An hour later she tells a neighbor he was never there, so the neighbor will not come in.",
        focus: "The one who pays the cost is the one the turn belongs to.",
        next: "Continue: the room did not hear the line →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Which reading keeps both acts?",
            options: [
              { t: "She is honest. The lie was small enough to ignore.", ok: false, say: "An adjective that needs you to ignore an act has already lost." },
              { t: "She is a liar. The truth at the door did not count.", ok: false, say: "The truth is an act too. The same cheat, in the other direction." },
              { t: "Truth in the room, a cover outside it, so he will not be walked in on.", ok: true, say: "One motive the text pays, under two acts. Both acts stay. That is a layer, not a slogan." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Who does the turn belong to?",
            options: [
              { t: "The neighbor. He is the surprise.", ok: false, say: "Surprise is not the test. Delete him and you lose the pressure, not the person who has to live with the cover." },
              { t: "Her. The cost of the truth and the cost of the cover both land on her.", ok: true, say: "The turn belongs to the one who pays. He applies pressure. That can matter and still be secondary." }
            ]
          }
        ],
        name: { title: "Characterization (人物塑造)", body: "Layers of character (性格层次) are what you have when one paid motive runs under acts that refuse a single adjective. The protagonist (主角) is the one the cost lands on. A secondary character (次要人物) supplies pressure or help; delete them and the turn can still belong to someone else." }
      },
      {
        tag: "GROWTH · 02",
        title: "The room did not hear the line",
        intro: "Speech expects an answer. This line does not get one.",
        bridgeTitle: "Why this had to grow",
        bridge: "You built her from what she did and said. Then a line sits on the page and the neighbor goes on about the weather, because the line was never said aloud.",
        anchor: "Could anyone in the room have heard it?",
        eyebrow: "PLAY 02 · UNHEARD",
        playTitle: "What is that sentence?",
        playLead: "The neighbor talked about the rain. I could tell him and still keep the door, she thought, and said only, “Awful rain.”",
        focus: "Unspoken is not the same as true.",
        next: "Continue: the world obeys the impossible thing →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "What is “I could tell him and still keep the door”?",
            options: [
              { t: "Dialogue. He is rude not to answer.", ok: false, say: "He goes on about the rain. The scene treats the line as unheard." },
              { t: "Thought. It is on the page and not in the room.", ok: true, say: "No one answers it because no one received it." },
              { t: "The narrator deciding she is brave.", ok: false, say: "The wording is hers. A narrator’s verdict would not be in her mouth." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "The thought says she can keep the door. She then tells him everything, and he walks in.",
            options: [
              { t: "The thought stays a fact. Thoughts are true.", ok: false, say: "The later act kills the prediction. Unspoken is not accurate by default." },
              { t: "The thought is disproved, and it remains evidence of what she hoped.", ok: true, say: "Keep the thought. Let the act defeat it. That is still information about her, not about the door." }
            ]
          }
        ],
        name: { title: "Interior monologue (内心独白)", body: "Unspoken wording the room does not receive. It lets you hear a layer action had to imply. It does not promote the thought into a fact about the world." }
      },
      {
        tag: "GROWTH · 03",
        title: "The world obeys the impossible thing",
        intro: "A loan expects the next sentence to return you to ordinary cause.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The door told me to leave” can be a loan: she felt pushed. Then the neighbor thanks the door, and nobody is surprised. The room is treating speech as how doors work.",
        anchor: "What do the other details treat as normal?",
        eyebrow: "PLAY 03 · THE ROOM’S RULES",
        playTitle: "Figure, or rule of this world?",
        playLead: "The door said, “Not tonight.” The neighbor thanked it and went downstairs.",
        focus: "A switch back to ordinary cause has to be marked, or you will mis-file the stretch.",
        next: "Continue: both texts claim the past →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "What is the speaking door?",
            options: [
              { t: "A metaphor for guilt. Translate it back.", ok: false, say: "The neighbor answers it and is not translating. The room is obeying the speaking." },
              { t: "A rule of this text’s world. Read inside it.", ok: true, say: "What the room treats as normal is the rule. Do not cash it into a mood." },
              { t: "A fact about your kitchen door, too.", ok: false, say: "The rule belongs to the text that obeys it, not to the room you are sitting in." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Next paragraph: she wakes, the door is wood, and the neighbor is knocking in the ordinary way.",
            options: [
              { t: "Still the world’s rule. Waking changes nothing.", ok: false, say: "The text switched. Ordinary cause returned, and it marked the return." },
              { t: "A ruled stretch that ended. The waking is the switch back.", ok: true, say: "Keep the fantastic rule inside its stretch and ordinary cause after the switch." }
            ]
          }
        ],
        name: { title: "Fantasy (幻想) and reality (现实)", body: "Fantasy, for that stretch, is a world whose details obey events ordinary cause would refuse. Reality here means the text is obeying ordinary cause. A metaphor does not change what the other characters treat as normal. That is how you tell them apart." }
      },
      {
        tag: "GROWTH · 04",
        title: "Both texts claim the past",
        intro: "A bell and a date are not in the same contest.",
        bridgeTitle: "Why this had to grow",
        bridge: "One flood text gives 1927, the west bridge, and a mark on a wall. Another says the town still tells of a bell under the water. The bell tempts the fantasy test. The date tempts you to call everything a record, or to throw the bell out.",
        anchor: "Ask which contest the text entered.",
        eyebrow: "PLAY 04 · THE CONTEST",
        playTitle: "What is the bell story for?",
        playLead: "The town still says a bell rang under the water and the children followed it.",
        focus: "Age does not turn a kept story into a measurement.",
        next: "Continue: the same events, a different air →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "Someone cites the bell as the height of the 1927 flood.",
            options: [
              { t: "Fair. An old story is a record.", ok: false, say: "Age does not change the contest. The bell was not offered as a mark a wall could contradict." },
              { t: "The contests were merged. A kept story is being asked to do a record’s job.", ok: true, say: "You can value the story and still refuse it as the height on the wall." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "“In 1927, with the bridge closed, a mother told her son the bell story so he would sleep.” What is mixed?",
            options: [
              { t: "Nothing. If the year is real, the kitchen speech is real.", ok: false, say: "The year and the bridge can be checked. The speech at the table is built in the gap." },
              { t: "The frame can be checked. The conversation is invented inside it.", ok: true, say: "Piece by piece. One label for the whole page would blur the two contests." }
            ]
          }
        ],
        name: { title: "Fact (史实), legend (传说), historical fiction (历史小说)", body: "What a record could contradict is historical fact. What a people keep telling, in that contest and not the record’s, is legend. A narrative that keeps the checkable frame and invents the rooms is historical fiction. The pieces keep their own contests." }
      },
      {
        tag: "GROWTH · 05",
        title: "The same events, a different air",
        intro: "The summary’s facts can survive a cut that the pressure does not.",
        bridgeTitle: "Why this had to grow",
        bridge: "Same year, same bridge, same closing. One page reports it and moves on. Another stays with the unlit kitchen, the tea skinning over, the boy awake. Delete the tea and only one of them loses its pressure.",
        anchor: "Air is not yet a theme. It is feeling-work.",
        eyebrow: "PLAY 05 · WHAT THE PRESSURE MISSES",
        playTitle: "What do the tea and the dark add?",
        playLead: "In 1927 the west bridge closed. In the kitchen the tea skinned over. The boy stayed awake in the dark.",
        focus: "A measurement is not atmosphere. A feeling-detail is.",
        next: "Finish this trail",
        tasks: [{
          kind: "choice",
          options: [
            { t: "New plot facts. The flood itself is different.", ok: false, say: "The bridge still closes in the same year. The summary’s facts survive." },
            { t: "Feeling-work. The same closing sits heavier.", ok: true, say: "Delete the tea and the dark and the facts remain. The pressure does not." },
            { t: "A theme about modern loneliness.", ok: false, say: "You skipped a step. The air is not yet a sentence about how people work." }
          ]
        }],
        name: { title: "Atmosphere (氛围)", body: "Setting details that change the pressure without changing the plot facts. Paint fails the other way: delete it and the pressure stays. Do not promote the air into a theme until a turn spends it." }
      }
    ]
  },
  {
    seed: "An early detail looked idle. What if the ending cannot stand without it?",
    endTitle: "A plant, a fair puzzle, one lesson, a second story.",
    findings: [
      ["01", "Waiting", "Foreshadowing (伏笔) is an early detail a later turn spends. Suspicion on page one does not earn the name."],
      ["02", "Withheld", "A mystery (推理小说) hides a cause, pays you in clues first, and lets a contradictory clue kill a guess."],
      ["03", "One fault", "A fable (寓言) walks one human fault on simple figures and states a lesson that matches."],
      ["04", "The second line", "Allegory (讽喻) is a surface story whose parts keep matching a second line. One metaphor is not enough."]
    ],
    nextSeed: "A line break can do work a period does not. What is that stop for, when there is no drumbeat?",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "A detail is waiting",
        intro: "Idle early is not the same as useless.",
        bridgeTitle: "Why this had to grow",
        bridge: "A blue ribbon in the boy’s pocket looks like unused air. The ending matches it to a coat. Delete it as paint and the match has nothing to hold.",
        anchor: "From the turn, delete the early detail. If the hinge breaks, it was planted.",
        eyebrow: "PLAY 01 · FROM THE ENDING",
        playTitle: "What is the ribbon?",
        playLead: "Early: a blue ribbon in the pocket, never used. Late: the rescuer knows the coat because of that ribbon.",
        focus: "No later need, no plant.",
        next: "Continue: the cause is withheld on purpose →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "The ending uses the ribbon. What was it?",
            options: [
              { t: "Atmosphere only. Pocket-color, deletable.", ok: false, say: "Delete it and the coat has nothing to match. The ending’s hinge breaks." },
              { t: "A detail whose job arrives when the coat is matched.", ok: true, say: "Idle early, load-bearing late. That is the shape." },
              { t: "The climax, moved to page one.", ok: false, say: "The turn is the match, not the pocket. The pocket waits for the match." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "The ribbon is never used. A torn sleeve, described early and used throughout, identifies the coat.",
            options: [
              { t: "The ribbon is still foreshadowing, because it was early and specific.", ok: false, say: "The ending did not spend it. Specific and early is not enough." },
              { t: "The ribbon is unused. The sleeve was working the whole time, so it was not waiting.", ok: true, say: "A plant is earned by the later hinge, not by a mood of suspicion." }
            ]
          }
        ],
        name: { title: "Foreshadowing (伏笔)", body: "An early detail that looks idle until a later turn spends it. The test is deletion from the ending." }
      },
      {
        tag: "GROWTH · 02",
        title: "The cause is withheld on purpose",
        intro: "Preference is not a solution.",
        bridgeTitle: "Why this had to grow",
        bridge: "The ribbon’s plant is in place, and the text still will not say who carried it. Two people could have. You prefer the quieter one. Foreshadowing does not tell you how to spend the clues.",
        anchor: "A clue that contradicts your person kills the person.",
        eyebrow: "PLAY 02 · THE CLUE THAT KILLS",
        playTitle: "Who can still be the carrier?",
        playLead: "The ribbon belongs to the boy. Mud on the stairs matches his sister’s shoes. He was on the far bank the whole hour.",
        focus: "A solution that needs a fact never on the page has not solved it.",
        next: "Continue: animals do one human fault →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "The boy. The ribbon is his, and ribbons matter.", ok: false, say: "The far bank kills him for that hour. Ownership was the tempting clue." },
            { t: "The sister. His alibi removes him, and the mud fits her.", ok: true, say: "The tempting clue loses to the clue that contradicts. That is the discipline." },
            { t: "A stranger the text has not mentioned. More interesting.", ok: false, say: "A person the page never made available is you writing a sequel." }
          ]
        }],
        name: { title: "Mystery (推理小说)", body: "A narrative that withholds a cause, puts the clues on the page before the solution, and lets a contradictory clue kill a guess. A tempting wrong trail is part of the form. A solution from outside the clues cheats it." }
      },
      {
        tag: "GROWTH · 03",
        title: "Animals do one human fault",
        intro: "The last line is the load. The animals are the carrier.",
        bridgeTitle: "Why this had to grow",
        bridge: "A fox praises a crow’s voice until she sings and drops the cheese. The last line says: people who live on praise lose what they were holding. A mystery’s clues are not the point. A report on birds is the wrong contest.",
        anchor: "One fault, matched by the events. Do not add layers the form is not paying for.",
        eyebrow: "PLAY 03 · THE STATED LESSON",
        playTitle: "What is this text for?",
        playLead: "The fox eats the cheese. The last line names the fault.",
        focus: "A moral that the events do not perform is a caption, not a lesson.",
        next: "Continue: a second story keeps matching →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "A fair mystery about who stole the cheese.", ok: false, say: "The cause is shown as it happens. Nothing is withheld. The last line is a lesson." },
            { t: "One human fault, praise-hunger, carried by animals and stated at the end.", ok: true, say: "The events do that fault once. The last line matches. The fox is not a case study." },
            { t: "A report: crows drop food when they vocalize.", ok: false, say: "The text is not claiming bird facts. You graded the fox in biology." }
          ]
        }],
        name: { title: "Fable (寓言)", body: "A short narrative that walks one human fault on simple figures, and states or unavoidably presses one lesson that matches the events. Adding guilt, a cub, and a backstory leaves the form. You have started a different text." }
      },
      {
        tag: "GROWTH · 04",
        title: "A second story keeps matching",
        intro: "There is no last line to carry it.",
        bridgeTitle: "Why this had to grow",
        bridge: "A traveler’s true name is refused at a gate. A useful name lets him in. Later the friend who knew the true name does not recognize him. The matches do not stop, and nobody prints the moral.",
        anchor: "Three matches, or it is not sustained. The surface still has to work as a surface.",
        eyebrow: "PLAY 04 · THE MATCHES",
        playTitle: "What is running under the gate?",
        playLead: "Do not add a line the telling never pays.",
        focus: "A second story you cannot match from the text is a topic you brought.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "What do you have?",
            options: [
              { t: "A fable about travel safety, even without a last line.", ok: false, say: "Travel safety is not what the names keep matching." },
              { t: "A surface about a gate, and a second line about the name a life will accept.", ok: true, say: "True name refused, useful name admitted, friend lost. The matches continue." },
              { t: "A mystery about who built the gate.", ok: false, say: "The cause of the gate is not the puzzle. The correspondences are the point." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "You decide the gate is also the national budget. Money is never mentioned.",
            options: [
              { t: "Fair. Second stories may be about whatever you care about.", ok: false, say: "A second line you cannot match from the text is a topic you brought." },
              { t: "The matches are not on the page. That line was not paid.", ok: true, say: "Zero mentions of money is zero matches. The second story has to lose." }
            ]
          }
        ],
        name: { title: "Allegory (讽喻)", body: "A surface story with a second line of meaning running through sustained matches. Longer than a metaphor. Less willing to print a fable’s last line. The second line still has to lose when the matches are not there." }
      }
    ]
  },
  {
    seed: "A line break can do work a period does not. What is that stop for, when there is no drumbeat?",
    endTitle: "The line is made. Then you can use the job.",
    findings: [
      ["01", "The chosen stop", "Free verse (自由诗) uses a line break as a stop. If moving the break would not move the pressure, it is not a choice."],
      ["02", "The box", "A limerick (五行打油诗) is a conventional five-line box. Learn the box. Judge the snap."],
      ["03", "The hand", "Author’s style (作者风格) is a pattern of choices the plot did not require."],
      ["04", "The set", "Genre (体裁) is what a kind of text is allowed to do, and what counts as cheating that set."],
      ["05", "Using it", "You can build a hinge, not only find one. Recall points. Inference (推断) steps. Interpretation (解释) asks what sentence about living the turn pays."]
    ],
    nextSeed: "A page can be asked to do two jobs at once without cheating either permission. That question is not opened yet.",
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The break is a chosen stop",
        intro: "Short is not the test. A changed pressure is.",
        bridgeTitle: "Why this had to grow",
        bridge: "Run “his true name is refused” as a paragraph and the refusal hurries into the next clause. Break after “refused,” and the refusal gets a silence the punctuation did not spend. Nothing is rhyming. No drumbeat is holding it.",
        anchor: "If any break would do, none of them is a choice.",
        eyebrow: "PLAY 01 · THE BREAK",
        playTitle: "What does the break add?",
        playLead: "his true name / is refused",
        focus: "A mechanical count is not a choice about meaning.",
        next: "Continue: a box built for a snap →",
        tasks: [
          {
            kind: "choice",
            label: "Task A",
            prompt: "The line breaks after “refused.”",
            options: [
              { t: "Nothing. It is the same sentence either way.", ok: false, say: "In a block, the refusal runs onward. The break makes you stop on it." },
              { t: "A stop the punctuation had not spent. The refusal gets its own silence.", ok: true, say: "That silence is the line’s job." },
              { t: "A rhyme. It is a poem because the line is short.", ok: false, say: "Nothing here rhymes. Short is not the test." }
            ]
          },
          {
            kind: "choice",
            label: "Task B",
            prompt: "Every line breaks after exactly eight letters, including in the middle of “refused.”",
            options: [
              { t: "Still free choices, because they are breaks.", ok: false, say: "A count is in charge. The turn is an accident of the count." },
              { t: "A counting rule, not a stop chosen for the pressure.", ok: true, say: "If you may not move the break to the word that matters, the break is not doing the job." }
            ]
          }
        ],
        name: { title: "Free verse (自由诗)", body: "Verse that does not keep a set drumbeat or a rhyme scheme, and that uses the line break as a chosen stop. The test is whether moving the break would move the pressure." }
      },
      {
        tag: "GROWTH · 02",
        title: "A box built for a snap",
        intro: "The bounce is a rule you learn. The last line still has to earn its place.",
        bridgeTitle: "Why this had to grow",
        bridge: "Another piece has a bounce you could tap, a rhyme that returns, and a last line that should snap. Read every break as a private choice and you miss the contract. The box is arbitrary, the way a game’s rules are arbitrary. Do not invent a story about why the bounce had to be this one.",
        anchor: "Five lines. The longer rhyme returns at the end. The middle pair is shorter. The last line turns.",
        eyebrow: "PLAY 02 · THE SNAP",
        playTitle: "Which last line earns it?",
        playLead: "Setup: a cook swore the soup needed nothing at all.",
        focus: "Rhyme without a turn is an empty box.",
        next: "Continue: the plot does not choose the sentences →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "And the guests all agreed, and that was all.", ok: false, say: "Agreement repeats the cook’s claim. The box may rhyme. The snap did not use the setup." },
            { t: "Then the salt walked out, and the guests ate the wall.", ok: true, say: "The claim “nothing at all” is overturned. The last line spends the setup." },
            { t: "Soup, soup, soup, soup, soup.", ok: false, say: "No box, no turn. Repetition is not a snap." }
          ]
        }],
        name: { title: "Limerick (五行打油诗)", body: "A five-line box: the first, second, and fifth share a longer rhyme; the third and fourth are shorter and rhyme with each other. Learn the box directly. The part you judge is whether the last line turns the setup." }
      },
      {
        tag: "GROWTH · 03",
        title: "The plot does not choose the sentences",
        intro: "Same gate. Same theme. Different hands.",
        bridgeTitle: "Why this had to grow",
        bridge: "One telling uses short blows. Another will not land a sentence without “perhaps.” You can match the plot and the theme and still know a different hand is writing. The plot did not require “perhaps.”",
        anchor: "Three choices the facts did not force, and how they push.",
        eyebrow: "PLAY 03 · THE HAND",
        playTitle: "What is free, relative to the plot?",
        playLead: "Perhaps he gave, perhaps, the useful name, and perhaps the gate, in its way, allowed him. The other telling: “He gave the useful name. The gate opened. He did not look back.”",
        focus: "Style is not a grade. It is a push.",
        next: "Continue: the refusals are permissions →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "The gate. Both tellings had to include it.", ok: false, say: "The gate is plot. Shared events are not the fingerprint." },
            { t: "The hedging “perhaps,” against the other hand’s short blows.", ok: true, say: "The plot allows a plain “He was turned away.” The hedge is a repeated choice, and it pushes differently from the blows." },
            { t: "The theme. A theme is always a style.", ok: false, say: "The theme can stay while the sentences change. That is how you see the hand." }
          ]
        }],
        name: { title: "Author’s style (作者风格)", body: "The pattern of choices the plot, the theme, and the record did not require: sentence length, whether a feeling is named, a word that keeps returning. You describe it by how those choices push, not by whether you like them." }
      },
      {
        tag: "GROWTH · 04",
        title: "The refusals are permissions",
        intro: "Each kind of text is allowed a different set of jobs.",
        bridgeTitle: "Why this had to grow",
        bridge: "A mystery may hide. A fable may spend itself on one stated lesson. A report may not give a door a speech. A free-verse line may break where a paragraph would not. A limerick must snap inside a box. These refusals are not random weather.",
        anchor: "If you cannot say what would count as cheating, you do not yet know the kind.",
        eyebrow: "PLAY 04 · THE SET",
        playTitle: "Which rule broke?",
        playLead: "A text withholds the cause, then solves it with a stranger who was never hinted.",
        focus: "Genre tells you which failure it is.",
        next: "Continue: build the hinge yourself →",
        tasks: [{
          kind: "choice",
          options: [
            { t: "The fable rule. It needed a last-line moral.", ok: false, say: "It was not doing a fable’s job. Judge it by the set it entered." },
            { t: "The mystery rule. A fair solution has to be buildable from clues already on the page.", ok: true, say: "Withholding is allowed. A cause from outside the clues is the cheat." },
            { t: "No rule. Endings may introduce whatever they like.", ok: false, say: "Then the middle’s clues were decoration. The set exists so that is not allowed." }
          ]
        }],
        name: { title: "Genre (体裁)", body: "The set of jobs a kind of text may do, and the moves that cheat that set. A scene of only speech, with no narrator managing the wall, is another set: a play. Knowing the set does not write the sentences, and it does not guarantee a theme. It tells you which test applies." }
      },
      {
        tag: "GROWTH · 05",
        title: "Build the hinge. Name the question.",
        intro: "Finding a job and making one are the same knowledge, used in opposite directions.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can name a permission and still not produce the hinge. And “what” can mean three different questions: what the text states, what follows beyond it, and what sentence about living the turn will pay.",
        anchor: "Change one word and the job changes. A question’s bin is part of the answer.",
        eyebrow: "PLAY 05 · YOUR HINGE",
        playTitle: "Make the sentence do the job you chose",
        playLead: "The pieces are fixed. The hinge is your choice. Then sort the question.",
        focus: "Recall points. A step past that can lose. A life-sentence is a different ask.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "Task A · build an order, not a cause",
            prompt: "The dog sat ____ the bell rang. You were asked for order only.",
            options: [
              { t: "because", ok: false, say: "“Because” claims a reason. The job you were given was order. The feedback changed because the hinge changed." },
              { t: "after", ok: true, say: "“After” keeps an order and does not say the bell made the dog sit. You built the hinge, not only found one." }
            ]
          },
          {
            kind: "choice",
            label: "Task B · what kind of question is this?",
            prompt: "Text: In 1927 the west bridge closed. Mara told the bell story so her brother would sleep. When he asked what she believed, she said she did not know, and opened the door. Question: what sentence about comfort and truth does that turn pay?",
            options: [
              { t: "Recall. The year is on the page, so any question is recall.", ok: false, say: "The year would be recall. This question does not ask for the year. It asks for a sentence about living." },
              { t: "Inference only. One step past a single clause.", ok: false, say: "A step such as “she answered him” is an inference (推断). This question asks what the turn is willing to say about comfort and truth, which is larger." },
              { t: "Interpretation. It asks for the sentence the turn pays, and that sentence can lose.", ok: true, say: "Pointing will not finish it. A theme-sized sentence might, and it still has to be able to lose to the turn." }
            ]
          }
        ],
        name: { title: "Recall, inference (推断), interpretation (解释)", body: "A recall question is answered by pointing at what the text states. An inference steps past that and can lose. An interpretation asks for the sentence about living that the turn pays. Writing or building inside a named structure is the same knowledge used the other way: you make the hinge the job required." }
      }
    ]
  }
];

const state = {
  phase: "home",
  trail: 0,
  step: 0,
  unlocked: 0,
  inProgress: false,
  choice: {},
  marks: {},
  order: {},
  ok: {}
};

function key(task) {
  return state.trail + "." + state.step + "." + task;
}
function esc(value) {
  return String(value).replace(/[&<>]/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch];
  });
}
function button(label, action, extra) {
  const disabled = extra && extra.disabled;
  const cls = extra && extra.cls ? extra.cls : "button";
  return '<button class="' + cls + '" data-action="' + action + '"' + (disabled ? " disabled" : "") + ">" + esc(label) + "</button>";
}
function save() {
  try {
    sessionStorage.setItem("ptw-v1", JSON.stringify(state));
  } catch (err) { /* session storage is optional */ }
}
function load() {
  try {
    const raw = sessionStorage.getItem("ptw-v1");
    if (!raw) return;
    const data = JSON.parse(raw);
    ["phase", "trail", "step", "unlocked", "inProgress", "choice", "marks", "order", "ok"].forEach(function (name) {
      if (data[name] !== undefined) state[name] = data[name];
    });
  } catch (err) { /* ignore a bad save */ }
}
function taskSolved(index) {
  return !!state.ok[key(index)];
}
function allSolved(step) {
  return step.tasks.every(function (_, index) { return taskSolved(index); });
}
function visibleCount(step) {
  let count = 1;
  for (let i = 0; i < step.tasks.length - 1; i += 1) {
    if (taskSolved(i)) count += 1;
    else break;
  }
  return count;
}

function choiceHtml(task, index) {
  const picked = state.choice[key(index)];
  const options = task.options.map(function (opt, n) {
    let cls = "choice";
    if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
    return '<button class="' + cls + '" data-choice="' + index + '" data-opt="' + n + '">' + esc(opt.t) + "</button>";
  }).join("");
  let feedback = "Choose one. The response will be about that choice.";
  let bad = false;
  if (picked !== undefined) {
    feedback = task.options[picked].say;
    bad = !task.options[picked].ok;
  }
  return '<div class="task-block"><div class="task-label">' + esc(task.label || "Your move") + '</div>' +
    (task.prompt ? '<p class="task-prompt">' + esc(task.prompt) + "</p>" : "") +
    '<div class="choice-list">' + options + "</div>" +
    '<div class="feedback' + (bad ? " bad" : "") + '">' + esc(feedback) + "</div></div>";
}
function markHtml(task, index) {
  const selected = new Set(state.marks[key(index)] || []);
  const chips = task.words.map(function (word, n) {
    return '<button class="word-chip' + (selected.has(n) ? " selected" : "") + '" data-mark="' + index + '" data-i="' + n + '">' + esc(word) + "</button>";
  }).join("");
  const feedback = state.ok[key(index)]
    ? task.okSay
    : (state.choice["f" + key(index)] || "Tap the words that do this job, then check. You can change the taps and check again.");
  const bad = !state.ok[key(index)] && !!state.choice["f" + key(index)];
  return '<div class="task-block"><div class="task-label">' + esc(task.label || "Mark") + '</div><p class="task-prompt">' + esc(task.prompt) + "</p>" +
    (task.quote ? '<div class="quote">' + esc(task.quote) + "</div>" : "") +
    '<div class="sentence-builder">' + chips + "</div>" +
    '<button class="button secondary" data-action="check-mark" data-task="' + index + '">Check this marking</button>' +
    '<div class="feedback' + (bad ? " bad" : "") + '" data-check="' + index + '">' + esc(feedback) + "</div></div>";
}
function orderHtml(task, index) {
  if (!state.order[key(index)]) state.order[key(index)] = task.items.map(function (item) { return item.id; });
  const order = state.order[key(index)];
  const rows = order.map(function (id, n) {
    const item = task.items.filter(function (candidate) { return candidate.id === id; })[0];
    return '<div class="order-row"><p>' + esc(item.t) + '</p><div class="pair">' +
      '<button class="button secondary" data-action="up" data-task="' + index + '" data-i="' + n + '"' + (n === 0 ? " disabled" : "") + ">Up</button>" +
      '<button class="button secondary" data-action="down" data-task="' + index + '" data-i="' + n + '"' + (n === order.length - 1 ? " disabled" : "") + ">Down</button>" +
      "</div></div>";
  }).join("");
  const feedback = state.ok[key(index)]
    ? task.okSay
    : (state.choice["f" + key(index)] || "Move the lines, then check. A wrong slot will be named.");
  const bad = !state.ok[key(index)] && !!state.choice["f" + key(index)];
  return '<div class="task-block"><div class="task-label">' + esc(task.label || "Order") + '</div><p class="task-prompt">' + esc(task.prompt) + "</p>" +
    '<div class="order-list">' + rows + "</div>" +
    '<button class="button secondary" data-action="check-order" data-task="' + index + '">Check this order</button>' +
    '<div class="feedback' + (bad ? " bad" : "") + '">' + esc(feedback) + "</div></div>";
}
function taskHtml(task, index) {
  if (task.kind === "mark") return markHtml(task, index);
  if (task.kind === "order") return orderHtml(task, index);
  return choiceHtml(task, index);
}
function playCard(step) {
  const count = visibleCount(step);
  let body = '<div class="play-card"><div class="eyebrow">' + esc(step.eyebrow) + "</div><h3>" + esc(step.playTitle) + "</h3><p>" + esc(step.playLead) + "</p>";
  for (let i = 0; i < count; i += 1) body += taskHtml(step.tasks[i], i);
  if (allSolved(step)) {
    body += '<div class="reveal-note"><strong>' + esc(step.name.title) + "</strong><p>" + esc(step.name.body) + "</p></div>";
    if (step.share) {
      body += '<div class="share-card"><div class="eyebrow">' + esc(step.share.kicker) + "</div><h3>" + esc(step.share.title) + "</h3><p>" + esc(step.share.text) + "</p></div>" +
        '<div class="share-actions">' + button("Copy this line", "share", { cls: "button secondary" }) + "</div>";
    }
  }
  const last = state.step === trails[state.trail].steps.length - 1;
  body += '<div class="next-row"><span class="muted">' + esc(step.focus) + "</span>" +
    button(last ? "Finish this trail" : step.next, last ? "finish" : "next", { disabled: !allSolved(step) }) +
    "</div></div>";
  return body;
}
function lesson() {
  const trail = trails[state.trail];
  const step = trail.steps[state.step];
  const dots = trail.steps.map(function (_, i) {
    return '<span class="' + (i <= state.step ? "on" : "") + '"></span>';
  }).join("");
  return '<section class="chapter"><div class="chapter-top"><div><div class="step-kicker">' + esc(step.tag) + "</div><h2>" + esc(step.title) + '</h2><p class="chapter-intro">' + esc(step.intro) + '</p></div><div class="eyebrow">' +
    String(state.step + 1).padStart(2, "0") + " / " + String(trail.steps.length).padStart(2, "0") + "</div></div>" +
    '<div class="progress" aria-label="Steps in this trail">' + dots + '</div><div class="lesson-grid"><aside class="thought-card"><div class="eyebrow">' +
    (state.step === 0 ? "THE STARTING POINT" : "WHY THIS HAD TO GROW") + "</div><h3>" + esc(step.bridgeTitle) + "</h3><p>" + esc(step.bridge) +
    '</p><div class="quote">' + esc(step.anchor) + '</div><p class="muted">Settle this distinction before the next one is allowed in.</p></aside>' +
    playCard(step) + "</div></section>";
}
function map() {
  const trail = trails[state.trail];
  const last = state.trail === trails.length - 1;
  const steps = trail.findings.map(function (row) {
    return '<div class="result-step"><span>' + esc(row[0]) + "</span><div><strong>" + esc(row[1]) + "</strong><p>" + esc(row[2]) + "</p></div></div>";
  }).join("");
  return '<section class="chapter"><div class="eyebrow">TRAIL CLOSED</div><h2>' + esc(trail.endTitle) + '</h2><p class="chapter-intro">You did not collect a list in advance. Each name showed up after a distinction you had already made.</p><div class="result-card">' +
    steps + '</div><div class="next-seed"><div class="eyebrow">' + (last ? "THE NEXT SEED · NOT OPENED" : "THE NEXT SEED") + "</div><h3>" + esc(trail.nextSeed) + "</h3><p>" +
    (last ? "That question stays shut. The trails you closed are enough to use." : "The next trail opens on that question only. It does not preview the names.") +
    '</p></div><div class="hero-actions">' +
    (last ? "" : button("Open the next trail →", "open-next")) +
    button("Walk this trail again", "restart", { cls: "button secondary" }) +
    "</div></section>";
}
function home() {
  const done = state.unlocked >= trails.length;
  const seed = done ? trails[trails.length - 1].nextSeed : trails[state.unlocked].seed;
  const lead = state.inProgress
    ? "You are in the middle of a trail. Continue, and the next step stays locked until this distinction holds."
    : "One question at a time. You act on a line. The page answers that action. The name arrives after the distinction, not before it.";
  return '<section class="hero"><div><div class="eyebrow">PAST THE WORDS</div><h1>Don’t start with the term.<br><em>Start with the line.</em></h1><p class="subtitle" lang="zh">「读过字以后」</p><p class="hero-copy">' +
    esc(lead) + '</p><p class="seed-line">' + esc(seed) + '</p><div class="hero-actions">' +
    (done && !state.inProgress ? '<span class="muted">The trails are closed. The last seed stays shut.</span>' : button(state.inProgress ? "Continue this trail →" : "Begin this trail →", "begin")) +
    "</div></div><div class=\"hero-art\"><div class=\"chip-float\">The milk is in the fridge.</div><div class=\"chip-float\">after, or because?</div><div class=\"chip-float\">from this side of the door</div></div></section>" +
    '<section class="reflection"><div class="eyebrow">HOW A STEP WORKS</div><h3>Act. Hear what that action did. Only then take the name.</h3><p>Each trail is one closed path. The next question is hinted when you finish, and not taught early. Nothing here is a tour of labels.</p></section>';
}
function render() {
  save();
  if (state.phase === "map") app.innerHTML = map();
  else if (state.phase === "play") app.innerHTML = lesson();
  else app.innerHTML = home();
  window.scrollTo(0, 0);
}
function clearTrail(index) {
  const prefix = index + ".";
  ["choice", "marks", "order", "ok"].forEach(function (bucket) {
    Object.keys(state[bucket]).forEach(function (id) {
      if (id.startsWith(prefix) || id.startsWith("f" + prefix)) delete state[bucket][id];
    });
  });
}
document.addEventListener("click", function (event) {
  const go = event.target.closest("[data-go]");
  if (go && go.dataset.go === "home") {
    event.preventDefault();
    state.phase = "home";
    render();
    return;
  }
  const target = event.target.closest("button");
  if (!target || !app.contains(target)) return;
  const action = target.dataset.action;
  if (action === "begin") {
    if (!state.inProgress) {
      state.trail = Math.min(state.unlocked, trails.length - 1);
      state.step = 0;
      clearTrail(state.trail);
      state.inProgress = true;
    }
    state.phase = "play";
    render();
    return;
  }
  if (action === "next") {
    const step = trails[state.trail].steps[state.step];
    if (!allSolved(step)) return;
    state.step += 1;
    render();
    return;
  }
  if (action === "finish") {
    const step = trails[state.trail].steps[state.step];
    if (!allSolved(step)) return;
    state.inProgress = false;
    state.unlocked = Math.max(state.unlocked, state.trail + 1);
    state.phase = "map";
    render();
    return;
  }
  if (action === "open-next") {
    if (state.trail + 1 >= trails.length) return;
    state.trail += 1;
    state.step = 0;
    state.inProgress = true;
    state.phase = "play";
    clearTrail(state.trail);
    render();
    return;
  }
  if (action === "restart") {
    clearTrail(state.trail);
    state.step = 0;
    state.inProgress = true;
    state.phase = "play";
    render();
    return;
  }
  if (target.dataset.choice !== undefined) {
    const task = Number(target.dataset.choice);
    const opt = Number(target.dataset.opt);
    const spec = trails[state.trail].steps[state.step].tasks[task];
    state.choice[key(task)] = opt;
    state.ok[key(task)] = !!spec.options[opt].ok;
    render();
    return;
  }
  if (target.dataset.mark !== undefined) {
    const task = Number(target.dataset.mark);
    const i = Number(target.dataset.i);
    const id = key(task);
    const marks = new Set(state.marks[id] || []);
    if (marks.has(i)) marks.delete(i);
    else marks.add(i);
    state.marks[id] = Array.from(marks);
    state.ok[id] = false;
    delete state.choice["f" + id];
    render();
    return;
  }
  if (action === "check-mark") {
    const step = trails[state.trail].steps[state.step];
    const taskIndex = Number(target.dataset.task);
    const task = step.tasks[taskIndex];
    const id = key(taskIndex);
    const selected = state.marks[id] || [];
    const missing = task.expect.filter(function (n) { return selected.indexOf(n) === -1; });
    const extra = selected.filter(function (n) { return task.expect.indexOf(n) === -1; });
    if (!missing.length && !extra.length && selected.length) {
      state.ok[id] = true;
      delete state.choice["f" + id];
    } else {
      state.ok[id] = false;
      const bits = [];
      if (missing.length) bits.push("Missing: " + missing.map(function (n) { return task.words[n]; }).join(", ") + ".");
      if (extra.length) bits.push("Extra: " + extra.map(function (n) { return task.words[n]; }).join(", ") + ".");
      if (!selected.length) bits.push("Nothing is marked yet.");
      bits.push(task.hint);
      state.choice["f" + id] = bits.join(" ");
    }
    render();
    return;
  }
  if (action === "up" || action === "down") {
    const task = Number(target.dataset.task);
    const i = Number(target.dataset.i);
    const id = key(task);
    const order = state.order[id].slice();
    const j = action === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= order.length) return;
    const swap = order[i];
    order[i] = order[j];
    order[j] = swap;
    state.order[id] = order;
    state.ok[id] = false;
    delete state.choice["f" + id];
    render();
    return;
  }
  if (action === "check-order") {
    const step = trails[state.trail].steps[state.step];
    const taskIndex = Number(target.dataset.task);
    const task = step.tasks[taskIndex];
    const id = key(taskIndex);
    const order = state.order[id];
    let miss = -1;
    order.forEach(function (idNow, n) {
      if (miss === -1 && idNow !== task.correct[n]) miss = n;
    });
    if (miss === -1) {
      state.ok[id] = true;
      delete state.choice["f" + id];
    } else {
      state.ok[id] = false;
      const have = task.items.filter(function (item) { return item.id === order[miss]; })[0];
      const need = task.items.filter(function (item) { return item.id === task.correct[miss]; })[0];
      state.choice["f" + id] = "Slot " + (miss + 1) + " is still “" + have.t + "”. That slot needs “" + need.t + "”.";
    }
    render();
    return;
  }
  if (action === "share" && trails[state.trail].steps[state.step].share) {
    const card = trails[state.trail].steps[state.step].share;
    const text = card.title + "\n" + card.text + "\nPast the Words / 「读过字以后」\nhttps://liamamilin.github.io/past-the-words/";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { target.textContent = "Copied"; }).catch(function () { target.textContent = "Copy failed"; });
    } else target.textContent = "Screenshot the card";
  }
});
load();
render();
