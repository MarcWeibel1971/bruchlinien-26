/**
 * Design system: Atlas der Bruchlinien.
 * Swiss editorial cartography: Natural Earth country geometry, analytical zones,
 * evidence-coded support lines, waterways and deliberately limited labels.
 */

import type { Conflict } from "@/lib/atlas-data";
import {
  DEFAULT_LAYERS,
  HIGHLIGHT_COUNTRIES,
  labelsForConflict,
  waterwaysForConflict,
  zoneForConflict,
  type GeoPoint,
  type LayerVisibility,
} from "@/lib/atlas-map-layers";
import { Eye, EyeOff, Landmark, MapPinned, Route, ShipWheel } from "lucide-react";
import { geoGraticule10, geoInterpolate, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import { useMemo, useState } from "react";
import countriesTopology from "world-atlas/countries-110m.json";

type GeoMapProps = {
  conflicts: Conflict[];
  selectedConflict: Conflict;
  onSelectConflict: (id: string) => void;
};

type CountryFeature = {
  id?: string | number;
  properties?: { name?: string };
  geometry?: unknown;
};

type LayerKey = keyof LayerVisibility;

const WIDTH = 1000;
const HEIGHT = 480;
const topology = countriesTopology as unknown as { objects: { countries: unknown } };
const countriesCollection = feature(topology as never, topology.objects.countries as never) as unknown as { features: CountryFeature[] };
const projection = geoNaturalEarth1().fitExtent([[18, 16], [982, 446]], { type: "Sphere" });
const geoPathGenerator = geoPath(projection);
const countryBoundaryPath = geoPathGenerator(mesh(topology as never, topology.objects.countries as never, (a, b) => a !== b) as never) ?? "";
const graticulePath = geoPathGenerator(geoGraticule10()) ?? "";

function pointToLngLat(point: { lat: number; lng: number }): GeoPoint {
  return [point.lng, point.lat];
}

function projectPoint(point: GeoPoint): [number, number] {
  return projection(point) ?? [0, 0];
}

function polygonPath(points: GeoPoint[]) {
  const projected = points.map(projectPoint);
  return `M ${projected.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L ")} Z`;
}

function linePath(points: GeoPoint[]) {
  return geoPathGenerator({ type: "LineString", coordinates: points } as never) ?? "";
}

function greatCirclePath(from: GeoPoint, to: GeoPoint) {
  const interpolator = geoInterpolate(from, to);
  const coordinates = Array.from({ length: 42 }, (_, index) => interpolator(index / 41));
  return linePath(coordinates);
}

function evidenceClass(evidence: string) {
  return evidence.toLowerCase().replaceAll(" ", "-");
}

function hasCountryName(feature: CountryFeature, acceptedNames: string[]) {
  const name = feature.properties?.name ?? "";
  return acceptedNames.includes(name);
}

const LAYER_CONTROLS: Array<{ key: LayerKey; label: string; icon: typeof Landmark }> = [
  { key: "boundaries", label: "Grenzen", icon: Landmark },
  { key: "zones", label: "Zonen", icon: MapPinned },
  { key: "waterways", label: "Seewege", icon: ShipWheel },
  { key: "labels", label: "Orte", icon: Route },
];

export function GeoMap({ conflicts, selectedConflict, onSelectConflict }: GeoMapProps) {
  const [layers, setLayers] = useState<LayerVisibility>(DEFAULT_LAYERS);
  const activeZone = zoneForConflict(selectedConflict.id);
  const activeWaterways = waterwaysForConflict(selectedConflict.id);
  const activeLabels = labelsForConflict(selectedConflict.id);
  const contextCountries = HIGHLIGHT_COUNTRIES[selectedConflict.id] ?? [];

  const relationPaths = useMemo(
    () => selectedConflict.relations.map((relation) => ({
      id: `${relation.provider}-${relation.recipient}`,
      d: greatCirclePath(pointToLngLat(relation.from), pointToLngLat(relation.to)),
      evidence: relation.evidence,
      title: `${relation.provider} → ${relation.recipient}: ${relation.mode}`,
    })),
    [selectedConflict],
  );

  const toggleLayer = (key: LayerKey) => {
    setLayers((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="map-shell map-shell--detailed" aria-label="Interaktive Weltkarte der Konfliktsysteme">
      <svg className="atlas-world-map" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby="world-map-title world-map-desc">
        <title id="world-map-title">BRUCHLINIEN: geopolitische Weltkarte</title>
        <desc id="world-map-desc">Ländergrenzen, Konflikträume, strategische Seewege und Unterstützungsbeziehungen des ausgewählten Konfliktsystems.</desc>
        <defs>
          <pattern id="atlas-grid" width="82" height="58" patternUnits="userSpaceOnUse">
            <path d="M 82 0 L 0 0 0 58" fill="none" stroke="#385b63" strokeWidth="0.58" opacity="0.35" />
          </pattern>
          <pattern id="zone-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(43)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#c23b31" strokeWidth="2" opacity="0.55" />
          </pattern>
          <filter id="focus-marker" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="support-arrow" viewBox="0 0 7 7" refX="6" refY="3.5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="currentColor" />
          </marker>
        </defs>

        <rect className="atlas-world-map__ocean" width={WIDTH} height={HEIGHT} />
        <path className="atlas-world-map__graticule" d={graticulePath} />
        <rect className="atlas-world-map__grid" width={WIDTH} height={HEIGHT} fill="url(#atlas-grid)" />

        <g className={`atlas-world-map__countries ${layers.boundaries ? "is-visible" : "is-muted"}`}>
          {countriesCollection.features.map((country) => {
            const name = country.properties?.name ?? "Unbekannt";
            const d = geoPathGenerator(country.geometry as never) ?? "";
            const isContext = hasCountryName(country, contextCountries);
            return <path key={`${country.id}-${name}`} d={d} className={`atlas-country ${isContext ? "is-context" : ""}`}><title>{name}</title></path>;
          })}
          <path className="atlas-world-map__boundary" d={countryBoundaryPath} />
        </g>

        {layers.zones && activeZone && (
          <g className={`atlas-zone atlas-zone--${activeZone.kind}`}>
            <path d={polygonPath(activeZone.points)} />
            <path className="atlas-zone__hatch" d={polygonPath(activeZone.points)} />
          </g>
        )}

        {layers.waterways && (
          <g className="atlas-waterways">
            {activeWaterways.map((waterway) => {
              const [labelX, labelY] = projectPoint(waterway.labelPoint);
              return (
                <g key={waterway.id} className={`atlas-waterway atlas-waterway--${waterway.kind}`}>
                  <path d={linePath(waterway.points)} />
                  <circle cx={projectPoint(waterway.points[0])[0]} cy={projectPoint(waterway.points[0])[1]} r="2.5" />
                  <text x={labelX} y={labelY}>{waterway.label}</text>
                </g>
              );
            })}
          </g>
        )}

        <g className="atlas-support-routes">
          {relationPaths.map((relation) => <path key={relation.id} d={relation.d} className={`atlas-support-route atlas-support-route--${evidenceClass(relation.evidence)}`} markerEnd="url(#support-arrow)"><title>{relation.title}</title></path>)}
        </g>

        <g className="atlas-conflict-markers">
          {conflicts.map((conflict) => {
            const [x, y] = projectPoint(pointToLngLat(conflict.coordinates));
            const selected = conflict.id === selectedConflict.id;
            return (
              <g key={conflict.id} className={`atlas-conflict-marker ${selected ? "is-selected" : ""}`} transform={`translate(${x} ${y})`} onClick={() => onSelectConflict(conflict.id)} role="button" aria-label={`${conflict.title} öffnen`} tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelectConflict(conflict.id); }}>
                <circle r={selected ? 16 : 10} className="atlas-conflict-marker__halo" />
                <circle r={selected ? 8 : 5.7} className="atlas-conflict-marker__dot" filter={selected ? "url(#focus-marker)" : undefined} />
                {selected && <><text y="-21" className="atlas-conflict-marker__index">{conflict.index}</text><text y="-35" className="atlas-conflict-marker__label">{conflict.shortTitle}</text></>}
              </g>
            );
          })}
        </g>

        {layers.labels && (
          <g className="atlas-map-labels">
            {activeLabels.map((label) => {
              const [x, y] = projectPoint(label.point);
              return <text key={label.id} x={x} y={y} className={`atlas-map-label atlas-map-label--${label.kind}`}>{label.text}</text>;
            })}
            {activeZone && (() => {
              const [x, y] = projectPoint(activeZone.labelPoint);
              return <text x={x} y={y} className="atlas-map-label atlas-map-label--zone">{activeZone.label.toUpperCase()}</text>;
            })()}
          </g>
        )}

        <g className="atlas-coordinates" aria-hidden="true">
          <text x="26" y="32">80°N</text><text x="470" y="465">0°</text><text x="932" y="465">180°E</text>
          <text x="240" y="32">90°W</text><text x="755" y="32">90°E</text>
        </g>
      </svg>

      <img
        className="mobile-atlas-map"
        src="/manus-storage/bruchlinien-detailed-world-map_c96d99dc.svg"
        alt="Detaillierte Weltkarte mit Ländergrenzen, Konfliktzentren und strategischen Unterstützungswegen"
      />

      <div className="map-layer-controls" aria-label="Kartenebenen">
        {LAYER_CONTROLS.map(({ key, label, icon: Icon }) => (
          <button key={key} type="button" className={layers[key] ? "is-active" : ""} onClick={() => toggleLayer(key)} aria-pressed={layers[key]} title={`${label} ${layers[key] ? "ausblenden" : "einblenden"}`}>
            <Icon size={12} />{label}
          </button>
        ))}
      </div>

      <div className="map-key map-key--detailed" aria-label="Kartenlegende">
        <div><span className="legend-dot legend-dot--vermilion" />Konfliktzentrum</div>
        <div><span className="legend-zone" />Konfliktraum</div>
        <div><span className="legend-line legend-line--solid" />gesicherte Unterstützung</div>
        <div><span className="legend-waterway" />strategischer Seeweg</div>
      </div>
      <div className="map-attribution">Grundkarte: Natural Earth · Public Domain</div>
    </div>
  );
}
