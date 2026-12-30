# AI.MATH

| Fassung | Deutsch | English | Wo bearbeiten? |
| --- | --- | --- | --- |
| Hauptseite | [ai.math.ms/de/](https://ai.math.ms/de/) | [ai.math.ms/en/](https://ai.math.ms/en/) | [`main`](https://github.com/ThomasNikolaus/ai.math/tree/main) |

Der Stand der [Dezember-Vorschau](https://github.com/ThomasNikolaus/ai.math/tree/6be41fe527c1d54582de6c172ed56d3f32e100ae) ist in der Git-Historie archiviert.

## Wo stehen die Texte?

Bitte Deutsch und Englisch gemeinsam pflegen. Die meisten Texte stehen unter `src/content/`. Einzelne Überschriften, Einleitungen und Linktexte stehen in der jeweiligen Vorlage unter `src/pages/`. Beim nächsten Build werden die HTML-Dateien und die Dateien unter `assets/` neu erzeugt. Deshalb immer die Quellen bearbeiten.

| Bereich | Text in `src/content/` | Vorlage in `src/pages/` |
| --- | --- | --- |
| Startseite | `home.json` | `home.tsx` |
| Forschung | `research.json` | `research.tsx` |
| Lehre | `teaching.json` | `education.tsx` |
| KI-Grundversorgung | `infrastructure.json` | `infrastructure.tsx` |
| Artikel von Thomas Kahle | `ki-horizonte.json`, `ki-horizonte.en.json` | `horizons.tsx` |
| Materialien und Veranstaltungen | `resources.json` | `resources.tsx` |
| Impressum und Datenschutz | Texte direkt in den Vorlagen | `imprint.tsx`, `privacy.tsx` |

Der Reiter **Infrastruktur** führt zum Vorschlag der Initiative zur KI-Grundversorgung. Von dort ist Thomas Kahles Artikel „Horizonte für souveräne KI“ erreichbar.

## Änderungen lokal ansehen

Benötigt werden Git, Node.js (Version 24 empfohlen) und pnpm 11.

```sh
git clone --branch main https://github.com/ThomasNikolaus/ai.math.git ai-math-live
cd ai-math-live
pnpm install --frozen-lockfile
```

Vor der Bearbeitung im gewünschten Ordner mit `git status` den Zweig prüfen und bei sauberem Arbeitsstand mit `git pull --ff-only` die neuesten Änderungen holen. Nach der Bearbeitung im selben Ordner die Seiten bauen, testen und den lokalen Server starten.

```sh
pnpm build
pnpm test
pnpm preview
```

Im Browser [Deutsch](http://127.0.0.1:4173/de/) und [Englisch](http://127.0.0.1:4173/en/) prüfen, auch den Sprachwechsel. **`pnpm preview` zeigt nur die lokal gebauten Dateien** und lädt nichts hoch. Nach jeder Textänderung erneut `pnpm build` ausführen und die Seite neu laden. Den lokalen Server mit Strg+C beenden.

Für eine teilbare Vorschau kann in einem eigenen Arbeitszweig nach dem Build mit `node scripts/share-preview.mjs` ein Export in `.build/serve/preview/` erstellt werden. Mit `node scripts/offline.mjs .build/AI.MATH-Vorschau.html` lässt sich dieser Export als einzelne HTML-Datei weitergeben.

## Die Hauptseite aktualisieren

- **Kleine Korrekturen** im Ordner `ai-math-live` auf `main` vornehmen. Dann wie oben bauen, testen und lokal prüfen.
- **Nach gemeinsamer Freigabe des Entwurfs** die Änderungen an den Quellen mit dem aktuellen Stand von `main` zusammenführen, etwa über einen Pull Request. Dabei zwischenzeitliche Änderungen an der Hauptseite berücksichtigen. Mit `pnpm build` eine reguläre Fassung erstellen und mit `pnpm test` prüfen. Die exportierten Dateien aus `preview/` enthalten Vorschauadressen und Suchmaschinenausschlüsse und sind für die Hauptseite ungeeignet.
- **Vor dem Push** mit `git status` und `git diff --cached --stat` prüfen, dass die beabsichtigten Quellen und die zugehörigen erzeugten Dateien einschließlich `generated-files.json` gemeinsam im Commit landen. GitHub Pages liefert die fertigen Dateien aus `main` aus. Ein zusätzlicher Build auf GitHub findet nicht statt.

## Technische Hinweise

- `src/site.ts` enthält Navigation, Namen sowie Links zu Seminar und Matrix. `src/components/` enthält gemeinsame Seitenelemente, `src/styles.css` die Bildschirm- und Druckansicht. Die Positionspapiere verweisen für Rückmeldungen auf den Matrix-Space.
- `src/routing.mjs` definiert die Sprachpfade und die Weiterleitungen alter Links. Frühere Fragen- und Diskussionsseiten führen zur jeweiligen Startseite. `src/metadata.mjs` enthält Seitentitel und Beschreibungen. Bei Änderungen der Vorschaugrafiken auch die PNG-Dateien aus `src/social-preview-*.svg` neu exportieren (1200 × 630 Pixel).
- Die Originale von Thomas Kahles Artikel liegen unter `src/documents/`. Der Build übernimmt das deutsche PDF. Die deutschen und englischen Artikeltexte haben dieselben Abschnittskennungen, Tabellen und Fußnoten.
- `generated-files.json` führt die erzeugten Dateien auf. Ältere CSS-, JavaScript- und Bilddateien mit einem Fingerabdruck im Namen bleiben erhalten, damit zwischengespeicherte Seiten funktionieren.
- GitHub Pages verwendet **Settings → Pages → Deploy from a branch → main → / (root)**. `CNAME` enthält `ai.math.ms`. `.nojekyll` sorgt für die direkte Auslieferung der statischen Dateien. DNS und HTTPS werden außerhalb des Builds verwaltet.
- Für absolute Adressen verwendet der Build zuerst `SITE_URL`, dann `CNAME` und zuletzt `https://thomasnikolaus.github.io/ai.math/`. Die reguläre Sitemap enthält die Sprachseiten der Hauptfassung. Die Fehlerseite und alte Weiterleitungen sind von der Indexierung ausgenommen.
