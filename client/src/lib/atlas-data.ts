/**
 * Design system: Atlas der Bruchlinien.
 * This static source of truth privileges evidence labels, source transparency,
 * and editorial hierarchy over real-time claims. Never add private household data here.
 */

export type Point = { lat: number; lng: number };

export type Evidence = "Gesichert" | "Gut dokumentiert" | "Umstritten";

export type SupportRelation = {
  provider: string;
  recipient: string;
  mode: string;
  evidence: Evidence;
  detail: string;
  from: Point;
  to: Point;
};

export type Conflict = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  region: string;
  coordinates: Point;
  status: "Eskalierend" | "Anhaltend" | "Instabil" | "Grauzone";
  intensity: 1 | 2 | 3 | 4 | 5;
  type: string;
  directParties: string[];
  focus: string;
  swissRelevance: string;
  risk: string;
  sourceDate: string;
  sources: Array<{ label: string; url: string }>;
  relations: SupportRelation[];
};

const washington: Point = { lat: 38.9072, lng: -77.0369 };
const brussels: Point = { lat: 50.8503, lng: 4.3517 };
const moscow: Point = { lat: 55.7558, lng: 37.6173 };
const beijing: Point = { lat: 39.9042, lng: 116.4074 };
const pyongyang: Point = { lat: 39.0392, lng: 125.7625 };
const tehran: Point = { lat: 35.6892, lng: 51.389 };
const abuDhabi: Point = { lat: 24.4539, lng: 54.3773 };
const cairo: Point = { lat: 30.0444, lng: 31.2357 };
const ankara: Point = { lat: 39.9334, lng: 32.8597 };
const tokyo: Point = { lat: 35.6762, lng: 139.6503 };
const seoul: Point = { lat: 37.5665, lng: 126.978 };

export const CONFLICTS: Conflict[] = [
  {
    id: "ukraine",
    index: "01",
    title: "Russlands Krieg gegen die Ukraine",
    shortTitle: "Ukraine · Russland",
    region: "Europa",
    coordinates: { lat: 48.42, lng: 31.17 },
    status: "Anhaltend",
    intensity: 5,
    type: "Zwischenstaatlicher Krieg",
    directParties: ["Ukraine", "Russland", "Nordkorea – direkte Unterstützung Russlands dokumentiert"],
    focus: "Hochintensiver Krieg mit internationalisierten Liefer- und Unterstützungsnetzwerken. Frontverläufe und diplomatische Dynamik bleiben volatil.",
    swissRelevance: "Relevanz über europäische Sicherheit, Sanktionen, Spionage- und Cyberrisiken sowie Energie- und Wirtschaftsfolgen.",
    risk: "Hoch · europäisches Eskalations- und Hybridrisiko",
    sourceDate: "01.08.2026",
    sources: [
      { label: "CFR · War in Ukraine", url: "https://www.cfr.org/global-conflict-tracker/conflict/conflict-ukraine" },
      { label: "NATO · Relations with Ukraine", url: "https://www.nato.int/en/what-we-do/partnerships-and-cooperation/relations-with-ukraine" },
      { label: "NDB · Sicherheit Schweiz 2026", url: "https://www.vbs.admin.ch/de/newnsb/jyRmuld1hBVy" },
    ],
    relations: [
      { provider: "NATO/EU", recipient: "Ukraine", mode: "Waffen, Ausbildung, Finanzierung, Logistik", evidence: "Gesichert", detail: "NATO-Partner und EU leisten militärische und wirtschaftliche Unterstützung.", from: brussels, to: { lat: 48.42, lng: 31.17 } },
      { provider: "USA", recipient: "Ukraine", mode: "Militärhilfe, Aufklärung, Finanzierung", evidence: "Gesichert", detail: "US-Unterstützung ist ein zentraler Bestandteil der externen Hilfe.", from: washington, to: { lat: 48.42, lng: 31.17 } },
      { provider: "Iran", recipient: "Russland", mode: "Drohnen- und Raketenkooperation", evidence: "Gesichert", detail: "Mehrere internationale Quellen dokumentieren diese Unterstützung.", from: tehran, to: moscow },
      { provider: "Nordkorea", recipient: "Russland", mode: "Truppen, Munition und Raketen", evidence: "Gesichert", detail: "Die direkte militärische Unterstützung internationalisiert den Krieg zusätzlich.", from: pyongyang, to: moscow },
      { provider: "China", recipient: "Russland", mode: "Dual-Use-Güter und wirtschaftliche Rückendeckung", evidence: "Gesichert", detail: "Direkte Waffenlieferungen bleiben in der öffentlichen Quellenlage umstritten.", from: beijing, to: moscow },
    ],
  },
  {
    id: "gaza",
    index: "02",
    title: "Israel–Palästina: Gaza und Westjordanland",
    shortTitle: "Israel · Palästina",
    region: "Naher Osten",
    coordinates: { lat: 31.46, lng: 34.45 },
    status: "Anhaltend",
    intensity: 5,
    type: "Asymmetrischer Krieg und Besatzungskonflikt",
    directParties: ["Israel", "Hamas", "Palästinensischer Islamischer Dschihad"],
    focus: "Anhaltende Kämpfe und schwere humanitäre Belastung, verbunden mit einem hohen Risiko regionaler Übertragung.",
    swissRelevance: "Relevanz über Terror- und Extremismuslage, diplomatische Spannungen, humanitäre Hilfe und gesellschaftliche Polarisierung.",
    risk: "Sehr hoch · regionale Kopplung",
    sourceDate: "31.07.2026",
    sources: [
      { label: "CFR · Israeli-Palestinian Conflict", url: "https://www.cfr.org/global-conflict-tracker/conflict/israeli-palestinian-conflict" },
      { label: "International Crisis Group · West Bank", url: "https://www.crisisgroup.org/ojs/middle-east-north-africa/israelpalestine/journey-through-israeli-occupied-west-bank-shadow-gaza-war" },
    ],
    relations: [
      { provider: "USA", recipient: "Israel", mode: "Waffen, Munition, diplomatische Unterstützung", evidence: "Gesichert", detail: "Die US-Hilfe ist öffentlich dokumentiert.", from: washington, to: { lat: 31.46, lng: 34.45 } },
      { provider: "Deutschland", recipient: "Israel", mode: "Sicherheitspartnerschaft und Rüstungsgüter", evidence: "Gesichert", detail: "Die Unterstützung erfolgt im Rahmen bilateraler Sicherheitspolitik.", from: { lat: 52.52, lng: 13.405 }, to: { lat: 31.46, lng: 34.45 } },
      { provider: "Iran", recipient: "Hamas", mode: "Finanzierung, Ausbildung, Waffen", evidence: "Gut dokumentiert", detail: "Umfang und aktuelle operative Steuerung sind nicht vollständig öffentlich überprüfbar.", from: tehran, to: { lat: 31.46, lng: 34.45 } },
    ],
  },
  {
    id: "iran",
    index: "03",
    title: "Iran, Israel und USA – regionales Konfliktsystem",
    shortTitle: "Iran · Israel · USA",
    region: "Naher Osten",
    coordinates: { lat: 32.42, lng: 48.7 },
    status: "Eskalierend",
    intensity: 5,
    type: "Regionaler zwischenstaatlicher Konflikt",
    directParties: ["Iran", "Israel", "USA", "regionale staatliche und nichtstaatliche Akteure"],
    focus: "Das Konfliktsystem verbindet Iran, Israel, die USA sowie verbündete Gruppen in mehreren Schauplätzen und maritimen Engpässen.",
    swissRelevance: "Energie- und Handelsrisiken, erhöhte Terror- und Extremismuslage sowie konsularische und humanitäre Herausforderungen.",
    risk: "Sehr hoch · Energie- und Seeroutenrisiko",
    sourceDate: "01.08.2026",
    sources: [
      { label: "CFR · Iran’s War With Israel and the United States", url: "https://www.cfr.org/global-conflict-tracker/conflict/confrontation-between-united-states-and-iran" },
      { label: "NDB · Sicherheit Schweiz 2026", url: "https://www.vbs.admin.ch/de/newnsb/jyRmuld1hBVy" },
      { label: "IEA · Strait of Hormuz", url: "https://www.iea.org/about/oil-security-and-emergency-response/strait-of-hormuz" },
    ],
    relations: [
      { provider: "Iran", recipient: "regionale verbündete Gruppen", mode: "Finanzierung, Raketen, Drohnen, Ausbildung", evidence: "Gesichert", detail: "Die Verbindungen der sogenannten Achse des Widerstands sind vielfach dokumentiert.", from: tehran, to: { lat: 33.31, lng: 44.37 } },
      { provider: "USA", recipient: "Israel", mode: "Militärhilfe, Aufklärung, diplomatische Unterstützung", evidence: "Gesichert", detail: "Staatliche Unterstützung mit weitreichender sicherheitspolitischer Bedeutung.", from: washington, to: { lat: 31.77, lng: 35.21 } },
    ],
  },
  {
    id: "yemen",
    index: "04",
    title: "Jemen und das Rote Meer",
    shortTitle: "Jemen · Rotes Meer",
    region: "Naher Osten",
    coordinates: { lat: 15.55, lng: 48.52 },
    status: "Eskalierend",
    intensity: 4,
    type: "Bürgerkrieg und maritimer Konflikt",
    directParties: ["Huthi-Bewegung (Ansar Allah)", "jemenitische Regierung", "USA/UK/Israel in militärischen Reaktionen"],
    focus: "Die Verknüpfung lokaler Machtkonflikte mit Angriffen auf Schifffahrt schafft ein überregionales Handels- und Energieproblem.",
    swissRelevance: "Mehrkosten, Lieferverzögerungen und Energiepreisrisiken treffen die Schweiz über globale Handelsrouten.",
    risk: "Hoch · Handel und Energie",
    sourceDate: "02.08.2026",
    sources: [
      { label: "CFR · Iran’s Support of the Houthis", url: "https://www.cfr.org/articles/irans-support-houthis-what-know" },
      { label: "BWL · Versorgungslage infolge Iran-Krieg", url: "https://www.bwl.admin.ch/de/versorgungslage-iran-krieg" },
    ],
    relations: [
      { provider: "Iran", recipient: "Huthi-Bewegung", mode: "Drohnen, Raketen, Ausbildung und Aufklärung", evidence: "Gesichert", detail: "Die materielle und technische Unterstützung ist vielfach belegt.", from: tehran, to: { lat: 15.55, lng: 48.52 } },
      { provider: "USA/UK", recipient: "internationale Schifffahrt", mode: "Maritime Sicherung und Gegenschläge", evidence: "Gesichert", detail: "Nicht als Unterstützung einer Konfliktpartei, sondern als militärische Reaktion auf Angriffe auf Schifffahrt eingeordnet.", from: washington, to: { lat: 15.55, lng: 48.52 } },
    ],
  },
  {
    id: "sudan",
    index: "05",
    title: "Sudanesischer Bürgerkrieg",
    shortTitle: "Sudan · SAF / RSF",
    region: "Nordostafrika",
    coordinates: { lat: 15.5, lng: 32.56 },
    status: "Anhaltend",
    intensity: 5,
    type: "Bürgerkrieg",
    directParties: ["Sudanese Armed Forces (SAF)", "Rapid Support Forces (RSF)", "verbündete Milizen"],
    focus: "Der Konflikt ist durch territoriale Fragmentierung, externe Interessen und eine gravierende humanitäre Krise geprägt.",
    swissRelevance: "Humanitäre Folgen, Fluchtbewegungen und regionale Instabilität betreffen die Schweiz primär indirekt.",
    risk: "Hoch · humanitär und regional",
    sourceDate: "29.07.2026",
    sources: [
      { label: "CFR · Civil War in Sudan", url: "https://www.cfr.org/global-conflict-tracker/conflict/power-struggle-sudan" },
      { label: "Chatham House · Arms and money in Sudan", url: "https://www.chathamhouse.org/2026/05/flow-arms-and-money-feeding-war-sudan-can-be-cut-what-missing-will" },
    ],
    relations: [
      { provider: "Ägypten", recipient: "SAF", mode: "Luftunterstützung und Logistik", evidence: "Gut dokumentiert", detail: "Die genaue operative Ausgestaltung bleibt teilweise schwer überprüfbar.", from: cairo, to: { lat: 15.5, lng: 32.56 } },
      { provider: "Türkei", recipient: "SAF", mode: "Drohnen und Rüstungsgüter", evidence: "Gut dokumentiert", detail: "Offene Quellen stützen die Lieferbeziehung.", from: ankara, to: { lat: 15.5, lng: 32.56 } },
      { provider: "VAE", recipient: "RSF", mode: "Logistik, Finanzierung und Waffen – Vorwürfe", evidence: "Gut dokumentiert", detail: "Von den VAE bestritten; in Experten- und Menschenrechtsberichten wiederholt dokumentiert.", from: abuDhabi, to: { lat: 15.5, lng: 32.56 } },
    ],
  },
  {
    id: "drcongo",
    index: "06",
    title: "Ostkongo, M23 und Ruanda",
    shortTitle: "DR Kongo · M23",
    region: "Zentralafrika",
    coordinates: { lat: -1.68, lng: 29.22 },
    status: "Eskalierend",
    intensity: 4,
    type: "Regionalisierter bewaffneter Konflikt",
    directParties: ["DR Kongo (FARDC)", "M23", "Ruandische Streitkräfte laut UN-Berichten", "regionale Kräfte"],
    focus: "Der Konflikt verbindet lokale Gewalt, mineralische Wertschöpfung und direkte regionale Sicherheitsinteressen.",
    swissRelevance: "Relevanz über humanitäre Lage, regionale Stabilität und Lieferketten kritischer Rohstoffe.",
    risk: "Hoch · regionale Ausweitung",
    sourceDate: "29.07.2026",
    sources: [
      { label: "UN Group of Experts · DRC", url: "https://www.ecoi.net/en/document/2142213.html" },
      { label: "CFR · Conflict in the DRC", url: "https://www.cfr.org/global-conflict-tracker/conflict/violence-democratic-republic-congo" },
    ],
    relations: [
      { provider: "Ruanda", recipient: "M23", mode: "Truppen, Waffen und Ausbildung laut UN/HRW", evidence: "Gesichert", detail: "Ruanda bestreitet die Vorwürfe; internationale UN- und Menschenrechtsberichte dokumentieren sie.", from: { lat: -1.9403, lng: 29.8739 }, to: { lat: -1.68, lng: 29.22 } },
      { provider: "SADC", recipient: "DR Kongo", mode: "Regionale Truppenmission", evidence: "Gesichert", detail: "Die regionale Sicherheitsmission ist offen dokumentiert.", from: { lat: -25.7479, lng: 28.2293 }, to: { lat: -1.68, lng: 29.22 } },
    ],
  },
  {
    id: "sahel",
    index: "07",
    title: "Sahel: AES-Staaten, JNIM und IS-Sahel",
    shortTitle: "Sahel · AES",
    region: "Westafrika",
    coordinates: { lat: 15.2, lng: -2.1 },
    status: "Eskalierend",
    intensity: 4,
    type: "Asymmetrischer Konflikt und Staatskrise",
    directParties: ["Mali, Burkina Faso, Niger", "JNIM", "IS-Sahel", "lokale Gruppen"],
    focus: "Der Konflikt zeigt eine fortschreitende Ausweitung nichtstaatlicher Gewalt und einen Wandel externer Sicherheitskooperation.",
    swissRelevance: "Auswirkungen über Migration, regionale Stabilität, Entwicklungspolitik und europäische Sicherheitsumfelder.",
    risk: "Hoch · Ausweitung in Küstenstaaten",
    sourceDate: "29.07.2026",
    sources: [
      { label: "International Crisis Group · JNIM Expansion", url: "https://www.crisisgroup.org/rpt/africa/sahel-west-africa/321-le-jnim-et-le-dilemme-de-lexpansion-au-dela-du-sahel" },
      { label: "CFR · Violent Extremism in Sahel", url: "https://www.cfr.org/global-conflict-tracker/conflict/violent-extremism-sahel" },
    ],
    relations: [
      { provider: "Russland / Africa Corps", recipient: "AES-Staaten", mode: "Berater, Ausrüstung und Sicherheitsunterstützung", evidence: "Gesichert", detail: "Der Umfang und die Länderunterschiede bleiben unterschiedlich transparent.", from: moscow, to: { lat: 15.2, lng: -2.1 } },
      { provider: "Illegale Netzwerke", recipient: "JNIM / IS-Sahel", mode: "Schmuggel- und Erpressungserlöse", evidence: "Gesichert", detail: "Finanzierung ist weniger staatlich als über kriminelle Ökonomien geprägt.", from: { lat: 13.45, lng: -16.58 }, to: { lat: 15.2, lng: -2.1 } },
    ],
  },
  {
    id: "somalia",
    index: "08",
    title: "Somalia und Al-Shabaab",
    shortTitle: "Somalia · Al-Shabaab",
    region: "Horn von Afrika",
    coordinates: { lat: 4.86, lng: 45.09 },
    status: "Instabil",
    intensity: 4,
    type: "Asymmetrischer Konflikt",
    directParties: ["Somalische Regierung", "Al-Shabaab", "AU-Mission", "Islamischer Staat in Somalia"],
    focus: "Die militärische Pattsituation wird durch Finanzierungsfragen der regionalen Mission und transregionale Sicherheitsbeziehungen verschärft.",
    swissRelevance: "Relevanz über Rotes Meer, Migration, regionale Sicherheit und humanitäre Folgen.",
    risk: "Mittel bis hoch · regionale Verflechtung",
    sourceDate: "30.07.2026",
    sources: [
      { label: "Crisis Group · Somalia’s War with Al-Shabaab", url: "https://www.crisisgroup.org/brf/africa/somalia/b212-new-chapter-same-stalemate-somalias-war-al-shabaab" },
      { label: "CFR · Al-Shabaab", url: "https://www.cfr.org/global-conflict-tracker/conflict/al-shabab-somalia" },
    ],
    relations: [
      { provider: "USA", recipient: "Somalische Regierung", mode: "Ausbildung, Aufklärung, Luftoperationen", evidence: "Gesichert", detail: "Unterstützung erfolgt gemeinsam mit regionalen Partnern.", from: washington, to: { lat: 4.86, lng: 45.09 } },
      { provider: "Türkei", recipient: "Somalische Regierung", mode: "Militärische Unterstützung und Drohnen", evidence: "Gesichert", detail: "Eine langfristige Sicherheitskooperation ist öffentlich belegt.", from: ankara, to: { lat: 4.86, lng: 45.09 } },
    ],
  },
  {
    id: "myanmar",
    index: "09",
    title: "Bürgerkrieg in Myanmar",
    shortTitle: "Myanmar · Junta",
    region: "Südostasien",
    coordinates: { lat: 19.76, lng: 96.08 },
    status: "Anhaltend",
    intensity: 4,
    type: "Fragmentierter Bürgerkrieg",
    directParties: ["Militärjunta (Tatmadaw)", "People’s Defense Forces", "ethnische bewaffnete Organisationen"],
    focus: "Der Konflikt bleibt territorial fragmentiert; externe Liefer- und Einflussbeziehungen erhöhen die Durchhaltefähigkeit der Junta.",
    swissRelevance: "Humanitäre Folgen, regionale Lieferketten und die grundsätzliche Frage nach Sanktionen und Rüstungskontrolle.",
    risk: "Mittel · lang anhaltende Instabilität",
    sourceDate: "02.08.2026",
    sources: [
      { label: "CFR · Civil War in Myanmar", url: "https://www.cfr.org/global-conflict-tracker/conflict/rohingya-crisis-myanmar" },
      { label: "IISS · Myanmar Conflict Map", url: "https://myanmar.iiss.org/analysis" },
    ],
    relations: [
      { provider: "Russland", recipient: "Militärjunta", mode: "Kampfflugzeuge, Hubschrauber, Munition und Ausbildung", evidence: "Gesichert", detail: "Russische Ausrüstung verschafft der Junta militärische Vorteile in der Luft.", from: moscow, to: { lat: 19.76, lng: 96.08 } },
      { provider: "China", recipient: "Militärjunta", mode: "Wirtschaftliche und diplomatische Unterstützung", evidence: "Gesichert", detail: "Chinas Rolle gegenüber verschiedenen Akteuren ist komplex und nicht auf einen Kanal reduzierbar.", from: beijing, to: { lat: 19.76, lng: 96.08 } },
    ],
  },
  {
    id: "taiwan",
    index: "10",
    title: "Taiwanstraße und Südchinesisches Meer",
    shortTitle: "Taiwan · Südchinesisches Meer",
    region: "Indo-Pazifik",
    coordinates: { lat: 23.78, lng: 121.0 },
    status: "Grauzone",
    intensity: 4,
    type: "Zwischenstaatliche Spannung und Grauzonen-Konflikt",
    directParties: ["Volksrepublik China", "Taiwan", "Philippinen an maritimen Konflikträumen"],
    focus: "Militärische Manöver, Küstenwachen und wirtschaftliche Zwangsmittel erhöhen das Risiko unbeabsichtigter Eskalation und globaler Lieferkettenfolgen.",
    swissRelevance: "Sehr hohe indirekte Relevanz für Halbleiter, Medizintechnik, Maschinenbau und Schweizer Exportindustrie.",
    risk: "Hoch · Chip- und Handelsrisiko",
    sourceDate: "29.07.2026",
    sources: [
      { label: "CFR · Confrontation Over Taiwan", url: "https://www.cfr.org/global-conflict-tracker/conflict/confrontation-over-taiwan" },
      { label: "CFR · South China Sea", url: "https://www.cfr.org/global-conflict-tracker/conflict/territorial-disputes-south-china-sea" },
      { label: "Bundesrat · Swiss Chip Strategy", url: "https://www.admin.ch/de/newnsb/PfJ5MYC6k6qX8Utk5Ta8c" },
    ],
    relations: [
      { provider: "USA", recipient: "Taiwan", mode: "Waffen, Ausbildung und Aufklärung", evidence: "Gesichert", detail: "Die Unterstützung steht im Kontext der strategischen Abschreckung.", from: washington, to: { lat: 23.78, lng: 121.0 } },
      { provider: "Japan", recipient: "Taiwan / Philippinen", mode: "Diplomatie, Küstenwachen-Ausrüstung und Ausbildung", evidence: "Gesichert", detail: "Japanische Sicherheitskooperation betrifft mehrere maritime Schauplätze.", from: tokyo, to: { lat: 23.78, lng: 121.0 } },
    ],
  },
  {
    id: "korea",
    index: "11",
    title: "Koreanische Halbinsel",
    shortTitle: "Korea · Nord / Süd",
    region: "Nordostasien",
    coordinates: { lat: 38.0, lng: 127.1 },
    status: "Grauzone",
    intensity: 4,
    type: "Eingefrorener zwischenstaatlicher Konflikt",
    directParties: ["Nordkorea", "Südkorea", "USA als Bündnispartner Südkoreas"],
    focus: "Nukleare Rüstung, militärische Kooperation und verschärfte politische Trennung halten ein hohes Eskalationspotenzial aufrecht.",
    swissRelevance: "Indirekte Relevanz über globale Sicherheitsordnung, Exportkontrollen und die Verknüpfung mit dem Ukrainekrieg.",
    risk: "Hoch · nukleare Dimension",
    sourceDate: "02.08.2026",
    sources: [
      { label: "CFR · North Korea Crisis", url: "https://www.cfr.org/global-conflict-tracker/conflict/north-korea-crisis" },
      { label: "SIPRI · Korean Peninsula", url: "https://www.sipri.org/commentary/topical-backgrounder/2026/deadlock-dialogue-korean-peninsula-it-time-revisit-idea-north-east-asian-regional-security-talks" },
    ],
    relations: [
      { provider: "China", recipient: "Nordkorea", mode: "Wirtschaftliche Hilfe und diplomatische Rückendeckung", evidence: "Gesichert", detail: "Die wirtschaftliche Abhängigkeit Nordkoreas von China ist zentral.", from: beijing, to: pyongyang },
      { provider: "Russland", recipient: "Nordkorea", mode: "Technologischer Austausch und Kooperation", evidence: "Gut dokumentiert", detail: "Genauer Umfang sensibler Technologieübertragung bleibt schwer öffentlich verifizierbar.", from: moscow, to: pyongyang },
      { provider: "USA", recipient: "Südkorea", mode: "Truppenpräsenz, Abschreckung und Manöver", evidence: "Gesichert", detail: "Bündnisverpflichtung mit erheblicher regionaler Bedeutung.", from: washington, to: seoul },
    ],
  },
  {
    id: "kashmir",
    index: "12",
    title: "Indien, Pakistan und Kaschmir",
    shortTitle: "Indien · Pakistan",
    region: "Südasien",
    coordinates: { lat: 33.7, lng: 75.7 },
    status: "Instabil",
    intensity: 4,
    type: "Grenz- und Stellvertreterkonflikt",
    directParties: ["Indien", "Pakistan", "kaschmirische militante Gruppen"],
    focus: "Die nukleare Bewaffnung beider Staaten verstärkt die Bedeutung lokaler Zwischenfälle und grenzüberschreitender Anschuldigungen.",
    swissRelevance: "Indirekte Relevanz über regionale Stabilität, globale Wirtschaft und mögliche Krisendiplomatie.",
    risk: "Hoch · schnelle Eskalationsdynamik",
    sourceDate: "02.08.2026",
    sources: [
      { label: "CFR · India-Pakistan Conflict", url: "https://www.cfr.org/global-conflict-tracker/conflict/conflict-between-india-and-pakistan" },
      { label: "International Crisis Group · Kashmir", url: "https://www.crisisgroup.org/asia/south-asia/kashmir" },
    ],
    relations: [
      { provider: "China", recipient: "Pakistan", mode: "Rüstung und diplomatische Unterstützung", evidence: "Gesichert", detail: "Die Sicherheitskooperation ist langfristig etabliert.", from: beijing, to: { lat: 33.68, lng: 73.05 } },
      { provider: "USA", recipient: "Indien", mode: "Rüstungs- und Sicherheitskooperation", evidence: "Gesichert", detail: "Die Kooperation steht im Kontext des Indo-Pazifik.", from: washington, to: { lat: 28.61, lng: 77.21 } },
    ],
  },
];

export const SCENARIOS = [
  {
    id: "normality",
    code: "S1",
    title: "Belastete Normalität",
    probability: 48,
    tone: "ink",
    horizon: "12–36 Monate",
    description: "Konflikte dauern an, ohne dass eine systemische Ausweitung die Schweiz direkt in eine Notlage versetzt.",
    signals: ["BWL: Versorgung gewährleistet", "keine längerfristigen sektorübergreifenden Ausfälle", "punktuelle Preis- und Cyberbelastung"],
    impact: "Preisschwankungen, längere Lieferzeiten und digitale Betrugsrisiken statt unmittelbarer physischer Gefährdung.",
  },
  {
    id: "economic-stress",
    code: "S2",
    title: "Wirtschaftlicher Stressraum",
    probability: 27,
    tone: "ochre",
    horizon: "12–36 Monate",
    description: "Ein anhaltender Energie-, Schifffahrts- oder Handelsengpass verlagert geopolitische Konflikte in Preise, Verfügbarkeit und Exportdruck.",
    signals: ["BWL: Versorgung angespannt", "anhaltende Energieunterbrüche", "Exportkontrollen und Lieferwarnungen"],
    impact: "Teurere Energie und Transporte, Verzögerungen bei Vorprodukten und erhöhtes Risiko einzelner Engpässe.",
  },
  {
    id: "hybrid-stress",
    code: "S3",
    title: "Hybride Stressprobe",
    probability: 18,
    tone: "petrol",
    horizon: "12–36 Monate",
    description: "Cybervorfälle, Informationsoperationen und europäische Infrastrukturstörungen erzeugen wiederholte Belastung ohne offenen Krieg in der Schweiz.",
    signals: ["BACS-/BABS-Warnung", "mehrere bestätigte Ausfälle", "koordinierte Desinformation"],
    impact: "Temporäre digitale Unterbrüche, Betrugswellen und erhöhte Anforderungen an verlässliche Information.",
  },
  {
    id: "security-shock",
    code: "S4",
    title: "Harte Sicherheitszäsur",
    probability: 7,
    tone: "vermilion",
    horizon: "12–36 Monate",
    description: "Eine deutliche militärische oder mehrfache kritische Eskalation erzwingt längerfristige Versorgung- und Schutzmassnahmen.",
    signals: ["konkrete Alertswiss-Warnung", "Kontingentierung oder Evakuierungsanweisung", "nachhaltige Versorgungsrestriktionen"],
    impact: "Behördliche Vorgaben dominieren; der Familienplan dient nur zur geordneten Umsetzung dieser Weisungen.",
  },
] as const;

export const FAMILY_ALERTS = [
  {
    code: "GRÜN",
    title: "Alltag",
    color: "green",
    trigger: "Keine amtliche Warnung; Versorgung ist gewährleistet.",
    action: "Monatlich Vorrat rotieren, Kontaktblatt aktualisieren, Powerbanks und Radio prüfen.",
  },
  {
    code: "GELB",
    title: "Vorsorge prüfen",
    color: "ochre",
    trigger: "Bestätigter überregionaler Stressindikator oder amtliche Lageinformation ohne lokale Anweisung.",
    action: "Innerhalb von 72 Stunden Medikamente, Wasser, Kontakte und Betreuungslösung überprüfen.",
  },
  {
    code: "ORANGE",
    title: "Handlungsbereit",
    color: "orange",
    trigger: "Konkrete lokale oder regionale Störung mit Hinweis einer zuständigen Behörde.",
    action: "Innerhalb von 24 Stunden Kontaktplan aktivieren, Geräte laden und behördliche Kanäle verfolgen.",
  },
  {
    code: "ROT",
    title: "Amtliche Notlage",
    color: "red",
    trigger: "Konkrete Alertswiss-Warnung, Evakuierungs- oder Schutzanweisung.",
    action: "Behördliche Weisungen priorisieren, Notgepäck nehmen und die Familie nach Kontaktplan informieren.",
  },
] as const;

export const SWISS_SOURCES = [
  { acronym: "NDB", name: "Nachrichtendienst des Bundes", topic: "Sicherheitslage, Spionage, hybride Risiken", url: "https://www.vbs.admin.ch/de/newnsb/jyRmuld1hBVy" },
  { acronym: "BWL", name: "Wirtschaftliche Landesversorgung", topic: "Versorgung, Pflichtlager, Energie", url: "https://www.bwl.admin.ch/de/versorgungslage" },
  { acronym: "BACS", name: "Bundesamt für Cybersicherheit", topic: "Cyberlage, Warnungen, Schutz", url: "https://www.ncsc.admin.ch/hjb-2025-2-mm-de" },
  { acronym: "BABS", name: "Bundesamt für Bevölkerungsschutz", topic: "Risikoanalyse, Notfallvorsorge", url: "https://blog.alertswiss.ch/de/rubriken/news-babs/die-nationale-risikoanalyse-katastrophen-und-notlagen-schweiz-kns-2025/" },
  { acronym: "ALERT", name: "Alertswiss", topic: "Amtliche Warnungen und Verhaltensanweisungen", url: "https://www.alert.swiss/de/home.html" },
];

export const intensityLabel = (intensity: number) => {
  if (intensity >= 5) return "Sehr hoch";
  if (intensity === 4) return "Hoch";
  if (intensity === 3) return "Erhöht";
  return "Beobachtung";
};
