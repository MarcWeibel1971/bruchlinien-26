# Kartografische Datenbasis

Die neue Kartenebene verbindet eine **allgemein verfügbare geografische Grundkarte** mit einem redaktionell gepflegten geopolitischen Informationsmodell. Die Grundgeometrie liefert Länderflächen, Küstenlinien und administrative Grenzen; Konfliktzonen, Unterstützungswege, strategische Engpässe und Beschriftungen sind bewusst davon getrennt. So bleibt sichtbar, was Geografie ist und was analytische Einordnung darstellt.

| Ebene | Inhalt | Darstellungsregel |
|---|---|---|
| Staaten und Grenzen | Länderflächen, Küsten und administrative Grenzen | Gedämpftes Petrol; keine politische Aussage durch die Farbfläche allein |
| Konfliktraum | Kontextpolygone für die zwölf analysierten Systeme | Zinnober-Schraffur; schematisch, nicht als Frontlinie oder Gebietskontrolle zu lesen |
| Unterstützung | Belegte oder umstrittene externe Beziehungen | Linien nach Evidenzstatus; nur für das ausgewählte System hervorgehoben |
| Seewege | Strategische Engpässe und maritime Achsen | Ocker für Verkehrs-/Engpasskontext, nicht für Besitz- oder Hoheitsansprüche |
| Orte und Regionen | Ausgewählte Städte, Staaten und Großräume | Redaktionelle Beschriftung zur Orientierung; keine Vollständigkeitsbehauptung |

Die Ländergeometrie stammt aus **Natural Earth**. Natural Earth stellt vektorisierte Weltkarten in den Maßstäben 1:10m, 1:50m und 1:110m bereit und beschreibt den Datensatz als Public Domain. Die Detailkarte verwendet die für Webdarstellung geeignete 1:110m-Variante. Natural Earth weist darauf hin, dass die Standarddarstellung de-facto-Grenzen verwenden kann; die Karte erhebt daher keinen Anspruch auf eine rechtsverbindliche Darstellung von Grenzen, Souveränität oder territorialen Ansprüchen. [1]

> **Leseregel:** Konfliktzonen sind analytische Kontextflächen. Sie markieren weder Frontverlauf noch Gebietskontrolle und ersetzen keine amtliche oder operative Lagekarte.

## Implementierungsnotiz

Die Desktopansicht zeichnet Ländergrenzen, Kontextstaaten, Konfliktzonen, Seewege und Unterstützungsrouten direkt als Vektorebenen. Für schmale Bildschirme wird eine aus derselben offenen Datengrundlage gerenderte SVG-Kartenplatte verwendet. Dadurch bleiben Länderformen, Konfliktzentren und die wichtigsten Unterstützungsachsen auch ohne externe Kachel- oder Karten-API sichtbar; die Konfliktauswahl erfolgt weiterhin über das Register.

Die Kartenprüfung umfasst den Wechsel vom Ukraine-Dossier zum Jemen-/Rotes-Meer-Dossier: Fokuskoordinate, Dossier, Quellen, Konfliktmarker, Konfliktzone, Unterstützungslinien und maritime Engpässe wechseln gemeinsam. Die Ebenenschalter bleiben in der Vektorkarte verfügbar.

Im finalen Live-Test wurde die Ländergrenzen-Ebene aus- und wieder eingeblendet. Der Schalter wechselt dabei zwischen den expliziten Zuständen **„Grenzen ausblenden“** und **„Grenzen einblenden“**; die übrigen Evidenz- und Konfliktebenen bleiben davon getrennt.

## Referenzen

[1]: [Natural Earth – Free vector and raster map data](https://www.naturalearthdata.com/)
