# Silniki i wydajność

## Dobór technologii do gry i hostingu

| Sytuacja | Co sprawdzić |
| --- | --- |
| Gra 2D ze scenami, wejściem i kolizjami | Phaser ma Arcade Physics i Matter. PixiJS zapewnia renderer 2D dla własnej pętli gry. Sprawdź koszt partii sprite’ów, filtrów i tekstur w używanej konfiguracji. [Phaser](https://docs.phaser.io/phaser/concepts/physics) · [PixiJS](https://pixijs.com/8.x/guides/components/renderers) |
| Gra 3D tworzona bezpośrednio na przeglądarkę | Three.js pozwala zbudować własną architekturę symulacji i oferuje `WebGPURenderer` ze ścieżką WebGL 2 oraz TSL. Babylon.js ma WebGPU i WebGL oraz zintegrowane komponenty silnika. Przed wyborem sprawdź konkretne efekty, shadery, modele, animację i jakość ścieżki rezerwowej. [Three.js](https://threejs.org/manual/pages/webgpurenderer) · [Babylon.js](https://doc.babylonjs.com/setup/support/webGPU) |
| Istniejący projekt ze scenami i zasobami w edytorze | Wykorzystaj potok eksportu silnika. Dla Godot 4 sprawdź Compatibility i ograniczenia eksportu webowego. W Unity sprawdź zgodność przeglądarki, platformy i wersji edytora, jakość renderingu, rozmiar paczki oraz konfigurację serwera. Zmierz eksport webowy oddzielnie od aplikacji natywnej. [Godot](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) · [Unity 6.0](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/intro/browsercompatibility) |

- Potwierdź rzeczywistą inicjalizację renderera na platformie. Dla WebGPU sprawdź bezpieczny kontekst, wynik `requestAdapter()`, wymagane funkcje i limity oraz utworzenie urządzenia. Dobierz fallback do wspieranych przeglądarek i uzgodnij, które funkcje grafiki wymagają konkretnego backendu. Zadbaj o odzyskiwanie po `device.lost` lub `webglcontextlost`; jeśli wznowienie jest niemożliwe, pokaż stan z możliwością ponowienia. [WebGPU — W3C](https://www.w3.org/TR/webgpu/) · [WebGL — zalecenia MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- Sprawdź, co oferuje hosting. WebAssembly, kompresja plików i ładowanie modułów zależą od odpowiednich nagłówków, typów MIME i ścieżek. Tryby wykorzystujące `SharedArrayBuffer` wymagają cross-origin isolation oraz zgodności zasobów z tą konfiguracją. Potwierdź `crossOriginIsolated` na wdrożonym adresie. Użyj eksportu jednowątkowego, jeśli hosting i architektura nie spełniają wymagań wątków. [MDN crossOriginIsolated](https://developer.mozilla.org/en-US/docs/Web/API/Window/crossOriginIsolated) · [Godot — eksport Web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)
- Sprawdź worker i `OffscreenCanvas` wtedy, gdy wąskie gardło dotyczy głównego wątku lub renderowania. Porównaj koszt przesyłania danych i inicjalizacji. Używaj transferowalnych buforów tam, gdzie faktycznie ograniczają kopiowanie. Przy wyznaczaniu ścieżki WebAssembly zmierz także koszt startu i przejść między JavaScript a WASM. [MDN OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas)

## Wykorzystanie renderera

- Wybierz ścieżkę odpowiednią do sceny. W WebGL 2 wykorzystaj instancje do powtarzalnych elementów otoczenia i przetestuj wstępne obliczenie oświetlenia statycznych obiektów, jeśli ogranicza to liczbę przebiegów renderowania. Przechowuj geometrię i tekstury przez wiele klatek. Odczyty z GPU, np. synchroniczne `readPixels()`, trzymaj poza typową pętlą rozgrywki. [WebGL — zalecenia MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- Przy WebGPU rozważ compute i bufory GPU dla pracy wykonywanej na dużej liczbie cząstek lub instancji. Efekt ma największy sens, gdy wyniki zostają na GPU do rysowania. Sprawdź zysk na trudnej scenie przy porównywalnej jakości obrazu. Użyj inspektora sceny, liczników draw calls, geometrii i zasobów udostępnianych przez silnik. [WebGPU — W3C](https://www.w3.org/TR/webgpu/)
- Przykład dla sceny z trybunami i śniegiem. Najpierw porównaj instancjonowane grupy widzów z bazową sceną. Następnie zmierz śnieg przy kamerze skierowanej pod światło. Porównaj warianty cząstek na docelowych backendach i sprawdź, czy tańsza konfiguracja zachowuje widoczność postaci i kierunku wiatru.

## Profilowanie i budżet

1. Wybierz powtarzalny odcinek rzeczywistej rozgrywki i co najmniej jedną wymagającą scenę. Zanotuj przeglądarkę, urządzenie, backend, rozdzielczość renderowania, profil grafiki i stan nagrzania urządzenia. Porównuj sceny na tych samych warunkach wejściowych oraz liczbie obiektów. Zmierz pobranie i pierwszą grywalną klatkę przy zimnym starcie, a następnie płynność po rozgrzaniu cache i shaderów.
2. Dopasuj budżet do urządzeń. 60 FPS daje około 16,7 ms na klatkę, a 120 FPS około 8,3 ms. Raportuj medianę i p95 odstępu klatek oraz przycięcia. Mierz koszty symulacji, składania obrazu, pracy GPU, pamięci i obciążenia głównego wątku. Do pomiarów GPU stosuj liczniki silnika lub dostępne zapytania czasowe. Pomiar JavaScript otaczający wywołanie renderera mierzy czas CPU, ponieważ GPU pracuje asynchronicznie. [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/overview/) · [WebGL — zalecenia MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
3. Zmień jedną klasę kosztów na raz. Uruchom ponownie ten sam pomiar i zweryfikuj jakość obrazu oraz stan gry. Zapisz wyniki przed i po optymalizacji, także jeśli średni FPS wzrósł kosztem gorszych przycięć.

| Wąskie gardło | Pierwsze próby |
| --- | --- |
| Wysoki koszt CPU przy wielu obiektach | Profiluj symulację i przygotowanie rysowania oddzielnie. Grupuj powtarzalne obiekty w instancje lub partie, ogranicz alokacje w pętli i pomijaj niewidoczne fragmenty świata. |
| Wysoki koszt GPU zależny od rozdzielczości | Ogranicz skalę renderowania sceny niezależnie od ostrości HUD, obniż rozdzielczość kosztownych przebiegów i zmniejsz nakładanie warstw przezroczystych. |
| Wysoki koszt geometrii, cieni lub animacji | Stosuj LOD z histerezą, prostsze siatki cieni, ograniczony zasięg cieni oraz rzadsze odświeżanie cieni statycznego otoczenia lub odległych animacji. |
| Przycięcia przy pierwszym użyciu efektu lub przejściu sceny | Zidentyfikuj kompilację shaderów, dekodowanie i przesyłanie tekstur. Rozłóż pracę w czasie, przygotuj krytyczne warianty i doładuj dalsze obszary podczas gry. |
| Rosnąca pamięć po restartach | Sprawdź żywotność tekstur, render targetów, geometrii, buforów, workerów i nasłuchów. Zwolnij zasoby, gdy znika ich ostatni właściciel. Powtórz kilka przejść sceny i zmierz po ustabilizowaniu pamięci. |

- Najwyższy profil wykorzystuj do efektów, które mają zmierzoną wartość w reprezentatywnej scenie. Jeśli adaptujesz jakość do obciążenia, użyj przedziału stabilnych pomiarów i opóźnienia między zmianami. Schodź z jakością, gdy obciążenie utrzymuje się, i wracaj stopniowo, gdy pojawia się zapas. Ustawienia grafiki zachowują identyczne reguły, kolizje i wynik.

## Sprawdzenie wersji do wydania

- Uruchom produkcyjną paczkę spod ścieżki używanej przez docelowy hosting. Sprawdź ładowanie modeli, tekstur, dźwięków, workerów i plików WASM oraz działanie po odświeżeniu. Przejdź start, właściwą rozgrywkę, wynik i restart. Zmierz i zgłoś przypadki, które przetestowano wyłącznie w emulacji lub na programowym GPU.
- Dla wspieranych platform sprawdź obsługę klawiatury, myszy, dotyku i innych zadeklarowanych urządzeń. Porównaj mały i duży ekran oraz orientację, jeśli gra ją wspiera. Sprawdź uruchamianie dźwięku po interakcji, powrót z tła oraz zakresy jakości. Uruchom rezerwowy backend lub profil i zobacz, czy umożliwia pełną rozgrywkę.
- Gdy zmiana ma zostać opublikowana, sprawdź opublikowany adres i załadowanie produkcyjnych zasobów. W wersjach z cache zweryfikuj przejście pomiędzy poprzednim i nowym wydaniem. Osiągi podawaj z konfiguracją testową i zakresem pomiaru.
