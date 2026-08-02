/**
 * Design system: Atlas der Bruchlinien.
 * The map acts as an editorial evidence canvas: warm, muted, and precise.
 * Vermilion marks conflict centres; solid routes are documented, dashed routes contested.
 */

import { useCallback, useEffect, useRef } from "react";
import { MapView } from "@/components/Map";
import type { Conflict, SupportRelation } from "@/lib/atlas-data";

type GeoMapProps = {
  conflicts: Conflict[];
  selectedConflict: Conflict;
  onSelectConflict: (id: string) => void;
};

type OverlayStore = {
  circles: google.maps.Circle[];
  lines: google.maps.Polyline[];
  markers: google.maps.marker.AdvancedMarkerElement[];
};

const mapStyle: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#e8e3d6" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#2c3b46" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#eee9de" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#b9b7ae" }, { weight: 0.7 }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#d7ddd5" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#d9d5c9" }] },
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#f0ebe0" }] },
  { featureType: "road", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#aebfc0" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4b6266" }] },
];

function lineColor(relation: SupportRelation) {
  if (relation.evidence === "Umstritten") return "#b38a45";
  if (relation.mode.toLowerCase().includes("diplom")) return "#1c7880";
  return "#ac2e28";
}

export function GeoMap({ conflicts, selectedConflict, onSelectConflict }: GeoMapProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const overlaysRef = useRef<OverlayStore>({ circles: [], lines: [], markers: [] });

  const clearOverlays = useCallback(() => {
    overlaysRef.current.circles.forEach((circle) => circle.setMap(null));
    overlaysRef.current.lines.forEach((line) => line.setMap(null));
    overlaysRef.current.markers.forEach((marker) => (marker.map = null));
    overlaysRef.current = { circles: [], lines: [], markers: [] };
  }, []);

  const drawMapLayer = useCallback(() => {
    const map = mapRef.current;
    if (!map || !window.google?.maps) return;

    clearOverlays();
    map.setOptions({
      styles: mapStyle,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      gestureHandling: "greedy",
      minZoom: 2,
      maxZoom: 7,
    });

    conflicts.forEach((conflict) => {
      const selected = conflict.id === selectedConflict.id;
      const ring = new window.google.maps.Circle({
        map,
        center: conflict.coordinates,
        radius: 130000 + conflict.intensity * 25000,
        strokeColor: selected ? "#8f1d19" : "#ac2e28",
        strokeOpacity: selected ? 0.92 : 0.46,
        strokeWeight: selected ? 2.4 : 1.2,
        fillColor: "#c23b31",
        fillOpacity: selected ? 0.16 : 0.08,
        clickable: true,
        zIndex: selected ? 5 : 2,
      });
      ring.addListener("click", () => onSelectConflict(conflict.id));
      overlaysRef.current.circles.push(ring);

      const markerContent = document.createElement("button");
      markerContent.type = "button";
      markerContent.className = `map-marker ${selected ? "map-marker--selected" : ""}`;
      markerContent.setAttribute("aria-label", `${conflict.title} öffnen`);
      markerContent.innerHTML = `<span>${conflict.index}</span>`;
      markerContent.addEventListener("click", () => onSelectConflict(conflict.id));

      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        map,
        position: conflict.coordinates,
        title: conflict.title,
        content: markerContent,
        zIndex: selected ? 7 : 3,
      });
      overlaysRef.current.markers.push(marker);
    });

    selectedConflict.relations.forEach((relation) => {
      const isContested = relation.evidence === "Umstritten";
      const line = new window.google.maps.Polyline({
        map,
        path: [relation.from, relation.to],
        geodesic: true,
        strokeColor: lineColor(relation),
        strokeOpacity: isContested ? 0 : 0.86,
        strokeWeight: 2.2,
        icons: isContested
          ? [
              {
                icon: { path: "M 0,-1 0,1", strokeOpacity: 0.9, strokeColor: lineColor(relation), scale: 3 },
                offset: "0",
                repeat: "13px",
              },
            ]
          : [
              {
                icon: { path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW, scale: 3.6, strokeColor: lineColor(relation), fillColor: lineColor(relation), fillOpacity: 1 },
                offset: "100%",
              },
            ],
        zIndex: 4,
      });
      overlaysRef.current.lines.push(line);
    });
  }, [clearOverlays, conflicts, onSelectConflict, selectedConflict]);

  useEffect(() => {
    drawMapLayer();
    if (mapRef.current) {
      mapRef.current.panTo(selectedConflict.coordinates);
      mapRef.current.setZoom(3.4);
    }
  }, [drawMapLayer, selectedConflict.coordinates]);

  useEffect(() => () => clearOverlays(), [clearOverlays]);

  return (
    <div className="map-shell" aria-label="Interaktive Weltkarte der Konfliktsysteme">
      <div className="map-graticule" aria-hidden="true" />
      <MapView
        className="world-map"
        initialCenter={{ lat: 25, lng: 16 }}
        initialZoom={2.4}
        onMapReady={(map) => {
          mapRef.current = map;
          drawMapLayer();
        }}
      />
      <div className="map-key" aria-label="Kartenlegende">
        <div><span className="legend-dot legend-dot--vermilion" />Konfliktzentrum</div>
        <div><span className="legend-line legend-line--solid" />dokumentierte Unterstützung</div>
        <div><span className="legend-line legend-line--dash" />umstrittene Beziehung</div>
      </div>
    </div>
  );
}
