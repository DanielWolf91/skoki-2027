# SKOKI 2027 · Zejście z zeskoku

Animacja zaczyna się po wyhamowaniu. Po upadku zawodnik najpierw podpiera się i wstaje przez 1,36 s. Gracz może przejść do następnego skoku bez czekania na koniec marszu.

| Czas od ustabilizowania pozycji | Ruch |
|---|---|
| 0–0,35 s | Wydech, ugięcie kolan i zwrot głowy. |
| 0,35–1,15 s | Przeniesienie ciężaru na prawą nogę. Lewa dłoń sięga do wiązania, po kliknięciu w 0,78 s lewy but schodzi na śnieg. |
| 1,15–2,05 s | Zmiana podpory i odpięcie prawego buta w 1,67 s. |
| 2,05–2,94 s | Podniesienie obu nart, obrót ślizgami do siebie i przejęcie pary prawą dłonią. |
| Marsz | Krótki pierwszy krok, na prostej około 121 kroków na minutę z niewielką zmianą rytmu. Po rekordzie skoczek pozdrawia trybuny, po skoku poniżej punktu K na chwilę pochyla głowę. |
| Bramka | Zawodnik skraca kroki, opuszcza dzioby i ustawia narty wzdłuż przejścia. |
| Stopnie | Najpierw na stopniu staje jeden but, potem skoczek unosi biodra, dostawia drugą stopę i obraca się do widowni. |

## Jak działa animacja

- `exitSequence` rozpisuje kontakty stóp w przestrzeni skoczni. Na zakrętach zmniejsza długość kroku. `walkFoot` przenosi but między punktami, obracając stopę wokół pięty lub palców przy przetaczaniu. Odcisk powstaje w miejscu kontaktu.
- `walkSample` interpoluje ruch miednicy i barków na podstawie próbek „Standard Walk”. `reachablePelvis` dopasowuje biodra do obu stóp. Kolana i łokcie korzystają z dwusegmentowej kinematyki odwrotnej.
- `smoothWalkBody` wygładza ruch bioder, barków i głowy na podstawie sąsiednich chwil zaplanowanego marszu. Przy zmianie podpory wysokość bioder uwzględnia zasięg obu nóg. Punkty podparcia stóp pozostają na zaplanowanej trasie.
- `exitArm` steruje nadgarstkami. `carriedSki` oblicza położenie narty względem rękawicy. Obrót zachowuje długość narty. Kąt zależy od wysokości chwytu, fazy kroku, odległości od bramki i podejścia do stopni.

## Sprawdzenie

`work/verify-podmuch.cjs` sprawdza kolejność odpinania, długości ramion i położenie pary nart oraz dojście na podium Lidera po upadku. `work/verify-skoki-competition.cjs` mierzy poślizg podpartego buta i prześwit nart przy przejściu z obu stron na HS45, HS82, HS140 i HS250.
