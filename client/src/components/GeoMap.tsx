/**
 * Design system: Atlas der Bruchlinien.
 * A self-contained cartographic SVG avoids external map-tile dependencies while
 * preserving interactive conflict selection and evidence-coded support routes.
 */

import type { Conflict } from "@/lib/atlas-data";

type GeoMapProps = {
  conflicts: Conflict[];
  selectedConflict: Conflict;
  onSelectConflict: (id: string) => void;
};

const projection = (point: { lat: number; lng: number }) => ({
  x: ((point.lng + 180) / 360) * 1000,
  y: ((82 - point.lat) / 142) * 480,
});

function StaticWorldMap({ conflicts, selectedConflict, onSelectConflict }: GeoMapProps) {
  const selectedRelations = selectedConflict.relations;

  return (
    <svg className="static-world-map" viewBox="0 0 1000 480" role="img" aria-label="Abstrahierte Weltkarte der Konfliktsysteme">
      <defs>
        <pattern id="map-grid" width="100" height="80" patternUnits="userSpaceOnUse">
          <path d="M 100 0 L 0 0 0 80" fill="none" stroke="#395964" strokeWidth="0.75" opacity="0.42" />
        </pattern>
        <filter id="marker-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="1000" height="480" fill="#dfe3da" />
      <rect width="1000" height="480" fill="url(#map-grid)" />
      <g className="static-world-map__land">
        <path d="M72 89 L125 65 188 72 221 109 209 145 174 165 155 202 123 185 110 144 83 128 Z" />
        <path d="M206 201 L238 220 254 274 244 339 220 409 192 378 183 324 194 278 Z" />
        <path d="M388 93 L430 71 484 84 519 111 508 142 471 155 449 192 421 176 405 141 Z" />
        <path d="M451 191 L490 211 516 260 506 324 476 378 446 333 430 277 Z" />
        <path d="M511 84 L570 62 640 76 690 108 737 117 746 151 711 173 672 164 634 185 598 167 565 172 539 146 Z" />
        <path d="M569 177 L624 185 649 227 636 271 607 298 574 265 554 222 Z" />
        <path d="M673 178 L729 172 787 193 835 222 823 256 781 265 740 246 702 229 Z" />
        <path d="M778 321 L835 307 873 329 859 367 813 378 775 354 Z" />
        <path d="M286 341 L330 330 351 351 338 382 300 379 Z" />
      </g>
      <g className="static-world-map__graticule-labels">
        <text x="18" y="23">80°N</text><text x="480" y="465">0°</text><text x="934" y="465">180°E</text>
        <text x="272" y="20">90°W</text><text x="745" y="20">90°E</text>
      </g>
      <g className="static-world-map__routes">
        {selectedRelations.map((relation) => {
          const start = projection(relation.from);
          const end = projection(relation.to);
          const midX = (start.x + end.x) / 2;
          const midY = Math.min(start.y, end.y) - Math.max(16, Math.abs(end.x - start.x) * 0.16);
          return <path key={`${relation.provider}-${relation.recipient}`} d={`M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`} className={`static-map-route static-map-route--${relation.evidence.toLowerCase().replace(" ", "-")}`} />;
        })}
      </g>
      <g className="static-world-map__markers">
        {conflicts.map((conflict) => {
          const point = projection(conflict.coordinates);
          const selected = conflict.id === selectedConflict.id;
          return (
            <g key={conflict.id} className={`static-map-marker ${selected ? "is-selected" : ""}`} transform={`translate(${point.x} ${point.y})`} onClick={() => onSelectConflict(conflict.id)} role="button" aria-label={`${conflict.title} öffnen`} tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelectConflict(conflict.id); }}>
              <circle r={selected ? 17 : 12} className="static-map-marker__halo" />
              <circle r={selected ? 10 : 7} className="static-map-marker__dot" filter={selected ? "url(#marker-glow)" : undefined} />
              {selected && <text y="-23" className="static-map-marker__label">{conflict.index} · {conflict.shortTitle}</text>}
            </g>
          );
        })}
      </g>
      <g className="static-world-map__annotations">
        <path d="M517 205 h-55" /><text x="405" y="202">UNTERSTÜTZUNGSLINIEN</text>
        <path d="M778 279 h78" /><text x="862" y="282">KONFLIKTZENTREN</text>
      </g>
    </svg>
  );
}

export function GeoMap(props: GeoMapProps) {
  return (
    <div className="map-shell" aria-label="Interaktive Weltkarte der Konfliktsysteme">
      <div className="map-graticule" aria-hidden="true" />
      <StaticWorldMap {...props} />
      <div className="mobile-map-stamp" aria-hidden="true">
        <span className="mobile-land mobile-land--americas" />
        <span className="mobile-land mobile-land--europe" />
        <span className="mobile-land mobile-land--africa" />
        <span className="mobile-land mobile-land--asia" />
        <span className="mobile-land mobile-land--oceania" />
        <i className="mobile-route mobile-route--one" />
        <i className="mobile-route mobile-route--two" />
        <b className="mobile-node mobile-node--one" /><b className="mobile-node mobile-node--two" /><b className="mobile-node mobile-node--three" /><b className="mobile-node mobile-node--four" />
        <small>WELTANSICHT · BRUCHLINIEN</small>
      </div>
      <div className="map-key" aria-label="Kartenlegende">
        <div><span className="legend-dot legend-dot--vermilion" />Konfliktzentrum</div>
        <div><span className="legend-line legend-line--solid" />dokumentierte Unterstützung</div>
        <div><span className="legend-line legend-line--dash" />umstrittene Beziehung</div>
      </div>
    </div>
  );
}
