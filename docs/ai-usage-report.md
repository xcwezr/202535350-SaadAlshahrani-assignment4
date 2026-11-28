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
| A07 | Claude (claude-opus-5-5) | 2026-11-28 | Slide deck and slides.pdf, built from my answers on motivation, challenges, future work and lessons | `presentation/slides.pdf` | [Your edits, and "Checked every page"] |
| A08 | Claude (claude-opus-5-5) | 2026-11-28 | Presentation video: narration script, scripted screen recording of my site, captions and editing | `presentation/demo-video.mp4` | [e.g. "Watched the whole video and checked it matches my site"] |
| A09 | Clipchamp text-to-speech (Adam Multilingual voice) | 2026-11-28 | AI voice reading the narration script, added to the video | `presentation/demo-video.mp4` | [e.g. "Watched the full video and checked the voice matches each part"] |

## Benefits & Challenges

**Benefits.**
AI tools helped me save time during development and understand how to implement features that required changes across multiple files. Claude was useful for building the bilingual translation system, implementing right-to-left support, identifying errors, and preparing technical documentation. It also helped produce the presentation materials. I could then focus on testing the live website, checking its performance, and making the final decisions about which features to keep.

**Challenges.**
One of the main challenges was making sure the generated code worked correctly with my existing Assignment 3 project without breaking existing features. Another challenge was checking that Arabic translations and right-to-left layouts displayed correctly. I also had to decide which AI-generated features were actually necessary. For example, I chose to remove the email-sending feature from the contact form because it was not required. Reviewing AI-generated work was important because the output did not always match my project requirements.

## Learning Outcomes

Through this assignment, I learned how websites can support two languages using a centralized translation dictionary instead of creating separate pages for each language. I improved my understanding of right-to-left layouts, Arabic typography, and CSS logical properties.

I also learned how JavaScript functions and templates can update website content dynamically without reloading the page. I gained a better understanding of browser error handling and the importance of testing website functionality across different browsers.

Additionally, I learned how to use AI tools as development assistants while still making my own decisions about the implementation, removing unnecessary features, and checking the final results.

## Understanding

[In your own words: how `t()` finds the text and fills the placeholders; what
`setLanguage()` changes and why the page does not need to reload; why the saved language
is applied in `<head>`; what `margin-inline-end` does differently from `margin-right`;
why network errors are now detected with `instanceof TypeError`.]

## Responsible Use & Modifications

How t() works: The t() function receives a translation key and looks it up in the translation dictionary for the currently selected language. It returns the corresponding translated text. It can also fill placeholders with dynamic values. If a translation is missing, the function can fall back to the English text.
What setLanguage() changes: The setLanguage() function updates the selected language and changes the page content to match it. It also updates the page's language and text direction and refreshes the language-dependent sections. The page does not need to reload because JavaScript updates the existing HTML elements and their content dynamically.
Why the saved language is applied in <head>: The saved language is applied early, before the main page content is displayed. This prevents the website from briefly showing the wrong language or text direction when the page loads and avoids an unwanted layout change.
What margin-inline-end does differently from margin-right: margin-right always adds space to the right side of an element, regardless of the text direction. In contrast, margin-inline-end adds space to the logical end of the text direction. This means it automatically adjusts between right and left depending on whether the page uses left-to-right or right-to-left layout.
Why network errors are detected using instanceof TypeError: Network failures in browser JavaScript commonly result in a TypeError when using fetch(). Checking the error with instanceof TypeError is more reliable than checking browser-specific error messages, which can differ between browsers. This makes the error handling more consistent across browsers.

## Declaration

I declare that this report and the attached evidence document all of my AI use in this
assignment, with complete and unedited conversations, and that I understand and can
explain all the code I submitted. I understand that undeclared AI use or a false
declaration will be treated as plagiarism according to KFUPM regulations.

Name: Saad Alshahrani
Student ID: 202535350
Date: [date you sign]
Signature: Saad Alshahrani
