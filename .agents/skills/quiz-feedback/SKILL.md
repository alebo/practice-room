---
name: quiz-feedback
description: Import learner reports from text or PrivateBin, grade submitted answers, update reviews and test-specific knowledge gaps, and generate learner feedback files and optional short links.
---

# Grade an attempt and return feedback

Work from the repository root. Keep each learner’s reports, answers, reviews, gap summaries, feedback files, and links in the ignored `private/learners/<learner-id>/tests/<test>/` directory. Keep them out of Git and deployments. Use just the requested dated test, including for unassigned evidence. For an existing import, use its attempt folder directly.

## Import a submitted report

Import a copied report with:

```sh
npm run answers:import -- --learner learner-001 --test biology-grade-8-2026-11 --set 002-nutrients-and-digestion --file private/learners/learner-001/tests/biology-grade-8-2026-11/imports/report.txt
npm run answers:gaps -- --learner learner-001 --test biology-grade-8-2026-11
```

For a learner's PrivateBin link, use `--url` instead of `--file`:

```sh
npm run answers:import -- --learner learner-001 --test biology-grade-8-2026-11 --set 002-nutrients-and-digestion --url 'https://privatebin.net/?PASTE_ID#KEY'
```

The full link including `#KEY` is required and grants access to the report; keep it out of Git and public messages. The importer accepts only the configured `privatebin.net` HTTPS service, retrieves ciphertext without transmitting the key, decrypts locally, and imports the original full-test report. Password-protected pastes are unsupported. Do not claim a successful import if the link expired, decryption failed, or the quiz version does not match. Use the retained browser report or original quiz version to resolve the issue.

The app's **Link erstellen** button uploads only on a learner's explicit action. Links currently expire after three days; the service limits uploads to one per minute. Link creation/copying does not reset browser answers. FRQ edits require a new link to share the changed report. Existing links remain snapshots until they expire; local reset does not remotely delete a paste.

## Review the attempt

Read `attempt.json` and `review.json` in the matching `attempts/<attempt-id>/` folder. Check the original report and saved quiz snapshot before grading. Resolve ambiguous parsing, missing answers or version mismatches against the original evidence. Check provenance before interpreting dates. The import time can differ from the test date.

Use the quiz’s scoring rules for objective questions. MCQs require the exact set of options. For blanks and sentence matching, distinguish the original answer from each retry and explain repeated mistakes. Record each free response’s `assessment` as `unreviewed`, `correct`, `partial`, or `incorrect` in `review.json`. Keep unanswered and unreviewed work distinct. After reviewing evidence, refresh the same test’s gap summary with `npm run answers:gaps -- --learner LEARNER_ID --test TEST_ID`.

## Write learner feedback

Default to local generation with the self-contained app link only. Add `--privatebin` to the feedback command only when the user explicitly asks for a PrivateBin or short messenger link for this attempt. This uploads an encrypted feedback snapshot to privatebin.net. Check that `feedback.txt` includes the short app link with its three-day expiry and the full fallback link. Give the user the short app link for private sharing when requested. If the upload fails, report the failure and use the local feedback file. Each flagged rerun creates another upload.

For each graded attempt, write a learner-facing explanation in each question’s `feedback` field in `review.json`. Include correct and unanswered questions. Explain the solution in the learner’s language and provide concrete corrections for partial or incorrect responses. Set FRQ assessments as described above. Keep verifier-only observations in `notes`. Review older notes individually before reusing learner-facing wording.

After grading and after each correction, generate both formats with `npm run answers:feedback -- --learner LEARNER_ID --test TEST_ID --attempt ATTEMPT_FOLDER_NAME`. Check the generated `feedback.txt` and `feedback.json` in the private attempt folder against the snapshot, including answer states and explanations. Keep the complete app link on its own line in any additional handout. The compressed fragment contains answers and feedback. Treat the full link as private learner material.

Before every question-specific assessment, correction, explanation, or comment in chat or a feedback file, reproduce the exact original question prompt in full, preserving its language and wording. Read it from the imported attempt's quiz snapshot (or its original report), not a newer published version. Do not substitute a topic label, paraphrase, shortened excerpt, or question number. Then give the learner's answer or mark it unanswered, followed by the assessment and feedback. Apply this to correct answers as well as errors and skipped questions. A general score overview need not repeat questions unless it discusses individual answers.

For a requested follow-up exercise set, use [quiz-content](../quiz-content/SKILL.md) with the reviewed evidence for this test.

## Copyable verifier report

The **Ergebnis zur Prüfung teilen** section prioritizes creating and copying a share link. **Als Text kopieren** is the secondary alternative, with a manual text preview in the same section. It produces plain text containing:

- Test label, title, version, and link.
- Original full-test MCQ score and per-question results, selected answers, and correct answers.
- Fill-in-the-blank and sentence matching answers, corrections, and submitted retry rounds. Sentence evidence uses `pairResults` in label order.
- Every FRQ prompt and its current edited response, or **Nicht beantwortet**; FRQs are explicitly ungraded.
- Image `alt` descriptions and `diagramDescription` text. Visuals are not embedded, and Mermaid source is not included; the test link supplies visual context.

Write media descriptions with this report in mind. They must communicate the relevant visual information without unnecessarily giving away the answer. Preserve multilingual text and line breaks in free responses.

No name field or central result collection exists. Visitors send the copied report themselves. Manual text selection is available if clipboard access fails. Retrying missed MCQs keeps the original full-test report and FRQ answers; retry scores are separate. A confirmed full restart replaces the saved attempt. Answers use localStorage without an application expiry; copying, reloading, and reopening do not clear them. Browser data clearing or unavailable storage can still remove or prevent persistence. Browser-local storage is not a verifier-grade audit trail, and public practice questions include their correct answers in the shipped source.
