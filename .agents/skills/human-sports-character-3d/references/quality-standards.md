# Human Character Quality Validator

## Kryteria od 0 do 100

| Klucz | Co ocenić i udokumentować |
| --- | --- |
| `anatomy` | Naturalna sylwetka, stawy i proporcje w widokach neutralnych i sportowych. |
| `face` | Twarz, oczy, powieki, włosy i działanie w zbliżeniu, włącznie z ujęciem bez kasku, jeśli takie ma istnieć. |
| `materials` | Odpowiedź skóry, tekstyliów i sprzętu na światło, szwy, normalne, mipmapy i kolor. |
| `topology` | Rozkład krawędzi przy stawach, UV, budżet geometrii, użyte materiały i stabilny eksport. |
| `deformation` | Zakresy anatomiczne, wagi, zachowanie objętości i brak problematycznego przenikania. |
| `animation` | Płynność przejść, rytm, naturalny kontakt, zachowanie w powtórce i po ponownym starcie. |
| `biomechanics` | Transfer ciężaru, układ kończyn i klatki, momenty kontaktu i zgodność ze sprzętem. |
| `optimization` | Koszt scen bliskich i trudnych, rozmiar plików, budżety klatki, pamięci oraz LOD. |
| `mobile` | Zachowanie i wydajność na fizycznych urządzeniach reprezentujących profile mobilne. |
| `in_game` | Odczyt sylwetki i postawy z rzeczywistej kamery gry oraz wygląd pod oświetleniem sceny. |

- Oceniaj zakres 0–49 dla poważnych usterek, 50–69 dla wersji wymagającej poprawek, 70–79 dla czytelnej wersji roboczej, 80–89 dla dopracowanego modelu i 90–100 dla jakości potwierdzonej w najbardziej wymagających ujęciach. Zapisuj 0, gdy sprawdzone kryterium faktycznie nie działa. Dla brakującego pomiaru pozostaw `null`.
- Do każdej zakończonej oceny dodaj wskazanie rzeczywistego dowodu, np. ścieżkę do zrzutu, klipu, logu lub wiersza w protokole pomiarów. W pliku odnotuj konfigurację, wersję i kamerę. Wynik ogólny jest równoważną średnią dziesięciu ocen. Kompletny przegląd wymaga wszystkich kategorii.
- Oddziel oględziny od technicznej kontroli GLB. Dla geometrii, rigów i klipów uruchom walidatory. Dla pól zależnych od sceny użyj zestawu prawdziwych renderów i sekwencji ruchu. Jeśli przeprowadziłeś test tylko w emulatorze, wskaż to, a kategorię pomiarów na rzeczywistym telefonie oznacz jako niezweryfikowaną.
- Po teście znajdź pierwszą przyczynę regresji. Skoryguj materiał, neutralną pozę, wagi, IK, zakresy riga, oświetlenie lub budżet zależnie od objawów. Powtórz ujęcie i pomiar w tych samych warunkach. Gdy baza wymaga przebudowy obszarów, porównaj koszt z lepszym źródłem.

[Formularz JSON z pustymi ocenami](../examples/quality-review.json) · [Polecenia uruchomienia](../README.md#polecenia)
