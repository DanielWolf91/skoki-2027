# Modelowanie postaci

## Od źródła do siatki gry

1. Porównaj ręczny model, licencjonowaną bazę i model generowany. Ustal skalę w metrach, osie, neutralną pozę, przeznaczenie materiałów oraz korespondencję z wyposażeniem. Przy generowaniu sprawdź twarz, dłoń i obszary zakryte strojem po odsłonięciu.
2. Zachowaj źródło o wysokim detalu. Retopologię prowadź wokół oczodołów, ust, barków, bioder, palców i kolan. Kontroluj gradient gęstości. Zapewnij wytrzymałość siatki na pełny skok, wykrok, skręt, uderzenie i chwyt odpowiedni dla postaci.
3. Zaplanuj UV według ujęć. Rozdziel obszary widoczne z bliska od osłoniętych. Uwzględnij marginesy przy wypalaniu, szwy, UV animowanych elementów i wymianę koloru, numeru lub zestawu stroju.
4. Wypal normalne z dobrym cage i zachowaj konwencję tangent-space używaną przez silnik. Użyj AO do lokalnego cieniowania powierzchni. Relacje światła w scenie powinny wynikać z renderera. Stałe cienie łamane na granicach stroju i sprzętu wymagają oględzin podczas zmian oświetlenia.
5. Zaprojektuj warianty i LOD od rozpoznawalnej sylwetki. Dla twarzy, palców i stawów rozważ ręczne warianty. Narzędzie decymacji przyspiesza etap przygotowania, a zachowanie deformacji oceń na faktycznie odtwarzanych pozach.

## Materiały postaci

- Skóra potrzebuje różnic szorstkości i kontrolowanej odpowiedzi na światło. Przy zbliżeniu porównaj miękką symulację rozproszenia podpowierzchniowego i płaski odpowiednik przewidziany dla mobilnego renderera. Usta, powieki i skóra mogą współdzielić materiał z maskami zależnie od budżetu.
- Oczy potraktuj jako osobną powierzchnię z uzasadnionym połyskiem i pozycją rąbka. Dla włosów porównaj uproszczoną bryłę, karty włosów i wariant bliski. Na cienkich pasmach kontroluj alfę, sortowanie, mipmapy i overdraw.
- Ubranie rozdziel na czytelne materiały tkaniny, skóry, gumy, metalu i tworzyw. Użyj normalnych lub detail maps dla splotu i szwów. Fałdy dynamiczne powiąż z ugięciem i naprężeniem. Numer i nadruki sprawdź przy deformacji oraz pod trudnym światłem.
- Zobacz sprzęt pod stałym IBL i lokalnym światłem sceny. W glTF kolor bazowy oraz emisja typowo są sRGB, a normalne i mapy danych pozostają liniowe. Pakuj kanały tylko zgodnie z konwencją loadera. [Specyfikacja glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#materials)
