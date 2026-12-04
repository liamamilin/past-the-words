export const stage4 = {
  id: 4,
  title: "Genres, Inference & Deep Theme",
  zh: "体裁、推理与主题",
  summary: "Know what contract a genre makes with you, separate text-backed inference from wild guessing, and extract real themes.",
  lessons: [
    {
      id: "genres-and-reality",
      num: 12,
      title: "Genres: Fiction, Nonfiction & Traditional Tales",
      question: "How is historical fiction different from a biography — and how do fables, legends, and fairy tales differ?",
      probe: {
        prompt: "A novel follows a fictional 11-year-old girl helping neighbors during the real 1906 San Francisco earthquake. Is this nonfiction or historical fiction?",
        options: [
          { text: "Nonfiction — the 1906 earthquake really happened.", ok: false, why: "A real historical backdrop doesn't make an invented character nonfiction!" },
          { text: "Historical fiction — an invented character living inside a real historical period.", ok: true, why: "Exact boundary! Historical fiction blends real history with invented characters or scenes." }
        ]
      },
      tension: {
        already: "You can tell made-up stories (fiction) from true accounts (nonfiction).",
        stuck: "Borderline genres — biography vs. autobiography, historical fiction vs. realistic fiction, fable vs. legend vs. fairy tale — blur together without clear criteria.",
        growth: "Classify any work by two tests: (1) Real facts or invented story? (2) Does it obey real-world physics or break reality?"
      },
      contrasts: [
        {
          kind: "good",
          tag: "Biography vs. Autobiography",
          sentence: "Biography: someone ELSE writes a real person's life (3rd person).  |  Autobiography: the person writes their OWN life (1st person 'I').",
          note: "'Auto-' means 'self' — both are nonfiction!"
        },
        {
          kind: "warn",
          tag: "Fable vs. Legend vs. Fairy Tale",
          sentence: "Fable: short tale (often talking animals) + explicit moral.  |  Legend: exaggerated hero tied to real history.  |  Fairy Tale: magic, royalty, 'once upon a time'.",
          note: "All three grow out of traditional folktales passed down by mouth."
        }
      ],
      toy: {
        type: "sorter",
        badge: "Genre Boundary Radar",
        title: "Sort Six Borderline Works by Their Exact Genre",
        prompt: "Check real vs. invented, past vs. present, and magic vs. reality.",
        bins: [
          { id: "bio", label: "Biography / Autobiography", sub: "True life story (nonfiction)" },
          { id: "hist", label: "Historical / Realistic Fiction", sub: "Invented story, real-world rules" },
          { id: "fant", label: "Fantasy (奇幻)", sub: "Breaks real-world laws" },
          { id: "folk", label: "Fable / Legend / Fairy Tale", sub: "Traditional folk literature" }
        ],
        cards: [
          { text: "Booker T. Washington's “Up from Slavery,” where he recounts his own life using 'I'.", bin: "bio", why: "Autobiography (自传) — a real person writing their own true life story." },
          { text: "A book by a historian tracing the real life of Noah Webster using 'he'.", bin: "bio", why: "Biography (传记) — another writer recounting a real person's life." },
          { text: "A made-up farm boy delivers letters during the real 1776 winter crossing.", bin: "hist", why: "Historical fiction (历史小说) — invented protagonist inside a real historical era." },
          { text: "A boy drives a toy car through a glowing tollbooth into the Kingdom of Wisdom where words are sold at market.", bin: "fant", why: "Fantasy (奇幻) — breaks real-world physics with impossible lands and magic." },
          { text: "A tortoise outraces a bragging hare, ending with “Slow and steady wins the race.”", bin: "folk", why: "Fable (寓言) — brief traditional tale with animal characters teaching an explicit moral." },
          { text: "A modern fifth-grader struggles to share a messy bedroom with her older sister.", bin: "hist", why: "Realistic fiction (现实主义小说) — invented characters, yet everything could happen in real life today." }
        ]
      },
      rule: "Genres tell readers what rules a text plays by. Nonfiction (biography written by another; autobiography written by oneself) claims real-world truth. Fiction invents characters or events: realistic fiction obeys today's reality; historical fiction sets invented characters inside real history; fantasy breaks reality's laws. Traditional folktales include fables (brief, moral), legends (exaggerated historical heroes), and fairy tales (magic and wonder).",
      convention: "The names 'fable', 'legend', and 'fairy tale' are traditional literary labels inherited from oral storytelling — memorize each label's signature cue (animal + moral / exaggerated history / magic).",
      anchor: "Auto = Self (1st-person true life). Historical Fiction = Fake kid + Real history. Fantasy = Reality's rules broken.",
      terms: [
        { en: "biography / autobiography", zh: "传记 / 自传", def: "True life account written by another person vs. written by the subject themselves." },
        { en: "realistic / historical fiction", zh: "现实小说 / 历史小说", def: "Invented stories obeying real-world rules in the present vs. a real past era." },
        { en: "fantasy vs. reality", zh: "奇幻 vs. 现实", def: "Distinguishing impossible magical elements from events that could really occur." },
        { en: "folktale / fable / legend / fairy tale", zh: "民间故事 / 寓言 / 传说 / 童话", def: "Traditional oral stories, moral animal tales, exaggerated hero tales, and magic tales." }
      ],
      transfer: {
        prompt: "A story tells of a real 1800s frontier apple planter whose feats grow taller and more exaggerated with every retelling around campfires. Which genre fits best?",
        options: [
          { text: "Autobiography", ok: false, why: "He didn't write it himself, and the feats are exaggerated." },
          { text: "Legend", ok: true, why: "A legend starts from a real historical figure or kernel and stretches their deeds larger than life." },
          { text: "Realistic fiction", ok: false, why: "Exaggerated larger-than-life feats break strict realism." }
        ],
        repair: "Check the traditional-tale boundary: real historical kernel + larger-than-life exaggeration = Legend; talking animals + explicit moral = Fable; magic spells/royalty = Fairy Tale."
      },
      recall: [
        {
          id: "rec-bio-auto",
          front: "A book about Amelia Earhart written by a modern researcher vs. a memoir written by Earhart herself.",
          q: "Which is biography and which is autobiography?",
          back: "Researcher's book = Biography (传记). Written by Earhart herself ('I') = Autobiography (自传)."
        }
      ]
    },
    {
      id: "inference-and-evidence",
      num: 13,
      title: "Inference, Conclusions & Visual Evidence",
      question: "Where is the line between a smart inference and an unsupported guess?",
      probe: {
        prompt: "Text: “Nora set her dripping yellow coat by the door, shook out her umbrella, and stamped mud from her boots.” Which conclusion is a valid INFERENCE?",
        options: [
          { text: "Nora just came inside from heavy rain.", ok: true, why: "Yes! The text never says the word 'rain', yet dripping coat + umbrella + mud solidly prove it." },
          { text: "Nora hates her yellow coat and wants a blue one.", ok: false, why: "Zero text clues support that — that's an invented wild guess!" }
        ]
      },
      tension: {
        already: "You can locate facts explicitly written in a passage.",
        stuck: "Authors deliberately leave half the picture unsaid — expecting you to combine text clues (and illustrations/photos) with reasoning without inventing things the page never supports.",
        growth: "Use the Evidence Formula: Text/Visual Clue + Real-World Knowledge = Valid Inference. No clue on the page = Wild Guess."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Valid Inference (Text-Backed)",
          sentence: "Clue: “dripping coat + umbrella”  →  Inference: It is raining outside.",
          note: "You can point a finger directly at the exact words or visual details that back your claim."
        },
        {
          kind: "bad",
          tag: "Unsupported Guess",
          sentence: "“Nora is furious at her brother.”",
          note: "Nothing in the words or illustration points to anger or a brother."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Inference Proof Lab",
        title: "Click the Exact Textual Evidence Supporting Each Conclusion",
        prompt: "Don't just agree with a conclusion — click the EXACT line that proves it.",
        cases: [
          {
            prompt: "Conclusion: “The house has been empty for a long time.” Click the strongest textual evidence.",
            segments: [
              { text: "The porch faced the eastern valley.", ok: false, why: "Direction alone says nothing about whether anyone lives there." },
              { text: "Three months of unopened newspapers lay bleached pale under a thick web across the doorknob.", ok: true, why: "Strong physical evidence! Three months of untouched papers + cobwebs on the knob directly support the conclusion." },
              { text: "A pine tree stood beside the gravel drive.", ok: false, why: "Occupied houses have pine trees too." }
            ]
          },
          {
            prompt: "Visual + Text Evidence: An illustration shows a boy gripping an oar with white knuckles while dark waves tower above the bow. Click the inference supported by that visual evidence.",
            segments: [
              { text: "The boy is calmly enjoying a sunny afternoon row.", ok: false, why: "Contradicts the white knuckles and towering dark waves." },
              { text: "The boy is tense and fighting rough water to stay steady.", ok: true, why: "Yes! Illustrations and photos are real evidence — white knuckles + towering dark waves prove tension and rough water." },
              { text: "The boy forgot to pack his lunch.", ok: false, why: "Nothing in the illustration shows anything about lunch." }
            ]
          }
        ]
      },
      rule: "An inference is a logical conclusion drawn by combining explicit clues in the text (or illustrations and photos) with what you already know. Always provide textual evidence to support your analysis; a claim with no clue on the page is a guess, not an inference.",
      anchor: "Inference Equation: Point to the Clue (Text or Image) + Logic = Proof. Can't point to a clue? Drop the claim.",
      terms: [
        { en: "inference", zh: "推理（言外之意）", def: "A conclusion reached from clues in the text plus reasoning, without being stated outright." },
        { en: "textual evidence", zh: "文本证据", def: "Specific lines, words, or visual details cited to prove an analysis." }
      ],
      transfer: {
        prompt: "Passage: “When the spelling bee winner was announced, Eli clapped loudly, though his shoulders sank and he tucked his folded word list deep into his pocket.” What is the best supported inference?",
        options: [
          { text: "Eli won first place.", ok: false, why: "Sinking shoulders and hiding his word list show he did NOT win." },
          { text: "Eli is disappointed he didn't win, yet still shows good sportsmanship.", ok: true, why: "Backed by BOTH clues: 'shoulders sank' (disappointed) + 'clapped loudly' (sportsmanship)." },
          { text: "Eli plans to quit school tomorrow.", ok: false, why: "Wild exaggeration with zero textual evidence." }
        ],
        repair: "Check BOTH physical clues in the sentence: 'clapped loudly' AND 'shoulders sank'. A strong inference accounts for every clue without inventing extra drama."
      },
      recall: [
        {
          id: "rec-infer-vs-guess",
          front: "What separates a valid inference (推理) from a wild guess?",
          q: "State the one-line test.",
          back: "You can point directly to explicit textual or visual evidence (文本证据) on the page that supports it."
        }
      ]
    },
    {
      id: "theme-moral-comparison",
      num: 14,
      title: "Theme, Moral & Comparing Works",
      question: "Why isn't 'Friendship' a theme — and how is a theme different from a plot summary or a moral?",
      probe: {
        prompt: "Read these three lines about the same story where two rivals must team up to repair a broken levee during a flood. Which one is a THEME?",
        options: [
          { text: "Two rivals fixed a broken levee during a flood.", ok: false, why: "That's a PLOT SUMMARY — it only tells what happened to those specific characters." },
          { text: "Shared danger can turn bitter rivals into trusted allies.", ok: true, why: "Yes! A theme is a universal insight about life — broader than one character's name, without sounding like a preachy order." },
          { text: "Rivalry.", ok: false, why: "One word is only a TOPIC, not a theme!" }
        ]
      },
      tension: {
        already: "You can summarize plot and make text-backed inferences.",
        stuck: "Students routinely write a 1-word topic ('courage'), a plot recap, or a bossy command ('Never lie!') when asked for a story's theme — or struggle to compare two works systematically.",
        growth: "Separate Topic (1 word) · Plot Summary (specific characters) · Moral (direct lesson/rule) · Theme (universal truth the story reveals)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Theme vs. Moral",
          sentence: "Theme: “Honesty repairs trust even when it costs comfort.”  |  Moral: “Always tell the truth.”",
          note: "A moral is a direct behavioral rule (common in fables); a theme is a broader observation about human life."
        },
        {
          kind: "warn",
          tag: "Comparing Works (Same vs. Different Authors)",
          sentence: "Compare: how two stories treat the SAME theme through different settings, plots, or author styles.",
          note: "Never just summarize Story A then Story B — compare them point-by-point (Venn diagram)."
        }
      ],
      toy: {
        type: "sorter",
        badge: "Theme vs. Summary Radar",
        title: "Sort Four Statements About the Same Story",
        prompt: "Story: Cal hides a cracked lantern, feels miserable all week, and finally confesses to Grandpa, who calmly helps him fix it.",
        bins: [
          { id: "topic", label: "Topic (1–2 words)", sub: "Subject label only" },
          { id: "plot", label: "Plot Summary (情节摘要)", sub: "What specific characters did" },
          { id: "moral", label: "Moral (寓意教训)", sub: "Direct advice/rule" },
          { id: "theme", label: "Theme (深层主题)", sub: "Universal truth about life" }
        ],
        cards: [
          { text: "“Honesty”", bin: "topic", why: "A single word is only a topic — it makes no claim." },
          { text: "“Cal hid a broken lantern until he confessed and fixed it with Grandpa.”", bin: "plot", why: "Names specific characters and events = Plot summary." },
          { text: "“Never hide your mistakes from your family.”", bin: "moral", why: "A direct command/lesson = Moral." },
          { text: "“Hiding a mistake often weighs heavier than the courage it takes to admit it.”", bin: "theme", why: "Universal insight about human experience with no character names = Theme!" }
        ]
      },
      rule: "A topic is a 1–2 word label. A plot summary recounts what specific characters did. A moral states an explicit lesson or rule of conduct. A theme is the deeper, universal truth about life revealed by how the characters face their conflict. When comparing works by the same or different authors, compare their themes, character choices, and styles directly.",
      anchor: "Theme Check: Full sentence? ✓ No character names? ✓ True beyond this one book? ✓",
      terms: [
        { en: "theme", zh: "主题（人生洞察）", def: "The central, universal truth or insight about life explored by a work." },
        { en: "moral", zh: "寓意（行为教训）", def: "A direct lesson about right conduct, often stated explicitly in a fable." }
      ],
      produce: {
        title: "Spot the Missing Ingredient",
        prompt: "Why is “Maya learned not to give up when climbing Mount Pine” NOT yet a clean theme statement? Type the ONE word that shouldn't appear inside a universal theme (Maya / Mount Pine — type Maya).",
        items: [
          { label: "Specific character name to remove", placeholder: "character name", accepts: ["maya"], okWhy: "Exactly! Drop 'Maya' and 'Mount Pine' → 'Steady perseverance carries people past steep setbacks.'", missWhy: "Look at the first word: a universal theme drops specific character names like 'Maya'." }
        ]
      },
      transfer: {
        prompt: "Which statement is a true THEME rather than a topic or plot summary?",
        options: [
          { text: "Perseverance.", ok: false, why: "One word is only a topic." },
          { text: "Noah Webster spent twenty years writing a dictionary.", ok: false, why: "That's a biographical fact/summary about one person." },
          { text: "Lasting work often demands years of quiet patience when nobody is cheering.", ok: true, why: "Universal claim about life, complete sentence, no specific names." }
        ],
        repair: "Run the 3-Point Theme Check: (1) Complete sentence? (2) Zero character names? (3) Universal insight beyond one book?"
      },
      recall: [
        {
          id: "rec-theme-vs-plot",
          front: "“Friendship” vs. “Leo shared his map with Maya” vs. “True friendship shows up when keeping something for yourself is easier.”",
          q: "Label all three: Topic, Plot Summary, or Theme.",
          back: "1) Topic (主题词) · 2) Plot Summary (情节摘要) · 3) Theme (深层主题)."
        }
      ]
    },
    {
      id: "comparing-works",
      num: 15,
      title: "Comparing Works, Authors & Charting with Venn Diagrams",
      question: "How do you compare two passages without just summarizing A and then summarizing B?",
      probe: {
        prompt: "Two writers both tell the story of a lighthouse keeper during a gale. Writer A uses 'I' and personal fears; Writer B uses 'he' and historical dates from 1898. What is the smartest way to organize a comparison?",
        options: [
          { text: "Retell Writer A from start to finish, then retell Writer B from start to finish.", ok: false, why: "Two back-to-back summaries force the reader to do the comparing themselves!" },
          { text: "Map shared elements (overlap) vs. unique choices (POV, word usage, evidence) side by side.", ok: true, why: "Yes! A Venn diagram exposes the exact overlap and contrasts at a glance." }
        ]
      },
      tension: {
        already: "You can analyze one passage's genre, POV, word usage, and theme.",
        stuck: "When asked to compare two works (biography vs. autobiography, or two authors on the same theme), readers slip into writing two separate summaries.",
        growth: "Chart traits into Only A / Both / Only B (Venn diagram) across shared lenses: POV, purpose, word usage, and theme."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Biography vs. Autobiography (Same Life, Different Lens)",
          sentence: "Autobiography: inside feelings ('I trembled').  |  Biography: outside research & historical context ('He stood firm in 1881').",
          note: "Both tell true events about the same person — yet POV and word usage shift what the reader can see."
        },
        {
          kind: "warn",
          tag: "Same Author vs. Different Authors",
          sentence: "Same author: spot recurring style & favorite word usage.  |  Different authors: compare how two styles shape the SAME theme.",
          note: "Word usage (plain vs. poetic, formal vs. playful) is a signature fingerprint of an author's style."
        }
      ],
      toy: {
        type: "venn",
        title: "Chart Two Real Comparisons in a Live Venn Diagram",
        prompt: "Drop each trait into Only A, Both (Overlap), or Only B.",
        cases: [
          {
            tab: "Bio vs. Autobio",
            prompt: "Compare an Autobiography (A) and a Biography (B) about the same educator.",
            leftLabel: "Autobiography (A)",
            rightLabel: "Biography (B)",
            leftText: "“When I first saw the schoolhouse roof gleaming over the hill, my heart raced and my worn shoes felt lighter.”",
            rightText: "“In 1872, after walking nearly five hundred miles, Washington arrived at Hampton Institute with fifty cents in his pocket.”",
            items: [
              { text: "Uses first-person 'I / my' to share private feelings", zone: "left", why: "Only A! First-person inner feeling is the hallmark of an autobiography." },
              { text: "Recounts true events from a real person's life (nonfiction)", zone: "both", why: "Both! Both biography and autobiography are true nonfiction accounts." },
              { text: "Uses third-person 'he' and researched dates/figures (1872, 500 miles)", zone: "right", why: "Only B! External research and 3rd-person distance characterize biography." },
              { text: "Shows perseverance toward an education", zone: "both", why: "Both! The shared core theme sits right in the overlap." }
            ]
          },
          {
            tab: "Two Authors, One Theme",
            prompt: "Compare how two different authors treat the SAME theme (courage in a storm).",
            leftLabel: "Author A (Fast Action)",
            rightLabel: "Author B (Poetic Mood)",
            leftText: "“Grab the oar! Bail faster! Maya jammed the rudder hard left as the breaker slammed the hull.”",
            rightText: "“The sea breathed dark and wide beneath her skiff, yet a quiet steadiness anchored her hands.”",
            items: [
              { text: "Short, punchy verbs and exclamation marks create urgency", zone: "left", why: "Only A! Crisp action word usage drives fast pace." },
              { text: "Explores staying steady during a dangerous storm", zone: "both", why: "Both! Same theme and situation — different craft." },
              { text: "Uses personification ('sea breathed') and calm rhythm", zone: "right", why: "Only B! Poetic word usage builds a reflective mood." }
            ]
          }
        ]
      },
      rule: "Comparing works — whether biography vs. autobiography, two works by the same author, or similar works by different authors — means mapping shared elements (overlap) against distinct choices in POV, word usage, mood, and structure using tools like a Venn diagram.",
      anchor: "Never summarize A then B. Put their shared theme in the middle, and put POV + word usage on the sides.",
      terms: [
        { en: "Venn diagram comparison", zh: "维恩图对比", def: "Charting unique traits on the left/right circles and shared traits in the center overlap." },
        { en: "word usage", zh: "用词风格", def: "How an author's specific word choices shape pace, clarity, tone, and style." }
      ],
      transfer: {
        prompt: "If you read two different books written by E. B. White (Charlotte's Web and Stuart Little), what are you doing when you notice both use gentle humor and talking animals to explore loyalty?",
        options: [
          { text: "Comparing works of the same author to identify recurring style and themes", ok: true, why: "Spot on! Comparing works by the same author reveals their signature word usage, humor, and recurring themes." },
          { text: "Writing an autobiography", ok: false, why: "You are analyzing two fiction books, not writing your own life story." },
          { text: "Checking oral reading rate", ok: false, why: "Comparing style and theme is deep literary analysis, not a speed check." }
        ],
        repair: "Check the contrast card above: spotting recurring humor, word usage, and themes across two books by one writer is comparing works of the same author."
      },
      recall: [
        {
          id: "rec-bio-vs-auto-venn",
          front: "Biography vs. Autobiography: what sits in the CENTER overlap of a Venn diagram, and what sits on the sides?",
          q: "Name the overlap and the key difference.",
          back: "Overlap: true nonfiction life events (真实人物生平). Sides: Autobiography = 1st-person 'I' + inner feelings; Biography = 3rd-person + outside research."
        }
      ]
    }
  ]
};
