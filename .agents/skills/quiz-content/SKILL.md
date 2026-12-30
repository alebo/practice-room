---
name: quiz-content
description: Create, convert, or edit exercise sets for this project's quiz, including targeted follow-up practice from reviewed knowledge gaps, mixed question types, images, and diagrams.
---

# Quiz authoring

Prepare content compatible with the quiz at https://alebo.github.io/practice-room/. This skill is project-local. Paths below are relative to the repository root, three directories above this skill folder.

## Source of truth

Before editing content, inspect `content/tests/<test>/sets/<set>/quiz.json` and `app/quiz.js` for validation, ordering, scoring, and report behavior. Inspect `app/app.js` when rendering matters. Treat the implementation as authoritative if it has changed since this skill was written.

Shared code is in `app/`. Each test has `content/tests/<test>/test.json`; each exercise set has one authoritative `quiz.json` and optional images under `assets/`. Repository paths and skill tags use English. Content may remain German or use another language. Preserve existing published IDs for browser compatibility.

`content/active-set.json` selects the homepage exercise. Every set also builds at `/tests/<test>/<set>/`. Use `npm run sets:list`, `npm run set:new -- --test ID --set ID --title TEXT`, and `npm run set:activate -- --test ID --set ID`; do not copy question files into app code. See `README.md` for preview and publishing commands. Creating content alone does not request deployment.

## Prepare and use study sources

When authoring from supplied materials, read `content/tests/<test>/sources/README.md` for provenance/status, then `sources/test-scope.txt` for the original announced topics and the maintained reference `sources/source-content.txt`. Originals live under `sources/originals/`; follow inventory links for private sources. The scope and content files have distinct roles; do not require an additional full transcription or summary, or treat a short revision sheet as the source of truth. If the reference is missing, lacks verified coverage/traceability, or is stale against the source inventory/hashes, use [prepare-sources](../prepare-sources/SKILL.md) to improve it before generating source-dependent questions. Let the announced scope govern coverage; use the materials for classroom terminology and depth. Relevant general knowledge may fill missing coverage at the specified grade level. Record supplemental claims separately in the local reference with their rationale and verification references where needed; do not misattribute them to the photos. Verify uncertain, specialized, current, or legal answer-key claims against authoritative sources. Excess material does not independently expand scope. Use the reference's topic organization to select material; inspect originals for uncertain text and visual dependencies. Do not treat a missing objective in the sources as evidence that it is outside scope, or turn uncertain OCR into an answer key. Keep extraction outputs ignored and learner-specific evidence separate.

## Supported questions

| Type | Input and assessment |
| --- | --- |
| Single-answer MCQ | `type: 'mcq'` or omitted. One option ID in `correct`; visitor selects one option. |
| Multiple-answer MCQ | Same schema, with multiple option IDs in `correct`; visitor selects all applicable options. |
| Fill in the blanks | `type: 'cloze'`. Use `{{blank}}` in `sentence` and one array of accepted answers per blank in `blanks`. |
| Sentence matching | `type: 'sentence-parts'` with `labels` and `chunks`. Use `mode: 'free'` for word selection or `mode: 'chunks'` for draggable phrases. |
| Free response (FRQ) | `type: 'frq'`. Visitor writes multiline plain text. No automatic grading or model answer; an external verifier assesses the copied response. |

Sections appear in this order: MCQs, fill-in-the-blank, sentence matching, then FRQs. Questions shuffle within each section, and MCQ options shuffle independently. Questions must stand on their own: avoid references to question position, option letters, “all of the above,” or an assumed previous answer. Refer to an option's content if a reference is necessary.

MCQs award one point only for the exact correct set, with no partial credit. Visitors press **Antwort prüfen**, see the correct options and an optional explanation, then continue; checked MCQ answers cannot be edited. **Weiß ich nicht** submits an empty selection, shows the solution, and allows continuing. It earns no point, remains eligible for retry, and appears as **Nicht beantwortet** in the review and report. Imported evidence marks it as unanswered rather than inventing an incorrect choice. The **Zurück** button returns to earlier questions during an attempt. FRQs can be skipped, save drafts as the visitor types, and remain editable when revisited or in the final review. Navigation preserves later drafts across reloads; checked MCQs remain locked. Blank or whitespace-only responses appear as **Nicht beantwortet**.

Do not present attachments, drawing inputs, audio/video responses, automatic short-answer matching, numerical tolerance grading, Markdown/HTML rendering, or dedicated LaTeX rendering as existing features. A numerical or mathematical answer can be requested as an ungraded plain-text FRQ.

## Content schema

The `quiz.json` object contains `id`, integer `version`, default `language`, `title`, `subtitle`, `label`, and a `questions` array. Preserve stable IDs; increment `version` when changing test content. Browser attempts retain a full question snapshot and remain readable and copyable across version changes. Only an explicitly confirmed full restart replaces the saved answers with an attempt on the latest version. Incompatible legacy data is preserved for raw-data copying rather than overwritten.

Every question needs a unique stable `id` and a plain-text `prompt`. Shared optional fields:

- `topic`: short display label.
- `language`: language tag such as `de`, `en`, or `pl`; falls back to the quiz language. The UI and report labels stay German, while question content may use another language.
- `image: { src, alt }`: one question image. Store images under the exercise set's `assets/` folder and use a relative URL such as `./assets/cell.svg`. Provide a meaningful text equivalent in `alt`.
- `mermaid`: diagram source as a JSON string. Supply `diagramDescription` as a readable text equivalent. Mermaid is rendered locally with strict security settings; do not rely on embedded HTML or interactive links. Large diagrams can scroll horizontally.

Plain-text prompts, options, and explanations are not interpreted as Markdown or HTML. Images and diagrams belong to the question; there is no dedicated media field for an individual answer option.

For MCQs, provide `options: [{ id, text }, ...]`, with unique option IDs within each question, and a non-empty `correct` array of existing option IDs. Optional `explanation` appears after checking. Do not invent the correct answer or silently resolve an ambiguous source question; clarify material ambiguity with the user.

For sentence matching, write unique `labels` in display order. Each `chunks` entry is `[text, zeroBasedLabelIndex]` in sentence order. Attach punctuation to adjacent words. Use `null` for unused chunks and repeat an index for split predicates. Give each label at least one chunk. For example, `"labels": ["Subjekt", "Prädikat"], "chunks": [["Sie", 0], ["ruft", 1], ["mich", null], ["an.", 1]]`. Free mode hides the boundaries. In chunks mode, keep each intended contiguous answer together. The learner fills all rows before checking. Each exact match earns one point. Use a distinct prompt or sentence for each question so reports can be imported. See `tests/fixtures/sentence-parts/quiz.json` for both modes.

For FRQs, omit `options`, `correct`, and `explanation`. Do not put a model answer or grading rubric in the public question file as though it will be hidden from visitors. Prepare verifier-only guidance separately if requested.

Examples of question objects (use JSON syntax in the set file):

```json
{
  "id": "photosynthesis-inputs",
  "type": "mcq",
  "topic": "Fotosynthese",
  "skills": ["photosynthesis.inputs"],
  "prompt": "Welche Stoffe benötigt eine Pflanze für die Fotosynthese?",
  "options": [
    {"id": "water", "text": "Wasser"},
    {"id": "co2", "text": "Kohlenstoffdioxid"},
    {"id": "oxygen", "text": "Sauerstoff"}
  ],
  "correct": ["water", "co2"],
  "explanation": "Wasser und Kohlenstoffdioxid sind Ausgangsstoffe der Fotosynthese."
}
```

```json
{
  "id": "explain-darkness",
  "type": "frq",
  "language": "de",
  "topic": "Fotosynthese",
  "skills": ["photosynthesis.light"],
  "prompt": "Wie wirkt sich Dunkelheit auf die Fotosynthese aus? Begründe deine Antwort."
}
```

## Targeted follow-up practice

Use [quiz-feedback](../quiz-feedback/SKILL.md) for report imports, grading, learner feedback, and gap summaries. For targeted sets, read the selected test’s `knowledge-gaps.json` and the referenced `attempt.json` and `review.json` files. Check provenance and attempt dates before drawing conclusions.

Use missed correct options, incorrect selections, and verifier observations as evidence. `skills` are stable English concept tags shared across exercise sets (for example `nutrients.roles`, `digestion.mouth`, `digestion.stomach`). Match these tags to prior sets so the summaries can connect repeated concepts. Do not equate one wrong answer with a proven misconception or count unreviewed FRQs as failed. Inspect repeated attempts and dates before claiming improvement or persistent gaps.

Respect user exclusions when authoring follow-up exercises. Keep learner-specific rationale, evidence references, and verifier notes in the private test folder. Publish only general questions and skill tags.

## Check and publish content

Before any deployment, commit all intended public changes and push them to `origin/main` as `alebo`. Verify that the exact source commit matches the current GitHub `main` tip. Stop if the push or verification fails. This rule also applies to temporary checkouts and recovery builds.

Run `npm test` and `npm run build` after editing question data. Use browser checks for new media or interaction changes; see `README.md`. The mixed-question sample lives in `tests/fixtures/` and is used only for regression coverage. Keep it independent of published content.

`npm run publish:pages` publishes all sets and the selected homepage, using committed code/content and a clean build. Use it when publication is requested, then verify the Pages deployment and live URL. Do not manually synchronize duplicate question files. Ordinary builds exclude private evidence, source materials, text handouts, and test-only assets.

## Dated test ownership

Use a specific assessment ID such as `biology-grade-8-2026-11` or `politics-grade-8-2026-11`, with an optional distinguishing suffix for another test in the same month. Keep sources and exercise sets within that dated test. Test metadata separates `subject` and `month` from its full `id`; preserve published quiz IDs and any `legacyIds` routes. Store every learner artifact under `private/learners/<learner-id>/tests/<test>/` (also for `unassigned` evidence). Read only that test’s `knowledge-gaps.json`, attempts, and reviews when preparing targeted practice. Never create or use a learner-wide aggregate across tests.
