# Framework Party

A mobile-friendly IT0049 study space for CodeIgniter and Laravel.

## Reviewer Notes

Open [`reviewer.html`](reviewer.html) from the **Reviewer Notes** tab for a continuous reading version: roughly 19,000 words including code, 55 numbered sections covering all 300 PDF pages, 11 figures, 107 code examples, highlighted takeaways, tables, and original PDF page links. Each module contains definitions, explanatory workflow notes, and a source-linked connection guide. The notes preserve the original explanations and code while replacing the earlier situation and exam-cue labels with ordinary reading headings. All eight chapters remain open; there are no quiz prompts, answer reveals, or study-state controls in this document. The existing study website and original slides are preserved.

The notes are static HTML, readable without JavaScript, mobile friendly, and styled for browser printing. They follow the classroom PDFs and explicitly label corrections, prerequisites, and additional explanations. Official documentation links support those clarifications.

## A quieter interface

The home screen offers Study and Practice. The lesson library shows one module at a time. Additional practice modes, references, progress, appearance, and the timer are available on demand. All 31 lessons, 93 recall prompts, 480 practice questions, and 300 original slides remain intact.

## Study your way

- **Original slides:** all 300 pages of the eight course modules, with enlarged screenshots, extracted text, bookmarks, and studied-page marks.
- **Guided study:** 31 rewritten lessons with small explanations, memory cues, worked examples, and 93 self-assessed recall checks. An in-app review list returns topics after increasing intervals.
- **Practice:** 480 questions with explanations and original PDF page references, including 24 applied checks per module, across practice quizzes, typed recall, flashcards, training loops, timed rehearsals, and an ordered practice path.
- **Your progress:** saved sessions, a daily question goal, and badges earned from real activity.

Use the palette button in the header to choose **Daydream**, **Lagoon**, or **Peach Club**, with **Light**, **Dark**, or **Auto** appearance. Roomier reading and quiet motion are available there too.

The original course files and the independently written teaching version are kept separate. These materials are a study aid rather than an official examination.

## Run locally

There is no build step or backend dependency. Open `index.html`, or serve this directory:

```sh
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Publishing

This repository is a static GitHub Pages site. Publish `main` from the repository root. `.nojekyll` lets GitHub serve the files directly. All app links and assets use relative paths so deployment under a repository subpath works.

## Progress and preferences

Study activity and appearance preferences are stored in the current browser. Publishing makes the course available on different devices; it does not automatically synchronize their progress. **My progress → Export / Import** transfers a backup, including guided recall drafts and review dates.

The focus timer stays within the page. Guided review dates create an in-app due list, not external notifications. Timed rehearsals continue counting elapsed time while away from the tab.

## Content and assets

Course PDFs are in `modules/`, their rendered slide screenshots are in `slides/`, and teaching content is in the JavaScript data files. Fonts are served locally. Bricolage Grotesque and DM Sans are distributed under the SIL Open Font License; licenses are included in `assets/fonts/`.

## Validation

The practice, guided-study, slide-reader, appearance, and mobile navigation flows were exercised in the browser. All six palette/mode combinations were checked for automated accessibility violations on the home screen. Phone layouts were checked for overflow, readable lesson text, and accessible module selection. Reduced motion and native system appearance are respected.

The editable note chapters are in notes-source/. Rebuild reviewer.html with python tools/build_reviewer.py. The generator requires Python markdown-it-py and Node.js. It applies syntax colors during generation, so the complete notes remain readable without JavaScript.

`notes-source/module-connections.json` contains eight added reading guides. They explain route targets and view variables, query result shapes, upload representations, session lifetimes, Laravel response patterns, data-layer stages, optional replacement files, and mail conditions. They use the supplied PDFs as their scope. `tools/notes-source-map.json` accounts for each of the 300 source pages.

Each module contains 60 questions. The Practice screen permits 1–60 questions per new session, including the optional practice modes. Revised questions receive versioned IDs. Previous answers do not count as attempts on a changed question. The app keeps session history, original-slide progress, and unchanged question records. A saved session that contains a retired question closes safely.

## Application practice and code colors

The questions test concepts and decisions. They do not ask students to remember arbitrary slide labels, demo credentials, or the number of sample records. Situations cover request routing, query results, validation failures, missing records, file replacement, access checks, and notification conditions. The notes explain the same reasoning with new examples. The supplied modules define the course scope.

The canonical bank is `tools/question-bank.json`. Rebuild the deployed data with `python tools/expand_questions.py`. The script preserves the module data and uses the reviewed bank instead of generating slide-recall questions.

Code examples use locally bundled PrismJS 1.30.0. The MIT license is in `assets/prism/LICENSE`. The shared renderer supports PHP, Blade, HTML, SQL, shell commands, environment settings, and Apache configuration. Syntax tokens distinguish keywords, variables, functions, strings, numbers, and comments. Both appearance modes use readable token contrast. Normal answer text uses the body font; code uses a monospace font.

Run the content checks after edits:

```sh
node tools/check_question_bank.cjs
node tools/check_answer_feedback.cjs
node tools/check_code_format.cjs
python tools/check_reviewer.py
node tools/check_reading_notes.cjs
```

The checks verify the canonical bank, 60 questions and 24 applied checks per module, unique answers, PDF references, code escaping, Blade tokens, and exact source text in all 107 rendered code examples. The reading-note check reverses the explicitly recorded style edits and compares each chapter with its original hash. It also checks the 300-page source map. Browser checks cover answer feedback, session completion, the 60-question limit, retired sessions, retained slide progress, dynamic lesson code colors, and mobile code scrolling.

## Exam answer explanations

All 480 questions include a rewritten correct-answer explanation and an authored explanation for each incorrect choice. After submission, an exam review identifies the selected mistake and explains the remaining options. Practice quizzes and revealed question-bank answers use the same explanations. Active timed exams keep explanations and grading hidden until submission.

Explanations are matched to choice text, so shuffling cannot attach a reason to the wrong option. Eight ambiguous items receive revised IDs; unchanged questions retain their IDs and saved records. The full notes, course PDFs, and original slides remain intact.

Edit the authored reasoning in `tools/add_answer_explanations.py`. Run `python tools/add_answer_explanations.py`, then `python tools/expand_questions.py` to update the canonical bank and deployed data. Run `node tools/check_answer_feedback.cjs` to check every option and selected-answer state. `tools/check_exam_feedback.browser.js` checks a two-question rehearsal with one wrong answer and one correct answer.

API overlap corrections were checked against the official [CodeIgniter model reference](https://codeigniter4.github.io/userguide/models/model.html#find) and [session reference](https://codeigniter4.github.io/userguide/libraries/sessions.html#flashdata). The result-shape explanations distinguish Laravel collection retrieval from single-record, count, and existence operations.

## Shuffle and question navigation

Use **Shuffle questions and choices** when you start a session. Turn it off to use the original question and choice order.

Use **Shuffle remaining** in a quiz, exam rehearsal, or training loop. Answered questions and their choice positions stay fixed.

Use **Previous question** to review an earlier answer. Navigation does not add attempts or change recorded scores. Typed recall keeps unfinished drafts.

Exam rehearsals keep the original deadline. Answer explanations appear after submission. The practice path keeps its module order.

Run `node tools/check_question_tools.cjs` to check partial-session shuffling and answer preservation. The browser checks cover navigation, resumed sessions, exam timing, and recall drafts.
