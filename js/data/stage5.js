export const stage5 = {
  id: 5,
  title: "Craft, Figurative Language & Poetry",
  zh: "语言工艺与诗歌",
  summary: "See how authors bend literal words into images, irony, symbols, and musical rhythm — and hear poetry with a trained ear.",
  lessons: [
    {
      id: "figurative-lenses",
      num: 16,
      title: "Simile, Metaphor, Personification, Imagery & Hyperbole",
      question: "How do you tell a simile from a metaphor, a metaphor from personification, and hyperbole from an idiom?",
      probe: {
        prompt: "Compare: “The wind whispered secrets through the pines” vs. “The wind was a howling wolf.” What is the difference?",
        options: [
          { text: "Both are metaphors.", ok: false, why: "Look closely at the first: whispering secrets is a HUMAN action given to wind (personification)!" },
          { text: "The first gives wind a human action; the second directly equates wind to a wolf.", ok: true, why: "Sharp distinction! Personification gives human traits; metaphor equates two unlike things directly." }
        ]
      },
      tension: {
        already: "You notice when a line isn't meant literally.",
        stuck: "Readers lump every non-literal line under 'figurative language' instead of seeing which exact tool the author is using.",
        growth: "Apply five crisp boundary tests: like/as (simile), direct X = Y (metaphor), human trait (personification), wild exaggeration (hyperbole), fixed cultural expression (idiom)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "With 'like / as' vs. Direct Equation",
          sentence: "“The lake shone LIKE a silver coin.”  |  “The lake WAS a silver coin.”",
          note: "Watch out: 'I like apples' is NOT a comparison! Two UNLIKE things must be compared."
        },
        {
          kind: "warn",
          tag: "Wild Scale vs. Fixed Expression vs. Five Senses",
          sentence: "“My pack weighs a million tons.”  |  “Break a leg!”  |  “Crisp cinnamon steam curled from the mug.”",
          note: "One stretches scale impossibly; one has a fixed cultural meaning; one paints a vivid sensory picture."
        }
      ],
      toy: {
        type: "sorter",
        badge: "Figurative Language Radar",
        title: "Classify Six Non-Literal Lines by Exact Device",
        prompt: "Watch out for the 'like' counterexample and the difference between metaphor and personification!",
        bins: [
          { id: "sim", label: "Simile (明喻)", sub: "Unlike comparison with like/as" },
          { id: "met", label: "Metaphor (暗喻)", sub: "Direct X = Y equation" },
          { id: "per", label: "Personification (拟人)", sub: "Human trait given to non-human" },
          { id: "hyp", label: "Hyperbole / Idiom", sub: "Wild exaggeration · fixed expression" },
          { id: "img", label: "Sensory Imagery (意象)", sub: "Vivid 5-sense picture (literal or fig.)" }
        ],
        cards: [
          { text: "“Her lantern cut through the fog like a brass needle.”", bin: "sim", why: "Compares two unlike things (lantern beam vs. needle) using 'like' → Simile." },
          { text: "“Time is a thief that slips past unlocked doors.”", bin: "met", why: "Directly equates two unlike things (Time = thief) without 'like/as' → Metaphor." },
          { text: "“The old cabin groaned and hugged the hillside against the gale.”", bin: "per", why: "Groaning and hugging are human actions given to a cabin → Personification." },
          { text: "“I've told you a thousand times to check your compass!”", bin: "hyp", why: "Intentional, impossible exaggeration for emphasis → Hyperbole." },
          { text: "“Don't let the cat out of the bag about Grandpa's party.”", bin: "hyp", why: "Idiom (习语) — no actual cat or bag; fixed expression meaning 'don't spoil the secret'." },
          { text: "“Salty spray stung our cheeks while wet cedar crackled on the coals.”", bin: "img", why: "Sensory imagery — hits touch, taste, and sound without needing a comparison." }
        ]
      },
      rule: "Figurative language creates meaning beyond literal words: simile compares two unlike things with 'like' or 'as'; metaphor equates them directly; personification gives human qualities to non-human things; hyperbole uses deliberate extreme exaggeration; idioms are fixed expressions whose meaning isn't the sum of their individual words; imagery appeals vividly to the five senses.",
      convention: "Idioms ('spill the beans', 'under the weather', 'piece of cake') are cultural conventions — you cannot deduce their meaning from dictionary definitions of each word; learn them as whole phrases.",
      anchor: "Like/As comparison = Simile. Direct X = Y = Metaphor. Human action = Personification. Impossible scale = Hyperbole.",
      terms: [
        { en: "simile / metaphor", zh: "明喻 / 暗喻", def: "Comparing unlike things with like/as vs. equating them directly." },
        { en: "personification", zh: "拟人", def: "Giving human actions, feelings, or traits to objects, animals, or ideas." },
        { en: "hyperbole / idiom / imagery", zh: "夸张 / 习语 / 感官意象", def: "Extreme exaggeration / fixed non-literal phrase / vivid five-sense detail." }
      ],
      produce: {
        title: "Flip Metaphor → Simile",
        prompt: "Turn the metaphor “The fog was a cold blanket” into a simile by typing the ONE missing comparison word: “The fog lay ___ a cold blanket.”",
        items: [
          { label: "Comparison word", placeholder: "one word", accepts: ["like"], okWhy: "'like' turns the direct equation into a simile!", missWhy: "Which 4-letter comparison word pairs two unlike things in 'lay ___ a cold blanket'?" }
        ]
      },
      transfer: {
        prompt: "Which sentence contains a true SIMILE?",
        options: [
          { text: "Nora likes warm cider after skating.", ok: false, why: "Trap! Here 'likes' is a verb meaning 'enjoys' — no comparison is being made." },
          { text: "The frost sparkled like crushed glass across the fence.", ok: true, why: "Compares two unlike things (frost vs. crushed glass) using 'like'." },
          { text: "The frost was crushed glass across the fence.", ok: false, why: "Direct equation without 'like/as' — that is a metaphor." }
        ],
        repair: "Don't just hunt for the spelling 'like'! Ask: are TWO UNLIKE THINGS being compared? If not, it's not a simile."
      },
      recall: [
        {
          id: "rec-sim-vs-met",
          front: "“The river was a ribbon of silver” vs. “The river wound like a ribbon of silver”",
          q: "Which is metaphor and which is simile?",
          back: "First ('was a ribbon') = Metaphor (暗喻). Second ('like a ribbon') = Simile (明喻)."
        }
      ]
    },
    {
      id: "irony-symbol-style",
      num: 17,
      title: "Irony, Symbolism, Allegory, Dialect, Jargon & Wordplay",
      question: "Why is a plain lie NOT verbal irony — and how does a symbol grow into an allegory?",
      probe: {
        prompt: "A fire station burns down while the fire truck is away at a parade. Why does this feel ironic rather than merely unlucky?",
        options: [
          { text: "Because the outcome is the exact opposite of what you'd expect from a fire station!", ok: true, why: "Yes! Situational irony is a sharp clash between what is expected and what actually happens." },
          { text: "Because any bad luck in a story is called irony.", ok: false, why: "Rain on a picnic is just bad luck; irony requires a true reversal of expectation, words, or knowledge." }
        ]
      },
      tension: {
        already: "You recognize figurative comparisons like simile and metaphor.",
        stuck: "Readers confuse sarcasm/lies with irony, miss deeper symbols and allegories, and stumble over regional dialect, technical jargon, or puns.",
        growth: "Separate the three ironies (verbal, situational, dramatic), distinguish symbol (one object) vs. allegory (whole story), and spot dialect, jargon, and wordplay as tools of author's style."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Symbolism vs. Allegory",
          sentence: "Symbol: one concrete object stands for a bigger idea (a cracked compass = lost direction).  |  Allegory: an ENTIRE story maps onto a second moral/abstract meaning (e.g., Pilgrim's Progress).",
          note: "A symbol is a single image; an allegory is a whole parallel system."
        },
        {
          kind: "warn",
          tag: "Dialect vs. Jargon vs. Wordplay",
          sentence: "Dialect: regional speech ('y'all', 'reckon').  |  Jargon: specialist terms ('starboard', 'photosynthesis').  |  Wordplay: clever pun on double meanings.",
          note: "All three are deliberate ingredients of an author's distinctive style."
        }
      ],
      toy: {
        type: "sorter",
        badge: "Craft & Irony Radar",
        title: "Separate Irony, Symbolism, Dialect, Jargon & Wordplay",
        prompt: "Sort each example into its exact literary craft device.",
        bins: [
          { id: "irony", label: "Irony (反讽)", sub: "Verbal · Situational · Dramatic" },
          { id: "sym", label: "Symbolism / Allegory", sub: "Object or whole story standing for deeper meaning" },
          { id: "lang", label: "Dialect / Jargon (方言/行话)", sub: "Regional speech · specialist vocabulary" },
          { id: "pun", label: "Wordplay (文字游戏)", sub: "Double-meaning pun or wit" }
        ],
        cards: [
          { text: "The audience knows the treasure map is a fake, while the greedy villain celebrates holding it.", bin: "irony", why: "Dramatic irony (戏剧反讽) — the reader/audience knows a crucial truth the character doesn't." },
          { text: "Stepping into a freezing downpour, Leo mutters, “Lovely beach weather we're having.”", bin: "irony", why: "Verbal irony (言语反讽) — saying the opposite of what you mean so the listener catches the contrast (unlike a lie meant to deceive!)." },
          { text: "Throughout the novel, the mended brass lantern represents hope kept alive through winter.", bin: "sym", why: "Symbolism (象征) — a concrete object carrying deeper meaning backed by textual evidence." },
          { text: "“Keep her bow pointed into the swell and ease the mainsheet to port!” shouted the skipper.", bin: "lang", why: "Jargon (专业行话) — specialized sailing vocabulary ('bow', 'mainsheet', 'port')." },
          { text: "“I reckon we'd best fetch that wagon 'fore dusk,” said the farmer.", bin: "lang", why: "Dialect (方言) — regional spelling and phrasing giving a character an authentic voice." },
          { text: "In The Phantom Tollbooth, characters literally 'eat their words' at a royal banquet.", bin: "pun", why: "Wordplay (文字游戏) — turning an everyday figure of speech into a literal pun!" }
        ]
      },
      rule: "Irony creates a sharp gap: verbal (words mean the opposite of literal sense — not a deceptive lie), situational (outcome reverses expectation), or dramatic (audience knows what a character does not). Symbolism uses a concrete object to represent a larger idea; allegory extends symbolic meaning across an entire narrative. Dialect (regional speech), jargon (trade vocabulary), and wordplay all shape an author's style.",
      anchor: "Irony = Sharp Reversal (not just bad luck or a lie). Symbol = 1 Object. Allegory = Whole Story.",
      terms: [
        { en: "irony (verbal / situational / dramatic)", zh: "反讽（言语/情境/戏剧）", def: "A deliberate reversal between words and meaning, expectation and outcome, or audience vs. character knowledge." },
        { en: "symbolism / allegory", zh: "象征 / 寓言体", def: "An object standing for a deeper idea vs. an entire story built as a parallel symbolic system." },
        { en: "dialect / jargon / wordplay / style", zh: "方言 / 行话 / 文字游戏 / 写作风格", def: "Regional speech, specialist terms, puns, and the author's overall craft signature." }
      ],
      produce: {
        title: "Name the Missing Intent",
        prompt: "In one word, what is a plain lie trying to do that verbal irony is NOT trying to do? (deceive / trick)",
        items: [
          { label: "What a lie tries to do", placeholder: "deceive or trick", accepts: ["deceive", "trick", "hide", "fool"], okWhy: "Right! A lie hides the truth to trick you; verbal irony expects you to catch the contrast.", missWhy: "Try 'deceive' or 'trick' — a lie tries to fool the listener into believing false words." }
        ]
      },
      transfer: {
        prompt: "Cal broke the vase and tells Mom, “I didn't touch it,” hoping she won't find out. Is that verbal irony?",
        options: [
          { text: "Yes — he said the opposite of the truth.", ok: false, why: "A lie tries to TRICK the listener into believing the false words; verbal irony expects the listener to catch the contrast!" },
          { text: "No — that's a plain lie, not verbal irony.", ok: true, why: "Exact distinction! Verbal irony signals its wink; a lie hides the truth." },
          { text: "Yes — it's situational irony.", ok: false, why: "There is no surprising reversal of situation here, just a dishonest denial." }
        ],
        repair: "Test the speaker's intent: does the speaker WANT you to see through the opposite words (Verbal Irony), or trick you into believing them (Plain Lie)?"
      },
      recall: [
        {
          id: "rec-lie-vs-irony",
          front: "Why is telling a lie NOT verbal irony (言语反讽)?",
          q: "Explain the boundary in one sentence.",
          back: "A lie intends to deceive the listener; verbal irony expects the listener to catch the contrast between what is said and what is meant."
        }
      ]
    },
    {
      id: "poetry-architecture",
      num: 18,
      title: "Poetry: Stanza, Rhyme Scheme, Meter & Verse Forms",
      question: "How can a poem have no rhyme at all — and still be structured poetry rather than chopped-up prose?",
      probe: {
        prompt: "Read two lines: “The wind blew cold across the bay / And swept the autumn leaves away.” If you label Line 1's end sound 'A', what letter does Line 2 get?",
        options: [
          { text: "A — because 'bay' and 'away' share the same ending sound.", ok: true, why: "Yes! Matching end sounds get the same letter; each new end sound gets the next letter (B, C...)." },
          { text: "B — because it is the second line.", ok: false, why: "Letters track RHYME SOUNDS, not line numbers!" }
        ]
      },
      tension: {
        already: "You enjoy rhyming poems and notice repeated sounds.",
        stuck: "Learners think 'poetry = end rhyme', getting stumped by blank verse, free verse, internal rhyme, near rhyme, and limericks.",
        growth: "Separate the two musical axes of poetry — RHYME (end, internal, near) and METER (steady beat) — so every form snaps into a 2×2 grid."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Unrhymed With Steady Beat vs. Unrhymed With No Fixed Beat",
          sentence: "Steady beat, no rhyme  |  Neither fixed beat nor fixed rhyme",
          note: "Skipping end-rhyme doesn't mean skipping rhythm — one keeps a marching drumbeat underneath!"
        },
        {
          kind: "warn",
          tag: "Rhyme Inside One Line vs. Almost-Matching Sounds",
          sentence: "“The rain on the pane fell softly.”  |  “home / stone” (close, not exact)",
          note: "Poets build music in multiple ways beyond matching the last words of two lines."
        }
      ],
      toy: {
        type: "poetry",
        title: "Map the Rhyme Scheme by Ear",
        prompt: "Click the '?' button at the end of each line to assign A, B, or C until the rhyme pattern matches what your ear hears.",
        poems: [
          {
            tab: "Quatrain (ABAB)",
            prompt: "Map this 4-line stanza's rhyme scheme (remember: listen to the SOUND at the end of each line!).",
            lines: [
              "A lantern flickers on the pier,",
              "The harbor darkens into blue,",
              "The ferry bell rings sharp and clear,",
              "And calls the waiting crew."
            ],
            scheme: "ABAB",
            okWhy: "ABAB! 'pier/clear' share sound A, and 'blue/crew' share sound B — alternating rhyme.",
            hint: "Line 1 (pier) = A. Does 'blue' rhyme with 'pier'? No → B. Does 'clear' rhyme with 'pier'? Yes → A!"
          },
          {
            tab: "Limerick (AABBA)",
            prompt: "Now map this classic 5-line playful limerick.",
            lines: [
              "A curious otter named Lou",
              "Once paddled a cedar canoe,",
              "He juggled a clam,",
              "Then splashed near the dam,",
              "And waved at the gulls as he flew!"
            ],
            scheme: "AABBA",
            okWhy: "AABBA — the unmistakable signature of a limerick (lines 1, 2, 5 rhyme; shorter lines 3, 4 rhyme)!",
            hint: "Lou / canoe / flew share sound A; clam / dam share sound B."
          },
          {
            tab: "Meter Beat (Blank Verse)",
            mode: "meter",
            prompt: "Tap every STRESSED syllable to hear the steady da-DUM marching beat (5 beats, zero rhyme!).",
            syllables: ["The", "sil-", "ver", "moon", "rose", "slow-", "ly", "o'er", "the", "hill."],
            stressed: [1, 3, 5, 7, 9],
            okWhy: "da-DUM da-DUM da-DUM da-DUM da-DUM! That steady 5-beat rhythm with NO rhyme is classic Blank Verse.",
            hint: "Say it aloud like a heartbeat: The SIL-ver MOON rose SLOW-ly O'ER the HILL (every second syllable!)."
          }
        ]
      },
      rule: "Poems group lines into stanzas and weave sound through rhyme scheme (lettered end-sound patterns), internal rhyme (within one line), near rhyme (close slant sound), alliteration, repetition, and meter (regular rhythm of stressed and unstressed beats). Traditional forms like limericks follow strict rhyme + meter (AABBA); blank verse keeps regular meter with no rhyme; free verse uses neither fixed meter nor fixed rhyme.",
      convention: "Using capital letters (A, B, C...) for rhyme schemes and naming the 5-line humorous AABBA form a 'limerick' are standard poetic conventions.",
      anchor: "2×2 Poetry Grid: Meter + Rhyme = Rhymed Verse (e.g. Limerick AABBA). Meter ONLY = Blank Verse. Neither = Free Verse.",
      terms: [
        { en: "stanza & rhyme scheme", zh: "诗节与韵律模式", def: "A grouped set of lines in a poem and the lettered pattern of its end rhymes (ABAB, AABBA)." },
        { en: "internal / near rhyme", zh: "行内韵 / 近似韵", def: "Rhyme inside a single line vs. close but imperfect end sounds (home/stone)." },
        { en: "meter", zh: "格律（节拍）", def: "A regular, repeating pattern of stressed and unstressed syllables." },
        { en: "blank verse / free verse / limerick", zh: "无韵诗 / 自由诗 / 五行打油诗", def: "Unrhymed metered verse / unrhymed un-metered verse / 5-line AABBA humorous poem." }
      ],
      produce: {
        title: "Type the Limerick Rhyme Code",
        prompt: "What 5-letter rhyme scheme defines every classic limerick?",
        items: [
          { label: "5-letter rhyme code", placeholder: "e.g. ABABC", accepts: ["aabba"], okWhy: "AABBA! Lines 1, 2, 5 share the A rhyme; lines 3, 4 share the bouncy B rhyme.", missWhy: "Check Poem 2 above: Lou (A), canoe (A), clam (B), dam (B), flew (A) → AABBA." }
        ]
      },
      transfer: {
        prompt: "A poem has a steady, marching 10-beat rhythm in every line, yet NONE of the line endings rhyme. What form is it?",
        options: [
          { text: "Free verse", ok: false, why: "Free verse has NO regular meter AND no fixed rhyme." },
          { text: "Blank verse", ok: true, why: "Regular meter + NO rhyme = Blank verse (Shakespeare's favorite!)." },
          { text: "Limerick", ok: false, why: "Limericks require 5 rhyming lines in AABBA." }
        ],
        repair: "Check the 2×2 Poetry Grid: does it have regular METER? Yes. Does it have RHYME? No. Meter without rhyme is always Blank Verse."
      },
      recall: [
        {
          id: "rec-blank-vs-free",
          front: "Blank verse (无韵诗) vs. Free verse (自由诗)",
          q: "Neither one rhymes — so what separates them?",
          back: "Blank verse keeps a regular METER (steady beat); Free verse has neither regular meter nor fixed rhyme."
        }
      ]
    }
  ]
};
