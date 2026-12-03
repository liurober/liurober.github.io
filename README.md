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
| Show Learnings section | `show.learnings: true` |
| Add a résumé download | put PDF in `assets/resume/`, set `contact.resume` to its path |

## Preview locally

```bash
python3 -m http.server 8920
```

Then open http://localhost:8920.

## Files

- `index.html` — home page (structure only)
- `projects.html` — project detail page
- `content.js` — **all content**
- `assets/js/render.js` — fills pages from `content.js`
- `assets/js/waves.js` — animated background
- `assets/css/styles.css` — palette: White · Prussian Blue `#0B3954` · Coral `#E8735A`
