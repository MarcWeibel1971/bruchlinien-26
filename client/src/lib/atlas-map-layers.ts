/**
 * Design system: Atlas der Bruchlinien.
 * Cartographic layer model: public-domain Natural Earth country geometry is
 * combined with editorially maintained conflict zones, waterways and labels.
 */

export type GeoPoint = [number, number];

export type LayerVisibility = {
  boundaries: boolean;
  zones: boolean;
  waterways: boolean;
  labels: boolean;
};

export type MapLabel = {
  id: string;
  text: string;
  point: GeoPoint;
  kind: "state" | "region" | "waterway" | "city";
  conflicts?: string[];
};

export type ConflictZone = {
  conflictId: string;
  label: string;
  note: string;
  kind: "land" | "maritime" | "front";
  points: GeoPoint[];
  labelPoint: GeoPoint;
};

export type Waterway = {
  id: string;
  label: string;
  points: GeoPoint[];
  labelPoint: GeoPoint;
  conflicts: string[];
  kind: "chokepoint" | "route";
};

export const DEFAULT_LAYERS: LayerVisibility = {
  boundaries: true,
  zones: true,
  waterways: true,
  labels: true,
};

export const HIGHLIGHT_COUNTRIES: Record<string, string[]> = {
  ukraine: ["Ukraine", "Russia", "Belarus", "Poland", "Romania", "Turkey"],
  gaza: ["Israel", "Palestine", "Jordan", "Egypt", "Lebanon", "Syria"],
  iran: ["Iran", "Israel", "Iraq", "Saudi Arabia", "United Arab Emirates", "Yemen"],
  yemen: ["Yemen", "Saudi Arabia", "Eritrea", "Djibouti", "Egypt"],
  sudan: ["Sudan", "Egypt", "Chad", "South Sudan", "Ethiopia", "Central African Rep."],
  drcongo: ["Dem. Rep. Congo", "Rwanda", "Uganda", "Burundi", "Tanzania"],
  sahel: ["Mali", "Burkina Faso", "Niger", "Mauritania", "Nigeria", "Chad"],
  somalia: ["Somalia", "Ethiopia", "Kenya", "Djibouti", "Yemen"],
  myanmar: ["Myanmar", "Thailand", "China", "India", "Bangladesh"],
  taiwan: ["Taiwan", "China", "Philippines", "Japan", "Vietnam"],
  korea: ["North Korea", "South Korea", "China", "Japan", "Russia"],
  kashmir: ["India", "Pakistan", "China"],
};

export const MAP_LABELS: MapLabel[] = [
  { id: "atlantic", text: "NORDATLANTIK", point: [-35, 42], kind: "region" },
  { id: "europe", text: "EUROPA", point: [16, 57], kind: "region" },
  { id: "mideast", text: "NAHER OSTEN", point: [46, 30], kind: "region" },
  { id: "sahel", text: "SAHEL", point: [1, 18], kind: "region", conflicts: ["sahel"] },
  { id: "indo", text: "INDO-PAZIFIK", point: [120, 8], kind: "region", conflicts: ["taiwan", "myanmar", "korea"] },
  { id: "ukraine", text: "UKRAINE", point: [31, 49], kind: "state", conflicts: ["ukraine"] },
  { id: "moscow", text: "MOSKAU", point: [37.6, 56], kind: "city", conflicts: ["ukraine", "myanmar", "sahel", "korea"] },
  { id: "gaza", text: "GAZA", point: [34.5, 31.6], kind: "city", conflicts: ["gaza"] },
  { id: "tehran", text: "TEHERAN", point: [51.4, 35.8], kind: "city", conflicts: ["ukraine", "gaza", "iran", "yemen"] },
  { id: "sanaa", text: "SANA'A", point: [44.2, 15.4], kind: "city", conflicts: ["yemen"] },
  { id: "khartoum", text: "KHARTUM", point: [32.6, 15.7], kind: "city", conflicts: ["sudan"] },
  { id: "goma", text: "GOMA", point: [29.23, -1.67], kind: "city", conflicts: ["drcongo"] },
  { id: "mogadishu", text: "MOGADISCHU", point: [45.3, 2.2], kind: "city", conflicts: ["somalia"] },
  { id: "naypyidaw", text: "NAYPYIDAW", point: [96.1, 19.8], kind: "city", conflicts: ["myanmar"] },
  { id: "taipei", text: "TAIPEI", point: [121.55, 25.05], kind: "city", conflicts: ["taiwan"] },
  { id: "pyongyang", text: "PYONGYANG", point: [125.75, 39.2], kind: "city", conflicts: ["korea"] },
  { id: "kashmir", text: "KASCHMIR", point: [75.4, 34.4], kind: "state", conflicts: ["kashmir"] },
];

export const CONFLICT_ZONES: ConflictZone[] = [
  { conflictId: "ukraine", label: "Kriegsraum Ukraine", note: "Staatlicher Kriegsschauplatz", kind: "front", points: [[23.0, 52.4], [38.5, 52.4], [40.0, 45.0], [27.0, 45.0]], labelPoint: [32.4, 47.1] },
  { conflictId: "gaza", label: "Gaza / Westjordanland", note: "Verdichteter Konfliktraum", kind: "land", points: [[34.1, 31.0], [35.6, 31.0], [35.7, 32.4], [34.1, 32.4]], labelPoint: [34.8, 32.8] },
  { conflictId: "iran", label: "Iran–Israel–USA", note: "Regionaler Spannungsbogen", kind: "land", points: [[39.0, 27.0], [59.0, 27.0], [61.0, 39.5], [45.0, 40.5]], labelPoint: [50.2, 41.2] },
  { conflictId: "yemen", label: "Rotes Meer / Jemen", note: "Maritimer Konfliktraum", kind: "maritime", points: [[32.0, 11.0], [48.5, 11.0], [48.5, 23.5], [33.0, 24.5]], labelPoint: [41.7, 24.8] },
  { conflictId: "sudan", label: "Sudan", note: "Bürgerkrieg und regionale Einflüsse", kind: "land", points: [[22.0, 8.0], [38.0, 8.0], [39.0, 22.0], [22.0, 22.0]], labelPoint: [30.3, 23.0] },
  { conflictId: "drcongo", label: "Ostkongo", note: "Grenzraum um Goma", kind: "front", points: [[27.0, -4.0], [31.5, -4.0], [31.5, 1.5], [27.0, 1.5]], labelPoint: [30.1, 2.6] },
  { conflictId: "sahel", label: "Zentraler Sahel", note: "Asymmetrische Gewaltzone", kind: "land", points: [[-11.0, 10.0], [19.0, 10.0], [19.0, 22.5], [-11.0, 22.5]], labelPoint: [4.0, 24.0] },
  { conflictId: "somalia", label: "Horn von Afrika", note: "Regionale Sicherheitszone", kind: "land", points: [[40.0, -1.0], [52.0, -1.0], [52.0, 13.5], [40.0, 13.5]], labelPoint: [49.5, 15.2] },
  { conflictId: "myanmar", label: "Myanmar", note: "Fragmentierter Bürgerkrieg", kind: "land", points: [[92.0, 9.0], [101.5, 9.0], [101.5, 27.0], [92.0, 27.0]], labelPoint: [97.0, 28.5] },
  { conflictId: "taiwan", label: "Taiwanstraße / SCS", note: "Maritime Grauzone", kind: "maritime", points: [[113.0, 16.0], [126.0, 16.0], [126.0, 28.5], [113.0, 28.5]], labelPoint: [119.5, 30.0] },
  { conflictId: "korea", label: "Koreanische Halbinsel", note: "Nuklearer Sicherheitsraum", kind: "front", points: [[124.0, 34.0], [131.0, 34.0], [131.0, 43.0], [124.0, 43.0]], labelPoint: [127.5, 45.0] },
  { conflictId: "kashmir", label: "Kaschmir", note: "Nuklearer Grenzkonflikt", kind: "front", points: [[72.0, 32.0], [79.0, 32.0], [79.0, 37.5], [72.0, 37.5]], labelPoint: [75.5, 39.0] },
];

export const STRATEGIC_WATERWAYS: Waterway[] = [
  { id: "black-sea", label: "SCHWARZES MEER", points: [[27.0, 45.0], [30.0, 44.5], [36.0, 43.5]], labelPoint: [34.5, 45.7], conflicts: ["ukraine"], kind: "route" },
  { id: "suez", label: "SUEZ", points: [[32.4, 30.4], [32.5, 28.5]], labelPoint: [30.4, 29.2], conflicts: ["yemen", "iran", "gaza"], kind: "chokepoint" },
  { id: "red-sea", label: "ROTES MEER", points: [[33.0, 28.5], [38.0, 20.0], [43.0, 13.0]], labelPoint: [39.2, 21.2], conflicts: ["yemen", "somalia", "iran"], kind: "route" },
  { id: "bab-el-mandab", label: "BAB AL-MANDAB", points: [[43.2, 12.8], [44.0, 12.2]], labelPoint: [46.5, 12.5], conflicts: ["yemen", "somalia"], kind: "chokepoint" },
  { id: "hormuz", label: "STRAẞE VON HORMUS", points: [[56.0, 26.6], [57.1, 26.5]], labelPoint: [60.5, 27.0], conflicts: ["iran", "yemen"], kind: "chokepoint" },
  { id: "taiwan-strait", label: "TAIWANSTRAẞE", points: [[119.4, 25.0], [120.1, 23.2]], labelPoint: [116.4, 24.8], conflicts: ["taiwan"], kind: "chokepoint" },
  { id: "south-china-sea", label: "SÜDCHINESISCHES MEER", points: [[114.0, 19.0], [118.0, 16.0], [121.0, 12.0]], labelPoint: [116.0, 11.7], conflicts: ["taiwan"], kind: "route" },
];

export function labelsForConflict(conflictId: string) {
  return MAP_LABELS.filter((label) => !label.conflicts || label.conflicts.includes(conflictId));
}

export function waterwaysForConflict(conflictId: string) {
  return STRATEGIC_WATERWAYS.filter((waterway) => waterway.conflicts.includes(conflictId));
}

export function zoneForConflict(conflictId: string) {
  return CONFLICT_ZONES.find((zone) => zone.conflictId === conflictId);
}
