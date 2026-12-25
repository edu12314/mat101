# Credits

## Photographs

The photographs on the home page come from two libraries. Each one is credited below with its
source and its licence.

**Pexels** — the four hero photos and the Math 2 card photo. Used under the
[Pexels License](https://www.pexels.com/license/): free to use, commercial or not, no permission
needed, attribution not required. They are credited here anyway.

**Unsplash** — the Math 1 card photo. Used under the
[Unsplash License](https://unsplash.com/license): free to use, commercial or not, no permission
needed, no attribution required. Credited here as the licence asks.

Each file was downloaded from its source page, resized, stripped of metadata and re-encoded to WebP
with a JPEG fallback for this site. Nothing else was changed. Every image is served from `img/` in
this repository; nothing is hotlinked from another site.

| File | Photographer | Source | Licence | Used for |
| --- | --- | --- | --- | --- |
| `img/hero-1.webp`, `img/hero-1.jpg` | Nothing Ahead | [pexels.com/photo/4494641](https://www.pexels.com/photo/4494641/) | Pexels License | Home hero, first frame |
| `img/hero-2.webp`, `img/hero-2.jpg` | Nothing Ahead | [pexels.com/photo/4494634](https://www.pexels.com/photo/4494634/) | Pexels License | Home hero, second frame |
| `img/hero-3.webp`, `img/hero-3.jpg` | Nothing Ahead | [pexels.com/photo/4494644](https://www.pexels.com/photo/4494644/) | Pexels License | Home hero, third frame |
| `img/hero-4.webp`, `img/hero-4.jpg` | Nothing Ahead | [pexels.com/photo/4494642](https://www.pexels.com/photo/4494642/) | Pexels License | Home hero, fourth frame |
| `img/course-2.webp`, `img/course-2.jpg` | Vitaly Gariev | [pexels.com/photo/39190847](https://www.pexels.com/photo/39190847/) | Pexels License | Home page, Math 2 card |
| `img/course-1.webp`, `img/course-1.jpg` | Bozhin Karaivanov ([@bkaraivanov](https://unsplash.com/@bkaraivanov)) | [unsplash.com/photos/5z70PsbFCMM](https://unsplash.com/photos/a-close-up-of-a-sheet-of-paper-with-numbers-on-it-5z70PsbFCMM) | Unsplash License | Home page, Math 1 card |

Sizes: the four hero frames are 1100 px wide (WebP 32 KB, 39 KB, 86 KB, 36 KB; JPEG 72 KB, 91 KB,
141 KB, 79 KB). The Math 2 card is 800 px wide (WebP 18 KB, JPEG 37 KB); the Math 1 card is 800 px
wide (WebP 15 KB, JPEG 22 KB). The twelve files together are 668 KB. A phone downloads only the
first hero frame on load, 32 KB of WebP; the other three follow after the page is interactive.

## Artwork

The vector art in `assets/art/` is original and drawn for this site: the six feature icons
(`feat-*.svg`, 48×48 stroke icons) and the closing-block illustration (`course-1.svg`).

The two empty-state illustrations (no mistakes yet, no plan yet) are the same kind of drawing but
are inlined in the page so they can follow the light and dark theme: they live in `progress.js`
and in `plan.html`.

## Type and code

Cairo and Fraunces are served by Google Fonts. KaTeX is used for the formulas and is included under
the MIT licence in `assets/katex/`.
