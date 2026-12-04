export const diagnostic = {
  title: "Reading Checkup",
  subtitle: "8 reading traps. Zero rote trivia. Earn your shareable Reading Detective License.",
  questions: [
    {
      id: "r1",
      prompt: "A student reads “The milk is not in the fridge” smoothly as “The milk is in the fridge.” What failed?",
      options: [
        { text: "Nothing — smoothness proves fluency.", ok: false, why: "Smoothly reading the opposite sentence fails accuracy (and therefore fluency too)." },
        { text: "Accuracy — dropping one tiny word flipped the meaning.", ok: true, why: "Exact words come first. Accuracy is non-negotiable." }
      ]
    },
    {
      id: "r2",
      prompt: "“Nell walked to the bank with her umbrella.” Which sense of 'bank' does this sentence prove?",
      options: [
        { text: "Money building — people carry umbrellas downtown.", ok: false, why: "People also carry umbrellas beside a river! Neither sense is ruled out." },
        { text: "Unsettled — you need a decisive clue before choosing.", ok: true, why: "Great restraint! Refusing to guess when context is thin is elite reading." }
      ]
    },
    {
      id: "r3",
      prompt: "“‘I found the hidden path!’ shouted Maya as she waved.” What point of view is this?",
      options: [
        { text: "First person (because of 'I').", ok: false, why: "'I' sits inside Maya's spoken quote! Always check the narrator outside quotation marks." },
        { text: "Third person (narrator calls her 'Maya' and 'she').", ok: true, why: "You dodged the #1 POV trap!" }
      ]
    },
    {
      id: "r4",
      prompt: "A novel follows a made-up fifth-grader living through the real 1906 earthquake. What genre is it?",
      options: [
        { text: "Historical fiction", ok: true, why: "Invented character + real historical era = Historical fiction." },
        { text: "Biography", ok: false, why: "Biographies tell the true life of a real person." }
      ]
    },
    {
      id: "r5",
      prompt: "Which statement is a true THEME rather than a topic or plot summary?",
      options: [
        { text: "Courage.", ok: false, why: "One word is only a topic." },
        { text: "Honesty often costs comfort at first, yet builds trust that lasts.", ok: true, why: "Complete universal insight with zero specific character names." }
      ]
    },
    {
      id: "r6",
      prompt: "“Nora likes warm cocoa.” Is that a simile?",
      options: [
        { text: "Yes — it has the word 'like'.", ok: false, why: "'likes' is just a verb meaning 'enjoys' — nothing is being compared!" },
        { text: "No — a simile must compare two unlike things.", ok: true, why: "Always check the relation, never just the spelling." }
      ]
    },
    {
      id: "r7",
      prompt: "Cal broke the window and tells Dad, “I wasn't even outside,” hoping not to get caught. Is that verbal irony?",
      options: [
        { text: "No — that's a plain lie meant to deceive.", ok: true, why: "Verbal irony expects the listener to catch the contrast; a lie tries to hide it." },
        { text: "Yes — he said the opposite of the truth.", ok: false, why: "Opposite words meant to trick someone = a lie, not irony." }
      ]
    },
    {
      id: "r8",
      prompt: "A poem has a steady, marching beat in every line, yet ZERO rhyming words. What form is it?",
      options: [
        { text: "Blank verse", ok: true, why: "Regular meter + no rhyme = Blank verse." },
        { text: "Free verse", ok: false, why: "Free verse skips BOTH regular meter and fixed rhyme." }
      ]
    }
  ],
  rank(score, total) {
    if (score === total) {
      return {
        title: "MASTER READING DETECTIVE",
        tagline: "Not a single POV trap, red herring, or fake simile slipped past your radar."
      };
    }
    if (score >= 6) {
      return {
        title: "SHARP TEXT ARCHITECT",
        tagline: "You read far past the surface words — just 1 or 2 sneaky boundary traps left."
      };
    }
    if (score >= 4) {
      return {
        title: "APPRENTICE CLUE TRACKER",
        tagline: "Solid instincts! A quick run through the Evidence & Poetry labs will lock the rest in."
      };
    }
    return {
      title: "CURIOUS READER IN TRAINING",
      tagline: "Great baseline — Stage 1 takes 5 minutes and sharpens how you read every line."
    };
  }
};
