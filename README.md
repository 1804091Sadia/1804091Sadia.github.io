# Sadia Islam Nova: portfolio

A hand-built static website with no build step and nothing to install. GitHub Pages serves it exactly as it is.

## Preview it

Open `index.html` in **Chrome or Edge**. Don't use VS Code's built-in preview, because it can block scripts.

When you open the site from your own computer, dashed boxes show where photos and videos go. Visitors to the live site never see them, because empty slots are hidden.

## Folder layout

```text
index.html               all the text content: edit this file to change words
404.html                 "page not found" page
assets/css/style.css     colours, fonts, layout (colours are in :root at the top)
assets/js/main.js        menu, tabs, animations, gallery, lightbox
assets/img/favicon.svg   the small "SN" tab icon
images/photo.jpg         your portrait (add it)
images/gallery/          event photos (add them)
certificates/            certificate images (add them)
cv/                      your CV as a PDF (add it)
.nojekyll                tells GitHub Pages to serve the files as they are
```

## Files to add (use these exact names)

| What | File name |
| --- | --- |
| Your photo (clear face and shoulders, plain background, 800 px or larger) | `images/photo.jpg` |
| Your CV, public version without phone number (already added; replace it when you update your CV) | `cv/Sadia_Islam_Nova_CV.pdf` |
| ICCIT 2024 talk photo | `images/gallery/iccit-2024.jpg` |
| IMSO 2026 team photo | `images/gallery/imso-2026.jpg` |
| BCS ICT Fest photo (an event photo, **not** your ID card) | `images/gallery/bcs-ict-fest-2026.jpg` |
| SheSTEM photo | `images/gallery/shestem.jpg` |
| GCI World photo or screenshot | `images/gallery/gci-world.jpg` |
| GCI World certificate | `certificates/gci-world.jpg` |
| GCI World Gold Ambassador logo or badge | `certificates/gci-gold-ambassador.png` |
| CUET IT Business Incubator certificate | `certificates/cuet-itbi-ai-ml.jpg` |
| DataCamp certificate | `certificates/datacamp-llm.jpg` |
| Meta / Coursera certificate | `certificates/meta-fullstack.jpg` |
| IMSO 2026 certificate | `certificates/imso-2026.jpg` |
| BdMSO mentor certificate | `certificates/bdmso-mentor.jpg` |

Keep each image under about 500 KB so the site stays fast. https://squoosh.app is a free tool for shrinking them. For a video, upload it to YouTube, then paste its ID into `data-youtube=""` in the "Moments" section of `index.html`.

## Still to fill in (search `index.html` for TODO)

- Full co-author names for the two review manuscripts
- Your ORCID link (the link stays hidden until you add it)

## Everyday edits

- **News:** add a new `<li>` at the top of the news list. Lines with `class="more"` stay hidden until a visitor clicks "Show all news".
- **A new publication:** copy one `<article class="pub">` block. Set `data-cat="published"` or `data-cat="prep"`, and update the counts in the filter buttons.
- **A new project:** copy one `<article class="proj">` block. Set `data-cat` to `research`, `ml` or `software` (several are allowed, separated by spaces).
- **A second email:** copy the `<a>` line inside `<p class="emails">` in the contact section.

## Publish on GitHub Pages

1. Sign in to GitHub as **1804091Sadia** and create a **public** repository named exactly `1804091Sadia.github.io`.
2. Upload everything in this folder (drag and drop works), including the hidden `.nojekyll` file.
3. Go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose branch `main` and folder `/ (root)`, and save.
4. After a minute or two the site is live at **https://1804091sadia.github.io**.

Never upload `MY_INFO.md`. It's kept privately in `F:\1 Portfolio\portfolio-private\`.
