# Karan Veer Singh | Personal Website

A small personal index. Links, a bit of my story, and a few things I have built.

Live site: https://karanveersingh05.github.io/links.to.me/

## What this is

One place that points to the rest of me online, so nobody has to piece it together from different profiles. Computer science, finance, automobiles, and the stuff outside all three.

It is personal and informal on purpose. This is not a recruiter page and it is not trying to sell anything. There is no current chapter section and no live whereabouts. What is here is what I chose to put here. The rest stays offline.

The look is quiet for the same reason. Warm off white, charcoal, a bit of bronze. Serif headings, plain body text, thin rules, lots of empty space. It should feel like a printed page, not a dashboard.

## The three pages

- **Home** (`index.html`) is the directory. Who I am in a few lines, then links to my profiles, writing, and builds. The business link sits separate at the bottom.
- **About** (`about/`) is the longer story. Sohar, Patna, Kota, Jaipur, the bikes, and how I think about things.
- **Builds** (`gitcode/`) lists five projects with what each one does, the stack, a live link, and the source. Facts only. No overselling.

## How it is built

Plain HTML, CSS, and JavaScript. No framework, no build step, no package manager, no analytics, no trackers. GitHub Pages serves the files as they are.

Each page has its own `style.css` and `script.js`. That means some things are repeated between pages. At three pages that is fine, and it keeps each page easy to change on its own.

Fonts differ by page, which the old version of this file got wrong:

- Home and Builds use system fonts, Georgia for headings and the device sans for body text. Both pages are dark only.
- About loads DM Serif Display and Inter from Google Fonts. It starts light, has a dark theme toggle, and remembers your choice in browser storage if that is available.

The small interactions also differ by page:

- Home has a mobile dock that appears once you scroll into the directory, plus a pointer highlight on the glass panels.
- About has the theme toggle, a reading progress bar, section navigation that follows your scroll, and sections that reveal as they come into view.
- Builds just reveals project rows as they come into view.

All three pages respect reduced motion settings. If your device asks for less animation, you get less animation.

## Files

```
index.html          Home page
style.css           Home styles
script.js           Home behaviour
about/              About page, with its own style.css, script.js, and assets/
gitcode/            Builds page, with its own style.css and script.js
icons.svg           Shared icon set
profile.jpg         Profile photo, also used as the share image
favicon.png         Site icon
sitemap.xml         The three pages, for search engines
robots.txt          Crawler rules, points at the sitemap
llms.txt            Short summary of the site and projects for AI tools
LICENSE             MIT licence
```

There is also a Google site verification file in the root. Leave it alone.

## Changing things

Edit the HTML for words and links. Edit that page's CSS for how it looks. Edit that page's JS for how it behaves. Push to the branch GitHub Pages serves and the site updates.

A few things to keep as they are:

- No current chapter, no current location, no job seeking banner, no resume download.
- Builds stays a plain list of work. It does not need to become a sales page.
- No analytics or counters. I do not need to watch who visits.
- The informal lines stay. They are the point.

## Credits

Designed and built by Karan Veer Singh. HTML, CSS, and JavaScript, hosted on GitHub Pages.

Made with care, by me.
