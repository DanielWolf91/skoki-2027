---
name: kariera-skoczka
description: Projektuje, wdraża i ocenia jednoosobowy tryb kariery w SKOKACH 2027 i innych grach o skokach narciarskich. Używaj przy ścieżce od młodzika do mistrza świata, UX centrum kariery, drzewku umiejętności, treningach, trenerach, zakupach i doborze sprzętu, powołaniach do kadry, sezonach, realnych zawodach, wydarzeniach i zapisach kariery.
---

# Kariera skoczka

Gracz prowadzi własnego zawodnika od klubu i pierwszego konkursu młodzików do walki o indywidualny tytuł mistrza świata. Pętla kariery to plan tygodnia → trening lub regeneracja → przygotowanie sprzętu → skok → odprawa z trenerem → decyzja przed kolejnym startem. Każda większa decyzja ma cel sportowy, odczuwalny efekt i czytelny koszt.

## Referencje

| Zadanie | Materiał |
| --- | --- |
| Ścieżka sportowa, dokumenty PZN i FIS, kalendarz, kwalifikacje i wydarzenia | [Sport i sezony](references/sport-i-sezony.md) |
| Porównanie gier, drzewko, sklep, trenerzy i przykładowy tydzień młodzika | [Mechaniki kariery](references/mechaniki-kariery.md) |
| Projekt ekranów, nawigacja, dostępność i testy użyteczności | [UX kariery](references/ux-kariery.md) |
| Integracja z kodem, zapis i kryteria odbioru | [Wdrożenie](references/wdrozenie.md) |

## Przebieg pracy

1. **Ustal zakres.** Rozróżnij projekt trybu, grywalny prototyp i rozszerzenie istniejącej kariery. Ustal kategorię startową, narodowość, tempo sezonów i poziom realizmu. Gdy brakuje założeń, projektuj start w polskim klubie w kategorii młodzików, z sezonami skróconymi i jawnie opisanymi uproszczeniami.
2. **Rozpisz drogę zawodnika.** Dla każdego etapu przewidź cel, skocznie, kryteria startu, wydarzenie przełomowe i drogę powrotu po słabszym sezonie. Użyj [skilla skoki-narciarskie](../skoki-narciarskie/SKILL.md) do techniki i przepisów. Trzymaj osobno uprawnienie zawodnika, limit kraju, powołanie i kwalifikacje na skoczni. Puchar Świata, Turniej Czterech Skoczni, mistrzostwa juniorów i mistrzostwa świata mają własne stawki i zasady.
3. **Zaprojektuj kolejność ekranów.** Zacznij od widoku centrum kariery z jedną akcją prowadzącą do następnego kroku. Przejdź pełny przebieg od wyboru klubu i trenera przez przygotowanie skoku do odprawy. Pokaż na telefonie i komputerze pierwszy plan tygodnia oraz ekran po słabym wyniku. Wykorzystaj [skill gry-przegladarkowe](../gry-przegladarkowe/SKILL.md) przy wdrożeniu i weryfikacji przeglądarkowej.
4. **Powiąż rozwój z techniką.** Każdy węzeł drzewka ma ćwiczenie, warunek, miernik i sposób sprawdzenia efektu w skoku. Sprzęt porównuj przez dopasowanie i warunki użycia. Trener wspiera trening, analizę i planowanie. Budżet, punkty umiejętności i wyniki sportowe pełnią odrębne funkcje.
5. **Nadaj sezonom rytm.** Przeplataj konkursy, bloki treningowe, przerwy oraz wybory zawodnika. Zweryfikuj daty i zasady oficjalnych edycji. Wydarzeniom symulowanym nadaj warunek, wybór oraz przewidywalny koszt lub skutek. Przypnij wersję kalendarza i reguł do rozpoczętego sezonu.
6. **Wdrażaj całe pętle.** Najpierw ukończ pierwszy tydzień młodzika wraz z zakupem lub doborem sprzętu, skokiem, odprawą i wznowieniem zapisu. Następnie sprawdź awans z krajowego poziomu na międzynarodowy, powrót po braku powołania i finał mistrzostw świata. Jeśli zakres obejmuje tylko jeden etap, przygotuj dane tak, by kolejne etapy mogły korzystać z tej samej pętli.
7. **Zweryfikuj przebieg.** Rozegraj ścieżkę awansu i scenariusz niepowodzenia. Sprawdź, że odświeżenie po skoku, zakupie lub powołaniu zachowuje wynik i nie nalicza nagrody ponownie. Sprawdź też działanie na telefonie, dostępność klawiaturą, dane starszego zapisu i izolację istniejących trybów.

## Wynik zadania

- Dla projektu przedstaw mapę etapów z warunkami startu, przepływ ekranów, przykładowy tydzień, zestaw węzłów, sprzętu i trenerów oraz zakres pierwszej wersji.
- Dla implementacji dostarcz grywalny fragment zgodny z zamówionym zakresem. Wskaż ścieżkę w menu, podaj odtworzony scenariusz, wyniki testów oraz przyjęte uproszczenia kalendarza lub reguł.

## Zastosowanie w SKOKACH 2027

Odczytaj aktualne `AGENTS.md` i `README.md`. W `work/podmuch/dist/index.html` sprawdź profile zawodników, katalog skoczni, tryby zawodów, cykl rozgrywki i zapis ustawień. Adaptuj istniejącą symulację oraz mechanikę konkursów do kontekstu kariery. Traktuj aktualny kalendarz gry jako dane gry, które wymagają weryfikacji przed oznaczeniem konkretnego sezonu jako historycznego. Nazwy funkcji i scenariusze weryfikacyjne opisuje [referencja wdrożeniowa](references/wdrozenie.md).
