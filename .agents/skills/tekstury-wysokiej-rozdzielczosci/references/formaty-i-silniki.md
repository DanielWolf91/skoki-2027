# Formaty i integracja z silnikami

## Dobór formatu

| Użycie | Co porównać |
| --- | --- |
| Kolor bazowy i szerokie powierzchnie PBR | KTX2 z ETC1S (BasisLZ), gdy priorytetem jest mały transfer. Porównaj z UASTC przy cienkich detalach, na gradientach lub gdy pojawiają się bloki kompresji. |
| Normalne, maski i tekstury wymagające dokładności | Przetestuj KTX2 z UASTC i opcjonalną kompresją Zstandard. Sprawdź wynik po transkodowaniu do rzeczywistego formatu GPU oraz oświetloną scenę. Rozważ osobne tekstury jednokanałowe lub dwukanałowe, jeśli loader i materiał je obsługują. |
| UI, napisy, linie i sprite’y z alfą | Porównaj bezstratny WebP lub PNG, a dla skalowalnego UI użyj wektorów, jeśli renderer je obsługuje. Przetestuj alfa po dekodowaniu i filtrowaniu. Do sprite’ów świata rozważ skompresowany atlas dopiero po porównaniu krawędzi w ruchu. |
| Graficzne tła i nieprzezroczyste ilustracje | Porównaj AVIF, WebP lub JPEG pod kątem transferu i czasu dekodowania. Oszacuj również pamięć po wgraniu zdekodowanego obrazu. |
| Oświetlenie środowiskowe HDR | Użyj potoku HDR przewidzianego przez silnik, np. HDR lub EXR przed przefiltrowaniem mapy środowiska. Sprawdź, które formaty GPU można próbkować i filtrować na docelowym backendzie. |

KTX2 jest kontenerem. Przy teksturach Basis Universal zawartość jest transkodowana np. do ASTC, BC lub ETC2, zależnie od urządzenia, mapy i wersji loadera. Zapisz rzeczywisty format po transkodowaniu, w tym przypadki rozpakowania do nieskompresowanej tekstury. WebP, AVIF, JPEG i PNG mogą zmniejszać pobieranie, a pamięć GPU zależy od formatu wybranego po dekodowaniu i od mipmap. [Khronos KTX](https://github.khronos.org/KTX-Specification/ktxspec.v2.html) · [KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu)

## Kolor, kanały i próbkowanie

- Kolor bazowy i emisję w typowej konfiguracji LDR oznacz jako sRGB, a normalne, wysokość, szorstkość, metaliczność i AO traktuj jako dane liniowe. Zachowaj oczekiwania materiału dotyczące alfy i premultiplikacji. Przy glTF w typowym układzie ORM kanał R przechowuje AO, G szorstkość, B metaliczność. Dopasuj konwencję osi Y mapy normalnych do eksportera i silnika. [Specyfikacja glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#materials)
- Dla powierzchni 3D użyj pełnego łańcucha mipmap i porównaj filtrowanie trójliniowe. Przy przygotowaniu mipmap filtruj obrazy barwne w przestrzeni liniowej, a uśrednione wektory normalnych normalizuj. Przy maskach alfa testuj pokrycie w niższych mipach, a przy atlasach dodaj ekstruzję krawędzi i zapas dostosowany do filtrowania. Ustaw wrap po sprawdzeniu szwów kafelków, także przy mniejszych mipach.
- Podnoś anizotropię dla terenu, dróg, torów i innych powierzchni widzianych pod ostrym kątem. Testuj wartości profilami, do limitu raportowanego przez renderer. W WebGPU ustawienie anizotropii powyżej 1 wymaga filtrów `linear` dla `magFilter`, `minFilter` i `mipmapFilter`. W atlasie sprite’ów użyj filtrowania odpowiedniego do stylu. Pikselowa grafika może potrzebować `nearest`. [WebGL EXT_texture_filter_anisotropic](https://developer.mozilla.org/en-US/docs/Web/API/EXT_texture_filter_anisotropic) · [WebGPU GPUSamplerDescriptor](https://www.w3.org/TR/webgpu/#dictdef-gpusamplerdescriptor)

## Sprawdź możliwości uruchomionego backendu

| Środowisko | Co sprawdzić |
| --- | --- |
| WebGL 2 | Odczytaj `gl.getParameter(gl.MAX_TEXTURE_SIZE)`, a dla tablic także `gl.MAX_ARRAY_TEXTURE_LAYERS`. Sprawdź rozszerzenia dla ASTC i BC oraz zgodność formatów ETC2 z konkretną ścieżką uploadu lub loaderem. Dla anizotropii sprawdź `EXT_texture_filter_anisotropic` i limit rozszerzenia. |
| WebGPU | Sprawdź `adapter.features` przed zamówieniem urządzenia. Włącz odpowiednie funkcje w `requiredFeatures`, a użycie opieraj na `device.features` oraz limitach `device.limits`, np. `maxTextureDimension2D`. Dla kompresji użyj dostępnych `texture-compression-astc`, `texture-compression-bc` lub `texture-compression-etc2`. Uzgodnij minimalny backend z projektem. |

Maksymalny wymiar tekstury określa, czy pojedynczy zasób o danych wymiarach jest dozwolony. Pamięć potrzebną dla całej sceny oszacuj oddzielnie. Pomiary wykonuj na uruchomionym rendererze, niezależnie od nazwy przeglądarki lub domniemanej klasy sprzętu. [Zalecenia WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) · [Specyfikacja WebGPU](https://www.w3.org/TR/webgpu/)

## Podłącz do istniejącego potoku

- **Three.js** — powiąż `KTX2Loader` z aktywnym rendererem przez `detectSupport(renderer)`, po inicjalizacji renderera zgodnie z używaną wersją. Skonfiguruj ścieżkę do transkodera i przekaż loader do `GLTFLoader` przy osadzonych mapach glTF. Sprawdź produkcyjne adresy plików JavaScript i WASM oraz zachowanie rezerwowego wariantu. [KTX2Loader](https://threejs.org/docs/#KTX2Loader) · [GLTFLoader](https://threejs.org/docs/#GLTFLoader)
- **Babylon.js** — wykorzystaj obsługę KTX2 w silniku i potoku glTF. Sprawdź dostępność plików dekodera na hostingu, logi wczytania i format użyty w WebGL albo WebGPU. [Tekstury skompresowane w Babylon.js](https://doc.babylonjs.com/features/featuresDeepDive/materials/using/ktx2Compression)
- **Godot i Unity** — użyj opcji importu i ustawień kompresji dla platformy eksportu. Porównaj formaty w gotowej wersji przeglądarkowej, w tym zgodność wybranego wariantu na telefonie i komputerze. Profil gry uruchomionej w edytorze służy jako oddzielny pomiar. [Godot — import obrazów](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html) · [Unity — kompresja tekstur na Web](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-texture-compression.html)
- **PixiJS i Phaser** — rozważ atlas według częstotliwości współwystępowania sprite’ów. Przetestuj marginesy, wczytywanie pojedynczych scen, zgodność z aktywnym rendererem i liczbę partii rysowania. Przy teksturach skompresowanych użyj loadera obsługiwanego przez wersję silnika i zaplanuj zwykły wariant atlasu dla ścieżki awaryjnej. [Zasoby PixiJS](https://pixijs.com/8.x/guides/components/assets) · [Tekstury w Phaserze](https://docs.phaser.io/phaser/concepts/textures)
- **Wiele podobnych kafelków lub warstw terenu** — porównaj tablicę tekstur i atlas, jeśli ogranicza je liczba powiązań zasobów lub partii rysowania. Przy tablicy sprawdź zgodność wymiarów, formatu, mipmap i limitu warstw. Dla dużego, unikatowego terenu sprawdź dzielenie na strefy i mechanizmy strumieniowania dostępne w silniku.
