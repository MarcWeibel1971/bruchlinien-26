# Status des wöchentlichen Lageupdates

Der n8n-Workflow ist als importierbare Variante B vorbereitet und standardmässig **deaktiviert**. Nach dem Import wird er zunächst manuell getestet und erst nach erfolgreicher Prüfung der Quellabrufe aktiviert.

Für das ergänzende wöchentliche Lageupdate innerhalb von Manus wurde ein wiederkehrender Lauf für Montag 08:15 Uhr vorgesehen. Die technische Aktivierung ist erst möglich, nachdem das Webprojekt mindestens einmal veröffentlicht wurde. Diese Voraussetzung schützt davor, eine nicht erreichbare oder noch nicht überprüfte Anwendung mit einem Hintergrundlauf zu verbinden.

| Komponente | Sollzustand | Aktueller Status |
|---|---|---|
| n8n-Workflow | Montag 07:30 Uhr, Review-Paket, kein Autopublish | Importdatei bereit; Aktivierung durch n8n-Instanz erforderlich. |
| Wöchentlicher Lagebericht | Montag 08:15 Uhr, deutschsprachige Quellenprüfung | Wartet auf erste Veröffentlichung des Webprojekts. |
| Kartenänderung | Pull Request mit menschlicher Freigabe | Konzeptionell und dokumentarisch bereit. |

Nach der ersten Veröffentlichung wird der wöchentliche Lauf erneut eingerichtet. Bis dahin bleibt der Atlas vollständig nutzbar; der aktuelle Stand ist als initial kuratierte Version dokumentiert.
