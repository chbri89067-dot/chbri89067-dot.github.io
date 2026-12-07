# Brian Chung — Data Portfolio

A static GitHub Pages portfolio focused on data engineering, analytics, and collaborative work. Includes Brian’s supplied Alaska portrait, an About page, and an embedded North Carolina Dollar General visualization. The original `trails-skeleton/` coursework remains unchanged.

## Artwork: Aisle Nine

**Aisle Nine — Morrow Market** is the first entry on `artwork.html#aisle-nine`: a 1 minute 51 second analog-horror animation in the form of a 1980s supermarket commercial. `assets/artwork/aisle-nine-morrow-market.mp4` is a web copy of the final export, re-encoded to stay under GitHub’s 50 MB file warning: 1920 × 1080, 30 fps, two-pass H.264 at about 3 Mb/s with stereo AAC. The poster is the “Aisle 9 is open” end card extracted from the film. Native video controls provide sound, seeking and fullscreen; the video does not autoplay or loop. A written visual description and a content note are provided.

The first-person statement is edited from Brian’s own account: a large age gap with a sister who was in college while Brian was in middle school, the archival, creepypasta and analog-horror videos they watched together during her winter breaks home in Singapore, the fast food and lore reading that went with them, and the unease of waiting at a grocery-store register with fluorescent lights and liminal spaces. The film is made in the sister’s honor. The source list matches the film’s closing credits; titles, channels, upload years and links were checked against the YouTube pages. The animation and this page section were prepared with Claude assistance.

## Artwork: Vivaldi’s Summer

**A light to keep going** is the featured 40-second music-driven animation on `artwork.html#vivaldi-summer`. The original final MP4 is published unchanged at `assets/artwork/vivaldi-a-light-to-keep-going.mp4`: 1920 × 1080, progressive, 30000/1001 fps (29.97), H.264 with stereo AAC. The poster is a frame extracted from that export. Native video controls provide sound, seeking, replay and fullscreen; the video does not autoplay or loop. A written visual description is available below it.

The first-person statement is edited from Brian’s account of learning piano, returning to this music near the end of school, moving to a new country, studying at Davidson away from family, and finding hope through difficulty. It explains the thunder, supernovas, waves, ravine, accumulating lights and deliberate abrupt ending as his interpretation. The musical context separately identifies the excerpt as the third movement, Presto, of Vivaldi’s Summer (Op. 8, No. 2, RV 315), with links to the Australian Chamber Orchestra and Los Angeles Philharmonic. The sonnet’s authorship is described as uncertain. No recording performer is identified because that information was not supplied.

The animation and editable project were developed with Codex assistance. The exposition was edited from Brian’s supplied personal story with Codex assistance. Existing collage, self-portrait, portfolio and VR work remain in place.

## Artwork: collage and animation

The Artwork page also presents Brian’s final animated collage, **Palace intrigue**, with his three starting concepts (`flowers`, `jp`, and `Try1`) and a later experimentation image. The artist statement follows Brian’s own account: his mother’s love of ikebana and historical dramas, his concern about industrialization and faith, and the court roles, flowers, doors, sword, and disappearance used to express intrigue and assassination. These are his artistic interpretations, rather than identifications of specific historical people or universal claims about cultural symbolism.

The five supplied JPG/GIF assets are preserved byte-for-byte in `assets/artwork/`; the PNG poster is an exact first-frame extraction for reduced-motion viewing and stopping playback. `artwork.js` provides replay and stop controls for the nine-second, play-once GIF. The existing **Fragments of Becoming** self-portrait and its process statement remain on the same page. The build copies `artwork.js` alongside the HTML and styles. The portfolio copy was polished from Brian’s description with Codex assistance; the Photoshop animation was developed using layers and a custom JSX script with Codex assistance.

## Local preview and build

Serve this directory with any static HTTP server. The trail explorer needs HTTP to load its CSV; opening the HTML directly as a file may block that request.

Run `node build.mjs` to copy the public website into `dist/`. No dependencies need to be installed. GitHub Pages can continue serving the repository root.

## Update the portfolio

- Edit biography, projects, evidence links, and timeline in `index.html`.
- Update the theme in `portfolio.css` and interactions in `portfolio.js`.
- Project filter categories live on each card’s `data-categories` attribute.
- About copy is in `about.html`, based on Brian’s stated interests and the reflective voice of his supplied writing samples. The essays themselves are not included in the website.
- The supplied portrait is in `assets/brian-alaska.jpg` and is displayed without altering the original image.
- The North Carolina explorer lives in `nc-dollar-general/`. It preserves the collaborative project’s data and interactions, with a portfolio theme, local D3 v7, and an accessible table synchronized to the same CSV/classification as the map.
- Recheck contribution status and update the review date when refreshing the timeline.

## Attribution and scope

Evidence was reviewed September 7, 2026 through the linked GitHub account: one owned repository and three collaborator repositories were accessible. Global authored/involved pull-request searches found eight authored PRs: three merged, four closed without merging, and one open. These are a reviewed snapshot, not lifetime totals. Direct commits, closed proposals, and team coauthorship are identified separately.

The NC Dollar General project README credits Patrick Grimes and Brian; visible commits are attributed to Patrick. The portfolio does not claim individual implementation ownership for that project. HoopBase project capabilities are distinguished from Brian’s documented contributions. README dataset-size estimates are not represented as measured benchmarks.

Sources:
- https://github.com/MadelineShi/NBA-dataset
- https://github.com/moabdmost/metalheads_312
- https://github.com/Patrick-Grimes/Brian-patrick-csc362-final
- https://github.com/chbri89067-dot/chbri89067-dot.github.io

The homepage and personal-page adaptation were prepared with Codex assistance. The North Carolina visualization was adapted from Patrick Grimes and Brian’s CSC 362 project at source commit `93389f40fc93822e02971b5b08826a8ef91b477d`; credit and data sources are retained within the explorer. The source project is not modified by this portfolio adaptation. Its missing urban-share fallback to Rural is retained and disclosed in the data table. The original trail coursework is preserved and labeled separately.


## Category homepage update
The homepage ends after four expandable categories: Sports Analytics, Geospatial Analytics, Educational Software, and Data Visualization. Skills are prominent near the introduction; PySpark is a user-supplied skill, not a claim about the featured projects. About and the full visualizations remain separate routes.

### Project visual sources
- assets/hoopbase-database.jpg: original `Database diagram` from MadelineShi/NBA-dataset. Historical design diagram, not a guarantee of current schema details.
- NC comparison panel: existing image from Patrick-Grimes/Brian-patrick-csc362-final.
- assets/exam-reporting.svg: source-derived workflow diagram based on metalheads_312 README and merged analytics contribution; not a screenshot.
- assets/trail-distance-duration.svg: plot generated from the original Vancouver trails CSV (distance/time).
- assets/hoopbase-homepage.png: browser capture rendered from the original HoopBase Flask templates and static files; the database was not required for this homepage view.
- assets/nc-map-visualization.svg: static D3 choropleth generated from the project’s 100-county GeoJSON and stored county-density values.


## HCI design portfolio (final project)

`design-sprints.html`, `sprint-1.html` to `sprint-3.html` and `manifesto.html` are the Human-Computer Interaction final portfolio. The homepage links to them from two cards under Projects (05 Design Sprints, 06 Design Manifesto, filter "Interaction design"), and the cards link to every Medium post.

- **Design sprints hub (`design-sprints.html`):** the manifesto as the head ("Read the manifesto, then view the designs.") and the four sprints below it as large numbered white cards, two by two on a light blue band, in order 1 to 4. Each card has the sprint’s framed picture, name and a one-line description, and opens that sprint’s page.
- **Sprint pages (`sprint-1.html` to `sprint-3.html`):** the final design, a one-sentence description, the team, the Medium post, the process images, what critique said, what changed and Brian's part. Sprint 1 links to the team post by Rafae Kamran, Sprint 2 to the post by Daniela Martinez, Sprint 3 to the post by Jesse Carr; the Medium post carries the full write-up.
- **Sprint 4** is a dashed placeholder card on the hub until its write-up and Medium post exist. Copy `sprint-3.html` to `sprint-4.html`, turn the placeholder into a link like the other three cards (a comment in `design-sprints.html` marks it), add the file to `build.mjs` and add the post to the homepage card.
- **Manifesto (`manifesto.html`):** the slogan "Design for the person, not the screen." set large, then straight into Brian’s own writing, with a link to the sprints at the end. Replace the placeholder paragraph (`<p class="fill">`, marked with a comment) with your own paragraphs, one `<p>` each.
- **Images** in `assets/hci/`: `sprint1-*` extracted from the Sprint 1 design document PDF (paper prototype, critique sheet, final large-screen Figma frame); `sprint3-*` from the Sprint 3 Medium post PDF (Scene 2 prototype, built scene, Cardboard dwell view); `sprint2-line-chart.jpg` and `sprint2-dashboard.jpg` captured from the live dashboard at https://chbri89067-dot.github.io/Design-Sprint-2-site/; `thumb-sprint*.jpg` are 1200×675 crops of each sprint’s final design for the hub cards (Sprint 2 uses the dashboard’s opening screen).
- **Styles:** `hci.css` imports `hci-tokens.css` and `hci-base.css`. The colours in `hci-tokens.css` are the homepage’s own from `portfolio.css` (cool grey paper `#f5f7fa`, white cards, dark ink `#101b2a`, line colour `#d7dee7` and the site blue `#254fdd`), so the HCI pages match the rest of the site. The header comment in `hci.css` is the Hallmark design stamp and lint record. `portfolio.css` only gained the small list styles for the two homepage cards.

These pages were designed and written with Claude assistance, using the Hallmark design skill, from Brian's sprint documents and published posts.
