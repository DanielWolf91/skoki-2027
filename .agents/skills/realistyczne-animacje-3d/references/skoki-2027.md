# SKOKI 2027 w praktyce

Ścieżki są względne wobec głównego katalogu repozytorium. Sprawdź bieżący kod, szczególnie przy przenoszeniu skilla do innej wersji gry. Pozę oblicza głównie `work/podmuch/dist/index.html`. Powiązanie ze szkieletem sprawdź w `rigAthlete` w `work/podmuch/render3d.mjs`.

| Etap | Gdzie zacząć | Co obejrzeć |
| --- | --- | --- |
| Rozbieg | `inrunMotion`, `jumperPose` | Zmiana nacisku widoczna w biodrach i barkach, buty pozostają zgodne z wiązaniami. Porównaj brak korekty i ruch w obie strony. |
| Wybicie i lot | `takeoffPose`, `airPose`, `skiOpening` | W profilu sprawdź ciągłość ruchu bioder przez krawędź progu, w ujęciu od tyłu otwieranie V. Kąt rozwarcia uczestniczy też w aerodynamice. |
| Lądowanie | `preparedLandingPose`, `jumperPose`, `landingShock`, `skiContact` | Porównaj czas wejścia, wysunięcie nogi, kontakt, ugięcie i odjazd. Uwzględnij telemark z obu nóg, dwie nogi, podparcie i upadek. |
| Odpięcie i chód | `exitSequence`, `exitActor`, `walkFoot`, `reachablePelvis`, `exitArm`, `carriedSki` | Ciężar przechodzi na drugą nogę przed uniesieniem buta. Rękawica przejmuje narty bez przeskoku. Sprawdź prześwit przy bramce i ostatni krok przed mediami. |
| Wywiad i podium | `finish-zone.mjs`, `finish-staff.mjs` w `work/podmuch`, `jumperPose` | Skoczek staje przy rozmówcy. Reporter, trener i rywale reagują na właściwą osobę. Upewnij się, że gest nie zasłania twarzy. |
| Powtórka | `replayFrame`, `boardSkier` | Porównaj moment kontaktu i ułożenie nart w grze, po przewinięciu i na telebimie. Użyj czasu zdarzenia w skoku, uwzględniając zmianę tempa transmisji. |

## Przykład diagnozy rwanego telemarku

Na Wielkiej Krokwi zapisz jeden skok z ręcznym telemarkiem. Zachowaj belkę, pogodę, sprzęt i wejścia. Obejrzyj z boku ostatnie chwile lotu i początek odjazdu. Zapisz czas względem `outStart`, `landingTime`, `landingStyle`, wynik lądowania, rozstaw wzdłużny butów oraz wysokość bioder nad stokiem.

- Jeżeli noga jest już wysunięta w locie i wraca na moment do pozycji równoległej przy kontakcie, sprawdź inicjalizację pozy odjazdu z końcowej pozy lotu. Zachowaj aktualne wysunięcie i stronę prowadzącą.
- Jeżeli kości są ciągłe, a obraz skacze, porównaj kamerę, czas klatki i pierwsze uruchomienie efektów śniegu. Jeżeli błąd widać tylko w powtórce, sprawdź próbkowanie stanów po obu stronach kontaktu.
- Dla poprawki wizualnej porównaj wynik, odległość i rodzaj lądowania przed i po przy tym samym wejściu. Odtwórz też wcześniejszą oraz późniejszą komendę. Unikaj korygowania oceny skoku samą animacją.

## Weryfikacja

Oprzyj się na `work/verify-skoki-competition.cjs`. Wyszukaj `walkCheck`. Test przelicza `rig.joints.bootR[0]` do przestrzeni świata przez `poseRotation` i dodanie `rig.origin`. Do porównania chodu pobieraj ten punkt w obu przebiegach. Cel ustaw z pierwszej próbki płaskiego podparcia w badanym oknie. Podczas przetaczania zmienia się punkt podparcia. Dla narty w ruchu badaj odległość od powierzchni i połączenie z butem.

Do sprawdzenia riga użyj `node work/podmuch/verify-athlete.mjs`, a do strefy wywiadów `node work/podmuch/verify-finish.mjs`. Przy zmianie gry stosuj procedurę repozytorium. Testy liczbowe uzupełnij obejrzeniem sceny w silniku.
