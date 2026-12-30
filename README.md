# Quiz workspace

Reusable HTML/CSS/JavaScript practice app with German UI and multilingual content. The public site is https://alebo.github.io/practice-room/. Repository paths, scripts, and documentation use English; learner-facing content may use any language.

## Layout and ownership

```text
app/                                  Shared quiz UI, scoring, reports, and styles
scripts/                              Content, build, publishing, and evidence tools
content/
  active-set.json                     Exercise shown at the homepage
  tests/biology-grade-8-2026-11/
    test.json                         Test metadata: subject, month, display title, legacy routes
    sets/
      001-basics/quiz.json             Original single-answer exercise
      002-nutrients-and-digestion/
        quiz.json                     Authoritative question data
        questions.txt                 Optional author-provided handout
        solutions.txt                 Optional author-provided answer key
        assets/                       Optional published question images
    sources/                          LOCAL ONLY: identical structure for every test
      README.md                       Provenance, coverage status, and reference link
      test-scope.txt                  Original announced topics and separate interpretations
      source-content.txt              Single maintained topic-organized reference
      originals/                      Original files, any format; preserve filenames
private/
  learners/<learner-id>/               LOCAL ONLY: imported responses and reviews
    imports/                          Original copied reports or source notes
    attempts/<attempt-id>/
      report.txt                      Original imported report
      attempt.json                    Answers plus exact quiz snapshot and provenance
      review.json                     Verifier assessments and notes
    knowledge-gaps.json               Evidence for this test only, grouped by skill
.agents/skills/quiz-content/           Project-local question-authoring skill
.agents/skills/quiz-feedback/          Report import, grading, and learner feedback
tests/                                Unit/browser checks and sample fixtures
deployment/pages-workflow.yml         Optional Actions workflow template
.playwright/                          Generated browser-test results and reports, ignored
dist/                                 Generated static site, ignored by Git
```

Keep the app and publishable questions/answer keys in this repository: the practice app already delivers answer keys to visitors, and versioning content with the engine makes deployments reproducible. Keep learner answers, assessments, knowledge-gap notes, and original study materials out of Git and the site deployment. Learners may explicitly share encrypted reports through PrivateBin; this is separate from the public site files. `.gitignore` excludes `private/` and test `sources/`; the builder copies only the app, explicit quiz data, supported image assets, and bundled Mermaid. Moving to a private content repository later is possible without changing the quiz schema; it is not needed for these public exercise sets.

The imported first-attempt evidence is under the local learner alias `learner-001`. Its provenance identifies it as reconstructed from existing notes, not a new online submission. No learner data is committed. Back up `private/` and `sources/` separately if needed; Git does not protect these local files.

## Preview and checks

Node.js 22 or newer is required.

```sh
npm ci
npm run sets:list
npm test
npm run build
npm start
```

Open http://127.0.0.1:4173. The homepage opens the active set; each set also has a stable route:

```text
/tests/biology-grade-8-2026-11/001-basics/
/tests/biology-grade-8-2026-11/002-nutrients-and-digestion/
```

Copied reports use the stable set URL even when a visitor starts at the homepage. All sets share the same app and Mermaid bundle. Browser progress is keyed by quiz ID, so sets do not overwrite one another.

For browser checks:

```sh
npx playwright install chromium
npm run test:browser
# Or use installed Google Chrome:
PLAYWRIGHT_CHANNEL=chrome npm run test:browser
```

Browser checks explicitly build with sample assets; ordinary builds and publishing exclude those test-only assets. The mixed-question fixture keeps FRQ, image, and diagram regression coverage independent of current content.

## Add and publish an exercise set

1. Create a set with English slugs:

   ```sh
   npm run set:new -- --test biology-grade-8-2026-11 --set 003-targeted-practice --title "Gezielt weiterüben"
   ```

2. Replace the scaffold in `content/tests/biology-grade-8-2026-11/sets/003-targeted-practice/quiz.json`. This JSON is the only app input; optional text handouts are reference documents, not a second runtime source. Put selected images in the set's `assets/`. Use the local `$quiz-content` skill for authoring conventions.
3. Choose the homepage set:

   ```sh
   npm run set:activate -- --test biology-grade-8-2026-11 --set 003-targeted-practice
   npm test
   npm run build
   ```

   To preview a different homepage without saving that selection, use `npm run build -- --test biology-grade-8-2026-11 --set 003-targeted-practice`.

4. Review locally, run relevant browser checks, and commit all intended public changes. Before every deployment, push the source to `origin/main` as `alebo`. The publisher verifies that the build commit matches the current GitHub `main` tip. A local commit alone is insufficient.
5. When publication is requested, run:

   ```sh
   npm run publish:pages -- --dry-run  # Validate without changing GitHub
   npm run publish:pages
   ```

   The command requires committed app/content/tooling changes, refuses scaffold placeholders, runs unit checks, builds a clean site, and updates `gh-pages` without force-pushing. It uses the current `gh` login over HTTPS. No workflow permission is needed. Check the resulting deployment using `gh run list --repo alebo/practice-room --branch gh-pages`, then verify the live URL. A successful Git push alone does not verify deployment.

Each build includes all exercise sets, so old links remain usable when the homepage changes. Editing an existing set requires increasing its `version`. Saved browser attempts retain their own question snapshot and remain readable and copyable; the new version is used only after the visitor explicitly confirms a full restart. Prefer a new set for new exercises. Imports verify the report version and store a full quiz snapshot, preserving the meaning of previously imported answers. To import a report for an older edited version, restore that version of the set from Git first.

## Question format

A quiz contains `id`, integer `version`, `language`, `title`, `subtitle`, `label`, and `questions`. Give every set a unique quiz ID and every question a stable ID. Existing IDs from previously published content are preserved for browser compatibility.

- MCQ: `type: "mcq"` (or omitted), `prompt`, `options: [{id, text}]`, `correct: [optionId, ...]`, and optional `explanation`.
- Fill in the blanks: `type: "cloze"`, `prompt`, `sentence` with one `{{blank}}` per input, and `blanks` with one array of accepted strings per input in sentence order. For example, `"sentence": "Wir {{blank}} gestern {{blank}}.", "blanks": [["sind"], ["gelaufen", "gerannt"]]`. Matching preserves case and accents, normalizes Unicode to NFC, and ignores leading, trailing, and repeated whitespace. **Antwort prüfen** marks each input in place and locks the responses for that attempt. The review shows accepted answers and a score per blank.
- Sentence matching: `type: "sentence-parts"`. Each label earns one point for the exact selection. Checking requires a selection for every label. A missed label makes the sentence eligible for retry.
- FRQ: `type: "frq"`, `prompt`; no options, automatic grade, or model answer. Plain multiline text only; skipping is allowed and answers can be edited in final review.
- Shared optional fields: `topic` (display label), `language`, `skills` (stable English concept tags, such as `digestion.mouth`), `image: {src: "./assets/example.svg", alt: "..."}`, `mermaid`, and `diagramDescription`.

Questions shuffle within sections in the order MCQ, fill-in-the-blank, sentence matching, and FRQ. MCQ options also shuffle. Only the exact correct set earns an MCQ point. Avoid position-dependent options. Browser answers use `localStorage` under `lernraum:<quiz-id>`, with the complete question snapshot, drafts, selections, order, and original/retry state. There is no app expiration. Reloading or reopening the same set restores the saved attempt. Copying does not clear it. Incompatible legacy data is preserved with a raw-data copy option until an explicit reset. Browser data clearing, private browsing, or unavailable storage can prevent persistence.

The UI remains German and content is rendered as plain text, except explicitly supplied images and Mermaid diagrams. FRQs are not automatically assessed. Retry scores remain separate from the original full-test report.

### Sentence matching

Add this object to the `questions` array of a set's `quiz.json`.

```json
{
  "id": "split-predicate",
  "type": "sentence-parts",
  "mode": "free",
  "prompt": "Bestimme Subjekt und Prädikat.",
  "labels": ["Subjekt", "Prädikat"],
  "chunks": [["Der neue Schüler", 0], ["ruft", 1], ["seinen Freund", null], ["an.", 1]],
  "explanation": "„Ruft“ und „an“ bilden zusammen das Prädikat."
}
```

Write chunks in sentence order. Each pair contains the text and its zero-based index in `labels`. Use `null` for unasked words. Repeat an index for separated parts. Every label needs a solution. The app joins chunks with spaces and checks word positions, so repeated words remain distinct. Attach punctuation to adjacent words.

- `"mode": "free"` (default) lets learners drag across words or tap the two endpoints. Use **+ Teil** for separated words.
- `"mode": "chunks"` displays the chunks as draggable units. Learners can also select a label and then click or tap a unit.

Run `node scripts/build.mjs --fixtures` and then `npm start` to open the [local example set](http://127.0.0.1:4173/sentence-parts/). Its [quiz.json](tests/fixtures/sentence-parts/quiz.json) demonstrates both modes.

## Import answers and prepare targeted follow-up questions

Visitors finish a test and can either copy the report text or explicitly create an encrypted sharing link. The site does not automatically upload answers or collect identities. Save a received report in `private/learners/<learner-id>/tests/<test>/imports/`, then:

```sh
npm run answers:import -- --learner learner-001 --test biology-grade-8-2026-11 --set 002-nutrients-and-digestion --file private/learners/learner-001/tests/biology-grade-8-2026-11/imports/set-002-report.txt
npm run answers:gaps -- --learner learner-001 --test biology-grade-8-2026-11
```

Import checks the title and version and matches every question and selected option to that quiz. It rejects mismatches and duplicate reports, preserves raw text and the quiz snapshot, and recalculates MCQ, sentence matching, and fill-in-the-blank results. An ambiguous text report is rejected for manual clarification. The importer treats the literal FRQ response “Nicht beantwortet” as skipped.

### Share and import a PrivateBin link

At the end of a test, **Link erstellen** encrypts the current full-test report in the browser and uploads only ciphertext to `https://privatebin.net/`. The learner then presses **Link kopieren** and sends the full link to the verifier. No registration or application backend is required.

The selected instance currently allows three-day pastes and enforces a one-minute interval between uploads. The page reuses an existing unexpired link for unchanged answers. Editing an FRQ marks the existing link as outdated; creating a new link shares a new snapshot. Old links are not silently updated. Burn-after-reading and discussions are disabled. The app's report limit is 512 KiB.

```sh
npm run answers:import -- --learner learner-001 --test biology-grade-8-2026-11 --set 002-nutrients-and-digestion --url 'https://privatebin.net/?PASTE_ID#KEY'
npm run answers:gaps -- --learner learner-001 --test biology-grade-8-2026-11
```

Supply the complete URL, including the fragment after `#`. That fragment is the decryption key: anyone holding the complete link can read the report. The importer fetches ciphertext without sending the key, decrypts locally, and uses the same validated report import as `--file`. It accepts only `privatebin.net` HTTPS links; password-protected pastes are not supported. Full secret links are not written to import provenance or printed by the importer.

Sharing, import, and link expiry do not clear browser answers. A confirmed local restart clears the saved attempt and its local share link, but it does not delete a previously uploaded paste; the paste expires independently. If the service is unavailable or rate-limited, the report remains available for copying and later retry. Actual encrypted upload, official PrivateBin viewing, and CLI import were verified with synthetic data; the test pastes were deleted afterward.

Protocol reference: https://github.com/PrivateBin/PrivateBin/wiki/Encryption-format

For FRQs, edit the attempt's `review.json`: `assessment` is `unreviewed`, `correct`, `partial`, or `incorrect`; add `notes` explaining the evidence. MCQ scores remain derived from the selected answers; review notes may supplement them. Run `answers:gaps` again after review.

The resulting local `private/learners/<learner-id>/tests/<test>/knowledge-gaps.json` groups evidence by `skills` (or `topic` as a fallback), recording the original prompt, missed correct options, incorrect selections, verifier notes, and attempt references. Unreviewed FRQs are listed separately and do not count as gaps. Import timestamps are not the dates when the learner took the test. Repeated attempts are retained as separate observations, not treated as independent proof of knowledge.

To create the next exercise, read this evidence, choose the concepts needing practice, and author a new set using those skill tags. Keep learner-specific rationale and attempt references in `private/`; publish only the resulting questions. This workflow supports evidence-based authoring; it does not automatically invent questions or infer mastery from a single answer.

### Return graded feedback

In the attempt's `review.json`, put learner-facing explanations in each question’s `feedback` string. Keep verifier-only observations in `notes`. For example, a free response can have `{"assessment":"partial","notes":"","feedback":"Die Begründung fehlt noch."}`. Regenerate after edits using the imported attempt folder name.

```sh
npm run answers:feedback -- --learner learner-001 --test biology-grade-8-2026-11 --attempt ATTEMPT_ID
```

Default generation runs locally. Only when the user explicitly requests a PrivateBin or short messenger link, add `--privatebin` to the same command. This encrypts the compressed feedback locally and uploads the ciphertext to privatebin.net. The text file then starts with a short app link valid for three days, followed by the self-contained link. The app fetches the encrypted snapshot and uses the key in the fragment to decrypt it locally. Anyone with the full short link can read the feedback until expiry. The JSON file stays the same in both modes. If the upload fails, the command saves the local files with the self-contained link and exits with an error. Re-running with the flag creates a fresh paste.

The command writes `feedback.txt` and `feedback.json` beside `review.json` and replaces those two outputs on reruns. The text starts with a link to the specific set. It opens the checked quiz cards one question at a time. Back and Next move through the submitted answers. For cloze and sentence matching, the attempt selector switches the inline corrections and grade between the original and each retry. Learner-facing comments apply to the question across attempts. Free responses show the submitted text and the verifier’s grade. The review is read-only and independent of saved practice progress. The link carries gzip-compressed, base64url-encoded JSON in `#feedback=`. The browser keeps the fragment out of HTTP requests. Anyone with the full link can read the answers and feedback. Keep both files and links private. Long links can be truncated by messaging apps, so send the text file intact.

Schema version 1 includes `quizId`, quiz `version`, and an ordered `questions` array. Each entry contains `id`, `feedback`, and `answer` (option IDs, blank strings, word-index lists per label, or multiline text). Multipart questions can include `retries` with `round` and `responses`. FRQs carry the verifier’s `assessment`. Other grades use the quiz answer key. Mixed multipart results show partial correctness, and MCQs require the exact set. The viewer requires the matching quiz ID, version and questions. For local preview, replace the public site prefix through `/practice-room/` with `http://127.0.0.1:4173/` after building and starting the app.

## Hosting

The repository uses branch-based GitHub Pages publishing from `gh-pages`. The optional workflow in `deployment/pages-workflow.yml` can instead be installed under `.github/workflows/` when the GitHub token has workflow permission and Pages is switched to Actions. Both paths use the same content builder.

MCQs can be left unanswered with **Weiß ich nicht**. The solution is shown before continuing; unanswered questions earn no point, persist across reloads, appear as **Nicht beantwortet** in reports, and remain available for retry. Imported evidence identifies unanswered MCQs separately from incorrect selections.

During an attempt, **Zurück** revisits earlier questions. FRQ responses remain editable, later drafts survive navigation and reloads, and checked MCQs stay locked after solutions have been shown.

The header test selector lists each specific test with its subject, grade, and year-month (plus a distinguishing suffix when present). Each opens its own latest exercise set (highest numbered set directory). This is independent of the configured homepage set. Older sets remain available through their permanent URLs; switching subjects preserves each quiz’s saved progress.

The **Neueste Übung laden** button checks the published `latest-sets.json` for the current dated test and opens its newest set. It requests a fresh manifest and uses a refresh token for the page and question data, so an already-open older page can discover a newly published set. Saved answers stay attached to their quiz ID; loading the same set does not reset an attempt or replace its saved version. If the lookup fails, the current attempt remains open and the button can be retried.

## Dated tests and isolated learner evidence

A test is a specific assessment, not an entire school subject. Use IDs such as `biology-grade-8-2026-11` and `politics-grade-8-2026-11`; append an additional identifier for multiple tests in one month. Each test owns its sources and numbered exercise sets. A source-only test folder may exist before its first exercise is authored.

`test.json` separates the stable subject key (`biology-grade-8`) from the test ID and month (`2026-11`). Each dated test remains independently selectable; its highest numbered exercise is the default. `legacyIds` preserves former public paths, without duplicating canonical content. Published quiz/question IDs remain unchanged so browser answers survive the folder migration.

All learner material belongs under `private/learners/<learner-id>/tests/<test>/`: `imports/`, `attempts/`, `reviews/`, `planning/`, `feedback/`, `practice/`, and the test's own `knowledge-gaps.json` as needed. Even unassigned evidence uses `private/learners/unassigned/tests/<test>/`. Never create a learner-wide answer or gap aggregate. `answers:gaps` requires `--test`; cross-test evidence is rejected. For a new assessment, create a new dated test instead of appending unrelated material to the previous assessment.
