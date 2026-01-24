import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Create custom icons using Lucide React
const createEmojiIcon = (emoji) => {
    return L.divIcon({
        html: `<div style="font-size: 2rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3))">${emoji}</div>`,
        className: 'custom-emoji-pin',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
};

const receiverIcon = createEmojiIcon('🏠'); // House
const donorIcon = createEmojiIcon('🍲'); // Food Pot
const volunteerIcon = createEmojiIcon('🛵'); // Scooter

const userIcon = L.divIcon({
    html: renderToStaticMarkup(
        <div style={{
            background: '#3b82f6',
            padding: '8px',
            borderRadius: '50%',
            border: '3px solid white',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
        }}>
            <Navigation size={20} fill="white" />
        </div>
    ),
    className: 'user-pin',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
});

// Helper component to handle map center updates
const RecenterMap = ({ lat, lng }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo([lat, lng], 14, { duration: 2 });
    }, [lat, lng, map]);
    return null;
};

const MapComponent = ({ markers, userLocation, onMarkerClick }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'receiver': return receiverIcon;
            case 'donor': return donorIcon;
            case 'volunteer': return volunteerIcon;
            default: return receiverIcon;
        }
    };

    return (
        <MapContainer
            center={[userLocation.lat, userLocation.lng]}
            zoom={14}
            style={{ height: "100%", width: "100%", borderRadius: "var(--radius-lg)" }}
            zoomControl={false}
        >
            <TileLayer
                url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
            />

            <RecenterMap lat={userLocation.lat} lng={userLocation.lng} />

            {/* Floating Locate Me Button */}
            <div style={{ position: 'absolute', bottom: '20px', right: '20px', zIndex: 1000 }}>
                <button
                    onClick={() => {
                        const map = document.querySelector('.leaflet-container')?._leaflet_map;
                        if (map) map.flyTo([userLocation.lat, userLocation.lng], 15);
                    }}
                    className="btn btn-primary"
                    style={{
                        borderRadius: '50%',
                        width: '50px',
                        height: '50px',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                    }}
                    title="Locate Me"
                >
                    <Navigation size={24} />
                </button>
            </div>

            {/* User Location */}
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
                <Popup>You are here</Popup>
            </Marker>
            <Circle
                center={[userLocation.lat, userLocation.lng]}
                radius={2000}
                pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.1 }}
            />

            {/* Markers */}
            {markers.map(marker => (
                <Marker
                    key={marker.id}
                    position={[marker.lat, marker.lng]}
                    icon={getIcon(marker.markerType)}
                    eventHandlers={{
                        click: () => onMarkerClick && onMarkerClick(marker)
                    }}
                >
                    <Popup>
                        <strong style={{ color: marker.markerType === 'receiver' ? '#10b981' : marker.markerType === 'donor' ? '#f97316' : '#3b82f6' }}>
                            {marker.name}
                        </strong> <br />
                        <span className="text-xs text-muted" style={{ textTransform: 'capitalize' }}>{marker.markerType}</span><br />
                        {marker.markerType === 'receiver' && marker.need && `Needs: ${marker.need}`}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};

export default MapComponent;
