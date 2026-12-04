export const stage2 = {
  id: 2,
  title: "Text Architecture",
  zh: "文本骨架",
  summary: "Authors don't dump sentences into a pile — every passage is built on an invisible blueprint that tells you how ideas connect.",
  lessons: [
    {
      id: "text-structures",
      num: 4,
      title: "Six Ways Nonfiction Organizes Ideas",
      question: "How can signal words like 'first', 'because', 'unlike', and 'however' reveal a passage's entire skeleton in five seconds?",
      probe: {
        prompt: "Compare: “First, fold the paper. Next, crease the wings.” vs. “Because the river froze, the ferry stopped.” Are both passages doing the same kind of linking?",
        options: [
          { text: "Yes — both just list events in time order.", ok: false, why: "Look closer! The first gives instructions (steps); the second explains WHY something happened (cause → effect)." },
          { text: "No — the first gives ordered steps, while the second links a cause to its effect.", ok: true, why: "Exactly! Recognizing the blueprint lets you predict what's coming next." }
        ]
      },
      tension: {
        already: "You can read sentences accurately and figure out words in context.",
        stuck: "Long informative passages feel like walls of facts if you read every sentence as an isolated bullet.",
        growth: "Spot which of the six nonfiction structures (chronological, sequential, cause/effect, compare/contrast, problem/solution, descriptive) holds the passage together."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Chronological vs. Sequential",
          sentence: "Chronological: “In 1903... By 1910...”  |  Sequential: “Step 1: Boil water. Step 2: Stir.”",
          note: "Chronological tracks historical dates/events; sequential gives repeatable how-to steps."
        },
        {
          kind: "warn",
          tag: "Cause/Effect vs. Problem/Solution",
          sentence: "Cause/Effect: “Drought dried the soil.”  |  Problem/Solution: “Soil dried, so farmers built drip lines.”",
          note: "Problem/solution goes one step past cause/effect by showing a fix."
        }
      ],
      toy: {
        type: "sorter",
        badge: "Text Structure Radar",
        title: "Match Each Passage to Its Invisible Blueprint",
        prompt: "Read the signal words and logical link, then drop each excerpt into its structure.",
        bins: [
          { id: "time", label: "Chronological / Sequential", sub: "Dates in time · How-to steps" },
          { id: "cause", label: "Cause & Effect (因果)", sub: "Why something happened" },
          { id: "comp", label: "Compare & Contrast (对比)", sub: "Alike & different" },
          { id: "prob", label: "Problem & Solution (问题解决)", sub: "Trouble + fix" },
          { id: "desc", label: "Descriptive (描写)", sub: "Sensory portrait of a topic" }
        ],
        cards: [
          { text: "“Unlike frogs with smooth damp skin, toads have dry, bumpy skin, though both begin life in water.”", bin: "comp", why: "'Unlike' + 'though both' signals compare and contrast (great for a Venn diagram!)." },
          { text: "“Heavy logging stripped the hillside; as a result, spring rains washed mud into the creek.”", bin: "cause", why: "'as a result' links a cause (logging) directly to its effect (muddy creek)." },
          { text: "“Bridges kept icing over each winter, so engineers embedded warm coils beneath the deck.”", bin: "prob", why: "Names a trouble (icing bridges) and an intentional fix (warm coils)." },
          { text: "“First, rinse the cedar strips. Next, soak them in warm water before bending the frame.”", bin: "time", why: "Repeatable ordered how-to steps = sequential structure." },
          { text: "“The lighthouse lantern smells faintly of brass polish, humming softly behind thick curved glass.”", bin: "desc", why: "Builds a sensory picture (smell, sound, sight) without arguing a cause or sequence." }
        ]
      },
      rule: "Informative nonfiction organizes ideas using six core structures: chronological (time/dates), sequential (ordered steps), cause/effect (why → result), compare/contrast (alike/different — chart with a Venn diagram), problem/solution (trouble → fix), and descriptive (sensory features — chart with a word web).",
      anchor: "Hunt the Glue Words: dates/steps → Time · because/as a result → Cause · unlike/both → Compare · so engineers fixed → Problem/Solution.",
      terms: [
        { en: "text structure", zh: "文本结构", def: "The organizational pattern linking ideas across a passage." },
        { en: "chronological / sequential", zh: "时间顺序 / 步骤顺序", def: "Historical timeline order vs. repeatable step-by-step instructions." },
        { en: "Venn diagram / word web", zh: "维恩图 / 词网图", def: "Visual charts for mapping compare/contrast vs. descriptive details." }
      ],
      transfer: {
        prompt: "“In 1869, crews joined the rails at Promontory Summit. Ten years later, coast-to-coast freight took one week instead of months.” What structure leads this excerpt?",
        options: [
          { text: "Sequential (how-to steps)", ok: false, why: "These aren't instructions for building a railroad; they are dated historical milestones." },
          { text: "Chronological order", ok: true, why: "'In 1869... Ten years later...' tracks real events moving forward along a timeline." },
          { text: "Descriptive", ok: false, why: "It tracks change over time rather than painting a sensory snapshot." }
        ],
        repair: "Check the Chronological vs. Sequential contrast above: dates on a historical timeline = Chronological; repeatable recipe/craft steps = Sequential."
      },
      recall: [
        {
          id: "rec-chron-vs-seq",
          front: "A biography timeline (1920 → 1935 → 1950) vs. a bread recipe (Step 1 → Step 2 → Step 3)",
          q: "Which is chronological and which is sequential?",
          back: "Biography timeline = Chronological (时间顺序). Recipe = Sequential (步骤顺序)."
        }
      ]
    },
    {
      id: "main-idea-summary",
      num: 5,
      title: "Topic, Main Idea, Summary & Supporting Details",
      question: "Why is 'Sea otters' NOT a main idea — and why is copying one fun fact NOT a summary?",
      probe: {
        prompt: "You read a 3-paragraph article about how sea otters crack shells with stones, wrap in kelp to sleep, and groom thick fur to stay warm. Which sentence is the MAIN IDEA?",
        options: [
          { text: "Sea otters.", ok: false, why: "That's only the TOPIC (one or two words) — it doesn't say WHAT the passage claims about sea otters." },
          { text: "Sea otters rely on clever habits and physical traits to survive in cold ocean water.", ok: true, why: "Yes! A main idea is a complete claim that covers ALL the supporting details under one umbrella." },
          { text: "Sea otters wrap themselves in kelp at night.", ok: false, why: "That's only ONE supporting detail — it leaves out the stones and thick fur." }
        ]
      },
      tension: {
        already: "You can spot how a passage is structured.",
        stuck: "Students routinely confuse a 2-word topic, one vivid detail, the main idea, and a full summary.",
        growth: "Use the Umbrella Test: Topic = label; Main Idea = 1 complete umbrella claim; Details = proof under the umbrella; Summary = main idea + key steps in your own words."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Main Idea (The Umbrella)",
          sentence: "Honeybees communicate food locations through precise dances.",
          note: "Broad enough to cover every paragraph, specific enough to say something true."
        },
        {
          kind: "bad",
          tag: "Too Narrow (Detail) vs. Too Vague (Topic)",
          sentence: "Detail: “The waggle dance points toward the sun.”  |  Topic: “Bees”",
          note: "A detail covers only one corner; a topic isn't even a complete thought."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Umbrella Extractor",
        title: "Find the Main Idea — Not a Detail!",
        prompt: "Click the ONE sentence in each passage that acts as the umbrella covering all the other sentences.",
        cases: [
          {
            prompt: "Click the main idea sentence of this passage on desert survival.",
            segments: [
              { text: "Desert animals survive scorching heat through specialized bodies and nighttime habits.", ok: true, why: "Yes! Every following sentence (big ears, underground burrows, nighttime hunting) sits right under this umbrella." },
              { text: "Fennec foxes release body heat through their oversized ears.", ok: false, why: "Supporting detail — covers only foxes." },
              { text: "Kangaroo rats stay cool in sealed burrows until sunset.", ok: false, why: "Supporting detail — covers only kangaroo rats." },
              { text: "Many desert snakes hunt only after the sand cools down at night.", ok: false, why: "Supporting detail — covers only snakes." }
            ]
          },
          {
            prompt: "Watch out — the main idea isn't always Sentence 1! Click the umbrella sentence.",
            segments: [
              { text: "In 1807, Noah Webster began spending twenty years tracing word origins.", ok: false, why: "Specific historical detail." },
              { text: "He standardized American spellings like 'color' and 'center' so schools shared one system.", ok: false, why: "Supporting detail." },
              { text: "Through decades of patient work, Webster built the first truly American dictionary.", ok: true, why: "Spot on! Here the umbrella sits at the end, tying the 20 years and spelling changes together." }
            ]
          }
        ]
      },
      rule: "A topic is a short label ('desert animals'). The main idea is the central claim the passage makes about that topic — broad enough to cover all supporting details. A summary condenses the main idea plus the essential key points in your own words without personal opinions or tiny trivia.",
      anchor: "Umbrella Test: If a sentence leaves out half the passage, it's a detail. If it isn't a full claim, it's only a topic.",
      terms: [
        { en: "main idea", zh: "中心思想", def: "The central claim a passage develops about its topic." },
        { en: "summary", zh: "内容摘要", def: "A brief restatement of the main idea and key points in your own words." }
      ],
      transfer: {
        prompt: "Which line is a genuine SUMMARY of a 3-paragraph story where Maya loses a borrowed compass, retraces the muddy trail in the rain, and returns it cleaned?",
        options: [
          { text: "Maya's boots got muddy near the creek.", ok: false, why: "Only one tiny detail." },
          { text: "After losing a borrowed compass, Maya searched the rainy trail until she found and returned it.", ok: true, why: "Captures the whole arc concisely in plain words with no fluff." },
          { text: "You should always take care of things you borrow.", ok: false, why: "That's a moral/lesson, not a summary of what happened!" }
        ],
        repair: "Separate 'what happened' (Summary) from 'one corner of the story' (Detail) and 'life lesson' (Moral)."
      },
      recall: [
        {
          id: "rec-topic-vs-main",
          front: "“Volcanoes” vs. “Undersea volcanoes slowly build new islands over thousands of years.”",
          q: "Which is the topic and which is the main idea?",
          back: "“Volcanoes” = Topic (主题词). The full claim = Main Idea (中心思想)."
        }
      ]
    },
    {
      id: "fact-opinion-intent",
      num: 6,
      title: "Fact, Opinion & Author's Purpose",
      question: "Why can a sentence sound completely confident — and still be an opinion rather than a fact?",
      probe: {
        prompt: "Read: “Everyone knows that winter hiking is far more exciting than summer hiking.” Fact or opinion?",
        options: [
          { text: "Fact — it says 'Everyone knows'.", ok: false, why: "Watch out for sneaky boosters like 'Everyone knows'! You can't verify 'more exciting' on a scale or calendar." },
          { text: "Opinion — 'more exciting' is a value judgment you can't prove with a measurement.", ok: true, why: "Exact test! Facts can be checked and proven true or false; opinions express judgments or preferences." }
        ]
      },
      tension: {
        already: "You can extract a passage's main idea and structure.",
        stuck: "Persuasive writers blend real facts with strong opinions, making it easy to mistake a convincing argument for neutral information.",
        growth: "Apply the Checkability Test to separate facts from opinions, then identify the author's primary purpose (inform, persuade, or entertain)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Checkable Fact",
          sentence: "The city library added 1,200 new books in March.",
          note: "You can check the catalog records to prove this true or false."
        },
        {
          kind: "warn",
          tag: "Value Opinion (Persuasive Push)",
          sentence: "The library should stay open until nine every night.",
          note: "Signal words like 'should', 'best', 'worst', 'unfair' flag an opinion."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Fact vs. Opinion Scanner",
        title: "Spot the Hidden Opinion Inside Informative Facts",
        prompt: "Click the ONE sentence in each persuasive paragraph that is an OPINION rather than a checkable fact.",
        cases: [
          {
            prompt: "Click the opinion sentence in this neighborhood park letter.",
            segments: [
              { text: "Cedar Park covers twelve acres along the east side of town.", ok: false, why: "Checkable fact (city map/records)." },
              { text: "Last year, volunteers planted forty native oak saplings near the pond.", ok: false, why: "Checkable fact (planting count)." },
              { text: "Walking under those young trees is the most peaceful experience in our entire county.", ok: true, why: "Opinion! 'most peaceful' is a personal judgment — no meter can prove it." },
              { text: "The park gates open daily at 6:00 a.m.", ok: false, why: "Checkable fact (posted schedule)." }
            ]
          },
          {
            prompt: "Now spot the sentence that reveals the author's PERSUASIVE intent (calling the reader to act).",
            segments: [
              { text: "Plastic bags take decades to break down in landfills.", ok: false, why: "Informative fact used as evidence." },
              { text: "A single canvas tote can replace hundreds of thin plastic bags.", ok: false, why: "Checkable comparison fact." },
              { text: "Every shopper ought to keep two reusable bags in the trunk starting today.", ok: true, why: "Yes! 'ought to' + call to action proves the author's purpose is to PERSUADE, not merely inform." }
            ]
          }
        ]
      },
      rule: "A fact can be checked and verified with records, observation, or measurement. An opinion expresses a judgment, belief, or preference (often signaled by should, ought, best, worst, unfair). Author's purpose is the primary goal: inform (teach facts), persuade (convince you to agree or act), or entertain (tell an engaging story or joke).",
      anchor: "Fact Test: 'How could I check this?' No measurement or record possible → Opinion.",
      terms: [
        { en: "fact vs. opinion", zh: "事实 vs. 观点", def: "Verifiable information vs. personal judgment or preference." },
        { en: "author's purpose / intent", zh: "作者意图", def: "Why the author wrote the piece: to inform, persuade, or entertain." }
      ],
      transfer: {
        prompt: "An article lists exact bike-lane safety statistics and ends with: “Therefore, the town council must fund the Elm Street bike path this spring.” What is the author's primary purpose?",
        options: [
          { text: "Purely to inform", ok: false, why: "Facts are included, but they serve a clear push to take action ('must fund')." },
          { text: "To persuade (using facts to back a recommendation)", ok: true, why: "Strong persuasive writing uses real facts as ammunition for an opinion." },
          { text: "To entertain", ok: false, why: "This is a civic argument, not a story or humorous sketch." }
        ],
        repair: "Check the ending claim ('must fund'): when an author uses real facts to push you toward a decision, the overall purpose is Persuade, not Inform."
      },
      recall: [
        {
          id: "rec-fact-vs-opinion",
          front: "“Mars has two moons.” vs. “Mars is the most fascinating planet in our solar system.”",
          q: "Why is the first a fact and the second an opinion?",
          back: "Two moons can be verified by observation (Fact 事实). 'Most fascinating' is a value judgment (Opinion 观点)."
        }
      ]
    }
  ]
};
