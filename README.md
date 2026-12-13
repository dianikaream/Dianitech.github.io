# Dianitech

A one-page marketing site for Dianitech, Inc. It is plain HTML, CSS, and JavaScript: no build step, no framework. Open `index.html` to preview it, and host the same files for free on GitHub Pages.

The page is written like a short research proposal: cover, executive summary, the problem, fusion first, technology pillars, a phased roadmap with no dates, why now, the founder, a research-partnership invitation, and contact.

## Preview locally

From this folder, double-click `index.html`, or open it from a browser with File → Open.

A tiny local server works too:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

Styles, scripts, and images use relative paths, so the page works from `file://` and from a project site such as `https://dianikaream.github.io/Dianitech.github.io/`.

## Details already filled in

`js/config.js` is the source of truth when JavaScript runs. `index.html` repeats the same values so they still show if JavaScript is off. Change a value in both places if you edit one.

| What | Config key | Current value |
| --- | --- | --- |
| Contact email | `contactEmail` | dianikaream@gmail.com |
| Book a call | `bookingUrl` | https://calendly.com/dianikaream/new-meeting |
| GitHub profile | `githubUrl` | https://github.com/dianikaream |
| Fabricabio | `fabricabioUrl` | https://github.com/dianikaream/fabricabio |
| Public address | `domain` | https://dianikaream.github.io/Dianitech.github.io/ |

There is no custom domain. The footer shows the GitHub Pages address. Every Book a call control uses `bookingUrl` and opens it in a new tab.

The founder photo is `assets/founder.jpg`, shown small and circular, with alt text "Kaream Justice Diani". If that file fails to load, the page falls back to `assets/founder-placeholder.svg` (the KD monogram).

## Publish on GitHub Pages for free

The site is static files at the repository root. GitHub Pages serves that at no cost and includes HTTPS. For the address in the footer, publish a repository named `dianitech` under the GitHub user `dianikaream`.

1. Create a **public** GitHub repository named `dianitech` on the account `dianikaream`. (A private repository needs a paid GitHub plan for Pages.)
2. Push this project so `index.html` stays at the root of the repository, not in a subfolder.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch `main` and folder **`/ (root)`**. Save.
6. The site is then at `https://dianikaream.github.io/Dianitech.github.io/`.

Nothing here has to be compiled before that deploy. Relative paths keep links and images working on that subpath.

Cloudflare Pages is another free host if you prefer it: connect the repository, leave the build command empty, and set the output directory to the repository root.

## What the page deliberately does not claim

Dianitech is early stage. The copy does not invent traction, partners, funding, teammates, metrics, or experimental results. The roadmap is phases, not dates. Terraforming, the Alcubierre warp metric, and cryopreservation and revival appear only in the long-horizon item, as open research interests rather than planned deliverables.

Colors and type are set at the top of `css/styles.css` (deep space background, plasma blue, violet, and orange). Headlines use Space Grotesk and body text uses Inter, both from Google Fonts. If that request is blocked, the page falls back to system fonts.

Motion is slow: a drifting starfield, a pulsing plasma ring, and sections that fade in on scroll. If the visitor has asked the system for reduced motion, those animations stay off.
