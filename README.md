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
- `work/podmuch/surface-tiles.bin.z` zawiera współdzielone mapy detalu materiałów 3D. Profile Płynność, Standardowa i Wysoka używają odpowiednio kafelków 64, 128 i 256 px. Aby odtworzyć plik, uruchom `python work/podmuch/build-surface-tiles.py` z zainstalowanymi NumPy i Pillow. Poly Haven i ambientCG udostępniają wykorzystane skany na licencji CC0. Mapy lodu i wykończeń sprzętu powstają w skrypcie. [Licencja Poly Haven](https://polyhaven.com/license) · [Tkanina Fabric030](https://ambientcg.com/view?id=Fabric030) · [Licencja ambientCG](https://docs.ambientcg.com/license/)
- `work/skoki-site` zawiera opcjonalny serwer zapisu i migrację bazy D1. Własne wdrożenie serwera wymaga bazy D1 i zaufanej warstwy uwierzytelniania ustawiającej nagłówek tożsamości. Wersja na GitHub Pages zapisuje dane w przeglądarce.
