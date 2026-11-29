# Przykład Skoczka 27 w SKOKACH 2027

## Kontrakt silnika

Projekt generuje wizualny model za pomocą `work/podmuch/build-athlete.py` i osadza wynik w `work/podmuch/athlete.glb`. Stan gry i animacja proceduralna są w `work/podmuch/dist/index.html`. `work/podmuch/render3d.mjs` używa Three.js, importuje GLB i pozycjonuje kości według aktualnej pozy. `work/podmuch/verify-athlete.mjs` sprawdza osadzenie pliku, rig, geometrię nart i wybrane pozy.

Szkielet zawiera kości `torso`, `neck`, `head` oraz pary `armL/R`, `forearmL/R`, `handL/R`, `thighL/R`, `shinL/R`, `bootL/R`. Kości mają `extras.restEnd`. Model używa kierunku +X dla ruchu do przodu, +Y dla góry i osi Z w poprzek. Zmiana modelu musi zachować kontrakt nazw, pozy spoczynkowej, skali oraz macierzy wiązania lub zmienić generator i renderer razem. Przed podmianą plików po eksporcie z Blendera porównaj te dane z bieżącym GLB.

Numery i barwy kombinezonu oraz detale powierzchni są generowane przez materiał Three.js. Narty, ślady i dopasowanie butów wynikają z geometrii w symulacji. Obecny zasób ma 162 408 trójkątów rozłożonych na dziewięć prymitywów i 15 kości. Przy zmianie LOD porównaj wygląd kasku, rąk, kolan i krawędzi nart oraz koszt sceny z trybunami.

## Kontrole z głównego katalogu projektu

```sh
python .agents/skills/human-sports-character-3d/scripts/validate_model.py work/podmuch/athlete.glb --require-skin --joint neck --joint bootL --joint bootR
python .agents/skills/human-sports-character-3d/scripts/validate_animations.py work/podmuch/athlete.glb
npm run build
node work/podmuch/verify-athlete.mjs
npm test
```

Oczekuj proceduralnej animacji wykonywanej podczas rozgrywki i powtórki. Brak osadzonych klipów GLB jest w tej konfiguracji informacją pomocną przy odczycie raportu.

Porównaj belkę, najazd, wybicie o właściwym i słabszym timingu, rozwarcie nart w locie, czysty telemark, lądowanie obunóż, upadek i oba typy hamowania. Sprawdź też noszenie nart po skoku, profil stroju oraz podium z kilkoma modelami. W powtórce zatrzymaj momenty przed kontaktem i po nim, obejrzyj wiązania, rzut cienia i ślady. Użyj `?perf=1` i `window.skokiPerf.report()` dla porównań tej samej skoczni, kamery i warunków. Oddzielny pomiar GPU i fizyczne urządzenie służą do ustalenia budżetu platformy.

Do techniki ruchu użyj skilla `skoki-narciarskie`, a przy nowych mapach i profilach skilla `tekstury-wysokiej-rozdzielczosci`.
