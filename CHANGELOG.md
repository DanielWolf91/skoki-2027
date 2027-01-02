# Historia zmian — SKOKI 2027

Pełna lista zmian od początku rozwoju aplikacji (od najnowszego wydania).
Zasada wersjonowania: `major.minor.patch` — od `v1.5.0` każda publikowana zmiana podbija `patch` o `+1`, a po osiągnięciu `20` rośnie `minor` i `patch` wraca do `0` (np. `1.5.20` → `1.6.0`).

---

## Seria 1.8 — Detale zeskoku, grafika PC i desktop

- **`v1.8.14`** *(2027-01-02)* — Nowe wzory i wizualizacje 3D sprzętu w karierze (Blender 5.3.1 Cycles, atlas HD `2400×1530`, `242 KB` WebP w `career-gear-variants.webp`, generator `build-career-gear-blender.py`): 10 unikalnych wzorów nart skokowych (od pasów klubowych i biało-czerwonych szewronów po tkany karbon ze złotem i perłowy `Flight Elite`), 10 nowoczesnych butów skokowych FIS (wysoka cholewka, karbonowa pięta, przedni pin, rzepy → klamry CNC na poz. 8–10) oraz 10 precyzyjnych wiązań CNC/FIS (płyta ze śrubami, zaczep na pin, przegubowy klin i spiralna linka bezpieczeństwa) + odświeżony showroom `.career-loadout` w stylu **Czysta Transmisja** i zsynchronizowane palety w `career-gear-finishes.json`.
- **`v1.8.13`** *(2027-01-02)* — Minimalistyczny redesign UX centrum kariery w stylu **Czysta Transmisja** (na dotychczasowym layoucie, `career.mjs` + `career.css`): scalony górny pasek profilu z inicjałami, pigułką cyklu i pigułką zasobów (`Budżet · Pkt · Media`), bezramkowy lewy rail i podzakładki w stylu Glass Pill, scalona karta **Gotowość i forma** ze smukłymi paskami postępu i 2-kolumnową siatką treningów oraz jeden cichy blok **Tydzień w skrócie** ze skrótami (`Dziennik`, `Portal`, `Przygoda`, `Kalendarz`) zamiast 4 osobnych kart. ([`f9ff39b`](https://github.com/DanielWolf91/skoki-2027/commit/f9ff39b5ae73a1fa0cfa66d04a23c90e00aa68af))
- **`v1.8.12`** *(2027-01-02)* — Poprawka menu **Więcej** na karcie wyniku na telefonach (`.phone-result-menu`): przyciski (`Powtórka rekordu`, `Strefa wyników`, `Menu główne`) mają teraz pełną szerokość bez ucinania napisów (`width: max-content`, `min-width: 190px`, `white-space: nowrap`, wyrównanie do lewej). ([`c7a9d06`](https://github.com/DanielWolf91/skoki-2027/commit/c7a9d06fd4d6e4f76d58b9b1d3406a5925ab0480))
- **`v1.8.11`** *(2027-01-02)* — Poprawka skinningu i pozycji modelu **`29gemini`**: przebudowa `v29gemini.glb` bezpośrednio na dokładnym szkielecie, wagach i niekwantyzowanych pozycjach z `v28.glb` (usunięcie błędu kolejności kości i przesunięcia pozycji po `meshopt`), automatyczne przemapowanie `skinIndex` po nazwie kości w `attachOutfits()` (`render3d.mjs`) oraz test porównujący bryłę `v29gemini` z `v28` we wszystkich 7 pozach w `verify-athlete.mjs`. ([`ac39203`](https://github.com/DanielWolf91/skoki-2027/commit/ac39203e011a6d6f8a61764b5cc55d20f634baa0))
- **`v1.8.10`** *(2027-01-02)* — Dodano model skoczka **`29gemini`** (`v29gemini`) jako opcjonalny wariant w edytorze zawodnika i na liście profili (obok `Klasycznego`, `V27`, `V28` i `29gpt`): źródłowy rig **57 kości** w Blenderze 5.3.1 (`work/podmuch/29gemini.blend`), runtime'owy `work/podmuch/athlete-kit/v29gemini.glb` (**407 KB**, WebP + meshopt) z dwustronną matową teksturą kombinezonu (przód z plastronem `24`, tył V-burst bez odbicia). ([`969d1b3`](https://github.com/DanielWolf91/skoki-2027/commit/969d1b323c99bd9561c7d91b4e29d1c13f10f014))
- **`v1.8.9`** *(2027-01-02)* — Naprawa powtórki FPS: twarz, kask i gogle nie zasłaniają obrazu z kamery w głowie skoczka. Tryb zgodności 2D pomija obiekty dostępne wyłącznie w WebGL. ([`7e5c1d1`](https://github.com/DanielWolf91/skoki-2027/commit/7e5c1d10b74bded495963b5167ae639e7f088c52))
- **`v1.8.8`** *(2027-01-02)* — Model skoczka **29gpt** z Blendera, z poprawionymi proporcjami, matową tkaniną i strojami **Stalowy błękit** oraz **Kasztan** w kreatorze ([`d269c00`](https://github.com/DanielWolf91/skoki-2027/commit/d269c002f735d192b20659ef1b442174558229b0)).
- **`v1.8.7`** *(2027-01-01)* — Urealniona fizyka skoku NPC w karierze i zawodach (`simulatedJump`, `cpuActor`): usunięcie sztywnego `timing: 1` (zbyt mocne wybicie u każdego rywala) oraz idealnego `idealFlightPitch`. Dystans zależy teraz głównie od jakości lotu (~65%) zamiast samego odbicia (~35%), niższy i płynniejszy łuk parabolowy nad bulą, naturalna praca kąta lotu i lekkie wahania u słabszych skoczków.
- **`v1.8.6`** *(2027-01-01)* — Nowy 360° pierścień gór i tła z **Blendera 5.3.1** (`mountains-models.mjs`, `mountains-v1.json`, `132.4 KB`, `7 466` tris): ostre szczyty alpejskie (`Alpine_Peak_Hero`), masywy skalne (`Rocky_Massif`), skaliste wychodnie (`Snowy_Cliff_Outcrop`) oraz przedgórze (`Distant_Foothill_Ridge`) korzystające z shadera `makeMountainMaterial` (tekstury skał/śniegu, mgła dolinowa i zachód słońca `alpenglow`) ([`5c33b03`](https://github.com/DanielWolf91/skoki-2027/commit/5c33b03))
- **`v1.8.5`** *(2027-01-01)* — Nowe modele otoczenia skoczni z **Blendera 5.3.1** (bez zmiany świerków, zgodnie z decyzją): budka **`FIS TIMING`**, chata górska z ciepłymi oknami ze szprosami i drzwiami, namiot **`RACE SERVICE`** z odciągami i 3 parami nart skokowych, stalowa wieża **`TV`** z drabiną i tabliczką, rzeźbione głazy granitowe z dopasowaną czapą śniegu (`×18`) oraz drewniane ławki ze śniegiem (`scenery-models.mjs`, `scenery-v2.json`, `158.4 KB`) ([`1c6e28a`](https://github.com/DanielWolf91/skoki-2027/commit/1c6e28a))
- **`v1.8.4`** *(2027-01-01)* — Nowy model kibica 3D z **Blendera 5.3.1** (`1.74 m` zamiast `1.42 m`, `LOD0` `2 557` verts / `4 880` tris, `LOD1` `685` / `1 292`): wyrzeźbiona twarz (żuchwa, kości policzkowe, oczy z białkiem/źrenicą/powieką, łukowe brwi, nos ze skrzydełkami, uśmiech, uszy), włosy wystające spod prążkowanej czapki (różne kolory), podniesione gogle z oprawką i paskiem, zamek kurtki i gumowe podeszwy butów + lekkie instancjowane rekwizyty tłumu w `supporters.mjs`: falujące **flagi narodowe**, **trąbki kibica**, **aparaty DSLR** i **transparenty** (`POLSKA!`, `LEĆ!`, `BRAWO!`, `GO! GO!`) ([`c520559`](https://github.com/DanielWolf91/skoki-2027/commit/c520559))
- **`v1.8.3`** *(2026-12-31)* — Naprawa obrotu, zoomu i resetu kamery w zatrzymanej powtórce ([`79f5705`](https://github.com/DanielWolf91/skoki-2027/commit/79f5705))
- **`v1.8.2`** *(2026-12-31)* — Niskie gałązki świerkowe FIS wciśnięte w śnieg, przerywana czerwona linia HS i większe, proporcjonalne oznaczenia metrów na bandach ([`54ea33f`](https://github.com/DanielWolf91/skoki-2027/commit/54ea33f))
- **`v1.8.1`** *(2026-12-31)* — Update grafiki 3D: relief normalnych i alpenglow gór, dwuwarstwowy połysk mikrofibry kombinezonu i sprzętu PBR, szmaragdowy rdzeń HDR + błysk po przekroczeniu linii lidera/rekordu (`P5-006`), głębia ostrości (DoF) w powtórkach TV (`P5-008`), tryb desktopowy (`?desktop=1`, domyślne `Ultra (PC)`, `Alt+Enter` pełny ekran) oraz builder samodzielnego pliku Windows `.exe` (`npm run build:exe`) ([`decff3b`](https://github.com/DanielWolf91/skoki-2027/commit/decff3b))
- **`v1.8.0`** *(2026-12-31)* — Bogatsze detale wokół zeskoku (`slopeDetails`): schody techniczne, maszty wiatromierzy, siatki bezpieczeństwa B-net, pomosty mierniczych odległości, wieża TV, namiot techniczny/ratowniczy, głazy i flagi narodowe ([`a7017c8`](https://github.com/DanielWolf91/skoki-2027/commit/a7017c8))

## Seria 1.7 — Interfejs Glass Pill, Fizyka 2.0 i optymalizacja silnika

- **`v1.7.20`** *(2026-12-31)* — Realistyczny nieregularny/zabrudzony śnieg wybiegu, dzienny HDR bloom, starburst reflektorów, multi-ghost flary soczewkowe, mgła dolinowa i kontrast TV S-curve ([`ca3499a`](https://github.com/DanielWolf91/skoki-2027/commit/ca3499a))
- **`v1.7.19`** *(2026-12-31)* — Naprawa czarnych plam na telebimie (`HalfFloatType`, `DepthTexture`, `fog: false`, wycentrowanie nieba i odsunięcie od ramy) ([`02ec4b7`](https://github.com/DanielWolf91/skoki-2027/commit/02ec4b7))
- **`v1.7.18`** *(2026-12-31)* — Naprawa błędu uruchamiania (78%) na skoczniach innych niż Zakopane (TDZ `gpu`) ([`fe32e7f`](https://github.com/DanielWolf91/skoki-2027/commit/fe32e7f))
- **`v1.7.17`** *(2026-12-31)* — Naprawa błędu `ssrPass.render` (`null readBuffer`) w trybie `Ultra` ([`bf88680`](https://github.com/DanielWolf91/skoki-2027/commit/bf88680))
- **`v1.7.16`** *(2026-12-31)* — Optymalizacja silnika 3D: 3-poziomowy LOD lasu (`spruceImpostor`), podział cieni statyczne/dynamiczne, half-res SSR `0,5×`, ciaśniejsze sektory frustum cullingu i pętla renderowania zero-GC ([`27ccdf7`](https://github.com/DanielWolf91/skoki-2027/commit/27ccdf7))
- **`v1.7.15`** *(2026-12-30)* — Mniejsza gęstość gałązek świerkowych na zeskoku ([`9bcccec`](https://github.com/DanielWolf91/skoki-2027/commit/9bcccec))
- **`v1.7.14`** *(2026-12-30)* — Przywrócenie band sponsorskich z nowymi znacznikami metrów oraz przebudowana belka startowa FIS ze skoczkami czekającymi na stopniach ([`60ec445`](https://github.com/DanielWolf91/skoki-2027/commit/60ec445))
- **`v1.7.13`** *(2026-12-30)* — Drewniane bandy zeskoku FIS z barierką, tabliczkami metrów i 3D gałązkami świerkowymi ([`0223591`](https://github.com/DanielWolf91/skoki-2027/commit/0223591))
- **`v1.7.12`** *(2026-12-30)* — Naprawa układu przycisków, menu i `safe-area` na iPhone 17 Pro (pion i poziom `874×402`) ([`65a30dc`](https://github.com/DanielWolf91/skoki-2027/commit/65a30dc))
- **`v1.7.11`** *(2026-12-30)* — Kalibracja wiatru na małych skoczniach oraz automatyczna belka Jury (`1–10`) dopasowana do warunków ([`4aa9910`](https://github.com/DanielWolf91/skoki-2027/commit/4aa9910))
- **`v1.7.10`** *(2026-12-30)* — Zakładka globalnych rekordów z GitHuba (`records.json` + Worker `/api/records`), naprawa widoczności przycisków wyniku, obrót rolką i zoom scrollem w powtórkach, spójne rozmiary menu ([`2a94484`](https://github.com/DanielWolf91/skoki-2027/commit/2a94484))
- **`v1.7.9`** *(2026-12-30)* — Zapis rekordu skoczni od razu po ustanym wylądowaniu (bez czekania na noty) ([`44670fa`](https://github.com/DanielWolf91/skoki-2027/commit/44670fa))
- **`v1.7.8`** *(2026-12-30)* — Nowe menu powtórek **Minimal Glass Pill** (usunięto przycisk „Błąd w locie”) i spójny styl Glass Pill dla wszystkich menu gry ([`a7237ec`](https://github.com/DanielWolf91/skoki-2027/commit/a7237ec))
- **`v1.7.7`** *(2026-12-30)* — Światło, cienie i odbicia 3D: PCSS, Contact Shadows, nocne podwójne cienie, SSR 12-krokowy, PMREM stadionu, SSS/Glint śniegu, światła lokalne i auto-ekspozycja ([`dc3b050`](https://github.com/DanielWolf91/skoki-2027/commit/dc3b050))
- **`v1.7.6`** *(2026-12-30)* — Płynne podążanie kamery TV-Próg na powtórce zamiast cięcia na TV-Profil ([`be52c6b`](https://github.com/DanielWolf91/skoki-2027/commit/be52c6b))
- **`v1.7.5`** *(2026-12-30)* — Zaawansowana fizyka skoku i sterowania: profile FIS, śnieg/lód, wiatr 3D, wektor wybicia, faza przejścia i kontra boczna ([`9af6ddf`](https://github.com/DanielWolf91/skoki-2027/commit/9af6ddf))
- **`v1.7.4`** *(2026-12-30)* — Fizyka i Animacje 2.0 (pakiet 1–6): asymetria nart, poduszka/flare za HS, warstwowy wiatr, mikro-korekty dłoni, reakcje, kompresja i wzrok na rozbiegu ([`9a7ec94`](https://github.com/DanielWolf91/skoki-2027/commit/9a7ec94))
- **`v1.7.3`** *(2026-12-30)* — Widoczna belka i ścianka po starcie, blokada kamery nad podłożem oraz asymetryczny telemark lewa/prawa noga (`LPM`/`PPM`) ([`a1a5834`](https://github.com/DanielWolf91/skoki-2027/commit/a1a5834))
- **`v1.7.2`** *(2026-12-30)* — Obrót 3D zawodnika wokół własnej osi, czyste okno pogody, `R` = powrót na belkę / `ESC` = menu bez zmiany pogody oraz naprawa menu na telefonie ([`4e06335`](https://github.com/DanielWolf91/skoki-2027/commit/4e06335))
- **`v1.7.1`** *(2026-12-30)* — Spójne okna paneli górnego paska bez pasków przewijania ([`daca0e2`](https://github.com/DanielWolf91/skoki-2027/commit/daca0e2))
- **`v1.7.0`** *(2026-12-30)* — Wyłączenie muzyki rekordu, usunięcie pierścienia lądowania i natychmiastowe otwieranie menu zawodnika oraz kamery ([`ff29c03`](https://github.com/DanielWolf91/skoki-2027/commit/ff29c03))

## Seria 1.6 — PWA, tekstury HD, Ultra (PC) i przygodowa kariera

- **`v1.6.20`** *(2026-12-30)* — 6 nowych efektów 3D/TV oraz optymalizacja kodu multiplayer ([`192d96f`](https://github.com/DanielWolf91/skoki-2027/commit/192d96f))
- **`v1.6.19`** *(2026-12-30)* — Tone mapping AgX, Reverse Depth, podwójna kaskada CSM, cienie `BatchedMesh`, WGSL compute, 4400 płatków śniegu GPU i Meshopt ([`3cfb0df`](https://github.com/DanielWolf91/skoki-2027/commit/3cfb0df))
- **`v1.6.18`** *(2026-12-30)* — Przygodowy tryb kariery: mapa touru, rywal-nemesis, wyzwania dnia, kronika i 3 wieloetapowe wątki fabularne ([`43b0797`](https://github.com/DanielWolf91/skoki-2027/commit/43b0797))
- **`v1.6.17`** *(2026-12-28)* — Opcjonalna kamera **Klasyczna 2002** ze skalibrowanym łukiem balansu najazdu i lotu ([`1e3a3bf`](https://github.com/DanielWolf91/skoki-2027/commit/1e3a3bf))
- **`v1.6.16`** *(2026-12-28)* — Zastąpienie malowanych linii zeskoku rzędami gałązek świerkowych FIS, korytarzem K–HS i pasami bocznymi ([`dca9cf1`](https://github.com/DanielWolf91/skoki-2027/commit/dca9cf1))
- **`v1.6.15`** *(2026-12-28)* — Naprawa niewidocznego skoczka w podglądzie najazdu konfiguratora ([`cbfb2b8`](https://github.com/DanielWolf91/skoki-2027/commit/cbfb2b8))
- **`v1.6.14`** *(2026-12-28)* — Ustawienie podglądu najazdu na progu i lotu w powietrzu nad zeskokiem w konfiguratorze ([`c30a8d2`](https://github.com/DanielWolf91/skoki-2027/commit/c30a8d2))
- **`v1.6.13`** *(2026-12-28)* — Sterowanie kamerą dotykiem/myszą/szczypaniem w konfiguratorze kamery i zawodnika oraz podgląd lotu ([`452e97e`](https://github.com/DanielWolf91/skoki-2027/commit/452e97e))
- **`v1.6.12`** *(2026-12-27)* — Ustawienie kamery z boku (widok 3) jako domyślnej oraz zapisywanie presetu `Ultra (PC)` ([`e3dc03d`](https://github.com/DanielWolf91/skoki-2027/commit/e3dc03d))
- **`v1.6.11`** *(2026-12-27)* — `Ultra (PC)`: SSR, odbicie śniegu SSGI, ciaśniejsze cienie 4K i mocniejsze wiązki nocne ([`26ae052`](https://github.com/DanielWolf91/skoki-2027/commit/26ae052))
- **`v1.6.10`** *(2026-12-27)* — Opcjonalny preset graficzny `Ultra (PC)` (cienie 4096×4096, anizotropia 16×, limit 4K, 2× zasięg LOD) ([`ab2402b`](https://github.com/DanielWolf91/skoki-2027/commit/ab2402b))
- **`v1.6.9`** *(2026-12-27)* — Naprawa rzucanego i kontaktowego cienia skoczka podczas zejścia po odpięciu nart ([`9dad013`](https://github.com/DanielWolf91/skoki-2027/commit/9dad013))
- **`v1.6.8`** *(2026-12-27)* — Ostrzejszy frustum cieni, ciaśniejszy bias nart, głębsze cienie i mocniejsze kontaktowe AO ([`6bed4b1`](https://github.com/DanielWolf91/skoki-2027/commit/6bed4b1))
- **`v1.6.7`** *(2026-12-27)* — Flagi narożne dopasowane do kraju gospodarza każdej skoczni ([`1ddc887`](https://github.com/DanielWolf91/skoki-2027/commit/1ddc887))
- **`v1.6.6`** *(2026-12-27)* — Ulepszone trybuny, zastrzały tablicy wyników, kioski alpejskie, flagi i barierki ([`e16ea08`](https://github.com/DanielWolf91/skoki-2027/commit/e16ea08))
- **`v1.6.5`** *(2026-12-27)* — Optymalizacja próbek shaderów GPU, anizotropii oraz licznik FPS pod `?perf=1` ([`3ecb3a0`](https://github.com/DanielWolf91/skoki-2027/commit/3ecb3a0))
- **`v1.6.4`** *(2026-12-27)* — Track POM, stochastyczne kafelkowanie śniegu, triplanar rock, połysk tkaniny kombinezonu i mikrorysy nart/lodu ([`e42d2a1`](https://github.com/DanielWolf91/skoki-2027/commit/e42d2a1))
- **`v1.6.3`** *(2026-12-27)* — Filtrowanie anizotropowe 16× na jakości `High` i atlas band 2048 px ([`32de6a7`](https://github.com/DanielWolf91/skoki-2027/commit/32de6a7))
- **`v1.6.2`** *(2026-12-27)* — Efekt przypowierzchniowy (ground effect), tarcie śniegu w torach, gęstość powietrza wg pogody i opór boczny wiatru ([`b5ab86d`](https://github.com/DanielWolf91/skoki-2027/commit/b5ab86d))
- **`v1.6.1`** *(2026-12-27)* — Usunięcie ziarna ekranowego (film grain) przy zachowaniu split-tone color gradingu ([`04f64a8`](https://github.com/DanielWolf91/skoki-2027/commit/04f64a8), aktualizacja TODO: [`ccf83f9`](https://github.com/DanielWolf91/skoki-2027/commit/ccf83f9))
- **`v1.6.0`** *(2026-12-27)* — Ikona na ekran główny iPhone (`apple-touch-icon`) i `manifest.webmanifest` ([`a8c8aa6`](https://github.com/DanielWolf91/skoki-2027/commit/a8c8aa6))

## Seria 1.5 — Wersjonowanie, analiza wybicia, V28 i atmosfera zimowa

- **`v1.5.20`** *(2026-12-27)* — Smugi aerodynamiczne w locie (`aeroTrails`), nocne kryształki lodu (`iceMotes`), subtelna aberracja krawędzi i połysk szyby/kasku ([`e9701b0`](https://github.com/DanielWolf91/skoki-2027/commit/e9701b0))
- **`v1.5.19`** *(2026-12-27)* — Filmowy color grading, cienie chmur, mgła wysokościowa, clearcoat i anamorficzna flara ([`74a5a49`](https://github.com/DanielWolf91/skoki-2027/commit/74a5a49))
- **`v1.5.18`** *(2026-12-27)* — Chmura śniegu przy lądowaniu (`landingCloud`), smugi wiatru (`windStreaks`), szron na goglach FPS oraz wyciszenie tłumu i ryk przy K/HS ([`0661508`](https://github.com/DanielWolf91/skoki-2027/commit/0661508))
- **`v1.5.17`** *(2026-12-27)* — Mgła spod nart na rozbiegu (`inrunMist`), zorza polarna w nocy i bogatsza flara świtu/zachodu ([`20fd78e`](https://github.com/DanielWolf91/skoki-2027/commit/20fd78e))
- **`v1.5.16`** *(2026-12-27)* — Śnieg SSS/glints, oświetlenie alpejskie, wiązki Mie i nowe efekty cząsteczkowe ([`1b0b021`](https://github.com/DanielWolf91/skoki-2027/commit/1b0b021))
- **`v1.5.15`** *(2026-12-27)* — Kalibracja póz wybicia i lotu do proporcji 3D rigu GLB ([`fe174e1`](https://github.com/DanielWolf91/skoki-2027/commit/fe174e1))
- **`v1.5.14`** *(2026-12-27)* — Dopasowanie póz wybicia i otwarcia V pod sekwencję Vancouver 2010 ([`9c08be4`](https://github.com/DanielWolf91/skoki-2027/commit/9c08be4))
- **`v1.5.13`** *(2026-12-27)* — Usunięcie grubego śniegu 2D z pierwszego planu w trybie WebGL ([`d324042`](https://github.com/DanielWolf91/skoki-2027/commit/d324042))
- **`v1.5.12`** *(2026-12-25)* — Usunięcie ostrego odcięcia horyzontu w nocy między niebem a górami ([`c7532c6`](https://github.com/DanielWolf91/skoki-2027/commit/c7532c6))
- **`v1.5.11`** *(2026-12-25)* — Zmiana proporcji kibiców na dorosłe (~1,76 m, głowa 1:7,4) ([`b4c3417`](https://github.com/DanielWolf91/skoki-2027/commit/b4c3417))
- **`v1.5.10`** *(2026-12-25)* — Wzmocniony kontrast skał i śniegu w górach oraz perspektywa powietrzna tła ([`69337af`](https://github.com/DanielWolf91/skoki-2027/commit/69337af))
- **`v1.5.9`** *(2026-12-25)* — Ulepszony shader nieba: silver lining, chmury, gwiazdy, Droga Mleczna i łuna stadionu ([`71d464b`](https://github.com/DanielWolf91/skoki-2027/commit/71d464b))
- **`v1.5.8`** *(2026-12-25)* — Usunięcie wystających brył rumieńców z twarzy obsługi i ekipy TV ([`7353766`](https://github.com/DanielWolf91/skoki-2027/commit/7353766))
- **`v1.5.7`** *(2026-12-25)* — Poprawa twarzy obsługi, ekipy TV i zróżnicowania kibiców ([`b0f6922`](https://github.com/DanielWolf91/skoki-2027/commit/b0f6922))
- **`v1.5.6`** *(2026-12-25)* — Dopracowanie sprężystości nart przy wybiciu ([`e482c65`](https://github.com/DanielWolf91/skoki-2027/commit/e482c65))
- **`v1.5.5`** *(2026-12-24)* — Zastąpienie wahającej się kamery progu statycznym statywem ([`bf11aff`](https://github.com/DanielWolf91/skoki-2027/commit/bf11aff))
- **`v1.5.4`** *(2026-12-24)* — Stabilizacja kamery analizy wybicia jako statycznego statywu przy progu ([`3668fd9`](https://github.com/DanielWolf91/skoki-2027/commit/3668fd9))
- **`v1.5.3`** *(2026-12-24)* — Dodanie analizy wybicia w powtórce TV ([`b6b5796`](https://github.com/DanielWolf91/skoki-2027/commit/b6b5796))
- *(bez zmiany numeru)* *(2026-12-22)* — Dodanie modelu skoczka **V28** do gry głównej ([`29dcc7c`](https://github.com/DanielWolf91/skoki-2027/commit/29dcc7c))
- **`v1.5.2`** *(2026-12-22)* — Dostosowanie kamery FPS w locie pod widok nart V po wybiciu (Wariant B) ([`6886009`](https://github.com/DanielWolf91/skoki-2027/commit/6886009))
- **`v1.5.1`** *(2026-12-21)* — Mniejsza flaga `START` i anulowanie `skySwap` przy `cameraReset` ([`7edf376`](https://github.com/DanielWolf91/skoki-2027/commit/7edf376))
- **`v1.5.0`** *(2026-12-21)* — Numer wersji na ekranie ładowania i wprowadzenie zasady wersjonowania ([`06a8160`](https://github.com/DanielWolf91/skoki-2027/commit/06a8160))

---

## Wcześniejszy rozwój (przed wprowadzeniem numeracji `v1.5.0`)

### 2026-12-21 — Przejście lotnicze kamery i panorama menu
- Panorama menu z wieżą po lewej i bez cięcia kamery przy pierwszym starcie ([`0f915cc`](https://github.com/DanielWolf91/skoki-2027/commit/0f915cc))
- Zoom przejścia skoczni w linii prostej bez obrotu orbity ([`23d40d8`](https://github.com/DanielWolf91/skoki-2027/commit/23d40d8), [`ddf4746`](https://github.com/DanielWolf91/skoki-2027/commit/ddf4746))
- Płynne przejście lotnicze kamery przy wyborze skoczni w stylu GTA V ([`95ecbdd`](https://github.com/DanielWolf91/skoki-2027/commit/95ecbdd), [`92c5a84`](https://github.com/DanielWolf91/skoki-2027/commit/92c5a84))

### 2026-12-20 — Kamera FPS, śnieg 3D, flary i ładowanie w tle
- Chowanie menu powtórek, winieta i shake kamery FPS ([`58cf5fa`](https://github.com/DanielWolf91/skoki-2027/commit/58cf5fa))
- Podniesione dolne przyciski dotykowe na telefonach ([`f29a6b4`](https://github.com/DanielWolf91/skoki-2027/commit/f29a6b4))
- Kamera FPS z oczu skoczka na powtórkach TV ([`e2120d1`](https://github.com/DanielWolf91/skoki-2027/commit/e2120d1))
- Przygotowanie geometrii kolejnej skoczni w workerze i budowa świata bez blokowania UI ([`e8c6c77`](https://github.com/DanielWolf91/skoki-2027/commit/e8c6c77), [`38705da`](https://github.com/DanielWolf91/skoki-2027/commit/38705da), [`db82311`](https://github.com/DanielWolf91/skoki-2027/commit/db82311))
- Padający śnieg 3D (`LineSegments`) z fizyką ruchu względnego ([`d2b29cb`](https://github.com/DanielWolf91/skoki-2027/commit/d2b29cb), [`29a32fb`](https://github.com/DanielWolf91/skoki-2027/commit/29a32fb))
- Kierunek smug śniegu na najazdzie, flesze na trybunach i nocne iskrzenie śniegu ([`495bac2`](https://github.com/DanielWolf91/skoki-2027/commit/495bac2))
- Skill `iteracja-skoki` i `AGENTS.md` ([`f451080`](https://github.com/DanielWolf91/skoki-2027/commit/f451080))
- Nocne flary z dymem, para z ust, pył przy progu, mgła w dolinie, szron na goglach i śnieg po upadku ([`aa6879c`](https://github.com/DanielWolf91/skoki-2027/commit/aa6879c), [`e0ff537`](https://github.com/DanielWolf91/skoki-2027/commit/e0ff537), [`1fc7f71`](https://github.com/DanielWolf91/skoki-2027/commit/1fc7f71))
- Ślady po upadkach, drgania nart i falowanie kombinezonu ([`ed70e5a`](https://github.com/DanielWolf91/skoki-2027/commit/ed70e5a), PR #2 [`a917f6f`](https://github.com/DanielWolf91/skoki-2027/commit/a917f6f))

### 2026-12-18 – 2026-12-19 — Menu Wariant 1, belki startowe i ręczne lądowanie
- Ręczne lądowanie i osobne trajektorie upadków ([`9934b31`](https://github.com/DanielWolf91/skoki-2027/commit/9934b31))
- Pomijanie blokujących odczytów fazowych, wyraźniejsze odczucie prędkości, wybicia i lądowania ([`6c7f233`](https://github.com/DanielWolf91/skoki-2027/commit/6c7f233), [`94a4f77`](https://github.com/DanielWolf91/skoki-2027/commit/94a4f77))
- Przebudowane stanowiska startowe, kolejka skoczków na podeście i odsunięcie stanowisk najazdu na lewo ([`d3bcecd`](https://github.com/DanielWolf91/skoki-2027/commit/d3bcecd), [`9c20ff8`](https://github.com/DanielWolf91/skoki-2027/commit/9c20ff8))
- Śnieg zależny od pogody, kompresja nart, światło per skocznia, księżyc i detale betonu/band Pucharu Świata ([`7218d61`](https://github.com/DanielWolf91/skoki-2027/commit/7218d61), [`7684b24`](https://github.com/DanielWolf91/skoki-2027/commit/7684b24), [`feea36e`](https://github.com/DanielWolf91/skoki-2027/commit/feea36e))
- Menu główne z górnym paskiem i kartą z zakładkami (Wariant 1) oraz losowe skoordynowane kolory w kreatorze zawodnika ([`1ea4440`](https://github.com/DanielWolf91/skoki-2027/commit/1ea4440), PR #1 [`a0283b1`](https://github.com/DanielWolf91/skoki-2027/commit/a0283b1), [`531be2d`](https://github.com/DanielWolf91/skoki-2027/commit/531be2d), [`1240391`](https://github.com/DanielWolf91/skoki-2027/commit/1240391))

### 2026-12-15 – 2026-12-16 — Turnieje hot-seat, orbita 360° i loty narciarskie
- Kontakt nart z torami najazdu, chód v3 do bramki/podium i reżyseria powtórek na telebimie ([`52b7787`](https://github.com/DanielWolf91/skoki-2027/commit/52b7787), [`5ebbc94`](https://github.com/DanielWolf91/skoki-2027/commit/5ebbc94), [`dde7887`](https://github.com/DanielWolf91/skoki-2027/commit/dde7887))
- Lokalne turnieje **hot-seat** z własną trasą i zawodnikami ([`163f5f9`](https://github.com/DanielWolf91/skoki-2027/commit/163f5f9), [`2695544`](https://github.com/DanielWolf91/skoki-2027/commit/2695544))
- Strojenie lotów narciarskich (Planica, Vikersund), przybliżanie kamery pościgu na najeździe i weryfikacja lotów za HS ([`f9b211f`](https://github.com/DanielWolf91/skoki-2027/commit/f9b211f), [`4d86a24`](https://github.com/DanielWolf91/skoki-2027/commit/4d86a24), [`74be927`](https://github.com/DanielWolf91/skoki-2027/commit/74be927), [`7799fd0`](https://github.com/DanielWolf91/skoki-2027/commit/7799fd0))
- Ciągła orbita 360° środkowym przyciskiem myszy, synchronizacja ruchu na najeździe z kulką, odzyskiwanie WebGL i uproszczone profile grafiki ([`bfa74bb`](https://github.com/DanielWolf91/skoki-2027/commit/bfa74bb), [`50c166c`](https://github.com/DanielWolf91/skoki-2027/commit/50c166c), [`ec23816`](https://github.com/DanielWolf91/skoki-2027/commit/ec23816), [`c95d9da`](https://github.com/DanielWolf91/skoki-2027/commit/c95d9da), [`0f028ad`](https://github.com/DanielWolf91/skoki-2027/commit/0f028ad), [`37398fd`](https://github.com/DanielWolf91/skoki-2027/commit/37398fd), [`8d8c5fa`](https://github.com/DanielWolf91/skoki-2027/commit/8d8c5fa))

### 2026-12-13 – 2026-12-14 — Kariera, jury, streaming zasobów i culling
- Symulacja zmian belki przez jury, kalibracja aerodynamiki i dobór sprzętu w karierze ([`d0d20f3`](https://github.com/DanielWolf91/skoki-2027/commit/d0d20f3))
- Dynamiczna forma, rywale, rotacja kadry, newsy i relacje w karierze ([`ebeb72e`](https://github.com/DanielWolf91/skoki-2027/commit/ebeb72e))
- Wybicie myszą na pierwsze naciśnięcie, stabilizacja korekt, wiatr ze wstążkami, przestrzenne audio i wyróżnienia w powtórkach TV ([`6fb9534`](https://github.com/DanielWolf91/skoki-2027/commit/6fb9534), [`dd30fb9`](https://github.com/DanielWolf91/skoki-2027/commit/dd30fb9), [`bf8551d`](https://github.com/DanielWolf91/skoki-2027/commit/bf8551d), [`6c59d75`](https://github.com/DanielWolf91/skoki-2027/commit/6c59d75))
- Model **V27**, strefa wyników z wywiadami i ekipami, gablotka trofeów, profile zawodników, streaming zasobów, eksport powtórek WebM, culling i `BatchedMesh` cieni ([`6081a67`](https://github.com/DanielWolf91/skoki-2027/commit/6081a67), [`8a7d9aa`](https://github.com/DanielWolf91/skoki-2027/commit/8a7d9aa), [`b11aae0`](https://github.com/DanielWolf91/skoki-2027/commit/b11aae0), [`0dec136`](https://github.com/DanielWolf91/skoki-2027/commit/0dec136), [`73fa052`](https://github.com/DanielWolf91/skoki-2027/commit/73fa052), [`310ca03`](https://github.com/DanielWolf91/skoki-2027/commit/310ca03), [`9e685fd`](https://github.com/DanielWolf91/skoki-2027/commit/9e685fd), [`beed5a8`](https://github.com/DanielWolf91/skoki-2027/commit/beed5a8), [`26ebb79`](https://github.com/DanielWolf91/skoki-2027/commit/26ebb79))

### 2026-12-11 – 2026-12-12 — Początki projektu w repozytorium
- **Start repozytorium**: instancjonowany tłum kibiców animowany reakcjami na skok ([`d4b9014`](https://github.com/DanielWolf91/skoki-2027/commit/d4b9014))
- Regionalne domki zimowe, kolejka linowa i ratrak ([`6c45276`](https://github.com/DanielWolf91/skoki-2027/commit/6c45276))
- Ślady nart, materiały PBR band/stali/progu, stadion, wieża sędziowska, podium, telebim, niebo HDR i nocne fajerwerki ([`0c3f27a`](https://github.com/DanielWolf91/skoki-2027/commit/0c3f27a), [`1d0d1ac`](https://github.com/DanielWolf91/skoki-2027/commit/1d0d1ac), [`9c71aee`](https://github.com/DanielWolf91/skoki-2027/commit/9c71aee))
- Reżyseria powtórek TV, architektura obiektów, reflektory wolumetryczne, ekipa TV, animacja odpinania nart i wejścia na podium ([`7a9971a`](https://github.com/DanielWolf91/skoki-2027/commit/7a9971a), [`3b48fc7`](https://github.com/DanielWolf91/skoki-2027/commit/3b48fc7))
- **Skoczek 27** z plastronem, kaskiem Carbon Pro, lustrzanymi goglami i animacją uśmiechu ([`827be46`](https://github.com/DanielWolf91/skoki-2027/commit/827be46), [`2129792`](https://github.com/DanielWolf91/skoki-2027/commit/2129792))
