# History

A bilingual static site covering **10,000 BC → today**: the powers that dominated
the world in each era, the banners they flew, the turning points, and the people who
bent the story.

Static HTML, CSS and browser JavaScript. Node serves local routes and validates the static production output without third-party runtime dependencies. Indonesian is the default. The ID / EN control shares a preference across routes.

## What's in it

| Section | What it does |
|---|---|
| **Time Machine** | Drag a slider across twelve millennia. The banner, ruling power, peak land area, share of humanity, world population and *who was alive that year* all update live. The scale is non-linear so recent centuries get the room they need. |
| **Dominant Powers** | 31 powers ranked two ways — by land area and by share of all living humans. Animated bars, plus a scrollable strip of every banner in chronological order. Click any one to jump the Time Machine there. |
| **Timeline** | 64 turning points grouped into 9 eras, with a scroll-driven glowing spine and reveal-on-scroll entries. |
| **Figures** | 82 people from Imhotep to Tim Berners-Lee, filterable by era. Every card carries a generated portrait immediately; the real Wikipedia photograph fades in on top once it loads. |
| **Quiz** | 10 questions drawn at random from a pool, with explanations. Score 7+ and you unlock a downloadable certificate. |

## Archive and comparative history

- `/` also includes the four industrial revolutions and a population chart. The historical series ends in 2026. The dashed segment uses rounded [UN 2024 projections](https://www.un.org/en/node/219445), including an approximate peak in the mid-2080s.
- Click the active era or any of the 64 events to open an archive sheet. Objects provide context and may predate or postdate the event. Check each caption and source. Some entries include primary documents in translation.
- `/agama` compares 42 milestones by century, with four historical lanes and a regional filter. Tradition dates are not claims of archaeological confirmation. Kadiri appears as regional context. The schematic routes use [Natural Earth](https://www.naturalearthdata.com/) public domain land outlines.
- The sidebar music player streams tracks from ariefz.xyz. Full View has a separate narration control.
- The 82 figures belong to eight eras (6 + 5 + 18 + 18 + 14 + 10 + 10 + 1). Tim Berners-Lee is the Digital Age entry.

## Interactive maps

The world atlas uses Natural Earth's [50m shaded relief](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/) in WebP format, masked to the coastline. The public domain relief spans 90° N to 90° S and is cropped in CSS to 84° N through 60° S. A procedural grain layer substitutes for unavailable relief. Ship and satellite icons are from [OpenMoji](https://openmoji.org/) (1F6A2 and 1F6F0, black PNG, CSS gold tint, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). The satellite is symbolic of the space age.

`assets/js/relief.js` configures the eras, including a 1960–1991 Cold War overlay. Arcs are thematic connections across an era. They do not establish particular voyages, actual satellite orbits or simultaneous events. The 1991 CERN stop is shared with the transition to the digital era. Pinch, double-click or use Shift + wheel to zoom. With the map focused, use +/− to zoom or 0 to reset.

### Full View stories

Open Full View on the world or faith map and press Play. The speaker button remembers your preference. The player loads one Indonesian or English MP3 per scene. Pause and resume preserve your position in the recording. Scrubbing stops the previous voice and changing speed adjusts the current clip. If audio fails, captions and the timeline continue. Tap the speaker to retry.

The 66 world scenes in [stories.js](assets/js/stories.js) and 42 faith records in [faith.js](assets/js/faith.js) have 216 recordings under `assets/narration/`. They were generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) using stock voice M4. The [model license](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE) applies to the model, which is not included. Normal builds serve checked-in files and need no TTS credentials. To refresh recordings after editing or reordering stories, run the manual **Render history narration** workflow and unpack the MP3 artifact into `assets/narration/` before committing. To render locally with Python 3.12, install `supertonic==1.3.1`, `lameenc==1.8.1` and `num2words==0.5.14` in a virtual environment and run `python scripts/narration.py`. The first run downloads the model.

Each world recording opens with the period and year. The faith player reads the date or range and marks traditional dates as such. Select **Play story** on a faith card to play from that record within the active filter.

Tap an image on either map to pause and inspect the full frame, date, story, source and credit. The Wikimedia Commons previews in `assets/stills/` are stored without further edits. Their original file names, creators and licenses are in [cinema.js](assets/js/cinema.js). Some scenes also request an image from the linked article via the existing Wikipedia image loader. A contextual still remains available for every stop if the request fails. Some scenes share a reference image. Images of archaeological sites are modern views. Documents and related objects may have different dates from the events.

In portrait, drag across the wider map to explore. Flags wrap below the map. In landscape, callouts stay on the map and leave room for the active location, controls and subtitles. If the screen is too crowded, the inline map still lists every active power below it.

## Country directory

`/negara/` includes the [193 UN members](https://www.un.org/en/about-us/member-states) and [two non-member observer states](https://www.un.org/en/about-us/non-member-states). One highlighted milestone per entry distinguishes declarations, independence, restoration, union, constitutions and state formation. The [World Factbook independence field](https://thefactbook.org/fields/independence/2024) and individual country articles provide context. Current flags are from [flag-icons 7.10.0](https://github.com/lipis/flag-icons) under the [MIT license](assets/flags/LICENSE).

Open the top-right menu for language selection and navigation. Play, scrub, zoom or reset the map on either route. The slider advances one milestone per step. Markers are reference locations and include past stops. Nearby sites share a marker at overview scale. The regional route lines are schematic and accumulate with the narrative. They do not establish contemporary travel or religious affiliation.

The separate SVG overlays in [assets/maps](assets/maps) adapt André Ourednik and contributors’ [Historical Basemaps](https://github.com/aourednik/historical-basemaps/tree/2bc211ee968eef5706857a171e68c199ae47c80f) under [GPL-3.0](assets/maps/LICENSE). The map caption identifies the latest available snapshot at or before the selected event. The series ends in 2012. Political and cultural regions are approximate, particularly in prehistory. Colours distinguish shapes, not religions. Both views use Natural Earth land outlines as a fallback.

To reproduce the overlays, run `python assets/maps/generate.py` with Python 3, requests and Shapely 2. The script specifies the upstream revision, filenames, projection, simplification and colours. This optional data preparation is independent of the static site.

## Portraits

Each card draws its own portrait as inline SVG — an era-tinted gradient, concentric
rings, a bust silhouette and the figure's monogram — so a card is **never blank**, even
before the network answers or if Wikipedia is unreachable entirely. When the live fetch
succeeds, the real photograph cross-fades in over the drawn one. A shimmer marks the
in-between state.

## Certificate

Finish the quiz with **7 or more correct** and a certificate unlocks, graded
*Pass* (7–8), *Distinction* (9) or *Perfect score* (10).

You put your **own name** on it: the field is focused the moment the dialog opens, the
certificate redraws on every keystroke, and download stays disabled until you've typed
something — no one gets an unnamed certificate. Enter downloads it, and the name is
remembered for next time.

It's painted directly onto a `<canvas>` — no screenshot library, no dependencies — so the
downloaded file is a real image rather than a screenshot of the page. Long names shrink to
fit automatically, and each certificate carries an issue date and a generated ID.

## Logo

An hourglass inside a dashed timeline ring, with a cyan dot marking *now* on the rim —
time running, history circling, the present marked. It's inline SVG in the nav (the sand
flips on hover), redrawn with canvas paths on the certificate, and reduced to a
data-URI favicon.

## Real data, fetched live

Portraits and biographies are not copied into this repo. Each card and modal calls the
[Wikipedia REST API](https://www.mediawiki.org/wiki/API:REST_API):

```
https://en.wikipedia.org/api/rest_v1/page/summary/<title>
```

The shared resolver limits metadata work to four concurrent requests. It falls back to MediaWiki pageimages (600 px request), with curated Commons imageinfo overrides. Successful results are cached in localStorage for seven days. The browser caches image bytes separately. Credit links lead to file-specific licenses. Missing media retains an archive card or a drawn portrait. Live biographies are English Wikipedia excerpts, licensed CC BY-SA. The short summaries and controls are bilingual.

The dates and statistics in `assets/js/data.js` are researched and baked in, since they
come from published scholarly compilations rather than a live API:

- **Empire land areas** — the standard Taagepera-derived tables: British Empire 35.5M km²
  (1920), Mongol Empire 24M km², Russian Empire 22.8M km², Qing 14.7M km²,
  Spanish 13.7M km², Abbasid/Umayyad 11.1M km².
- **Population share records** — Achaemenid Persia ~44% of humanity (c. 480 BC, the
  all-time record), Qing ~37% (c. 1820), Han ~29% (1 AD), British Empire ~23% (1920).
- **World population** — McEvedy & Jones / UN series, 4 million in 10,000 BC to
  8.2 billion today, interpolated logarithmically between anchor points.

Ancient dates are estimates and scholars disagree on many of them; where that's true the
dataset says so.

## Flags

Every banner is generated as inline SVG at runtime by `flagSVG()` in `app.js` — no image
files. Modern flags (Union Flag, Stars and Stripes) are drawn accurately; pre-modern
powers that had no national flag in the modern sense get a **stylised banner** built from
their historical colours and emblem, and the UI labels them as such rather than passing
them off as real vexillology.

## Running it

With Node.js and npm, run `npm run dev` and open <http://127.0.0.1:5173/overview/>.
No packages to install. Use `npm run dev -- 8080` for an alternate port.
The world map places illustrative banners near representative locations for active powers.
Select a banner below the map to find it when zoomed in. Borders use the dated snapshot shown on the map.

Alternatively, with Python 3.9+

```bash
python serve.py 8183
```

Open <http://127.0.0.1:8183/> or go directly to [the historical map](http://127.0.0.1:8183/overview/). The local server reads the section paths from `vercel.json`. Run `npm run build` to validate and assemble the site into `dist/` for Vercel. Both local servers expose `public/assets/` as `/assets/`.

## Structure

```
index.html              home
agama/index.html        comparative history
assets/
  css/style.css         shared tokens, layout, animation and reduced motion
  land.svg, world.svg   Natural Earth coastline crops
  maps/                 dated overlays, data license and generator
  css/journey.css       right drawer and map controls
  css/explore.css       overview and population graphic
  js/journey.js         shared map player and historic layers
  js/explore.js         overview, events and interactive population chart
  js/archive.js         language preference, API queue, credits and dialog
  js/collection.js      exact article titles, object dates and era context
  js/shell.js           shared stars, navigation, audio and language switch
  js/data.js            home dataset and article references
  js/home.js            Indonesian text, industrial eras and population chart
  js/app.js             time machine, ranking, timeline, figures, quiz and certificate
  js/faith.js           bilingual records, filters, parallel lanes and routes
```
