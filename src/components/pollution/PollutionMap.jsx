import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Tooltip, Polyline, CircleMarker } from 'react-leaflet';
import { MAP, PLATE } from '../../theme/palette';
import { POLS, POL_FLOWS } from '../../data/pollution';
import { asset } from '../../utils/assetUrl';

export default function PollutionMap() {
    const [stretchData, setStretchData] = useState(null);

    useEffect(() => {
        fetch(asset('data/pollution_stretch.geojson'))
            .then(res => res.json())
            .then(data => setStretchData(data))
            .catch(err => console.error("Error loading pollution stretch:", err));
    }, []);

    return (
        <div className="plate-frame relative z-0 h-[320px] w-full overflow-hidden sm:h-[420px]">
            <MapContainer
                center={[18.5, 79.5]}
                zoom={5.5}
                style={{ height: '100%', width: '100%', background: PLATE.DEFAULT }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
                    attribution="&copy; Esri &mdash; World Dark Gray Base"
                    maxNativeZoom={16}
                    maxZoom={19}
                />
                
                {/* Pollution Hotspot Circles */}
                {POLS.map((p, i) => (
                    <Circle
                        key={`circle-${i}`}
                        center={[p.lat, p.lng]}
                        radius={p.r * 1.5}
                        color={p.col}
                        fillColor={p.col}
                        fillOpacity={0.5}
                        weight={2}
                        className="animate-pulse"
                    >
                        <Tooltip direction="top" className="bg-sheet-raised text-ink border-sheet-rule2">
                            {p.label} ({p.year})
                        </Tooltip>
                    </Circle>
                ))}

                {/* Animated Pollution Flows (Arrows) */}
                {POL_FLOWS && POL_FLOWS.map((flow, i) => (
                    <Polyline 
                        key={`flow-${i}`} 
                        positions={flow.pts} 
                        color={flow.col} 
                        weight={3} 
                        dashArray={flow.dash || "10 10"} 
                        className="animated-flow"
                    >
                        <Tooltip direction="top" className="bg-sheet-raised text-ink border-sheet-rule2">
                            {flow.name}
                        </Tooltip>
                    </Polyline>
                ))}

                {/* Newly Added Stretch GeoJSON Points */}
                {stretchData && stretchData.features.map((feat, i) => {
                    const coords = feat.geometry.coordinates;
                    const props = feat.properties;
                    return (
                        <CircleMarker
                            key={`stretch-${i}`}
                            center={[coords[1], coords[0]]}
                            radius={4}
                            color="#fff"
                            fillColor={MAP.monitor}
                            fillOpacity={1}
                            weight={1}
                        >
                            <Tooltip direction="top" className="bg-sheet-raised text-ink border-sheet-rule2">
                                <strong>{props['sampling stations']}</strong><br/>
                                pH: {props.pH} | BOD: {props.BOD} | DO: {props.DO}
                            </Tooltip>
                        </CircleMarker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
