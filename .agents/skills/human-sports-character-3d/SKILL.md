---
name: human-sports-character-3d
description: Projektuje, pozyskuje, rigguje, animuje i optymalizuje realistyczne postacie ludzkie 3D, sportowców, NPC i publiczność. Używaj przy modelowaniu anatomii, retopologii, skinningu, IK, retargetingu, mocapie, biomechanice sportu, LOD, eksporcie GLB, crowd renderingu i testach postaci w SKOKACH 2027 oraz innych grach na przeglądarki, telefony i komputery.
---

# Human & Sports Character 3D Engineering

Doprowadź postać od referencji i źródła do działającego modelu w silniku. Jakość ustalaj na podstawie docelowej kamery, ruchu, oświetlenia i budżetu klatki. Dla bohaterów i sportowców zachowaj charakterystyczną sylwetkę, naturalne deformacje i wygląd sprzętu w akcji. Dla tłumu oceniaj przede wszystkim różnorodność i reakcje widoczne w ujęciu. Proste bryły wykorzystuj do blokowania sceny, kolizji i testów technicznych.

## Przebieg pracy

1. **Rozpoznaj projekt.** Sprawdź używany silnik i renderer, wersje narzędzi, format wydania, skalę świata, kamery, platformy, liczebność postaci, role i docelowe ujęcia. Odtwórz działający stan wyjściowy. Wybierz profil postaci i krytyczne pozy. W nowej dyscyplinie zdefiniuj kontakt z podłożem i sprzętem oraz źródło ruchu.
2. **Zdobądź bazę o właściwej jakości.** Zbierz widoki i nagrania ruchu. Rozważ model własny, licencjonowany lub wygenerowany. Oceniaj anatomię, topologię, twarz, rig, koszt i prawa do dystrybucji przed integracją. Porównuj modele w realistycznym oświetleniu, w podstawowej pozie i podczas kluczowej akcji.
3. **Przygotuj zasób.** Ustal osie, metry i pozę referencyjną. Zrób retopologię, UV, tekstury PBR, rig, wagi i mocowania akcesoriów. Zachowaj edytowalny model źródłowy. Przy retargetingu mapuj faktyczne kości i osie. Dopasuj stroje, twarze, wyposażenie i budowy ciała do przeznaczenia postaci.
4. **Zintegruj animację i fizykę.** Wybierz jedno źródło trajektorii i połącz je z maszyną stanów. Ustaw przejścia, FK/IK, blokady kontaktu, dodatki dla ruchu wtórnego i animacje proceduralne. Przyznaj osobne profile biomechaniczne dyscyplinom. Odtwórz to samo zdarzenie w rozgrywce i powtórce, w tym upadek lub zerwanie kontaktu.
5. **Optymalizuj na typowym sprzęcie.** Przygotuj LOD, budżety kości, warianty tekstur i współdzielenie materiałów. Mierz zbliżenie bohatera, wymagający stadion oraz powrót i restart sceny. Dobierz kompresję, częstotliwość animacji, cienie i skalę renderowania do zaobserwowanego kosztu. Utrzymaj reguły rozgrywki i czytelność postaci w każdym profilu.
6. **Sprawdź i popraw.** Uruchom walidatory struktury i animacji. Obejrzyj rendery z różnych stron oraz pełną sekwencję w silniku. Zapisz ocenę 0–100 w kategoriach, dla których masz dowody. Porównaj ten sam scenariusz przed zmianą i po niej. Popraw wykryte problemy, ponów testy i zgłoś ograniczenia, jeśli brakuje danego sprzętu, licencji albo narzędzia.

## Wybierz materiały do zadania

| Praca | Materiał |
| --- | --- |
| Ciało, twarz, dłonie, włosy, różnorodność | [Anatomia człowieka](references/human-anatomy.md) |
| Skoki narciarskie i inne dyscypliny | [Biomechanika sportowa](references/sports-biomechanics.md) |
| Model, topologia, UV, PBR, warianty i eksport | [Modelowanie postaci](references/character-modeling.md) |
| Rig, wagi, retargeting, mocap, IK i animacja proceduralna | [Inżynieria animacji](references/animation-engineering.md) |
| Tłum, animacje GPU, reakcje trybun, impostory | [Renderowanie tłumu](references/crowd-rendering.md) |
| LOD, budżety, WebGL 2 i WebGPU, telefony | [Optymalizacja](references/mobile-optimization.md) |
| Narzędzia, formaty i biblioteki modeli | [Źródła zasobów](references/asset-sources.md) |
| Prawa do modelu, ubioru, animacji i dystrybucji | [Licencje](references/licensing.md) |
| Walidacja techniczna, ocena 0–100 i dowody | [Standardy jakości](references/quality-standards.md) |
| Instalacja, polecenia, skrypty i testy | [README](README.md) |

## Szablony i przykłady

Użyj [konfiguracji postaci](templates/character-config.json), [profilu sportowca](templates/athlete-config.json), [profilu tłumu](templates/crowd-config.json) i [profili jakości](templates/quality-profiles.json) jako punktów wyjścia. Zastosowanie pokazują [przykład skoczka](examples/skoki-2027.md), [przykład piłkarza](examples/football-player.md) i [formularz oceny](examples/quality-review.json).

## SKOKI 2027

- `work/podmuch/build-athlete.py` generuje `athlete.glb`. `work/podmuch/render3d.mjs` steruje 15 kośćmi na podstawie nazw i `extras.restEnd`. Przed zmianą modelu zachowaj kontrakt szkieletu, osie i punkty wiązań oraz sprawdź rig podczas gry, powtórki i podium.
- `work/podmuch/dist/index.html` steruje pozami proceduralnie i ustala pozycje nart, butów, kontaktu oraz śladów. Używaj `npm run build`, `npm test` i porównania ujęć w przeglądarce. Przy zmianie techniki korzystaj także ze skilla `skoki-narciarskie`, a przy nowym materiale ze skilla `tekstury-wysokiej-rozdzielczosci`.
- Pełne polecenia, aktualne założenia oraz testy produkcyjnego zawodnika są w [przykładzie SKOKÓW 2027](examples/skoki-2027.md). Zasady publikacji wynikają z instrukcji repozytorium.
