# SKOKI 2027 · Zejście z zeskoku

**Projekt animacji do akceptacji.** Po wyhamowaniu zawodnik ma wyglądać jak sportowiec w sztywnych butach, który musi utrzymać równowagę, zebrać dwie długie narty i bezpiecznie minąć bramkę.

## Co dziś zdradza animację

Gra korzysta z rytmu „Standard Walk” i już utrzymuje but w miejscu podczas pełnego podparcia. Oba ramiona schodzą jednak w jeden symetryczny skłon. Gdy ręka trzyma nartę, obecna animacja omija obliczenie długości ramienia i przedramienia. Narty obracają się w stronę dłoni, zanim but całkowicie uwolni się z wiązania. Potem zawodnik idzie ze stałą prędkością 1,68 m/s, czyli około 137 kroków na minutę. Sztywność najmocniej widać przy skręcie i przy stawianiu pierwszych kroków.

## Proponowany przebieg

| Faza | Obraz w grze | Warunek przejścia |
|---|---|---|
| 0–0,35 s | Wydech, miękkie ugięcie kolan i spojrzenie w stronę pierwszego wiązania. | Zawodnik stoi stabilnie. |
| 0,35–1,15 s | Biodra przechodzą nad nogę podporową. Skoczek pochyla tułów, odpina drugą nartę i stawia uwolniony but obok toru narty. | But dotknął śniegu poza nartą. |
| 1,15–2,05 s | Zmiana podpory, drugi chwyt i odpięcie. Słychać dwa osobne kliknięcia. | Obie stopy są wolne. |
| 2,05–2,9 s | Zawodnik prostuje nogi, podnosi narty za środek i składa je ślizgami do siebie. Przejmuje parę w jedną rękę. | Środek ciężkości nart jest pod kontrolą dłoni. |
| Marsz | Krótszy pierwszy krok, 105–115 kroków na minutę przy spokojnym marszu, praca wolnego ramienia, niewielki przechył tułowia pod obciążeniem. | Głowa i barki wyprzedzają skręt bioder. |
| Bramka | Skrócenie kroku i opuszczenie dziobów. Skoczek obraca narty wzdłuż przejścia i kontroluje wzrokiem słupek. | Dzioby i tyły nart opuściły światło bramki. |
| Strefa wyników | Osobne wejście na stopień. Najpierw cała stopa, później uniesienie bioder, dostawienie drugiej nogi i obrót w stronę tablicy. | Obie stopy stabilne. |

Czasy są wartościami do strojenia w prototypie. Gracz nadal może od razu przejść do następnego skoku.

## Jak połączyć ruch z fizyką

- Zachować obecny szkielet. Nagrać lub ręcznie zbudować osobne klipy odpinania, podnoszenia pary i wchodzenia na stopień. Z „Standard Walk” wykorzystać rytm miednicy oraz przeciwskręt barków.
- Ustalać położenie stóp na powierzchni śniegu lub stopnia, potem dopasowywać biodra i kolana za pomocą dwusegmentowej kinematyki odwrotnej. Liczyć fazę kroku z pokonanej drogi. Przy skręcie skrócić krok wewnętrznej nogi.
- Dopóki narta leży, prowadzić dłoń do wiązania. Po chwycie prowadzić nartę z punktu podparcia w dłoni. Przekazywać ruch między wiązaniem, śniegiem i ręką bez skoku położenia. Niewielką bezwładność obrotową tłumić wokół chwytu.
- Na 1–2 kroki przed bramką sprawdzać przewidywany obrys obu nart, także przy skręcie. Dopasować kąt niesienia i tor barku do szerokości przejścia. Po zawodach stosować ten sam mechanizm podczas podejścia do podium.
- Po rekordzie wolna ręka pozdrawia trybuny. Po słabym skoku głowa opada na chwilę. Po upadku osobna sekwencja podparcia i wstawania poprzedza chwyt nart.

## Odbiór prototypu

Obejrzeć z boku i od przodu w normalnym tempie i przy ¼×. Sprawdzić HS45, HS70, HS140 i HS250, dojście z obu stron wybiegu oraz obie trasy do podium i za trybuny. Mierzyć poślizg obciążonej stopy, odległość dłoni od uchwytu i minimalny prześwit od słupków. Zachować obecny test poślizgu poniżej 1 mm na płaskim odcinku pełnego podparcia. Sprawdzić ciągłość ruchu przy 30 i 60 kl./s oraz możliwość przerwania animacji przyciskiem kolejnego skoku.
