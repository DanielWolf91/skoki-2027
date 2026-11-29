# Optymalizacja mobilna i przeglądarkowa

## Punkty startowe dla LOD

| Poziom | Trójkąty na postać | Zastosowanie |
| --- | ---: | --- |
| LOD 0 | 30 000–80 000 | Bohater i zbliżenie |
| LOD 1 | 15 000–30 000 | Typowe ujęcie rozgrywki |
| LOD 2 | 5 000–15 000 | Średni dystans |
| LOD 3 | 1 000–5 000 | Daleki sportowiec lub bliski sektor tłumu |
| LOD 4 | 100–1 000 | Duży sektor tłumu |
| LOD 5 | Impostor lub billboard | Dalekie trybuny |

Przelicz budżet całego kadru po uwzględnieniu klonów, przezroczystości, cieni i przebiegów postprocessingu. Ustal progi przełączenia według rozmiaru postaci na ekranie. Stosuj histerezę, żeby nie przełączać modeli przy każdym drgnięciu kamery. Przejście sprawdź przy różnych długościach kończyn i oświetleniu. Krótki dithering lub blend pomaga, jeżeli podwójne rysowanie mieści się w budżecie.

## Profile

| Profil | Cel i pierwszy wariant |
| --- | --- |
| Mobile Low | Stabilne 30 FPS, mało równoczesnych szkieletów, ograniczone cienie i atlas, niższy LOD dla odległych. |
| Mobile High | Cel 60 FPS, wyższy LOD bohatera i skalowanie obrazu przy utrzymujących się spadkach. |
| Desktop High | Od 60 FPS na sprzęcie docelowym, osobny budżet dla zbliżenia, widowni i nocnego stadionu. |
| Desktop Ultra | Cel zależny od sprzętu i wyświetlacza, np. zakres 60–144 FPS. Jakość obejmuje szczegóły uzasadnione w ujęciu i pomiarem. |

Dobierz profil po uruchomieniu backendu i pomiarze stabilnego fragmentu. Zostaw ustawienie ręczne. Dynamiczna rozdzielczość zmienia scenę 3D, z zachowaniem pełnej ostrości UI. Zmieniaj najwyżej jedną klasę kosztów w danym porównaniu. Przy automatycznej skali użyj okna obserwacji, spokojnego powrotu i osobnych progów góra/dół. Zmniejsz koszt przy pogorszeniu p95 lub obciążeniu po rozgrzaniu. Obserwuj je po kilku minutach w porównywalnych warunkach.

## Profiluj potok, nie tylko obraz

- Zmierz zimny start, przesłanie do GPU, pierwszą rozgrywkę, p95 klatki i spadki po kilku restartach. Oddziel pomiar czasu CPU od czasu GPU. Zapisz rozdzielczość wewnętrzną, profil, scenę, porę i backend.
- Zmniejsz aktywne kości w niższych LOD. Upewnij się, że transfer wag zachowuje kontakt i obrys. Ogranicz koszty skinningu, shadery włosów, cienie, liczbę materiałów i częstotliwość animacji odległych postaci według wyników profilowania.
- Porównaj Meshoptimizer i Draco pod kątem rozmiaru, dekodowania i realnego loadera. Przy teksturach porównaj warianty KTX2/Basis Universal i rzeczywisty format GPU. Ładuj krytyczną postać z wyprzedzeniem, cięższe warianty po starcie, a nieużywane zasoby zwalniaj po ostatnim właścicielu.
- Dla WebGPU zweryfikuj aktywny adapter, urządzenie, funkcje i limity. Dla WebGL 2 sprawdź rozszerzenia i rezerwowy profil. Zbadaj zachowanie przy zmianie backendu i utracie kontekstu. Potwierdź wsparcie loadera i dodatków dla wersji Three.js, Babylon.js, PlayCanvas lub innego używanego silnika. [WebGPU](https://www.w3.org/TR/webgpu/) · [Zalecenia WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)

[Edytowalne profile budżetów](../templates/quality-profiles.json)
