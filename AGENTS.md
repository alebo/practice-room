# Project guidance

- Use English for repository paths, code identifiers, commands, and documentation. German UI and multilingual exercise content are intentional. Preserve existing published quiz/question IDs unless explicitly migrating them.
- Shared application code lives in `app/`. The canonical exercise data is `content/tests/<test>/sets/<set>/quiz.json`; do not recreate a shared questions file inside `app/`.
- Use `.agents/skills/prepare-sources/SKILL.md` before source-based exercise generation to maintain one comprehensive, traceable reference at ignored `sources/source-content.txt`. Every test uses `sources/test-scope.txt` for original announced topics, `sources/README.md` for provenance/status and `sources/originals/` for originals; migrate legacy paths and update references. Do not require parallel transcription and summary files.
- Use `.agents/skills/quiz-content/SKILL.md` to author exercises, including targeted practice from reviewed gaps.
- Use `.agents/skills/quiz-feedback/SKILL.md` to import learner reports, grade answers, update knowledge gaps, and generate feedback.
- Learner answers, reviews, and knowledge-gap notes belong exclusively in ignored `private/learners/`. Never commit them or include them in site deployments. The learner may explicitly share an encrypted result through the PrivateBin button; never upload results automatically. Original study materials belong in ignored `content/tests/<test>/sources/`.
- `quiz.json` and explicitly selected set images are public content. Text handouts may be committed, but the site is built from JSON only.
- Run `npm test` and `npm run build` after content/tooling changes. Use `npm run test:browser` for UI and navigation changes. Browser tests include separate mixed-question fixtures.
- Publishing is an external action: use `npm run publish:pages` when the user requests publication. Do not hand-copy files or force-push the deployment branch. Verify the resulting Pages deployment and live page.
- **Every publication MUST come from source already committed and pushed to `origin/main` as `alebo`.** Push all intended public changes first, including each set’s `test.json`, `quiz.json`, assets, and required app or tooling changes. Verify that the exact commit being published is the current GitHub `main` tip. If the push or verification fails, stop before deployment. This applies to every session, including temporary checkouts and recovery builds.
- Standing user preference: automatically publish newly requested exercise sets after preparation and successful checks, unless the user explicitly asks for an unpublished draft. This does not authorize publishing learner evidence or source materials.
- Preserve unrelated user files. Include generic code, scripts, documentation, tests, and project-local skills in Git when asked to commit workspace changes.

- Test IDs identify a dated assessment: `<subject>-grade-<n>-YYYY-MM`, with an optional suffix for another test in the same month. `test.json` records `subject`, `month`, and optional `legacyIds`; keep existing public URLs working.
- Separate all learner material by test under `private/learners/<learner-id>/tests/<test>/`, including imports, attempts, reviews, authoring notes, and knowledge-gaps.json. Never combine tests in a learner-wide evidence file. `answers:gaps` requires `--test`.
