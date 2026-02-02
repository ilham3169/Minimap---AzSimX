import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

function MapController({ target, zoom }) {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    map.flyTo(target, zoom, { duration: 1.2 });
  }, [target, zoom, map]);

  return null;
}

export default function MiniMap({ target, zoom }) {
  return (
    <div className="minimap-container">
      <MapContainer
        center={target || [40.4093, 49.8671]}
        zoom={zoom ?? 10}
        minZoom={6}
        maxZoom={20}
        zoomControl={false}
        attributionControl={false}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        keyboard={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url="http://localhost:8080/styles/klokantech-basic/{z}/{x}/{y}.png" />
        <MapController target={target} zoom={zoom} />
      </MapContainer>
    </div>
  );
}
