# Past the Words

「读过字以后」

A single-page reading course for Grade 5. You do not read an article and then take a quiz. You act on a line — choose, mark, sort, reorder, write, or keep a reading log — and the page answers that action. The next step stays locked until the distinction holds. The formal name appears only after that.

Seed: I can recognize every word. Why might I still not have truly understood the passage?

「我明明认识所有的单词，为什么仍然可能没有真正读懂一篇文章？」

The home page shows only the question you have reached. Finishing a trail hints the next question and does not teach it.

Course-written passages and poems are original. Public-domain works and retellings are identified with their sources and adaptation status. This is not a guide to any commercial reader.

## Open locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

No build step. `index.html` loads `logic.js`, the files in `curriculum/`, `app.js`, and `styles.css`.

Progress is stored in this browser (`localStorage`, key `ptw-v2`). A refresh keeps your place. Wrong answers can be retried.

## GitHub Pages

https://liamamilin.github.io/past-the-words/

Pages deploys with GitHub Actions (`build_type: workflow`). The workflow is `.github/workflows/pages.yml`. It publishes the repository root on each push to `main`.

## Where the map lives

The playable site is not a catalog. The objective map is `docs/curriculum-coverage.md`. Lesson rules are `docs/lesson-quality-rules.md`. What changed, and what the tests actually did, is `docs/final-audit.md`.

```bash
node --test tests/course.test.mjs
```

`tests/browser-ui.mjs` repeats the browser checks. It needs Chrome with remote debugging on port 9222 and the site on port 8765. GitHub Actions runs the Node tests before a deploy from `main`. A pull request runs the tests and does not publish the live site.
