# Budżet i weryfikacja

## Policz pamięć przed eksportem

- Dla nieskompresowanej mapy policz `szerokość × wysokość × bajty na texel` dla każdego poziomu. RGBA8 zajmuje 4 bajty na texel, a RGBA16F 8. Pełny łańcuch mipmap dużej kwadratowej tekstury zwiększa koszt o około jedną trzecią. Dla wąskich, małych i nieregularnych tekstur sumuj rzeczywiste wymiary kolejnych mipów, aż do 1 × 1.
- Dla kompresji blokowej policz `ceil(szerokość / szerokość bloku) × ceil(wysokość / wysokość bloku) × bajty na blok` dla każdego przechowywanego mipu. BC1 ma bloki 4 × 4 po 8 bajtów. BC7 i ASTC 4 × 4 mają bloki po 16 bajtów. Uwzględnij oddzielnie ściany map sześciennych, warstwy tablic, mapy materiału i równocześnie obecne warianty.
- W budżecie uwzględnij także bufory cieni, postprocessingu i pozostałe zasoby sceny. Podczas ładowania weź pod uwagę szczyt pamięci CPU i GPU wynikający z plików, dekodowania, buforów przesyłania i tekstur czekających na wymianę. Zmiana limitu próbkowania gotowej tekstury wpływa na wybór mipów. Oszczędność pamięci uzyskasz, przesyłając mniejszy wariant lub obsługiwany przez silnik podzbiór mipów zamiast alokowania całego łańcucha w oryginalnej rozdzielczości.

| Jedna kwadratowa mapa | RGBA8 z pełnymi mipami | Przykładowe 8 bitów na texel po kompresji GPU z pełnymi mipami |
| --- | ---: | ---: |
| 1024 × 1024 | 5,33 MiB | 1,33 MiB |
| 2048 × 2048 | 21,33 MiB | 5,33 MiB |
| 4096 × 4096 | 85,33 MiB | 21,33 MiB |
| 8192 × 8192 | 341,33 MiB | 85,33 MiB |

W tabeli koszt oznacza dane tekstury bez narzutu sterownika i alokacji tymczasowych. Materiał z trzema mapami 4096 × 4096 przy 8 bitach na texel to około 64 MiB. Po przejściu na RGBA8 te same mapy to około 256 MiB. Rozmiar pliku KTX2 pobranego z hostingu i rozmiar tekstury po przesłaniu do GPU licz oddzielnie. [Zalecenia WebGL dotyczące pamięci](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) · [Formaty tekstur WebGPU](https://www.w3.org/TR/webgpu/#texture-formats)

## Wybierz najwyższy użyteczny wariant

1. Zmierz faktyczną rozdzielczość renderowania sceny. Przy wyłączonym skalowaniu dynamicznym porównaj dół i górę zakresu DPR, który gra faktycznie wykorzystuje. Oceń zagęszczenie texeli dla używanego fragmentu UV, a dla terenu także rozmiar fizyczny kafelka i odległość kamery.
2. Przygotuj dwa warianty o sąsiednich rozdzielczościach z tego samego źródła. Zadbaj, żeby w porównaniu zmieniał się tylko jeden parametr. Filtracja anizotropowa, kompresja, jakość mipmap i wyższa rozdzielczość mogą poprawiać różne problemy. Ujęcie pod ostrym kątem sprawdzaj w ruchu, gdzie widać migotanie i przejścia mipów.
3. Ustal budżet z konfiguracji docelowej. Dla 60 FPS cała klatka ma około 16,7 ms. Uwzględnij zapas dla symulacji, renderingu i wahań obciążenia. Na urządzeniu z wyraźną korzyścią obrazu i zapasem wybierz większy wariant. Gdy wyższa rozdzielczość ma sens w pojedynczym zbliżeniu, rozważ doładowanie ograniczone do tej strefy lub materiału.
4. Przy przejściu między scenami utrzymuj współdzielone materiały w pamięci, o ile wystarcza budżet. Zweryfikuj zwalnianie tekstur i buforów po kilkukrotnym przejściu między obszarami lub profilami. Sprawdź, czy przy braku zasobu wysokiej jakości gra może nadal używać już załadowanego wariantu.

## Sprawdź efekt w grze

| Scenariusz | Co odczytać i obejrzeć |
| --- | --- |
| Zimny start przez HTTP | Bajty faktycznie pobrane, czas do pierwszej grywalnej klatki i dłuższe zadania podczas dekodowania, transkodowania lub wgrywania tekstur. |
| Powtórny start i przejście do innej sceny | Zachowanie cache, skoki czasu klatki, chwilowy szczyt zużycia pamięci podczas wymiany oraz dostępność zasobów na ścieżce publikacji. |
| Ta sama sekwencja ruchu przed zmianą i po zmianie | Porównywalne obrazy z bliska, z dużej odległości i pod ostrym kątem. Mediana i p95 odstępu klatek oraz, gdy dostępne, czas GPU. Licznik czasu CPU wokół renderera nie mierzy czasu GPU. |
| Profil mobilny, wysoki i tryb zgodności | Faktyczny backend, rozmiar i format przesłanej tekstury, poprawne kolory i alfy, mipmapy, reakcja na brak transkodera lub nieobsługiwany format. |

Zapisz urządzenie, przeglądarkę, wersję silnika, profil, wymiary renderowania i metodę pomiaru pamięci. Jeśli używasz estymacji, oznacz ją jako szacunek. Do oceny kosztu na telefonie użyj w miarę dostępności urządzenia fizycznego. Emulowany ekran lub programowy WebGL pomaga zweryfikować zachowanie ścieżki renderingu. [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/overview/)
