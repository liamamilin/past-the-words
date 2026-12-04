export const stage3 = {
  id: 3,
  title: "Story Mechanics",
  zh: "故事引擎",
  summary: "Open the hood of fiction, drama, and mysteries to see how plot arcs, characters, POV, and clues drive a reader forward.",
  lessons: [
    {
      id: "plot-and-time",
      num: 7,
      title: "The Five-Stage Plot Arc, Flashback & Foreshadowing",
      question: "What makes a turning point the CLIMAX — and how do authors bend time backward or plant hints forward?",
      probe: {
        prompt: "Early in a story, a boy notices one loose nail on a dock plank. Two chapters later, his backpack strap snags on that exact nail during a storm. What was that early mention doing?",
        options: [
          { text: "A flashback to the past", ok: false, why: "It didn't jump backward in time — it pointed FORWARD to something that hasn't happened yet!" },
          { text: "Planting a forward hint so the later snag feels earned", ok: true, why: "Exactly! Planting an early clue for a later event is foreshadowing." }
        ]
      },
      tension: {
        already: "You can summarize what happens in a story from beginning to end.",
        stuck: "Not every exciting scene is the climax — and stories don't always march straight forward in clock time.",
        growth: "Map the five plot stages around the irreversible turning point (climax), and separate backward time jumps (flashback) from forward hints (foreshadowing)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Flashback (Backward) vs. Foreshadowing (Forward)",
          sentence: "Flashback: jumps back to a past memory.  |  Foreshadowing: drops a quiet hint about what's coming.",
          note: "Check the arrow of time: looking BACK = flashback; hinting FORWARD = foreshadowing."
        },
        {
          kind: "warn",
          tag: "Rising Action vs. Climax",
          sentence: "Rising Action: tension climbs.  |  Climax: the decisive turning point where the outcome tips.",
          note: "After the climax, the main question is settled and events wind down (falling action → conclusion)."
        }
      ],
      toy: {
        type: "plot",
        title: "Build the 5-Stage Plot Mountain",
        prompt: "Pick a story beat below, then click its circle on the SVG Plot Mountain.",
        beats: [
          { id: "b3", slot: "climax", short: "Rope snaps; choice!", text: "Halfway across the swollen creek, the guide rope snaps and Maya must leap to catch the supply pack or steady Leo.", why: "This is the decisive turning point where everything is on the line (Climax)." },
          { id: "b1", slot: "intro", short: "Meet Maya & creek", text: "Maya and Leo pack supplies at Cedar Camp while dark clouds gather over the ridge.", why: "Introduces the characters, setting, and starting situation (Introduction)." },
          { id: "b5", slot: "conclusion", short: "Safe at camp", text: "Back by the warm stove, Maya grins as Leo hangs the dry map on the wall for next summer.", why: "Wraps up the final resting state of the story (Conclusion)." },
          { id: "b2", slot: "rising", short: "Storm hits; bridge out", text: "Rain floods the footbridge, forcing them to rig a rope crossing before sunset.", why: "Complications build tension toward the turning point (Rising Action)." },
          { id: "b4", slot: "falling", short: "Pulls Leo ashore", text: "Maya lets the pack go, grabs Leo's wrist, and hauls him safely onto the far bank.", why: "Immediate aftermath right after the decisive choice (Falling Action)." }
        ],
        okWhy: "Clean 5-stage arc! Notice how the Climax is the exact hinge where Maya's choice settles the story's tension."
      },
      rule: "Plot organizes events across five stages: introduction (characters/setting), rising action (climbing complications), climax (the decisive turning point), falling action (immediate aftermath), and conclusion (final resolution). Flashback interrupts the present to show an earlier event; foreshadowing plants an early hint about a later event.",
      convention: "The 5-stage 'plot mountain' (Freytag's pyramid) is a helpful analytical convention, not a rigid law — some stories start in the middle of action or leave open endings.",
      anchor: "Climax = the point of no return. Flashback = arrow BACK in time. Foreshadowing = clue pointing FORWARD.",
      terms: [
        { en: "plot (5 elements)", zh: "情节五要素", def: "Introduction, rising action, climax, falling action, and conclusion." },
        { en: "flashback / foreshadowing", zh: "倒叙 / 伏笔", def: "Jumping back to a past scene vs. dropping an early clue about a future event." }
      ],
      transfer: {
        prompt: "While waiting at the train station, Grandfather smells coal smoke and suddenly remembers his first ride at age ten in 1962. What device is the author using?",
        options: [
          { text: "Foreshadowing", ok: false, why: "This looks back to 1962, not forward to a future event." },
          { text: "Flashback", ok: true, why: "The present scene pauses to jump backward into a past memory." },
          { text: "Climax", ok: false, why: "It's a time shift, not the story's decisive turning point." }
        ],
        repair: "Check the Time Arrow: 1962 is BEHIND the present scene → Flashback. A hint about something NOT YET happened → Foreshadowing."
      },
      recall: [
        {
          id: "rec-flash-fore",
          front: "A character remembers a storm from five years ago vs. notices a tiny crack in the dam early in Chapter 1.",
          q: "Which is flashback and which is foreshadowing?",
          back: "Five years ago = Flashback (倒叙). Tiny crack hinting at a later break = Foreshadowing (伏笔)."
        }
      ]
    },
    {
      id: "character-setting-mood",
      num: 8,
      title: "Characters, Setting & Mood",
      question: "What turns a cardboard sidekick into a multidimensional character — and how does setting create mood?",
      probe: {
        prompt: "Compare two characters: (A) A greedy merchant who ONLY shouts about gold in every scene. (B) A stubborn captain who barks orders yet secretly leaves his warm coat for the youngest deckhand. Which one feels multidimensional?",
        options: [
          { text: "Character A — he has a very strong, clear trait.", ok: false, why: "Having just ONE single trait makes a character flat (one-dimensional)." },
          { text: "Character B — he holds competing traits and surprises you.", ok: true, why: "Yes! Multidimensional characters have depth, mixed feelings, and room to grow." }
        ]
      },
      tension: {
        already: "You can name the main character and where a story takes place.",
        stuck: "Readers often stop at 'the setting is a forest' without noticing how time, place, and sensory details engineer the reader's emotional mood — or how actions reveal character without the narrator spelling it out.",
        growth: "Distinguish protagonist vs. secondary, one-dimensional vs. multidimensional, direct vs. indirect characterization, and setting vs. mood."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Show (Indirect) vs. Tell (Direct)",
          sentence: "Tell: “Nora was generous.”  |  Show: “Nora slid her last dry mittens into Leo's pocket.”",
          note: "Authors characterize through actions, dialogue, thoughts, and how others react."
        },
        {
          kind: "warn",
          tag: "Setting (Where/When) vs. Mood (How It Feels)",
          sentence: "Setting: an attic at midnight.  |  Mood: eerie suspense (or cozy nostalgia!).",
          note: "The same place can create opposite moods depending on the author's word choices."
        }
      ],
      toy: {
        type: "lens",
        badge: "Mood & Character Lens",
        title: "Same Attic, Opposite Moods",
        prompt: "Watch how changing sensory details flips the mood of the exact same setting — and how actions reveal character.",
        scenes: [
          {
            tab: "Mood: Eerie",
            passage: "A single loose shutter banged in the black attic while shadows crawled across the floorboards.",
            targets: ["banged", "black", "crawled"],
            label: "Suspenseful / Eerie Mood",
            zh: "悬疑阴森氛围",
            why: "Same attic, but sharp sounds and dark motion verbs create dread."
          },
          {
            tab: "Mood: Cozy",
            passage: "Rain drummed gently on the cedar roof while warm lamplight glowed over grandpa's old sea chest.",
            targets: ["gently", "warm lamplight glowed"],
            label: "Cozy / Nostalgic Mood",
            zh: "温暖怀旧氛围",
            why: "Soft rhythm and warm light turn the exact same attic into a safe haven."
          },
          {
            tab: "Multidimensional",
            passage: "Captain Briggs snapped at the crew over frayed ropes, yet stayed awake all night mending the boy's torn boots.",
            targets: ["snapped at the crew", "mending the boy's torn boots"],
            label: "Multidimensional Characterization",
            zh: "立体人物塑造",
            why: "Two contrasting actions show real depth — strict on deck, quietly protective underneath."
          }
        ],
        probe: {
          prompt: "Which detail BEST distinguishes 'setting' from 'mood'?",
          options: [
            { text: "Setting is the time and place; mood is the emotional atmosphere the reader feels.", ok: true, why: "Clean boundary! Setting = when/where; Mood = emotional climate." },
            { text: "Setting is always scary; mood is always happy.", ok: false, why: "Any setting can carry any mood depending on how it's written." }
          ]
        }
      },
      rule: "The protagonist drives the central story; secondary characters support or challenge them. One-dimensional characters display a single flat trait; multidimensional characters show layered traits and growth. Characterization reveals who someone is through actions, speech, thoughts, and others' reactions. Setting is time and place; mood is the emotional feeling created for the reader.",
      anchor: "Setting = Clock & Map (when/where). Mood = Weather Inside the Reader (how it feels). Multidimensional = more than one facet.",
      terms: [
        { en: "protagonist / secondary character", zh: "主角 / 次要人物", def: "The central figure of the story vs. supporting figures." },
        { en: "multidimensional / one-dimensional", zh: "立体人物 / 扁平人物", def: "A layered, changing character vs. a single-trait flat character." },
        { en: "characterization", zh: "人物塑造", def: "How an author reveals a character's nature via actions, dialogue, and thoughts." },
        { en: "setting & mood", zh: "背景与氛围", def: "Time and place of the story vs. the emotional feeling evoked in the reader." }
      ],
      transfer: {
        prompt: "In a play, a guard appears in one scene only to shout 'Halt! Who goes there?' and never changes or shows another trait. What kind of character is the guard?",
        options: [
          { text: "Multidimensional protagonist", ok: false, why: "He isn't the central figure and has no layered traits." },
          { text: "One-dimensional secondary character", ok: true, why: "Supports one small moment with a single flat function." },
          { text: "Narrator", ok: false, why: "He is a character inside the scene, not telling the story." }
        ],
        repair: "Check the two independent axes: (1) Central role or supporting role? (Secondary) (2) Layered/changing or single flat trait? (One-dimensional)."
      },
      recall: [
        {
          id: "rec-setting-mood",
          front: "“A lighthouse in November 1890” vs. “tense, lonely dread”",
          q: "Which is setting and which is mood?",
          back: "Time & place (November 1890, lighthouse) = Setting (背景). Emotional feeling (tense, lonely dread) = Mood (氛围)."
        }
      ]
    },
    {
      id: "point-of-view",
      num: 9,
      title: "Point of View, Narrator & Voice",
      question: "Why isn't the narrator the same person as the author — and what changes when 'I' becomes 'she'?",
      probe: {
        prompt: "A story opens: “I gripped the brass rail, hoping nobody noticed my knees shaking.” Who is telling the story?",
        options: [
          { text: "A character inside the story (using 'I / my').", ok: true, why: "Yes! That is first-person view — you are locked inside that character's eyes and thoughts." },
          { text: "An outside voice watching from above.", ok: false, why: "An outside voice would say 'She gripped the brass rail' instead of 'I'." }
        ]
      },
      tension: {
        already: "You can follow characters and plot events.",
        stuck: "Readers mix up the real-world author with the fictional narrator, and miss special voice moves like internal monologue or author intrusion.",
        growth: "Separate Author vs. Narrator, spot 1st vs. 3rd person pronouns outside dialogue, and recognize internal monologue and author intrusion."
      },
      contrasts: [
        {
          kind: "good",
          tag: "First Person vs. Third Person",
          sentence: "1st: “I opened the hatch.”  |  3rd: “Maya opened the hatch.”",
          note: "Check pronouns OUTSIDE quotation marks! Dialogue always has 'I' even in a 3rd-person story."
        },
        {
          kind: "warn",
          tag: "Internal Monologue vs. Author Intrusion",
          sentence: "Internal Monologue: character's unspoken thoughts.  |  Author Intrusion: narrator breaks the wall to address 'Dear Reader'.",
          note: "One zooms deeper inside a character's mind; the other steps outside the story to talk to YOU."
        }
      ],
      toy: {
        type: "lens",
        badge: "POV Camera Switcher",
        title: "Watch the Exact Same Scene Under 4 Camera Angles",
        prompt: "Switch cameras to see what each narrative lens lets you see — and what it hides.",
        scenes: [
          {
            tab: "1st Person",
            passage: "I peered through the frosted glass. My fingers trembled around the key.",
            targets: ["I", "My"],
            label: "First-Person POV",
            zh: "第一人称视角",
            why: "Narrator is a character inside the story ('I, me, my, we'). You see only what they can observe."
          },
          {
            tab: "3rd Person",
            passage: "Maya peered through the frosted glass. “I think it's locked,” she whispered.",
            targets: ["Maya", "she"],
            label: "Third-Person POV (Dialogue Trap!)",
            zh: "第三人称视角",
            why: "Ignore the 'I' inside quotes! Outside dialogue, the narrator uses 'Maya / she'."
          },
          {
            tab: "Internal Monologue",
            passage: "If I turn back now, Leo will think I quit, Maya thought. Yet one slip on this ice could end the race.",
            target: "If I turn back now, Leo will think I quit",
            label: "Internal Monologue",
            zh: "内心独白",
            why: "Unspoken thoughts flowing directly inside a character's head."
          },
          {
            tab: "Author Intrusion",
            passage: "Now, dear reader, you may suppose our hero checked his compass — alas, he did no such thing!",
            target: "Now, dear reader, you may suppose",
            label: "Author Intrusion",
            zh: "作者介入",
            why: "The narrator steps straight out of the story to address the reader directly."
          }
        ],
        probe: {
          prompt: "“‘I found the compass!’ shouted Eli as he raced up the hill.” What point of view is this?",
          options: [
            { text: "First person, because it has the word 'I'.", ok: false, why: "'I' is inside Eli's spoken dialogue! Always check the narrator's words OUTSIDE quotation marks." },
            { text: "Third person, because the narrator calls him 'Eli' and 'he'.", ok: true, why: "Nailed the #1 POV trap! Dialogue doesn't decide POV — narration outside quotes does." }
          ]
        }
      },
      rule: "Point of view is the camera through which the narrator tells the story: first person (I/we, inside the story) or third person (he/she/they, outside the story) — always check narration OUTSIDE quotation marks. The narrator is the storytelling voice, not automatically the real author. Internal monologue reveals unspoken thoughts; author intrusion breaks the frame to speak directly to the reader.",
      anchor: "POV Trap Rule: Cross out everything inside quotation marks first — then check if the narrator says 'I' (1st) or 'he/she' (3rd).",
      terms: [
        { en: "point of view (1st / 3rd person)", zh: "叙事视角（第一/第三人称）", def: "Whether the narrator is an inside participant ('I') or outside observer ('he/she')." },
        { en: "narrator vs. author", zh: "叙述者 vs. 作者", def: "The storytelling voice inside the text vs. the real person who wrote the book." },
        { en: "internal monologue", zh: "内心独白", def: "A character's unspoken private thoughts shown on the page." },
        { en: "author intrusion", zh: "作者介入", def: "When the narrator breaks out of the story to address the reader directly." }
      ],
      produce: {
        title: "POV Quote-Stripper Test",
        prompt: "Erase the quoted words in “‘I dropped my torch!’ yelled Sam as he scrambled up.” Type the ONE pronoun outside the quotes that proves this is 3rd person.",
        items: [
          { label: "Pronoun outside quotation marks", placeholder: "one pronoun", accepts: ["he"], okWhy: "'he' — ignoring 'I/my' inside quotes immediately exposes 3rd-person narration!", missWhy: "Look outside the quotation marks after 'yelled Sam': which pronoun refers to Sam?" }
        ]
      },
      transfer: {
        prompt: "“‘We should hurry,’ Priya told herself as she zipped her pack.” Which POV is this sentence written in?",
        options: [
          { text: "First person (because of 'We')", ok: false, why: "'We' is inside Priya's spoken quote, not the narrator's voice." },
          { text: "Third person (because the narrator uses 'Priya' and 'she')", ok: true, why: "Outside the quotation marks, the narrator refers to her as 'Priya / she'." },
          { text: "Author intrusion", ok: false, why: "The narrator never addresses the reader." }
        ],
        repair: "Mentally erase everything inside the quotation marks: you are left with 'Priya told herself as she zipped her pack.' That immediately exposes third person."
      },
      recall: [
        {
          id: "rec-pov-quotes",
          front: "“‘I won!’ cheered Sam as he leaped in the air.”",
          q: "First person or third person? Why?",
          back: "Third person (第三人称). Ignore pronouns inside quotation marks — the narrator says 'Sam / he'."
        }
      ]
    },
    {
      id: "drama-and-mystery",
      num: 10,
      title: "Reading Plays & Cracking Mysteries",
      question: "How do you read a script with no narrator — and how does a mystery author hide the culprit behind a distraction?",
      probe: {
        prompt: "In a play script you see: `LUCAS (glancing nervously at the locked desk): Nothing went missing here.` Should an actor speak the words inside parentheses aloud?",
        options: [
          { text: "Yes — actors read every word on the page aloud.", ok: false, why: "Words in parentheses/italics are stage directions — instructions for movement and tone, NEVER spoken aloud!" },
          { text: "No — those are stage directions telling the actor how to move and look.", ok: true, why: "Exactly! Plays replace prose narration with stage directions and dialogue." }
        ]
      },
      tension: {
        already: "You know how prose stories use narration, plot, and characters.",
        stuck: "Plays strip away the narrator completely, and mystery stories intentionally plant fake leads (distractions) to pull you off the real culprit's trail.",
        growth: "Read drama through its 5 parts (cast, act, scene, dialogue, stage directions) and read mysteries by testing every clue against culprit vs. distraction."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Drama Architecture",
          sentence: "Cast (who) · Acts & Scenes (big/small divisions) · Dialogue (spoken) · Stage Directions (unspoken actions)",
          note: "Acts are like big chapters; scenes shift when time or place changes."
        },
        {
          kind: "warn",
          tag: "Mystery: Real Clue vs. Distraction (Red Herring)",
          sentence: "Real Clue: narrows down the actual culprit.  |  Distraction: loud suspicious detail that turns out harmless.",
          note: "Detectives test whether a clue truly explains HOW the crime happened."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Mystery & Script Lab",
        title: "Separate Stage Directions, Real Clues & Distractions",
        prompt: "Inspect each script/mystery excerpt and click the exact segment asked for.",
        cases: [
          {
            prompt: "In this mystery note, click the REAL CLUE that points to the true culprit (not the loud distraction!).",
            segments: [
              { text: "The trophy case in the gym was unlocked at noon.", ok: false, why: "That's the crime fact, not who did it." },
              { text: "Sam was seen sprinting down the hallway looking panicked — he was late for band practice.", ok: false, why: "Classic DISTRACTION (red herring)! Looks suspicious at first, yet has an innocent explanation." },
              { text: "Fresh green chalk dust from the art room coated the brass lock, and only Nora held the art-room key that morning.", ok: true, why: "Real clue! Directly links physical evidence (green chalk) to the culprit's opportunity." }
            ]
          },
          {
            prompt: "In this play excerpt, click the STAGE DIRECTION (unspoken instruction).",
            segments: [
              { text: "ACT II, SCENE 1", ok: false, why: "That marks the division of the play (act/scene header)." },
              { text: "DETECTIVE MILLER:", ok: false, why: "That's the speaker label from the cast." },
              { text: "(steps behind the curtain and shines a flashlight onto the dusty sill)", ok: true, why: "Stage direction! Tells the actor what to do physically without speaking those words." },
              { text: "“Look here — someone wiped away only half the footprints.”", ok: false, why: "That's spoken dialogue." }
            ]
          }
        ]
      },
      rule: "Drama tells a story through dialogue (spoken lines) and stage directions (unspoken instructions in italics/parentheses), organized into a cast of characters, acts (major sections), and scenes (smaller shifts in time or place). A mystery builds around a puzzle, clues, a culprit (the one responsible), and distractions (red herrings meant to mislead the detective and reader).",
      convention: "Script formatting — ALL-CAPS speaker names, Roman numerals for Acts (ACT II, SCENE 1), and italics/parentheses for unspoken stage directions — is a theater publishing convention so actors can scan lines at a glance.",
      anchor: "Play = Dialogue (say it) + Stage Directions (do it). Mystery = Clue (proves culprit) vs. Distraction (noise that leads nowhere).",
      terms: [
        { en: "drama (cast, act, scene)", zh: "戏剧（演员表、幕、场）", def: "A story written to be performed, divided into acts and scenes." },
        { en: "stage directions & dialogue", zh: "舞台指示与对白", def: "Unspoken performance cues vs. spoken character lines." },
        { en: "culprit & distraction", zh: "真凶与干扰线索（烟雾弹）", def: "The person behind the mystery vs. a misleading false clue." }
      ],
      transfer: {
        prompt: "In a detective story, the janitor acts grumpy whenever asked questions, yet was proven to be across town at the dentist during the theft. What role does his grumpiness play?",
        options: [
          { text: "Proof he is the culprit", ok: false, why: "He has a verified alibi — grumpiness isn't proof." },
          { text: "A distraction (red herring)", ok: true, why: "It draws the reader's eye away from the real culprit without connecting to the theft." },
          { text: "A stage direction", ok: false, why: "Stage directions appear in play scripts, not prose detective stories." }
        ],
        repair: "Test the detail against the crime: does grumpiness explain HOW the theft happened? No — a loud suspicious detail with an innocent explanation is a Distraction."
      },
      recall: [
        {
          id: "rec-stage-dir",
          front: "In a play script: `(whispers while folding the map)`",
          q: "What is this called, and is it spoken aloud?",
          back: "Stage direction (舞台指示) — NEVER spoken aloud; it tells the actor how to move or speak."
        }
      ]
    },
    {
      id: "predicting-endings",
      num: 11,
      title: "Predicting Endings & Testing Possible Outcomes",
      question: "How do skilled readers predict what will happen next without just wishing for a happy ending?",
      probe: {
        prompt: "In Chapter 1, Leo boasts he never checks weather forecasts and leaves his rain gear behind to travel light. In Chapter 3, dark thunderheads roll over the ridge. Which prediction is grounded in the story's evidence?",
        options: [
          { text: "Leo will find a brand-new tent waiting on the trail.", ok: false, why: "That's wishful thinking with zero setup in the text!" },
          { text: "Leo's habit of skipping forecasts will catch up with him in the storm, forcing him to learn or ask for help.", ok: true, why: "Exact skill! Predicting outcomes combines character habits + foreshadowing clues — never wishful guessing." }
        ]
      },
      tension: {
        already: "You can spot plot stages, character traits, and foreshadowing clues.",
        stuck: "Readers often predict endings from what they WANT to happen rather than what the author's clues actually set up.",
        growth: "Test every predicted outcome against two anchors: character consistency (what this character actually does) and planted clues (what the plot already promised)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Evidence-Based Prediction",
          sentence: "Clue: Leo skips forecasts + thunderheads gather → Outcome: Leo gets caught unprepared.",
          note: "Even if the author adds a twist, a strong prediction fits the clues already on the page."
        },
        {
          kind: "bad",
          tag: "Wishful Guessing",
          sentence: "“A helicopter randomly rescues everyone and hands out hot cocoa.”",
          note: "Zero setup in earlier scenes — breaks the story's cause-and-effect chain."
        }
      ],
      toy: {
        type: "evidence",
        badge: "Outcome Predictor Lab",
        title: "Click the Clue That Predicts the Most Likely Outcome",
        prompt: "In each scene, click the exact detail that makes one ending far more probable than a random guess.",
        cases: [
          {
            prompt: "Prediction: “Maya will refuse to take credit for the winning model boat.” Click the character clue that predicts this outcome.",
            segments: [
              { text: "The harbor race began at ten sharp under bright clouds.", ok: false, why: "Setting detail — says nothing about Maya's choices." },
              { text: "Earlier that week, Maya had walked back to the shop just to return an extra nickel the clerk gave her by mistake.", ok: true, why: "Character consistency clue! Her established honesty predicts she won't claim unfair credit." },
              { text: "The boat's sail was stitched from striped canvas.", ok: false, why: "Physical description — doesn't predict her moral choice." }
            ]
          },
          {
            prompt: "Prediction: “The attic door will lock behind them during the search.” Click the planted foreshadowing clue.",
            segments: [
              { text: "Grandpa's attic smelled of cedar chests and old maps.", ok: false, why: "Atmospheric setting detail." },
              { text: "Before climbing up, Aunt Mei warned, 'Prop that brass wedge under the door — the latch clicks shut on its own if a breeze hits.'", ok: true, why: "Planted setup! Warning about the self-locking latch + wedge sets up the exact complication to come." },
              { text: "Two boxes of winter skates sat beside the dormer window.", ok: false, why: "Background detail with no causal link to the door." }
            ]
          }
        ]
      },
      rule: "Predicting endings and possible outcomes is forward inference: combine established character traits, cause-and-effect chains, and planted foreshadowing clues to project what logically follows — and revise your prediction whenever new evidence arrives.",
      anchor: "Prediction Formula: Character Habit + Planted Clue = Likely Outcome (never wishful thinking).",
      terms: [
        { en: "predicting outcomes", zh: "预测结局与走向", def: "Using character traits and plot clues to anticipate what will logically happen next." }
      ],
      transfer: {
        prompt: "A story introduces a shy boy who has practiced one piano piece every morning for six months, even after his first audition went badly. On recital night, a string snaps mid-song. Which ending fits the evidence best?",
        options: [
          { text: "He gives up piano forever and takes up sailing.", ok: false, why: "Contradicts his established six-month perseverance." },
          { text: "He pauses briefly, adapts around the broken note, and finishes the piece steadily.", ok: true, why: "Directly supported by his demonstrated discipline and resilience after an earlier setback." },
          { text: "The piano magically repairs itself in a flash of green light.", ok: false, why: "Breaks the realistic genre contract with zero fantasy setup." }
        ],
        repair: "Check the two anchors: (1) his proven habit (kept practicing after a bad audition) and (2) the realistic genre. Pick the outcome that obeys both."
      },
      recall: [
        {
          id: "rec-predict-basis",
          front: "What TWO text anchors separate a strong prediction from a random guess?",
          q: "Name both anchors.",
          back: "1) Established character traits/habits + 2) Planted plot/foreshadowing clues (人物习惯 + 伏笔线索)."
        }
      ]
    }
  ]
};
