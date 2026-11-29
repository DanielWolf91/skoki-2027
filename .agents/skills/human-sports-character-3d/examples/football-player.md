# Przykład piłkarza do gry w przeglądarce

Bohater jest widoczny z bliska podczas stałych fragmentów i powtórek, a podstawowa kamera widzi cały sektor boiska. Ustal dwa główne ujęcia, weź wzorzec sylwetki i skalę miednicy, dobierz materiały piłki oraz butów. Zapisz decyzje w [szablonie postaci](../templates/character-config.json) i [profilu sportowca](../templates/athlete-config.json).

- Podziel ruch na bieg bez piłki, prowadzenie, zwód, podanie, strzał i wyhamowanie. Punkt nogi podporowej śledź na nawierzchni, a chwilę trafienia odczytaj z rzeczywistego zdarzenia fizyki. Zadeklaruj osobny profil dla bramkarza.
- Przyjmij kontroler fizyki jako źródło ruchu. Dopasuj prędkość klipu biegu do prędkości gracza, blokuj stopę podporową w oknie kontaktu i uwalniaj blokadę po oderwaniu. Przy zmianie prędkości sprawdź kolejność kroku oraz zachowanie kontaktu z piłką.
- Sprawdź sprint, ruch w tłumie, zmianę kierunku i powtórkę strzału. Jeżeli w zbliżeniu twarz i dłonie dominują w kadrze, zachowaj osobny LOD dla tej kamery. Na dalekim planie zachowaj kolory stroju, sylwetkę i czytelny ruch.
- Raport zapisz po sprawdzeniu zdjęć i klipów w grze oraz po pomiarze na docelowym telefonie. [Standard jakości](../references/quality-standards.md)
