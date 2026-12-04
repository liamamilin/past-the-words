/* Stage 4a — A whole work: who speaks, who acts, what shape, what kind. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  var T = root.PTWTrails;
  T.push({
    id: "t9",
    stage: 4,
    seed: "You can say what a passage is mainly about, what lesson it will pay, and what it will not. Who is allowed to know the things this telling claims?",
    seedGloss: "文章的意思能说清了，可是叙述里那些话，到底谁有资格知道？",
    chips: ["The author is not the “I.”", "A wall is a better test than a pronoun.", "The room did not hear that sentence."],
    endTitle: "The author, the narrator, and the character are not one person.",
    nextSeed: "You can tell the author, the narrator, and a character apart, and you can test what the voice can know. Who is the story about, and what is the place doing?",
    findings: [
      ["01", "Title and author", "The title is the work’s name. The author is the person who wrote it, outside the story."],
      ["02", "Narrator", "The narrator is the voice telling. A character is in the story. The author wrote both and is not automatically either."],
      ["03", "First person", "“I” stands inside one person. The test is what that side can know."],
      ["04", "Third person", "“She” does not mean the voice knows everything, and it does not mean the author is speaking as himself."],
      ["05", "Author intrusion", "The telling stops the scene to comment to the reader from outside it."],
      ["06", "Dialogue and monologue", "Speech is in the room. Interior monologue is wording the room does not receive, and it can be false."]
    ],
    steps: [
      {
        id: "t9s1",
        concepts: ["title", "author"],
        tag: "THE SEED · 01",
        title: "The name on the story is not a person inside it",
        intro: "You can discuss the confession and still not know who made the story.",
        bridgeTitle: "“The Cracked Cup” does not walk into the kitchen",
        bridge: "Start with the outside of the work. The title is the name printed on the piece. The author is the real person who created it. Neither one is automatically a character in the story. A title such as The Cracked Cup may point toward an important object, but the cup does not tell the story. The author may choose a narrator who says “I,” but that does not make the author the speaker. Before you analyze a story, keep three places separate: the title on the cover, the author who made the work, and the voice inside the work.",
        anchor: "Title names the work. Author names the writer. Neither is automatically a character.",
        eyebrow: "PLAY 01 · THE OUTSIDE",
        playTitle: "What can the title do?",
        playLead: "The story is called “The Cracked Cup.” The byline says A. Okonkwo.",
        focus: "A hint is not a summary, and a byline is not a character.",
        next: "Continue",
        tasks: [
          {
            kind: "choice",
            prompt: "What is the title allowed to be?",
            options: [
              { t: "Proof that the theme is “cups are fragile.”", ok: false, say: "A title can hint at an object. It does not state a theme. You still have to read the turn." },
              { t: "The name of the work, and a possible hint, not a character who acts.", ok: true, say: "Title (标题) is the work’s name. Use it as a clue if the story cashes it. Do not treat it as a person in the kitchen or as a finished main idea." },
              { t: "The narrator. Titles tell stories.", ok: false, say: "The title does not speak the sentences. Someone’s voice does. You have not met that voice yet." }
            ]
          },
          {
            kind: "choice",
            label: "The byline",
            prompt: "Who is A. Okonkwo here?",
            options: [
              { t: "Nell, because the story uses her name more often.", ok: false, say: "Nell is a character. Frequency of a name does not make that person the author (作者)." },
              { t: "The writer of the story, outside the events.", ok: true, say: "The author is the real writer. The author made Nell. The author is not Nell unless the piece is actually an autobiography, which this byline and this story do not claim." },
              { t: "The theme, because a name at the top is an idea.", ok: false, say: "A name is a person. An idea would be a sentence the story supports. You mixed the byline with the theme." }
            ]
          }
        ],
        name: { title: "Title (标题) and author (作者)", body: "The title is the name of the work. It can hint at a person, a place, or a problem. It is not the plot, the theme, or a character who acts. The author is the person who wrote the work, outside the story’s events. Do not decide the author is the character whose name appears most. That mistake makes every later voice question impossible." },
        exit: "You can keep the writer outside. The voice telling the sentences is still unnamed, and it may not be the writer."
      },
      {
        id: "t9s2",
        concepts: ["narrator"],
        tag: "GROWTH · 02",
        title: "The voice in the kitchen is not the byline",
        intro: "Someone is wording the events. That someone may be a character, and may not be the author.",
        bridgeTitle: "“I hid the cup” can be true in the story while A. Okonkwo never hid a cup",
        bridge: "Now listen to the voice telling the story: “I hid the cup in my sleeve.” The word I belongs to the narrator. The narrator may also be a character who takes part in the events. The author is the person who wrote those words. An author can invent a narrator who is frightened, mistaken, or dishonest. So do not write “the author hid the cup” just because the narrator says “I.” Ask who is speaking inside the story, and then ask who created the story. They can be different people.",
        anchor: "Narrator tells. Character is in the story. Author writes. Count them before you merge them.",
        eyebrow: "PLAY 02 · THREE NAMES",
        playTitle: "Who hid the cup in the story?",
        playLead: "Byline: A. Okonkwo. First sentence: “I hid the cup in my sleeve,” Nell says in the telling.",
        focus: "Writing a sentence is not living it.",
        next: "Continue",
        tasks: [
          {
            kind: "choice",
            prompt: "Who is the “I” that hid the cup?",
            options: [
              { t: "A. Okonkwo, the author, because “I” means the writer.", ok: false, say: "“I” means the narrator in a first-person story. The author is outside. Merging them turns fiction into a confession by the writer." },
              { t: "The narrator, who is also the character Nell in this telling.", ok: true, say: "Narrator (叙述者) is the voice telling. A character (人物) is someone in the story. Here they are the same person. The author still is not. That is the split." },
              { t: "The title. “The Cracked Cup” is speaking.", ok: false, say: "The title does not tell. You already separated it. Do not bring it back as a voice." }
            ]
          },
          {
            kind: "choice",
            label: "A third-person opening",
            prompt: "A different story starts, “Nell hid the cup,” and never says “I.” Who tells it?",
            options: [
              { t: "Nell, because she is the one who hid it.", ok: false, say: "She did the action. The voice saying “Nell hid” is standing outside her name. The doer and the teller have split." },
              { t: "A narrator who is not using Nell’s “I.” Nell is a character. The author is still outside both.", ok: true, say: "You can have a narrator who is not the main character. The author remains the writer. Three roles, even when one page looks simple." },
              { t: "No one. Third person means the story tells itself.", ok: false, say: "Someone’s words are still choosing what you learn. That voice is the narrator. “Tells itself” hides the voice so you cannot ask what it knows." }
            ]
          }
        ],
        name: { title: "Narrator, character, author", body: "The narrator is the voice that tells the story. A character is a person in the story. The author is the writer, outside the story. In a first-person story the narrator is a character. In a third-person story the narrator may stand outside the characters. The author is not the narrator just because both are “the one responsible.” The author is responsible for making the story. The narrator is responsible, inside the fiction, for telling it." },
        exit: "You can count three roles. You still need the test for what the “I” is allowed to know."
      },
      {
        id: "t9s3",
        concepts: ["pov-first"],
        tag: "GROWTH · 03",
        title: "This side of the door cannot see through it",
        intro: "A pronoun is a hint. The wall is the test.",
        bridgeTitle: "“I was still holding the question” cannot report what she wanted",
        bridge: "First-person point of view uses a narrator who speaks as I or we. That narrator may tell what they see, hear, remember, and think. But ask what the narrator could actually know. If the narrator stands in the hall with a closed door, the narrator can report the door closing and their own unanswered question. They cannot automatically report what a person behind the door is thinking. First person gives us a particular person's view, not a camera floating everywhere. When you read, mark what the narrator knows directly and what the narrator is only guessing.",
        anchor: "First person stands inside one person. Ask what that side can know.",
        eyebrow: "PLAY 03 · THIS SIDE",
        playTitle: "What can this voice know?",
        playLead: "“The door closed. I was still holding the question I had not asked.”",
        focus: "A feeling on the other side of the door is a guess, not a report.",
        next: "Continue",
        tasks: [
          {
            kind: "choice",
            prompt: "Which of these can this first-person voice actually know?",
            options: [
              { t: "She wanted the quiet.", ok: false, say: "Wanting is on the other side of the door. This voice would be guessing. First person (第一人称) does not get a free pass into other minds." },
              { t: "I had not asked yet.", ok: true, say: "The unasked question is in this speaker. That is on their side of the door. Point of view is this limit, not a sticker that says “I.”" },
              { t: "What the door itself wanted.", ok: false, say: "The door has a latch, not a motive, in this realistic line. You gave a thing a mind the sentence does not have." }
            ]
          },
          {
            kind: "choice",
            label: "A new “I”",
            prompt: "“I saw Cal’s hands shake. I knew he was remembering a different kitchen.” Which half breaks the limit?",
            options: [
              { t: "Seeing the hands. Eyes cannot do that.", ok: false, say: "Seeing is exactly what this “I” can do. The hands are on this side of the senses." },
              { t: "Knowing the memory. The voice cannot see inside his past unless he shows it.", ok: true, say: "The shake is evidence. The specific memory is a mind on the other side. A first-person narrator may guess it, and must not report it as known. That is the wall." },
              { t: "Neither. “I” may report anyone’s memory.", ok: false, say: "Then the pronoun would be decoration. The point of view would have no limit, which means you could not be wrong. That is not a point of view." }
            ]
          },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Ticket in My Pocket",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-ticket-pocket",
                  "label": "Narrative · The Ticket in My Pocket",
                  "type": "narrative",
                  "passage": "I kept the ticket in my coat pocket for three days. It was folded twice, and the ink had begun to fade where my thumb touched it. I had planned to show it to Dad after dinner, but each evening he came home tired and went straight to the kitchen to make tea.\n\nOn Thursday, I placed the ticket beside his keys. He picked it up and read the date. \"You saved the seat?\" he asked.\n\nI nodded. The ticket was for the school concert, where my class would play the short piece we had practiced since September. Dad put it back beside the keys. \"I'll be there,\" he said.\n\nI had carried the ticket because I wanted him to know. I had not known how to ask.",
                  "wordCount": 128,
                  "questions": [
                    {
                      "prompt": "What does the first-person narrator reveal that an outside observer might not know?",
                      "options": [
                        {
                          "t": "The narrator wanted Dad to attend but was unsure how to ask",
                          "ok": true,
                          "say": "The narrator directly shares a private wish and uncertainty."
                        },
                        {
                          "t": "Dad had already bought a ticket for himself",
                          "ok": false,
                          "say": "The passage says the narrator saved a seat; it does not say Dad bought a ticket."
                        },
                        {
                          "t": "The class had stopped practicing in September",
                          "ok": false,
                          "say": "The class had practiced since September, not stopped then."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

        ],
        name: { title: "First-person point of view (第一人称)", body: "First-person point of view is told by an “I” who is a character. That voice can report its own thoughts, words, and what it can sense. It cannot honestly report another person’s private thoughts or a scene it did not witness, except as a guess. The pronoun is the hint. The test is the wall: could this person know that?" },
        exit: "You can test an “I.” A “she” is about to look like freedom from the wall, and it is not."
      },
      {
        id: "t9s4",
        concepts: ["pov-third"],
        tag: "GROWTH · 04",
        title: "Standing outside her name is not seeing through the wall",
        intro: "Third person can be locked to one person’s knowledge, or it can tell you things she does not know.",
        bridgeTitle: "“She did not know he was still outside” admits a limit and uses a “she”",
        bridge: "Third-person point of view tells the story using names or pronouns such as she, he, and they. That tells you the grammatical point of view, but it does not tell you how much the narrator knows. A narrator may stay close to one character and report only what she sees. Another narrator may tell readers what several characters think. In “She did not know he was still outside,” the narrator gives us information the character lacks. Do not assume that every third-person narrator knows everything. Look at the actual information the voice gives you.",
        anchor: "Could this voice know that? The test did not retire when “I” left.",
        eyebrow: "PLAY 04 · THE OTHER PRONOUN",
        playTitle: "What does this “she” allow?",
        playLead: "She closed the door. She did not know he was still outside.",
        focus: "Outside a person is not the same as seeing through every wall.",
        next: "Continue",
        tasks: [
          {
            kind: "choice",
            prompt: "What is this voice doing?",
            options: [
              { t: "It knows everyone’s reasons because it says “she,” not “I.”", ok: false, say: "The sentence just told you she does not know something. A pronoun change is not all-knowing. Third person (第三人称) can be limited." },
              { t: "It can report a fact she misses: he is outside. It still has not entered her reasons.", ok: true, say: "This narrator stands where it can see both sides of the door, and it does not claim her motive. Point of view is the amount of knowledge the voice uses, not the grammar label alone." },
              { t: "It is the author correcting Nell in his own voice.", ok: false, say: "The author wrote it. The narrator is telling the scene. You do not hear the author step out to lecture. That would be a different move." }
            ]
          },
          {
            kind: "choice",
            label: "A tighter third person",
            prompt: "New version: “She closed the door. The hall, she thought, was finally empty.” What is limited?",
            options: [
              { t: "Nothing. Third person is always unlimited.", ok: false, say: "This version only gives you her thought. If the hall is not empty, she can be wrong. The voice is staying with her knowledge." },
              { t: "The voice is with her thought. It has not shown the hall from the other side.", ok: true, say: "Third person limited stays near one character’s knowledge. Third person can also be wider, as in the last example. You tell them apart by what the voice claims to know, not by the word “she.”" },
              { t: "It became first person, because a thought appeared.", ok: false, say: "A thought can be reported in third person. “She thought” is not “I thought.” The pronoun test still matters, and the wall test matters more." }
            ]
          }
        ],
        name: { title: "Third-person point of view (第三人称)", body: "Third-person point of view uses names and pronouns such as “she” and “he,” not a narrator’s “I.” It is not the author speaking as himself. It is not automatically unlimited. A third-person voice may stay with one character’s knowledge, or it may show what that character does not know. Apply the same wall test. If the voice reports a thought, ask whose. If it reports a fact the character misses, notice that the voice is wider than the character." },
        exit: "You can test both pronouns. A voice can still step out of the scene and talk to you about the story, which neither of these examples did."
      },
      {
        id: "t9s5",
        concepts: ["author-intrusion"],
        tag: "GROWTH · 05",
        title: "The scene stopped so someone could talk to you",
        intro: "Reporting a thought is not the same as leaving the kitchen to address the reader.",
        bridgeTitle: "“You may think she was cruel. She was not.” is no longer the hall",
        bridge: "Sometimes the story pauses and the narrator speaks directly to the reader. For example: “You may think she was cruel. She was not. Reader, stay with her a moment.” This is not a character speaking in the kitchen. It is not a thought Nell has inside her head. The voice has stepped outside the scene to guide the reader's response. That is author intrusion, sometimes called direct address or narrator intrusion. To recognize it, ask: Could a person in the scene hear these words? If not, the narrator may be speaking to us rather than continuing the action.",
        anchor: "If the scene pauses and the voice turns to the reader about the story, the telling has stepped out.",
        eyebrow: "PLAY 05 · THE PAUSE",
        playTitle: "Which sentence leaves the room?",
        playLead: "Do not call every narrator sentence an intrusion. Most telling is just telling.",
        focus: "Intrusion addresses the reader, or judges the story from outside the scene.",
        next: "Continue",
        tasks: [
          {
            kind: "choice",
            prompt: "Which is author intrusion?",
            options: [
              { t: "She thought, “The hall is empty.”", ok: false, say: "That is her thought, inside the scene. The room’s time does not stop so a writer can lecture. You will name unheard thought in the next step. It is not this." },
              { t: "You may think she was cruel. She was not. Reader, stay with her.", ok: true, say: "Author intrusion (作者闯入) is the voice stepping out of the scene to speak to the reader about the story. The scene pauses. “Reader” is the clue here. The judgment is aimed at you, not at a person in the hall." },
              { t: "Cal said, “You cracked it.”", ok: false, say: "That is a character speaking to another character. Dialogue stays in the scene. Nobody turned to the reader." }
            ]
          },
          {
            kind: "choice",
            label: "A boundary",
            prompt: "“Nell closed the door.” Is that intrusion?",
            options: [
              { t: "Yes. Any sentence the character does not say is the author intruding.", ok: false, say: "Then every third-person story would be intrusion, and the word would not pick out the pause. Narration of an action is ordinary telling." },
              { t: "No. It reports the scene. It does not turn to the reader or stop the story to comment.", ok: true, say: "Keep the term for the noticeable step outside. Ordinary narration is the narrator’s job. Intrusion is the job interrupted so the voice can talk about the story to you." }
            ]
          }
        ],
        name: { title: "Author intrusion (作者闯入)", body: "Author intrusion happens when the telling pauses the scene and the voice speaks directly to the reader about the story, often to comment, judge, or ask the reader to think. It is not the same as third-person narration of actions. It is not a character’s thought. It is not dialogue between characters. The author may be using the narrator to do it. You still describe the move as a step outside the scene, not as proof that you know the author’s private life." },
        exit: "You can hear a voice leave the room. You still need to separate words people hear from words that stay in a head."
      },
      {
        id: "t9s6",
        concepts: ["dialogue", "internal-monologue"],
        tag: "GROWTH · 06",
        title: "The room did not hear the line",
        intro: "Speech expects an answer. This line does not get one.",
        bridgeTitle: "He went on about the rain because the other sentence never reached him",
        bridge: "A character can speak aloud, or a story can let us hear a thought that stays inside the character's mind. Dialogue is spoken language that another character in the scene could hear. Interior monologue is the character's private thinking. Compare: Nell says, “Awful rain.” That is dialogue. The words “I could tell him and still keep the door,” if they are presented as her unspoken thought, are interior monologue. Do not treat a thought as something the neighbor heard. When reading a scene, ask who could hear each sentence: the people in the room, or only the reader?",
        anchor: "Could anyone in the room have heard it? If not, it is not dialogue.",
        eyebrow: "PLAY 06 · HEARD OR NOT",
        playTitle: "What is that sentence?",
        playLead: "The neighbor talked about the rain. I could tell him and still keep the door, she thought, and said only, “Awful rain.”",
        focus: "Unspoken is not the same as true.",
        next: "Finish this trail",
        tasks: [
          {
            kind: "choice",
            label: "The unheard line",
            prompt: "What is “I could tell him and still keep the door”?",
            options: [
              { t: "Dialogue. He is rude not to answer it.", ok: false, say: "He goes on about the rain. The scene treats the line as unheard. Dialogue (对白) is speech between people, available in the room." },
              { t: "Interior monologue. It is on the page and not in the room.", ok: true, say: "Interior monologue (内心独白) is a character’s thought, worded for the reader, not spoken to the other people. No one answers it because no one received it." },
              { t: "The author deciding she is brave.", ok: false, say: "The wording is hers. An intrusion would turn to the reader and judge. This sentence stays in her head." }
            ]
          },
          {
            kind: "choice",
            label: "The thought can lose",
            prompt: "The thought says she can keep the door. She then tells him everything, and he walks in. What is the thought now?",
            options: [
              { t: "A fact. Thoughts are true because they are private.", ok: false, say: "The later act kills the prediction inside the thought. Private is not accurate. Interior monologue shows what she was thinking, not what the world must do." },
              { t: "Disproved as a plan, and still evidence of what she hoped.", ok: true, say: "Keep the thought. Let the act defeat it. You learned something about her hope. You did not learn that the door stayed hers." },
              { t: "Dialogue after all, because it was important.", ok: false, say: "Importance does not move a sentence into the air. He still did not hear it. The spoken line was “Awful rain.”" }
            ]
          }
        ],
        name: { title: "Dialogue (对白) and interior monologue (内心独白)", body: "Dialogue is speech people in the scene can hear and answer. Interior monologue is unspoken wording. The reader receives it. The room does not. It lets you hear a layer that action had to imply. It does not promote the thought into a fact about the world. A thought can be a hope, a mistake, or a lie the character tells herself. Judge it the way you judge a prediction: keep it, and let later evidence defeat it if the evidence does." },
        exit: "You can tell who is allowed to know a sentence. You cannot yet say who the story is about when more than one person acts, or what the place is doing besides sitting there."
      }
    ]
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
