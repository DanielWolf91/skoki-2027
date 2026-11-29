# Wdrożenie kariery

## Punkty integracji w SKOKACH 2027

Przed wdrożeniem sprawdź aktualny kod. Poniższe punkty opisują stan projektu na 29 listopada 2026.

| Obszar | Istniejący punkt zaczepienia i decyzja |
| --- | --- |
| Wejście do gry | `work/podmuch/dist/index.html` zawiera menu, `modeChoice`, okna i `showPanel`. Dodaj oddzielne wejście „Kariera” i pozwól wrócić do jej centrum po wydarzeniu |
| Zawodnik | Skorzystaj z istniejącego profilu wyglądu i narodowości jako danych do utworzenia kariery. Nadaj karierze własny identyfikator. Zmiany w globalnym edytorze stroju nie mogą samoczynnie przepisać kariery |
| Skocznie | Skorzystaj z katalogu i kontroli `validHill`. Sprawdź, czy potrzebna mała skocznia mieści się w aktualnie wspieranym zakresie. Nową geometrię zweryfikuj w fizyce, kamerze i renderowaniu |
| Rozgrywka | Zachowaj istniejące sterowanie oraz fizykę. W `finish` gra składa wynik m.in. z odległości, not i ewentualnej kompensacji wiatru. Zacznij od tej telemetrii i pomiaru wybicia `takeoffLead` |
| Zawody | Przejrzyj `openingStage`, `settleCompetitionRound`, `cutForFinal`, `finishContest` i `competitionStandings`. Wykorzystaj obliczenia wspólne z obecną grą. Wybór formatu i limity wczytuj z reguł wydarzenia, zwłaszcza w mniejszych konkursach |
| Kalendarz | `cupCalendar` i `tourHills` dostarczają punktów odniesienia i identyfikatorów skoczni. Dane konkretnej edycji, zasady udziału, status programu i okresy sezonu przygotuj w katalogu kariery |
| Trwałość | Przejrzyj `stored`, `remember` i warunki ich synchronizacji w `work/podmuch/dist/index.html`. Sprawdź aktualny kontrakt opcjonalnego `work/skoki-site` przed podpięciem synchronizacji. Kariera na GitHub Pages wymaga pełnego zapisu lokalnego |

## Stan i operacje

- Zdefiniuj katalogi klubów, trenerów, sprzętu, drzewka, skoczni, reguł i kalendarzy. Odwołuj się do stabilnych identyfikatorów. Trzymaj w zapisie wersję formatu, identyfikator kariery, charakterystykę zawodnika, sezon i dzień, wersje użytych reguł, otwarty etap zawodów, obecny budżet, rozwój, zestaw i trenera oraz historię.
- Ustal parametry i maksymalne sumaryczne efekty umiejętności i sprzętu. Na wejściu do konkursu przypnij zestaw, plan, reguły i pozostały kontekst startu. Przekaż parametry kariery przez jawny kontekst. Ten sam zwykły skok przy tym samym sterowaniu i warunkach powinien nadal dawać ten sam wynik.
- Powiąż zmianę salda, wyposażenia, umiejętności i wyników z identyfikatorem akcji. Zapisz skutek i nowy stan razem. Wielokrotne kliknięcie, odświeżenie oraz ponowne dostarczenie wyniku konkursu nie powielają zakupu ani nagrody. Rozlicz wynik według etapu konkursu także wtedy, gdy zawodnik nie awansował.
- Ustal zachowanie dla drugiej karty oraz niedostępnego zapisu. Przy kolizji rewizji wybierz sposób zachowania spójności, np. jedna aktywna karta i odczyt w pozostałych. Po błędzie przechowywania pokaż rzeczywisty stan zapisu oraz akcję ponowienia. Jeśli zapis jest synchronizowany, zweryfikuj konflikty oraz izolację danych kont.
- Zachowaj odtwarzalność rozpoczętych zawodów. Zapisuj stan kolejki, wyników i zdarzeń na granicach etapów. Przy wznowieniu w środku skoku można ponowić ostatnią nierozliczoną próbę w zapisanych warunkach. Zapis, który przeszedł migrację, zachowuje historię, przedmioty i rozliczenia.

## Kolejność wdrożenia

1. **Pierwszy tydzień.** Jeden klub startowy, co najmniej dwie sensowne oferty trenerów, zestaw klubowy i pierwszy zakup lub wypożyczenie. Trening z telemetrią, przynajmniej jedna działająca ścieżka drzewka, rozgrywany konkurs, odprawa i wznowienie zapisu.
2. **Pierwszy awans.** Dodaj sezon krajowy, kwalifikowanie do odpowiednich skoczni i wybór składu. Przetestuj drogę przez niższy cykl międzynarodowy oraz powrót po słabszym sezonie. Rozbuduj gałęzie drzewka na podstawie obserwacji z pierwszego grywalnego tygodnia.
3. **Pełna ścieżka.** Dodaj PŚ, turnieje i MŚ. Przetestuj kilka różnych ścieżek rozwoju, konkurencję o limit kraju i zwycięstwo w finale MŚ. Daj graczowi dostęp do historii osiągnięć i następnego sezonu. Skróty sezonowe zachowują warunki kwalifikacji i spójność zapisów.

## Scenariusze weryfikacji

| Scenariusz | Oczekiwany rezultat |
| --- | --- |
| Młodzik rozpoczyna karierę i skacze własnym zestawem albo wyposażeniem klubu | Szybko dociera do skoku i może kontynuować po wyniku bez zakupu |
| Gracz wybiera trenera, kończy trening i odblokowuje węzeł | Trener zmienia dostępne ćwiczenia. Odprawa korzysta z danych skoku. Efekt węzła spełnia opis i zachowuje się po wznowieniu |
| Budżet wystarcza lub zabrakło środków | Zatwierdzony zakup zmienia saldo i stan posiadania raz. Odmowa pozostawia oba w spójnym stanie |
| Konkurs rozegrany, pominięty, odwołany lub zakończony bez awansu | Postęp i klasyfikacje odpowiadają regułom. Kariera pokazuje następną dostępną akcję |
| Gracz zdobywa wynik, traci miejsce, odzyskuje powołanie i wygrywa indywidualne MŚ | Wszystkie przejścia są odtwarzalne. Tytuł i historia wynikają z rozstrzygniętego finału |
| Odświeżenie po zakupie i po zakończeniu serii, starszy zapis, brak sieci | Operacje są odporne na ponowienie. Stan się wznawia albo gra wyjaśnia błąd bez utraty wcześniejszego poprawnego zapisu |
| Trening, zwykły konkurs, PŚ i Turniej Czterech Skoczni poza karierą | Stosują swoje reguły, profile i zapis. Funkcjonują także po rozegraniu kariery |

Przy wdrażaniu uruchom `npm run build` i `npm test`, w tym istniejące testy `work/verify-podmuch.cjs` i `work/verify-skoki-competition.cjs`. Dodaj testy własnych warunków kariery, zapisu i przejść. Rozegraj kluczowy przebieg wersji produkcyjnej serwowanej przez HTTP w układzie desktopowym i mobilnym. Publikację wykonaj według `AGENTS.md`.
