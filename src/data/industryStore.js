import { asset } from '../utils/assetUrl';

/**
 * Single source for the industry dataset.
 *
 * Every consumer (map, registry, report builder, facility detail, assistant)
 * awaits the SAME promise, so the ~33 MB of state JSON is fetched once per
 * session instead of once per page mount.
 */

const DATA_SOURCES = [
    'data/industries/telangana_industries.json',
    'data/industries/maharashtra_industries.json',
    'data/industries/odisha_industries.json',
    'data/industries/madhya_pradesh_industries.json',
    'data/industries/karnataka_industries.json',
    'data/industries/puducherry_yanam_industries.json',
    'data/industries/new_industries_delta.json',
];

const AP_GEOJSON_SOURCE = 'data/industries/godavari_industries.json';

let pending = null;

function mapApFeatures(geojson) {
    return geojson.features.map((f, i) => ({
        id: `AP-${i}`,
        name: f.properties.name,
        state: 'Andhra Pradesh',
        district: 'Unknown',
        category: f.properties.category
            ? f.properties.category.charAt(0).toUpperCase() + f.properties.category.slice(1).toLowerCase()
            : 'Unclassified',
        lat: f.geometry.coordinates[1],
        lon: f.geometry.coordinates[0],
        address: f.properties.address,
        industry_type: f.properties.type,
    }));
}

/**
 * Points that share a coordinate to three decimals are nudged apart so giant
 * clusters split when zoomed rather than stacking into one unreadable marker.
 */
function jitterCollisions(records) {
    const seen = new Map();
    records.forEach(f => {
        const key = `${f.lat.toFixed(3)},${f.lng.toFixed(3)}`;
        const count = seen.get(key) || 0;
        if (count > 0) {
            const radius = 0.002 + Math.random() * Math.min(0.08, count * 0.00015);
            const angle = Math.random() * 2 * Math.PI;
            f.lat += Math.sin(angle) * radius;
            f.lng += Math.cos(angle) * radius;
        }
        seen.set(key, count + 1);
    });
    return records;
}

async function fetchAll() {
    const [apRes, ...regionResponses] = await Promise.all([
        fetch(asset(AP_GEOJSON_SOURCE)),
        ...DATA_SOURCES.map(file => fetch(asset(file))),
    ]);

    const regionArrays = await Promise.all(
        regionResponses.map(async (res, i) => {
            if (!res.ok) throw new Error(`Failed to load ${DATA_SOURCES[i]}`);
            return res.json();
        })
    );

    const allData = regionArrays.flat();

    if (apRes.ok) {
        allData.push(...mapApFeatures(await apRes.json()));
    }

    const mapped = allData
        .filter(d => d.category !== 'Unclassified' && d.category !== 'unclassified')
        .map(d => ({
            ...d,
            type: 'ind',
            lat: d.lat ? parseFloat(d.lat) : null,
            lng: d.lon ? parseFloat(d.lon) : null,
        }))
        .filter(f => f.lat !== null && f.lng !== null && !isNaN(f.lat) && !isNaN(f.lng));

    const records = jitterCollisions(mapped);

    // Read by the offline assistant, and by the compare page when a facility
    // is opened from a shared link rather than the compare tray.
    window.__GODAVARI_ATLAS_DATA__ = records;

    return records;
}

/** Resolves to the full mapped dataset. Safe to call from anywhere, any number of times. */
export function loadIndustries() {
    if (!pending) {
        pending = fetchAll().catch(err => {
            pending = null;   // let a later mount retry rather than caching the failure
            throw err;
        });
    }
    return pending;
}

/** Synchronous peek — returns null until the dataset has resolved at least once. */
export function peekIndustries() {
    return Array.isArray(window.__GODAVARI_ATLAS_DATA__) ? window.__GODAVARI_ATLAS_DATA__ : null;
}
