# Mechaniki kariery

## Wzorce z innych gier

Wnioski w prawej kolumnie są propozycjami dla SKOKÓW 2027. Projektuj własny interfejs, nazwy drzewka, liczby i przebieg kariery.

| Gra | Udokumentowane rozwiązanie | Zastosowanie w skokach |
| --- | --- | --- |
| Ski Jump Mania 3 | Własny zawodnik, trening, zakup wyposażenia i zawody o różnej randze. [Opis i zasady gry](https://s1.skijumpmania3.com/game-rules) | Połącz rozwój postaci z samodzielnie rozegranym skokiem. Po zakupie daj sprawdzić zestaw na tej samej skoczni w porównywalnych warunkach |
| PGA TOUR 2K25 | Początek od Q-School lub niższej ligi, drzewka według rodzaju uderzenia, dopasowywanie sprzętu i skrócone rundy. [Omówienie MyCAREER przez 2K](https://newsroom.2k.com/news/perfect-your-swing-and-become-a-golf-legend-with-pga-tourr-2k25-mycareer-and-myplayer-updates) | Zbuduj etapy rozpoznawalne po randze konkursów, gałęzie według faz skoku i krótkie tygodnie. Debiuty i finały mają własną oprawę |
| EA SPORTS FC 26 | Kariera zawodnika łączy archetypy z ćwiczeniami, które premiują powiązane zachowania. W karierze menedżera są też scenariusze inspirowane realnymi wydarzeniami. [Omówienie trybów przez EA](https://www.ea.com/games/ea-sports-fc/fc-26/news/pitch-notes-fc26-career-mode-deep-dive) | Gracz wybiera specjalizację przez praktykę, np. powtarzalny telemark lub kontrolę w locie. Rzeczywiste imprezy mogą być podstawą osobnych scenariuszy |
| F1 24 | Start w F2 lub F1, cele i reputacja zawodnika wpływająca na szanse u innych zespołów. [Omówienie kariery wydawcy na Steam](https://store.steampowered.com/news/app/2488620/view/4186734796818366489) | Przekładaj osiągnięcia na zainteresowanie klubów i sztabów. Wskaż graczowi konkretny warunek naboru oraz kolejne okno selekcji |

## Drzewko od treningu do zawodów

Odblokowanie węzła powinno mieć mierzalny warunek związany z poprawnym wykonaniem. Po zdobyciu umiejętności gracz widzi, kiedy działa pomoc i jak ją sprawdzić. Zacznij od niewielkiego drzewa, przykładowo po trzy połączone węzły na gałąź. Każda gałąź może zawierać technikę podstawową, narzędzie diagnostyczne i specjalizację.

| Gałąź | Przykładowe węzły | Trening i miernik |
| --- | --- | --- |
| Najazd i wybicie | Powtarzalny najazd, Rytm progu, Późne wybicie pod kontrolą | Seria prób na tej samej skoczni, odchylenie czasu wybicia od celu i rozrzut pomiędzy próbami |
| Lot i wiatr | Spokojne wejście w lot, Czytanie podmuchów, Korekta bocznego wiatru | Próby przy ustalonym wietrze. Czas w przedziale stabilnej pozycji i częstość nadmiernej korekty |
| Lądowanie i odjazd | Przygotowanie do kontaktu, Pewny telemark, Spokojny odjazd | Trafienie w okno lądowania, udział poprawnych telemarków i stabilność po kontakcie |
| Przygotowanie | Analiza wideo, Plan obciążenia, Przygotowanie zestawu | Regeneracja po cyklu, użycie powtórki do rozpoznania błędu i dobór zestawu do sytuacji |

- Węzeł zapisuje fazę skoku, identyfikator, poprzedniki, koszt, warunek odblokowania i efekt. Pokazuj parametry w jednostkach rozumianych przez gracza, np. błąd wybicia w milisekundach. Każde odblokowanie działa w kolejnych treningach i zapisuje się po wznowieniu.
- Nagrody przydzielaj za pierwsze opanowanie ćwiczenia, poprawę własnej serii i kamienie milowe. Daj alternatywne ćwiczenie dla osób z trudnością w jednej gałęzi. Zmierz tempo rozwoju i unikaj farmienia tego samego łatwego skoku.
- Zacznij od podpowiedzi, narzędzi treningowych i specjalizacji. Gdy tryb kariery potrzebuje zmiany zachowania zawodnika, zdefiniuj jeden mierzalny parametr z limitem, np. wrażliwość na drobne wychylenia w określonym zakresie. Oblicz efekt łącznie ze sprzętem i warunkami. Zachowaj znaczenie czasu wybicia i sterowania. Zasady punktacji FIS wynikają z reguł wybranego konkursu.

**Przykład węzła „Rytm progu”.** W prototypie kosztuje jeden punkt. Po „Powtarzalnym najeździe” wymaga dwóch z trzech prób w oknie wybicia danej skoczni. Odblokowuje porównanie momentu wybicia w powtórce treningowej. W odprawie podaj odchylenie od celu i wskaż, czy następna seria była równiejsza. Wartości prototypowe dostrój w testach na klawiaturze i dotyku.

## Sklep i wyposażenie

Na starcie daj bezpłatny zestaw klubowy zdolny ukończyć sezon. Budżet gry rośnie dzięki wsparciu klubu, zadaniom i nagrodom odpowiednim do etapu. Używaj jednej waluty rozgrywki. Cena w katalogu, koszt serwisu i saldo po zakupie są widoczne przed zatwierdzeniem.

| Sprzęt | Przykładowa decyzja | Co pokaże porównanie |
| --- | --- | --- |
| Narty i wiązania | Zestaw przewidywalny w zmianach wiatru albo wymagający precyzyjnej kontroli | Różnice względem założonego zestawu, warunki użycia, dopasowanie i zgodność z regulaminem |
| Buty | Podparcie i czucie na progu a komfort w dłuższym bloku treningowym | Zakres użycia, koszt dopasowania i konkretne skutki w modelu gry |
| Kombinezon | Utrzymanie obecnego kompletu, poprawa dopasowania lub wymiana | Stan, dopuszczenie do startu i koszt. Wartości techniczne muszą odpowiadać efektom zasymulowanym |
| Kask i gogle | Wygląd oraz czytelność w określonym świetle, jeśli gra modeluje tę różnicę | Podgląd na zawodniku, cena i oznaczenie zmian wizualnych |

Przed zakupem pozwól użyć porównania i nieobowiązkowego skoku testowego, z oddzielnym zapisem prób. Zakup i założenie to jawne operacje. Pokaż komunikaty przy braku środków, posiadanym przedmiocie i niezgodności. Dla profilu młodzieżowego utrzymaj ścieżkę naprawy, dopasowania, wypożyczenia lub wsparcia klubu.

## Wybór trenera

Na karcie trenera pokaż specjalizację, dostępność, metodę treningu, koszt i okres współpracy. Zawsze zapewnij podstawową opcję klubową. Trener jest fikcyjną postacią z własnym stylem i komentarzem wynikającym z telemetrii. Wybór otwiera ćwiczenia i zmienia plan tygodnia, a przedsezonowe cele zachowują czytelny związek z wynikami.

| Profil | Wpływ na grę |
| --- | --- |
| Trener klubowy | Bez opłat, z planem podstawowej techniki i regeneracji |
| Trener techniki | Udostępnia dokładną analizę progu i dwa skoki porównawcze. Zajmuje dodatkowy blok treningowy |
| Trener lotu | Udostępnia ćwiczenia na różnym wietrze i plan progresji na większych skoczniach. Wymaga dostępu do odpowiedniego obiektu |
| Trener przygotowania | Pomaga odzyskać gotowość podczas gęstego kalendarza. Daje mniej specjalistycznych prób na skoczni |

Umożliw zmianę na koniec uzgodnionego okresu albo wcześniej po podaniu kosztu i skutków. Zachowaj zdobyte umiejętności oraz historię. Na odprawie pokaż jeden trafny wniosek z próby i jedną rzecz do przećwiczenia.

## Pierwszy tydzień młodzika

1. Zawodnik wybiera klubowego trenera lub krótszy kontrakt ze specjalistą od wybicia. Obie opcje prowadzą do pierwszego konkursu.
2. Wybiera dwa spośród trzech typów bloków przed startem. Ćwiczenie progu daje pomiar, kontrolny skok pozwala porównać narty, a regeneracja zwiększa gotowość. Wykaż różnicę przez wartości testowe i ustal je po rozegraniu kilku tygodni.
3. Klubowy komplet jest gotowy do startu. W sklepie można porównać używane narty i zarezerwować skok testowy albo zachować budżet na wyjazd.
4. Gracz skacze w fikcyjnym konkursie klubowym. Wynik i odprawa pokazują, co zależało od techniki, a co od warunków. Powtarzalne wybicie pozwala zdobyć pierwszy węzeł również przy wyniku poza podium.
5. Plan kolejnego tygodnia pokazuje cel awansu i realną alternatywę po niepowodzeniu. Wznowienie kariery wraca do tego samego dnia, z tym samym trenerem, wyposażeniem i zaksięgowaną nagrodą.
