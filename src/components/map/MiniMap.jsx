import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { CATEGORY, MAP } from '../../theme/palette';

function FlyToUpdater({ lat, lng }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo([lat, lng], 12);
    }, [lat, lng, map]);
    return null;
}

export default function MiniMap({ lat, lng }) {
    const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color:${MAP.monitor}; width:16px; height:16px; border-radius:50%; border:2px solid white;"></div>`,
        iconSize: [20, 20]
    });

    return (
        <div className="plate-frame relative z-0 h-[260px] w-full overflow-hidden sm:h-[300px]">
            <MapContainer
                center={[lat, lng]}
                zoom={12}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <FlyToUpdater lat={lat} lng={lng} />

                <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    attribution="&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
                />

                <Marker position={[lat, lng]} icon={icon} />

                <Circle
                    center={[lat, lng]}
                    radius={10000}
                    color={CATEGORY.Red}
                    weight={2}
                    dashArray="5 5"
                    fillColor="transparent"
                />
            </MapContainer>
        </div>
    );
}
