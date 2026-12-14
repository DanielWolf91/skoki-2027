# Lot na Wielkiej Krokwi HS140

Wersja bazowa to `6fb9534`. Próby odbyły się na belce 8, przy domyślnej czułości i sprzęcie, z pełnym wybiciem oraz telemarkiem zadanym osobną akcją. W treningu wiatr może zmieniać się między kolejnymi skokami.

## Sterowanie

Ruch myszy w dół obniża sylwetkę, w górę ją unosi. Jeśli włączono odwrócenie osi, kierunki zamieniają się miejscami. Neutralne położenie myszy w obliczeniach podąża za automatycznym przejściem do lotu. W pobliżu właściwego kąta można korygować pozycję precyzyjnie. Dalej od niego ten sam ruch daje większą zmianę. Wskaźnik lotu rozróżnia niską i nośną pozycję. Nadal można samemu zainicjować lądowanie.

| Ruch o 20 px w dół, bez wiatru | Wersja bazowa | Test |
| --- | ---: | ---: |
| 0,25 s po minięciu progu | −3,38° | −0,82° |
| 0,90 s po minięciu progu | −0,96° | −0,82° |

## Porównanie techniki

Niska pozycja zmniejsza opór. W miarę opadania toru względem strumienia powietrza korzystny kąt dla siły nośnej przesuwa się w stronę bardziej otwartej sylwetki. Za duży ruch w każdą stronę pogarsza lot. Współczynniki są uproszczeniem dobranym na potrzeby gry. Zmiana działa we wspólnym modelu lotu na wszystkich skoczniach.

| Wejście w bezwietrznej próbie | Wersja bazowa | Test |
| --- | ---: | ---: |
| Bez korekty | 125 m | 126 m |
| 90 px w dół po 0,9 s | 132,5 m | 132,5 m |
| Jak wyżej i 50 px w górę po 1,8 s | 131 m | 134 m |
| Przesadne pochylenie o 240 px po 0,9 s | 77 m | 102 m |

Przy wietrze 1,6 m/s pod narty w tym samym teście dłuższe utrzymanie niskiej pozycji dało 143,5 m, a uniesienie 141,5 m. Przy wietrze 1,6 m/s w plecy było to odpowiednio 115 i 115,5 m. Uniesienie w połowie lotu nie daje stałej premii za sam ruch.

Test `flightTrials` w `work/verify-podmuch.cjs` porównuje ruchy myszy dostarczone pojedynczo i w częściach. W dodatkowej próbie rozłożono 90 px na 0,3 s i 50 px na 0,2 s, przy odczytach 30, 60 i 120 Hz oraz stałym kroku fizyki 1/120 s. Przy każdej częstotliwości osiągnięto 133,5 m w ciszy, 141 m pod wiatr i 114,5 m z wiatrem w plecy. Wszystkie dziewięć skoków zakończyło się telemarkiem. To test powtarzalności symulacji. Nie mierzy liczby klatek renderowanych przez GPU.
