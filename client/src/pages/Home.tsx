/**
 * Design system: Atlas der Bruchlinien.
 * Swiss editorial cartography: warm paper, deep ink, vermilion conflict signals,
 * condensed typographic hierarchy, asymmetric briefing panels, evidence-first language.
 */

import { GeoMap } from "@/components/GeoMap";
import {
  CONFLICTS,
  FAMILY_ALERTS,
  SCENARIOS,
  SWISS_SOURCES,
  intensityLabel,
  type Conflict,
} from "@/lib/atlas-data";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleAlert,
  CircleDot,
  ExternalLink,
  FileCheck2,
  Filter,
  Globe2,
  Info,
  Layers3,
  ListFilter,
  LockKeyhole,
  MapPinned,
  Network,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Signal,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState, type CSSProperties } from "react";

type View = "map" | "scenarios" | "swiss" | "workflow";
type StatusFilter = "Alle" | Conflict["status"];

const ATLAS_REFERENCE_URL = "/manus-storage/bruchlinien-editorial-atlas-reference_6efa5560.jpg";
const REGION_PLATES = [
  { label: "EUROPA / UKRAINE", plate: "europe", text: "Die europäische Sicherheitsordnung bleibt der zentrale militärische Stresspunkt." },
  { label: "NAHOST / ROTES MEER", plate: "middle-east", text: "Energie, Schifffahrt und regionale Bündnisse koppeln lokale Gewalt an globale Preise." },
  { label: "AFRIKA / INDO-PAZIFIK", plate: "africa-pacific", text: "Regionalisierte Kriege und maritime Spannungen formen neue Liefer- und Einflussachsen." },
];

const FILTERS: StatusFilter[] = ["Alle", "Eskalierend", "Anhaltend", "Instabil", "Grauzone"];

const WORKFLOW_STEPS: Array<{ step: string; title: string; text: string; icon: LucideIcon }> = [
  { step: "01", title: "Start", text: "Montag 07:30, Europe/Zurich", icon: Activity },
  { step: "02", title: "Quellen", text: "Amtliche und etablierte Konfliktquellen", icon: Globe2 },
  { step: "03", title: "Normalisieren", text: "HTTP-Status, Text, Dubletten und Fehler", icon: Layers3 },
  { step: "04", title: "Evidenz", text: "Relevanz, Quelle, Widersprüche", icon: FileCheck2 },
  { step: "05", title: "Review", text: "Pull Request mit Begründung", icon: ShieldCheck },
];

const tabs: Array<{ id: View; label: string; icon: typeof MapPinned }> = [
  { id: "map", label: "Karte", icon: MapPinned },
  { id: "scenarios", label: "Szenarien", icon: Radar },
  { id: "swiss", label: "Schweiz", icon: ShieldCheck },
  { id: "workflow", label: "Wochenlauf", icon: Workflow },
];

function Badge({ children, tone = "ink" }: { children: React.ReactNode; tone?: "ink" | "vermilion" | "ochre" | "petrol" | "green" }) {
  return <span className={`briefing-badge briefing-badge--${tone}`}>{children}</span>;
}

function PanelTitle({ kicker, title, action }: { kicker: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="panel-title-row">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function FractureMark({ compact = false }: { compact?: boolean }) {
  return <span className={`fracture-mark ${compact ? "fracture-mark--compact" : ""}`} aria-hidden="true"><i /><b /><em /></span>;
}

export default function Home() {
  const [selectedId, setSelectedId] = useState(CONFLICTS[0].id);
  const [activeView, setActiveView] = useState<View>("map");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Alle");
  const [showSources, setShowSources] = useState(false);

  const selectedConflict = useMemo(
    () => CONFLICTS.find((conflict) => conflict.id === selectedId) ?? CONFLICTS[0],
    [selectedId],
  );

  const visibleConflicts = useMemo(
    () => (statusFilter === "Alle" ? CONFLICTS : CONFLICTS.filter((conflict) => conflict.status === statusFilter)),
    [statusFilter],
  );

  const chooseConflict = (id: string) => {
    setSelectedId(id);
    setActiveView("map");
  };

  return (
    <div className="atlas-page">
      <div className="paper-grain" aria-hidden="true" />
      <header className="atlas-header">
        <div className="brand-lockup">
          <FractureMark />
          <div>
            <p className="brand-name">BRUCHLINIEN <span>/ 26</span></p>
            <p className="brand-subline">GLOBALE LAGEKARTE · EVIDENZBASIERT</p>
          </div>
        </div>
        <nav className="atlas-nav" aria-label="Atlasmodule">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`atlas-nav__item ${activeView === id ? "is-active" : ""}`}
              onClick={() => setActiveView(id)}
            >
              <Icon size={15} strokeWidth={1.9} />
              {label}
            </button>
          ))}
        </nav>
        <div className="header-stamp">
          <Signal size={13} />
          <span>STAND</span>
          <strong>02 AUG 2026</strong>
        </div>
      </header>

      <section className="context-strip" aria-label="Methodischer Hinweis">
        <div className="context-strip__signal"><span className="pulse-dot" />12 KONFLIKTSYSTEME</div>
        <p>Direkte Kriegsparteien, externe Unterstützung und Evidenzgrade werden getrennt dargestellt. <strong>Keine automatische Lage- oder Familienwarnung.</strong></p>
        <button type="button" onClick={() => setShowSources((value) => !value)}>
          <BookOpen size={15} /> Quellengrundsätze <ChevronRight size={15} className={showSources ? "rotate-90" : ""} />
        </button>
      </section>

      {showSources && (
        <section className="method-note enter-brief">
          <Info size={19} />
          <p>Die Karte unterscheidet <strong>gesicherte</strong>, <strong>gut dokumentierte</strong> und <strong>umstrittene</strong> Beziehungen. Neue Angaben werden in der n8n-Pipeline nur als Prüfkandidaten erfasst; materielle Änderungen brauchen mindestens zwei unabhängige hochwertige Quellen oder einen klaren amtlichen Lagewechsel.</p>
        </section>
      )}

      {activeView === "map" && (
        <>
      <main className="atlas-workspace">
        <aside className="conflict-register" aria-label="Konfliktregister">
          <div className="register-topline">
            <div>
              <p className="eyebrow">REGISTER / {String(visibleConflicts.length).padStart(2, "0")}</p>
              <h2>Konfliktsysteme</h2>
            </div>
            <ListFilter size={18} />
          </div>
          <div className="filter-row" aria-label="Nach Status filtern">
            <Filter size={13} />
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={statusFilter === filter ? "is-filtered" : ""}
                onClick={() => setStatusFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="conflict-list">
            {visibleConflicts.map((conflict) => (
              <button
                type="button"
                key={conflict.id}
                className={`conflict-list-item ${selectedConflict.id === conflict.id ? "is-selected" : ""}`}
                onClick={() => chooseConflict(conflict.id)}
              >
                <span className="conflict-index">{conflict.index}</span>
                <span className="conflict-name">
                  <strong>{conflict.shortTitle}</strong>
                  <small>{conflict.region}</small>
                </span>
                <span className={`conflict-status conflict-status--${conflict.status.toLowerCase().replace("ä", "a")}`}>{conflict.status}</span>
              </button>
            ))}
          </div>
          <div className="register-footnote">
            <p>GEWICHTUNG</p>
            <div><span className="intensity-scale"><i /><i /><i /><i /><i /></span><small>Intensität / nicht Wahrscheinlichkeit</small></div>
          </div>
        </aside>

        <section className="map-column">
          <div className="map-column__header">
            <div>
              <p className="eyebrow">WELTANSICHT / DIREKTE UND INDIREKTE AKTEURE</p>
              <h1>Sechs Kriege. Ein verflochtenes Unterstützungssystem.</h1>
            </div>
            <div className="map-coordinates"><span>FOKUS</span><strong>{selectedConflict.coordinates.lat.toFixed(2)}° / {selectedConflict.coordinates.lng.toFixed(2)}°</strong></div>
          </div>
          <div className="map-focus-label">{selectedConflict.index} / {selectedConflict.shortTitle}</div>
          <GeoMap conflicts={visibleConflicts} selectedConflict={selectedConflict} onSelectConflict={chooseConflict} />
          <div className="map-caption">
            <div><span className="caption-key">LESART</span><p>Linien zeigen externe Unterstützung für das aktuell fokussierte Konfliktsystem. Sie sind keine militärische Echtzeitdarstellung.</p></div>
            <div><span className="caption-key">AKTUALISIERUNG</span><p>Wöchentliche Prüfung, Veröffentlichung nur nach menschlicher Freigabe.</p></div>
          </div>
        </section>

        <aside className="conflict-dossier" aria-label="Konfliktdossier">
          <div className="dossier-mark"><span>AKTE</span><strong>{selectedConflict.index}</strong></div>
          <Badge tone={selectedConflict.status === "Eskalierend" ? "vermilion" : selectedConflict.status === "Grauzone" ? "ochre" : "ink"}>{selectedConflict.status}</Badge>
          <h2>{selectedConflict.title}</h2>
          <p className="dossier-type">{selectedConflict.type}</p>
          <p className="dossier-summary">{selectedConflict.focus}</p>
          <div className="dossier-stat-row">
            <div><span>INTENSITÄT</span><strong>{intensityLabel(selectedConflict.intensity)}</strong></div>
            <div><span>SCHWEIZ</span><strong>indirekt</strong></div>
          </div>
          <div className="dossier-section">
            <p className="eyebrow">DIREKTE PARTEIEN</p>
            <ul className="party-list">
              {selectedConflict.directParties.map((party) => <li key={party}><CircleDot size={12} />{party}</li>)}
            </ul>
          </div>
          <div className="dossier-section support-section">
            <p className="eyebrow">EXTERNE UNTERSTÜTZUNG</p>
            <div className="support-list">
              {selectedConflict.relations.slice(0, 4).map((relation) => (
                <div className="support-row" key={`${relation.provider}-${relation.recipient}`}>
                  <span className={`evidence-mark evidence-mark--${relation.evidence.toLowerCase().replace(" ", "-")}`} />
                  <div><strong>{relation.provider} <ArrowRight size={13} /> {relation.recipient}</strong><small>{relation.mode}</small></div>
                </div>
              ))}
            </div>
          </div>
          <div className="swiss-relevance">
            <ShieldAlert size={17} />
            <div><span>SCHWEIZ-RELEVANZ</span><p>{selectedConflict.swissRelevance}</p></div>
          </div>
          <a href={selectedConflict.sources[0]?.url} target="_blank" rel="noreferrer" className="source-link">
            Quelle öffnen <ExternalLink size={14} />
          </a>
        </aside>
      </main>

      <section className="selected-briefing">
        <div className="selected-briefing__index">
          <span>BRUCHLINIE</span>
          <strong>{selectedConflict.index}</strong>
        </div>
        <div className="selected-briefing__body">
          <p className="eyebrow">WARUM DIESER SCHAUplatz ZÄHLT</p>
          <p>{selectedConflict.risk}. {selectedConflict.swissRelevance}</p>
        </div>
        <div className="source-stack">
          <span>QUELLEN / {selectedConflict.sourceDate}</span>
          {selectedConflict.sources.slice(0, 2).map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}<ExternalLink size={12} /></a>)}
        </div>
      </section>
        </>
      )}

      <section className={`module-deck module-deck--${activeView}`} style={{ backgroundImage: `linear-gradient(112deg, rgba(241, 237, 226, .96), rgba(241, 237, 226, .91)), url(${ATLAS_REFERENCE_URL})` }}>
        {activeView === "map" && (
          <div className="map-module-grid enter-brief">
            <div className="module-intro">
              <p className="eyebrow">KARTENLEGENDE / EVIDENZ</p>
              <h2>Unterstützung ist nicht gleich Beteiligung.</h2>
              <p>Die Karte trennt direkte Kriegsparteien, ausländische militärische Beteiligung, materielle Hilfe und diplomatisch-ökonomische Rückendeckung. Gestrichelte Linien markieren umstrittene Angaben oder Beziehungen mit unvollständiger öffentlicher Evidenz.</p>
              <div className="evidence-grid">
                <div><span className="evidence-mark evidence-mark--gesichert" /><strong>Gesichert</strong><small>Primärquelle oder breite, belastbare Bestätigung.</small></div>
                <div><span className="evidence-mark evidence-mark--gut-dokumentiert" /><strong>Gut dokumentiert</strong><small>Mehrere seriöse Berichte, aber kein vollständiger Primärnachweis.</small></div>
                <div><span className="evidence-mark evidence-mark--umstritten" /><strong>Umstritten</strong><small>Öffentlich erhobene Vorwürfe oder widersprüchliche Quellenlage.</small></div>
              </div>
            </div>
            <div className="regional-plates">
              {REGION_PLATES.map((plate) => (
                <article className={`region-plate region-plate--${plate.plate}`} key={plate.label}>
                  <span>{plate.label}</span>
                  <p>{plate.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeView === "scenarios" && (
          <div className="scenario-module enter-brief">
            <div className="module-headline wide">
              <div><p className="eyebrow">SCHWEIZ / 12–36 MONATE</p><h2>Vier plausible Leitszenarien, keine punktgenaue Vorhersage.</h2></div>
              <p>Die Gewichte beschreiben, welches Umfeld die Schweiz am stärksten prägen könnte. Sie werden durch den Wochenlauf nur bei belegter Veränderung verschoben und ergeben zusammen 100 Prozent.</p>
            </div>
            <div className="scenario-grid">
              {SCENARIOS.map((scenario) => (
                <article className={`scenario-card scenario-card--${scenario.tone}`} key={scenario.id}>
                  <div className="scenario-card__top"><span>{scenario.code}</span><strong>{scenario.probability}%</strong></div>
                  <div className="scenario-track"><span style={{ "--progress": `${scenario.probability}%` } as CSSProperties} /></div>
                  <h3>{scenario.title}</h3>
                  <p>{scenario.description}</p>
                  <div className="scenario-signal"><Signal size={14} /><span>{scenario.signals[0]}</span></div>
                  <small>{scenario.impact}</small>
                </article>
              ))}
            </div>
            <div className="scenario-method"><Info size={17} /><p>Eine Verschiebung um mehr als fünf Prozentpunkte braucht mindestens zwei unabhängige hochwertige Quellen oder einen klaren amtlichen Lagewechsel. Einzelne Schlagzeilen ändern keine Szenariogewichte.</p></div>
          </div>
        )}

        {activeView === "swiss" && (
          <div className="swiss-module enter-brief">
            <div className="module-headline wide"><div><p className="eyebrow">FAMILIENPLAN B / SCHWEIZ</p><h2>Vorsorge mit Vorlauf. Kein Alarmismus.</h2></div><p>Die folgenden Stufen ergänzen amtliche Kanäle. Nur eine konkrete Weisung einer zuständigen Schweizer Behörde kann die Stufe <strong>ROT</strong> auslösen.</p></div>
            <div className="alert-ladder">
              {FAMILY_ALERTS.map((alert, index) => (
                <article className={`alert-step alert-step--${alert.color}`} key={alert.code}>
                  <div className="alert-step__number">0{index + 1}</div>
                  <div className="alert-step__head"><span>{alert.code}</span><h3>{alert.title}</h3></div>
                  <p className="alert-trigger"><strong>Auslöser:</strong> {alert.trigger}</p>
                  <p className="alert-action"><Check size={15} />{alert.action}</p>
                </article>
              ))}
            </div>
            <div className="swiss-bottom-grid">
              <article className="preparedness-card">
                <PanelTitle kicker="GRUNDVORSORGE" title="72 Stunden bis eine Woche überbrücken" />
                <p>Die BWL-Orientierung: mindestens <strong>9 Liter Wasser pro Person</strong> für etwa drei Tage sowie persönliche, haltbare Lebensmittel für rund eine Woche. Der Vorrat dient zur Überbrückung vorübergehender Störungen — nicht zur Selbstisolation über lange Zeit.</p>
                <div className="preparedness-tags"><span>Wasser</span><span>Medikamente</span><span>Radio / DAB+ + UKW</span><span>Licht</span><span>Kontaktblatt</span><span>Notgepäck</span></div>
              </article>
              <article className="sources-card">
                <PanelTitle kicker="AMTLICHE KANÄLE" title="Woran Sie sich orientieren" />
                <div className="swiss-source-list">
                  {SWISS_SOURCES.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.acronym}><span>{source.acronym}</span><div><strong>{source.name}</strong><small>{source.topic}</small></div><ExternalLink size={14} /></a>)}
                </div>
              </article>
            </div>
          </div>
        )}

        {activeView === "workflow" && (
          <div className="workflow-module enter-brief">
            <div className="module-headline wide"><div><p className="eyebrow">N8N / VARIANTE B</p><h2>Prüfpaket statt automatischer Wahrheit.</h2></div><p>Der Wochenlauf sammelt öffentlich zugängliche Quellen, dokumentiert Fehler und Dubletten und erzeugt einen versionierten Vorschlag. Die Karte wird erst nach einer menschlichen Fachprüfung geändert.</p></div>
            <div className="workflow-rail" aria-label="Wöchentlicher n8n-Prüfprozess">
              {WORKFLOW_STEPS.map(({ step, title, text, icon: Icon }) => (
                <article className="workflow-node" key={step}><span>{step}</span><Icon size={20} /><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <div className="workflow-guardrails">
              <div><LockKeyhole size={18} /><p><strong>Kein Autopublish.</strong> Materiale Änderungen brauchen zwei unabhängige hochwertige Quellen oder einen klaren amtlichen Lagewechsel.</p></div>
              <div><Network size={18} /><p><strong>Keine Privatdaten.</strong> Familienadressen, Routen, Medikamente und Schutzraumdetails gehören nie in die Karten- oder Workflowdaten.</p></div>
              <div><FileCheck2 size={18} /><p><strong>Auditierbar.</strong> Jeder Vorschlag enthält Quelle, Abrufzeit, Evidenzstatus und Begründung für die Entscheidung.</p></div>
            </div>
          </div>
        )}
      </section>

      <footer className="atlas-footer">
        <div className="footer-brand"><FractureMark compact /><span>BRUCHLINIEN / 26</span></div>
        <p>Ein analytischer Atlas. Keine amtliche Warnplattform und keine Echtzeit-Kriegsführungskarte.</p>
        <a href="https://www.alert.swiss/de/home.html" target="_blank" rel="noreferrer">Amtliche Warnungen: Alertswiss <ExternalLink size={13} /></a>
      </footer>
    </div>
  );
}
