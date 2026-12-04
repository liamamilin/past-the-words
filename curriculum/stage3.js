/* Stage 3 — Warranted understanding. What is stated, what is inferred, what is judged. */
(function (root) {
  root.PTWTrails = root.PTWTrails || [];
  root.PTWTrails.push(
    {
      id: "t7",
      stage: 3,
      seed: "You can show how a passage is built, and you can build a short one. Which claims is that passage willing to stand behind?",
      seedGloss: "结构已经看清了，这段话到底愿意为哪些说法负责？",
      chips: ["Point at the piece.", "A step can lose.", "Written down is not a fact."],
      endTitle: "A reading has to be able to lose.",
      nextSeed: "You can separate what is stated, what you infer, and what is only a judgment. Why can a full retelling still miss the point?",
      findings: [
        ["01", "Evidence", "The piece you can point at is textual evidence. A claim that cannot say what would kill it is not answerable to the text."],
        ["02", "Recall and inference", "Recall points at what is stated. An inference steps past it and can lose."],
        ["03", "Fact and opinion", "A fact is checkable. An opinion judges. A sentence in a story is not automatically a fact about the world."],
        ["04", "Reported and checkable", "A reported opinion stays inside the report. A year can be the kind of claim a record could check."],
        ["05", "Prediction", "A prediction is a forward inference from evidence now on the page, not a wish."],
        ["06", "Evaluation", "Evaluation judges the text or a choice in it, with reasons. It is not a fact and not an inference about what happened."]
      ],
      steps: [
        {
          id: "t7s1",
          concepts: ["textual-evidence"],
          tag: "THE SEED · 01",
          title: "Two readings can fit the structure, and only one can lose",
          intro: "You can call the cup paragraph a narrative and still not know what it claims.",
          bridgeTitle: "“A nosy person got what they deserved” cannot point at a piece",
          bridge: "When two interpretations seem possible, do not choose the one you like best. Let’s test the words. She fills one cup, leaves the other empty, and says, “Yours, when you want it.” The phrase when you want it supports the idea that the next choice belongs to him. It does not support the claim that she is punishing him. A useful interpretation must point to the words or actions that support it. It must also be possible to change your mind if a later sentence contradicts it. Evidence is not a decoration added after a guess; it is what decides whether the guess can stay.",
          anchor: "Point at the piece. Then name what would defeat the claim.",
          eyebrow: "PLAY 01 · THE PIECE",
          playTitle: "Which claim is the text holding?",
          playLead: "She filled one cup. She left the other empty and said, “Yours, when you want it.”",
          focus: "A claim that cannot say how it would lose is not answerable to the text.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "The claim",
              prompt: "Which claim can you support from the text?",
              options: [
                { t: "She forgot the second cup.", ok: false, say: "She looks at the empty cup and calls it his. Forgetting does not speak. There is no piece for that claim." },
                { t: "She is leaving the next move with him.", ok: true, say: "“When you want it” puts the next move on him. That piece is textual evidence (文本依据). You can point at it. Now see what would kill the claim." },
                { t: "She is refusing him the drink forever.", ok: false, say: "Naming the cup as his and tying it to his wanting is not a forever refusal. The evidence runs the other way." }
              ]
            },
            {
              kind: "choice",
              label: "What kills it",
              prompt: "Your claim is that she leaves the choice with him. Which next line makes that claim fail?",
              options: [
                { t: "“Don’t you dare drink it.”", ok: true, say: "That line takes the next move away from him. The choice reading has to be given up. Evidence is useful because a later piece can defeat it." },
                { t: "She nudges the empty cup an inch toward him.", ok: false, say: "The cup is still his to take. Your reading survives. Pick the line that kills it, not the line that agrees." },
                { t: "The hall was cold.", ok: false, say: "The cold does not touch who may drink. A new detail is not a defeat unless it contradicts the claim." }
              ]
            },
            {
              kind: "write",
              label: "Point at the article",
              minWords: 40,
              prompt: "Open response, not a choice. Claim: the library card identifies the borrower, and the library system keeps the record of loans and due dates. In one paragraph, state that claim and point to details in the article that support it. Do not copy the article. The page cannot score this paragraph. You check the lines yourself, revise any line you mark unmet, and then look at one possible answer.",
              passages: [
                { h: "How a Library Card Works", t: "A library card shows the library who the borrower is. It is an identification card, not a list of books. When you check a book out, the library’s system records your name, that book’s title, and the due date. The card identifies you. The system keeps the loans. The due date is the day the book is supposed to come back, because someone else may be waiting." }
              ],
              rubric: [
                "You state the claim in your own words.",
                "You point to specific details from the article, such as the card showing who the borrower is, or the system recording the title and the due date.",
                "Those details actually support the claim.",
                "You do not add a fact the article does not give.",
                "The sentences make one paragraph, and they are not a copy of the article."
              ],
              reference: "The library card identifies the borrower, and it is not the list of books. The article says the card shows who the borrower is. It also says the library’s system records the name, the title, and the due date. Those sentences support the claim that the card and the record do different jobs. The card does not, by itself, store which books are out.",
              okSay: "One possible paragraph points at the card and at the system’s record. Yours can use other sentences from the article, as long as they support the same claim. The page did not grade the writing."
            }
          ],
          name: { title: "Textual evidence (文本依据)", body: "Textual evidence is the piece of the passage you can point at to support a claim. A reading without a piece is a preference. A strong reading can also say what would defeat it. “The structure is narrative” does not, by itself, support a claim about what the character is offering. Point at the words that do that work." },
          exit: "You can point. You cannot yet tell a question that only needs pointing from a question that steps past the page."
        },
        {
          id: "t7s2",
          concepts: ["inference"],
          tag: "GROWTH · 02",
          title: "Pointing is not the same as stepping past",
          intro: "Some right answers are on the page. Some are a step you have to admit could fail.",
          bridgeTitle: "“The cup is his when he wants it” is stated. “She trusts him” is a step.",
          bridge: "There is a difference between repeating what the text says and explaining what it may mean. If the question is, “What did she say about the cup?” you can quote: “Yours, when you want it.” That is recall. If the question is, “Does she trust him to choose?” you must connect the words to a possible meaning. That is inference. An inference can be reasonable, but it is not a sentence the author wrote. I check it by asking: Which detail led me here? Could another detail make me change my mind? Keep the quotation and the inference in separate sentences so the reader can see the step.",
          anchor: "Recall points. An inference steps past the text and can lose.",
          eyebrow: "PLAY 02 · POINT OR STEP",
          playTitle: "Which question does which job?",
          playLead: "She said, “Yours, when you want it,” and slid the empty cup toward him.",
          focus: "A good inference still is not a sentence you can underline whole.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Recall",
              prompt: "Which answer is recall, not a step beyond?",
              options: [
                { t: "She trusts him completely.", ok: false, say: "“Completely” is not on the page. That is a step, and a large one. Recall (回忆/复述文中信息) stays with what is stated." },
                { t: "She called the cup his and moved it toward him.", ok: true, say: "You can point at both parts. Recall answers by pointing or by restating what the text says. It does not add a character trait." },
                { t: "She will never argue with him again.", ok: false, say: "The future is not stated. That is a prediction, which is a kind of inference. It does not belong in the recall slot." }
              ]
            },
            {
              kind: "choice",
              label: "Inference",
              prompt: "“She is letting him decide” is which kind of move?",
              options: [
                { t: "Recall, because it feels obvious.", ok: false, say: "Obvious is not the test. The text says the cup is his when he wants it. “Letting him decide” is your step from that line. A step can be strong and still be an inference (推断)." },
                { t: "An inference. It steps from the offer to a reading of what she is doing, and a later refusal would kill it.", ok: true, say: "Inference uses evidence to go beyond what is stated. It must be able to lose. If no possible sentence could defeat it, you have left inference and entered a slogan." },
                { t: "A fact about all sisters, because Nell is a sister.", ok: false, say: "The passage did not say she is every sister, and it did not offer a fact about sisters. You jumped the text entirely." }
              ]
            },
            {
              kind: "write",
              label: "Step past the room",
              minWords: 40,
              prompt: "Open response, not a choice. Read “After Supper.” Draw one inference the description does not say outright, and explain which details it comes from. Stay with this room. Do not invent the person’s whole life. The page cannot score this paragraph. Check the lines yourself, revise any line you mark unmet, and then look at one possible answer.",
              passages: [
                { h: "After Supper", t: "The kitchen still held the heat of the oven. A square of late light lay on the floorboards and stopped at the table leg, as if it had decided not to climb. The air smelled of bread crust and the metal of the sink.\n\nOn the table, a blue cup sat in a ring of water. The crack in its side caught the light in a thin bright line. A damp towel was folded once and left crooked, one corner dripping onto the chair. The drip was slow. It darkened one corner of the towel and spotted the chair.\n\nFrom the hall came the tick of the cooling stove and the wool smell of a coat on the hook. The coat held the shape of someone’s shoulders. No one was in it. The room was a picture of what had just been used: heat, water, bread, a cracked cup, and the quiet after the water stopped running." }
              ],
              rubric: [
                "You state an inference the description does not say outright.",
                "You name the details that lead you there.",
                "You do not turn one room into a whole life story.",
                "You can say what later sentence would make the inference fail.",
                "The sentences make one paragraph."
              ],
              reference: "Someone was in this kitchen not long ago. The oven’s heat is still in the room, and the towel is still dripping onto the chair. The coat on the hook still holds the shape of a person’s shoulders. The passage never says a person just left. Those details are the basis for the inference. It would fail if the next line said the room had been empty all day.",
              okSay: "One possible inference is that someone has just left. Another careful inference could use different details from the same room. The page did not grade the paragraph."
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Folded Map",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-folded-map",
                  "label": "Narrative · The Folded Map",
                  "type": "narrative",
                  "passage": "When the group reached the fork in the trail, everyone stopped. The printed map showed a bridge to the east, but the bridge was hidden behind a wall of young trees. Ben unfolded the map again and checked the small blue line that marked the stream.\n\nA few steps away, the ground was dry and covered with pine needles. On the other side of the trees, Ben could hear water moving over stones. He looked at the map's scale and then at the distance between the fork and the sound.\n\n\"The stream is close,\" he said. \"The bridge may be just beyond those trees.\"\n\nThe others waited while he walked ahead. He did not know the bridge was there yet, but the map and the sound gave him a reason to look.",
                  "wordCount": 132,
                  "questions": [
                    {
                      "prompt": "Why does Ben think the bridge may be beyond the trees?",
                      "options": [
                        {
                          "t": "The map places a bridge near the stream, and he can hear water nearby",
                          "ok": true,
                          "say": "He combines two clues. The passage does not say he has seen the bridge."
                        },
                        {
                          "t": "The group has already crossed the bridge",
                          "ok": false,
                          "say": "They are still at the fork and have not found it."
                        },
                        {
                          "t": "The trees are marked as a bridge on the map",
                          "ok": false,
                          "say": "The map shows a bridge to the east; the trees are a separate obstacle."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Recall and inference (复述与推断)", body: "Recall answers from what the text states. You can point at it. An inference is a conclusion you draw from evidence, past what the text states outright. A strong inference fits the evidence and can still lose if a later line contradicts it. Do not call an inference a quote. Do not call a quote an inference just because you thought while reading it. Comprehension questions use both, and they are graded differently: one by pointing, one by the fit of the step." },
          exit: "You can tell a step from a quote. You cannot yet tell a checkable claim from a judgment, or a story-statement from a fact about your street."
        },
        {
          id: "t7s3",
          concepts: ["fact-opinion"],
          tag: "GROWTH · 03",
          title: "Being written down did not make it a fact",
          intro: "The text is allowed to contain a judgment. Containing it does not settle the judgment.",
          bridgeTitle: "The door is in the sentence. “Coward” is a verdict.",
          bridge: "Something can be written in a story without being a fact about the real world. First separate two questions. “Does the passage say he shut the door?” is a question about what is written. “Can we check whether the door really shut?” is a question about a fact outside the story. A fact is a claim that can be checked. An opinion gives a judgment, such as “He is a coward” or “That was unfair.” A story may state that a door spoke; that is a fact about what happens in the story, not proof that doors speak in real life. Always ask what kind of claim you are reading and what could check it.",
          anchor: "Checkable is not the same as written. Written is not the same as true in the world.",
          eyebrow: "PLAY 03 · FACT OR VERDICT",
          playTitle: "What kind of claim is this?",
          playLead: "Keep the event. Refuse the promotion.",
          focus: "What the text says is not automatically a real-world fact.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Sort the claims",
              prompt: "The passage says: “He shut the door after she asked. He is a coward. The door spoke to him in a thin voice.” Sort each claim as we are using the words in this course.",
              bins: [
                { id: "stated-event", label: "Stated event" },
                { id: "opinion", label: "Opinion" },
                { id: "not-world", label: "Stated, not a world fact" }
              ],
              items: [
                { id: "door", t: "He shut the door after she asked.", bin: "stated-event", wrong: { opinion: "The shutting is presented as an event, not as a judgment of his worth.", "not-world": "This line is not asking you to believe a physical impossibility. It is an ordinary event inside the passage." } },
                { id: "coward", t: "He is a coward.", bin: "opinion", wrong: { "stated-event": "You can recall that the word was written. Writing a judgment does not turn it into a checkable event.", "not-world": "The special problem is not fantasy. The problem is that “coward” judges him." } },
                { id: "spoke", t: "The door spoke to him.", bin: "not-world", wrong: { "stated-event": "It is stated, and it is not an ordinary event you could check on your own street. Stated in the story is not the same as a fact about the world.", opinion: "“The door spoke” is not a judgment of worth. It is a story event that breaks ordinary cause." } }
              ],
              okSay: "The event can be recalled. The verdict stays an opinion. The speaking door is stated in the story and is not a fact about real doors.",
              hint: "Ask three questions: Is it written? Does it judge? Could it happen in the ordinary world?"
            },
            {
              kind: "choice",
              label: "A checkable claim",
              prompt: "Which claim is being offered as a fact, in the sense that evidence outside the feeling could check it?",
              options: [
                { t: "“The bridge is ugly.”", ok: false, say: "Ugly is a judgment. People can disagree without either one misreading a measuring tape. That is an opinion (意见)." },
                { t: "“The bridge opened in 1920.”", ok: true, say: "A fact (事实), as we use it here, is a claim that could be checked against evidence. A record could support or contradict the year. That does not mean every stated year in a story is true. It means this kind of claim is checkable rather than a verdict." },
                { t: "“Bridges are the best buildings.”", ok: false, say: "“Best” is a judgment. No record of an opening date can settle “best.”" }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · The Garden Notice",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-garden-notice",
                  "label": "Informational · The Garden Notice",
                  "type": "informational",
                  "passage": "The school garden produced 18 baskets of tomatoes last summer. This year, the garden team planted six more tomato plants and added a second watering can. The notice on the classroom door says the team hopes to collect at least 22 baskets.\n\nThe notice also says, \"Our garden is the best place in the whole town.\" That sentence expresses a judgment. It cannot be checked by counting baskets or plants. Another line says the garden is open to visitors on Friday afternoon. That is a statement people can check by visiting or asking the office.\n\nThe notice mixes numbers, plans, opinions, and practical information. Readers should not treat every sentence as the same kind of claim.",
                  "wordCount": 116,
                  "questions": [
                    {
                      "prompt": "Which statement is an opinion rather than a checkable fact?",
                      "options": [
                        {
                          "t": "Our garden is the best place in the whole town",
                          "ok": true,
                          "say": "“Best” expresses a judgment. The numbers and opening time can be checked."
                        },
                        {
                          "t": "The garden produced 18 baskets last summer",
                          "ok": false,
                          "say": "The harvest count can be checked against the garden record."
                        },
                        {
                          "t": "The garden is open to visitors on Friday afternoon",
                          "ok": false,
                          "say": "The opening time can be checked with the school."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Fact and opinion (事实与意见)", body: "A fact, in this course, is a claim that can be checked against evidence. An opinion is a judgment of worth, character, beauty, or what ought to be. A text may state either one. Being written down does not turn an opinion into a fact. A further boundary: what a story states is not automatically a fact about the real world. “The door spoke” can be true inside a fantasy and false of your kitchen. Do not treat “the text says so” as the same phrase as “the world is so.”" },
          exit: "You can refuse a verdict and refuse a fantasy-as-kitchen-fact. A reported opinion is about to look like the text’s own opinion."
        },
        {
          id: "t7s4",
          concepts: ["reported-speech"],
          reviewOf: ["fact-opinion"],
          tag: "GROWTH · 04",
          title: "She said it. The text did not adopt it.",
          intro: "A report of an opinion is a fact about what someone said, not a fact that the opinion is right.",
          bridgeTitle: "“Ugly” stayed hers. The year did not.",
          bridge: "Watch who owns the words. “She said the bridge was ugly” tells us that she had an opinion. It does not mean the narrator or the author agrees with her. If I summarize this as “The text says the bridge is ugly,” I have accidentally moved her judgment into the narrator’s voice. The second sentence, “The bridge opened in 1920,” makes a different kind of claim. We could check the date in a reliable record. When reading reports or stories, ask: Who said this? Is the writer reporting someone's words, agreeing with them, or giving a checkable detail?",
          anchor: "Ask who is making the claim, and what kind of check could touch it.",
          eyebrow: "PLAY 04 · WHO CLAIMS IT",
          playTitle: "What is the text itself claiming?",
          playLead: "She said the bridge was ugly. The bridge opened in 1920.",
          focus: "A reported opinion remains a report.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "What can you say fairly?",
              options: [
                { t: "The text claims the bridge is ugly.", ok: false, say: "It claims that she said so. Her opinion stays inside the report. The text has not adopted it." },
                { t: "The text claims she said it was ugly, and it offers a year a record could check.", ok: true, say: "Two claims, two checks. Her words are textual evidence that she spoke. The year is the kind of claim external evidence could confirm or contradict. You do not have to leave the house to see that they are different." },
                { t: "Both are opinions, because the past is always uncertain.", ok: false, say: "A year can be uncertain in practice and still be a checkable kind of claim. Calling every past sentence an opinion makes the difference useless." }
              ]
            },
            {
              kind: "choice",
              label: "Outside evidence",
              prompt: "A city record says the bridge opened in 1924. What happens to the passage’s year?",
              options: [
                { t: "The passage wins, because it is a text, and texts outrank records.", ok: false, say: "A story or an article can be wrong about a checkable claim. Textual evidence shows what the passage says. External evidence can challenge that claim about the world." },
                { t: "The record contradicts the passage’s year. The passage still says 1920. Those are now in conflict.", ok: true, say: "You keep them separate. What the text states is one object. What a record supports is another. Conflict is allowed. Pretending the text cannot be wrong about the world is not." },
                { t: "Her opinion about ugliness is also disproved.", ok: false, say: "The record never measured ugliness. A contradicted year does not settle a judgment, and a judgment does not settle a year." }
              ]
            }
          ],
          name: { title: "Reports, records, and the text", body: "If a character says an opinion, the text states that they said it. It does not automatically share the opinion. If the text offers a checkable claim about the world, evidence outside the text can support or contradict it. Textual evidence answers “what is in the passage?” External evidence answers “does this checkable claim hold in the world?” Do not use one to fake the other." },
          exit: "You can keep a report in its box. The next claim is about what has not happened yet."
        },
        {
          id: "t7s5",
          concepts: ["prediction"],
          tag: "GROWTH · 05",
          title: "A wish is not a prediction",
          intro: "You are stepping forward, and the evidence has to be behind you.",
          bridgeTitle: "Nothing on the page says Cal likes surprises",
          bridge: "A prediction is a careful guess about what may happen next. It is not a wish, and it is not a chance to invent the most exciting ending. The cup is empty, and she tells Cal he may take it when he wants it. A prediction that he will choose whether to drink uses the evidence on the page. A prediction that he will smash the cup only because that would be dramatic does not. A good prediction has two parts: what you think may happen, and the detail that makes you think so. When the next part arrives, compare it with your prediction and revise if needed.",
          anchor: "Name the evidence first. Then say the next event it makes more likely. A wish does not count.",
          eyebrow: "PLAY 05 · WHAT NEXT",
          playTitle: "Which prediction is built from this page?",
          playLead: "She sets the cup in front of him and says, “When you want it.” He has not touched it.",
          focus: "Exciting is not evidence.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which prediction is warranted by the passage so far?",
              options: [
                { t: "He will smash the cup. Stories get better when something breaks.", ok: false, say: "Nothing on the page is about breaking. You predicted from a wish for excitement. A prediction (预测) has to come from evidence you can point at." },
                { t: "He may take the cup, or leave it, because she just gave him that choice and he has not acted.", ok: true, say: "The offer is the evidence. The prediction stays inside what that evidence makes likely. It can still lose if the next line has him walk out without choosing." },
                { t: "He will apologize for a lie the passage never mentioned.", ok: false, say: "You imported a plot. A prediction that needs facts not on the page is fan fiction, not inference." }
              ]
            },
            {
              kind: "choice",
              label: "The next line arrives",
              prompt: "Next line: he pushes the cup back and says, “Not tonight.” What happens to the prediction that he would drink?",
              options: [
                { t: "It was never a real prediction, because it lost.", ok: false, say: "Losing is what predictions are allowed to do. A defeated prediction can still have been a fair one from the earlier evidence." },
                { t: "It loses. The new line is evidence against it, and you update.", ok: true, say: "That is the point of calling it a prediction rather than a fact. You keep the old evidence, you add the new line, and you do not pretend you knew the refusal all along." },
                { t: "It becomes a fact, because you said it before the line.", ok: false, say: "Saying a prediction early does not lock it. The text can still contradict you." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Narrative · The Spare Key",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-spare-key",
                  "label": "Narrative · The Spare Key",
                  "type": "narrative",
                  "passage": "On Friday, Noor found a small brass key on the path outside the community hall. A paper tag was tied to it, but the writing had run in the rain. She took it to the front desk instead of trying it in the hall doors.\n\nThe desk worker checked the lost-property book. There was an entry for a key with a blue tag, reported missing by the music teacher. Noor looked again at the wet tag. A thin blue thread was still tied through its hole.\n\nThe music teacher was setting up chairs in the next room. Noor waited while the desk worker called her over. The teacher smiled when she saw the key and said she had been searching for it since morning.",
                  "wordCount": 124,
                  "questions": [
                    {
                      "prompt": "What is the most reasonable prediction about what the music teacher will do next?",
                      "options": [
                        {
                          "t": "Take the key and return to preparing the room",
                          "ok": true,
                          "say": "The teacher recognizes the key and has been looking for it."
                        },
                        {
                          "t": "Ask Noor to unlock every door in the hall",
                          "ok": false,
                          "say": "Nothing suggests the key belongs to every door or that Noor should test it."
                        },
                        {
                          "t": "Throw the key away because the tag is wet",
                          "ok": false,
                          "say": "The teacher is relieved to see the key, not ready to discard it."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Prediction (预测)", body: "A prediction is an inference about what may happen later, made from evidence you already have. It is not a wish, and it is not a fact. When the passage continues, the prediction can survive or lose. Update it. Do not treat a lucky guess that ignored the page as a skill, and do not treat a fair prediction that later loses as a foolish one." },
          exit: "You can step forward and admit the step might die. Judging whether a choice was a fair one is a different kind of sentence."
        },
        {
          id: "t7s6",
          concepts: ["evaluation"],
          tag: "GROWTH · 06",
          title: "“Was that fair?” is not a fact about the cup",
          intro: "Evaluation judges. It does not pretend the text stated the judgment.",
          bridgeTitle: "The refusal is stated. The fairness is yours to argue.",
          bridge: "Recall, inference, and evaluation answer different questions. “He pushed the cup back” repeats an event: recall. “He may not be ready to drink” explains what the action could mean: inference. “It was unfair to put him on the spot” judges the action: evaluation. An evaluation needs reasons, even when people may disagree about the final judgment. I ask: What happened? What might it mean? What do I think about it, and why? Do not present your judgment as if the story stated it. The reader is allowed to judge, but the reader must take responsibility for the judgment.",
          anchor: "An evaluation gives a judgment and the textual reason for it. It can be disagreed with without misreading the event.",
          eyebrow: "PLAY 06 · A JUDGMENT",
          playTitle: "Which sentence is an evaluation?",
          playLead: "She offers the cup where three people can hear. He refuses it.",
          focus: "The event can be settled while the judgment stays arguable.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "classify",
              label: "Three sentences",
              prompt: "Sort what each sentence is doing.",
              bins: [
                { id: "recall", label: "Recall" },
                { id: "infer", label: "Inference" },
                { id: "eval", label: "Evaluation" }
              ],
              items: [
                { id: "said", t: "He said, “Not tonight.”", bin: "recall", wrong: { infer: "You can point at the words. You do not have to step past them.", eval: "This sentence does not judge him. It reports the line." } },
                { id: "ready", t: "He is not ready to take anything from her yet.", bin: "infer", wrong: { recall: "The text does not say “not ready.” You stepped from the refusal to a reason.", eval: "This tries to explain him. It does not yet judge whether anyone was fair." } },
                { id: "fair", t: "It was unfair to make him answer in front of the others.", bin: "eval", wrong: { recall: "The text never says “unfair.” You cannot point at that word.", infer: "An inference here would be about what happened or why. This sentence judges the choice. That is evaluation (评价)." } }
              ],
              okSay: "The line is stated. The unreadiness is a step. The fairness is a judgment you are making, and someone could accept the facts and still disagree.",
              hint: "If two readers can agree on the events and still argue, you are likely in evaluation."
            },
            {
              kind: "choice",
              label: "A weak evaluation",
              prompt: "“It was unfair because I do not like public talks.” How good is that evaluation?",
              options: [
                { t: "Strong. A personal dislike is textual evidence.", ok: false, say: "Your dislike is not in the passage. An evaluation needs reasons tied to what the text shows the people doing. Otherwise it is only a preference." },
                { t: "Weak as a reading. The judgment is real, and the reason never touches the scene.", ok: true, say: "Evaluation is allowed. It is not free of the text. Tie the judgment to the offer, the audience, or the refusal. A reason that could be given with the book closed is not yet a reading." },
                { t: "It is a fact, because the speaker feels sure.", ok: false, say: "Sureness does not change a judgment into a fact. This is the same promotion you already refused with “coward.”" }
              ]
            }
          ],
          name: { title: "Evaluation (评价)", body: "Evaluation is your judgment about a text, a choice in it, or how well something was done. It is not recall, and it is not an inference about what happened. A useful evaluation names the judgment and the evidence in the text that you are leaning on. Another reader can accept the events and dispute the judgment. That disagreement does not mean one of you failed to read the words. It means you are in the judgment drawer, and you still owe reasons." },
          exit: "You can separate what is stated, what you infer, and what is only a judgment. A full retelling of the events can still miss the point the parts are holding."
        }
      ]
    },
    {
      id: "t8",
      stage: 3,
      seed: "You can separate what is stated, what you infer, and what is only a judgment. Why can a full retelling still miss the point?",
      seedGloss: "事情都能复述了，为什么还可能没抓住要点？",
      chips: ["Shorter is not smaller-minded.", "A topic word is not a theme.", "The lesson is yours to apply, not to pretend the text said it."],
      endTitle: "The point is smaller than the retelling and larger than a detail.",
      nextSeed: "You can say what a passage is mainly about, what lesson it will pay, and what it will not. Who is allowed to know the things this telling claims?",
      findings: [
        ["01", "Summary", "A summary is shorter, keeps what matters, and adds no new opinion."],
        ["02", "Plot summary", "A plot summary tells the events that carry the story, including the turn. It is not the theme."],
        ["03", "Main idea", "The main idea is the central point the parts support. A detail is too small. A sermon is too big."],
        ["04", "Purpose and intent", "Purpose is the broad job. Intent is the particular effect the choices aim at. Neither is mind-reading."],
        ["05", "Moral and theme", "A moral tells you what to do. A theme is an idea about life the work supports. A single word is only a topic."],
        ["06", "Questions", "Factual, inferential, and interpretive questions are different jobs, and so are evaluation and application."],
        ["07", "Application", "Applying a text to your own life is a further step. It is not what the text stated."]
      ],
      steps: [
        {
          id: "t8s1",
          concepts: ["summary"],
          tag: "THE SEED · 01",
          title: "The retelling is as long as the passage",
          intro: "Remembering every sentence is not summarizing.",
          bridgeTitle: "Cal repeats the cold hall, the key, the chair, the door, and the cup, and calls it a summary",
          bridge: "A summary is a shorter account of the important information in a longer text. It is not a copy with a few words removed, and it is not a place to add your opinion. Imagine the story: Nell arrives to correct a false accusation about a cracked cup, waits before speaking, tells Cal what happened, and then they wash the cup together. A summary keeps that main chain. It leaves out small details that do not change the central account, such as the exact color of the hall. Before writing, ask: What must a reader know to understand what happened? Keep those parts and leave the rest behind.",
          anchor: "Keep what the passage cannot lose. Cut paint. Add nothing.",
          eyebrow: "PLAY 01 · SHORTER",
          playTitle: "Which note is a summary?",
          playLead: "Passage: Nell had cracked the cup. She waited in the hall. She told Cal. They washed the cup together.",
          focus: "A verdict stuffed into the last line is not a summary. It is an evaluation wearing a summary’s coat.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which is a summary?",
              options: [
                { t: "Nell had cracked the cup, she waited in the hall, she told Cal, and they washed the cup together, and Cal is a hero.", ok: false, say: "This is nearly a copy, plus a judgment the passage did not make. A summary (概要) gets shorter and does not smuggle in a new opinion." },
                { t: "Nell told Cal she had cracked the cup, and they washed it together.", ok: true, say: "The wait in the hall is paint you can lose and still keep the point of the events. Nothing new was judged. That is a summary." },
                { t: "People should confess quickly.", ok: false, say: "That is a lesson, not a summary of these events. You skipped the passage and kept a rule." }
              ]
            },
            {
              kind: "choice",
              label: "An informative summary",
              prompt: "Passage: a hinge has two leaves; one attaches to the frame and one to the door; the pin lets it swing. Which summary works?",
              options: [
                { t: "A hinge has two leaves joined so a door can swing.", ok: true, say: "The parts that do the explaining are kept. The summary is of an informative passage, so it keeps the explanation, not a plot." },
                { t: "Hinges are beautiful when old.", ok: false, say: "You added an opinion and dropped the explanation. That is not a summary of this passage." },
                { t: "Nell oiled a hinge once.", ok: false, say: "Nell is not in the passage. A summary does not import a character from another lesson." }
              ]
            },
            {
              kind: "write",
              label: "Retell the article",
              minWords: 40,
              prompt: "Open response, not a choice. Summarize “Why Leaves Change Color” in one paragraph of your own words. Keep the causes that matter. Leave out details that do not change the explanation. Do not copy sentences from the article, and do not add a moral. The page cannot score this paragraph. Check the lines yourself, revise any line you mark unmet, and then look at one possible answer.",
              passages: [
                { h: "Why Leaves Change Color", t: "In summer a green leaf is busy. It makes food from sunlight, water, and air. The green comes from chlorophyll, the substance that catches the light. Other colors are in the leaf too, but the green covers them.\n\nWhen days grow shorter in autumn, the tree gets a signal that winter is coming. It stops replacing chlorophyll. The green fades. Yellow and orange colors that were already in the leaf, called carotenoids, can then be seen. That is why many leaves turn gold.\n\nRed is different, and not every tree makes it. In some species the leaf makes a new red pigment in autumn. That pigment is called anthocyanin. Bright days and cool nights that are not a hard freeze help, because sugars stay in the leaf. Cold alone does not paint a leaf red.\n\nBrown is a later change, and it is not the same in every tree. As a leaf dies, its cells break down. Compounds called tannins, and what remains of the other pigments, can turn the leaf tan or brown. Raking does not cause the color. The change happens on the tree, before the leaf lets go." }
              ],
              rubric: [
                "You retell the explanation in your own words.",
                "You keep why many leaves turn gold, and you do not say cold paint is the cause.",
                "You do not copy long stretches of the article.",
                "You do not add a lesson about how people should live.",
                "The sentences make one shorter paragraph."
              ],
              reference: "Many leaves turn gold because green chlorophyll fades and yellow and orange pigments were already in the leaf. Some trees also make a red pigment in autumn, but not every tree does. Brown comes later, when the leaf’s cells break down and tannins show. Cold weather alone does not dye the leaf, and raking is not the cause. The color changes on the tree before the leaf falls.",
              okSay: "One possible summary keeps the gold, the red, and the brown, and it drops the dark-box example. Yours can choose different details, as long as it is shorter than the article and still true to it. The page did not grade the paragraph."
            }
          ],
          name: { title: "Summary (概要)", body: "A summary is a shorter account of what matters in the passage. It keeps the important events or the important explanation, drops details that do not change the point, and does not add new opinions or outside facts. A copy is not a summary. A moral is not a summary. A summary of an informative text summarizes the explanation. A summary of a story summarizes what happened, which is the next distinction." },
          exit: "You can shorten a passage. A story summary that drops the turn has not summarized the plot."
        },
        {
          id: "t8s2",
          concepts: ["plot-summary"],
          tag: "GROWTH · 02",
          title: "The summary forgot the turn",
          intro: "A plot summary has to carry the chain the story organizes, including an open ending if that is how the story stops.",
          bridgeTitle: "“A girl stood in a hall” never reaches the confession",
          bridge: "A plot summary must include the events that make the story turn. “A girl stood in a hall” is short, but it does not tell the reader what happens. In Nell’s story, the cracked cup and the false blame create the problem; her confession changes what Cal believes; washing the cup together shows what happens after the truth is told. Those events form the plot. I would tell them in order, using only enough detail to make the change clear. If the ending resolves the problem, include the resolution. If the story leaves the problem open, say that it remains open.",
          anchor: "If the organizing events are missing, you summarized the setting, not the plot. A missing resolution is not automatically a missing plot.",
          eyebrow: "PLAY 02 · THE TURN STAYS",
          playTitle: "Which note is a plot summary?",
          playLead: "Nell cracked the cup and hid it. Cal blamed himself. Nell told him the truth. They washed it together, and the blame ended.",
          focus: "Order the events that change what is possible. Leave the theme for later.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which is the plot summary?",
              options: [
                { t: "A girl once stood in a hall.", ok: false, say: "The place without the problem is not the plot. Nothing turns." },
                { t: "Nell let Cal take the blame for the cup she cracked, then told him, and the blame ended.", ok: true, say: "Plot summary (情节概要) keeps the events that organize the story. This one includes the resolution because the story has one. An open ending would be summarized as open. It is still a summary: shorter than the story, and not a moral." },
                { t: "Honesty makes kitchens peaceful.", ok: false, say: "That may become a theme or a moral. It does not tell the plot. A reader who only had this sentence would not know what happened." }
              ]
            },
            {
              kind: "order",
              label: "Order the plot summary",
              prompt: "Put the plot summary’s events in the order the story needs.",
              items: [
                { id: "c", t: "Nell tells the truth." },
                { id: "a", t: "Nell cracks the cup and hides it." },
                { id: "d", t: "The blame ends." },
                { id: "b", t: "Cal blames himself." }
              ],
              correct: ["a", "b", "c", "d"],
              okSay: "Hide, false blame, truth, end of blame. A plot summary that scrambles the turn tells a different story.",
              why: {
                c: "The telling is the turn. It cannot come before the hiding and the false blame that make it necessary.",
                d: "The blame ends because of the telling. It cannot lead the summary.",
                b: "Cal’s self-blame comes after the hiding and before the truth. Check the cause of his blame.",
                a: "The crack and the hiding start the problem. Later events depend on them."
              },
              hint: "The turn is the telling. What has to be true before she needs to tell?"
            }
          ],
          name: { title: "Plot summary (情节概要)", body: "A plot summary tells the events organized around the story’s core situation, in an order that makes that organization clear. If the story resolves, include the resolution. If it stays open, say so. Leave out paint that does not belong to the chain. A plot summary is not the theme, not the moral, and not a list of every sentence. If you drop the organizing events, you have summarized something smaller than the plot. A missing resolution is not, by itself, a missing plot." },
          exit: "You can tell the plot short. You can still miss the one claim the parts are holding up."
        },
        {
          id: "t8s3",
          concepts: ["main-idea"],
          tag: "GROWTH · 03",
          title: "The retelling is bigger than the point",
          intro: "Main idea is narrower than a summary of every part, and it is not a rule for living.",
          bridgeTitle: "“They washed a cup” is too small, and “always tell the truth” is too big",
          bridge: "The main idea is the central point that the important parts of a passage work together to support. It is not simply one detail, and it is not a rule you wish the story had taught. “The hall was cold” is one detail. “They washed a cup” is an event, but too small to explain the whole passage. “Everyone must always tell the truth immediately” is too broad; the story does not test the word always or the word immediately. A stronger main idea might be: Nell corrects a false blame even though speaking is difficult. To find it, look across the whole passage and ask what the key events have in common.",
          anchor: "Too small is a detail. Too large is a sermon. The main idea is the point this passage’s parts support.",
          eyebrow: "PLAY 03 · THE HELD POINT",
          playTitle: "Which sentence is the main idea?",
          playLead: "Nell lets Cal think he cracked the cup, then tells him the truth, and the false blame ends.",
          focus: "For a story, the main idea is what this story is mainly about, not the life-lesson.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              prompt: "Which sentence is the main idea of this story?",
              options: [
                { t: "The hall was cold.", ok: false, say: "A detail. Remove it and the false blame can still end. It is not what the parts are holding." },
                { t: "Nell corrects the false blame by telling Cal she cracked the cup.", ok: true, say: "Main idea (主旨) is the central point the important parts support. Remove the confession and this sentence collapses. It does not tell people how to live in general." },
                { t: "People should always tell the truth, in every room, forever.", ok: false, say: "That is a rule for living. The story did not have to settle “always” or “forever.” A main idea stays with this passage." }
              ]
            },
            {
              kind: "choice",
              label: "An informative main idea",
              prompt: "A paragraph explains that a hinge’s two leaves and pin let a door swing, and gives no story. Which is the main idea?",
              options: [
                { t: "Pins are interesting.", ok: false, say: "That is a reaction, not the point the parts support." },
                { t: "A hinge lets a door swing because its two leaves are joined by a pin.", ok: true, say: "In informative writing, the main idea is the central explanation the details support. Same name, different kind of passage, same test: what do the parts hold up?" },
                { t: "Nell once fixed a door.", ok: false, say: "There is no Nell in the paragraph. The main idea cannot come from another text." }
              ]
            }
          ],
          name: { title: "Main idea (主旨)", body: "The main idea is the central point of the passage, the claim or situation the important parts support. In a story it is what the story is mainly about, said more tightly than a full plot summary. If the story has a turn, the main idea does not drop it. An open story’s main idea can be the unresolved situation. In an explanation it is the point the details support. A detail is too small. A rule for all of life is too big. The main idea is not the theme. Theme is the larger idea about life, and it is still waiting." },
          exit: "You can say what this passage is mainly about. You cannot yet say what job the author built it to do, or the narrower effect the choices aim at."
        },
        {
          id: "t8s4",
          concepts: ["authors-purpose", "authors-intent"],
          tag: "GROWTH · 04",
          title: "The job, and the narrower aim",
          intro: "“What it is about” is not “what it is trying to do to the reader.”",
          bridgeTitle: "A confession story can entertain, and this one is built to make you wait with her",
          bridge: "A text can have a main idea and a purpose. They are not the same question. The main idea tells what the passage is mainly saying. The purpose tells what kind of job the writer is doing: informing, entertaining, persuading, or sharing an experience. A narrower intention is the effect the writer's choices seem designed to create. Nell's story may entertain by making us wait to hear the confession, while also inviting us to reconsider who was responsible for the cup. We cannot read the writer's private thoughts. We can point to the choices in the passage and explain the effect they create.",
          anchor: "Name the job. Then name the effect the actual choices keep serving. If you cannot point at a choice, you do not have the intent.",
          eyebrow: "PLAY 04 · THE AIM",
          playTitle: "What are these lines paying for?",
          playLead: "The hall was cold. Nell stood with the cracked cup in her sleeve. She almost left. Then she said, “It was me.”",
          focus: "A purpose with no line that could kill it is a wish.",
          next: "Continue",
          tasks: [
            {
              kind: "choice",
              label: "Purpose",
              prompt: "What broad purpose do these lines serve?",
              options: [
                { t: "To inform you how cups crack.", ok: false, say: "No explanation of cracking appears. The lines spend themselves on a person who nearly leaves and then speaks. Informing is the wrong job." },
                { t: "To share the experience of someone forcing a hard truth out.", ok: true, say: "Author’s purpose (作者目的) is the broad job the passage is built to do for a reader. These choices — the wait, the sleeve, the short confession — share an experience rather than teach a fact or sell a cup." },
                { t: "To persuade you to buy thicker cups.", ok: false, say: "Nobody is addressed with a pitch. You imported a commercial purpose." }
              ]
            },
            {
              kind: "choice",
              label: "Intent",
              prompt: "Which narrower intent can you support from the choices?",
              options: [
                { t: "The writer wants you to decide, too quickly, that Cal was careless.", ok: false, say: "The lines never show Cal being careless. They show Nell hiding the cup and then speaking. That intent has no choice behind it." },
                { t: "The writer wants you to feel the pause before the confession, so the sentence “It was me” lands as a decision.", ok: true, say: "Author’s intent (作者意图) here means the particular effect recoverable from the choices, not a secret diary. The almost-leaving is a choice that serves the pause. If a later draft cut the pause and started at the speech, this intent would lose its evidence." },
                { t: "The writer’s private childhood, which you can know without the text.", ok: false, say: "Intent in reading is not mind-reading and not a biography you were not given. If the text does not show the choice, you do not have the intent." }
              ]
            },
            {
              "kind": "log",
              "label": "Timed reading · Informational · Why the Town Marked the Trail",
              "prompt": "Read the passage silently. Record the seconds you used and the words you missed; enter 0 if you missed none. Then answer the comprehension question. Your rate is information, not a prize.",
              "entries": [
                {
                  "id": "timed-trail-markers",
                  "label": "Informational · Why the Town Marked the Trail",
                  "type": "informational",
                  "passage": "The town added colored markers to the walking trail after several visitors took the wrong path near the marsh. The markers do not replace the map. They give walkers a quick way to check that they are still on the main route.\n\nBlue markers show the path beside the water. Yellow markers show the short route back to the parking area. At two places, a small sign explains why walkers should stay on the raised path: the ground beside it is soft, and young plants grow there.\n\nThe town's notice is meant to explain the marker system and encourage visitors to use it. It gives practical reasons for the signs. It is not trying to sell a product or tell a story about a lost hiker.",
                  "wordCount": 126,
                  "questions": [
                    {
                      "prompt": "What is the author's main purpose in this passage?",
                      "options": [
                        {
                          "t": "To explain how the trail markers work and why visitors should follow them",
                          "ok": true,
                          "say": "The passage explains the colors, the route, and the reason for staying on the raised path."
                        },
                        {
                          "t": "To persuade readers to buy colored markers for their homes",
                          "ok": false,
                          "say": "No product is offered or sold."
                        },
                        {
                          "t": "To tell an adventure story about a lost hiker",
                          "ok": false,
                          "say": "No hiker is followed as a character; the passage explains a system."
                        }
                      ]
                    }
                  ]
                }
              ],
              "okSay": "You completed one timed reading and checked its meaning. The record is useful only beside accuracy and comprehension."
            }

          ],
          name: { title: "Purpose (作者目的) and intent (作者意图)", body: "Author’s purpose is the broad job: to inform, to entertain, to persuade, to share an experience, or a combination you can support. Author’s intent, as this course uses it, is the narrower effect the choices aim at — what the writer is trying to get the reader to notice, feel, or reconsider. You infer both from evidence in the text. You do not claim to know private motives the page never cashes. Purpose can be “share an experience” while intent is “make the confession feel costly.” If a choice does not serve the intent you named, drop the intent." },
          exit: "You can say the job and the narrower aim. A lesson that tells you what to do, and an idea about how people work, are still being treated as if they were the main idea."
        },
        {
          id: "t8s5",
          concepts: ["moral", "theme"],
          tag: "GROWTH · 05",
          title: "A word, a command, and a sentence the turn pays",
          intro: "Main idea says what this text is about. It does not finish the lesson or the life-idea.",
          bridgeTitle: "“Honesty” cannot choose, and “always confess” may be larger than the turn",
          bridge: "A topic, a theme, and a moral are related, but they are not interchangeable. “Honesty” is a topic word: it names the subject. A theme is a complete idea about people or life that the work supports, such as how difficult it can be to correct a false blame. A moral is advice about what someone should do, such as “Tell the truth.” Nell does tell the truth, but she waits and struggles; the story does not prove that every person must confess immediately in every situation. When you name a theme or moral, check the whole story. Do not make the message larger or simpler than the events can support.",
          anchor: "A theme is a sentence the turn pays. A moral is a command. A word is only a topic.",
          eyebrow: "PLAY 05 · THREE SIZES",
          playTitle: "Which sentence can this turn pay?",
          playLead: "She waits, tells the truth, and the false blame ends. The story stops there.",
          focus: "Change the turn and the theme-sentence has to be rebuilt. A moral you wish for does not count.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Sort the lines",
              prompt: "Sort each line by the job it is actually doing for this story.",
              bins: [
                { id: "topic", label: "Topic word" },
                { id: "moral", label: "Moral" },
                { id: "theme", label: "Theme" }
              ],
              items: [
                { id: "word", t: "Honesty.", bin: "topic", wrong: { moral: "A single word gives no command and no idea. It is a label for a subject.", theme: "A theme needs a sentence about life or people. “Honesty” does not say what the story claims about it." } },
                { id: "command", t: "You should always confess immediately, with no waiting.", bin: "moral", wrong: { topic: "This is a full command, not a label.", theme: "A theme is not automatically a command. This line tells the reader what to do, and it adds “always” and “immediately,” which this turn does not pay." } },
                { id: "sentence", t: "A false blame can end when the person who caused it tells the truth, even after a wait.", bin: "theme", wrong: { topic: "This is a sentence, not a label.", moral: "This line describes what the story supports about blame and truth. It does not say “you should.” That descriptive idea is the theme (主题)." } }
              ],
              okSay: "The word is a topic. The command is a moral, and this story does not fully pay it. The sentence about false blame is a theme the turn can support.",
              hint: "Ask: is it one word, a “you should,” or a claim about how a situation works?"
            },
            {
              kind: "choice",
              label: "The turn changes",
              prompt: "New ending: she waits, leaves, and Cal keeps the blame. What happens to the theme-sentence you just kept?",
              options: [
                { t: "It stays. Themes travel even when the turn reverses.", ok: false, say: "The turn that paid it never happens. A portable theme is a slogan. Rebuild the sentence or admit this ending does not support that one." },
                { t: "It no longer holds. This ending does not end the false blame.", ok: true, say: "Theme is responsible to the turn. Moral is too. A moral about immediate confession also fails here, for a different reason: the story still does not test “always,” and now it does not even show a confession." }
              ]
            },
            {
              kind: "choice",
              label: "Another story",
              prompt: "Read this story. Which sentence can its ending pay?",
              passages: [
                { h: "The Last Bus", t: "Rain had already filled the ditch beside the school shed when Jun heard the thin cry. His science-fair board was under his coat, and the last bus home left in ten minutes. If he missed it, he would have to walk the creek path in the dark, and the board would get wet.\n\nThe cry came from a crate under the shed steps. Mrs. Adey’s orange cat, Brick, was shut in, one paw caught in the slat. Jun knew the cat. Brick followed the lunch smells and got into places he could not get out of.\n\nJun looked at the bus stop. Two children were already there. He set the board on a dry step, worked the slat loose, and lifted Brick out. The cat bit his thumb and then went still against his jacket. The bus doors hissed shut before Jun reached them.\n\nHe walked Brick to Mrs. Adey’s porch. She was on the step with a towel, calling into the rain. When she saw the cat, she sat down hard and laughed once, the way people laugh when they have been afraid. Jun’s board was soft at one corner. The fair was in the morning. He did not feel like a hero. He felt like someone who had chosen the cat, lost the bus, and could still explain the soft corner." }
              ],
              options: [
                { t: "Heroes. Jun is the topic, so the topic word is the theme.", ok: false, say: "A topic word does not say what the story claims. Jun is at the center, and “heroes” does not say what his choice supports." },
                { t: "A person can choose a small duty and lose something they wanted, without becoming a hero.", ok: true, say: "The ending pays that sentence. He saves Brick, misses the bus, and refuses the hero feeling. Point at the shut doors, the soft board, and the last paragraph. A command such as “you should always miss your bus for an animal” is larger than this one evening." },
                { t: "You should always miss the bus when an animal cries.", ok: false, say: "That is a moral. The story shows one choice. It does not test “always,” and it does not tell the reader what to do." }
              ]
            }
          ],
          name: { title: "Moral (寓意) and theme (主题)", body: "A moral is a lesson, often a command about what a person should do. Fables often state one. A theme is an idea about life or people that the work supports. It is a sentence, not a topic word such as “honesty” or “courage.” The main idea is what this passage is about. The theme is the larger idea the passage suggests. Do not upgrade a topic word into a theme. Do not upgrade a theme into a moral by adding “you should” unless the text actually presses that command. Both have to be able to lose when the turn changes." },
          exit: "You can separate the point, the lesson, and the life-idea. You still need to know which kind of question you were just asked."
        },
        {
          id: "t8s6",
          concepts: ["question-types", "analysis"],
          tag: "GROWTH · 06",
          title: "The question was doing a job you did not name",
          intro: "A right drawer with the wrong question still fails.",
          bridgeTitle: "“What color was the cup?” and “what does the wait do?” are not partners",
          bridge: "Questions can ask you to do different kinds of thinking. “What color was the cup?” asks you to find a stated detail. “Why might Nell wait before speaking?” asks you to infer from her actions. “What does the wait make the reader feel?” asks you to interpret how a part works. “Was Nell right to wait?” asks you to evaluate and give reasons. Before answering, identify the job of the question. A detailed answer can still be wrong if it answers a different question. Find the words that tell you whether to recall, infer, interpret, analyze, or judge.",
          anchor: "Name the question’s job before you answer it.",
          eyebrow: "PLAY 06 · WHICH QUESTION",
          playTitle: "What is this question asking you to do?",
          playLead: "Use the cup story you already know. Do not answer the story. Sort the questions.",
          focus: "Analysis takes a part and says what it does. It is not a fancier word for recall.",
          next: "Continue",
          tasks: [
            {
              kind: "classify",
              label: "Sort the questions",
              prompt: "Sort each question by the job it asks the reader to do.",
              bins: [
                { id: "fact", label: "Factual / recall" },
                { id: "infer", label: "Inferential" },
                { id: "analyze", label: "Analysis" }
              ],
              items: [
                { id: "q1", t: "What did Nell say when she stopped waiting?", bin: "fact", wrong: { infer: "The words she said are stated. You point. You do not step past them.", analyze: "This does not ask what a part does. It asks for the line." } },
                { id: "q2", t: "Why might Cal have believed the blame was his?", bin: "infer", wrong: { fact: "The passage may not state his reason. You would be stepping from evidence.", analyze: "This asks for a reason about a character, not for the job a paragraph is doing." } },
                { id: "q3", t: "What does the waiting scene do that a story starting at “It was me” would not?", bin: "analyze", wrong: { fact: "No single fact answers this. You have to look at a part and say its job.", infer: "You may infer along the way. The question’s job is analysis (分析): what this part contributes." } }
              ],
              okSay: "Recall points. Inference steps. Analysis says what a part is doing. You needed all three names, because one answer-habit cannot cover them.",
              hint: "Pointing, stepping past, or explaining the job of a part."
            },
            {
              kind: "choice",
              label: "Interpretive",
              prompt: "“What idea about blame and truth does this story support?” What kind of question is that?",
              options: [
                { t: "Factual. Any question about a story is factual.", ok: false, say: "A factual question would ask what happened. This asks for the idea the story supports. That is interpretive." },
                { t: "Interpretive. It asks for a theme-sized reading, and that reading can lose.", ok: true, say: "Interpretive questions ask what the text suggests about people, life, or meaning. They are not answered by one pointed fact. They still owe the turn evidence. Evaluation would judge. This question does not ask “was she right?”" },
                { t: "A trick. Serious readers never interpret.", ok: false, say: "Interpretation is one of the jobs. Refusing it leaves you with events and no idea. The discipline is that the idea has to be able to lose, not that the question is forbidden." }
              ]
            }
          ],
          name: { title: "Kinds of questions", body: "Factual questions ask for recall. Inferential questions ask for a step beyond the text. Interpretive questions ask what the work suggests, including theme or intent. Analysis asks how the parts work: a structure, a scene, a choice. Evaluation asks for a judgment with reasons. These names match the kinds of thinking a reading test is allowed to demand. Answering a factual question with a moral, or an interpretive question with a color, means you did a different assignment." },
          exit: "You can name the question. Applying the story to your own life is a further step, and it is easy to disguise as what the text said."
        },
        {
          id: "t8s7",
          concepts: ["application"],
          tag: "GROWTH · 07",
          title: "The life you bring is not a sentence in the hall",
          intro: "Personal application is allowed. Pretending the text stated it is not.",
          bridgeTitle: "“I would have told at once” is about you",
          bridge: "Application happens when you connect a text to a situation beyond the page. It can be useful, but it must stay separate from what the story actually says. Nell's story is about a cracked cup and a false accusation. You may think about a time you needed to correct a mistake with a friend. That is your application. The story did not mention your friend or tell you exactly what to do tonight. A careful reader can make the connection and still say, “This part is my example, not a fact from the story.” Keep three things clear: what the text says, what you infer from it, and how you choose to use the idea.",
          anchor: "Say “this is what I am taking into my own life.” Do not say “the text stated my life.”",
          eyebrow: "PLAY 07 · YOUR LIFE",
          playTitle: "Where does this sentence belong?",
          playLead: "Keep the cup story fixed. Then look at what a reader adds.",
          focus: "A belief can be serious and still be an application, not a fact in the paragraph.",
          next: "Finish this trail",
          tasks: [
            {
              kind: "choice",
              prompt: "A reader says, “I should tell my friend about the ruler I broke, because hiding it would copy Nell’s wait.” What is that?",
              options: [
                { t: "Recall. The ruler is in the story.", ok: false, say: "The story has a cup, not that reader’s ruler. You cannot point at the ruler. Calling it recall invents textual evidence." },
                { t: "Application. The reader is carrying the story’s situation into a choice in their own life.", ok: true, say: "Personal application (个人应用) uses the reading in your own life. It can be honest. It is not what the text stated. Label it as yours." },
                { t: "The author’s intent, proved.", ok: false, say: "Intent has to be cashed by choices in the text. The text never mentions this friend or this ruler. Your decision may be good and still not be the author’s sentence." }
              ]
            },
            {
              kind: "choice",
              label: "A belief",
              prompt: "The same reader adds, “My belief says hiding a harm is wrong, so I will tell.” How should that be marked?",
              options: [
                { t: "As a fact the story stated about that belief.", ok: false, say: "The story did not state the reader’s belief. Treating a personal or religious conviction as a line in the paragraph confuses application with evidence." },
                { t: "As application: a belief the reader brought, used to decide, and not as a sentence the text already contained.", ok: true, say: "You may apply a story to what you believe is right. That is part of thinking with a text. You keep the label. The belief is yours. The events are the text’s. Critical thinking uses both and does not fuse them." },
                { t: "As a reason to change the plot summary so the cup becomes a ruler.", ok: false, say: "Application does not rewrite the plot. The cup stays a cup. Your ruler stays in your life." }
              ]
            }
          ],
          name: { title: "Personal application (联系自己)", body: "Application is what you do with a text in your own life: a choice you might make, a belief you hold, a situation that rhymes with the story. It is a real part of reading. It is not recall, not the main idea, and not proof of the author’s intent. Say that it is yours. You may bring beliefs about right and wrong, including religious ones, into that step. You may not pretend the passage stated your life, your belief, or a command it never paid." },
          exit: "You can say what a passage is about, what lesson it will pay, and what it will not. You still cannot say who is allowed to know the things this telling claims."
        }
      ]
    }
  );
})(typeof globalThis !== "undefined" ? globalThis : this);
