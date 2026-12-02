# SKOKI 2027

Przeglądarkowa gra w skoki narciarskie z karierą od młodzika do mistrzostw świata, treningiem, konkursami, Pucharem Świata i Turniejem Czterech Skoczni.

[Zagraj w SKOKI 2027](https://danielwolf91.github.io/skoki-2027/)

## Uruchomienie i rozwój

Sklonuj repozytorium, zainstaluj Node.js 24 lub nowszy i uruchom polecenia w głównym katalogu projektu.

```sh
npm run setup
npm run build
npm test
```

Otwórz `work/podmuch/Podmuch-built.html` w przeglądarce, aby sprawdzić zbudowaną wersję gry. Do wydania na GitHub Pages skopiuj ten plik jako `index.html` w głównym katalogu repozytorium, a następnie zapisz zmiany na gałęzi `main`.

## Pliki projektu

- `work/podmuch/dist/index.html` zawiera interfejs, sterowanie, fizykę i reguły zawodów.
- `work/podmuch/career.mjs` i `career.css` zawierają logikę i centrum kariery. Sezon mistrzowski obejmuje Falun, olimpijskie Predazzo oraz cztery serie lotów w Planicy. Gra zapisuje karierę lokalnie, również między seriami. Powtórki ostatniego i najlepszego skoku na skoczni są przechowywane w IndexedDB.
- `work/podmuch/render3d.mjs`, `conditions3d.mjs` i `broadcast3d.mjs` odpowiadają za grafikę, pogodę i oprawę transmisji.
- `work/podmuch/athlete.glb` to model 3D skoczka. Skrypt `build-athlete.py` pozwala go wygenerować ponownie za pomocą Pythona i NumPy.
- `work/podmuch/surface-tiles.bin.z` zawiera współdzielone mapy detalu otoczenia i ubrań kibiców. Profile Płynność, Standardowa i Wysoka używają odpowiednio kafelków 64, 128 i 256 px. Aby odtworzyć plik, uruchom `python work/podmuch/build-surface-tiles.py` z zainstalowanymi NumPy i Pillow. Poly Haven i ambientCG udostępniają wykorzystane skany na licencji CC0. Mapa lodu powstaje w skrypcie. [Licencja Poly Haven](https://polyhaven.com/license) · [Tkanina Fabric030](https://ambientcg.com/view?id=Fabric030) · [Licencja ambientCG](https://docs.ambientcg.com/license/)
- `work/podmuch/mountain-relief.bin` i `mountain-diffuse.webp` powstały z „Great Mountain” autorstwa Gesy. Próbki wysokości zapisano w siatce 97 × 97, a teksturę śniegu i skał przekonwertowano na WebP. W grze dopasowano skalę, obrót, wysokość i przejście do terenu skoczni. [Great Mountain](https://sketchfab.com/3d-models/great-mountain-dd826f1f05c544ccb671949ebca59721) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- `work/skoki-site` zawiera opcjonalny serwer zapisu i migrację bazy D1. Własne wdrożenie serwera wymaga bazy D1 i zaufanej warstwy uwierzytelniania ustawiającej nagłówek tożsamości. Wersja na GitHub Pages zapisuje dane w przeglądarce.

## Pokoje multiplayer

Gra korzysta z endpointu `/api/rooms` osobnego Cloudflare Workera. Stan pokoju to plik `rooms/<kod>.json` w repozytorium wyników. GitHub Pages wczytuje publiczny adres API z `multiplayer-config.json`. Puste pole `api` oznacza, że serwer pokoi nie został jeszcze podłączony.

Do uruchomienia przygotuj osobne, zainicjalizowane repozytorium wyników i token z dostępem **Contents: Read and write** tylko do niego. Ustaw nazwę `właściciel/repozytorium` jako zmienną `GITHUB_REPOSITORY` Workera. Token dodaj jako sekret `GITHUB_TOKEN` w panelu Cloudflare lub przez Wrangler. Następnie w katalogu `work/skoki-multiplayer` uruchom:

```sh
npx wrangler secret put GITHUB_TOKEN
npx wrangler deploy --var GITHUB_REPOSITORY:właściciel/repozytorium
```

W `multiplayer-config.json` wpisz pełny adres wdrożonego Workera kończący się na `/api/rooms` i opublikuj plik na GitHub Pages. Zmienna `GAME_ORIGINS` w konfiguracji Workera określa dozwolone adresy strony gry.

Test `node work/skoki-multiplayer/verify.mjs` sprawdza Worker z atrapą API GitHuba. Pokoje są przeznaczone do gry ze znajomymi. Worker pilnuje kolejności i sprawdza format wyniku, a fizyka i noty są liczone w przeglądarce gracza.
