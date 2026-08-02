# Datenvertrag

Das Verzeichnis unterscheidet zwischen veröffentlichtem Kartenstand und wöchentlichen Prüfkandidaten.

| Pfad | Status | Bedeutung |
|---|---|---|
| `published-state.json` | Veröffentlicht | Audit-Metadaten des derzeitigen Kartenstands. |
| `weekly-candidates/*.review.json` | Nicht veröffentlicht | Output des n8n-Wochenlaufs; ausschliesslich für die fachliche Prüfung. |
| `changelog/` | Nachvollziehbarkeit | Freigegebene Änderungen mit Quellenbegründung. |

Eine Candidate-Datei ist keine Quelle für die Oberfläche. Erst ein gemergter Pull Request darf den Kartenbestand oder die Szenariogewichte ändern.
