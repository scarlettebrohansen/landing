# Adult Creator Landing Page

A modern, dark-themed, fully static landing page for an adult content creator. It is a single-page hub that links visitors to your official subscription platforms, social profiles and **free, non-explicit promotional previews**, behind an 18+ notice.

It runs on **GitHub Pages** with **no backend**: no PHP, no Node.js server, no database, no paid hosting, no build step. You edit one file (`assets/js/config.js`), upload, and you're live.

> ⚠️ **Placeholders:** all names, links, emails and images in this package are **fake examples** (for instance `Velvet Noir`, `business@example.com`, `your-username` links, and abstract gradient artwork). Replace them with your own before publishing.

---

## Contents

1. [Project overview](#1-project-overview)
2. [Installation (ZIP → local preview)](#2-installation)
3. [Customization guide](#3-customization-guide)
4. [GitHub Pages deployment guide (beginner-friendly)](#4-github-pages-deployment-guide)
5. [Troubleshooting](#5-troubleshooting)
6. [Privacy, safety and legal notes](#6-privacy-safety-and-legal-notes)
7. [Project structure](#7-project-structure)
8. [Testing performed](#8-testing-performed)
9. [Implemented features](#9-implemented-features)
10. [Limitations and external dependencies](#10-limitations-and-external-dependencies)

---

## 1. Project overview

**Purpose:** one professional, central page for your online presence.

| Area | What you get |
| --- | --- |
| Hero | Display name, profile image, tagline, short bio, call-to-action buttons, social icons, 18+ disclaimer, optional background image/video |
| About | Bio paragraphs, pull-quote, interests, "vibe" description, quick facts (location, languages…) |
| Content categories | Customisable cards (optionally linked to gallery filters) |
| Preview gallery | Responsive grid, category filters, lazy loading, keyboard-accessible lightbox with swipe, optional video previews, "promotional preview" labelling |
| Platforms | Cards for OnlyFans, Fansly, Patreon, ManyVids, LoyalFans and custom platforms, with pricing and perks |
| Social | Instagram, X, Reddit, TikTok, YouTube, Telegram + generic links |
| Contact | Email, collaboration, management and optional external form link (no fake form) |
| Footer | Copyright, social links, privacy + terms pop-ups, age notice, disclaimer, "show age notice again" |
| Age notice | ENTER / EXIT overlay, remembered in your browser, can be shown again |
| Themes | Dark default, optional light theme, configurable accent colour, saved preference |

**Technology:** plain HTML5, CSS3 (CSS variables) and vanilla JavaScript. **No libraries, no frameworks, no external requests** (system fonts, inline SVG icons).

**Hosting compatibility:** GitHub Pages (user site `https://username.github.io/` **and** project site `https://username.github.io/repository-name/`), custom domains, HTTPS. Also works on Netlify, Cloudflare Pages or any static host.

---

## 2. Installation

### Download and extract
1. Download `adult-creator-landing-page.zip`.
2. Right-click → **Extract All…** (Windows) or double-click the ZIP (macOS).
3. You now have a folder called `adult-creator-landing-page`. Everything the site needs is inside.

### Open it locally
Double-click **`index.html`**. It opens in your browser; no server is needed. (Browsers remember settings per file location, so if the age notice or theme "sticks" while testing, use *Show age notice again* in the footer.)

### Edit the configuration
1. Open `assets/js/config.js` in a plain-text editor (**VS Code**, Notepad++, TextEdit in plain-text mode, or Notepad). *Don't use Word.*
2. Change the text between the quotes. Keep every quote `"` and comma `,`.
3. Save, then refresh the browser tab.

If the page shows a blank screen after an edit, you probably deleted a quote or comma. Undo, or see [Troubleshooting](#5-troubleshooting).

### Replace images and assets
| Folder | Put here |
| --- | --- |
| `assets/images/profile/` | Your profile photo |
| `assets/images/gallery/` | Gallery previews (and video posters) |
| `assets/images/backgrounds/` | Hero background |
| `assets/images/social/` | Social sharing image `og-image.jpg` (1200×630) |
| `assets/images/icons/` | Favicon, optional platform logos |
| `assets/videos/previews/` | Promotional video previews (mp4/webm) |

Then update the path in `config.js` (see below). **Use relative paths** such as `assets/images/gallery/me.jpg`, never `/assets/...` and never `C:\...`.

**Image tips:** export JPG/WebP at about 1600 px on the long side for gallery images, 800×1000 for the profile photo, and keep files under ~300 KB each. Use [squoosh.app](https://squoosh.app) to compress. **Avoid spaces and capital letters in file names** (`golden-hour.jpg`).

---

## 3. Customization guide

Everything lives in **`assets/js/config.js`**, with comments explaining each block.

### Change creator information
```js
creator: {
  name: "Your Name",
  displayName: "Your Name",
  tagline: "Your one-line tagline.",
  shortBio: "Two sentences for the hero.",
  profileImage: "assets/images/profile/me.jpg",
  profileAlt: "Portrait of Your Name",     // describe the photo for screen readers
  heroBackground: "assets/images/backgrounds/hero.jpg",  // or "" for none
  heroVideo: "",                            // optional muted background loop
  location: "Your region"
}
```
Longer text is under `about:` (`bio` is a list, so each line is a paragraph, plus `interests` and `facts`). Also update `site.title` and `site.description` (search results and sharing).

### Update social links
```js
socials: [
  { enabled: true, id: "instagram", label: "Instagram", handle: "@you", url: "https://www.instagram.com/you/" },
  ...
]
```
Supported `id`s with their own icon: `instagram`, `x`, `reddit`, `tiktok`, `youtube`, `telegram`. Any other id shows a generic link icon. Delete a line or set `enabled: false` to hide one.

### Add, edit or remove subscription platforms
Copy a block inside `platforms: [ ... ]`:
```js
{
  enabled: true, featured: false, name: "Platform name", logo: "", monogram: "PN",
  description: "What fans get here.",
  price: "From $9.99 / month",       // "" hides the price
  perks: ["Perk one", "Perk two"],   // [] hides the list
  url: "https://example.com/your-profile", cta: "Visit my page"
}
```
You **do not need every platform**: delete the ones you don't use. `featured: true` highlights a card. `logo: "assets/images/icons/my-logo.svg"` replaces the letter badge. Only add a logo you have the right to use.

### Add / remove / replace gallery images
1. Copy your image into `assets/images/gallery/`.
2. Add (or edit, or delete) a line in `gallery.items`:
```js
{ src: "assets/images/gallery/golden-hour.jpg", thumb: "assets/images/gallery/golden-hour-small.jpg",
  size: "tall", category: "Photos", title: "Golden hour", alt: "Describe the picture" }
```
- `size`: `normal`, `tall`, `wide` or `big` (grid layout).
- `category`: becomes a filter button automatically.
- `thumb` is optional (smaller image for faster grid loading).
- To **replace** an image, overwrite the file with the same name, or change `src`.
- To **remove** it, delete the line (and the file).

**Video preview:** copy `teaser.mp4` into `assets/videos/previews/` and add:
```js
{ type: "video", src: "assets/videos/previews/teaser.mp4", poster: "assets/images/gallery/teaser-poster.jpg",
  size: "wide", category: "Videos", title: "Teaser", alt: "What happens in the teaser" }
```
Keep videos small (under ~25 MB; GitHub has a 100 MB file limit) and short.

> 🔒 **Only put promotional, non-explicit material in this repository.** The repository and site are public: anyone, including minors who ignore the age notice, can open any file in `assets/`. **Never upload paid, subscriber-only or private content.**

### Change theme colours
```js
theme: { defaultMode: "dark", allowToggle: true, accent: "#d4306d", accentAlt: "#e8b86d" }
```
Use any hex colour. Keep sufficient contrast with white text on `accent` (darker, saturated colours work best). `defaultMode` can be `"dark"`, `"light"` or `"system"`. Set `allowToggle: false` to hide the theme button. Advanced users can edit the variables in `assets/css/themes.css`.

### Modify content categories
Edit `categories`. `icon` can be `lock`, `film`, `image`, `video`, `sparkles`, `crown`, `star`, `heart` or `camera`. Set `galleryCategory` to a gallery category name to show a "See previews" button that filters the gallery.

### Update contact information
Edit `contact:`: `email`, `collab`, `management` (set `enabled: false` to hide) and an optional `formUrl` for a form on **Google Forms, Tally, Formspree**, etc. Because GitHub Pages has no server, **this site has no built-in form** and does not pretend to send anything; email buttons open the visitor's own mail app.

### Other settings
- **Section titles / hide sections:** `sections:` (`enabled: false` removes a section and its nav link).
- **Footer, copyright, privacy and terms text:** `footer:`. Set `url: "https://…"` to link to your own policy page instead of the pop-up.
- **Age notice text, remember duration, exit link:** `ageGate:`. `storage: "session"` asks again each browser session.
- **SEO:** also update the canonical URL in `index.html`, and the address in `robots.txt` and `sitemap.xml` (see step 4.9 below), and replace `assets/images/social/og-image.jpg` with your own 1200×630 SFW image.

---

## 4. GitHub Pages deployment guide

You need **no command-line skills**. Everything can be done in your browser.

### 4.1 Create a GitHub account
1. Go to <https://github.com> → **Sign up**.
2. Enter an email, password and **username**, and verify your email.

> Your username becomes part of your web address: `https://username.github.io/`. Choose a name you're happy to share. (You can use a separate account for your creator business.)

### 4.2 Create a repository
Pick **one** of the two options:

| Option | Repository name | Final address |
| --- | --- | --- |
| **A. User site** (shortest) | exactly `username.github.io` (your username) | `https://username.github.io/` |
| **B. Project site** | anything, e.g. `my-page` | `https://username.github.io/my-page/` |

1. Click the **+** at top right → **New repository**.
2. Enter the repository name.
3. Select **Public**. (Free GitHub Pages needs a public repository.)
4. Leave the other boxes unticked (no README, no .gitignore, no licence) → **Create repository**.

### 4.3 Upload the project files
1. First finish customising `config.js` locally (section 3).
2. On your new empty repository page click **uploading an existing file** (or **Add file → Upload files**).
3. Open the extracted folder on your computer, select **everything inside it** (`index.html`, `404.html`, `assets`, `.github`, `README.md`, …) and **drag it into the browser**.
   - ⚠️ Upload the folder *contents*, so `index.html` ends up at the top level of the repository, not inside an extra folder.
   - The **`.github`** folder is *hidden* on some systems. Windows: File Explorer → **View → Show → Hidden items**. macOS: press **Cmd + Shift + .** in Finder. If it still won't upload, see the *no workflow* alternative in 4.4.
4. Scroll down, keep **Commit directly to the `main` branch**, and click **Commit changes**.

### 4.4 Configure GitHub Pages (choose ONE method)

**Method 1: GitHub Actions (recommended; included `deploy.yml`)**
1. In your repository click **Settings** (top tab bar).
2. In the left sidebar choose **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

**Method 2: Deploy from a branch (no workflow needed)**
1. **Settings → Pages → Build and deployment → Source:** *Deploy from a branch*.
2. **Branch:** `main`, folder `/ (root)` → **Save**.
3. (Optional) You can then delete the `.github` folder. Don't use both methods at once.

### 4.5 Enable and run the Actions deployment (Method 1)
1. Click the **Actions** tab. If GitHub asks, click **"I understand my workflows, go ahead and enable them"**.
2. You should see a workflow named **Deploy to GitHub Pages**. It starts automatically after the upload. If not, open it → **Run workflow** → **Run workflow**.

### 4.6 Wait for deployment
- In **Actions**, a yellow dot 🟡 means *running*, a green check ✅ means *done* (usually 30-90 seconds). A red ✗ means it failed → see [Troubleshooting](#5-troubleshooting).
- The first time can take a few more minutes to appear on the internet.

### 4.7 Visit your website
Go to **Settings → Pages**. A box says **"Your site is live at …"** with your address. Click **Visit site**.

### 4.8 Update the website later
**Easiest (browser only):**
- *Edit text:* in your repository open `assets/js/config.js` → click the ✏️ pencil → edit → **Commit changes**.
- *Replace or add images:* open the folder (e.g. `assets/images/gallery`) → **Add file → Upload files** → drop the file → **Commit changes**.
- Each commit re-runs the deployment automatically (Actions tab). Refresh your site after the green check. If you still see the old version, hard-refresh (**Ctrl+Shift+R** / **Cmd+Shift+R**).

**Optional:** install [GitHub Desktop](https://desktop.github.com) to edit files locally and push with one click.

### 4.9 Set your real web address (important for search and sharing)
After you know your final URL, replace the placeholder `https://username.github.io/repository-name/` in **four** places:
1. `index.html`: the `<link rel="canonical">`, the `og:url`, the `og:image` and the `twitter:image` lines.
2. `assets/js/config.js`: `site.url`.
3. `robots.txt` (Sitemap line) and `sitemap.xml` (`<loc>`).
4. `404.html`: the `<link rel="canonical">` (it makes the "Back to home" button work).

(For a user site or a custom domain the URL has no repository name, e.g. `https://yourdomain.com/`.)

### 4.10 Connect a custom domain
1. Buy a domain from any registrar.
2. In your repository: **Settings → Pages → Custom domain** → type `www.yourdomain.com` (or `yourdomain.com`) → **Save**.
3. At your registrar's **DNS settings** add:
   - **For `www.yourdomain.com`:** a **CNAME** record, host `www` → `username.github.io` (just your username, no repository name).
   - **For the bare `yourdomain.com`:** four **A** records, host `@`:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (optional IPv6 **AAAA**: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
4. DNS changes can take from a few minutes to 24 hours. GitHub shows *"DNS check successful"* when ready.
5. With a custom domain your site is served from the root, so update the URL in step 4.9.

> With Method 1 the domain is stored in **Settings → Pages**. Optionally you can also add a file named `CNAME` (containing just your domain) at the top of the repository; the workflow copies it automatically.

### 4.11 Enable HTTPS
- **Settings → Pages →** tick **Enforce HTTPS**. (GitHub issues a free certificate automatically, which can take up to ~1 hour after DNS works.)
- `github.io` addresses already use HTTPS.
- If the checkbox is greyed out: wait, make sure DNS is correct, or remove and re-add the custom domain.

---

## 5. Troubleshooting

| Problem | Solutions |
| --- | --- |
| **Page is blank / nothing shows** | You likely broke `config.js` (missing quote, comma or bracket). Open the browser console (F12 → Console) to see the line number. Compare with the original, or re-download the ZIP and paste your values in again. |
| **Images missing** | (1) Path in `config.js` must match the file **exactly**, including capitals and extension (`Photo.JPG` ≠ `photo.jpg`; GitHub Pages is case-sensitive). (2) Use relative paths (`assets/images/...`), not `/assets/...` or `C:\...`. (3) Make sure the file was actually uploaded. (4) Avoid spaces in file names. |
| **Gallery images not loading** | Same as above, plus: check each `src`/`thumb` path in `gallery.items`; a failed image shows a grey placeholder icon rather than a broken image, so look for those. File must be in the repository (not just on your computer). Very large files can be slow, so compress them. |
| **CSS / JavaScript broken (unstyled page)** | The `assets` folder must sit **next to** `index.html` at the repository top level. A typical mistake is uploading the folder *inside another folder*, so check that `index.html` is at the top of the repository. Do a hard refresh (Ctrl+Shift+R). |
| **Incorrect repository paths** | Don't add `/repository-name/` to anything in `config.js`. All paths are relative and work on both `username.github.io/` and `username.github.io/repo/`. |
| **Actions deployment fails** (red ✗) | Open the failed run to read the error. Most common: **Pages source is not set to "GitHub Actions"** (Settings → Pages), or the repository is private on a free plan. If you used Method 2 (deploy from branch), delete the `.github` folder so the workflow doesn't run. Re-run via **Actions → Run workflow**. |
| **404 on my site** | Wait a few minutes after the first deploy. Confirm `index.html` is at the repository root. The URL for a project site must include the repository name (`/my-page/`); a user site repository must be named exactly `username.github.io`. Check **Settings → Pages** for the real address. |
| **Custom domain problems** | Verify the DNS records (4.10); wait for propagation (up to 24 h); for `www` use a CNAME to `username.github.io`; don't leave old conflicting A/CNAME records; re-save the domain in Settings → Pages; then tick Enforce HTTPS. |
| **Age verification not appearing** | You already confirmed it: the choice is remembered in your browser. Scroll to the footer → **Show age notice again**, or clear site data, or use a private window. Also check `ageGate.enabled` is `true` in `config.js`, and that scripts load (console, F12). |
| **Changes don't appear after updating** | Wait for the green check in the Actions tab, then hard-refresh (Ctrl+Shift+R). |
| **Social share image doesn't update** | Social networks cache previews. Use their debugger tools (e.g. Facebook Sharing Debugger) to refresh. The `og:image` URL must be absolute and the image JPG/PNG. |
| **Video won't play** | Use H.264 `.mp4` (or `.webm`). Confirm the path, and keep the file below 100 MB. |

---

## 6. Privacy, safety and legal notes

- **The age notice is NOT legally compliant age verification.** It is a self-declaration pop-up (ENTER / EXIT) implemented in front-end JavaScript; anyone can click ENTER. The site says so on the pop-up itself. Some countries and US states require stronger age-assurance checks for adult content. **Check the law where you and your audience are, and take legal advice if needed.**
- **Only post non-explicit promotional material on this site.** All files in the repository are publicly downloadable. Put explicit or paid content only on platforms with proper age verification and access control.
- **Record-keeping / 2257 and similar laws:** adult creators and producers may have legal duties (age-record keeping, model releases, etc.) depending on their country. This template does not handle any of that.
- **Browser storage used:** `acl:age-confirmed` (your age-notice choice, in `localStorage` by default, or `sessionStorage` if configured) and `acl:theme` (light/dark). Nothing is sent anywhere. The privacy pop-up in the footer says this, and you can edit that text in `config.js`.
- **No** analytics, ads, tracking cookies, external fonts, CDNs or third-party scripts are included. GitHub (the host) may keep normal server logs.
- **No secrets.** Never put passwords, API keys or private files in this repository. `config.js` is public.
- External links open in a new tab with `rel="noopener noreferrer"` and are labelled for screen-reader users; the platform cards show the destination domain.
- Check the terms of each platform and social network on promoting adult content (some forbid it or restrict links).
- Replace the placeholder privacy/terms text with wording that fits your situation. It is a starting point, not legal advice.

---

## 7. Project structure

```
adult-creator-landing-page/
├── index.html              ← the page (structure + SEO tags)
├── 404.html                ← friendly "page not found" page (self-contained)
├── README.md
├── LICENSE
├── robots.txt
├── sitemap.xml
├── .nojekyll               ← tells GitHub Pages not to process files
├── .github/workflows/deploy.yml   ← GitHub Actions deployment
└── assets/
    ├── css/
    │   ├── themes.css      ← colour variables, dark + light themes
    │   └── style.css       ← layout and components
    ├── js/
    │   ├── config.js       ← ★ YOUR SETTINGS: edit this file ★
    │   ├── utils.js        ← helpers (icons, safe storage, paths)
    │   ├── age-verification.js
    │   ├── gallery.js      ← grid, filters, lightbox
    │   └── main.js         ← renders the page from config.js, theme, nav, SEO
    ├── images/
    │   ├── profile/        ← your portrait
    │   ├── gallery/        ← preview images and video posters
    │   ├── backgrounds/    ← hero background
    │   ├── icons/          ← favicon, optional platform logos
    │   └── social/         ← og-image.jpg (sharing image)
    └── videos/previews/    ← optional promotional video previews
```

---

## 8. Testing performed

These checks were actually run on the packaged ZIP contents (with a headless Chromium browser via Playwright, plus a jsdom script), served from a local web server **both at the site root and inside a sub-folder** (to simulate `username.github.io/` and `username.github.io/repository-name/`):

- ✅ Page loads; all sections render from `config.js`; all `#anchor` links resolve.
- ✅ No JavaScript console errors; **no 404s** for any asset; **no broken images** (desktop 1440 px, tablet 820 px, mobile 390 px).
- ✅ **No horizontal scrolling** at those three widths.
- ✅ All asset paths in `config.js` and `index.html` exist and are relative (checked by the packaging script, which refuses to build the ZIP otherwise).
- ✅ Age notice: appears on first visit, ENTER closes and is remembered after reload, "Show age notice again" re-opens it.
- ✅ Gallery: filter buttons, lightbox open/next/previous/wrap-around, keyboard arrows + Esc, video placeholder handling.
- ✅ Theme toggle switches and the preference persists after reload.
- ✅ Category cards filter the gallery; privacy pop-up opens; mobile menu opens.

**Not tested** (can't be verified offline): the actual GitHub Actions run on GitHub's servers and real-device touch/swipe behaviour. The workflow uses GitHub's official Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`) and only copies static files. Internet Explorer is not supported; the site targets current Chrome, Edge, Firefox and Safari.

---

## 9. Implemented features

- Age-notice overlay (ENTER/EXIT, remembered, re-openable, focus-managed, Esc-proof, honest disclaimer)
- Dark theme default + optional light theme + persisted choice + configurable accent colours (CSS variables)
- One central `config.js` controlling name, bio, images, colours, links, platforms, gallery, categories, footer, legal text, age message
- Hero with portrait, CTAs, social icons, disclaimer, optional background image/video
- About, content categories, preview gallery (filters, lazy loading, lightbox, swipe, video support, "free preview" labelling and unlock tile), platform cards, social cards, contact cards, footer
- Privacy and terms pop-ups (or links to your own pages)
- Accessible markup: semantic landmarks, skip link, keyboard-operable controls, focus styles, `aria-*` labels, native `<dialog>` focus trapping, `prefers-reduced-motion` support, alt text, screen-reader notes for external links
- SEO: title, description, canonical, Open Graph/Twitter tags, favicon, `robots.txt`, `sitemap.xml`, JSON-LD (no private data); all synced from `config.js`
- GitHub Actions deployment workflow, `.nojekyll`, self-contained 404 page that works on sub-paths
- No dependencies, no build, no tracking

## 10. Limitations and external dependencies

- **No server-side features:** no form handling, accounts, payments, or analytics. Contact is by email link or an external form.
- **Age notice ≠ legal age verification** (see section 6).
- Page content is rendered by JavaScript from `config.js`; visitors with JavaScript disabled see a notice. Search engines that run JavaScript (Google, Bing) index it normally; simpler crawlers rely on the static `<head>` metadata.
- Placeholder artwork is abstract; you must supply your own images.
- Platform "logos" are letter badges by default to avoid trademark use. Add official logos only if you have the right to.
- No external dependencies are needed at runtime. GitHub Pages / GitHub Actions are only used if you choose them for hosting.
- Social previews need an absolute `og:image` URL (step 4.9).
- Platform and social URLs in the package are placeholders, so replace them with your real profiles.
