# AI Usage Report

## Tools Used & Use Cases

| Tool | How I used it |
| ---- | ------------- |
| Claude (claude-opus-5-5), Claude app | Built the English/Arabic language feature on my Assignment 3 code: translation system, all Arabic interface and project text, right-to-left layout, and Arabic typography. Rewrote the GitHub error handling so it works the same in every browser, found and fixed an unclosed `<ul>` in my HTML, tested everything in a headless browser, and drafted the README, technical documentation, and this report's structure. |
| [Any AI used for the presentation: slides, script, voice-over, video editing. Delete this row if none] | [What for] |

## Usage Log

Full conversations are in `conversations/` and the unedited AI output is in
`artifacts/` inside the AI Evidence ZIP on Blackboard
(`202535350-SaadAlshahrani-assignment4-ai-evidence.zip`).

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
| -- | ------------ | ---- | ------- | -------------- | ------------------------------------ |
| C01 | Claude (claude-opus-5-5) | 2026-11-23 | Conversation: build the English/Arabic feature on my Assignment 3 code, fix bugs, draft documentation | All files below | [Summary of what you changed and tested overall] |
| A01 | Claude (claude-opus-5-5) | 2026-11-23 | Translation dictionary with all interface text in English and Arabic | `js/translations.js` (new) | [e.g. "Read every Arabic string and corrected ..." and how you checked it] |
| A02 | Claude (claude-opus-5-5) | 2026-11-23 | `t()`, `setLanguage()`, language-aware rendering for every section, bilingual search, Arabic sorting, browser-independent network error detection | `js/script.js` | [Your edits and how you verified] |
| A03 | Claude (claude-opus-5-5) | 2026-11-23 | `data-i18n` keys on all text, language button, Arabic font, saved language applied before paint, fixed unclosed `<ul>` | `index.html` | [Your edits and how you verified] |
| A04 | Claude (claude-opus-5-5) | 2026-11-23 | Arabic project titles, summaries, stack, role, and image text | `js/projects.js` | [Your edits, e.g. corrected wording, and how you verified] |
| A05 | Claude (claude-opus-5-5) | 2026-11-23 | Logical properties for right-to-left layout, Arabic typography, header button group | `css/styles.css` | [Your edits and how you verified] |
| A06 | Claude (claude-opus-5-5) | 2026-11-23 | Drafts of README, technical documentation, and this report's structure | `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md` | [Your edits, e.g. added Lighthouse results and browser tests, live link] |
| [A07] | [Tool] | [Date] | [Presentation: slides, script, voice-over or video editing, if AI was used] | `presentation/` | [What you changed and how you checked it] |

## Benefits & Challenges

**Benefits.** [Your own view.]

**Challenges.** [Your own view.]

## Learning Outcomes

[What you learned, e.g. how websites support two languages, right-to-left layout,
logical CSS properties, templates instead of joined strings.]

## Understanding

[In your own words: how `t()` finds the text and fills the placeholders; what
`setLanguage()` changes and why the page does not need to reload; why the saved language
is applied in `<head>`; what `margin-inline-end` does differently from `margin-right`;
why network errors are now detected with `instanceof TypeError`.]

## Responsible Use & Modifications

[How you reviewed the AI output, especially the Arabic text as a native speaker, what you
changed and why, and how you tested it.]

## Declaration

I declare that this report and the attached evidence document all of my AI use in this
assignment, with complete and unedited conversations, and that I understand and can
explain all the code I submitted. I understand that undeclared AI use or a false
declaration will be treated as plagiarism according to KFUPM regulations.

Name: Saad Alshahrani
Student ID: 202535350
Date: [date you sign]
Signature: ______________________
