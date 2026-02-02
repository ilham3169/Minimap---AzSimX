import { useState } from "react";
import MiniMap from "./MiniMap";

function parseLatLng(text) {
  // Accept: "40.4 49.8" OR "40.4,49.8" OR "40.4 , 49.8"
  const cleaned = text.trim().replace(/,/g, " ");
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length < 2) return null;

  const lat = Number(parts[0]);
  const lng = Number(parts[1]);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

  return [lat, lng];
}

export default function App() {
  const [zoom, setZoom] = useState(10);
  const [input, setInput] = useState("40.4093 49.8671"); // default: Baku
  const [target, setTarget] = useState([40.4093, 49.8671]);
  const [error, setError] = useState("");

  function onGo() {
    const parsed = parseLatLng(input);
    if (!parsed) {
      setError("Invalid format. Example: 40.4093 49.8671");
      return;
    }
    setError("");
    setTarget(parsed);
  }

  return (
    <div style={{ height: "100vh", position: "relative", background: "#111" }}>
      {/* Mini control panel (drawer-like) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 24,
          transform: "translateX(-50%)",
          width: 360,
          padding: 12,
          borderRadius: 16,
          background: "rgba(0,0,0,0.65)",
          border: "1px solid rgba(0,255,204,0.35)",
          boxShadow: "0 0 18px rgba(0,255,204,0.25)",
          zIndex: 1000,
          color: "#eaeaea",
          backdropFilter: "blur(6px)",
        }}
      >
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="lat lon (e.g., 40.4093 49.8671)"
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.18)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              outline: "none",
            }}
          />
          <button
            onClick={onGo}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid rgba(0,255,204,0.5)",
              background: "rgba(0,255,204,0.12)",
              color: "white",
              cursor: "pointer",
            }}
          >
            Find
          </button>
        </div>

        {error ? (
          <div style={{ color: "#ff8f8f", fontSize: 13, marginBottom: 10 }}>
            {error}
          </div>
        ) : null}

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 13, opacity: 0.9 }}>Zoom</div>
          <input
            type="range"
            min={6}
            max={20}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            style={{ flex: 1 }}
          />
          <div style={{ width: 28, textAlign: "right", fontSize: 13 }}>
            {zoom}
          </div>
        </div>
      </div>

      {/* Minimap */}
      <MiniMap target={target} zoom={zoom} />
    </div>
  );
}
