# Technika i fizyka skoku

## Od belki do wybiegu

1. **Start i rozbieg.** Po sygnale zawodnik zsuwa się z belki i prowadzi narty w torach. Niska, stabilna pozycja zmniejsza opór powietrza i przygotowuje ciało do wybicia. Grawitacja napędza zjazd, a tarcie w torach i opór powietrza odbierają część energii. Długość rozbiegu, profil, stan torów i pozycja wpływają na prędkość na progu. [Virmavirta i in., analiza wybicia olimpijskiego](https://www.sciencedirect.com/science/article/pii/S0021929009001067)
2. **Wybicie.** W końcowej części progu skoczek dynamicznie prostuje nogi, naciska na podłoże i przechodzi do pozycji lotnej. Reakcja progu zmienia wektor prędkości środka masy. Na opadającym stole prędkość wzdłuż rozbiegu ma składową w dół. Impuls wybicia zmienia jej kierunek i prędkość oddalania się od zeskoku. Znaczenie ma zarówno moment wybicia, jak i ułożenie po zejściu z progu. [Virmavirta, Kivekäs i Komi, badanie wybicia w tunelu aerodynamicznym](https://pubmed.ncbi.nlm.nih.gov/11266669/)
3. **Lot.** Zawodnik prowadzi narty zwykle w układzie V, pochyla tułów i stabilizuje się nad nartami. Kąt nart do napływającego powietrza, rozwarcie V, krawędziowanie i położenie tułowia zmieniają wytwarzaną siłę nośną, opór i moment obrotowy. Optymalna pozycja zależy od fazy lotu, prędkości, warunków i profilu skoczni. [Virmavirta i Kivekäs, badanie aerodynamiki narty](https://link.springer.com/article/10.1007/s12283-019-0298-1) · [Badanie optymalizacji stylu lotu na różnych skoczniach](https://pubmed.ncbi.nlm.nih.gov/24388531/)
4. **Lądowanie i odjazd.** Przed kontaktem skoczek zbliża narty do pozycji równoległej i przygotowuje nogi do amortyzacji. W telemarku jedna narta jest wysunięta, obie nogi ugięte, a ciężar rozłożony stabilnie. Po lądowaniu skoczek utrzymuje kontrolę w przejściu do wybiegu. Przy pytaniu o trening na prawdziwej skoczni opisuj naukę pod okiem trenera i stopniowanie rozmiaru skoczni. [ICR, art. 431.2](https://assets.fis-ski.com/f/252177/x/c67426c343/icr-ski-jumping-2024_e_clean.pdf#page=65) · [Wytyczne FIS dla sędziów stylu](https://assets.fis-ski.com/f/252177/x/727b866905/judgingguidelines-2024-09-26.pdf)

## Prosty model do analizowania trajektorii

- Prędkość względem powietrza to `v_rel = v_skoczka − v_powietrza`. Przy osi skierowanej w dół skoczni składowa prędkości powietrza przy wietrze pod narty jest ujemna. W kodzie gry znak zmiennej opisującej wiatr pod narty jest przeciwny do znaku tej składowej wektora.
- W uproszczonym modelu `q = ½ ρ |v_rel|²`, siła nośna ma wartość `q × S × C_L`, a opór `q × S × C_D`. `ρ` to gęstość powietrza, `S` przyjęta powierzchnia odniesienia, a współczynniki zależą m.in. od kątów i pozycji skoczka. W modelu 2D siła nośna jest prostopadła do prędkości względnej, opór działa przeciwnie do niej, a grawitacja pionowo w dół. Zmiana kąta może zwiększyć jednocześnie nośność i opór. [Virmavirta i Kivekäs, pomiary w tunelu](https://link.springer.com/article/10.1007/s12283-019-0298-1)
- Wiatr pod narty przy tej samej prędkości względem ziemi zwiększa prędkość względem powietrza, przez co zmienia zarówno nośność, jak i opór. Sprzyja dłuższym skokom w typowych warunkach, a wynik zależy także od fazy i położenia podmuchu. Wiatr w plecy zwykle działa odwrotnie. Wiatr boczny może powodować znoszenie i asymetryczne obciążenia. Kompensacja punktowa ma własne zasady opisane w [zasady.md](zasady.md).
- Kontakt z zeskokiem następuje, gdy trajektoria spotyka profil śniegu lub igelitu. Dla analizy obciążenia przy lądowaniu ważna jest składowa prędkości względem powierzchni zeskoku. Przy podobnej prędkości całkowitej tor bardziej zbliżony do stycznej zeskoku daje mniejszą składową prostopadłą. Parametry lotu, geometria i amortyzacja wpływają na twardość lądowania.

## Jak rozpoznać przyczynę w grze

| Objaw | Co porównać w kontrolowanych próbach |
| --- | --- |
| Gorsza odległość mimo dobrego timingu | Prędkość przy krawędzi progu, kierunek impulsu, wejście w pozycję lotną, wiatr i profil zeskoku. |
| Skok wydaje się zbyt wysoki lub zbyt płaski | Prześwit nad zeskokiem w funkcji odległości, miejsce maksymalnego prześwitu i przecięcie trajektorii z profilem. |
| Kierunek wiatru wygląda poprawnie, a punkty mają zły znak | Rozdziel prędkość powietrza, zapis składowej w symulacji, kierunek strzałki interfejsu oraz znak kompensacji. |
| Animacja telemarku nie zgadza się z wynikiem | Moment kontaktu i wejście gracza, stan lądowania, pozę w renderze i dane zapisane w powtórce. |
