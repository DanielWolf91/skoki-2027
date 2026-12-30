---
name: gry-przegladarkowe
description: Tworzy i rozwija gry 2D oraz 3D w przeglądarce. Używaj przy projektowaniu rozgrywki, wyborze silnika, poprawie grafiki, fizyki, animacji, efektów, audio, sterowania i wydajności oraz przy wydawaniu gry na przeglądarki komputerowe i mobilne.
---

# Gry przeglądarkowe

## Przebieg pracy

1. Rozpoznaj pętlę rozgrywki, wersję silnika, sposób budowania i publikacji, urządzenia docelowe oraz wejścia, które gra ma obsługiwać. W istniejącej grze najpierw użyj mechanizmów projektu. Gdy wybierasz silnik, uruchom małą reprezentatywną scenę w docelowej przeglądarce i oceń także koszt pobrania, uruchomienia i utrzymania.
2. Przy nowej grze zbuduj jedną grywalną scenę obejmującą rozpoczęcie, główną akcję, czytelną reakcję, wynik i ponowienie. Ustal punkt widzenia kamery, język materiałów, oświetlenie i hierarchię informacji. Przy rozbudowie istniejącej gry odtwórz stan wyjściowy na powtarzalnym scenariuszu.
3. Zbuduj reguły, ruch i reakcje na wejście gracza. Powiąż animację, dźwięk, kamerę i efekty z wydarzeniami symulacji. Dbaj o widoczność celu i aktywnej postaci podczas akcji. Użyj funkcji silnika dostępnych dla docelowego renderera i przeglądarki.
4. Ustal cel czasu klatki i moment pierwszej grywalnej klatki dla urządzeń docelowych. Profiluj scenę wymagającą najwięcej oraz pierwsze uruchomienie. Wybieraj skalowalne ustawienia grafiki i zwiększaj jakość tam, gdzie pomiar pokazuje zapas czasu lub pamięci. Skorzystaj z odpowiedniej referencji.
5. Uruchom produkcyjną wersję przez HTTP z docelową ścieżką bazową. Przejdź zmienioną funkcję oraz pełny cykl rozgrywki. Sprawdź wspierane urządzenia i mechanizmy awaryjne. W podsumowaniu podaj zmienione zachowanie, faktycznie sprawdzone konfiguracje i wyniki pomiarów, jeśli je wykonano.

## Referencje

| Zadanie | Materiał |
| --- | --- |
| Warstwa wizualna, animacja, materiały, oświetlenie, efekty i audio | [Grafika i efekty](references/grafika-i-efekty.md) |
| Tekstury HD, mapy PBR, atlasy, kompresja GPU i budżet pamięci | [Tekstury wysokiej rozdzielczości](../tekstury-wysokiej-rozdzielczosci/SKILL.md) |
| Modele ludzi, sportowcy, rigging, animacja i tłum | [Human & Sports Character 3D Engineering](../human-sports-character-3d/SKILL.md) |
| Tryb kariery skoczka, progresja, trenerzy, sprzęt i kalendarz | [Kariera skoczka](../kariera-skoczka/SKILL.md) |
| Pętla gry, kolizje, fizyka, kamera i sterowanie | [Fizyka i sterowanie](references/fizyka-i-sterowanie.md) |
| Dobór silnika, WebGPU i WebGL, budżet klatki, profilowanie i publikacja | [Silniki i wydajność](references/silniki-i-wydajnosc.md) |

## Zastosowanie w SKOKACH 2027

Ścieżki poniżej zaczynają się w głównym katalogu repozytorium.

- `work/podmuch/dist/index.html` zawiera pętlę symulacji, sterowanie, interfejs i ścieżkę rezerwową 2D. `work/podmuch/render3d.mjs` korzysta z Three.js i WebGL. `work/podmuch/conditions3d.mjs` oraz `work/podmuch/broadcast3d.mjs` obsługują warunki atmosferyczne i oprawę transmisji. Sprawdź istniejące poziomy jakości oraz ścieżkę renderowania bez postprocessingu przed dodaniem kolejnej opcji.
- Do pomiarów uruchom grę z `?perf=1`. Użyj `window.skokiPerf.reset()`, rozegraj powtarzalny skok, a następnie odczytaj `window.skokiPerf.report()`. Raport podaje medianę i p95 odstępu między klatkami oraz czasu kodu CPU. Do czasu GPU użyj osobnego pomiaru. Porównania przeprowadzaj na tej samej skoczni, przy tej samej kamerze, pogodzie i jakości. Powtórz najcięższy przypadek z reflektorami lub śniegiem.
- Gdy zadanie dotyczy techniki skoku albo zgodności symulacji lub punktacji ze sportem, użyj również skilla `skoki-narciarskie`. Przy zmianach w działaniu gry wykonaj budowanie, testy i publikację zgodnie z `AGENTS.md` i `README.md`.

## Spójność interfejsu i okien menu

- **Jednolite klasy rozmiarów okien (PC)**: utrzymuj maksymalnie dwie stałe szerokości okien dialogowych, aby przełączanie między menu nie powodowało skoków układu ani dezorientacji — boczne okna z podglądem sceny (`Zawodnik`, `Kamera`, `Pogoda`) mają wspólną szerokość `min(408px, 44vw)`, a wyśrodkowane okna narzędziowe (`Sterowanie`, `Skocznie`, `Multiplayer`, `Rekordy`) mają wspólną szerokość `min(780px, calc(100% - 24px))` oraz ten sam padding (`16px 18px`) i promień zaokrąglenia (`24px`). Na ekranach mobilnych (`< 820px` / portret) oba typy przechodzą płynnie w pełną szerokość z bezpiecznym przewijaniem.
- **Spójna hierarchia rozmiarów przycisków**: stosuj jedną skalę dla całej gry — przycisk akcji standardowej `min-height: 36px` (`42px` na dotyku), pigułka przełącznika/zakładki `min-height: 34px`, główny przycisk CTA `min-height: 44px`, spójny styl `Minimal Glass Pill` (`border-radius: 999px`).
- **Kontrast na jasnych i ciemnych powierzchniach**: nigdy nie polegaj na półprzezroczystym globalnym tle przycisku na jasnych kartach (np. ekran wyniku po skoku, tabele rund). Każdy przycisk na jasnym tle musi mieć jawnie zdefiniowane ciemne tło i wysoki kontrast tekstu (WCAG AA+).

