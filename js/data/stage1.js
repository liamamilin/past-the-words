export const stage1 = {
  id: 1,
  title: "Past Decoding",
  zh: "读过字以后",
  summary: "You can recognize every word on the page and still miss what the line is actually doing.",
  lessons: [
    {
      id: "beyond-words",
      num: 1,
      title: "Knowing Every Word ≠ Reading the Move",
      question: "Why can you pronounce every word on a page and still walk away with the wrong message?",
      probe: {
        prompt: "You accuse your brother Cal of drinking the last of the milk. He leaves a note: “The milk is in the fridge.” What did his note actually DO?",
        options: [
          { text: "It gave a random kitchen location report.", ok: false, why: "The words are plain, yet you missed the problem in the room: he is answering your accusation!" },
          { text: "It defended himself — proving he didn't drink it.", ok: true, why: "Exact seed! Recognizing every word is only decoding; reading catches the move, the exact words, the groups, and the marks." }
        ]
      },
      tension: {
        already: "You can read familiar English words aloud without stumbling.",
        stuck: "Skipping one tiny word ('not'), chopping natural word groups, or ignoring a '?' flips the whole message.",
        growth: "Track four separate jobs every time you read: exact words, meaningful groups, punctuation signals, and the speaker's real move."
      },
      contrasts: [
        {
          kind: "bad",
          tag: "Tiny Skip, Opposite Meaning",
          sentence: "Page: “The milk is not in the fridge.”  →  Read: “The milk is in the fridge.”",
          note: "Sharing the same topic doesn't count — dropping one small word reverses the truth."
        },
        {
          kind: "good",
          tag: "Grouped by Meaning",
          sentence: "The old key  /  in the blue jar  /  is not yours.",
          note: "Grouping words that do one job lets the listener hold the idea effortlessly."
        }
      ],
      toy: {
        type: "lens",
        badge: "Meaning & Move Lens",
        title: "Watch One Line Flip Under Four Reading Checks",
        prompt: "Switch lenses to see how accuracy, grouping, punctuation, and situation each carry different information.",
        scenes: [
          {
            tab: "1. The Move",
            passage: "Cal was accused of finishing the milk. He wrote: “The milk is in the fridge.”",
            target: "The milk is in the fridge.",
            label: "Reading the Move",
            zh: "读懂话语意图",
            why: "Same plain words, but the situation turns a location sentence into a defense."
          },
          {
            tab: "2. Exact Words",
            passage: "The printed note actually says: “The milk is not in the fridge.”",
            target: "not",
            label: "Accuracy",
            zh: "准确度",
            why: "Accuracy means matching every printed word — skipping 'not' creates a different note."
          },
          {
            tab: "3. Natural Groups",
            passage: "She closed the door / quietly / after he asked.",
            targets: ["She closed the door", "after he asked"],
            label: "Phrasing",
            zh: "意群停顿",
            why: "Breaking between meaning units keeps 'after he asked' intact instead of chopping it into a word list."
          },
          {
            tab: "4. End Marks",
            passage: "She left.  vs.  She left?  vs.  Wait, Cal.",
            targets: ["She left?", "Wait, Cal."],
            label: "Punctuation Alertness",
            zh: "标点警觉",
            why: "The words stay identical, yet '?' turns a report into a question and ',' marks direct address."
          }
        ],
        probe: {
          prompt: "Which grouping keeps the meaning of “The old key in the blue jar is not yours” intact?",
          options: [
            { text: "The old / key in the / blue jar is not / yours.", ok: false, why: "Those cuts slice right through 'in the blue jar' and 'is not yours'." },
            { text: "The old key / in the blue jar / is not yours.", ok: true, why: "Each slice is one complete unit of meaning: the thing, where it is, and whose it isn't." }
          ]
        }
      },
      rule: "Reading past the words requires four distinct checks: accuracy (matching every printed word), phrasing (grouping words by meaning), punctuation alertness (letting marks signal stops, turns, and questions), and reading the communicative move in context.",
      anchor: "Four Checks: Match the words (Accuracy) → Group the units (Phrasing) → Obey the marks (Punctuation) → Catch the move.",
      terms: [
        { en: "accuracy", zh: "准确度", def: "Reading the exact words on the page without skipping, swapping, or adding." },
        { en: "phrasing", zh: "意群停顿", def: "Grouping words into natural units of meaning rather than a flat word list." },
        { en: "punctuation alertness", zh: "标点警觉", def: "Using periods, commas, and question marks to shape voice and meaning." }
      ],
      transfer: {
        prompt: "A reader reads “Priya did not take the last orange” smoothly as “Priya took the last orange.” What failed?",
        options: [
          { text: "Nothing — the voice sounded smooth and confident.", ok: false, why: "Smoothness cannot rescue a flipped meaning." },
          { text: "Accuracy — dropping 'not' turned the sentence into its opposite.", ok: true, why: "Exact words come first; missing 'not' fails accuracy even when the voice is smooth." },
          { text: "Phrasing — the sentence was too short to group.", ok: false, why: "The error is a missing word, not a bad pause." }
        ],
        repair: "Go back to Tab 2 ('Exact Words') in the lens lab above: accuracy compares spoken words against printed words one by one — small words like 'not' flip the whole truth."
      },
      recall: [
        {
          id: "rec-acc-vs-phrase",
          front: "A student reads every word correctly, pausing after every single word like a robot.",
          q: "Which check passed and which check failed?",
          back: "Accuracy (准确度) passed; Phrasing (意群) failed. Matching words is not the same as grouping meaning."
        }
      ]
    },
    {
      id: "voice-and-pace",
      num: 2,
      title: "Fluency, Sentence Stress & Reading Rate",
      question: "Why isn't the fastest reader automatically the best reader — and which word gets the voice stress?",
      probe: {
        prompt: "Read “Shut the window.” If someone is about to shut the DOOR by mistake, which word should your voice lean on?",
        options: [
          { text: "SHUT (the action)", ok: false, why: "They already know to shut something — leaning on 'SHUT' fits if they were about to OPEN it!" },
          { text: "WINDOW (the contrast)", ok: true, why: "Yes! Sentence stress isn't glued to one word — it moves onto whichever word carries the new contrast." }
        ]
      },
      tension: {
        already: "You can read exact words in natural phrases.",
        stuck: "People confuse 'reading fast' with fluency, or give every word flat, equal weight — and try to grade oral poise from a silent quiz.",
        growth: "Separate three scores: fluency (accurate + effortless + expressive), fitting rate (as fast as comprehension holds), and oral vs. silent evidence."
      },
      contrasts: [
        {
          kind: "good",
          tag: "True Fluency (All 3 Together)",
          sentence: "Accurate words  +  Effortless recognition  +  Meaningful voice",
          note: "Fluency frees your brain to think about meaning — yet comprehension still needs its own check."
        },
        {
          kind: "bad",
          tag: "Speed Trap",
          sentence: "20 seconds · 6 missed words · wrong answer",
          note: "A faster clock that drops accuracy or meaning is NOT progress."
        }
      ],
      toy: {
        type: "pace",
        title: "Drag the Speed Dial: Watch What Breaks at 300+ WPM",
        prompt: "Slide from 80 WPM (choppy word-by-word) through 160 WPM (grouped phrasing) up to 340 WPM (rushed) — notice which small words vanish!",
        words: [
          { text: "Nell" }, { text: "held" }, { text: "the" }, { text: "brass" }, { text: "key,", groupEnd: true },
          { text: "yet" }, { text: "she" }, { text: "did" }, { text: "not", fragile: true }, { text: "unlock" }, { text: "the" }, { text: "gate,", groupEnd: true },
          { text: "leaving" }, { text: "only", fragile: true }, { text: "a" }, { text: "folded" }, { text: "note" }, { text: "on" }, { text: "the" }, { text: "step." }
        ],
        probe: {
          prompt: "Ada reads at 290 WPM with a smooth voice, yet skips 'not' and reads 'winter' as 'window.' Is Ada reading fluently?",
          options: [
            { text: "Yes — high speed and smooth tone prove fluency.", ok: false, why: "A fast, smooth misreading fails accuracy, which is the foundation of fluency." },
            { text: "No — fluency requires accuracy, automaticity, and prosody together.", ok: true, why: "Right! Speed is never a win when accuracy or meaning drops." }
          ]
        }
      },
      rule: "Reading fluency combines accuracy (right words), automaticity (effortless recognition), and prosody (stress, pause, and expression matching meaning). Sentence stress highlights new information or contrast. Your best reading rate is as fast as you can read while BOTH accuracy and comprehension hold. Oral reading and silent reading provide different evidence.",
      anchor: "Fluency = Accurate + Effortless + Expressive. Rate is only a win if comprehension stays intact.",
      terms: [
        { en: "fluency", zh: "流畅度", def: "Accuracy + automaticity + prosody working together." },
        { en: "expression / sentence stress", zh: "语气与句子重读", def: "Placing vocal weight on the word carrying new information or contrast." },
        { en: "volume & poise", zh: "音量与镇定度", def: "Loud enough for the room without shouting, with steady delivery." },
        { en: "appropriate rate", zh: "合适语速", def: "Speed calibrated so accuracy and comprehension never drop." }
      ],
      transfer: {
        prompt: "Cal finishes a timed silent passage in half Nell's time, misses 5 words, and answers the meaning question wrong. What does his timer show?",
        options: [
          { text: "Cal has the better Grade 5 reading rate.", ok: false, why: "Speed without accuracy and meaning is not progress." },
          { text: "Cal is reading faster than his accuracy and comprehension can hold.", ok: true, why: "A reading rate is only useful beside accuracy and comprehension checks." },
          { text: "Cal has strong oral poise.", ok: false, why: "A silent timer gives zero evidence about oral poise." }
        ],
        repair: "Re-check the Speed Trap contrast: rate is a measurement, never a trophy by itself — whenever misses rise or comprehension drops, you have outrun your true usable rate."
      },
      recall: [
        {
          id: "rec-fluency-three",
          front: "What THREE ingredients make up real reading fluency (流畅度)?",
          q: "Name all three.",
          back: "1) Accuracy (准确) + 2) Automaticity (自动化认词) + 3) Prosody/Expression (韵律语气). Smoothly reading the wrong word is NOT fluency."
        }
      ]
    },
    {
      id: "words-in-context",
      num: 3,
      title: "Words in Context — And When Context Refuses to Choose",
      question: "How do you pick the right meaning of a word you already know — and know when to say 'not settled yet'?",
      probe: {
        prompt: "Read the whole sentence: “Nell went to the bank.” Can you tell whether she went to a river or a money building?",
        options: [
          { text: "Yes — 'bank' usually means a money building.", ok: false, why: "That's a guess from habit, not evidence from this sentence!" },
          { text: "No — this sentence gives zero clues, so both meanings stay open.", ok: true, why: "Exact boundary! Careful readers use clues when present, and refuse to guess when the text stays silent." }
        ]
      },
      tension: {
        already: "You recognize familiar spellings like 'bat', 'bank', 'crane', and 'solution'.",
        stuck: "A dictionary lists several true definitions, yet yesterday's favorite meaning breaks a new sentence — and thin sentences leave meaning unsettled.",
        growth: "Point to the exact ruling-out clue word in the sentence; if no clue rules out the rival sense, mark it unsettled."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Settled by One Clue Word",
          sentence: "“She poured the solution into the jar.”",
          note: "'poured' rules out 'puzzle answer' — it must be a liquid mixture."
        },
        {
          kind: "warn",
          tag: "Unsettled (No Clue Yet)",
          sentence: "“Nell walked to the bank and thought about her day.”",
          note: "Longer sentence, still zero clues! You can think at a river OR a money building."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Context Clue Extractor",
        title: "Click the Exact Clue That Settles the Word",
        prompt: "In each sentence, click the ONE word or phrase that rules out the rival meaning.",
        cases: [
          {
            prompt: "In “A small bat hung under the bridge,” click the clue that proves 'bat' is the flying animal, not a baseball stick.",
            segments: [
              { text: "A small", ok: false, why: "A baseball bat can also be small." },
              { text: "bat", ok: false, why: "That's the ambiguous word itself." },
              { text: "hung", ok: true, why: "Yes! A wooden stick doesn't hang by itself — the verb 'hung' rules out sports gear." },
              { text: "under the bridge.", ok: false, why: "Someone could leave a baseball bat under a bridge too." }
            ]
          },
          {
            prompt: "In “At low tide, a tall crane lifted one leg and bent its beak,” click the clue that proves 'crane' is a bird, not a construction machine.",
            segments: [
              { text: "At low tide,", ok: false, why: "Construction cranes work near harbors and tides too." },
              { text: "a tall crane", ok: false, why: "Both birds and machines are tall." },
              { text: "lifted one leg and bent its beak.", ok: true, why: "Spot on! Machines don't have a beak — this clue settles it completely." }
            ]
          },
          {
            prompt: "In “They picnicked on the bank until the water rose,” click the clue that rules out a money building.",
            segments: [
              { text: "They picnicked", ok: false, why: "Helpful hint, though people could picnic on steps — keep looking for the decisive clue." },
              { text: "on the bank", ok: false, why: "That's the ambiguous word itself." },
              { text: "until the water rose.", ok: true, why: "Rising water decisively proves 'bank' means the land along a river." }
            ]
          }
        ]
      },
      rule: "A word's meaning in reading is decided by context clues — nearby words that rule out rival senses. A true glossary definition of the wrong sense is still a misreading. When two senses both survive, leave the meaning unsettled until a real clue arrives.",
      anchor: "Point before you pick: if you can't point to a clue word that kills the other meaning, you're guessing.",
      terms: [
        { en: "context clues", zh: "语境线索", def: "Surrounding words in a sentence or passage that reveal or constrain a word's sense." },
        { en: "multiple-meaning word", zh: "多义词", def: "One spelling carrying two or more distinct senses (bat, bank, crane, solution)." }
      ],
      produce: {
        title: "Name the Decisive Clue",
        prompt: "In “She poured the solution into the glass beaker,” type the ONE verb that proves 'solution' means a liquid, not a puzzle answer.",
        items: [
          { label: "Decisive clue verb", placeholder: "one word from the sentence", accepts: ["poured"], okWhy: "'poured' — you can't pour a puzzle answer!", missWhy: "Look at the action verb in the sentence: what action can only happen to a liquid?" }
        ]
      },
      transfer: {
        prompt: "Which added detail actually settles the meaning of “Nell went to the bank”?",
        options: [
          { text: "“Nell went to the bank on Tuesday morning.”", ok: false, why: "You can visit either a river or a money building on Tuesday morning." },
          { text: "“Nell went to the bank and fed the ducks.”", ok: true, why: "Feeding ducks settles 'bank' as the river edge." },
          { text: "“Nell went to the bank with her backpack.”", ok: false, why: "A backpack works in both places — still unsettled." }
        ],
        repair: "Test every candidate against BOTH senses: if an event ('Tuesday morning', 'backpack') can happen at a river AND a money building, it is NOT a ruling-out clue."
      },
      recall: [
        {
          id: "rec-unsettled-context",
          front: "“Maya walked to the bank with her dog.”",
          q: "River edge, money building, or unsettled?",
          back: "Unsettled (尚未确定). A dog could walk beside a river OR wait outside a bank building — wait for a decisive clue."
        }
      ]
    }
  ]
};
