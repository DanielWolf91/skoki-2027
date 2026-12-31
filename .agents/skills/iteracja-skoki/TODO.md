# Iteracja Skoki -- TODO

Statusy: `[x]` wdrożone w repo · `[ ]` do zrobienia / dalszy rozwój

Stan zweryfikowany na wersji **`v1.8.1`**.

## P0 -- Fundament gry

-   [x] P0-001 Przeanalizować istniejącą architekturę projektu (`work/podmuch/`).
-   [x] P0-002 Ustalić docelowe przeglądarki i platformy (desktop przeglądarka + standalone Windows `.exe`, iOS Safari z `apple-touch-icon` + PWA, Android).
-   [x] P0-003 Uporządkować sceny, zasoby i cykl renderowania (`render3d.mjs`, `conditions3d.mjs`, `surfaces3d.mjs`, `broadcast3d.mjs`).
-   [x] P0-004 Uruchomić grywalny prototyp skoczni (Wielka Krokiew + 18 profili FIS HS45–250).
-   [x] P0-005 Dodać zapis ustawień, rekordów lokalnych/globalnych (`records.json`) i postępów (`localStorage` + `IndexedDB`).

## P1 -- Fizyka skoku

-   [x] P1-001 Zdefiniować jednostki i układ współrzędnych.
-   [x] P1-002 Wdrożyć stały krok symulacji (`step`).
-   [x] P1-003 Zaimplementować najazd, pozycję dojazdową, mikrozabudowę toru i prędkość na progu.
-   [x] P1-004 Zaimplementować odbicie (czas, siła, docisk i sprężystość nart `skiDeflection`).
-   [x] P1-005 Zaimplementować zaawansowaną aerodynamikę lotu (w tym efekt przypowierzchniowy, turbulencje i kalibrację małych/normalnych skoczni).
-   [x] P1-006 Dodać sterowanie pozycją V, asymetrią nart i balansem.
-   [x] P1-007 Dodać wiatr stały, przestrzenny i podmuchy.
-   [x] P1-008 Dodać lądowanie, asymetryczny telemark LPM/PPM, podparcie i upadki.
-   [x] P1-009 Dodać kompensację za wiatr oraz belkę `1–10` z automatycznym doborem Jury do warunków (`recommendedGateForConditions`).
-   [x] P1-010 Przygotować testy regresji odległości i trajektorii (`work/verify-podmuch.cjs`).

## P2 -- Zawodnicy i animacje

-   [x] P2-001 Przygotować model zawodnika i rig (`athlete.glb`, `v27.glb`, `v28.glb`, 15 kości).
-   [x] P2-002 Dodać animację najazdu, kolejki oczekujących skoczków na tarasach belki FIS i odbicia.
-   [x] P2-003 Dodać animację lotu powiązaną z fizyką.
-   [x] P2-004 Dodać lądowanie, telemark z wybranej nogi, hamowanie, odpięcie nart z cieniem i upadki.
-   [x] P2-005 Dodać wyposażenie, PBR mikro-połysk tkaniny kombinezonu i personalizację (profile, kolory, `v27`/`v28`, kask, gogle, narty).

## P3 -- Środowisko i grafika

-   [x] P3-001 Opracować profil 3D Wielkiej Krokwi oraz pełnej bazy skoczni FIS z detalami zeskoku (`slopeDetails`: schody techniczne, maszty wiatromierzy, siatki B-net, pomosty sędziów odległości, wieża TV, namiot ratowniczy, głazy i flagi narodowe).
-   [x] P3-002 Przygotować materiały śniegu i lodu (`surfaces3d.mjs`, nieregularny/zabrudzony śnieg wybiegu, SSS, dwustopniowe glints, clearcoat nart/kasku/gogli).
-   [x] P3-003 Dodać ślady nart, rozpryski śniegu, `landingCloud`, `inrunMist` i `aeroTrails`.
-   [x] P3-004 Dodać oświetlenie dzienne, świt, zachód, noc, podwójną kaskadę cieni CSM 4096×4096 (`key` + `farKey`), wypalane GI (`venueLighting`) i wiązki reflektorów Mie.
-   [x] P3-005 Dodać warstwową mgłę dolinową, cienie chmur, opady, half-res SSR, SSGI, flary soczewkowe 3-ghost, starburst reflektorów, dzienny HDR bloom i kontrast TV S-curve bez ziarna.
-   [x] P3-006 Dodać góry z normalnymi urwisk i alpenglow (`makeMountainMaterial`), 3-poziomowy las LOD (`spruceImpostor`) i stadion z telebimem HalfFloat.

## P4 -- Stadion i publiczność

-   [x] P4-001 Przygotować system instancjonowanego tłumu (proporcje dorosłe ~1,76 m).
-   [x] P4-002 Dodać animacje kibiców, flag kraju gospodarza skoczni, rac z iskrami i błysków aparatów.
-   [x] P4-003 Dodać reakcje publiczności i doping (wyciszenie na belce, wzmożony ryk K/HS).

## P5 -- Kamery i transmisja

-   [x] P5-001 Dodać kamery najazdu, lotu, lądowania, klasyczną kamerę zza skoczka (styl SN2002) i FPS z kroplami/kryształkami na obiektywie.
-   [x] P5-002 Dodać automatycznego reżysera kamer z płynnym śledzeniem TV-próg.
-   [x] P5-003 Dodać powtórki `Minimal Glass Pill`, slow motion oraz swobodne obracanie rolką i zoom scrollem w powtórkach.
-   [x] P5-004 Dodać belki informacyjne, oznaczenia FIS co 5 m na bandach i zakładkę globalnych/lokalnych rekordów.
-   [x] P5-005 Pokazać analizę wybicia w powtórce TV: zwolnienie 0,35×, prędkość, moment i ocena wybicia.
-   [x] P5-006 Dodać laserową linię „Do pobicia” i rekordu obiektu na zeskoku wraz z dynamicznym błyskiem po jej przekroczeniu (`v1.8.1`).
-   [ ] P5-007 Dodać opcjonalny pre-jump intro (1.5–2 s najazdu kamery TV i prezentacji karty zawodnika przed startem).
-   [x] P5-008 Dodać teleobiektywową głębię ostrości (DoF bokeh tła z ochroną krawędzi skoczka) w reżyserowanych powtórkach TV na jakości `Ultra` / `Ultra (PC)` (`v1.8.1`).

## P6 -- Zawody

-   [x] P6-001 Dodać trening i swobodny skok.
-   [x] P6-002 Dodać kwalifikacje i konkurs indywidualny.
-   [ ] P6-003 Dodać pełny konkurs drużynowy (4×2 skoki), duety (Super Team 2×3 serie) oraz system KO w Turnieju Czterech Skoczni (25 par w 1. serii + 5 lucky losers).
-   [x] P6-004 Dodać klasyfikacje, statystyki i globalne/lokalne rekordy skoczni.
-   [x] P6-005 Dodać przygodowy tryb kariery i kolejne skocznie.

## P7 -- Sterowanie

-   [x] P7-001 Dodać klawiaturę, mysz oraz pełny ekran `Alt+Enter` na PC / Windows `.exe`.
-   [x] P7-002 Dodać sterowanie dotykowe i pełną responsywność iPhone 17 Pro (portret i poziom `874×402`).
-   [ ] P7-003 Rozbudować interaktywny samouczek pierwszego skoku, edytor przypisania klawiszy i natywną obsługę pada (Gamepad API: Xbox / DualSense).

## P8 -- Dźwięk

-   [x] P8-001 Dodać dźwięki nart, odbicia i lądowania (do dalszego zróżnicowania: porowaty lód toru vs miękki puch wybiegu).
-   [x] P8-002 Dodać przestrzenny wiatr i atmosferę stadionu.
-   [ ] P8-003 Dodać głosowe komunikaty spikera stadionowego / komentatora TV (ogłoszenia odległości, nowego lidera i rekordu skoczni).

## P9 -- Optymalizacja, wydania i testy

-   [x] P9-001 Dodać 3-poziomowy LOD lasu, sektory frustum cullingu `36×44 m`, culling instancji i zero-GC render loop.
-   [x] P9-002 Skompresować tekstury i modele (`venue.ktx2`, Basis, `deflate` `.bin`, progresywne profile `64 → 128 → 256` / `256 → 512 → 1024`).
-   [x] P9-003 Dodać presety jakości (`Wydajność` / `Automatyczny` / `Ultra` / `Ultra (PC)`), half-res SSR `0.5×` i skalowanie adaptacyjne (`gpuBudget`).
-   [ ] P9-004 Przeprowadzić pełne profilowanie `?perf=1` na fizycznym telefonie w najcięższej scenie (noc + śnieg + reflektory).
-   [ ] P9-005 Przetestować końcową wersję na fizycznym PC (`.exe` i przeglądarka), iOS Safari PWA i Androidzie.
-   [ ] P9-006 Leniwe ładowanie wariantów modelu `v27.glb.bin` (705 KB) i `v28.glb.bin` (723 KB) dopiero po wyborze modelu (~1,4 MB mniej na starcie).
-   [x] P9-007 Zbudować samodzielną wersję desktopową Windows x64 (`SKOKI-2027-Windows-x64.exe`, `npm run build:exe`) z wbudowanymi zasobami, ikoną `.ico`, manifestem High-DPI i trwałym zapisem profilu (`v1.8.1`).
