# Changelog

## Current — React single-page application

The atlas is a React 18 + Vite single-page application. This supersedes the
earlier structure described below; the files it refers to no longer exist.

### Architecture

- **Routing.** `react-router-dom` with eight lazy-loaded routes: overview, map,
  facility register, facility detail (`/factory/:id`), pollution profile,
  compare, report builder, methodology. Each route is its own bundle chunk.
- **One dataset fetch per session.** `src/data/industryStore.js` holds a single
  shared promise for the per-state facility JSON. Every consumer awaits the same
  promise, so moving between routes costs nothing after the first load.
- **Static totals split out.** `src/data/datasetStats.js` carries headline counts
  so that chrome — hero, footer, executive summary — renders without pulling the
  ~33 MB dataset.
- **Map.** Leaflet with native `leaflet.markercluster`. Cluster markers are drawn
  as conic-gradient pie charts showing the CPCB category mix of their children,
  with a scrollable industry-type breakdown on hover. River, sub-basin and
  district GeoJSON layers are fetched lazily on first toggle.
- **State.** Two React contexts: `CompareContext` (facility comparison tray, max
  three) and `LangContext` (English / Hindi / Telugu interface strings).
- **Exports.** CSV via `utils/csvExport.js`; per-facility and per-region PDF via
  `utils/pdfReport.js` (jsPDF + autotable); map plate as PNG via html2canvas.
- **Assistant.** `services/offlineAssistantService.js` is a local keyword lookup
  over the loaded dataset. There is no external model or API call.

### Maintenance pass

Correctness and housekeeping only — no behavioural changes.

- **`package.json` now matches what the code imports.** Added
  `leaflet.markercluster`, which `MainMap.jsx` imports and `vite.config.js`
  chunks but which was never declared — the build worked only because the
  package happened to be present in `node_modules`, and a clean `npm ci` would
  have failed. Removed `react-leaflet-cluster`, which nothing imports.
- **Dev server port aligned.** `vite.config.js` pins 5174 with `strictPort`,
  while both `.claude/launch.json` files declared 5173.
- **Unreferenced files moved to `.attic/`.** Roughly 6,000 lines of unused data
  modules and components, plus a 9 MB unused JSON asset. Verified unreferenced
  by import-specifier scan. Moved rather than deleted because this project is
  not under version control. See `.attic/README.md`.
- **`README.md` rewritten.** It previously documented the vanilla-HTML version
  and stated that Node and npm were not required.
- **Six unused packages removed.** `three`, `@react-three/fiber`,
  `@react-three/drei`, `@studio-freight/react-lenis`, `react-window` and
  `@turf/turf` were declared but imported by nothing in `src/` — their only
  consumers were the files now in `.attic/`. `node_modules` dropped from 394 MB
  to 215 MB and the build got faster. The `vendor-three` entry was removed from
  `manualChunks` in `vite.config.js` at the same time, since a manual chunk
  naming an uninstalled package fails the build.

### Design foundation pass

Colour and chrome only. No layout, copy or behaviour was changed.

- **`src/theme/palette.js` is now the single source of truth for colour.** There
  were 86 hex literals across `src/`, including THREE different reds for the
  CPCB "Red" class — `#FF626B` (the token), `#EF4444` (the map) and `#C2352B`
  (the compare tray). The one thing this application exists to communicate
  changed colour depending which component you looked at. Now 0 literals remain
  outside the palette, and the rendered page reports a single red everywhere.
- **`tailwind.config.js` imports the palette**, so the `cat-*`, `sheet-*`,
  `ink-*`, `plate-*` and `accent-*` utilities are generated from it rather than
  duplicating it. The `:root` block in `index.css` mirrors the same values for
  stylesheet consumers, and names the module it mirrors.
- **Two silently dead Tailwind classes fixed.** `bg-sheet-rise` and
  `bg-plate-raised` were used in markup but never defined in the config, so they
  did nothing. The `PollutionCharts` tooltip consequently had no background at
  all. Both spellings are now defined as aliases.
- **Ambient glow removed** — the radial gradient on `body`, the blurred accent
  blob behind the hero, the glow on the brand chip, the basin-preview wash and
  an orphaned SVG blur filter. Functional map-marker halos were kept: they aid
  legibility against the dark basemap.
- **`FlowTopology` un-stranded.** It hardcoded a light palette from an earlier
  light-sheet direction and was never revisited when the interface went dark, so
  it rendered as cream boxes floating on the navy panel.
- **Flow and severity colours became scales.** `pollution.js` carried arbitrary
  per-record hexes; flows now reference a categorical `FLOW_RAMP` (which
  constituent) and zones a `SEVERITY` scale (how bad). The 5-step
  `PRIORITY_RAMP` is defined once and shared by `PollutionCharts` and
  `pollution_stats.pieColors`.

Deliberately **not** done: adopting the `fontSize` scale mechanically. Those
tokens bundle `lineHeight`, and `tick`/`sect`/`title` also bundle
`letterSpacing`, so swapping `text-[12px]` for `text-tick` across 153 call sites
would add tracking and reflow text. That is a typographic pass, not a
find-and-replace. 47 further call sites use sizes with no token at all
(9, 10, 11, 14, 17, 19, 24, 26, 30, 32, 36 px) — the scale needs extending or
those need consolidating before it can be adopted.

### Type scale pass

The scale existed in `tailwind.config.js` but nothing used it: every call site
wrote an arbitrary pixel value or reached for a Tailwind default. The codebase
rendered text at **19 distinct sizes** against a declared scale of 8.

- **The scale is now authoritative.** `fontSize` moved out of `theme.extend` and
  into `theme`, replacing Tailwind's own `text-xs`…`text-9xl` rather than
  coexisting with them. There is now exactly one set of sizes, and a misspelled
  token fails loudly at build rather than silently emitting nothing.
- **All 239 size declarations use tokens.** 200 arbitrary `text-[Npx]` values and
  39 Tailwind defaults were migrated. Zero of either remain.
- **`tick` and `dense` carry size only.** They previously bundled `lineHeight`,
  and `tick` also bundled `letterSpacing: 0.1em`. Their 179 call sites set
  tracking and leading explicitly and variously (`.12em`, `.15em`, `.16em`,
  `.18em`, `tracking-widest`, `tracking-wider`…), so the bundled metrics fought
  the utilities. The display steps keep their optical tightening, which is the
  one place tying metrics to size earns its keep.
- **The 12px floor declared in the config is now actually enforced.** 21 call
  sites sat at 9, 10 or 11px — nav labels, breadcrumbs, the hero badge, unit
  suffixes, map credits. Two SVG `fontSize="11"` attributes and the `.data-stamp`
  primitive (10px) were raised too. The only text below the floor is Leaflet's
  own attribution at 11px, which is conventional for map credits.
- **Page titles unified, and made responsive.** `.page-heading h1` already
  supplied `clamp(1.8rem, 3.2vw, 2.5rem)`, and four of the five pages using that
  class overrode it with a fixed size — which never applied, because a
  descendant selector (`0-0-1-1`) outranks a single utility class (`0-0-1-0`).
  Those declarations were dead. The registry was the only page title not using
  `.page-heading`, so it was the only one at a genuinely fixed size; its header
  had reproduced the class by hand. All five titles now render identically
  (28.8px narrow, 40px at desktop — the registry was 38px fixed).

Consolidation map: 9/10/11/12 → `tick` 12 · 13 → `dense` 13 · 14/15 → `body` 15 ·
17/18/19 → `lead` 18 · 20/22 → `sub` 22 · 24 → `sub` · 26/28 → `sect` 28 ·
30/32/36/38 → the page-title clamp or `title` 38.

Two sizes remain deliberately outside the scale: `.figure-value` (26px) is a
tabular-numeral treatment for large figures rather than running text, and the
overview hero and metric tiles use their own `clamp()` for fluid display type.
`text-title` and `text-hero` are consequently unused — kept for fixed-size
display work.

### Interface redesign

Dark theme kept. The brief was that it read as machine-made; these were the
specific reasons it did.

- **One typeface, with real character.** Archivo and Public Sans were two similar
  grotesks competing for the same job. Both are gone; **Instrument Sans** carries
  the whole interface, with weight and size doing the work. **Noto Sans
  Devanagari** and **Noto Sans Telugu** are now loaded — the Hindi and Telugu
  interfaces previously fell back to whatever the system happened to have, which
  on a trilingual government product is not a detail.
- **Labels stopped shouting.** Every label on every page was uppercase monospace
  with .12em tracking — 133 `font-mono` uses, 59 `uppercase`, 67 `tracking-*`.
  Done once it is a nice detail; done everywhere it is a tic, and it was the
  single strongest tell. Labels are now sentence case in the interface font at a
  medium weight. **Zero uppercase elements render anywhere in the app.**
- **Monospace now means something.** It survives on 9 call sites: coordinates,
  registry IDs, zero-padded row numbers, water-quality readings and the Cr(VI)
  annotation — values you compare character by character. Not labels.
- **Decorative icons removed.** The four headline metrics each carried a tinted
  rounded icon chip; a factory glyph next to a facility count says nothing the
  label didn't. Four tinted chips in a row is the most recognisable shape in
  generated dashboards. Navigation and action icons stay — those do a job.
- **The marketing hero became a header.** A pill badge, a 3.7rem headline, two
  call-to-action buttons and a glowing blob. Nobody opening this needs
  converting; they need orienting. It now states what the register is, how large,
  how current, and where the two entry points are.
- **Double labels removed.** Every section carried an eyebrow restating the
  heading beneath it. Six of those are gone; five headings that were styled *as*
  tiny labels were promoted to actual headings.
- **Elevation calmed.** Every panel floated on a 36px shadow, so nothing read as
  grouped. Now a defined edge and a 2px shadow. The register lost its zebra
  striping — zebra plus rules plus hover is three systems doing one job.
- **`src/theme/fonts.js` added.** Charts and inline SVG set `fontFamily` in JS,
  outside Tailwind's reach, so they kept pointing at Archivo and Public Sans
  after those stopped loading and silently fell back. Both now import the stack.
  Two stale `'Public Sans'` rules in `index.css` were caught the same way.

Verified across all eight routes at 1440px: no console errors, no overflow, all
four fonts loading, and the EN / HI / TE switch rendering each script correctly.

Known gaps — the unwired `riskScore.js`, `ComparePage` bypassing
`industryStore`, the opaquely named `new_industries_delta.json`, and the
hand-entered pollution constants — are listed in `README.md` and were
deliberately left untouched.

---

## Previous — vanilla multi-page version (superseded)

Kept for history. The files below were replaced by the React application.

The monolithic `Godavari_Atlas_FINAL.html` was split into a multi-page site with
no front-end framework. Hardcoded data structures were extracted into `data/`,
separating spatial geometry (`rivers.js`, `pollution.js`) from categorical
records (`factories.js`, `stps.js`, `dams.js`, `ghats.js`). A shared header in
`common.js` injected navigation. Theming used Navy Blue (`#003366`), white and
Gold (`#c9a227`) over a dark CartoDB map underlay.

Pages: `index.html` (dashboard), `factories.html` (filterable table + CSV
export), `factory-detail.html` (per-industry template with a 10 km vulnerability
radius mini-map), `pollution.html` (rankings, critical-zone map, Chart.js
distributions), `about.html` (provenance).

Facility records were enriched with `address`, `owner`, `coordinates` (with
`exact` vs `centroid` accuracy notation), `regulatory` status and `contact`
fields, sourced from public registries, MoEF&CC dossiers and MPCB/TSPCB
databases. Anything without a public trace was marked **"To be verified"**.
