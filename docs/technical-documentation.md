# Technical Documentation

## 1. Architecture

A static, bilingual single-page site with no dependencies and no build step, deployed on
GitHub Pages.

| File | Role |
| ---- | ---- |
| `index.html` | Structure. Every piece of text carries a `data-i18n` key. A short inline script applies the saved theme and language before first paint |
| `css/styles.css` | Presentation, animations, and Arabic typography. Direction-aware through grid, flex, and CSS logical properties |
| `js/translations.js` | `TRANSLATIONS`: all interface text, `{ en: {...}, ar: {...} }` |
| `js/projects.js` | `PROJECTS`: project data, each with an `ar` object for its Arabic text |
| `js/script.js` | All behaviour, in commented sections: storage, language, greeting, theme, projects, GitHub, form, reveal, visit timer |

The three scripts load in that order at the end of `<body>`, so `script.js` can use both
data objects.

**Data flow.** State lives in a few variables (`lang`, `theme`, `activeFilter`, `repos`,
`repoStatus`, `lastStatus`). Each part of the page has one render function that reads that
state and draws itself: `applyStaticText()`, `updateGreeting()`, `renderProjects()`,
`renderRepos()`, `updateVisitInfo()`. Any change, a click, a keystroke, or a language
switch, updates the state and calls the render functions that depend on it. This is why
switching language needs no reload: `setLanguage()` just calls them all again.

## 2. English and Arabic

### Marking text in HTML

| Attribute | Fills | Example |
| --------- | ----- | ------- |
| `data-i18n` | Text content | `<a href="#work" data-i18n="nav.work">Work</a>` |
| `data-i18n-placeholder` | Input placeholder | Search box |
| `data-i18n-aria` | `aria-label` | Navigation, filter group, theme button |
| `data-i18n-alt` | Image `alt` | Profile photo |

The English text stays in the HTML as well, so the page still reads correctly if
JavaScript fails.

### `t(key, vars)`

```js
function t(key, vars = {}) {
  const text = TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}
```

1. Look the key up in the current language.
2. If it is missing, fall back to English. If it is missing there too, return the key
   itself, so a gap shows up visibly in testing instead of as blank space.
3. Replace `{placeholders}` with values, e.g.
   `t("status.thanks", { name: "Saad" })` gives "Thanks Saad, …" or "شكرًا يا Saad، …".

Messages are built from templates rather than by joining strings, because word order
differs between the languages. The project count is one example:

| | Template |
| - | -------- |
| English | `Showing {shown} of {total} {type} projects{match}, {sort}` |
| Arabic | `عرض {shown} من أصل {total} مشاريع ({type}){match}، {sort}` |

### `setLanguage(lang)`

1. Sets `<html lang>` and `<html dir>` (`rtl` for Arabic). The browser then mirrors the
   layout.
2. Updates the language button. It always shows the *other* language, written in that
   language ("العربية" on the English page, "English" on the Arabic page), with its own
   `lang` attribute so the right font and screen reader voice are used.
3. Calls `applyStaticText()` and every render function.

The choice is saved as `lang`. The inline script in `<head>` reads it before the
stylesheet paints, so an Arabic visitor never sees a left-to-right flash.

### What switches, and what stays

| Switches | Stays the same |
| -------- | -------------- |
| All interface text, page title, meta description | Visitor's typed input and search text |
| Project titles, summaries, stack, role, image alt | Open/closed state of project cards (kept in an `openProjects` Set) |
| Form errors already shown, and the last status message | Filter and sort choice |
| GitHub states and dates (`Intl` with `ar-SA-u-ca-gregory-nu-latn`) | Fetched repositories (no second request; `renderRepos()` redraws from memory) |
| Timer units (`3m 07s` / `3 د 07 ث`) | Brand names: Java, GitHub, Blackboard |

The Arabic date locale forces the Gregorian calendar and Western digits. Plain `ar-SA`
would show Hijri dates, which would not match the project years.

### Right-to-left layout

- Grid and flexbox flip automatically under `dir="rtl"`.
- The two direction-specific rules were changed to logical properties:
  `margin-right: auto` became `margin-inline-end: auto` (wordmark), and `left: 1rem`
  became `inset-inline-start: 1rem` (skip link). These mean "the end of the line" and
  "the start of the line" in either direction.
- Email, GitHub links, the character counter, and repository names have `dir="ltr"`,
  and the skills lists use `<bdi>`, so mixed English and Arabic text keeps its order.
- Arabic text uses IBM Plex Sans Arabic, loaded in the same Google Fonts request.
  Fraunces has no Arabic letters, so Arabic headings use Plex as well, with taller line
  height for Arabic letterforms.

### Searching and sorting in both languages

- `matches()` searches the English and Arabic text together, so "hydrogen" and
  "هيدروجين" both find the Hydrogen cell in either language.
- `byTitle()` compares titles in the current language with
  `localeCompare(other, lang)`, so A to Z follows Arabic alphabetical order on the
  Arabic page.

## 3. Projects: filter, search, sort

```js
const shown = PROJECTS
  .filter((p) => activeFilter === "all" || p.tags.includes(activeFilter))
  .filter((p) => matches(p, query))
  .sort(SORTS[sortSelect.value]);
```

1. **Filter by type.** Keeps everything for `all`, otherwise projects whose `tags`
   include the chosen type.
2. **Filter by search.** Keeps projects whose text, in either language, contains the
   search text.
3. **Sort.** `filter` returns a new array, so `sort` never reorders `PROJECTS` itself.

| Key | Order | Compare |
| --- | ----- | ------- |
| `newest` | Date descending, then title | `dateValue(b) - dateValue(a) \|\| byTitle(a, b)` |
| `oldest` | Date ascending, then title | `dateValue(a) - dateValue(b) \|\| byTitle(a, b)` |
| `az` | Title A to Z | `byTitle(a, b)` |
| `za` | Title Z to A | `byTitle(b, a)` |

`dateValue()` turns a project's date into a number of months (`year * 12 + month`), so
year and month compare as one number. A missing month counts as 0. When two dates are
equal the subtraction gives `0`, so `||` falls through to the title comparison.

## 4. State management

All storage goes through `load()`, `save()`, and `remove()`, which wrap `localStorage`
in `try/catch` because it can throw when storage is blocked.

| Key | Value | Written when | Read when |
| --- | ----- | ------------ | --------- |
| `lang` | `en` or `ar` | Language button pressed | Page load (inline script in `<head>`, then `script.js`) |
| `theme` | `light` or `dark` | Theme button pressed | Page load (inline script in `<head>`) |
| `visitorName` | First name | Valid form submitted | Greeting update |
| `projectView` | `{"filter": "team", "sort": "oldest"}` | Filter or sort changed | Page load |
| `visitCount` | Number as text | Every page load | Page load |

`loadView()` only accepts a filter that is one of the chip values and a sort that is an
own key of `SORTS` (`Object.hasOwn`). Broken JSON or invalid values fall back to `all` and
`newest`. `lang` is accepted only if it is exactly `"ar"`; anything else means English.

## 5. Visit counter and timer

- `visitCount` is read, increased by one, and saved once per page load.
- The timer adds up only the time the tab is visible. `visibleSince` holds when the
  current visible stretch started, or `null` while hidden. `activeMs` holds the total of
  earlier stretches.
- On `visibilitychange` to hidden, the current stretch is added to `activeMs`. On return,
  a new stretch starts and the display updates straight away.
- A `setInterval` updates the footer once per second, and skips the update while hidden.

## 6. Expand and collapse

The details panel animates `grid-template-rows` from `0fr` to `1fr` when the `open`
class is added. `overflow: hidden` keeps the content inside the shrinking row, and
`visibility: hidden` keeps closed content out of the Tab order.

## 7. GitHub API

```
GET https://api.github.com/users/xcwezr/repos?sort=updated&per_page=6
```

| Situation | What the visitor sees |
| --------- | --------------------- |
| Waiting | Spinner and "Loading repositories…" |
| 200 with repositories | Cards with name, description, language, last update |
| 200, empty (or only forks) | "No public repositories yet" |
| 404 | "That GitHub user was not found" plus Try again |
| 403 | Rate limit message plus Try again |
| No network | Connection message plus Try again |
| Over 8 seconds | Timeout message plus Try again (`AbortController`) |

Errors are thrown with a translation key as their message (`"github.notFound"`), so the
same error can be shown in either language. A lost connection is detected with
`error instanceof TypeError`. Assignment 3 checked for the message `"Failed to fetch"`,
which is Chrome's wording only. Firefox says "NetworkError when attempting to fetch
resource" and Safari says "Load failed", so those browsers would have shown the raw
browser message instead of the friendly one.

## 8. Form validation

Each rule returns a translation key for the error, or `""` when the value is fine. On
submit every field is checked, focus moves to the first invalid one, and the form only
succeeds when all three pass. A flagged field is re-checked on each keystroke, and on a
language switch, so its error is always in the current language.

## 9. Performance

| Change | Why |
| ------ | --- |
| Profile photo as a 22 KB WebP with a 37 KB JPEG fallback (was a 345 KB PNG) | The PNG was 85% of the page weight |
| Correct `width`/`height` and `fetchpriority="high"` on the photo | No layout shift, faster Largest Contentful Paint |
| No fade-in on the hero | Content above the fold is visible immediately |
| One CSS rule for card entrance delays using `--i` | Less repeated CSS |
| Timer skips DOM updates while the tab is hidden | No background work |
| Arabic font in the same Google Fonts request, `display=swap` | One request, text readable immediately |
| Language switch redraws from memory | No second GitHub request when switching |

### Lighthouse results

| | Performance | Accessibility | Best practices | SEO |
| - | - | - | - | - |
| Assignment 2, mobile (measured by Claude) | 89 | 100 | 96 | 100 |
| Assignment 3, mobile | 99 | 100 | 100 | 100 |
| Assignment 3, desktop | 100 | 100 | 100 | 100 |
| Assignment 4, mobile | 99 | 100 | 100 | 100 |
| Assignment 4, desktop | 100 | 100 | 100 | 100 |

Run in Chrome on the live GitHub Pages site, in an Incognito window so extensions do not
affect the score.

## 10. Accessibility

- Skip to content link.
- `<html lang>` always matches the visible language, so screen readers use the right voice.
- The language button has its own `lang` and an `aria-label` in the target language.
- Filter chips use `aria-pressed`. Project buttons use `aria-expanded`.
- Search and sort have visually hidden labels in both languages.
- Project count, API state, and form status are live regions.
- Errors are tied to their inputs with `aria-describedby`, invalid inputs use `aria-invalid`.
- Every control works with the keyboard. Motion is switched off under `prefers-reduced-motion`.

## 11. Testing performed

| Area | How |
| ---- | --- |
| Language switch | Every section in both languages; direction, title, and meta description change; choice survives reload |
| Language switch mid-task | Open project card stays open; visible form errors, status message, GitHub dates, and timer all switch |
| Bilingual search | English and Arabic words find the same project on either page |
| Arabic sort | A to Z follows Arabic alphabetical order |
| Untranslated text | Scanned the Arabic page for leftover keys |
| RTL layout | 375 px (no horizontal scroll) and desktop |
| Sort, saved view, timer, counter, Forget my name | As in Assignment 3 |
| API | Success, 404, and network failure in both languages (mocked in a headless browser) |
| Errors | No JavaScript console errors |
| Chrome (desktop) | All features work in both languages |
| Edge (desktop) | All features work in both languages |
| Safari (iPhone) | All features work, layout fits, Arabic right-to-left layout correct |

### Browsers and devices

| Browser / device | Result |
| ---------------- | ------ |
| Chrome (desktop) | [ ] |
| Edge (desktop) | [ ] |
| Phone browser (which one) | [ ] |

## 12. Known limitations and future work

- The contact form has no backend. A service such as Formspree would make it send real email.
- The GitHub API allows 60 unauthenticated requests per hour per visitor IP.
- Project images are still placeholders.
- GitHub repository descriptions come from GitHub and are only in English.
- The language is not in the URL, so a link cannot open the site directly in Arabic.
  A `?lang=ar` parameter would allow that.
