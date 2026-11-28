---
name: skoki-narciarskie
description: Wyjaśnia skoki i loty narciarskie oraz wspiera rozwój SKOKÓW 2027. Używaj przy pytaniach o technikę skoku, rozbieg, wybicie, aerodynamikę, wiatr, lądowanie i telemark, profil skoczni, K i HS, punktację, przepisy FIS, Puchar Świata, Turniej Czterech Skoczni oraz realizm symulacji.
---

# Skoki narciarskie

## Wybierz źródło odpowiednie do zadania

- Przy pytaniu o przepisy, punktację, profil skoczni lub przebieg zawodów otwórz [zasady.md](references/zasady.md). Dla konkretnego sezonu i konkursu sprawdź aktualny ICR, regulamin cyklu, kategorię zawodników i komunikaty jury. Podaj sezon, artykuł lub sekcję dokumentu oraz link.
- Przy pytaniu o technikę, fizykę lub realizm otwórz [technika-i-fizyka.md](references/technika-i-fizyka.md). Powiąż zmianę z fazą skoku i obserwowalnym skutkiem. Gdy przytaczasz wartości z badań, podaj ich warunki, np. typ skoczni, pozycję badanego modelu lub warunki tunelu.
- Przy pytaniu o sterowanie lub zachowanie gry odczytaj aktualny kod. Gdy użytkownik porównuje grę ze sportem, nazwij zastosowane w symulacji uproszczenia. W odpowiedzi używaj polskiej terminologii skoków.

## Praca nad SKOKAMI 2027

Poniższe ścieżki zaczynają się w głównym katalogu repozytorium.

| Zadanie | Miejsce w kodzie |
| --- | --- |
| Rozbieg, moment wybicia, lot, kontakt z zeskokiem i odjazd | `work/podmuch/dist/index.html`, funkcje `setPhase`, `action`, `takeoffScore`, `addTakeoffImpulse`, `simulate` |
| Geometria skoczni i pomiar odległości | Ten sam plik, funkcje `ramp`, `terrain`, `distanceAtX`, `xAtDistance` |
| Noty, odległość, wiatr i wynik skoku | Ten sam plik, funkcje `judgeJump`, `metreValue`, `distancePoints`, `windCompensation`, `finish` |
| Zawody, kwalifikacje, KO i awans po upadku | Ten sam plik, funkcje `openingStage`, `cutForFinal`, `includeLongFalls`, `combinedFinalScores` |
| Sterowanie i wskazówki w interfejsie | Ten sam plik, funkcje `controlsPanel`, `updateHUD`, `action` i obsługa zdarzeń klawiatury, myszy oraz dotyku |
| Pogoda, obraz, oprawa transmisji | `work/podmuch/conditions3d.mjs`, `render3d.mjs` oraz `broadcast3d.mjs` w tym samym katalogu |

- Prześledź wpływ zmiany od sterowania lub parametru skoczni przez stan symulacji do wyniku i oprawy. Ustal, czy zadanie dotyczy fizyki, punktów, animacji lub samego interfejsu.
- W bieżącym modelu dodatnie `s.wind` oznacza wiatr pod narty, a `s.windSide` jest osobną składową. `finish` nalicza kompensację wiatru w ocenianych skokach na podstawie średniej czasowej z lotu. Punkty gry składają się z not, odległości i ewentualnej kompensacji wiatru. Sprawdź te konwencje w kodzie przed ich użyciem.
- Przy zmianie fizyki porównaj kontrolowane próby na tej samej skoczni z takim samym sterowaniem. Sprawdź brak wiatru, wiatr pod narty i w plecy, a przy zmianach na boki także obie strony wiatru. Odczytaj prędkość na progu, odległość, rodzaj lądowania i wynik. Sprawdź skocznie kilku rozmiarów, jeśli zmiana dotyczy skalowania.
- Przy zmianie reguł sprawdź zwykły konkurs i tryb, którego dotyczy wyjątek. Uwzględnij remisy na granicy awansu, upadki, kolejność finału i rozróżnienie punktów konkursu od punktów klasyfikacji generalnej, jeżeli mają znaczenie dla zadania.
- Do weryfikacji zmian w grze korzystaj z istniejącego `npm test`, w tym `work/verify-podmuch.cjs` i `work/verify-skoki-competition.cjs`. Budowanie i publikację wykonuj według `AGENTS.md` oraz `README.md`.
