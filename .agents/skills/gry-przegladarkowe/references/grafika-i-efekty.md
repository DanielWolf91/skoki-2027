# Grafika i efekty

## Kierunek wizualny

- Ustal styl, skalę i elementy rozpoznawcze sceny. Dopracuj sylwetkę postaci, czytelność nawierzchni i kompozycję z kamery używanej podczas rozgrywki. Sprawdź pierwszy plan i tło w ruchu oraz na małym ekranie.
- W 3D wykorzystaj spójne oświetlenie kierunkowe i otoczenia, kontrast między materiałami, cienie kontaktowe i wiarygodną skalę tekstur. Przy renderingu PBR pracuj w przestrzeni liniowej, oznacz tekstury koloru wejściowego zgodnie z przestrzenią danych, a mapy normalnych, metaliczności i chropowatości traktuj jako dane. Dobierz ekspozycję i tone mapping do pełnej sceny. Przed dodaniem efektów sprawdź dzienne, ciemne i kontrastowe ujęcia. [Specyfikacja glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- W 2D buduj głębię przez plany, paralaksę, spójne oświetlenie sprite’ów i animację. Utrzymuj ostre krawędzie tam, gdzie styl tego wymaga. Użyj atlasów i grupuj sprite’y według tekstur, trybu mieszania oraz kolejności warstw. [Porady wydajnościowe PixiJS](https://pixijs.com/8.x/guides/concepts/performance-tips)
- Wczytuj zasoby w spójnej skali i układzie osi. W 3D użyj glTF lub GLB, jeśli silnik wspiera ten format. Sprawdź narzut tekstur po dekodowaniu, a dla większych zestawów rozważ KTX2 z Basis Universal po potwierdzeniu obsługi transkodera. Zmierz koszt pobrania, dekodowania i pamięć GPU, zwłaszcza na telefonie. [Specyfikacja glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) · [KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu)

## Ruch i reakcja na akcję

| Zdarzenie | Czytelna reakcja |
| --- | --- |
| Przyspieszanie lub lot | Zmiana pozy, dźwięku opływu i delikatne prowadzenie kamery według prędkości. |
| Kontakt z podłożem | Animacja amortyzacji, krótki dźwięk i wyrzut cząstek zależny od rodzaju nawierzchni oraz energii kontaktu. |
| Przejście dnia w noc | Płynna zmiana światła otoczenia i ekspozycji, źródła emitujące światło oraz selektywna poświata. |
| Pogoda | Warstwy śniegu, mgły lub deszczu o różnej głębi, kierunek ruchu cząstek wynikający z wiatru i czytelna postać w najgorszych warunkach. |

- Emituj efekty po zmianie stanu lub zdarzeniu kontaktu. Jednorazowe dźwięki i cząstki uruchamiaj raz na zdarzenie. Efekty ciągłe aktualizuj płynnie na podstawie prędkości, odległości lub intensywności. Przy powtórce odtwarzaj je zgodnie z czasem symulacji.
- Używaj animacji szkieletowej, blendowania poz i IK tam, gdzie poprawiają kontakt stóp, dłoni lub sprzętu z otoczeniem. Sprawdzaj animację przy różnych prędkościach i rozmiarach postaci. Ustal, czy przesunięcie postaci pochodzi z fizyki, kontrolera czy root motion, i zachowaj jedno źródło ruchu.
- Rozpocznij dźwięk po akcji gracza, zapewnij wyciszenie i reaguj na pauzę oraz ukrycie karty. Dobierz delikatność drgań kamery, błysków oraz wibracji do informacji, którą niosą. Respektuj `prefers-reduced-motion` przy efektach dekoracyjnych i zapewnij czytelną sygnalizację także bez dźwięku. [Zasady automatycznego odtwarzania dźwięku](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

## Skalowanie efektów

- Porównuj scenę z włączonym i wyłączonym efektem przy tej samej ekspozycji i kamerze. Oceń czytelność sceny i koszt klatki. Wybieraj efekty powiązane z materiałem, światłem lub akcją, np. poświatę na lampach, ślady na śniegu i pył przy kontakcie.
- Ogranicz przezroczysty overdraw. Dla mgły, poświaty i części obróbki obrazu sprawdź bufor w mniejszej rozdzielczości. Użyj puli cząstek lub instancji i wygaszaj cząstki poza zasięgiem kamery. Mierz duże skupiska, które nakładają się w kadrze. Przy dostępnej funkcji compute porównaj symulację cząstek na GPU z prostszą ścieżką na WebGL.
- W niższym profilu redukuj najpierw zasięg i rozdzielczość cieni, koszt mgły, liczbę dekoracyjnych cząstek oraz częstotliwość aktualizacji odbić, zależnie od wyniku profilowania. Zachowaj sylwetkę bohatera, ważne punkty sceny i sygnały rozgrywki. W najwyższym profilu przygotuj scenę pokazującą, co jakościowo daje dodatkowy koszt.
