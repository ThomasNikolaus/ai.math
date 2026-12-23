# AI.MATH

| Fassung | Deutsch | English | Wo bearbeiten? |
| --- | --- | --- | --- |
| Hauptseite | [ai.math.ms/de/](https://ai.math.ms/de/) | [ai.math.ms/en/](https://ai.math.ms/en/) | [`main`](https://github.com/ThomasNikolaus/ai.math/tree/main) |
| Vorschau zur Abstimmung | [Vorschau öffnen](https://ai.math.ms/preview/de/) | [Open preview](https://ai.math.ms/preview/en/) | [`preview/december-2026`](https://github.com/ThomasNikolaus/ai.math/tree/preview/december-2026) |

**Zum Gegenlesen reicht der Link.** Die Vorschau ist öffentlich abrufbar, auch ohne GitHub-Konto. Die Hauptseite verlinkt sie nicht. `noindex,nofollow` bittet Suchmaschinen, sie auszulassen. Vertrauliche Inhalte gehören dort nicht hin.

**Für Änderungen am Entwurf** den Zweig `preview/december-2026` wählen. Dort liegen die bearbeitbaren Texte und das Vorschauwerkzeug. Der Ordner `preview/` auf `main` enthält nur die fertigen Seiten. Ein Push in den Entwurfszweig allein ändert keine der beiden Onlinefassungen.

## Wo stehen die Texte?

Bitte Deutsch und Englisch gemeinsam pflegen. Die meisten Texte stehen unter `src/content/`. Einzelne Überschriften, Einleitungen und Linktexte stehen in der jeweiligen Vorlage unter `src/pages/`. Beim nächsten Build werden die HTML-Dateien und die Dateien unter `assets/` neu erzeugt. Deshalb immer die Quellen bearbeiten.

| Bereich | Text in `src/content/` | Vorlage in `src/pages/` |
| --- | --- | --- |
| Startseite | `home.json` | `home.tsx` |
| Forschung | `research.json` | `research.tsx` |
| Lehre | `teaching.json` | `education.tsx` |
| KI-Grundversorgung (Dezember-Entwurf) | `infrastructure.json` | `infrastructure.tsx` |
| Artikel von Thomas Kahle | `ki-horizonte.json`, `ki-horizonte.en.json` | `horizons.tsx` |
| Materialien und Veranstaltungen | `resources.json` | `resources.tsx` |
| Impressum und Datenschutz | Texte direkt in den Vorlagen | `imprint.tsx`, `privacy.tsx` |

Im Dezember 2026 führt der Reiter **Infrastruktur** auf der Hauptseite zu Thomas Kahles Artikel „Horizonte für souveräne KI“. In der [deutschen](https://ai.math.ms/preview/de/infrastruktur/) und [englischen Vorschau](https://ai.math.ms/preview/en/infrastructure/) führt er zum Vorschlag der Initiative. Von dort ist Kahles Artikel weiterhin erreichbar.

## Änderungen lokal ansehen

Benötigt werden Git, Node.js (Version 24 empfohlen) und pnpm 11. Wer die gemeinsame Vorschau aktualisieren möchte, arbeitet am einfachsten mit zwei getrennten Ordnern. Diese Befehle legen sie einmalig nebeneinander an.

```sh
git clone --branch preview/december-2026 https://github.com/ThomasNikolaus/ai.math.git ai-math-entwurf
git clone --branch main https://github.com/ThomasNikolaus/ai.math.git ai-math-live
cd ai-math-entwurf
pnpm install --frozen-lockfile
```

Vor der Bearbeitung im gewünschten Ordner mit `git status` den Zweig prüfen und bei sauberem Arbeitsstand mit `git pull --ff-only` die neuesten Änderungen holen. Nach der Bearbeitung im selben Ordner die Seiten bauen, testen und den lokalen Server starten.

```sh
pnpm build
pnpm test
pnpm preview
```

Im Browser [Deutsch](http://127.0.0.1:4173/de/) und [Englisch](http://127.0.0.1:4173/en/) prüfen, auch den Sprachwechsel. **`pnpm preview` zeigt nur die lokal gebauten Dateien** und lädt nichts hoch. Nach jeder Textänderung erneut `pnpm build` ausführen und die Seite neu laden. Den lokalen Server mit Strg+C beenden.

## Die gemeinsame Vorschau aktualisieren

1. **Entwurf sichern.** Im Ordner `ai-math-entwurf` auf `preview/december-2026` die geprüften Quellen und die dazu erzeugten Dateien gemeinsam committen und in diesen Zweig pushen. So können alle am gleichen Stand weiterarbeiten. Für eine reine Textänderung genügen in der Regel die folgenden Schritte. Vor dem Commit die Dateiliste prüfen.

   ```sh
   git status -sb
   git add -- src/ de/ en/ index.html assets/ generated-files.json
   git diff --cached --stat
   git commit -m "Update bilingual draft"
   git push origin preview/december-2026
   ```

2. **Vorschau erzeugen.** Nach dem Build im selben Ordner das folgende Skript ausführen. Es erstellt unter `.build/serve/preview/` eine eigene Fassung mit Vorschautiteln, separater Sprachwahl, Adressen unter `/preview/` und `noindex,nofollow`.

   ```sh
   node scripts/share-preview.mjs
   ```

3. **Nur die Vorschau übertragen.** Vom Entwurfsordner in die zweite Kopie wechseln. Vor dem Kopieren prüfen, dass `git status -sb` den Zweig `main` und keine lokalen Änderungen oder ausstehenden Commits zeigt.

   ```sh
   cd ../ai-math-live
   git status -sb
   git pull --ff-only
   ```

   ```sh
   mkdir -p preview
   cp -R ../ai-math-entwurf/.build/serve/preview/. preview/
   git add -- preview/
   git diff --cached --stat
   ```

4. **Prüfen und veröffentlichen.** In der Liste dürfen ausschließlich Pfade unter `preview/` stehen. Der Kopierbefehl erhält ältere Dateien. Falls eine Seite entfallen ist, die zugehörige alte HTML-Datei unter `preview/` gezielt mit `git rm` entfernen. Mit `pnpm preview` in `ai-math-live` lassen sich [Vorschau DE](http://127.0.0.1:4173/preview/de/) und [Vorschau EN](http://127.0.0.1:4173/preview/en/) vorab prüfen. Dann den Server beenden und nur die Vorschau veröffentlichen.

   ```sh
   git commit -m "Update bilingual preview" -- preview/
   git push origin main
   ```

5. Nach der Bereitstellung durch GitHub Pages die beiden Vorschau-Links oben öffnen und die Änderung prüfen. Die Hauptseite behält ihren bisherigen Inhalt.

Zum Weitergeben als einzelne HTML-Datei gibt es alternativ im Entwurfsordner nach Schritt 2 den Befehl `node scripts/offline.mjs .build/AI.MATH-Vorschau.html`. Die Datei lässt sich lokal öffnen, ohne etwas zu veröffentlichen.

## Die Hauptseite aktualisieren

- **Kleine Korrekturen** im Ordner `ai-math-live` auf `main` vornehmen. Bei der ersten Nutzung dort ebenfalls `pnpm install --frozen-lockfile` ausführen. Dann wie oben bauen, testen und lokal prüfen. Änderungen, die auch den Entwurf betreffen, dort ebenfalls nachziehen.
- **Nach gemeinsamer Freigabe des Entwurfs** die Änderungen an den Quellen mit dem aktuellen Stand von `main` zusammenführen, etwa über einen Pull Request. Dabei zwischenzeitliche Änderungen an der Hauptseite berücksichtigen. Mit `pnpm build` eine reguläre Fassung erstellen und mit `pnpm test` prüfen. Die exportierten Dateien aus `preview/` enthalten Vorschauadressen und Suchmaschinenausschlüsse und sind für die Hauptseite ungeeignet.
- **Vor dem Push** mit `git status` und `git diff --cached --stat` prüfen, dass die beabsichtigten Quellen und die zugehörigen erzeugten Dateien einschließlich `generated-files.json` gemeinsam im Commit landen. GitHub Pages liefert die fertigen Dateien aus `main` aus. Ein zusätzlicher Build auf GitHub findet nicht statt.
- **Wenn die gemeinsame Vorschau nicht mehr gebraucht wird**, den Ordner `preview/` auf `main` in einer eigenen Änderung entfernen und die Links in diesem README aktualisieren.

## Technische Hinweise

- `src/site.ts` enthält Navigation, Namen sowie Links zu Seminar und Matrix. `src/components/` enthält gemeinsame Seitenelemente, `src/styles.css` die Bildschirm- und Druckansicht. Die Positionspapiere verweisen für Rückmeldungen auf den Matrix-Space.
- `src/routing.mjs` definiert die Sprachpfade und die Weiterleitungen alter Links. Frühere Fragen- und Diskussionsseiten führen zur jeweiligen Startseite. `src/metadata.mjs` enthält Seitentitel und Beschreibungen. Bei Änderungen der Vorschaugrafiken auch die PNG-Dateien aus `src/social-preview-*.svg` neu exportieren (1200 × 630 Pixel).
- Die Originale von Thomas Kahles Artikel liegen unter `src/documents/`. Der Build übernimmt das deutsche PDF. Die deutschen und englischen Artikeltexte haben dieselben Abschnittskennungen, Tabellen und Fußnoten.
- `generated-files.json` führt die erzeugten Dateien auf. Ältere CSS-, JavaScript- und Bilddateien mit einem Fingerabdruck im Namen bleiben erhalten, damit zwischengespeicherte Seiten funktionieren.
- GitHub Pages verwendet **Settings → Pages → Deploy from a branch → main → / (root)**. `CNAME` enthält `ai.math.ms`. `.nojekyll` sorgt für die direkte Auslieferung der statischen Dateien. DNS und HTTPS werden außerhalb des Builds verwaltet.
- Für absolute Adressen verwendet der Build zuerst `SITE_URL`, dann `CNAME` und zuletzt `https://thomasnikolaus.github.io/ai.math/`. Die reguläre Sitemap enthält die Sprachseiten der Hauptfassung. Fehlerseite, alte Weiterleitungen und gemeinsame Vorschau sind von der Indexierung ausgenommen.
