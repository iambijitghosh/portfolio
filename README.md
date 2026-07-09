# Bijit Ghosh — Portfolio

Static site. No build step, no dependencies, no local setup. Four files:

| File | What it does | How often you'll touch it |
|---|---|---|
| `data.js` | **All content** — headline, metrics, case studies, experience, skills, links | Often |
| `styles.css` | Colors, fonts, spacing (design tokens at the top in `:root`) | Sometimes |
| `index.html` | Page structure | Rarely |
| `app.js` | Rendering logic, animations | Almost never |

---

## Deploy (browser only, ~5 minutes)

**1. Put it on GitHub**
1. Go to github.com → **New repository** → name it `portfolio` → Create.
2. On the empty repo page, click **"uploading an existing file"**.
3. Drag all files from this folder in → **Commit changes**.

**2. Connect Netlify**
1. Go to app.netlify.com → **Add new site → Import an existing project**.
2. Choose **GitHub**, authorize, select the `portfolio` repo.
3. Leave *Build command* **empty** and *Publish directory* as **`/`** (root). Deploy.
4. Netlify gives you a live URL (e.g. `something.netlify.app`). Rename it under **Site settings → Change site name**, or attach a custom domain later.

From now on, **every commit to the repo auto-deploys in ~30 seconds.**

---

## Edit (browser only)

1. Open your repo and press the **`.`** key (or change the URL from `github.com` to `github.dev`).
2. VS Code opens in the browser.
3. Edit `data.js` — for example:

```js
// Update a metric
{ value: 25, suffix: "M+", label: "emails delivered / month", note: "..." },

// Add a case study — copy an existing block in CASE_STUDIES and edit it
```

4. Left sidebar → **Source Control** → write a message → **Commit & Push**.
5. Live in ~30 seconds.

**Change colors/fonts:** top of `styles.css`, the `:root` block. The accent
is `--accent: #a83e3e` (wine).

---

## Notes

- Phone number is deliberately **not** on the site (public scraping). Email + LinkedIn only.
- Fonts load from Google Fonts; everything else is self-contained.
- Reduced-motion preferences are respected; the site is keyboard-navigable.
