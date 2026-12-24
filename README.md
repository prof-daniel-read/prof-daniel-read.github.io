# prof-daniel-read.github.io

Personal academic website: plain HTML, CSS and a little JavaScript. No build step: edit a file on GitHub (pencil icon), commit, and the site updates in a minute or two.

Live at <https://prof-daniel-read.github.io>.

## Preview locally

From this folder, run `python3 -m http.server 8000` and open <http://localhost:8000>.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page (bio + recent work) |
| `publications/index.html` | Full publication list |
| `cv/index.html` | CV page (positions, education, grants, reports, teaching) |
| `nudgeathon/index.html` | Nudgeathon page |
| `pdfs/` | Paper PDFs linked from the publications page |
| `assets/style.css` | Look and feel (colours, fonts, animations) |
| `assets/site.js` | Dark-mode toggle and cursor spotlight |
| `assets/img/` | Photos and logos |
| `assets/favicon.svg` | Tab icon (plus PNG copies `favicon-32.png` and `apple-touch-icon.png`) |

## Common edits

- **Add a publication:** in `publications/index.html`, copy a `<li>…</li>` line, edit it, keep newest first. Italics: `<em>Journal</em>`. Links: `<a href="https://doi.org/...">DOI</a>`. For a PDF, upload it to `pdfs/` and link `<a href="/pdfs/FILENAME.pdf">PDF</a>`. Write `&` as `&amp;`.
- **Change the photo:** replace `assets/img/daniel-read.webp` (a square image works best).
- **Edit the bio:** the `<p>…</p>` paragraphs in `index.html`.

## Adding a page

1. Copy e.g. `cv/index.html` to `research/index.html` and replace what is inside `<main id="content">…</main>`.
2. Add `<a href="/research/">Research</a>` to the `<nav>` in **every** page, and move `aria-current="page"` to the matching link in each page.
