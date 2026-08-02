# n8n-Workflow in ein bestehendes Konto importieren

**Ja.** Der Workflow [`geopolitics-weekly-review.workflow.json`](../workflows/n8n/geopolitics-weekly-review.workflow.json) kann in eine bestehende n8n-Instanz importiert werden. Er ist als **review-first** Vorlage angelegt: Die Datei enthält einen Zeitplan und einen manuellen Teststart, bleibt aber beim Import deaktiviert und veröffentlicht keine Kartenänderung automatisch.

> **Sicherheitsprinzip:** Importieren ist nicht gleich Aktivieren. Testen Sie zuerst den manuellen Start und lassen Sie den Zeitplan deaktiviert, bis Abruf, Quellenqualität und Reviewprozess in Ihrer Instanz nachvollziehbar funktionieren.

## Empfohlener Importweg

Die n8n-Oberfläche kann JSON-Workflows sowohl aus einer lokalen Datei als auch von einer URL importieren. [1]

| Weg | Wann sinnvoll | Vorgehen |
|---|---|---|
| **Import from File** | Sie haben das Repository geklont oder die JSON-Datei heruntergeladen. | Im n8n-Editor einen neuen Workflow öffnen, oben rechts das Drei-Punkte-Menü wählen und **Import from File** auswählen. Danach `workflows/n8n/geopolitics-weekly-review.workflow.json` wählen. |
| **Import from URL** | Sie möchten die aktuelle Version direkt aus dem öffentlichen Repository laden. | Im Drei-Punkte-Menü **Import from URL** wählen und diese Rohdatei einfügen: `https://raw.githubusercontent.com/MarcWeibel1971/bruchlinien-26/main/workflows/n8n/geopolitics-weekly-review.workflow.json` |

Nach dem Import vergeben Sie einen eigenen Namen, beispielsweise `BRUCHLINIEN / 26 — Wochenprüfung (Produktion)`, und speichern den Workflow zunächst **inaktiv**.

## Was die Vorlage beim Import enthält

| Bereich | Voreinstellung | Bedeutung für Ihr Konto |
|---|---|---|
| Zeitplan | Montag, 07:30 Uhr, `Europe/Zurich` | Wird erst aktiv, wenn Sie den Workflow bewusst aktivieren. |
| Manueller Start | `Manueller Teststart` | Dient für einen kontrollierten Test über **Execute Workflow**. [2] |
| HTTP-Abrufe | Öffentliche Quellen, 30-Sekunden-Timeout, kein Auto-Fail | Die Basisvorlage benötigt dafür keine Zugangsdaten. |
| Credentials | Keine Secrets und keine n8n-Credentials eingebettet | Legen Sie optionale Credentials später lokal in Ihrer Instanz an. |
| Ergebnis | Review-Paket im Ausführungsergebnis; kein direkter Karten-Push | Es wird kein automatischer Commit, Pull Request oder Publish ausgelöst. |

Die Vorlage enthält nur die Header `User-Agent` und `Accept`; diese sind keine Geheimnisse. Sie dürfen den User-Agent auf eine erreichbare Projektkontaktadresse oder eine eigene Kennung anpassen, sofern dies mit den Nutzungsbedingungen der jeweiligen Quelle vereinbar ist.

## Sicherer Testlauf in sechs Schritten

1. Öffnen Sie nach dem Import die **Workflow Settings** und bestätigen Sie die Zeitzone `Europe/Zurich`.
2. Prüfen Sie den Knoten **Quellenregister**. Er enthält die abrufbaren Quellen und die thematische Zuordnung. Entfernen Sie Quellen, die Sie nicht verarbeiten dürfen oder die in Ihrem Netz nicht erreichbar sind.
3. Wählen Sie den Knoten **Manueller Teststart** und führen Sie den Workflow mit **Execute Workflow** aus. Der Manual Trigger ist genau für Tests vorgesehen, bevor ein automatischer Auslöser genutzt wird. [2]
4. Kontrollieren Sie im Ergebnis des Knotens **Antwort normalisieren**: `valid_fetch` sollte nur bei HTTP-Status 2xx/3xx und einer plausiblen Inhaltslänge `true` sein.
5. Kontrollieren Sie das Ergebnis von **Prüfpaket erstellen**. Erwartet werden `review_status: "REQUIRES_HUMAN_REVIEW"`, `automatic_publish: false` und gegebenenfalls eine Liste technischer Abruffehler. Ein Fehler ist ein Prüfhinweis, kein Grund für eine automatische Änderung.
6. Speichern Sie die Ausführung und entscheiden Sie außerhalb des Workflows über die Übernahme. Materielle Kartenänderungen benötigen weiterhin mindestens zwei unabhängige hochwertige Quellen oder einen klaren amtlichen Lagewechsel.

## Erst danach: Zeitplan aktivieren

Wenn der Testlauf nachvollziehbar ist, kann der Workflow aktiviert werden. Der enthaltene Schedule Trigger startet dann wöchentlich **montags um 07:30 Uhr** in der Zeitzone `Europe/Zurich`. Die Aktivierung führt weiterhin nur zur Erstellung eines Prüfpakets; sie ändert weder den veröffentlichten Kartenstand noch eine Familienwarnstufe.

| Prüffrage vor Aktivierung | Erwartete Antwort |
|---|---|
| Ist der Workflow noch review-first? | `automatic_publish: false` bleibt unverändert. |
| Sind nur zulässige Quellen enthalten? | Jede Quelle hat eine dokumentierte Nutzungs- und Abrufgrundlage. |
| Hat jemand die Freigabe? | Eine benannte Person prüft Evidenz, Quellen und Auswirkungen auf den Kartenstand. |
| Ist der Ablageweg klar? | Das Paket wird als Review-Anhang oder manuell versionierte JSON-Datei abgelegt. |

## Optional: GitHub- oder Benachrichtigungsanbindung

Die Basisvorlage schreibt absichtlich **nicht** nach GitHub und versendet keine E-Mails. Wenn Sie nach dem Review einen Pull Request, ein GitHub Issue oder eine Benachrichtigung erzeugen wollen, ergänzen Sie dies erst nach dem erfolgreichen manuellen Test.

Erstellen Sie notwendige Credentials direkt in Ihrer eigenen n8n-Instanz. n8n dokumentiert, dass Workflow-Exporte Credential-Namen und -IDs enthalten können; sensible Zugangswerte oder authentifizierende Header dürfen daher nicht in die Repository-Datei übernommen werden. [1] Vergeben Sie sprechende, aber nicht sensible Credential-Namen, nutzen Sie möglichst restriktive Tokens und fügen Sie Secrets niemals in den Code-Knoten oder in Pull Requests ein.

## Falls der Import scheitert

| Symptom | Wahrscheinliche Ursache | Sichere Abhilfe |
|---|---|---|
| `Import from URL` schlägt fehl | Instanz erreicht `raw.githubusercontent.com` nicht oder blockiert externe URLs. | JSON lokal herunterladen und **Import from File** nutzen. |
| Einzelne HTTP-Abrufe fehlschlagen | Quellen blockieren Rechenzentrums-IP-Adressen, haben sich geändert oder benötigen eine explizite Nutzungsfreigabe. | Quelle im Register markieren, nicht automatisch ersetzen und erst nach Prüfung anpassen. |
| Knoten unbekannt | n8n-Version ist deutlich älter als die Vorlage. | n8n aktualisieren oder den markierten Kernknoten in der UI auf die verfügbare Version migrieren. |
| Unerwartete Credentials erscheinen | Ein eigener Fork oder eine veränderte Datei enthält Credential-Referenzen. | Import abbrechen, JSON vor dem Import prüfen und ausschließlich die Repository-Originaldatei verwenden. |

## Referenzen

[1]: [n8n Docs – Export and import](https://docs.n8n.io/build/manage-workflows/export-and-import/)

[2]: [n8n Docs – Manual Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualworkflowtrigger/)
