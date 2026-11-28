# Fizyka i sterowanie

## Model ruchu i czas

- Zapisz, co ma czuć gracz i co musi pozostać przewidywalne. Ustal jednostki, osie, znak prędkości oraz skalę świata. Dobierz model do mechaniki. Prosta trajektoria lub własny model sportu może wymagać tylko niewielu stopni swobody. Liczne kontakty ciał, więzy i układane obiekty uzasadniają gotowy solver. Wybierz typ obiektu zgodnie z tym, kto steruje ruchem, używając ciał statycznych, kinematycznych lub dynamicznych.
- Aktualizuj fizykę ze stałym krokiem, np. `1/60 s` jako punkt wyjścia do pomiaru. `requestAnimationFrame` dostarcza znaczniki czasu renderowania. Akumuluj czas, wykonuj pełne kroki fizyki i interpoluj widok pomiędzy poprzednim i bieżącym stanem. Reguły, kolizje i punktację wykonuj na stanie symulacji. [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) · [Box2D Simulation](https://box2d.org/documentation/md_simulation.html)
- Po długim zatrzymaniu ogranicz doliczany czas i liczbę nadrabianych kroków w klatce, zachowując stałą długość kroku. Ustal, jak pojedyncza sesja ma działać przy przeciążeniu lub powrocie z tła. W lokalnej grze zatrzymaj postęp, wyczyść wciśnięte wejścia i zresetuj zegar przy wznowieniu. Jeżeli reguły wymagają czasu rzeczywistego, np. w grze sieciowej, zastosuj zegar gry i synchronizację właściwą dla protokołu.
- Rozróżniaj stałą siłę przyspieszającą, jednorazowy impuls i kinematyczne przemieszczenie. Zastosuj je we właściwej fazie kroku. Reguluj maksymalną prędkość, tłumienie, tarcie, przyczepność i odbicie oddzielnie. Porównuj wartości oraz przebieg ruchu zamiast strojenia na jednej przypadkowej klatce.

## Kolizje i powtórki

- Zbuduj proste kształty kolizji i warstwy filtrowania. Wykorzystaj zapytania sceny do sondowania podłoża i ruchu kamery. Czujniki stosuj do stref interakcji, a kontakt fizyczny do reakcji na przeszkody. Sprawdź zgodność skali modelu, kolidera i rzeczywistego punktu kontaktu.
- Gdy szybkie lub małe obiekty przenikają przez teren, zmierz przemieszczenie w kroku względem grubości przeszkody. Sprawdź detekcję ciągłą (CCD), sweep lub podkroki dla najbardziej narażonych ciał. Przy większych zmianach porównaj stabilność kontaktów i koszt solvera. [Box2D Simulation](https://box2d.org/documentation/md_simulation.html) · [Rapier Rigid Bodies](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/)
- Gdy ważna jest kolejność kontaktu i wejścia gracza, zapisz czas zdarzenia względem taktu symulacji. Oddziel zdarzenie początku kontaktu od kontaktu utrzymanego. Upewnij się, że ten sam kontakt uruchamia wynik, animację i dźwięk tylko raz.
- Przy deterministycznych powtórkach zapisuj wersję symulacji, stan początkowy, ziarno losowości i wejścia przypisane do taktów. Sprawdź wynik na wszystkich wymaganych platformach. Dobierz migawki stanu, jeśli potrzebujesz zgodności powtórek pomiędzy wersjami lub silnik nie gwarantuje zgodności między platformami. [Warunki deterministyczności w Rapier JS](https://rapier.rs/docs/user_guides/javascript/determinism/)

## Sygnały dla gracza i urządzenia

- Mapuj konkretne wejścia na akcje gry. Rozróżnij naciśnięcie, trzymanie i puszczenie. Dla dotyku obsłuż `pointercancel` oraz utratę przechwycenia wskaźnika i uwzględnij bezpieczne obszary ekranu. Dobierz martwą strefę, krzywą i czułość osi do typu urządzenia. Przy żyroskopie sprawdź uprawnienia, orientację i kalibrację, gdy mechanika używa przechyłu. [MDN Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
- Testuj sterowanie na różnych częstotliwościach odświeżania. Mierz zwłokę od naciśnięcia do pierwszej widocznej reakcji. Oddziel wygładzanie kamery i animacji od filtrowania sygnału sterującego. Sprawdź, czy opóźnienie sterowania pozwala nadal wykonać wymagającą akcję w jej oknie czasowym.
- Dobieraj kamerę według fazy ruchu. Śledź postać, zachowując widoczność miejsca, w które gracz zmierza. Przed zmianą ujęcia sprawdź przeszkody, horyzont i prędkość obrotu. Ogranicz drgania na krawędziach i gwałtowne zmiany pola widzenia.
- Przy weryfikacji ruchu porównaj kilka identycznych przebiegów przy różnym limicie FPS. Sprawdź kolizję w najgorszym przypadku, restart, utratę fokusu podczas przytrzymanego wejścia oraz wznowienie po zatrzymaniu karty. Dla zadania dotyczącego fizyki zapisz pozycję, prędkość i czas istotnego zdarzenia.
