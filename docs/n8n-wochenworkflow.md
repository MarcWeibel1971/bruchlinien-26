# n8n-Wochenworkflow – Variante B: Prüfpaket statt automatischer Veröffentlichung

## Zweck

Die Datei [`workflows/n8n/geopolitics-weekly-review.workflow.json`](../workflows/n8n/geopolitics-weekly-review.workflow.json) erzeugt jeden Montag um **07:30 Uhr (Europe/Zurich)** ein strukturiertes Prüfpaket für die Lagekarte. Sie aktualisiert **niemals selbständig** die öffentliche Karte. Damit bleibt der Workflow fachlich belastbar, wenn Quellen widersprüchlich, verspätet, politisch interessengeleitet oder technisch unvollständig sind.

```mermaid
flowchart LR
    A[Zeitplan oder manueller Test] --> B[Quellenregister]
    B --> C[Öffentliche Quellen abrufen]
    C --> D[HTML/Text normalisieren]
    D --> E[Deduplizieren & Evidenz bewerten]
    E --> F[JSON-Prüfpaket]
    F --> G{Menschliche Fachprüfung}
    G -- Freigabe --> H[Änderung als Pull Request]
    G -- Zurückstellen --> I[Archiv / Begründung]
    H --> J[Veröffentlichter Kartenbestand]
```

## Quellenschichten

| Schicht | Rolle | Beispiele | Automatische Wirkung |
|---|---|---|---|
| **A – Amtlich / multilateral** | Hohe Evidenz für Schweiz-Lage, Energie und formelle Warnungen. | NDB, BWL, BACS, BABS/Alertswiss, IEA. | Kann eine fachliche Prüfung priorisieren; ändert aber nie allein die Karten- oder Familienwarnstufe. |
| **B – Etablierte Konfliktanalyse** | Einordnung von Konfliktdynamiken und Akteursbeziehungen. | CFR, International Crisis Group. | Liefert Kontext und Kandidaten für Quellenvergleich. |
| **C – Ergänzende Berichterstattung** | Tagesaktuelle Bestätigung, regionale Details und konkurrierende Perspektiven. | Nur nach expliziter Ergänzung im Quellenregister. | Darf allein keine materiale Kartenänderung auslösen. |

Das Workflow-Register enthält absichtlich eine kleine, überprüfbare Ausgangsmenge. Neue Quellen werden erst nach Lizenz-, Aktualitäts- und Vertrauensprüfung ergänzt. Weder soziale Medien noch anonyme Telegram-/X-Kanäle sind zugelassene Primärquellen für Kartenänderungen.

## Qualitätsgates

| Gate | Regel | Konsequenz bei Nichterfüllung |
|---|---|---|
| Technischer Abruf | HTTP-Status 2xx/3xx und mindestens 300 bereinigte Zeichen. | Quelle wird als Fehler protokolliert, nicht inhaltlich bewertet. |
| Deduplizierung | Identische kanonische URL wird einmal verarbeitet. | Doppelte Quelle wird verworfen. |
| Relevanz | Nur vorab definierte Themenhinweise (Versorgung, Energie, Cyber, Konflikt, amtliche Warnung) erzeugen hohe Priorität. | Eintrag bleibt dokumentiert, aber nicht als vorrangiger Kandidat markiert. |
| Materielle Änderung | Zwei unabhängige hochwertige Quellen **oder** ein klarer amtlicher Lagewechsel. | Keine Änderung an Konfliktstatus, Unterstützungsbeziehung, Szenariogewicht oder Warnstufe. |
| Menschliche Freigabe | Jede Änderung wird als Pull Request mit Quellen, Evidenzstatus und Begründung geprüft. | Das Paket bleibt im Archiv. |

> **Verbindliche Schutzregel:** Nur eine konkrete Weisung einer zuständigen Schweizer Behörde darf im Atlas eine persönliche Warnstufe **Rot** auslösen. Der Workflow erzeugt keine amtliche Alarmierung, keine Push-Mitteilung und keine Evakuierungsempfehlung.

## Import und Ablauf

1. In n8n den Workflow importieren und die Zeitzone `Europe/Zurich` prüfen.
2. Den Knoten **„Manueller Teststart“** ausführen. Das Ergebnis soll ein Objekt mit `review_status: REQUIRES_HUMAN_REVIEW` ergeben.
3. Das Prüfpaket als JSON exportieren und als `data/weekly-candidates/YYYY-MM-DD.review.json` in einem neuen GitHub-Branch ablegen.
4. Ein Pull Request dokumentiert jede vorgeschlagene Änderung mit mindestens URL, Quelle, Evidenzstatus, Auswirkung auf Kartenobjekte und möglicher Folge für die Schweiz.
5. Erst nach Review wird `data/published-state.json` geändert und die statische Karte neu gebaut.

Der Import enthält keine Zugangsdaten. Für eine spätere automatische Ablage als **Entwurf** kann ein GitHub-Knoten ergänzt werden; dazu wird eine separat verwaltete GitHub-Credential benötigt. Ein automatisches Mergen oder eine automatisierte Veröffentlichung bleibt absichtlich ausgeschlossen.

## Datenvertrag

Das Prüfpaket hat die folgenden Kernfelder:

```json
{
  "schema_version": "1.0.0",
  "run_id": "2026-08-03",
  "review_status": "REQUIRES_HUMAN_REVIEW",
  "quality_rules": {
    "automatic_publish": false,
    "corroboration_required_for_material_change": 2
  },
  "candidates": [
    {
      "candidate_id": "bruchlinien-2026-08-03-ch-bwl",
      "source_tier": "A",
      "evidence_tags": ["versorgung", "energie"],
      "status": "REQUIRES_HUMAN_REVIEW"
    }
  ]
}
```

Das veröffentlichte Kartenmodell enthält ausschliesslich geprüfte, von Collaborators freigegebene Änderungen. Candidate-Dateien bleiben nachvollziehbar, werden aber nicht durch die öffentliche Kartenoberfläche als bestätigte Tatsachen ausgegeben.

## Urheberrecht, Quellenethik und Datenschutz

Der Workflow speichert nur Quellmetadaten, technische Abrufdaten, einen begrenzten Arbeitsauszug und die URL. Er veröffentlicht keine fremden Volltexte erneut. Der Auszug ist Arbeitsmaterial für den Review und wird in einem öffentlichen Repository nicht als Ersatz für die Originalquelle geführt. Private Familienangaben, Schutzraumdaten, genaue Routen und Gesundheitsinformationen gehören weder in das Prüfpaket noch in GitHub.

## Referenzen

[1]: https://github.com/n8n-io/n8n "n8n: Fair-code Workflow-Automation, geprüfter Stand 2. August 2026"

[2]: https://github.com/n8n-io/n8n-docs "n8n Documentation, geprüfter Stand 2. August 2026"

[3]: https://github.com/ritik-prog/n8n-automation-templates-5000 "MIT-lizenzierter n8n-Vorlagenbestand; nur als Strukturreferenz geprüft, keine direkte Übernahme"
