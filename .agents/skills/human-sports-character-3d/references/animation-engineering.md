# Inżynieria animacji

## Szkielet, kontakt i deformacja

- Ustal spójne nazwy, osie, skalę, hierarchię kości, bazową pozę, środek miednicy i kompensację osi podczas eksportu. Zapisz dozwolone zakresy stawów i położenie mocowań sprzętu. Dla riga importowanego porównaj bind pose z pierwszą klatką.
- Maluj wagi od obszarów jednorodnych do stawów. Testuj rozkład w ekstremalnych pozach. Przy barkach, biodrach, odwróconym nadgarstku i kolanach porównaj kości skrętu lub kształty korekcyjne z bazowym skinningiem.
- Użyj FK dla swobodnego łuku lub ruchu inicjowanego u podstawy łańcucha. IK zastosuj dla faktycznych kontaktów, np. podparcia stopy, chwytu rakiety czy buta w wiązaniu. Ustal kierunek zgięcia łańcucha, martwe strefy, blend odzyskania pozy oraz warunek zwolnienia kontaktu.
- Przy lądowaniu ustal punkt, normalną, moment oraz prędkość względem powierzchni. Pomiar położenia stopy i sprzętu względem kontaktu wykrywa ślizg i przenikanie. Krótkie opóźnienie antyprzeskokowe musi respektować rzeczywisty moment kontaktu.
- Kapsuły i uproszczone bryły nadają się do kolizji, ragdolla i szybkiej kontroli przestrzeni. Wizualizacja produkcyjna używa właściwego modelu oraz siatki sprzętu.

## Klipy, retargeting i procedury

1. Zdefiniuj maszynę stanów według faktycznych zdarzeń rozgrywki i rozwiąż priorytety kolizji, animacji proceduralnej oraz klipu. Zmianę kierunku wytracaj bez skoków fazy i ruchu stóp.
2. Przy mocapie ustal wspólną orientację w pozie A lub T, przemapuj kości i kierunki, oczyść drgania, wyznacz okna kontaktu i sprawdź ekstremalne proporcje postaci. Zweryfikuj prawo użycia danych i dołącz informację o kalibracji.
3. Wybierz właściciela trajektorii. Przy root motion przekazuj ruch korzenia do kontrolera i uwzględniaj kolizje. Przy fizyce aktywnej w grze dopasuj fazę klipu lub prędkość odtwarzania do trajektorii kontrolera i blokuj kontakt w ustalonej fazie.
4. Warstwy addytywne przeznacz na oddech, reakcje na wiatr lub szybszy ruch głowy. Maskuj kości, ogranicz amplitudę i unikaj podwójnego przesunięcia, gdy równolegle działa proceduralne IK.
5. W powtórkach zapisuj fazę, zanurzenie ruchu w czasie, potrzebne parametry oraz zdarzenia. Zwolnienie i przewinięcie muszą odtworzyć stan bez dublowania kontaktów, efektów i dźwięku.
6. Przy upadku wybierz przejście do kontrolowanej animacji, ragdolla lub połączenia obu. Przenieś prędkości i pozycje, przełącz kontrolę nad sprzętem oraz zweryfikuj powrót do gry lub wyniku.

Walidator klipów sprawdza technikę próbkowania. Oględziny w silniku sprawdzają ciężar ruchu, blokady kontaktu, odbicie, interakcję ze sprzętem i korygują przejścia. [glTF — animacje](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#animations)
