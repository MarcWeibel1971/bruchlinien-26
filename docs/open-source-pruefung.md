# Open-Source-Prüfung für BRUCHLINIEN / 26

Die Recherche prüfte öffentliche GitHub-Repositories auf Aktivität, Lizenzklarheit und praktischen Nutzen. Sie dient der **Ideengewinnung**, nicht der unkontrollierten Übernahme fremden Codes oder fremder Datenbestände.

| Repository | Geprüfter Stand | Lizenz | Erkenntnis für dieses Projekt | Entscheidung |
|---|---:|---|---|---|
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | 199’017 Sterne, aktualisiert 2. August 2026 | Fair-code / eigene Lizenz | Aktuelle Kernknoten für Zeitplan, HTTP-Abruf und Code-Transformation; geeignet als Laufzeit- und Formatreferenz. | **Nutzen als Plattform und Dokumentationsreferenz.** Keinen n8n-Quellcode in dieses Repository kopieren. |
| [n8n-io/n8n-docs](https://github.com/n8n-io/n8n-docs) | 1’717 Sterne, aktualisiert 1. August 2026 | Fair-code / eigene Lizenz | Import-, Knoten- und Betriebsdokumentation. | **Als Dokumentationsreferenz nutzen.** |
| [ritik-prog/n8n-automation-templates-5000](https://github.com/ritik-prog/n8n-automation-templates-5000) | 464 Sterne, aktualisiert 2. August 2026 | MIT | Zeigt verbreitete Exportstruktur und die Kette Zeitplan → HTTP → Transformation → Review. | **Nur Strukturidee übernommen.** Der Workflow im Projekt ist eigenständig geschrieben. |
| [AnweshanGoswami/west-asia-war-2026](https://github.com/AnweshanGoswami/west-asia-war-2026) | 3 Sterne, aktualisiert 18. Juli 2026 | MIT | Interessantes Beispiel für Konfliktmonitoring, aber klein, modellgetrieben und nicht als belastbare Quellenbasis geeignet. | **Nicht integrieren.** Keine automatische Szenarioprognose daraus ableiten. |
| [shruti423/osint-conflict-monitoring-system](https://github.com/shruti423/osint-conflict-monitoring-system) | 1 Stern, aktualisiert 22. Juli 2026 | Keine Lizenz angegeben | Themenrelevant, aber ohne klare Lizenz und geringe Reife. | **Nicht integrieren.** |

## Konsequenz

Der Atlas nutzt bewusst **keine fremde OSINT- oder Prognose-Engine als Wahrheitsquelle**. Relevante Architekturideen sind klein gehalten: zeitgesteuerter Abruf, strukturierte Quelle, Nachvollziehbarkeit und menschlicher Review. Faktische Konfliktangaben verbleiben bei amtlichen, multilateralen oder fachlich etablierten Quellen; jede öffentliche Kartenänderung braucht eine belegte, versionierte Begründung.

## Lizenz- und Sicherheitsregel für Collaborators

Neue Abhängigkeiten oder Datenquellen benötigen vor dem Merge einen Eintrag mit Lizenz, Datenherkunft, Aktualisierungsintervall, Zugriffsbedingungen und einem Hinweis, ob personenbezogene oder schützenswerte Daten verarbeitet werden. Repositories ohne Lizenz oder mit unklarer Datenherkunft werden nicht übernommen.

