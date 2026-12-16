# Warsztat animacji

## Chód, bieg i zmiana kierunku

Rozpisz jeden cykl od kontaktu lewej stopy do kolejnego kontaktu tej samej stopy. Zaznacz podporę, przetaczanie, wybicie z palców i przenoszenie. W chodzie obie stopy przez chwilę dotykają podłoża, bieg może zawierać fazę lotu. Dopasuj fazy do konkretnego nagrania.

- Przy ruchu sterowanym dystansem zwiększaj fazę o drogę względem podłoża podzieloną przez dystans pełnego cyklu. Przy ruchomej platformie odejmij ruch platformy. Przy znaczącej zmianie tempa przejdź do właściwego chodu lub biegu, synchronizując kontakt tej samej nogi.
- Zanim postać ruszy, pokaż zmianę nacisku i odciążenie nogi wykrocznej. Na zakręcie zaplanuj nowy punkt stawiania nogi. Przy obrocie w miejscu stosuj kroki przestawne albo obrót na wybranym punkcie podeszwy. Przy zatrzymaniu dopasuj długość końcowych kroków do celu.
- Miednica niesie ciężar, klatka piersiowa i ręce równoważą krok. Przy niesieniu ciężaru jedną ręką zmień przechył tułowia i swobodę wymachu drugiej ręki. Dobierz asymetrię do zadania. Porównaj tor głowy z referencją, zanim dodasz pionowe kołysanie.

## Podpory, chwyty i sprzęt

1. Wyznacz punkt kontaktu oraz układ odniesienia. Zapisz punkt w przestrzeni podpory przy podparciu. W każdej próbce przelicz go aktualną transformacją podpory. Na stopniu próbkuj wysokość przy pięcie i przodostopiu. Ustal obsługę krawędzi i zaniku podpory.
2. W fazie płaskiej stopy utrzymaj podeszwę, przy przetaczaniu zmieniaj punkt obrotu z pięty na przodostopie. Zwalniaj więzy zgodnie z oderwaniem. Dla ślizgu ogranicz przenikanie wzdłuż normalnej i dopuść zamierzony ruch po stycznej.
3. Dopasuj miednicę do zasięgu obu nóg. Dla segmentów długości a i b sprawdź, czy odległość celu od biodra mieści się między |a−b| a a+b. Przy granicy wyprostu zachowaj poprzednią stabilną płaszczyznę zgięcia. Gdy punkt jest nieosiągalny, popraw ustawienie ciała lub zaplanuj krok. Sprawdź długość kości po rozwiązaniu IK.
4. Dla przedmiotu ustal prowadzącą dłoń lub niezależny tor przedmiotu. Drugą dłoń dopasuj do uchwytu. Przy zmianie rodzica wyznacz nową transformację lokalną jako odwrotność macierzy nowego rodzica razy dotychczasowa macierz świata przedmiotu. Zachowaj prędkość przy puszczeniu. Sprawdź chwyt po wszystkich korektach.
5. Przy lądowaniu użyj prędkości tuż przed kontaktem. Dla jednostkowej normalnej skierowanej na zewnątrz podłoża skala uderzenia to w przybliżeniu `max(0, -dot(vPostaci - vPodłoża, normalna))`. Uwzględnij ruch podpory w punkcie styku. Pokaż pracę bioder i kolan, potem wyhamowanie tułowia. Zachowaj odrębne reakcje na utratę równowagi i odzyskanie kontroli.

## Przejścia bez szarpnięć

- Przy retargetingu sprawdź osie, jednostki, pozę spoczynkową, lokalne obroty i proporcje. Przenieś rytm oraz zdarzenia. Wyznacz kontakt na docelowej postaci. Oczyść pojedyncze skoki sygnału przed kompresją. Sprawdź licencję materiału źródłowego.
- Mieszaj sąsiednie klipy w zgodnej fazie. Dla obrotów stosuj znormalizowane kwaterniony i najkrótszy łuk między próbkami. Przy celowych pełnych obrotach zachowaj pośrednie klucze i kierunek obrotu. Sprawdź szew pętli na pozycji i prędkości.
- Przy zmianie celu w trakcie gestu zacznij od bieżącej pozy i prędkości. Możesz wygasić różnicę względem nowego klipu (inertializacja). Dla ciągłego przesunięcia skalarnego użyj interpolacji Hermite’a z prędkościami końców pomnożonymi przez czas odcinka. Sprawdź przestrzelenie celu i limity stawów. Powtarzanie krzywej o zerowej prędkości na każdym kluczu tworzy serię niezamierzonych zatrzymań.
- Dla miękkiego śledzenia stałego celu z czasem połowicznego zaniku h > 0 stosuj wagę `1 - 2 ** (-dt / h)`, gdzie dt i h są w sekundach. Dobierz h do zmierzonej reakcji. Ruchomy cel nadal wymaga testu przy różnych krokach czasu. Nie filtruj w ten sposób punktu podparcia ani samego zdarzenia kontaktu.
- Wykrywaj przekroczenie czasu zdarzenia w przedziale od poprzedniego do aktualnego kroku, również przy pominięciu kilku próbek. Obsłuż początek klipu i zawinięcie pętli. Przy przewijaniu odtwórz stan kontaktów i filtrów z zapisu lub deterministycznej rekonstrukcji. Nie odpalaj ponownie dźwięku i cząstek podczas samego szukania klatki.

## Gesty, spojrzenie i reakcje

Wybierz motywację i obiekt uwagi. Przy zainteresowaniu rozmówcą sprawdź kolejność spojrzenia, zwrotu głowy, obrotu barków i dostawienia stopy. Ogranicz skręt szyi. Po dojściu do granicy pozwól obrócić się tułowiowi. Przy zmianie celu zastosuj strefę tolerancji, aby wzrok nie przeskakiwał między sąsiadami.

Nakładaj gesty na wybrane kości. Oddech, praca palców i drobne ruchy głowy powinny zależeć od wysiłku i odległości od kamery. Dla NPC różnicuj czas reakcji i repertuar gestów deterministycznie według postaci i zdarzenia. Utrzymaj wspólny bodziec i kierunek uwagi. Zmierz koszt animacji przy pełnej obsadzie. Przy rzadszej aktualizacji odległych postaci interpoluj pozę, zachowując fazę po zmianie poziomu szczegółowości.
