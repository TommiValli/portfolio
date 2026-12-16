# tomaskristjansson.dk

A branding portfolio built with plain HTML, CSS and a little JavaScript. There's no build step: open `index.html` in a browser to see it.

## What's where

```
index.html            Front page: the fan deck of projects, about, contact
work/*.html           One page per project (case study)
css/style.css         All styling. Colours, font and spacing are at the top
js/main.js            Fan deck (opening, pulling strips) + page colour on hover
assets/fonts/         Familjen Grotesk (free font, served from your own site)
images/               Put your images here, one folder per project
files/cv.pdf          Your CV (linked from About)
PRODUCT.md            Who the site is for and what it must do (for future design work)
.impeccable/          Working files from the design skill (screenshots, decision page)
```

## The idea

The site is a printer's colour fan deck. Every project is one swatch strip on a brass rivet, fanned open on the first screen, with a black cover strip at each end: your name at the front, "Your studio next?" at the back. Hovering a strip pulls it out of the fan and floods the page with that brand's colour. On a phone the deck is shown as a stack of strips.

Each case page is one strip opened up: the colour field with the logo, a label with the facts, then The brief, The idea, The system (logo, colour as swatches, type), In use and The result.

## Everything marked placeholder

- The three projects are real: Samey Robotics, Ølværten and LOOK AWAY. LOOK AWAY has its images (in images/look-away/); Samey and Ølværten still need logos, images and case text.
- Email (tomasvalgeir@gmail.com), Instagram and LinkedIn are real.
- Every white box with a dashed border is an image placeholder. Its label shows a good size for the image.
- Text in [square brackets] is placeholder copy.
- Your CV: put it at `files/cv.pdf`, then follow the comment next to the CV line in `index.html` to turn it into a link.
- Share preview: add `images/share.jpg` (1200×630). It's the picture shown when someone shares your link.

## Add your own project

1. Copy one of the files in `work/`, for example `work/nordlys-kaffe.html`, and rename it (`work/my-project.html`, lowercase, no spaces or æøå).
2. In the new file, change `--brand` and `--brand-ink` on the `<body>` line, the texts, and the four colour chips.
3. Put images in `images/my-project/` and replace each `<div class="ph" …></div>` with
   `<img src="../images/my-project/photo.jpg" alt="What the image shows" loading="lazy">`
4. In `index.html`, copy one `<li class="strip" …>` block (not a cover strip), put it where you want it in the fan, and point it at the new page. Update the colours and the code line (TK 05 · HEX · year). The fan recalculates its angles by itself. Four or five projects fit best; with more, the strips overlap and the names get harder to read.
5. Update the "Next project" link at the bottom of the case page before yours, so the chain keeps going.

Image tips: export JPG/WebP at about 2400 px wide for full-width images and keep each file under about 500 KB.

## See it on your own computer

Opening `index.html` by double-clicking won't load the font, so run this in Terminal and open http://localhost:4321 in Chrome:

```
cd ~/Desktop/"Portfolio Web" && python3 -m http.server 4321
```

## Publish it with GitHub Pages

The folder is already set up as a git repository. `.gitignore` keeps the design skill's working files (`.impeccable/`) out of it, and `.nojekyll` tells GitHub to serve the files as they are.

**A. Put it on GitHub**

1. Create a free account at github.com.
2. Install **GitHub Desktop** (desktop.github.com) and sign in with that account.
3. In GitHub Desktop choose **File → Add Local Repository…** and pick the `Portfolio Web` folder.
4. All files show as changes. Write a summary such as `First version` and click **Commit to main**.
5. Click **Publish repository**. Name it `portfolio` and **untick "Keep this code private"** (GitHub Pages is free only for public repositories, so anyone can see these files).

**B. Turn on GitHub Pages**

6. On github.com, open the repository, go to **Settings → Pages**.
7. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
8. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/portfolio/`.

**C. Connect tomaskristjansson.dk** (do this when you're ready to use the real domain)

9. At the company you bought the domain from, open the DNS settings for `tomaskristjansson.dk` and add:

   | Type | Name / host | Value |
   |---|---|---|
   | A | @ (the bare domain) | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-USERNAME.github.io |

   Remove any old A records for `@` that point somewhere else. Leave **MX** (email) records alone.
10. Back in **Settings → Pages**, type `tomaskristjansson.dk` under **Custom domain** and click **Save**. GitHub checks the DNS, which can take from a few minutes to a few hours.
11. When it's done, tick **Enforce HTTPS**.
12. GitHub adds a file called `CNAME` to the repository. In GitHub Desktop click **Fetch origin**, then **Pull origin**, so your copy has it too.

Optional but smart: in your GitHub account settings, under **Pages**, verify the domain. Then nobody else can attach it to their GitHub site.

**Updating the site later:** change the files, then in GitHub Desktop write a summary, click **Commit to main** and then **Push origin**. The live site updates within a minute or two.

**Before you send the link to studios:** replace the example projects, then remove the "Example projects for now" note in `index.html` (there's a comment above it).

## Recently watched (Letterboxd)

The footer shows your three latest films from letterboxd.com/TommiValli. Every morning a GitHub task (`.github/workflows/letterboxd.yml`, using `scripts/letterboxd.py`) reads your public Letterboxd feed and saves the films to `data/letterboxd.json`.

- **Update it right now:** on github.com open the repository → **Actions** → **Letterboxd films** → **Run workflow**.
- **Because GitHub adds commits by itself,** click **Fetch origin** and then **Pull origin** in GitHub Desktop before you start editing, so your copy is up to date.
- **To remove it:** delete the `<p class="watching" …>` line from the footers and the `.github/workflows/letterboxd.yml` file.

## Colour game: Swatch not found

The colour memory game lives in `css/game.css` and `js/game.js`. It is playable on the homepage, in the "When I like something, I take it apart" section (`#play`), and it is also the 404 page: `404.html` (in the root folder, where GitHub Pages looks for it) loads the same two files. GitHub Pages shows it for any address that doesn't exist; its paths start with `/` so it works at any depth.
