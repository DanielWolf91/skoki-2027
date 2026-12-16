---
name: realistyczne-animacje-3d
description: Projektuje, poprawia i sprawdza naturalny ruch postaci w grach 3D. Używaj przy sztywnym chodzie, ślizganiu stóp, urywanym przejściu między pozami, nienaturalnym lądowaniu, chwytaniu sprzętu, gestach NPC, mocapie, IK, animacji proceduralnej, różnicach między 30 i 60 FPS oraz rozbieżnościach gry i powtórek. Działa także poza SKOKAMI 2027.
---

# Realistyczne animacje postaci w grach 3D

Zadbaj o to, by gracz widział **co postać zamierza zrobić, na czym opiera ciężar i co wyhamowuje jej ruch**. Zachowaj natychmiastową reakcję na sterowanie. Płynna animacja może zawierać gwałtowny impuls, szybkie odbicie i wyraźne zatrzymanie.

## Zacznij od jednego ruchu

1. Odtwórz problem w silniku. Zapisz wejścia, stan początkowy, prędkość, kamerę i czas symulacji. Obejrzyj ruch w tempie gry, potem w zwolnieniu i z boku przy nieruchomej kamerze. Jeśli rwie się też otoczenie, sprawdź czas klatki i prowadzenie kamery.
2. Ustal intencję postaci, obciążenie i przeszkody. Porównaj z dostępnym nagraniem tej samej czynności w zbliżonym tempie. Zaznacz chwile przeniesienia ciężaru, oderwania, kontaktu, największego ugięcia i odzyskania równowagi. Uwzględnij różnice proporcji ciała i sprzętu. Oznacz szacunki.
3. Narysuj tor miednicy, głowy i punktów kontaktu. Wskaż pierwszą klatkę z błędem. Prześledź pozycję od symulacji przez klip i mieszanie póz do końcowego szkieletu. Wyłączaj pojedyncze warstwy diagnostycznie. Wybierz najmniejszą zmianę usuwającą przyczynę.
4. Najpierw dopracuj sylwetkę i rytm całej akcji. Następnie ustaw podpory, skręt tułowia, łuki kończyn i chwyt. Na końcu dodaj wzrok, oddech i ruch wtórny. Po każdej warstwie sprawdź, czy gracz nadal odczytuje zamiar i moment akcji.

## Wybierz rozwiązanie według objawu

| Objaw | Co sprawdzić w pierwszej kolejności |
| --- | --- |
| Chód przypomina jazdę po lodzie | Porównaj dystans kroku z ruchem kontrolera i zmierz dryf punktu podparcia w układzie podłoża. |
| Postać porusza się jak manekin | Obejrzyj przenoszenie ciężaru przed krokiem, względny obrót barków i bioder oraz moment wyhamowania dłoni. |
| Kolano przeskakuje lub łokieć się odwraca | Sprawdź zasięg kończyny, kierunek zgięcia i ciągłość osi przy prawie pełnym wyproście. |
| Przy zmianie stanu pojawia się szarpnięcie | Zestaw pozycję i prędkość przed przejściem i po nim, fazę kroku, rodzica sprzętu oraz zegary obu stanów. |
| Sterowanie wydaje się ociężałe | Zmierz czas od wejścia do reakcji symulacji i pierwszej widocznej zmiany. Sprawdź, czy kilka filtrów wygładza ten sam sygnał. |
| Lądowanie jest nieważkie | Rozdziel przygotowanie, kontakt, ugięcie pod obciążeniem i stabilizację. Dopasuj ugięcie do prędkości względem podłoża. |
| Ruch szarpie tylko na telefonie lub w powtórce | Sprawdź stały krok symulacji, interpolację renderu, pomijane zdarzenia oraz inicjalizację po przewinięciu. |

## Zasady wdrożenia

- Ustal, kto prowadzi postać w świecie. Przy ruchu z klipu (root motion) przekaż przemieszczenie do kontrolera kolizji. Gdy prowadzi fizyka, zsynchronizuj z nią fazę klipu. Każde przesunięcie zastosuj raz.
- Stosuj czas symulacji w sekundach. Obsłuż przerwanie akcji w dowolnej fazie, pierwszy krok, zatrzymanie, zmianę kierunku i restart. Przenoś aktualną pozę oraz prędkość tam, gdzie ruch jest ciągły. Zachowaj fizyczne zmiany prędkości przy kontakcie.
- Przygotowanie ruchu sterowanego przez gracza uruchamiaj po właściwym sygnale. Zachowaj okno wejścia, kolizje, wynik i trajektorię, gdy zadanie dotyczy samej prezentacji.
- Użyj animacji kluczowanej lub mocapu do wyrazu i rytmu, procedur do adaptacji do świata, kinematyki odwrotnej (IK) do więzów. Wykorzystaj istniejący szkielet i narzędzia silnika. Nową zależność uzasadnij konkretną luką.
- Czytaj [techniki ruchu](references/ruch.md) przy projektowaniu i naprawie animacji. Dla SKOKÓW 2027 otwórz [mapę skoczka](references/skoki-2027.md). Do pomiarów wykorzystaj [instrukcję porównania przebiegów](references/pomiary.md).

## Kiedy uznać poprawkę za gotową

- Porównaj ten sam ruch przed zmianą i po niej przy właściwej kamerze. Oceń normalne tempo, zwolnienie, przerwanie w połowie i powtórzenie. Obejrzyj też najtrudniejszy wariant kontaktu.
- Porównaj identyczne wejścia przy 30 i 60 FPS w tych samych chwilach symulacji. Sprawdź zdarzenia, końcowe położenia, dryf podpór i koszt klatki. Gdy wspierane są powtórki, sprawdź pauzę, przewinięcie przez kontakt i ponowne odtworzenie.
- Podaj objaw, przyczynę, zmianę i dowód w postaci krótkiego ujęcia lub pomiaru przed i po. Oddziel obserwację wizualną od wyniku testu technicznego. Wymień niesprawdzone urządzenia i przypadki.
