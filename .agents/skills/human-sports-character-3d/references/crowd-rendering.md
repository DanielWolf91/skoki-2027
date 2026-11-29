# Renderowanie tłumu

## Wieloskalowa widownia

| Ujęcie | Geometria i ruch |
| --- | --- |
| Kibic widoczny z bliska | Dopracowana twarz, sylwetka i ubiór. Rig upraszczaj po pomiarze. Poszczególnym kibicom przypisz animacje i nakładki tego, co trzymają. |
| Trybuna w średnim planie | Kilka siatek współdzielonych instancjami. Gdy backend to obsługuje, użyj instancji siatek skinnowanych albo Vertex Animation Textures (VAT). Połącz warianty kolorów i strojów atlasem i danymi instancji. |
| Duże sektory w oddali | Proste sylwetki, impostory lub billboardy, przycięte do widocznych sektorów. Zachowaj czytelność kolorów, pustych miejsc, flag i różnic wysokości. |

Podziel widownię na sektory i wiązki instancji, które można odfiltrować na podstawie frustum, odległości lub wsparcia occlusion culling w silniku. Dobierz wielkość sektora do kamery. Za duże sektory zwiększają koszt niewidocznych pikseli i trójkątów. Za małe dodają draw calls. Na dystansie testuj niższą częstotliwość zmian danych animacji z interpolacją.

## Crowd Behavior Engine

1. Zapisz przejście zdarzenia z rozgrywki na czas symulacji. Wejściami mogą być start, wybicie, przyziemienie, rekord, ogłoszenie wyniku i dekoracja.
2. Każdemu zdarzeniu nadaj zasięg, obwiednię narastania i wygasania, warianty ruchu oraz udział sektorów. Dla rekordowego skoku można uruchomić falę z różnymi opóźnieniami sektorów.
3. Zróżnicuj reakcje przez deterministyczne ziarno per widz, opóźnienie sektora, fazę klipu, wariant ubrania, budowę ciała i niewielki rozrzut prędkości reakcji. Modeluj też spoczynek, obserwowanie, klaskanie, podskok, machanie, szaliki i flagi. Utrzymaj sterowanie chmurą instancji na GPU, gdy pomiar potwierdza korzyść.
4. Powtórka powinna z danych zdarzenia odtworzyć tę samą reakcję. Przy skoku po osi czasu wylicz stan z czasu zdarzenia. Aktualizuj dane sektorami, z pominięciem zasłoniętych lub dalekich fragmentów.
5. Porównaj koszt widowni przy pustej arenie i pełnych trybunach, z kamerą na linię tysięcy widzów, z rozdzieleniem kosztu CPU, GPU i przezroczystości flag. Dobierz fallback dla WebGL 2 lub mobilnej konfiguracji, gdy nie ma wsparcia wybranej techniki VAT lub instancing skinningu.

Atlas, VAT i geometria instancjonowana mogą mieć różne koszty pamięci. Przy VAT sprawdź precyzję, ograniczenia rozmiaru tekstury, interpolację klatek i import danych liniowych. Przy LOD imposterów dopasuj kierunek kadru i wariant oświetlenia. [Three.js InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html) · [Babylon.js thin instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances)
