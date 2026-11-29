# UX kariery

## Oprawa

Nadaj centrum kariery wygląd sportowego dziennika w stylistyce transmisji SKOKÓW 2027. W górnym kadrze pokaż skocznię najbliższego startu, aktualną rangę i ruch zawodnika w sezonie. Wykorzystaj render skoczni lub zdjęcie używane zgodnie z licencją, stonowane zimowe tło, wyraźny kontrast i jeden akcent dla głównej akcji. Na ekranie wyniku daj pierwszeństwo dużym cyfrom oraz porównaniu z poprzednią próbą. Montaż, dłuższe przejścia i oprawę podium zarezerwuj dla przełomowych startów.

Karta ma pomagać podjąć decyzję. Podstawowe informacje to data, następny konkurs, gotowość i główny cel. Pozostałe wskaźniki pokaż przy czynności, której dotyczą. Używaj krótkich etykiet i ikon z tekstem. Dane odległości, not i klasyfikacji zachowują jednostki oraz czytelność na tle śniegu.

## Przepływ i ekrany

Pierwsze wejście prowadzi od profilu zawodnika przez wybór klubu i trenera do pierwszej próby. Powrót do kariery prowadzi do aktualnej decyzji. Na ekranie startu zawodów główna akcja wynika ze stanu, np. „Rozpocznij kwalifikacje”, „Dokończ konkurs”, „Odbierz odprawę”. Na samym skoku pozostają potrzebne elementy HUD i wskaźniki związane z fazą skoku.

| Ekran | Najważniejsze informacje i działanie |
| --- | --- |
| Centrum | Następny start wraz ze skocznią i powodem ewentualnej blokady, tygodniowy plan, ostatni wynik i jedna główna akcja |
| Kalendarz | Oś sezonu, filtr cyklu, oznaczenie oficjalnych i symulowanych dat, termin selekcji i rywalizacja o miejsce. Karta pokazuje skutki udziału lub pominięcia |
| Rozwój | Wybór gałęzi, droga do następnego węzła, dostępne punkty, wymagane ćwiczenie i opcja trenowania. Podgląd węzła pokazuje warunek, koszt i efekt |
| Sprzęt | Aktualny zestaw i porównanie jednego produktu, dopasowanie, dopuszczenie do konkursu i koszt po zatwierdzeniu. Wybór zakupu, wypożyczenia, założenia albo testu zależy od przedmiotu |
| Trener | Obecny plan oraz porównanie terminu, kosztu i efektu każdej oferty. Przy zmianie podaj termin wygaśnięcia i wpływ na najbliższy plan |
| Odprawa | Wynik, awans lub przyczyna odpadnięcia, jedna mierzalna wskazówka trenera, nagrody i działanie prowadzące dalej |
| Historia | Sezony, kluby, starty i medale w kontekście. Oddzielny wpis dla zwycięstwa w konkursie PŚ, wygranej klasyfikacji cyklu i złota MŚ |

Po słabszej próbie komunikat może brzmieć „Wybicie 42 ms za późno. Na treningu progu możesz powtórzyć próbę przy tej samej belce”. Opieraj komunikat na istniejącym pomiarze i aktualnym kontekście. Przy blokadzie pokaż konkretną przyczynę i następną możliwość spełnienia warunku, np. termin kolejnej selekcji.

## Mały ekran i dostępność

- Na desktopie zestaw widok kolejnego startu z tygodniowym planem. W pionie ułóż te same sekcje w kolejności działania, z przyciskiem dostępnym kciukiem i uwzględnioną strefą bezpieczną. Widok poziomy telefonu musi mieścić najważniejszą akcję i zachować przewijanie.
- Gałęzie drzewka na małym ekranie mogą być listą etapów z rozwijanym panelem szczegółów. Obsłuż przejście po nich klawiaturą. Graf połączeń może uzupełniać listę. Zależności, blokady i stany odblokowania komunikuj tekstem i symbolem.
- Zachowaj widoczny fokus, etykiety kontrolek, sensowną kolejność klawiatury, komfortowe cele dotykowe, ograniczenie animacji zgodne z `prefers-reduced-motion` oraz komunikaty o zapisie i zakupie dostępne dla czytnika ekranu. Po zamknięciu podglądu przywróć fokus do elementu, który go otworzył.
- Sprawdź pustą historię, brak środków, niezgodny zestaw, odwołany konkurs, brak kwalifikacji i lokalny zapis bez sieci. W każdym stanie gracz powinien mieć dostępną kolejną akcję.

## Odbiór UX

Sprawdź z osobą rozpoczynającą karierę, czy samodzielnie rozpozna następny start, znajdzie warunek węzła, porówna dwa przedmioty, zmieni trenera i wyjaśni przyczynę braku powołania. Przejdź pierwszy tydzień na małym telefonie oraz desktopie. Zmierz czas do pierwszego skoku, liczbę kroków i miejsca zawahania. Jeśli gracze mylą punkty umiejętności z budżetem albo punkty skoku z klasyfikacją, zmień etykiety i hierarchię.
