# Rob Liu — Career Site

Static site, no build step. Hosted on GitHub Pages.

## Update the content

All text lives in **`content.js`**. Edit, save, then:

```bash
git add content.js && git commit -m "Update content" && git push
```

GitHub Pages republishes in about a minute.

| To… | Edit in `content.js` |
|---|---|
| Change headline / intro | `hero` |
| Add a job | add a block to the top of `experience` |
| Add a project | add a block to `projects` (remove `placeholder: true` once detailed) |
| Add a case study or writing sample | add a block to `writing` |
| Show Learnings section | `show.learnings: true` |
| Show Writing section | `show.writing: true` |
| Hide / show résumé download | `contact.resume` ("" hides it) |

## Rebuild the résumé PDF

Edit `resume-src/resume.html`, then:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD/assets/resume/Robert_Liu_Resume.pdf" "file://$PWD/resume-src/resume.html"
```

Keep it to one page. No phone number, no internal Amazon tool names.

## Preview locally

```bash
python3 -m http.server 8920
```

Then open http://localhost:8920.

## Files

- `index.html` — home page (structure only)
- `projects.html` — project detail page
- `writing.html` — writing index
- `writing-*.html` — individual case studies and writing samples
- `content.js` — **all content**
- `assets/js/render.js` — fills pages from `content.js`
- `assets/js/waves.js` — animated background
- `assets/css/styles.css` — palette: White · Prussian Blue `#0B3954` · Coral `#E8735A`
