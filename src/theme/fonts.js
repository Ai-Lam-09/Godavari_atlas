/**
 * Font stacks for consumers that cannot use a CSS class.
 *
 * Charts (recharts wants a `fontFamily` in a style object) and inline SVG
 * (`<text fontFamily="…">`) both sit outside Tailwind's reach. When the
 * interface moved from Archivo + Public Sans to Instrument Sans, those call
 * sites kept pointing at fonts the page no longer loads and silently fell back
 * to whatever the system had. Import from here instead of typing a family name.
 *
 * Keep in step with `fontFamily` in tailwind.config.js and the `body` rule in
 * index.css.
 */

export const SANS = "'Instrument Sans', 'Noto Sans Devanagari', 'Noto Sans Telugu', ui-sans-serif, system-ui, sans-serif";

/** Coordinates, record IDs and scientific notation only — never labels. */
export const MONO = "'IBM Plex Mono', ui-monospace, monospace";

export default { SANS, MONO };
