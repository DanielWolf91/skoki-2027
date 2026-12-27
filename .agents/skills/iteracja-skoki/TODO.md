# Iteracja Skoki -- TODO

Statusy: `[x]` wdrożone w repo · `[ ]` do zrobienia / dalszy rozwój

Stan zweryfikowany na wersji **`v1.6.1`** (`04f64a8`).

## P0 -- Fundament gry

-   [x] P0-001 Przeanalizować istniejącą architekturę projektu (`work/podmuch/`).
-   [x] P0-002 Ustalić docelowe przeglądarki i minimalne urządzenia (desktop, iOS Safari z `apple-touch-icon` + PWA, Android).
-   [x] P0-003 Uporządkować sceny, zasoby i cykl renderowania (`render3d.mjs`, `conditions3d.mjs`, `surfaces3d.mjs`, `broadcast3d.mjs`).
-   [x] P0-004 Uruchomić grywalny prototyp jednej skoczni (Wielka Krokiew + baza kolejnych skoczni HS45–250).
-   [x] P0-005 Dodać zapis ustawień i postępów (`localStorage` + opcjonalna synchronizacja).

## P1 -- Fizyka skoku

-   [x] P1-001 Zdefiniować jednostki i układ współrzędnych.
-   [x] P1-002 Wdrożyć stały krok symulacji (`step`).
-   [x] P1-003 Zaimplementować najazd i prędkość na progu.
-   [x] P1-004 Zaimplementować odbicie (czas, siła, docisk i sprężystość nart `skiDeflection`).
-   [x] P1-005 Zaimplementować aerodynamikę lotu.
-   [x] P1-006 Dodać sterowanie pozycją V i balansem.
-   [x] P1-007 Dodać wiatr i podmuchy.
-   [x] P1-008 Dodać lądowanie, telemark, podparcie i upadki.
-   [x] P1-009 Dodać kompensację za wiatr i belkę.
-   [x] P1-010 Przygotować testy regresji odległości i trajektorii (`work/verify-podmuch.cjs`).

## P2 -- Zawodnicy i animacje

-   [x] P2-001 Przygotować model zawodnika i rig (`athlete.glb`, `v27.glb`, `v28.glb`, 15 kości).
-   [x] P2-002 Dodać animację najazdu i odbicia (skalibrowaną w `v1.5.14–v1.5.15` pod sekwencję Vancouver 2010 i rig GLB).
-   [x] P2-003 Dodać animację lotu powiązaną z fizyką.
-   [x] P2-004 Dodać lądowanie, telemark, hamowanie i upadki.
-   [x] P2-005 Dodać wyposażenie i personalizację (profile, kolory, `v27`/`v28`, kask, gogle, narty).

## P3 -- Środowisko i grafika

-   [x] P3-001 Opracować profil 3D Wielkiej Krokwi (oraz zestaw skoczni z asynchronicznym przełączaniem i płynnym przejściem kamery).
-   [x] P3-002 Przygotować materiały śniegu i lodu (`surfaces3d.mjs`, SSS, dwustopniowe glints, clearcoat nart/kasku/gogli).
-   [x] P3-003 Dodać ślady nart, rozpryski śniegu, `landingCloud`, `inrunMist` i `aeroTrails`.
-   [x] P3-004 Dodać oświetlenie dzienne, świt, zachód, noc, wypalane GI (`venueLighting`) i wiązki reflektorów Mie.
-   [x] P3-005 Dodać mgłę (w tym wysokościową), cienie chmur, opady (`flurries`), `windStreaks`, `lipMist`, `iceMotes`, zorzę polarną i split-tone `colorGrade` bez ziarna.
-   [x] P3-006 Dodać góry, lasy i infrastrukturę (`makeMountainMaterial`, `makeSky`, stadion).

## P4 -- Stadion i publiczność

-   [x] P4-001 Przygotować system instancjonowanego tłumu (proporcje dorosłe ~1,76 m).
-   [x] P4-002 Dodać animacje kibiców, flag (w tym flagę `START`), rac z iskrami i błysków aparatów.
-   [x] P4-003 Dodać reakcje publiczności i doping (wyciszenie na belce, wzmożony ryk K/HS).

## P5 -- Kamery i transmisja

-   [x] P5-001 Dodać kamery najazdu, lotu, lądowania i FPS z winietą/szronem/shake.
-   [x] P5-002 Dodać automatycznego reżysera kamer.
-   [x] P5-003 Dodać powtórki i slow motion (chowane menu powtórki).
-   [x] P5-004 Dodać belki i grafiki wyników.
-   [x] P5-005 Pokazać analizę wybicia w powtórce TV: statyczna kamera boczna przy progu, zwolnienie 0,35×, prędkość, moment i ocena wybicia.
-   [ ] P5-006 Dodać linię „Do pobicia” na zeskoku (rekord obiektu / lider konkursu) i krótki błysk po jej przekroczeniu.
-   [ ] P5-007 Dodać opcjonalny pre-jump intro (1.5–2 s najazdu kamery przed startem).
-   [ ] P5-008 Dodać lekką głębię ostrości (DoF) w powtórkach TV na jakości `High`.

## P6 -- Zawody

-   [x] P6-001 Dodać trening i swobodny skok.
-   [x] P6-002 Dodać kwalifikacje i konkurs indywidualny.
-   [ ] P6-003 Dodać konkurs drużynowy i mieszany (rozbudowa formatów).
-   [x] P6-004 Dodać klasyfikacje i statystyki.
-   [x] P6-005 Dodać tryb kariery i kolejne skocznie.

## P7 -- Sterowanie

-   [x] P7-001 Dodać klawiaturę i mysz.
-   [x] P7-002 Dodać sterowanie dotykowe (z podniesionymi przyciskami mobilnymi `--touch-lift`).
-   [ ] P7-003 Rozbudować samouczek pierwszego skoku i edytor przypisania klawiszy.

## P8 -- Dźwięk

-   [x] P8-001 Dodać dźwięki nart, odbicia i lądowania (do dalszego zróżnicowania: lód vs miękki puch).
-   [x] P8-002 Dodać wiatr i atmosferę stadionu (wzmocniony doping K/HS w `v1.5.18`).
-   [ ] P8-003 Dodać krótkie komunikaty spikera / ogłoszenia odległości i rekordów.

## P9 -- Optymalizacja i testy

-   [x] P9-001 Dodać LOD (`detailChunks`), culling i instancing.
-   [x] P9-002 Skompresować tekstury i modele (`venue.ktx2`, Basis, `deflate` `.bin`, progresywne profile `64 → 128 → 256` / `256 → 512 → 1024`).
-   [x] P9-003 Dodać presety jakości (`Low` / `Medium` / `High`) i skalowanie adaptacyjne (`renderScaleSteps`, `gpuBudget`).
-   [ ] P9-004 Przeprowadzić pełne profilowanie `?perf=1` na docelowym telefonie (najcięższa scena: noc + śnieg + reflektory).
-   [ ] P9-005 Przetestować końcową wersję na fizycznym PC, iOS Safari (ikona `apple-touch-icon` + fullscreen PWA) i Androidzie.
-   [ ] P9-006 Leniwe ładowanie wariantów modelu `v27.glb.bin` (705 KB) i `v28.glb.bin` (723 KB) — obecnie pobierane równolegle z modelem głównym (~1,4 MB do oszczędzenia przy starcie).

## Audyt wydajności P9 (`v1.6.1`)

- **Punkt startowy `index.html`**: `188 KB` (szybki ekran ładowania + `manifest.webmanifest` + ikony `apple-touch-icon.png` `52 KB`, `icon-192.png` `56 KB`, `icon-512.png` `344 KB`).
- **Katalog `game-assets/`**: `22 MB` (31 plików), ładowane warstwowo:
  - niski profil na start: `surface-64.bin` (`118 KB`), `venue-256.bin` (`542 KB`),
  - wysoki profil w tle: `surface-256.bin` (`1.0 MB`), `venue-1024.bin` (`4.9 MB`) lub `venue.ktx2` (`4.1 MB`),
  - główne paczki JS: `graphics.js` (`961 KB`), `game.js` (`543 KB`), `career.js` (`164 KB`), `multiplayer.js` (`21 KB`), `decoder.js` (`4.4 KB`).
- **Telemetria i adaptacja GPU**: `gpu-budget.mjs` (`EXT_disjoint_timer_query_webgl2`, odczyt co 5 klatek bez blokowania CPU) steruje poziomem redukcji `renderScaleSteps = [1, 0.87, 0.75, 0.65, 0.56]`, `reducedEffects` wyłącza GTAO i `colorGrade`, a `window.skokiPerf` działa pod `?perf=1`.
- **Cząsteczki (`conditions3d.mjs`)**: 11 emiterów (`flurries`, `spray`, `breathVapor`, `lipMist`, `stadiumFlares`, `crowdFlashes`, `inrunMist`, `landingCloud`, `windStreaks`, `aeroTrails`, `iceMotes`) — po 1 draw call na aktywny emiter, ukrywane gdy niepotrzebne i skalowane według `settings.quality`.
