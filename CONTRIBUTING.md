# Beitrag zu BRUCHLINIEN / 26 leisten

Vielen Dank für Ihre Mitarbeit. Das Projekt behandelt Konflikte, Sicherheitsrisiken und persönliche Vorsorge. Deshalb ist sorgfältige Quellenarbeit wichtiger als Geschwindigkeit oder Reichweite.

## Beitragsprinzipien

| Prinzip | Erwartung |
|---|---|
| **Evidenz vor Narrativ** | Behauptungen brauchen eine nachvollziehbare Quelle. Unsichere Angaben werden als unsicher markiert. |
| **Keine Scheingenauigkeit** | Szenarien verwenden Bandbreiten, Annahmen und Frühindikatoren statt exakter Vorhersagen. |
| **Keine Alarmisierung** | Die Karte löst keine amtlichen Warnungen aus und darf keine Angstkommunikation verstärken. |
| **Privatsphäre zuerst** | Nie private Sicherheits-, Gesundheits- oder Familiendaten einreichen. |
| **Quellen respektieren** | Keine Volltexte Dritter kopieren; URL, Titel, Datum und kurze Einordnung genügen. |

## Geeignete Beiträge

Sie können Fehler in Kartenangaben melden, Quellen aktualisieren, Statusänderungen belegen, neue amtliche oder multilaterale Quellen vorschlagen, Dokumentation verbessern oder die Zugänglichkeit und Visualisierung der Anwendung stärken.

Für Konfliktdaten soll ein Pull Request mindestens diese Angaben enthalten:

| Feld | Erforderlicher Inhalt |
|---|---|
| Betroffenes Objekt | Konflikt-ID, Szenario-ID oder Schweiz-Modul. |
| Änderung | Präzise Beschreibung der zu ändernden Aussage. |
| Quellen | Vollständige URLs, Herausgeber, Titel und Datum. |
| Evidenzgrad | `Gesichert`, `Gut dokumentiert` oder `Umstritten`, jeweils mit Begründung. |
| Gegenprüfung | Zweite unabhängige Quelle oder Begründung für amtlichen Lagewechsel. |
| Wirkung | Karten-, Szenario- oder Schweiz-Auswirkung; keine Übertreibung. |

## Prüfpakete aus n8n

Wöchentliche Dateien unter `data/weekly-candidates/` sind **Kandidaten**, nicht veröffentlichte Tatsachen. Sie dürfen nur nach Review in den Kartenbestand überführt werden. Für eine materielle Änderung — etwa neue direkte Kriegspartei, Waffenlieferung, Eskalationsstatus oder Szenariogewicht — gelten zwei unabhängige hochwertige Quellen oder ein amtlicher Lagewechsel als Mindeststandard.

## Lokale Prüfung

Vor einem Pull Request führen Sie bitte aus:

```bash
pnpm check
pnpm build
```

Beschreiben Sie die ausgeführten Prüfungen im Pull Request. Wenn eine Änderung ein Kartenmodul betrifft, fügen Sie eine kurze Bildschirmbeschreibung oder einen Screenshot hinzu.

## Nicht zulässige Beiträge

Nicht akzeptiert werden doxxing, personenbezogene Krisenprofile, genaue Schutzraum- oder Fluchtinformationen, militärische taktische Anleitung, fremde Volltexte ohne Rechte, unbestätigte Social-Media-Behauptungen als alleinige Quelle sowie automatisch veröffentlichte Warnungen.
