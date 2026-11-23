# Saad Alshahrani - Personal Portfolio (Assignment 4)

The final version of my SWE 363 portfolio, built up over four assignments. It is a
bilingual (English and Arabic) single-page site that presents my projects, pulls my latest
work from GitHub, and remembers each visitor's preferences. Plain HTML, CSS, and
JavaScript: no frameworks, no dependencies, no build step.

**Student:** Saad Alshahrani
**Student ID:** 202535350
**Course:** SWE 363, semester 261
**Live site:** `<add your GitHub Pages link here>`
**Presentation:** [`presentation/slides.pdf`](presentation/slides.pdf) and [`presentation/demo-video.mp4`](presentation/demo-video.mp4)

## Highlights

- **English and Arabic, one click.** The العربية / English button switches every piece of
  text, the page direction (left-to-right or right-to-left), fonts, dates, and messages,
  without reloading. The choice is remembered.
- **Projects you can explore.** Filter by type, search in either language, sort by date or
  name, and expand each project for details.
- **Live GitHub feed.** My latest repositories from the GitHub API, with loading and error
  states.
- **Remembers you.** Theme, language, filter, sort, your name from the contact form, and
  your visit count all survive a reload.
- **Fast.** Lighthouse 99 to 100 for performance on mobile and desktop.

## How the site grew

| Assignment | Added |
| ---------- | ----- |
| 1 | Layout, responsive design, theme toggle, contact form |
| 2 | Project filters, live search, expand and collapse, GitHub API, per-field validation, animations |
| 3 | Sorting, remembered view, visit counter and timer, Forget my name, image optimisation |
| 4 | English and Arabic with right-to-left layout, bilingual search, browser-independent error handling, deployment |

## User guide

| To | Do this |
| -- | ------- |
| Read the site in Arabic | Press **العربية** in the header. Press **English** to switch back |
| Switch light or dark | Press **Dark** or **Light** in the header |
| Find a project | Choose a type (All, Java, Web, Team), type in the search box, or change the sort |
| See more about a project | Press **Show details** |
| Get greeted by name | Send a message through the contact form |
| Stop being greeted by name | Press **Forget my name** under the greeting |
| Fix a GitHub loading error | Press **Try again** |

All of these choices are saved in your browser and are still there next time.

## Running it locally

```bash
git clone https://github.com/xcwezr/202535350-SaadAlshahrani-assignment4.git
cd 202535350-SaadAlshahrani-assignment4
python3 -m http.server 8000
```

Then open `http://localhost:8000`. On Windows, use `py -m http.server 8000` if `python3`
is not found. Opening `index.html` directly also works, but Lighthouse and some browsers
need the page served over `http://`.

### Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Settings, then Pages.
3. Source: Deploy from a branch. Branch: `main`, folder: `/ (root)`. Save.
4. After a minute the site is live at
   `https://xcwezr.github.io/202535350-SaadAlshahrani-assignment4/`.

## Folder structure

```
.
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── translations.js  all interface text in English and Arabic
│   ├── projects.js      project data in both languages
│   └── script.js        all behaviour
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
└── .gitignore
```

## Browser support

Tested in Chrome and Edge on desktop. Uses `fetch`, `AbortController`,
`IntersectionObserver`, `Object.hasOwn`, `Intl` date formatting, CSS logical properties,
and WebP, all supported by current Chrome, Edge, Firefox, and Safari.

## AI use, in short

Claude (Anthropic) generated most of the code across Assignments 2 to 4, including the
English/Arabic feature and its Arabic text, plus documentation drafts. I tested every
feature, made my own changes, and wrote my own explanations of the code. Every
conversation and artifact is listed in [`docs/ai-usage-report.md`](docs/ai-usage-report.md),
and AI-assisted commits carry an `Assisted-by` line.

## License

Coursework for SWE 363 at KFUPM.
