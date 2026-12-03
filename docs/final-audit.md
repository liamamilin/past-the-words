# Final audit

This is a record of the course that is on `main` after the rebuild, not a plan. The playable site is the curriculum in `curriculum/`. The objective map is `docs/curriculum-coverage.md`.

## What was kept

The workbench was kept: one page, one current question, a play card, a name that appears only after the distinction, a next control that stays locked, a closed trail, and a hint of the next question that is not taught early. Refresh keeps the place in this browser.

These distinctions were kept and rewritten in clearer Grade 5 English, because the underlying tests were sound:

- The milk note: knowing the words is not the same as seeing what the note did.
- `after` orders; `because` claims a reason.
- A reading has to be able to point at a piece, and to say what would kill the claim.
- First person and third person are tested by what the voice can know, not by a pronoun list alone.
- If “then” would be a lie, the paragraph is not a chronology.
- Hyperbole is a size that still works when you shrink it.
- An idiom stays a unit until the passage wakes the picture.
- Foreshadowing is an early detail the ending spends. A mystery lets a contradictory clue kill a guess.
- Free verse is a chosen line break, not a chopped sentence.
- Style is the cluster of choices the plot did not require.
- A fantastic stretch is what the other details treat as normal. A metaphor does not change that rule by itself.

The Pages workflow was not changed. There is still no build step and no backend.

## Knowledge that was wrong, and what it says now

| Old claim | What the course says now |
| --- | --- |
| Accuracy is “catching the job,” not the words. | Accuracy means the words you read match the page. It is not comprehension. |
| Fluency is the checks staying awake. | Fluency is a smooth reading in phrases, with expression, without stumbling. A smooth wrong reading can be fluent and inaccurate. A choppy correct reading can be understood and not fluent. |
| The fitting rate is simply the fastest pace that still “catches it.” | Rate is a measurement. A higher number that drops accuracy or comprehension is not progress. A slower reading that holds both still counts. |
| Silent reading is the same score as oral reading, heard inwardly. | Oral reading can be heard: accuracy, phrasing, expression, volume, poise, plus a comprehension question. Silent reading is timed and questioned. A silent score does not award poise. A lively voice does not award comprehension. |
| Personification is the same mechanism as metaphor. | A simile announces a comparison with *like* or *as*. A metaphor calls one thing the other. Personification gives a human action, feeling, or speech to a nonhuman. They can overlap. They are not one test. |
| Irony is one clash, either words against the room or aim against result. | Verbal irony wants the gap noticed. A lie wants to be believed, so a lie is not verbal irony. Situational irony is a result that undoes an aim, not every disappointment. Dramatic irony is knowledge the audience has and a character lacks. Suspense, where the audience does not know either, is not dramatic irony. |
| A complete plot is five names, one machine. | Introduction, rising action, climax, falling action, and conclusion are a tool. Some stories end on the turn. Some chapters stop early. Missing boxes are not invented. |
| A theme is any sentence the turn pays, and a main idea is whatever is narrower than a sermon. | A summary shortens without a new opinion. A plot summary keeps the problem and the turn. A main idea is the point of this passage. A moral commands. A theme is a sentence about life, not a topic word and not automatically a command. |
| The voice and the author were easy to merge. | The author writes. The narrator tells. A character is in the story. Author intrusion pauses the scene to address the reader. |
| Sequence covered both clocks and steps. | Chronological order is when events happened. Sequential order is the order of steps. Cause and effect claims a reason. “After” is often only time. |

Fantasy, fable, allegory, free verse, blank verse, and limerick are taught with the boundaries in the coverage map. Blank verse keeps a regular meter and does not rhyme; the usual English line is described as iambic pentameter after the learner can tap five beats. A limerick is AABBA, with beats 3-3-2-2-3, and the last line turns. “Count the matches” for allegory is labeled a teaching aid, not the definition.

## What was added

The old course had 8 trails. This one has 23 trails and 115 steps, in five stages that start from one seed: recognizing every word is not the same as understanding the passage. Each step’s exit is the concrete limit the next step picks up. The home page does not list the trails.

New operations, besides choosing a reading: marking a word in the line, ordering events, sorting claims into bins, writing against a rubric and a reference, a reading log, and looking at a drawing or a floor plan. Open-ended prose is not auto-graded. The page checks that a draft exists and that the reference was opened. The learner checks the rubric.

## Where the objectives live

Every reading objective tracked in `curriculum/objectives.js` has a first step. The table is `docs/curriculum-coverage.md`. All of those rows are marked covered. Grammar, penmanship, and the separate spelling course are not in this course. Commercial reader text is not in it either.

Two placements are easy to misread:

- The cast is exercised in `t14s1` (who may enter) and the concept id sits on `t14s2`, next to act and scene, because that step is where a returning cast is distinguished from a new play.
- The biographical novel is distinguished from historical fiction in `t12s5`, then sorted with biography and autobiography in `t13s1`.

## What is still unfinished

- Most tasks are still a choice among readings. That is the right operation when the knowledge is “which reading holds,” and it is the majority: the course file count at build time was about 199 choice tasks, 11 sorts, 7 mark tasks, 7 writing tasks, 3 orderings, 2 picture tasks, and 1 reading log. A later pass could turn more “which word” items into taps. It is not a catalog of terms, and it is not only multiple choice, but choice is the main gesture.
- There is no live partner. The collaboration step is a solo protocol: state the other reading’s best evidence, then say what the text will not hold.
- Personal application is where a reader may bring a belief about right and wrong. The course does not teach a Bible curriculum and does not copy discussion questions from the commercial readers.
- The “map” task is a floor plan with one door. It is the reading skill of following a labeled figure. It is not a geography unit.
- Meter is a count of strong beats. The course names iambic pentameter for blank verse. It does not teach a full scansion system.
- Writing quality is self-checked. A long nonsense draft that meets the word count can open the reference. The closed question after it is what the page can actually judge.

## Tests that were run

`node --test tests/course.test.mjs` — 7 tests, 7 passed. They check the seed chain, the two-concept cap, feedback on wrong options, prerequisite order for every objective, the absence of the old wrong definitions, and the lock / retry / unlock behavior for choice, mark, order, classify, write, and the reading log.

A headless Chrome pass against `python3 -m http.server` then did 21 checks, all passing: the home seed and Chinese gloss, no catalog of later trails, a wrong answer that explains itself, Next locked, the transfer task, the name appearing only after both tasks, refresh keeping that step, a 390px width without horizontal overflow, a mark task, an ordering task, a sorting task, a writing task whose reference stays locked until there is a draft, the reading log, the picture, and keyboard focus on a control.

Not done: a human click-through of all 115 steps. The state machine is covered by the scripted solver; the browser covered each kind of control and the progress rules.

## Second round

A later pass, on a branch, corrected fluency and the way practice is counted. Fluency is accuracy, automaticity, and prosody together. Ada’s smooth misreading is not fluency. The learner now reads one passage aloud twice and keeps two silent log entries. Writing requires a line-by-line self-check and a revision if a line is unmet. Word count is not treated as mastery. Collaboration’s required path is labeled a solo adaptation. An optional two-person path needs two different sentences. Biblical worldview stays excluded. Details are in `docs/curriculum-coverage.md` and `docs/language-difficulty.md`.

## Pages

`.github/workflows/pages.yml` is unchanged. It still publishes the repository root on a push to `main`.
