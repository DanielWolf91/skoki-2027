# Praca nad SKOKAMI 2027

- Rozpoczynaj pracę od aktualnej wersji repozytorium `DanielWolf91/skoki-2027`.
- Przy tworzeniu gier przeglądarkowych i zmianach w grafice, fizyce, efektach, sterowaniu lub wydajności używaj skilla `gry-przegladarkowe` z `.agents/skills/gry-przegladarkowe/SKILL.md`.
- Przy projektowaniu, wymianie i optymalizacji tekstur HD, map PBR i atlasów używaj skilla `tekstury-wysokiej-rozdzielczosci` z `.agents/skills/tekstury-wysokiej-rozdzielczosci/SKILL.md`.
- Przy modelach ludzi i sportowców 3D, rigach, animacji postaci, LOD i renderowaniu tłumu używaj skilla `human-sports-character-3d` z `.agents/skills/human-sports-character-3d/SKILL.md`.
- W zadaniach dotyczących techniki skoku, fizyki, skoczni, punktacji lub zasad zawodów używaj skilla `skoki-narciarskie` z `.agents/skills/skoki-narciarskie/SKILL.md`.
- Przy projektowaniu lub wdrażaniu kariery skoczka, jej UX, progresji zawodnika, trenerów, sprzętu i sezonów używaj skilla `kariera-skoczka` z `.agents/skills/kariera-skoczka/SKILL.md`.
- Przy iteracyjnym rozwijaniu, analizie, optymalizacji i testowaniu gry 3D w Three.js oraz planowaniu kolejnych zadań z backlogu używaj skilla `iteracja-skoki` z `.agents/skills/iteracja-skoki/SKILL.md` (backlog: `.agents/skills/iteracja-skoki/TODO.md`).
- Ukończone zmiany w SKOKACH 2027 zapisuj w commicie i wysyłaj bezpośrednio na `main`. Gałąź podglądową lub PR twórz na wyraźną prośbę użytkownika. Jeśli użytkownik chce najpierw obejrzeć wizualizację albo zatwierdzić konkretną zmianę, odczekaj z publikacją do akceptacji.
- Jeżeli zmiana ma trafić do gry na GitHub Pages, zbuduj grę, uruchom testy i dołącz zaktualizowany `index.html` w głównym katalogu. Instrukcja budowania jest w `README.md`. Sprawdź wynik publikacji.
- Wersjonowanie gry: bieżąca wersja znajduje się w `work/podmuch/version.json` i wyświetla się w prawym dolnym rogu ekranu ładowania (`#launch-version` w `work/podmuch/web/splash.html`). Zaczynamy od `1.5.0`; każda kolejna publikowana zmiana zwiększa trzecią cyfrę (`patch`) o `+1`, a po osiągnięciu `20` (na 21. punkcie) druga cyfra (`minor`) rośnie o `+1` i `patch` wraca do `0` (np. `1.5.20` → `1.6.0`).
- Przy każdej publikowanej wersji dopisuj wpis na górze `CHANGELOG.md` (numer wersji, data, zwięzły opis zmian i link do commita).
- Nie przebudowuj i nie nadpisuj pliku `.exe` (`npm run build:exe`) domyślnie — rób to wyłącznie na wyraźną prośbę użytkownika.
- W podsumowaniu podaj link do commita lub pull requesta. Jeżeli wysłanie zmian się nie powiedzie, podaj przyczynę i informację, gdzie zapisano zmiany.
