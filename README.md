# Past the Words

「读过字以后」

A static site about one reading problem: the words can be fully recognized, and the meaning still not read. Five pages grow from that question. Each page is a closed loop. The next page appears only because the current one fails on a case you can point at. Small tasks sit inside the pages. Definitions arrive after the task.

## Open locally

From the repository root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

You can also open `index.html` in a browser. The tasks use plain JavaScript files. There is no build step and no server requirement beyond serving the files.

## GitHub Pages

Expected URL, after this site is on `main` and the Actions workflow has finished:

https://liamamilin.github.io/past-the-words/

Pages for this repository is already set to deploy with **GitHub Actions** (`build_type: workflow`), not from a branch. The workflow that was missing is `.github/workflows/pages.yml`. It is the official static starter: `actions/upload-pages-artifact` and `actions/deploy-pages`. It publishes the repository root on each push to `main`.

Merging the pull request is what puts the workflow on `main` and starts the first production deploy. This repo does not switch the Pages source.

## The path

Seed: you already recognize every word. Why might the meaning still not have been read? 「字都认得了，意思为什么还可能没读到」

1. **The words are not the move.** Same known words, three different moves, because the problem in the room changed. Stops when the kitchen is gone and imagining a situation is only decoration.
2. **The words are holding each other.** Forced by that missing kitchen. A hinge locks an order, or claims a cause. Stops when the same relation, told from two places, is not the same meaning.
3. **Someone is standing in the sentence.** Forced by that shift. A voice can report only what its place can know. Stops when two readings both respect the wall.
4. **A reading has to be able to lose.** Forced by those rival readings. Point at the piece that holds a claim, and name what would kill it. Stops when the words’ ordinary job returns an event that cannot happen.
5. **A word can be on loan.** Forced by “The clock ate the afternoon.” Borrow only after the ordinary job fails, then make the loan survive the next sentence. Fluency is this loop staying awake while the line moves. It is not a further stage.

## Tasks

- Same note, three kitchens, then a line that changes jobs (`index.html`)
- Move the hinge between two events (`stage-2.html`)
- What the hall can know (`stage-3.html`)
- Make a reading survive the cups (`stage-4.html`)
- Ordinary job, or on loan (`stage-5.html`)
- Four-line quiz with a diagnosis card (`quiz.html`)
