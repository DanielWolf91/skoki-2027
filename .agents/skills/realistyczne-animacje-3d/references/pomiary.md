# Porównanie dwóch przebiegów ruchu

Użyj Node.js 22 lub nowszego. Skrypt nie wymaga bibliotek zewnętrznych. Uruchom go w katalogu skilla.

```sh
node --test tests/porownaj.test.mjs
node scripts/porownaj.mjs ruch-30.json ruch-60.json
```

## Zbieranie próbek

Odtwórz identyczny scenariusz z wejściami przypisanymi do czasu symulacji. Zachowaj generator losowy, podłoże i prędkość. Zapisuj punkty po nałożeniu wszystkich warstw i aktualizacji transformacji świata. Przy porównaniu różnych szkieletów zastosuj odpowiadające sobie znaczniki anatomiczne. Porównuj osobno zmianę kodu przy stałym FPS oraz wpływ FPS na tę samą wersję.

Przykładowy format dla dłoni trzymającej nieruchomy uchwyt do chwili puszczenia

```json
{
  "frames": [
    {"t":0, "points":{"hand":[0,1,0]}, "targets":{"hand":[0,1,0]}},
    {"t":0.1, "points":{"hand":[0.003,1,0]}, "targets":{"hand":[0,1,0]}},
    {"t":0.2, "points":{"hand":[0.1,1,0]}}
  ],
  "events":[{"name":"release","t":0.15}]
}
```

- `t` oznacza czas symulacji w sekundach od wspólnego początku. Dostarcz rosnące czasy klatek oraz zdarzenia w kolejności ich wystąpienia. Rejestruj faktyczny czas zdarzenia w symulacji.
- `points` zawiera stały zestaw punktów XYZ w metrach w jednym układzie świata. W `targets` podawaj oczekiwane położenie wyłącznie w oknie więzu. Dla dryfu na nieruchomym podłożu zamroź cel z początku tej fazy. Dla ruchomego uchwytu wylicz go z transformacji uchwytu. Ustawianie celu co klatkę z mierzonej dłoni ukrywa błąd.
- Zbieraj próbki w ustalonych chwilach. Skrypt łączy czasy różniące się najwyżej o mikrosekundę. Sprawdź `matched` względem liczby klatek wolniejszego przebiegu. Dwie zgodne próbki nie wystarczą do oceny całego kroku. Gdy czasy się rozchodzą, użyj kontrolowanego odtwarzania z zegarem symulacji. Zachowaj też surowe dane o rzeczywistych odstępach między klatkami.

## Interpretacja

- `pointDifferences` pokazuje największą odległość między punktami w obu przebiegach oraz moment wystąpienia. `targetErrors` liczy odchylenie od celu w każdym przebiegu oddzielnie, także dla próbek pomiędzy wspólnymi chwilami. W przykładzie błąd chwytu wynosi 3 mm. Pusty wynik dla celów oznacza brak pomiaru kontaktu.
- `contactMismatches` liczy różnice aktywności więzów dla każdej pary punkt i czas. `events` pokazuje różnice czasu w milisekundach, drugi przebieg minus pierwszy. Gdy lista zdarzeń się różni, skrypt zwraca obie sekwencje. Brak danych o zdarzeniach po obu stronach nie dowodzi ich zgodności w grze.
- Wynik jest raportem. Kod zakończenia sygnalizuje poprawność wykonania. Dobierz tolerancję do istniejących testów, skali postaci, kamery i rodzaju kontaktu. Zbadaj okolice maksymalnego błędu. Skrypt nie mierzy orientacji stawów, jakości sylwetki, wydajności GPU ani opóźnienia wejścia.
