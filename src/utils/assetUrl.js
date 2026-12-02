/**
 * Build a URL for a file served from `public/`.
 *
 * The app fetches its data at runtime with absolute paths like
 * `/data/geo/rivers.json`. That works when the site is served from a domain
 * root, and breaks the moment it is served from a subpath — which is exactly
 * what GitHub Pages does (`/Godavari_atlas/`). The leading slash would resolve
 * to `example.com/data/...` instead of `example.com/Godavari_atlas/data/...`.
 *
 * `import.meta.env.BASE_URL` is whatever `base` is set to in vite.config.js, and
 * always ends in a slash. Route it through here and the same build works at a
 * domain root (Netlify, nginx) and under a subpath (Pages).
 *
 *   asset('data/geo/rivers.json')  ->  '/data/geo/rivers.json'
 *                                  or  '/Godavari_atlas/data/geo/rivers.json'
 */
export function asset(path) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
}

export default asset;
