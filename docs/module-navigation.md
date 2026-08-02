# Modulnavigation: Befund und Abnahme

## Reproduzierter Befund

Die Tabs änderten den internen Zustand bereits korrekt, ließen jedoch die Kartenarbeitsfläche dauerhaft oberhalb der jeweiligen Modulsektion stehen. Dadurch war der Wechsel zu **Szenarien**, **Schweiz** oder **Wochenlauf** im ersten Viewport nicht als eigenständige aktive Ansicht erkennbar.

## Korrektur

Die Kartenarbeitsfläche und das Konfliktdossier werden nur noch in der Ansicht **Karte** gerendert. Die drei anderen Module ersetzen diese Hauptansicht unmittelbar unter dem methodischen Hinweis.

## Live-Abnahme

Der Szenarien-Tab zeigt nach dem Wechsel unmittelbar die vier Szenarienkarten und den Methodikhinweis; die Kartenansicht ist nicht mehr oberhalb des Modulbereichs sichtbar.

Die Schweiz-Ansicht zeigt unmittelbar Warnstufen, Grundvorsorge und amtliche Schweizer Kanäle. Die Wochenlauf-Ansicht zeigt unmittelbar die fünf n8n-Prüfschritte und die drei Review-Grenzen. In beiden Fällen wird die Kartenarbeitsfläche nicht parallel gerendert.
