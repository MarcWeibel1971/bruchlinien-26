# BRUCHLINIEN / 26

> **Ein evidenzorientierter, interaktiver Atlas zu Konfliktsystemen, Unterstützungsnetzwerken, Schweiz-Folgen und defensiver Familienvorsorge.**

![BRUCHLINIEN / 26](https://img.shields.io/badge/Status-Review--first-bf3b32?style=flat-square) ![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-173642?style=flat-square) ![Workflow](https://img.shields.io/badge/Workflow-n8n%20Review--first-b58945?style=flat-square)

## Was dieses Projekt leistet

BRUCHLINIEN / 26 visualisiert ausgewählte Konfliktsysteme als **analytische Lagekarte**. Die Karte trennt direkte Kriegsparteien, externe Unterstützungsbeziehungen und Evidenzstufen. Sie ergänzt die globale Lage um vier transparente Zukunftsszenarien für die Schweiz sowie einen defensiven Familienvorsorgeplan, der sich an offiziellen Schweizer Empfehlungen orientiert.

Das Projekt ist **keine amtliche Warnplattform**, keine Echtzeit-Kriegsführungskarte und keine Vorhersagemaschine. Es ersetzt weder [Alertswiss](https://www.alert.swiss/de/home.html), noch Weisungen von Bund, Kanton, Gemeinde oder Einsatzkräften.

| Baustein | Inhalt | Grundregel |
|---|---|---|
| Weltkarte | 12 Konfliktsysteme, Akteure, Unterstützung und Evidenzgrade. | Umstrittene Angaben werden sichtbar markiert, nicht als Tatsachen ausgegeben. |
| Szenarien | Vier wechselseitig ausschliessende Leitszenarien für zwölf bis 36 Monate. | Bandbreiten sind analytische Orientierung, keine punktgenauen Prognosen. |
| Schweiz | Versorgung, Energie, Cyber, Wirtschaft, Mobilität und Zivilschutz. | Amtliche Quellen erhalten Vorrang. |
| Familienplan B | Kontaktlogik, Vorrat, Warnstufen und Notfallplan-Vorlage. | Stufe Rot folgt ausschliesslich konkreten behördlichen Anweisungen. |
| n8n-Wochenlauf | Quellenprüfung, Deduplizierung, Evidenzbewertung und Review-Paket. | Keine automatische Veröffentlichung. |

## Schnellstart

Voraussetzung sind Node.js 22 und pnpm. Danach kann die Anwendung lokal gestartet werden:

```bash
pnpm install
pnpm dev
```

Für die Qualitätsprüfung stehen folgende Befehle bereit:

```bash
pnpm check
pnpm build
```

## Wöchentlicher Quellenprozess

Der importierbare Workflow liegt unter [`workflows/n8n/geopolitics-weekly-review.workflow.json`](workflows/n8n/geopolitics-weekly-review.workflow.json). Er läuft standardmässig montags um 07:30 Uhr in der Zeitzone `Europe/Zurich`, erzeugt jedoch **nur** ein Prüfpaket. Ein Review erfolgt über Pull Request und dokumentiert Quelle, Evidenzstatus, Änderung und Schweiz-Relevanz.

```mermaid
flowchart LR
    A[Zeitplan] --> B[Quellenregister]
    B --> C[Abruf & Normalisierung]
    C --> D[Deduplizierung & Evidenz]
    D --> E[Review-Paket]
    E --> F{Fachliche Freigabe}
    F -->|ja| G[Pull Request & Build]
    F -->|nein| H[Archiv mit Begründung]
```

Die vollständige Betriebsbeschreibung inklusive Qualitätsgates steht in [`docs/n8n-wochenworkflow.md`](docs/n8n-wochenworkflow.md). Eine konkrete, sichere Schritt-für-Schritt-Anleitung für den Import in ein bestehendes n8n-Konto steht in [`docs/n8n-import-bestehendes-konto.md`](docs/n8n-import-bestehendes-konto.md).

## Daten- und Quellenethik

Das Projekt arbeitet quellenorientiert. Amtliche Schweizer Stellen, multilaterale Organisationen und etablierte Konfliktanalyse-Institute werden priorisiert. Jede materielle Änderung benötigt mindestens zwei unabhängige hochwertige Quellen oder einen klaren amtlichen Lagewechsel. Wir veröffentlichen keine fremden Volltexte und keine privaten Informationen.

Besonders schutzbedürftig sind Familienadressen, Telefonnummern, Gesundheitsangaben, Schutzraumdaten, detaillierte Bewegungsrouten und Sicherheitsvorkehrungen. Solche Daten gehören **nie** in dieses Repository, in Issues oder in die Kartenoberfläche.

## Mitwirken

Beiträge sind willkommen. Bitte lesen Sie zuerst [`CONTRIBUTING.md`](CONTRIBUTING.md), die Quellenregeln und die [Open-Source-Prüfung](docs/open-source-pruefung.md). Neue Datenquellen, Konfliktänderungen und Szenariogewichte dürfen nur zusammen mit klarer Evidenz, einer Lizenz-/Nutzungsprüfung und einer knappen Begründung vorgeschlagen werden.

## Dokumentation

| Dokument | Zweck |
|---|---|
| [`docs/szenarien-schweiz-2026-2029.md`](docs/szenarien-schweiz-2026-2029.md) | Szenarien, Bandbreiten und Frühindikatoren für die Schweiz. |
| [`docs/familienvorsorge-plan-b.md`](docs/familienvorsorge-plan-b.md) | Defensiver Familienvorsorgeplan und Warnstufen. |
| [`docs/familiennotfallplan-vorlage.md`](docs/familiennotfallplan-vorlage.md) | Private, nicht zu veröffentlichende Planvorlage. |
| [`docs/n8n-wochenworkflow.md`](docs/n8n-wochenworkflow.md) | n8n-Architektur, Qualitätsgates und Importprozess. |
| [`docs/n8n-import-bestehendes-konto.md`](docs/n8n-import-bestehendes-konto.md) | Sicherer Import, Testlauf, Aktivierung und Credential-Grenzen im bestehenden n8n-Konto. |
| [`docs/cartography-data.md`](docs/cartography-data.md) | Geodatenbasis, Kartenebenen, Nutzungsgrenzen und Implementierungsprüfung. |
| [`docs/open-source-pruefung.md`](docs/open-source-pruefung.md) | Bewertung einschlägiger Open-Source-Ansätze und Lizenzgrenzen. |
| [`data/README.md`](data/README.md) | Datenvertrag für veröffentlichte Stände und wöchentliche Prüfkandidaten. |
| [`docs/github-actions-ci.yml.example`](docs/github-actions-ci.yml.example) | Bereite GitHub-Actions-Prüfung; nach dem ersten Push unter `.github/workflows/ci.yml` ablegen. |

## Lizenz

Der Anwendungscode und die selbst verfasste Dokumentation sind unter der [MIT-Lizenz](LICENSE) verfügbar. Kuratierte Datenstände und abgeleitete Strukturen stehen unter [CC BY 4.0](LICENSE-DATA.md), soweit keine Rechte Dritter entgegenstehen. Quellen bleiben bei ihren jeweiligen Rechteinhabern.

---

**Hinweis:** Bei konkreten Warnungen oder Notlagen sind die offiziellen Kanäle von [Alertswiss](https://www.alert.swiss/de/home.html), Bund, Kanton, Gemeinde und Einsatzkräften massgeblich.
