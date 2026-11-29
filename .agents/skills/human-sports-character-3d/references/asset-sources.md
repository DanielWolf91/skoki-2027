# Źródła zasobów i dobór narzędzi

## Co sprawdzić przed wyborem

- Porównaj własny model, profesjonalny asset gotowy i model wygenerowany na tym samym zestawie ujęć, ruchów i platform. Dla generowanych zasobów zapisz narzędzie, wersję i dozwolony sposób użycia. Sprawdź retopologię, ręce i twarz, animowalność, licencję modelu bazowego i części.
- W karcie assetu zweryfikuj model szkieletu, osie, skalę, edytowalne pliki, morph targety i źródła tekstur. Pobierz lub wykonaj test nisko ryzykownej próbki dopiero po dopasowaniu przeznaczenia. Zasób oceniaj również w docelowym silniku.
- Zapisz sprawdzoną wersję narzędzia, dokumentację, wsparcie formatu i koszty licencji lub zależności. Jeśli dana usługa zmieniła warunki lub niedostępna jest jej infrastruktura, wybierz sprawdzony odpowiednik. Korzystaj z [procedury licencyjnej](licensing.md).

## Techniki i formaty

| Zastosowanie | Kandydaci do weryfikacji |
| --- | --- |
| Modelowanie, bake, eksport i automatyzacja | Blender i jego eksporter glTF. MakeHuman lub MPFB jako baza po sprawdzeniu kompatybilności obu części i licencji assetów. [Blender glTF](https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html) · [MPFB](https://github.com/makehumancommunity/mpfb2) · [MakeHuman](http://www.makehumancommunity.org/) |
| Ruch i rig | Własny mocap i procedury, Mixamo dla materiałów, które pasują do riga i licencji. Porównaj retargeting po imporcie. [Mixamo](https://www.mixamo.com/) |
| Przenośny format | GLB lub glTF 2.0 z rejestrem rozszerzeń. Przy avatarach VRM sprawdź metadane i mapowanie humanoida. Ready Player Me rozważ po sprawdzeniu dostępności usługi, sposobu dostarczenia pliku i licencji. [glTF](https://www.khronos.org/gltf/) · [VRM](https://vrm.dev/en/) |
| Renderowanie | Three.js, Babylon.js lub PlayCanvas z faktycznie działającym backendem i obsługą skinningu, morphów oraz shaderów. [Three.js](https://threejs.org/docs/) · [Babylon.js](https://doc.babylonjs.com/) · [PlayCanvas](https://developer.playcanvas.com/) |
| Kompresja i fizyka | Meshoptimizer, Draco, KTX2/Basis Universal, a dla interakcji fizycznych np. Rapier. Sprawdź rzeczywistą obsługę kodeka i limitację backendu. [Meshoptimizer](https://meshoptimizer.org/) · [Draco](https://github.com/google/draco) · [KTX](https://www.khronos.org/ktx/) · [Rapier](https://rapier.rs/) |

## Katalogi modeli i ruchu

Przeszukaj katalogi pod kątem roli, stylu i riga. Sketchfab, Fab, CGTrader, TurboSquid, BlenderKit i publiczne repozytoria GitHub mogą oferować użyteczne modele. Katalogi zawierają zasoby o różnych licencjach. Dla open source wybieraj repozytoria z wyraźną licencją obejmującą materiały, tekstury i animacje. [Sketchfab](https://sketchfab.com/) · [Fab](https://www.fab.com/) · [CGTrader](https://www.cgtrader.com/) · [TurboSquid](https://www.turbosquid.com/) · [BlenderKit](https://www.blenderkit.com/) · [GitHub](https://github.com/)
