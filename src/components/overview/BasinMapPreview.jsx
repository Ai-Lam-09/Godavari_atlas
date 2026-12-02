import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers3, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MAP, ACCENT, INK } from '../../theme/palette';
import { asset } from '../../utils/assetUrl';

const WIDTH = 760;
const HEIGHT = 390;
const BOUNDS = { west: 73.1, east: 83.4, south: 15.7, north: 22.4 };

function project([longitude, latitude]) {
    return [
        ((longitude - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * WIDTH,
        ((BOUNDS.north - latitude) / (BOUNDS.north - BOUNDS.south)) * HEIGHT,
    ];
}

function ringPath(ring) {
    return ring.map((point, index) => {
        const [x, y] = project(point);
        return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ') + ' Z';
}

function geometryPaths(geometry) {
    if (!geometry) return [];
    if (geometry.type === 'Polygon') return (geometry.coordinates || []).map(ringPath);
    if (geometry.type === 'MultiPolygon') return (geometry.coordinates || []).flatMap(polygon => polygon.map(ringPath));
    return [];
}

function linePaths(geometry) {
    if (!geometry) return [];
    const lines = geometry.type === 'LineString' ? [geometry.coordinates]
        : geometry.type === 'MultiLineString' ? geometry.coordinates : [];
    return lines.map(line => line.map((point, index) => {
        const [x, y] = project(point);
        return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' '));
}

export default function BasinMapPreview() {
    const [geometry, setGeometry] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let active = true;
        Promise.all([
            fetch(asset('data/geo/subbasins.json')).then(response => {
                if (!response.ok) throw new Error('Sub-basin data unavailable');
                return response.json();
            }),
            fetch(asset('data/geo/rivers.json')).then(response => {
                if (!response.ok) throw new Error('River data unavailable');
                return response.json();
            }),
        ]).then(([subbasins, rivers]) => {
            if (active) setGeometry({ subbasins: subbasins.features || [], rivers: rivers.features || [] });
        }).catch(() => {
            if (active) setFailed(true);
        });
        return () => { active = false; };
    }, []);

    return (
        <section className="neatline flex min-h-[390px] flex-col overflow-hidden" aria-labelledby="basin-map-title">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sheet-rule px-5 py-4 sm:px-6">
                <div>
                    <h3 id="basin-map-title" className="mt-1 font-display text-lead font-semibold text-ink">Godavari basin network</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-sheet-rule2 bg-sheet-sunk px-2.5 py-1.5 text-tick text-ink-muted font-medium">
                    <Layers3 size={12} /> Basin &amp; rivers
                </span>
            </div>

            <div className="relative flex min-h-[270px] flex-1 items-center justify-center overflow-hidden bg-plate px-4 py-3">
                <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(74,111,151,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(74,111,151,.14) 1px,transparent 1px)', backgroundSize: '36px 36px' }} />
                {geometry ? (
                    <svg className="relative h-full max-h-[350px] w-full" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Overview of the Godavari basin sub-basins and river network">
                        <defs>
                            <linearGradient id="basinFill" x1="0" x2="1" y1="0" y2="1">
                                <stop offset="0%" stopColor={MAP.riverMain} stopOpacity=".22" />
                                <stop offset="100%" stopColor={MAP.subbasinFill} stopOpacity=".08" />
                            </linearGradient>
                        </defs>
                        {geometry.subbasins.flatMap((feature, featureIndex) => geometryPaths(feature.geometry).map((d, pathIndex) => (
                            <path key={`basin-${feature.id || featureIndex}-${pathIndex}`} d={d} fill="url(#basinFill)" stroke={MAP.subbasinLine} strokeWidth=".85" strokeOpacity=".66" />
                        )))}
                        {geometry.rivers.flatMap((feature, featureIndex) => linePaths(feature.geometry).map((d, pathIndex) => {
                            const isMainstem = String(feature.properties?.name || '').toLowerCase() === 'godavari';
                            return <path key={`river-${feature.id || featureIndex}-${pathIndex}`} d={d} fill="none" stroke={isMainstem ? ACCENT.water : MAP.riverMajor} strokeWidth={isMainstem ? '2.8' : '1.2'} strokeOpacity={isMainstem ? '.95' : '.68'} strokeLinecap="round" strokeLinejoin="round"  />;
                        }))}
                        <g className="" fill={INK.body} fontSize="12" letterSpacing="1.5">
                            <text x="64" y="58">Upper basin</text>
                            <text x="340" y="202">Middle basin</text>
                            <text x="555" y="340">Lower basin</text>
                        </g>
                    </svg>
                ) : (
                    <div className="relative flex flex-col items-center gap-3 text-center" aria-live="polite">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint text-water"><Map size={19} /></span>
                        <p className="text-tick text-ink-muted">{failed ? 'Basin preview unavailable' : 'Loading basin geometry…'}</p>
                    </div>
                )}
                <span className="absolute bottom-3 left-4 text-tick text-ink-faint font-medium">Spatial overview · not to scale</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sheet-rule px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-4 text-tick text-ink-muted">
                    <span className="inline-flex items-center gap-2"><span className="h-0.5 w-4 bg-water" /> Godavari main stem</span>
                    <span className="inline-flex items-center gap-2"><span className="h-0.5 w-4" style={{ background: MAP.riverMajor }} /> Tributaries</span>
                </div>
                <Link to="/map" className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-tick font-semibold text-white transition-colors hover:bg-accent-hover">
                    Open interactive map <ArrowUpRight size={14} />
                </Link>
            </div>
        </section>
    );
}
