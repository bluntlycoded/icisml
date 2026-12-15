# ICISAML 2027 — Conference Website

Static site for the 1st International Conference on Intelligent Systems and
Advanced Machine Learning (Hybrid Mode), hosted at the University of Florida,
Gainesville, USA, 10–11 September 2027.

Deployed via GitHub Pages (see `CNAME`). No build step — plain HTML, one shared
stylesheet and one shared script.

## Structure

```
.
├── index.html              Home — hero, about, dates, venue, Gainesville, past conferences
├── call-for-papers.html    Tracks, about, submission guidelines
├── publication.html        Publication information (special issues hidden for now)
├── registration.html       Dates, fees, registration instructions
├── authors.html            Paper formatting and review guidelines
├── speakers.html           Keynote speakers
├── committee.html          Full organising committee, with search
├── contact.html            Contact form, venue and map
│
├── css/site.css            The stylesheet for every page (design tokens at the top)
├── js/site.js              Shared behaviour: mobile menu, header shadow, committee search
│
├── assets/
│   ├── img/                Images used by the site (img/web/ holds web-sized copies)
│   └── docs/               PDFs used by the site
│
├── css/styles.css          Legacy stylesheet (not linked)
├── js/scripts.js           Legacy script (not linked)
├── images/                 Unused photo archive from past editions
└── CNAME                   Custom domain for GitHub Pages
```

## Conventions

- Every page has the same header and footer. If you change the navigation or
  footer, change it on all eight pages.
- Colours, fonts and spacing are CSS variables at the top of `css/site.css`.
- The `?v=…` on the `site.css` / `site.js` links busts browser caches. Bump it
  when you change either file.
- Venue and Gainesville photos are loaded from Wikimedia Commons; their credits
  are at the bottom of `index.html` and `contact.html`. Keep the credits if you
  keep the photos.
- Content that is switched off for this edition is kept inside HTML comments
  rather than deleted, so it can be re-enabled later. Currently commented out:
  - CMT submission buttons (index, call-for-papers, authors) — awaiting the
    ICISAML 2027 CMT site
  - Final Technical Programme Schedule, Sponsors and Session Chairs (index)
  - Special issues and the previous edition's journal list (publication)
  - The previous edition's fee table (registration)
  - The previous edition's speakers (speakers) and committee (committee)
  - The announcement bar (every page)

## Re-enabling the announcement bar

Uncomment the `.ticker` block near the top of each page, put your text in it,
and set `--ticker-height: 40px` in `css/site.css`.
