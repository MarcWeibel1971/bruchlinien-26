import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { geoGraticule10, geoInterpolate, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";

const require = createRequire(import.meta.url);
const topology = require("world-atlas/countries-110m.json");
const WIDTH = 1600;
const HEIGHT = 768;
const projection = geoNaturalEarth1().fitExtent([[28, 24], [1572, 718]], { type: "Sphere" });
const path = geoPath(projection);
const countries = feature(topology, topology.objects.countries).features;
const boundaries = path(mesh(topology, topology.objects.countries, (a, b) => a !== b));
const graticule = path(geoGraticule10());

const conflicts = [
  [31.17, 48.42, "01"], [34.45, 31.46, "02"], [48.7, 32.42, "03"], [48.52, 15.55, "04"],
  [32.56, 15.5, "05"], [29.22, -1.68, "06"], [-2.1, 15.2, "07"], [45.09, 4.86, "08"],
  [96.08, 19.76, "09"], [121, 23.78, "10"], [127.1, 38, "11"], [75.7, 33.7, "12"],
];
const routes = [
  [[4.35, 50.85], [31.17, 48.42]], [[-77.03, 38.9], [31.17, 48.42]], [[51.39, 35.69], [37.62, 55.76]],
  [[125.76, 39.04], [37.62, 55.76]], [[51.39, 35.69], [48.52, 15.55]], [[116.4, 39.9], [121, 23.78]],
];
const waterways = [
  [[32.5, 30.4], [32.5, 28.3], [37.2, 20.2], [43.5, 12.6]], [[56, 26.6], [57.1, 26.5]],
  [[119.4, 25.2], [120.1, 23.1]], [[114, 19], [118, 16], [121, 12]],
];

function line(points) {
  const coordinates = [];
  for (let index = 0; index < points.length - 1; index += 1) {
    const interpolate = geoInterpolate(points[index], points[index + 1]);
    for (let step = 0; step < 18; step += 1) coordinates.push(interpolate(step / 18));
  }
  coordinates.push(points.at(-1));
  return path({ type: "LineString", coordinates });
}

const countryPaths = countries.map((country) => `<path d="${path(country)}"/>`).join("");
const routePaths = routes.map((route) => `<path class="support" d="${line(route)}"/>`).join("");
const waterwayPaths = waterways.map((waterway) => `<path class="waterway" d="${line(waterway)}"/>`).join("");
const markerShapes = conflicts.map(([lng, lat, code]) => {
  const [x, y] = projection([lng, lat]);
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})" aria-label="Konflikt ${code}"><circle class="halo" r="16"/><circle class="dot" r="7"/></g>`;
}).join("");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="Detailierte geopolitische Weltkarte">
  <defs>
    <pattern id="grid" width="96" height="68" patternUnits="userSpaceOnUse"><path d="M96 0H0V68" fill="none" stroke="#496b70" stroke-opacity=".24" stroke-width="1"/></pattern>
    <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#dfe8e4"/>
  <path d="${graticule}" fill="none" stroke="#54777a" stroke-opacity=".54" stroke-width="1.1"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
  <g fill="#7da39e" stroke="#eef3ed" stroke-width=".75">${countryPaths}</g>
  <path d="${boundaries}" fill="none" stroke="#365e63" stroke-opacity=".72" stroke-width=".8"/>
  <g fill="none">${waterwayPaths}</g>
  <g fill="none">${routePaths}</g>
  <g class="markers">${markerShapes}</g>
  <style>
    .support{stroke:#c23b31;stroke-width:4;stroke-linecap:round;opacity:.9}
    .waterway{stroke:#8e6729;stroke-width:3;stroke-dasharray:9 6;opacity:.9}
    .halo{fill:#c23b31;fill-opacity:.18;stroke:#c23b31;stroke-width:2}
    .dot{fill:#c23b31;stroke:#fff8eb;stroke-width:2.5}
  </style>
</svg>`;

await writeFile("/home/ubuntu/webdev-static-assets/bruchlinien-detailed-world-map.svg", svg);
console.log("Wrote /home/ubuntu/webdev-static-assets/bruchlinien-detailed-world-map.svg");
