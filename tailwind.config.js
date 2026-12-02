import { CATEGORY, SURFACE, INK, PLATE, ACCENT } from './src/theme/palette.js';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        // THE scale — not an addition to Tailwind's defaults but a replacement
        // for them, so there is exactly one set of sizes in the codebase.
        //
        // `tick` and `dense` carry size only. They label and tabulate, and their
        // call sites set tracking and leading explicitly and variously; bundling
        // metrics into the token silently fought those utilities.
        //
        // The display steps keep their optical tightening, which is the whole
        // reason to tie metrics to size at the top end.
        fontSize: {
            'tick':  ['12px'],
            'dense': ['13px'],
            'body':  ['15px', { lineHeight: '1.62' }],
            'lead':  ['18px', { lineHeight: '1.55' }],
            'sub':   ['22px', { lineHeight: '1.25' }],
            'sect':  ['28px', { lineHeight: '1.18', letterSpacing: '-0.012em' }],
            'title': ['38px', { lineHeight: '1.1',  letterSpacing: '-0.018em' }],
            'hero':  ['52px', { lineHeight: '1.04', letterSpacing: '-0.022em' }],
        },
        extend: {
            colors: {
                // Generated from src/theme/palette.js — the single source of
                // truth for colour. Add a value there, not here.

                // Dashboard surfaces
                sheet: {
                    DEFAULT: SURFACE.sheet,
                    sunk:    SURFACE.sunk,
                    raised:  SURFACE.rise,
                    rise:    SURFACE.rise,
                    rule:    SURFACE.rule,
                    rule2:   SURFACE.rule2,
                },

                // Text
                ink: INK,

                // The dark instrument inset into the sheet.
                // `raised` and `rise` are aliases; both spellings are in use.
                plate: {
                    DEFAULT: PLATE.DEFAULT,
                    raised:  PLATE.rise,
                    rise:    PLATE.rise,
                    rule:    PLATE.rule,
                    ink:     PLATE.ink,
                    muted:   PLATE.muted,
                },

                // Interface accent — chrome only, never data
                accent: ACCENT,

                // CPCB register: category encoding, nothing else
                cat: {
                    red:    CATEGORY.Red,
                    orange: CATEGORY.Orange,
                    green:  CATEGORY.Green,
                    blue:   CATEGORY.Blue,
                    white:  CATEGORY.White,
                },
            },

            fontFamily: {
                // One family across the interface. Archivo and Public Sans were two
                // similar grotesks fighting each other for the same job.
                display: ['"Instrument Sans"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                body:    ['"Instrument Sans"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                // Reserved for coordinates and record IDs — values you compare
                // character by character. Not for labels.
                mono:    ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },


            borderRadius: {
                none: '0',
                DEFAULT: '8px',
                sm: '6px',
                md: '10px',
                lg: '14px',
                full: '9999px',
            },

            boxShadow: {
                sheet: '0 1px 0 rgba(255,255,255,.025)',
                lift:  '0 12px 30px rgba(0,0,0,.28)',
                plate: '0 8px 28px rgba(0,0,0,.42)',
            },

            transitionDuration: { DEFAULT: '120ms' },
        },
    },
    plugins: [],
}
