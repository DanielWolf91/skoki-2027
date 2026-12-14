# Wielka Krokiew HS140 · wybicie myszą

Punkt odniesienia to `ebeb72e`. W treningu ustawiono belkę 8, pogodny dzień, bezwietrzne warunki i sprzęt domyślny. Prędkość na progu wyniosła 89,97 km/h. W próbie kontrolnej nie korygowano lotu, a telemark wywoływano osobnym naciśnięciem przy prognozowanym czasie do kontaktu do 0,30 s. W rozgrywce decyzja o lądowaniu pozostaje ręczna.

## Trzy problemy do odtworzenia

1. Naciśnij LPM 12 ms przed krawędzią i dołącz PPM po 32 ms. Gra przenosiła moment wybicia na PPM i zgłaszała spóźnienie o 20 ms. Dawało to 78% siły i 114,5 m.
2. Przy tym samym pierwszym przycisku dołącz drugi po 80 ms. Mimo zmieszczenia się w oknie 85 ms gra odrzucała drugi nacisk, bo jego wynik był gorszy od połowy pierwszego. W szczegółach podawała jeden przycisk. Wynik wynosił 50% i 96 m.
3. Naciśnij pierwszy przycisk 48 ms po krawędzi, a drugi 45 ms później. Grupowanie identycznych zdarzeń w klatki 30 i 60 Hz dawało odpowiednio 75,5 i 76 m. Przy zmianie docelowej siły pierwszy impuls mógł stracić część czasu naliczanego do kolejnej klatki.

## Po zmianie

Moment pierwszego nacisku ocenia technikę. Drugi przycisk w ciągu 85 ms uruchamia drugą nogę z tą samą oceną. Po minięciu krawędzi jej udział narasta od momentu faktycznego dołączenia. Nie zmieniono krzywej oceny, okna wybicia, wiatru, sprzętu ani reguł lądowania. Kiedy gracz użyje tylko jednego przycisku, nadal dostaje połowę dostępnej siły.

| Pierwszy nacisk | Odstęp | Siła | 30 Hz | 60 Hz | Wskazówka |
| --- | ---: | ---: | ---: | ---: | --- |
| 120 ms przed | 45 ms | 49% | 95 m | 95 m | Wybij później |
| 12 ms przed | 0, 32, 80 lub 85 ms | 100% | 125 m | 125 m | Wybicie w punkt |
| 12 ms przed | jeden przycisk | 50% | 96 m | 96 m | Wybij LPM + PPM |
| 48 ms po | 45 ms | 56% | 100 m | 100 m | Wybij wcześniej |
| 90 ms po | 65 ms | 33% | 77 m | 77 m | Wybij wcześniej |

Test `mouseTrials` w `work/verify-podmuch.cjs` uruchamia się przez `npm test`. Wyznacza czas krawędzi przejazdem referencyjnym. Zdarzenia mają te same znaczniki czasu, a symulacja działa co 1/120 s. To kontrola niezależności wyniku od grupowania wejść w klatkach. Rzeczywiste odstępy między klatkami przeglądarki mierzono osobno.

Dodatkowe próby ze stałym wiatrem 1,6 m/s pod narty i w plecy dały zgodne wyniki między 30 i 60 Hz dla testowanych wejść. Opóźnienie drugiej nogi wciąż może nieznacznie wpłynąć na tor lotu. Przy wietrze w plecy odstępy 32 i 80 ms dały odpowiednio 114,5 i 114 m.

## Przeglądarka

Próby wykonano w Chromium przez Playwright. W kontrolowanych punktach symulacji użyto zdarzeń myszy i dotyku. Między punktami skok przyspieszano stałymi krokami gry. W treningu na komputerze przy pierwszym nacisku około 10 ms przed krawędzią i drugim dziewięć kroków fizyki później wynik zmienił się z 97,5 na 126 m. W tej próbie gracz wykonał też korektę myszą w locie, więc odległości różnią się od tabeli.

Sprawdzono dotyk w emulacji 375 × 812, 390 × 844 i obu orientacjach poziomych. Sprawdzono cztery przyciski lotu i lądowania, pięć not, zwijanie po drugiej narcie oraz ponowne otwarcie wyników. Emulacja nie obejmuje sprzętu iPhone'a ani przeglądarki Safari.

Nową karierę utworzono przez formularz gry. Kopię zapisu wersji 4 z pierwszym wynikiem z poprzedniego wydania ustawiono na ostatni start FIS Cup. Usunięcie pola `world` z kopii wymusiło starszą ścieżkę wczytania. Przeprowadzono kwalifikacje, pierwszą serię i finał, pomijając skoki CPU przyciskiem gry. Po wywiadzie i powrocie do menu ponowne wczytanie zachowało historię oraz saldo. Próby odbyły się na danych testowych.

### Czas klatek

Do pomiaru służył tryb `?perf=1` i raport `skokiPerf.report()`. Oba wydania uruchomiono kolejno w Chromium, WebGL 2 na SwiftShader, 390 × 844, DPR 1, jakość 1, skala 1, kamera 0. Zastosowano ten sam start bez wiatru na Wielkiej Krokwi. Po przygotowaniu ujęcia zebrano po sześć klatek rozbiegu, lotu, podejścia do lądowania i odjazdu. Pierwszą serię pomiarów wykonywanych równolegle z innymi testami odrzucono z powodu obciążenia procesora.

| Wersja | Klatki | Odstęp, mediana / p95 | Kod CPU, mediana / p95 | Klatki ≥ 50 ms |
| --- | ---: | ---: | ---: | ---: |
| ebeb72e | 24 | 133,3 / 3249,9 ms | 12,3 / 45,9 ms | 14 |
| Test | 24 | 1566,7 / 3033,1 ms | 11,3 / 48,3 ms | 15 |

Obie próby zakończyły się telemarkiem na 125 m. Mediana odstępu między klatkami wzrosła, a p95 spadł. Renderowanie programowe, mała próba i duży rozrzut nie pozwalają rozstrzygnąć, jak zmieniła się płynność na urządzeniu z fizycznym GPU. Wyniki 30/60 Hz z tabeli skoków dotyczą wyłącznie symulacji.
