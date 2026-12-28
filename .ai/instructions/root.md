# Career Roadmaps project instructions

- Read `README.md` and `CONTRIBUTING.md` for the repository layout and contribution process. Work from the repository root and use repository-relative paths.
- Keep source research in `research/`, standalone roadmap components in `artifacts/`, application data and behavior in `src/`, and human-facing methodology in `docs/`. The application consumes files in `research/` directly; do not relocate those inputs into documentation.
- Use the `build-roadmap` skill for new or substantially revised roadmaps, `update-career-comparisons` for the metrics and comparison datasets, and `research-ai-resilience` for AI-related occupational and career-path research. Read only the relevant workflow.
- Preserve evidence scope, units, dates, source attributions and stable identifiers. Never invent missing observations or conflate occupational exposure with job loss.
- Validate according to the change: `npm run build` includes the Node tests; generated AI research has a separate `python scripts/build-ai-research.py --check`. General documentation alone does not require application tests.
- Keep machine-specific configuration, credentials and hosting accounts out of committed files; no hosting access is necessary for local development. Do not deploy or merge unless requested.
- Edit canonical AI guidance under `.ai/` and regenerate with `python scripts/sync_ai_instructions.py`; commit canonical sources, native outputs and manifests together. Do not edit generated files directly.

## Questions and decisions

- Ask only when the decision belongs to the user and changes what you do next. Otherwise choose the sensible option and say which one you chose.
- Put every question at the end of the response, never inside the text.
- Number each question. Numbering runs across the whole session, including after a context summary; never reuse or restart a number.
- Never ask a question twice, even reworded. If it is still open, cite its number in one line and do not repeat the choices.
- Apply any answer the user has already given, even one given in other words or in passing.
- Letter the choices and put the recommended choice first, labelled "(Recommended)". When there is only one sensible option, ask yes or no: a is yes, b is no.
- Make each question stand on its own: name the thing, say what the choice changes, and link or show what the user needs to judge it.
- Ask one decision per question. Keep approval to push, merge or delete separate from design choices, and name what would be affected.
- The user answers in short form, such as "1a 2b", where "1a" means choice a of question 1. An answer covers only its own question. Silence is not approval.
