# SKOKI 2027

Przeglądarkowa gra w skoki narciarskie z karierą od młodzika do mistrzostw świata, treningiem, konkursami, Pucharem Świata i Turniejem Czterech Skoczni.

[Zagraj w SKOKI 2027](https://danielwolf91.github.io/skoki-2027/) · [Historia zmian (CHANGELOG)](CHANGELOG.md)

## Uruchomienie i rozwój

Sklonuj repozytorium, zainstaluj Node.js 24 lub nowszy i uruchom polecenia w głównym katalogu projektu.

```sh
npm run setup
npm run build:pages
npm test
```

Na GitHub Pages publikuj razem wygenerowane `index.html`, `sw.js` i katalog `game-assets/` z gałęzi `main`. Do sprawdzenia tej wersji lokalnie uruchom w katalogu głównym `python3 -m http.server 8000` i otwórz [localhost](http://localhost:8000/). Przeglądarka korzysta z pamięci podręcznej plików gry na localhost lub przez HTTPS.

Polecenie `npm run build:pages` tworzy też samodzielny plik `work/podmuch/Podmuch-built.html`, który można otworzyć bez serwera. Do zbudowania wyłącznie wersji jednoplikowej wystarczy `npm run build`.

### Wersja desktopowa na Windows (`.exe`)

Polecenie `npm run build:exe` buduje przenośny, jednoplikowy program `desktop/dist-exe/SKOKI-2027-Windows-x64.exe` dla Windows 10/11 (x64, wymagane Go 1.22+ przy kompilacji). Plik `.exe` zawiera wszystkie zasoby gry, ikonę aplikacji i manifest High-DPI, zapisuje postępy kariery oraz rekordy w `%LOCALAPPDATA%\SKOKI2027\Profile`, domyślnie uruchamia profil graficzny **Ultra (PC)** i obsługuje pełny ekran pod skrótem `Alt+Enter`.

## Strefa wyników w 3D

<img src="docs/bramka.jpg" alt="Powitanie skoczka przez trenera" width="48%"> <img src="docs/wywiad.jpg" alt="Wywiad po zawodach" width="48%">

- Po skoku wybierz **Strefa wyników**, aby zobaczyć całe zaplecze. W kamerze domyślnej krótkie ujęcia pokazują reakcję trenera, lidera i przejście przez bramkę. Podczas dekoracji kamera pokazuje także fotografów. Opcja ograniczenia animacji w systemie wyłącza przebitki i błyski.
- Liczba osób zależy od zawodów, jakości grafiki i dostępnego miejsca. Rywale w strefie pochodzą z bieżących wyników. Ekrany pokazują pierwszą trójkę. Występy drużynowe korzystają z klasyfikacji reprezentacji.
- Przed wybranymi decyzjami medialnymi w karierze pojawia się wywiad. Kliknięcie, dotknięcie, spacja, Enter lub Escape pomija ujęcie i zachowuje pytanie. Symulacja z menu i wznowienie zapisu prowadzą prosto do decyzji.

## Oprawa zawodów i trofea

- Przed pierwszą serią na danym obiekcie gra pokazuje stadion i strefę przygotowań. Kliknięcie, dotknięcie, spacja, Enter lub Escape pomijają wprowadzenie. Odliczanie na belce i skok rywala ruszają dopiero po nim. Systemowe ograniczenie animacji wyłącza wprowadzenie.
- W kreatorze w zakładce **Profil → Model 3D** wybierz model klasyczny, V27, V28 albo 29gpt. Dla 29gpt w zakładce **Sprzęt → Strój 29gpt** możesz przełączyć się między Stalowym błękitem i Kasztanem. Starsze profile zachowują swój model. Rysy twarzy, zarost i kolory stroju można edytować niezależnie.
- W konkursach lokalnych pogoda mieszana korzysta z ziarna zawodów. Pora dnia jest stała w obrębie konkursu. Siła opadów, czas od początku opadów i pozycja w kolejce wpływają na opór torów. Przed kolejną serią tory są czyszczone.
- W karierze otwórz **Sezon → Trofea**. Przeciągnij model lub ustaw na nim fokus i użyj strzałek. Moduł `career-cabinet.mjs` renderuje tylko przy otwarciu widoku i interakcji. Gablotka korzysta z historii kariery. Do wyliczenia Kryształowej Kuli potrzeba wyników rywali z pełnego sezonu Pucharu Świata.
- Od tej wersji po 1,55 s oglądania ceremonii z własnym zawodnikiem na podium gra zapisuje zdjęcie w tej przeglądarce. Album przechowuje do ośmiu ujęć na karierę w IndexedDB. Bez tej bazy zdjęcia pozostają w pamięci do odświeżenia strony. Reset kariery usuwa też album.

## Pliki projektu

- `work/podmuch/web/` zawiera ekran startowy, ładowanie zasobów, dekoder w osobnym wątku i obsługę pamięci podręcznej. Moduły kariery i multiplayera są pobierane przy wejściu do trybu. Pliki w `game-assets/` generuje skrypt budujący wersję na Pages.
- `work/podmuch/venue.ktx2` zawiera cztery warstwy materiałów stadionu dla wysokiej jakości grafiki. Po zmianie `venue-tiles.bin.z` odtwórz ten plik poleceniem `node work/podmuch/build-venue-ktx.cjs /ścieżka/do/basisu` (Basis Universal 1.16.4). Wydanie zawiera dekoder [Basis Universal](https://github.com/BinomialLLC/basis_universal) z Three.js na [licencji Apache 2.0](licenses/Basis-Universal-Apache-2.0.txt).
- `work/podmuch/dist/index.html` zawiera interfejs, sterowanie, fizykę i reguły zawodów.
- `work/podmuch/career.mjs` i `career.css` zawierają logikę i centrum kariery. Sezon mistrzowski obejmuje Falun, olimpijskie Predazzo oraz cztery serie lotów w Planicy. Gra zapisuje karierę lokalnie, również między seriami. Powtórki ostatniego i najlepszego skoku na skoczni są przechowywane w IndexedDB.
- `work/podmuch/render3d.mjs`, `conditions3d.mjs` i `broadcast3d.mjs` odpowiadają za grafikę, pogodę i oprawę transmisji.
- `work/podmuch/athlete.glb` to model 3D skoczka. Skrypt `build-athlete.py` pozwala go wygenerować ponownie za pomocą Pythona i NumPy.
- `work/podmuch/athlete-kit/v27.glb` zawiera strój, buty, rękawice, kask i gogle z modelu V27 z Blendera. Oba warianty współdzielą szkielet, animowaną twarz, narty i wiązania. Kolejność 15 kości w plikach GLB musi być identyczna.
- `work/podmuch/surface-tiles.bin.z` zawiera współdzielone mapy detalu otoczenia i ubrań kibiców. Profile Płynność, Standardowa i Wysoka używają odpowiednio kafelków 64, 128 i 256 px. Aby odtworzyć plik, uruchom `python work/podmuch/build-surface-tiles.py` z zainstalowanymi NumPy i Pillow. Poly Haven i ambientCG udostępniają wykorzystane skany na licencji CC0. Wybieg korzysta ze skanu [Snow 01](https://polyhaven.com/a/snow_01), a elewacje ze skanu [Oak Wood Planks](https://polyhaven.com/a/oak_wood_planks). Mapa lodu powstaje w skrypcie. [Licencja Poly Haven](https://polyhaven.com/license) · [Tkanina Fabric030](https://ambientcg.com/view?id=Fabric030) · [Licencja ambientCG](https://docs.ambientcg.com/license/)
- `work/podmuch/venue-tiles.bin.z` zawiera mapy PBR konstrukcji i band z [Blue Metal Plate](https://polyhaven.com/a/blue_metal_plate), [Rubber Tiles](https://polyhaven.com/a/rubber_tiles), [Rough Concrete](https://polyhaven.com/a/rough_concrete) i [Leather White](https://polyhaven.com/a/leather_white) z Poly Haven (CC0). Ten sam skrypt generuje oba pliki. Profile Płynność, Standardowa i Wysoka korzystają odpowiednio z 256, 512 i 1024 px na warstwę. Nadruki na bandach gra tworzy z grafik sponsorów w projekcie.
- `work/podmuch/build-skies.py` pobiera panoramy [Snow Field (Pure Sky)](https://polyhaven.com/a/snow_field_puresky) i [Qwantani Sunset (Pure Sky)](https://polyhaven.com/a/qwantani_sunset_puresky) z Poly Haven (CC0). Skrypt pakuje górną półkulę każdego HDRI 4K do tekstury WebP 4096 × 1024 z logarytmicznym kodowaniem jasności. Oświetlenie otoczenia i niebo korzystają z tych samych map.
- `work/podmuch/stadium3d.mjs` obsługuje telebim, świerki, pokaz po nocnym rekordzie, flagi i mapę śladów maksymalnie 18 ostatnich przejazdów. Zmiana skoczni czyści mapę. Ślady rywali CPU są przybliżone na podstawie ich skoków. Śnieg i oświetlenie wolumetryczne wymagają WebGL 2.
- `work/podmuch/crew3d.mjs` buduje stanowiska kamer, fotoreporterów i obsługi. Lokalne warianty architektury to autorskie interpretacje. Projekt wykorzystuje wspólny model fizyczny skoczni.
- Pełna powtórka i podgląd rywala mają automatyczną realizację TV. W zależności od długości nagrania dochodzą ujęcia trenera przed startem i po skoku oraz widok z wieży. W pełnej powtórce gra wybiera z zapisu skoku jeden moment do mocniejszego zwolnienia i zbliżenia. Pierwszeństwo ma nieudane lądowanie, następnie błąd wybicia i odchylenie w ustabilizowanym locie. Przy czystym skoku kamera pokazuje amortyzację. Przycisk TV przełącza na kamerę gracza. Ręczne wybranie tempa wyłącza automatyczne zwolnienia. Skrót rekordu i porównania w karierze zachowują własny przebieg.
- Grafiki flag pochodzą z [flag-icons 7.3.2](https://github.com/lipis/flag-icons/tree/v7.3.2) autorstwa Panayiotisa Lipiridisa. [Licencja MIT](work/podmuch/flag-icons/LICENSE) jest też dołączana do pliku HTML. Instrumentalne incipity hymnów gra syntezator Web Audio. Do opracowania melodii posłużyły nuty z [nationalanthems.info](https://nationalanthems.info/) dla poszczególnych krajów, m.in. [Polski](https://nationalanthems.info/pl.htm), [Słowenii](https://nationalanthems.info/si.htm) i [Norwegii](https://nationalanthems.info/no.htm). Gra nie zawiera pobranych nagrań hymnów.
- [Animacja zejścia z zeskoku](work/podmuch/zejscie-z-zeskoku.md) obejmuje osobne odpięcia butów, chwyt pary nart, marsz przez bramkę i wejście na stopnie podium.
- Po lądowaniu telebim WebGL 2 zapętla skok od progu do pierwszego kontaktu ze śniegiem. Zatrzymuje ostatnią klatkę na 0,46 s. Kamera telebimu korzysta z osobnego bufora nart i odświeża widoczny ekran do 12, 18 lub 24 razy na sekundę zależnie od jakości grafiki.
- `work/podmuch/mountain-relief.bin` i `mountain-diffuse.webp` powstały z „Great Mountain” autorstwa Gesy. Próbki wysokości zapisano w siatce 97 × 97, a teksturę śniegu i skał przekonwertowano na WebP. W grze dopasowano skalę, obrót, wysokość i przejście do terenu skoczni. [Great Mountain](https://sketchfab.com/3d-models/great-mountain-dd826f1f05c544ccb671949ebca59721) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- `work/skoki-site` zawiera opcjonalny serwer zapisu i migrację bazy D1. Własne wdrożenie serwera wymaga bazy D1 i zaufanej warstwy uwierzytelniania ustawiającej nagłówek tożsamości. Wersja na GitHub Pages zapisuje dane w przeglądarce.

## Obraz i dźwięk

- W **Kamera i grafika → Grafika** profil Ultra włącza GTAO i czasowe wygładzanie obrazu (TAA) przy obsłudze zmiennoprzecinkowych buforów koloru. TAA działa podczas ruchu do 4,2 mln pikseli i wyłącza się przy ograniczeniu animacji. Cięcie kamery, przewinięcie lub zmiana rozmiaru okna rozpoczynają zbieranie klatek od nowa.
- **Rekonstrukcja obrazu → WebGPU (eksperymentalna)** włącza opcjonalny etap skalowania i wyostrzania krawędzi. Scenę przygotowuje WebGL 2. Tryb wymaga obsługi WebGPU w przeglądarce i dostępnego adaptera. Po utracie urządzenia gra wyświetla bezpośrednio obraz z WebGL 2.
- Gra oblicza mapę oświetlenia statycznego obiektu po przygotowaniu geometrii. Profil Automatyczny wykorzystuje pomiary GPU przez `EXT_disjoint_timer_query_webgl2`, jeśli są dostępne. Pola `gpuSceneMs`, `gpuSamples` i `gpuPressure` w raporcie opisują renderowanie sceny WebGL. Przeglądarki bez tych pomiarów korzystają z odstępów między klatkami.
- Podczas turnieju, Pucharu Świata i wizyt w centrum kariery gra może przygotować teren i przeskalować geometrię kolejnej skoczni w tle. Wymaga to Worker, requestIdleCallback i miejsca na drugą skocznię w pamięci podręcznej.
- Pełny renderer oblicza ruch śniegu na GPU. Dźwięki skoczka, trybun i nagłośnienia zmieniają położenie względem kamery. Szum lotu reaguje na prędkość względem powietrza i otwarcie sylwetki. W stereo słychać stronę, z której wieje. Domyślna kamera odsłania więcej zeskoku przy lądowaniu. Przy włączonym ograniczeniu ruchu pomija dodatkową pracę kamery. Po odpięciu nart gra dobiera warianty kroku na podstawie pozy, prędkości, skrętu i wysokości kolejnego stopnia.

## Belka i ustawienia sprzętu

- W konkursach indywidualnych offline jury może zmienić belkę o jeden stopień po trzech skokach z tej samej belki. Obniża ją, gdy co najmniej dwóch zawodników osiągnie HS lub jeden przekroczy 106,5% HS. Podnosi, gdy wszyscy trzej uzyskają poniżej 91% punktu K bez upadku. Limit to dwa stopnie od belki bazowej. To reguły symulacji w grze. Pomijanie podglądu rywali nie zmienia decyzji.
- Punkty za belkę liczymy od belki bazowej serii, z zaokrągleniem do 0,1 pkt dopiero po przemnożeniu różnicy długości najazdu przez współczynnik skoczni. Na Wielkiej Krokwi odstęp 0,63 m i współczynnik 7,56 pkt/m dają +4,8 pkt za jedną belkę niżej i +9,5 pkt za dwie. Dane pochodzą z [protokołu FIS z Zakopanego z 11 stycznia 2026](https://www.fis-ski.com/DB/v2/download/competition-attachment/c353d5ea-64da-11f1-b635-1866da7ef77e.pdf). Dla pozostałych skoczni stosujemy przybliżenia zależne od HS i wartości punktowej metra. W grze pozostaje numeracja 1–12.
- Próg 95% HS w [przepisach FIS, art. 422.1](https://assets.fis-ski.com/f/252177/x/c67426c343/icr-ski-jumping-2024_e_clean.pdf#page=63) dotyczy obniżenia belki na wniosek trenera. W grze decyzje podejmuje jury, więc tego progu nie ma. Trening, serie próbne, drużyny i pokoje sieciowe zachowują stałą belkę.
- **Kariera → Zawodnik → Sprzęt** pozwala dobrać kombinezon, ustawienie wiązań i smar. Ustawienia są bezpłatne i zapisywane z karierą. Stare zapisy otrzymują neutralne ustawienia. Wybierz aktywny model i „Porównaj A/B”, żeby zestawić zmienione ustawienia z bazowymi w tych samych warunkach. Na czas rozpoczętej próby i pomiędzy skokami A i B zmiany są zablokowane.
- Dopasowanie smaru do opadów wpływa na prędkość najazdu. Elastyczność modelu nart, ułożenie nart w V, kąt natarcia oraz sylwetka i kombinezon wpływają na opór i siłę nośną. To parametry modelu gry, bez pomiarów sprzętu konkretnych producentów.

## Transmisja i diagnostyka

- Przy wybiciu narty uginają się pod obciążeniem. Po zejściu z progu dzioby sprężynują przed piętkami, a po wyproście nóg tułów przechodzi do pozycji lotnej.
- W powtórce TV boczna kamera podąża za skoczkiem i zwalnia przy progu do 0,35×. Plansza **Analiza wybicia** pokazuje prędkość na progu, moment naciśnięcia względem krawędzi i ocenę wybicia. Na osi zielony odcinek oznacza okno trafionego wybicia.
- W pełnej lokalnej powtórce **Zapisz film** przygotowuje WebM bez dźwięku (30 kl./s, VP9 lub VP8) według wybranej kamery i tempa. Przycisk pojawia się po potwierdzeniu dostępności kodera WebCodecs. Po zakodowaniu wybierz **Pobierz WebM**.

- Na podium przycisk „Pobierz zdjęcie” zapisuje plik PNG z osobnego ujęcia całej grupy, bez elementów sterowania. Zmiana ujęcia nie przewija ceremonii.
- Wiatr zmienny zależy od czasu, pozycji nad zeskokiem i prześwitu. Kompensacja nadal korzysta ze średniej składowej podłużnej w locie. W sieci klatki transmisji niosą zmierzone wartości. Znacznik `field` w powtórce określa, czy odtwarzać model przestrzenny. Jeśli serwer pominął znacznik, gra porównuje zapisane zmiany prędkości bocznej z obydwoma modelami i przy niejednoznacznym wyniku wybiera starszy model.
- Parametr `?perf=1` udostępnia w konsoli `window.skokiPerf.reset()` i `window.skokiPerf.report()`. Podczas aktywnej rozgrywki raport zlicza odstępy wynoszące co najmniej 50 ms z podziałem na fazy (`hitchesByPhase`). Dane pozostają w pamięci otwartej strony. Automatyczna jakość reaguje na serię spowolnień również bez otwierania diagnostyki.

## Pokoje multiplayer

Gra korzysta z endpointu `/api/rooms` serwera w Sites. Adres API jest zapisany w `multiplayer-config.json`, publikowanym razem z grą na GitHub Pages. Stan pokoju i wyniki przechowuje baza D1, a kod pokoju i token gracza kontrolują dostęp.

Nowe pokoje mają czterocyfrowy kod. Gospodarz wybiera w poczekalni jeden konkurs albo minipuchar na 2–4 skoczniach oraz opcjonalny trening przed każdym konkursem. Punkty treningowe pozostają poza klasyfikacją. W minipucharze każdy ukończony konkurs daje punkty do wspólnej tabeli według miejsc.

Kod serwera dla Sites jest w `work/skoki-multiplayer/sites-worker.mjs`, a schemat bazy w katalogu `work/skoki-multiplayer/drizzle`. Opcjonalny adapter zapisu plików do repozytorium pozostaje w `worker.mjs`. Testy `npm test` sprawdzają oba adaptery i reguły kolejki. Pokoje służą do gry ze znajomymi. Serwer pilnuje kolejności, a fizyka i noty są liczone w przeglądarce gracza.
