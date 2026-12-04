# Final audit

Two rounds are recorded here. A conclusion in Round 1 describes commit `c79995a` on `main`. It is not a description of the pull-request branch. Current behavior is Round 2 plus the engineering fixes on that same branch.

## Round 1 — historical, commit `c79995a` on main

This round rebuilt the course from the earlier eight trails. It is what `main` and the live site still run. The notes below are kept so that history is not lost. They are not the current branch’s behavior.

What that version kept from the workbench: one page, one current question, act first, the name after the distinction, Next locked, one closed trail at a time.

Knowledge changes that landed in `c79995a`:

- Accuracy means the words match the page.
- Rate is not a prize for the fastest clock.
- Oral reading and silent reading are not scored from the same evidence.
- Simile, metaphor, and personification are different tests.
- Verbal, situational, and dramatic irony are different gaps. A lie is not verbal irony.
- The five-stage plot picture is a tool with limits.
- Summary, plot summary, main idea, moral, and theme are different sentences.
- Author, narrator, and character are different roles.
- Chronological order, sequential steps, and cause are different structures.
- Free verse, blank verse, and limerick have the forms named in the coverage map.

What `c79995a` still said, and which this branch no longer says:

- Fluency was “a smooth reading.” A reader who misread a word but sounded smooth could be called fluent. That definition is historical only.
- A writing draft could open the reference once it was long enough. The learner was not required to mark a rubric line by line or to revise an unmet line.
- Collaboration was only a solo protocol. It was not labeled as an adaptation, and there was no two-person path.
- The reading log was a single silent passage.
- The learner did not read a passage aloud.
- Browser checks confirmed that controls existed. They did not run a full oral reading, two silent records, or a two-person exchange.
- Node tests were 7 passing tests.
- `.github/workflows/pages.yml` published the site on every push to `main` and did not run tests first.

Counts at `c79995a`: 23 trails, 115 steps. About 199 of about 230 tasks were choices.

Unfinished items that were already true then, and are still true unless Round 2 says otherwise: choice is the main gesture; there is no geography unit; meter is a beat count, not a full scansion course; biblical material was not copied in.

## Content corrections on this branch

These sit on top of Round 2. They correct definitions that had turned a useful check into a rule.

- Expression, `t2s1`: sentence stress follows new information, contrast, or intent. Lexical stress is separate. A function word can be the stressed word. The oral self-check no longer requires two named words.
- Plot, `t11s1`, with the climax and plot-summary wording kept consistent: plot organizes events and need not solve a problem.
- Foreshadowing, `t11s6`: an earlier hint. Deletion is a supporting check.
- Setting, `t10s6`: time and place, whether or not it drives the plot. Deletion judges structural role only.
- Symbolism, `t16s6`: textual evidence of meaning beyond the literal thing. Repetition is evidence, not a requirement.
- Descriptive writing, `t22s2`, and the description definition in `t5s1`: purpose and sensory experience. Movement is allowed. The “then” test is a check.

## Round 2 — current branch `cursor/reading-quality-409e`

Teaching commit `5e2f6f9`, then the engineering commit on the same branch. `main` is still `c79995a`. The live site is unchanged until this branch is merged by a person.

### What the code does now

Fluency, in `t2s3`, is accuracy, automaticity, and prosody together, in the sense of the EEF reading-fluency glossary. Ada’s smooth misreading is not fluent. Bo’s accurate but effortful flat reading is not fluent. Chen, who has all three, is. Comprehension is still a separate question. This is Adapted coverage: the definition matches the glossary, and the page does not award a fluency score. Partial would be wrong for the definition and too strong for the performance. The performance remains unverified by the page.

Oral reading, in `t2s6`, asks the learner to read one short original passage aloud twice, mark words, pauses, stress, and volume, and answer a meaning question. The page grades the meaning question and whether each timing was long enough to have read the lines. It does not grade the voice. Speech recognition is optional, off until the learner asks for it, and is not a score. Volume and poise stay Partial: volume has an ungraded self-mark; poise is still only explained.

Silent reading, in the same step, stores two entries: a short story and a short explanation. Each needs a time, a missed-word count, and its own meaning answer. A missed-word count must be a whole number from 0 through that passage’s word count. Empty, negative, decimal, and non-numeric values do not count. Passage rate is every word in the passage divided by seconds, times 60. It does not subtract missed words and is not a correct-word rate. Two entries are not the commercial set of 25 timed readings. Status: Adapted.

Writing, in `t6s4` and `t22`, keeps an open draft and a rubric. The learner marks each line met or not. An unmet line cannot be marked met until the draft changes. The reference opens after that self-check. The page says this is a system check plus a self-check, not an outside judgment of writing ability. Status: Adapted. Writing ability remains unverified by another person.

Collaboration, in `t21s6`: the required path is labeled a solo adaptation and is not collaborative learning. The optional path needs two different sentences from two people at one keyboard. The page checks that the sentences exist and differ. It does not grade them. Status: Adapted.

Biblical worldview stays Excluded. That is a scope choice, not a completed lesson.

Paths: 23. Steps: 115. Tasks: 236, of which 200 are choices.

### Tests and deploy, for this branch

`node --test tests/course.test.mjs` is what GitHub Actions runs. It includes path and step counts, the missed-word cases, oral completion rules, writing that cannot pass on word count, and the solo collaboration acknowledgment.

`tests/browser-ui.mjs` operates the page: oral start and finish for two passes, self-checks, comprehension and the limit question, separate silent records, illegal missed-word counts, a legal 0, the two-person path, the solo path, Next locked until the step is done, and refresh keeping a saved pass. A control that merely exists is not treated as a completed interaction.

Deploy, in `.github/workflows/pages.yml`:

- Pull request: tests run, deploy skipped.
- Push to `main`: tests run, then deploy if they pass.
- Manual run on `main`: tests run, then deploy if they pass.
- Manual run on any other branch: tests run, deploy skipped.

Failed tests block deploy because deploy needs the test job. A pull request does not publish the live site.

### Still unresolved on this branch

- The page cannot hear accuracy, fluency, volume, or poise. Those performances stay unverified.
- Two silent entries are not a year of timed reading.
- A dishonest writing self-check can still be clicked.
- Most tasks are still choices among readings.
- The language-level question in `docs/language-difficulty.md` is unanswered. The course was not rewritten for a different audience.
- Biblical worldview remains excluded.

## Round 3 — reading library extension

This round adds reading material inside existing steps. It does not change the sequence, page behavior, task types, or deployment workflow.

- `t5s2`: a 195-word original informational article on beaver dams, including the difference between a dam and a lodge, habitat creation, and habitat loss.
- `t13s2`: a simplified classroom retelling of the Norwegian traditional tale *The Three Billy Goats Gruff*, with collector, translator, edition, and adaptation status named.
- `t18s1` and `t18s2`: complete public-domain poems by Christina Rossetti and Robert Louis Stevenson, used for stanza development and end-rhyme analysis.
- `t20s4`: *The Bench at Maple Stop*, a 685-word original story in three chapters, used for character and setting analysis.
- README, lesson-quality rules, and curriculum coverage now distinguish course-written work from sourced public-domain texts and labeled retellings.

### Validation

- GitHub Actions run `47285944354`: `node --test tests/course.test.mjs` — 13 passed, 0 failed.
- The deploy job was skipped because this is a pull request. The live site was not changed.
- The browser UI suite was not rerun in this round; no UI or interaction code changed.
- PR #4 is stacked on PR #3's branch. It is not merged and does not deploy.
