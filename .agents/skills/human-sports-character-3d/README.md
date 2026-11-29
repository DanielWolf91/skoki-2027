# Human & Sports Character 3D Engineering

Skill do tworzenia i oceny postaci ludzkich i sportowych 3D, od ujęcia bohatera po pełne trybuny. Obejmuje proces artystyczny, biomechanikę, animację, integrację i pomiary. Do uruchomienia użyj `$human-sports-character-3d`.

## Instalacja i wymagania

Skopiuj cały katalog `human-sports-character-3d` do `.agents/skills/` w repozytorium, które ma korzystać ze skilla. W innym kliencie umieść go w katalogu obsługującym Agent Skills. Zacznij od [SKILL.md](SKILL.md).

Walidatory wymagają Pythona 3.10+ i korzystają z biblioteki standardowej. Eksport, optymalizacja slotów i LOD używają Blendera w trybie headless z eksporterem glTF. Sprawdzona wersja to Blender 4.3.2. Dostępność kompresji Draco zależy od dystrybucji Blendera.

## Polecenia

Przykłady uruchamiaj z katalogu skilla. Zastąp ścieżki rzeczywistymi plikami projektu.

```sh
python scripts/validate_model.py build/athlete.glb --require-skin --joint hips --max-triangles 80000
python scripts/validate_animations.py build/athlete.glb --require-clip Sprint
python scripts/validate_model.py build/athlete.glb --review review.json --require-review --min-score 80
blender -b --factory-startup --disable-autoexec --python-exit-code 3 --python scripts/export_glb.py -- source.blend build/athlete.glb
blender -b --factory-startup --disable-autoexec --python-exit-code 3 --python scripts/optimize_model.py -- source.blend build/optimized.glb --max-influences 4
blender -b --factory-startup --disable-autoexec --python-exit-code 3 --python scripts/generate_lod.py -- source.blend build/lod --ratios .55,.25,.10 --mesh 'Body*'
```

| Skrypt | Wynik i ograniczenia |
| --- | --- |
| `validate_model.py` | JSON z trójkątami, materiałami, wymiarami rozpoznanych obrazów, jointami, wagami, błędami i oceną z dostarczonych dowodów. Budżety możesz ustawić flagami. |
| `validate_animations.py` | JSON z klipami, kanałami, czasem trwania i problemami próbkowania. Użyj `--require-animations` przy klipach osadzonych. Dla póz proceduralnych sprawdź rzeczywisty przebieg w silniku. |
| `export_glb.py` | GLB sceny z teksturami obsługiwanymi przez eksporter, skinningiem, morphami, extras i animacjami. `--static` wyłącza klipy. |
| `optimize_model.py` | GLB z połączonymi powtarzającymi się slotami materiałów i wyczyszczonymi nieużywanymi slotami. `--max-influences` włącza ograniczenie wag przez eksporter. Skrypt zgłasza pominięte siatki współdzielone lub z nadpisaniami. |
| `generate_lod.py` | Niezależne pliki `*-lod1.glb` itd. przez uproszczenie wskazanych siatek. Siatki z shape keys pozostają w plikach bez decymacji. Dopracuj je ręcznie, gdy potrzebują osobnych LOD. |

Do eksportu Blender przyjmuje `.blend`, `.gltf` i `.glb`. Parametr `--overwrite` pozwala podmienić plik wyjściowy. Skrypty zapisują GLB do osobnej ścieżki i raportują wynik po udanym eksporcie. `--draco` wymaga, żeby zapis rzeczywiście zawierał rozszerzenie Draco. Gdy używasz skompresowanego pliku, zweryfikuj wersję przed kompresją oraz załadowanie gotowego pliku w silniku.

Walidatory mają kody wyjścia `0` dla zaliczonych wymaganych kontroli, `1` dla wykrytych problemów lub wymaganej oceny poniżej progu, `2` dla błędu odczytu, argumentów lub uszkodzonego dokumentu. `--strict` traktuje ostrzeżenia o pominiętych kontrolach jako niepowodzenie. Lista `required_extensions` służy do sprawdzenia dostępności loaderów. Do pełnej zgodności formatu użyj walidatora Khronos. [glTF Validator](https://github.khronos.org/glTF-Validator/)

Szablony JSON opisują decyzje produkcyjne projektu. Opcje konkretnych skryptów zobaczysz przez `--help`. Dowody do oceny uzupełniaj według [standardów jakości](references/quality-standards.md).

## Testy pakietu

```sh
python -m unittest discover -s tests -v
RUN_BLENDER_TESTS=1 python -m unittest discover -s tests -v
```

Opcjonalnie ustaw `BLENDER` na ścieżkę do binarki. Testy tworzą pliki tymczasowe. Scena testowa obejmuje szkielet, animację i powtarzające się materiały, dzięki czemu można sprawdzić eksport, optymalizację i uproszczenie bez zależności od konkretnej gry. Testy modelu produkcyjnego wykonuj niezależnie, według przykładu właściwego projektu.
