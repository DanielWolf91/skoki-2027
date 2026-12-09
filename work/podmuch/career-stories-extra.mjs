// Fictional career scenes. Keep the order within a pack stable for existing saves.
const press=[{media:5,ready:-5},{media:1,ready:5}];
const learn=[{xp:1,ready:-5},{ready:7}];
const service=[{cash:-65,ready:8},{xp:1,ready:-3}];
const help=[{media:3,xp:1,ready:-6},{ready:6}];
const pack=(key,theme,art,post,effects,rows)=>rows.map(([title,speaker,line,first,second],index)=>({
  id:`story-${key}-${index+1}`,theme,art,min:0,max:5,gate:{post,reusable:true},
  title,speaker,line,options:[[first,effects[0]],[second,effects[1]]]
}));

export const extraCareerStories=[
  ...pack('gate','Przed startem','gate',false,learn,[
    ['Dwa oddechy','Adam Małysz','Wszyscy mówią o metrach. Chcesz przejść ze mną krótką rutynę na belce czy wolisz własne dwie minuty ciszy?','Przećwicz rutynę','Zostań przy własnej rozgrzewce'],
    ['Krok do tyłu','Robert Mateja','Na nagraniu ruch zaczyna się jeszcze przed odepchnięciem. Mogę pokazać ci jedną próbę na sucho.','Porównaj dwie pozycje','Zachowaj siły na start'],
    ['Zegar z kukułką','Simon Ammann','Wolontariusze włączyli sygnał próbny i w głośniku odezwała się kukułka. Może przećwiczymy start przy czymś równie rozpraszającym?','Przećwicz koncentrację','Rozgrzej się w ciszy'],
    ['Spojrzenie pod próg','Janne Ahonen','Widziałeś już zeskok z boku? Z dołu łatwiej dostrzec, jak szybko zmienia się nachylenie.','Podejdź z nim pod próg','Zostań w ogrzewanej poczekalni'],
    ['Rytm odliczania','Thomas Morgenstern','Timer na treningu wyświetla całe sekundy. Spróbujmy raz bez patrzenia na ekran, tylko według twojej rutyny.','Zrób próbę bez zegara','Trzymaj się znanego planu'],
    ['Cisza na schodach','Martin Schmitt','Na klatce schodowej jest spokojnie. Możemy zrobić kilka ruchów na sucho, zanim zapełni się poczekalnia.','Ćwicz na schodach','Wróć do odpoczynku'],
    ['Linia butów','Andreas Goldberger','Ustawiłem dwa buty na gumowej macie. Mogę pokazać ci, jak na nich sprawdzić, czy uciekasz w bok.','Sprawdź równowagę','Zrób spokojną mobilizację'],
    ['Notatka w rękawicy','Sven Hannawald','Masz trzy wskazówki i miejsce tylko na jedną kartkę. Którą chcesz zostawić sobie na belkę?','Omów wybór wskazówki','Schowaj notatki do torby'],
    ['Runda po trybunach','Toni Nieminen','Z góry słychać kibiców trochę inaczej. Możemy przejść ścieżkę do startu, zanim ruszy muzyka.','Obejdź wejście na skocznię','Odpocznij pod dachem'],
    ['Próba przy zamkniętym oknie','Jakub Janda','Dziś pierwszy raz nie słychać wiatru z poczekalni. Chcesz przećwiczyć sygnały, które są równie ważne jak hałas?','Powtórz sygnały startowe','Wykonaj własną rozgrzewkę']
  ]),
  ...pack('workshop','Warsztat','gear',false,service,[
    ['Miarka na smyczy','Robert Mateja','Miarka znów zniknęła. Znalazłem ją na smyczy przy kluczach. Możemy sprawdzić zestaw razem albo przekazać go serwisowi.','Zleć pomiar całego zestawu','Sprawdź ustawienia z Mateją'],
    ['Mokra kieszeń pokrowca','Janne Ahonen','Śnieg dostał się do przegródki z drobiazgami. Serwis zajmie się suszeniem albo pokażę ci, gdzie warto mieć suchą kieszeń.','Oddaj pokrowiec do suszenia','Przejrzyj zawartość samodzielnie'],
    ['Prawy but, lewa ławka','Łukasz Kruczek','Ktoś odłożył prawy but na stanowisko oznaczone LEWA. Mamy chwilę na kontrolę, zanim bałagan osiągnie poziom Pucharu Świata.','Zamów szybki przegląd','Przyjrzyj się dopasowaniu buta'],
    ['Śrubka w termosie','Sven Hannawald','Zakrętka termosu zadzwoniła. Śrubka jest zapasowa, ale warto sprawdzić, skąd się tam wzięła.','Poproś o kontrolę wiązań','Sprawdź akcesoria z serwisantem'],
    ['Dwie identyczne torby','Adam Małysz','Masz dwie takie same torby i obie podpisane „narty”. Możemy zamówić trwałe oznaczenia albo zrobić własny spis.','Kup oznaczenia sprzętu','Rozpisz zawartość każdej torby'],
    ['Rękawica w zapasie','Ville Larinto','Na ławie leży zapasowa rękawica, która pasuje tylko na lewą dłoń. Zorganizujemy parę albo porównamy dostępne komplety.','Weź pełny komplet z serwisu','Sprawdź, co masz w torbie'],
    ['Stojak z dzwonkiem','Simon Ammann','Każda para nart na tym stojaku porusza małym dzwonkiem. Przed startem lepiej sprawdzić, czy naszą parę odkładamy we właściwe miejsce.','Zleć odbiór nart obsłudze','Oznacz miejsce z wolontariuszem'],
    ['Taśma na podłodze','Stefan Hula','Taśma wyznaczająca stanowisko serwisowe przykleiła się do pokrowca. Przy okazji możemy odnowić jego oznaczenia.','Zleć odnowienie oznaczeń','Sam przygotuj oznaczenie z Hulą'],
    ['Klamra w świetle czołówki','Gregor Schlierenzauer','Po zgaszeniu głównej lampy lepiej widać odblaski na klamrze. Chcesz wziąć część do serwisu albo obejrzeć ją pod czołówką?','Zleć kontrolę klamry','Obejrzyj mechanizm z serwisantem'],
    ['Stary notes serwisowy','Thomas Morgenstern','Na półce znalazł się notes z ustawieniami dwóch poprzednich kompletów. Przyda się porównanie przed startem.','Zleć porównanie warsztatowi','Przejrzyj notatki osobiście']
  ]),
  ...pack('travel','Wyjazdy','travel',false,learn,[
    ['Właściwy przystanek','Stefan Hula','Kierowca wysadza nas przy dolnym parkingu. Stąd możemy przejść trasę zawodników albo podjechać następnym busem.','Przejdź trasę pieszo','Poczekaj w ciepłym busie'],
    ['Pokój nad kuchnią','Robert Mateja','Budzi cię zapach śniadania godzinę przed budzikiem. Możesz wykorzystać poranek na odprawę albo przenieść się do cichszego pokoju.','Zrób poranną odprawę','Poproś o cichszy pokój'],
    ['Drogowskaz z narty','Matti Hautamäki','Jedna ze starych nart służy za strzałkę do hali. Pokażę ci, jak dojść na rozgrzewkę bez obchodzenia trybun.','Przejdź drogę do hali','Skorzystaj z transportu ekipy'],
    ['Kartka pod wycieraczką','Jakub Janda','To mapa objazdu, a nie mandat. Zanim pojedziemy, możemy wpisać wszystkie godziny na jedną kartkę.','Ułóż plan dojazdu','Zostaw plan kierowcy'],
    ['Drzwi z widokiem na zeskok','Andreas Goldberger','W hotelowym korytarzu jest okno prosto na zeskok. Możemy zobaczyć, gdzie pada cień w porze konkursu.','Sprawdź widoczność zeskoku','Wróć do porannej regeneracji'],
    ['Torba pojechała pierwsza','Martin Schmitt','Narty są już na miejscu, my mamy jeszcze pół godziny. Można wykorzystać ten czas na omówienie pierwszej serii.','Omów przebieg startu','Odpocznij w podróży'],
    ['Rezerwacja na Janka','Janne Ahonen','W recepcji wołają na mnie Janek. Pokój jest dobry, za to na tablicy pomylili godzinę odjazdu.','Sprawdź rozkład z ekipą','Potwierdź jedynie własny odjazd'],
    ['Kierunek wskazuje termos','Simon Ammann','Na rozwidleniu ktoś przywiązał termos do płotu zamiast strzałki. Pokażę ci krótszą drogę pod skocznię.','Poznaj trasę dojścia','Zostań przy dojeździe busem'],
    ['Winda dla nart','Johan Remen Evensen','Narty mieszczą się w windzie wyłącznie po przekątnej. Możemy podzielić transport albo od razu przejść trasę zawodników.','Zaplanuj dojście i logistykę','Oddaj transport obsłudze'],
    ['Ostatnia kawa kierowcy','Toni Nieminen','Mamy dziesięć minut do odjazdu. Możesz przejść plan dnia ze sztabem albo po prostu usiąść przy oknie.','Ułóż rozkład przedstartowy','Odpocznij przed trasą']
  ]),
  ...pack('weather','Warunki na skoczni','gate',false,learn,[
    ['Chorągiewka w supłach','Stefan Hula','Na końcu rozbiegu materiał owinął się wokół słupka. Z obsługi mamy jeszcze dwie inne chorągiewki do obserwacji.','Obejrzyj wskazania z trenerem','Zachowaj energię na start'],
    ['Pół zeskoku w cieniu','Janne Ahonen','Słońce dopiero przechodzi nad trybuną. Popatrz z boku, jak zmienia się kontrast linii na śniegu.','Zobacz linie zeskoku','Odpocznij pod trybuną'],
    ['Sypie tylko na górze','Adam Małysz','Na dole sucho, na górze śnieży. Przejdźmy, co możesz sprawdzić przed odepchnięciem, kiedy nie widzisz całej skoczni.','Przejdź procedurę na belce','Skup się na rozgrzewce'],
    ['Dzwonki w głośniku','Martin Schmitt','Zapowiedzi zawodów mieszają się z próbą nagłośnienia. Chcesz powtórzyć wzrokiem sygnały na wieży?','Powtórz wskazania sygnałów','Dogrzewaj się z ekipą'],
    ['Okulary w parze','Simon Ammann','W poczekalni ciepło, na górze mróz i gogle momentalnie parują. Sprawdźmy zmianę temperatur przed startem.','Przećwicz przejście na zewnątrz','Zostań przy znanej rutynie'],
    ['Pierwsza linia po odśnieżaniu','Robert Mateja','Zmienili farbę do linii. Zanim zacznie się konkurs, pokażę ci, jak wygląda z pobocza.','Porównaj oznaczenia na śniegu','Poczekaj na sygnał startowy'],
    ['Śnieg na rękawie','Thomas Morgenstern','Dzisiaj płatki przyczepiają się nawet do mankietów. Mamy jeszcze czas na sprawdzenie, jak zachowuje się strój w warunkach startu.','Sprawdź strój na zewnątrz','Zachowaj siły w środku'],
    ['Sygnał w świetle lamp','Sven Hannawald','Rozgrzewka będzie przy świetle dziennym, konkurs pod reflektorami. Możemy obejrzeć moment ich włączenia.','Sprawdź oświetlenie z boku','Zostań przy planie odpoczynku'],
    ['Mroźna barierka','Matti Hautamäki','Barierka jest śliska. Podchodząc do startu, użyj dłuższej ścieżki albo idźmy zaraz razem i sprawdźmy dojście.','Przećwicz bezpieczne dojście','Poczekaj na swój odjazd'],
    ['Przymiarka czapki','Toni Nieminen','Mamy tyle prognoz, że każda sugeruje inną czapkę. Chcesz porównać, co naprawdę pokazuje pogoda na skoczni?','Sprawdź warunki z trenerem','Dokończ rozgrzewkę w środku']
  ]),
  ...pack('mic','Strefa wywiadów','media',true,press,[
    ['Mikrofon z podgrzewaczem','Adam Małysz','Realizator owija mikrofon ogrzewaczem do rąk. Zostań chwilę i opowiedz, co zapamiętałeś z progu, albo nagraj krótką odpowiedź.','Opowiedz o przebiegu skoku','Nagraj jedno zdanie'],
    ['Pytanie bez metrów','Martin Schmitt','Dziennikarz chce opisać konkurs i ani razu nie użyć liczby metrów. Masz pomysł, jak jednym obrazem opowiedzieć o lądowaniu?','Zrób wywiad o technice','Podaj krótki opis ekipie'],
    ['Mikrofon do termosu','Simon Ammann','Termos i mikrofon są dziś tej samej wielkości. Możemy zrobić krótką zabawną dogrywkę dla widzów.','Nagraj dogrywkę z ekipą','Zostaw krótkie podziękowanie'],
    ['Druga wersja podpisu','Janne Ahonen','Podpis telewizyjny podał imię mojego kolegi. Twoje jest poprawne. Chcesz wziąć udział w krótkiej rozmowie, zanim wszystko poprawią?','Zostań na rozmowę','Wyślij krótką wypowiedź'],
    ['Odbicie od bandy','Robert Mateja','W nagraniu słychać echo od reklam. Możemy powtórzyć wywiad przy wyjeździe albo zostawić jedno zdanie w czystej wersji.','Powtórz wywiad w spokojnym miejscu','Zostaw czysty fragment'],
    ['Pięć sekund do wejścia','Thomas Morgenstern','Reżyser chce wejść na żywo zaraz po powtórce. Możesz dać komentarz albo odpowiedzieć krótko do nagrania.','Wejdź na żywo','Nagraj krótką odpowiedź'],
    ['Kto pierwszy mówi','Gregor Schlierenzauer','Dwóm reporterom zapaliły się mikrofony jednocześnie. Usiądźmy z oboma albo poprośmy ich o jedno wspólne pytanie.','Zrób wspólną rozmowę','Odpowiedz na jedno pytanie'],
    ['Reportaż dla szkoły','Stefan Hula','Młoda reporterka robi materiał do szkolnego radia. Chętnie usłyszy o tym, czego nauczył cię start.','Nagraj krótki reportaż','Daj jej cytat do zapowiedzi'],
    ['Dwie powtórki na żywo','Andreas Goldberger','W reżyserce mają lot i lądowanie. Możesz skomentować oba ujęcia albo zostawić tylko notatkę do jednego.','Skomentuj oba ujęcia','Zostaw notatkę o lądowaniu'],
    ['Pytanie zza kamery','Jakub Janda','Operator zapytał, kiedy naprawdę czujesz, że skok się skończył. Może to być dobry temat na krótką rozmowę po transmisji.','Opowiedz przed kamerą','Odpowiedz krótko po nagraniu']
  ]),
  ...pack('fans','Spotkanie z kibicami','crowd',true,help,[
    ['Kask z kartonu','Adam Małysz','Kibic zrobił kask z kartonu i poprosił o podpis. Dzieci chcą jeszcze pokazać swoje papierowe narty.','Spotkaj się z całą grupą','Podpisz kask przy wyjściu'],
    ['Transparent na odwrót','Robert Mateja','Transparent widać z wieży, ale z trybuny wisi do góry nogami. Kibice chcą uwiecznić go w obu wersjach.','Dołącz do wspólnego zdjęcia','Pomachaj z wybiegu'],
    ['Dzwonek starszy od skoczni','Andreas Goldberger','Kibic przywiózł rodzinny dzwonek. Chce opowiedzieć dzieciakom, dlaczego nim dzwoni na każdym konkursie.','Dołącz do spotkania','Podziękuj przy ogrodzeniu'],
    ['Własnoręczna tabela','Matti Hautamäki','Na trybunie ktoś prowadził tabelę w zeszycie. Możesz porównać z dzieciakami, za co wpadają punkty.','Wyjaśnij wyniki grupie','Zostaw podpis przy swoim wyniku'],
    ['Minuta bez rękawic','Toni Nieminen','Plakaty są mokre, a flamastry zimne. Możesz podpisać je w poczekalni albo zostawić jeden wspólny dla grupy.','Podpisz plakaty w poczekalni','Podpisz wspólny plakat'],
    ['Duma z najkrótszego skoku','Stefan Hula','Kibic ma zdjęcia wszystkich prób, nawet najkrótszej. Chce pokazać młodszym, że nikt nie uczy się w jednym skoku.','Opowiedz młodszym o próbach','Podpisz zdjęcie na pamiątkę'],
    ['Flaga plącze się z szalikiem','Janne Ahonen','Do zdjęcia wszyscy stanęli, ale flaga zaplątała się w szalik. Potrzebują tylko jeszcze jednej chwili.','Pomóż rozłożyć flagę i zostań','Pozdrów grupę i wracaj'],
    ['Szkic spod wieży','Thomas Morgenstern','Uczeń narysował skocznię z pamięci. Teraz chce się dowiedzieć, gdzie naprawdę czeka się na zielone światło.','Pokaż mu miejsca na szkicu','Zostaw krótką wskazówkę'],
    ['Pamiątka dla całej klasy','Sven Hannawald','Przy barierce czeka album do szkolnej gabloty. Każdy zrobił jedną stronę o zawodach.','Przejrzyj album z klasą','Podpisz wspólną stronę'],
    ['Szalik na jutro','Simon Ammann','Ktoś uszył dla klubu szalik w barwach trzech reprezentacji. Chcą go pokazać młodym przy następnym starcie.','Zostań na grupowym spotkaniu','Podziękuj za pamiątkę']
  ]),
  ...pack('replay','Analiza po skoku','analysis',true,learn,[
    ['Pauza między klatkami','Robert Mateja','Nagranie zatrzymało się dokładnie przy wyjściu z progu. Chcesz sprawdzić tę klatkę i dwie poprzednie?','Porównaj trzy klatki','Wróć do nagrania po odpoczynku'],
    ['Odbicie zza kamery','Janne Ahonen','Ujęcie ze środka pokazuje oparcie na obu stopach. Można porównać je z boczną kamerą.','Porównaj oba ujęcia','Przełóż analizę na rano'],
    ['Zeszyt z jedną stroną','Adam Małysz','Dziś w zeszycie została jedna wolna strona. Zapiszmy trzy rzeczy albo wybierzmy tylko to, co faktycznie trzeba powtórzyć.','Rozpisz przebieg skoku','Zostaw jedną wskazówkę i odpocznij'],
    ['Wolniejsza powtórka','Gregor Schlierenzauer','Studio ma nagranie w zwolnionym tempie. Możemy zobaczyć, jak zaczyna się amortyzacja przy lądowaniu.','Obejrzyj powtórkę ze sztabem','Zachowaj ujęcie na później'],
    ['Cień przed nartami','Martin Schmitt','Na filmie cień pokazuje ruch chwilę przed kontaktem. Warto porównać go z drugą serią.','Prześledź moment lądowania','Oddaj materiał do odprawy'],
    ['Trzy kąty, jedna decyzja','Thomas Morgenstern','Sztab ma trzy nagrania. Wystarczy obejrzeć sekwencje, które pomogą na następnym obiekcie.','Wybierz sekwencje do analizy','Poproś o krótką notatkę'],
    ['Klatka z widokiem na reflektor','Toni Nieminen','Kamera złapała reflektor, za to drugi film pokazuje cały odjazd. Można wyciągnąć z niego jedną dobrą wskazówkę.','Omów odjazd klatka po klatce','Zachowaj film i odpocznij'],
    ['Zapis dźwięku','Jakub Janda','Przy najeździe mikrofon wyłapał nierówny rytm na torach. Zestawmy to z filmem albo zostawmy sztabowi.','Porównaj rytm z obrazem','Odbierz wniosek na następnej odprawie'],
    ['Rysunek na szybie','Andreas Goldberger','Na zaparowanej szybie da się narysować przebieg lotu. Masz ochotę porównać go z prawdziwym ujęciem?','Naszkicuj i porównaj lot','Zostaw rysunek i odpocznij'],
    ['Ekran pożyczony od obsługi','Stefan Hula','W warsztacie na dziesięć minut zwolnił się duży ekran. Możemy wrócić do jednego szczegółu z ostatniego skoku.','Zostań na analizie szczegółu','Oddaj ekran i przejdź do regeneracji']
  ]),
  ...pack('finish','Za metą','crowd',true,press,[
    ['Kwiaty w rękawicach','Janne Ahonen','Obsługa prosi o krótką pomoc przy zdjęciu kwiatów z ceremonii. Możesz też tylko dołączyć na ostatnią fotografię.','Zostań na całym spotkaniu','Wpadnij na jedną fotografię'],
    ['Kolumna na wynik','Adam Małysz','Tablica klubu ma dziś wolne miejsce na wynik i krótki komentarz. Ekipa może nagrać go tutaj z tobą.','Opowiedz o konkursie do materiału','Zostaw krótki podpis do zdjęcia'],
    ['Puchar do góry dnem','Simon Ammann','Puchar miał stać na podkładce, a stoi na stojaku do rękawic. Obsługa prosi o małą powtórkę ujęcia.','Pomóż zrobić dodatkowe ujęcie','Podziękuj obsłudze po ceremonii'],
    ['Zdjęcie z sędziowską wieżą','Sven Hannawald','Fotograf chce mieć w tle całą wieżę. Trzeba podejść kilkadziesiąt metrów na koniec wybiegu.','Idź na dodatkową sesję','Zrób jedno zdjęcie tutaj'],
    ['Na bandzie leży numer','Stefan Hula','Twój numer startowy został przy wyjściu. Organizator chce go sfotografować i na chwilę poprosić cię do kamery.','Opowiedz historię numeru','Zostaw numer i podziękowanie'],
    ['Ostatni autobus kibiców','Jakub Janda','Kibice zaraz odjeżdżają. Możesz pożegnać ich przy parkingu albo nagrać krótkie podziękowanie.','Podejdź pożegnać kibiców','Zostaw nagranie dla grupy'],
    ['Bez powtórki okrzyku','Toni Nieminen','Realizator poprosił o powtórkę spontanicznego okrzyku. Może lepiej opowiedzieć po prostu, co czułeś na zeskoku?','Nagraj szczery komentarz','Zakończ krótkim podziękowaniem'],
    ['Zdjęcie mieszanej ekipy','Thomas Morgenstern','Wolontariusze ze wszystkich zmian chcą wspólne zdjęcie. Możesz z nimi chwilę porozmawiać albo tylko dołączyć na koniec.','Zostań z wolontariuszami','Wpadnij na pamiątkowe zdjęcie'],
    ['Konfetti w pokrowcu','Robert Mateja','Przy odjeździe do pokrowca wpadła garść konfetti. Kamera to zauważyła, można pokazać kulisy zawodów.','Nagraj kulisy po konkursie','Pokaż tylko krótkie ujęcie'],
    ['Lampy gasną po kolei','Andreas Goldberger','Za chwilę gaszą reflektory. Lokalna ekipa chce zamknąć relację, pokazując skocznię ze stanowiska zawodnika.','Zakończ relację z ekipą','Podziękuj z wybiegu']
  ]),
  ...pack('bus','Powrót ze skoczni','travel',true,help,[
    ['Brak piątego pokrowca','Robert Mateja','Piąty pokrowiec dojechał, tylko stoi pod numerem sześć. Pomożesz ekipie zinwentaryzować sprzęt przed odjazdem?','Pomóż robić spis','Zgłoś miejsce i odpocznij'],
    ['Pamiątka spod siedzenia','Stefan Hula','Znalazł się stary numer startowy. Klubowe dzieciaki mogą go dostać z krótką historią zawodów.','Przygotuj podpis i opowieść','Oddaj numer kierownikowi'],
    ['Chór w autobusie','Simon Ammann','Ktoś próbuje zaśpiewać nazwiska całej stawki na jedną melodię. Ekipa chce nagrać jedną zwrotkę dla kibiców.','Dołącz do jednej zwrotki','Pomóż wybrać refren i odpocznij'],
    ['Kawa za dobry adres','Jakub Janda','Obsługa szuka adresu następnej skoczni. Masz dobry plan trasy, a młodzi z ekipy chętnie się nim nauczą posługiwać.','Pokaż ekipie trasę','Prześlij sam adres'],
    ['Półka nad głową','Matti Hautamäki','Na górnej półce został stos rękawic. Mogę pokazać ci, jak podzielić rzeczy na szybki rozładunek.','Rozładuj rzeczy z ekipą','Zgłoś, gdzie zostały'],
    ['Własna nazwa zakrętu','Andreas Goldberger','Kibice ochrzcili zakręt przy skoczni nazwiskiem kierowcy. Chcą, żebyśmy pomogli im ustawić tabliczkę pamiątkową w klubie.','Odwiedź klub z ekipą','Prześlij krótkie pozdrowienie'],
    ['Dwa identyczne hotele','Martin Schmitt','W miejscowości są dwa hotele o podobnych nazwach. Wolontariusze potrzebują potwierdzenia, zanim ruszą z transportem.','Pomóż rozesłać mapkę dojazdu','Podaj adres kierownikowi'],
    ['Kartka z godzinami','Janne Ahonen','Na drzwiach busa jest kartka z dawnym rozkładem. Warto ją poprawić, bo ekipa juniorów rusza po nas.','Zaktualizuj rozpiskę dla juniorów','Zgłoś sprawę obsłudze'],
    ['Czekanie na ostatnią ekipę','Thomas Morgenstern','Drugi bus spóźnia się kilka minut. Możemy zostać przy parkingu i pomóc przy rozładunku po jego przyjeździe.','Zaczekaj na drugi bus','Zostaw instrukcję woźnemu'],
    ['Pudełko pod siedzeniem','Sven Hannawald','W pudełku zostały zdjęcia z zawodów. Możemy je rozdzielić według klubów, zanim uczestnicy wrócą do domu.','Posegreguj zdjęcia z wolontariuszami','Oddaj pudełko organizatorowi']
  ]),
  ...pack('studio','Po transmisji','media',true,press,[
    ['Nartnik czy narciarz','Adam Małysz','Automatyczne napisy mamy dziś wyjątkowo twórcze. Redakcja chce nagrać krótkie objaśnienie słów używanych na skoczni.','Nagraj miniporadnik dla widzów','Podaj jedną poprawkę do podpisu'],
    ['Narysuj swój telemark','Robert Mateja','Redakcja prosi, żebyś kredą zaznaczył ustawienie nóg po lądowaniu. Na tablicy jest już trochę miejsca.','Pokaż ustawienie w materiale','Zostaw schemat redakcji'],
    ['Jedna rzecz z serwisu','Janne Ahonen','Prowadzący chce pokazać mniej oczywiste narzędzie z warsztatu. Serwisant ma kilka propozycji.','Wyjaśnij wybór przed kamerą','Przekaż propozycję serwisantowi'],
    ['Napisy jak w kinie','Simon Ammann','Studio przygotowało trzy wersje tytułu o konkursie. Jedna brzmi, jakbyś skakał z dachu kina.','Nagraj poprawną wersję tytułu','Wskaż tytuł do poprawy'],
    ['Telefon w trybie zimowym','Matti Hautamäki','Bateria w telefonie redakcji poddała się podczas transmisji. Możemy powtórzyć materiał w środku albo nagrać pożegnanie.','Powtórz materiał w klubie','Nagraj tylko pożegnanie'],
    ['Sekunda ciszy dla realizatora','Toni Nieminen','Realizator chce zmieścić ciszę tuż przed odepchnięciem. Możesz opowiedzieć o niej w dalszej części materiału.','Nagraj rozmowę o skupieniu','Zostaw krótką odpowiedź'],
    ['Finał w dwóch kadrach','Thomas Morgenstern','Kamera ma jedno ujęcie na progu i jedno na zeskoku. Możesz opowiedzieć, co dzieje się pomiędzy nimi.','Nagraj objaśnienie do powtórki','Zostaw notatkę do komentarza'],
    ['Gumowa pieczątka','Jakub Janda','W studiu ktoś przystawił pieczątkę „pilne” na wydruku not. Prowadzący chętnie porozmawia o tym, jak się liczy sędziowską sumę.','Wyjaśnij noty w studiu','Podeślij krótką odpowiedź'],
    ['Zdjęcie z torbą na głowie','Gregor Schlierenzauer','Fotograf zrobił zdjęcie w sekundzie, gdy wkładałeś kask do torby. Chce dorobić ujęcie do normalnej relacji.','Zrób dodatkowe zdjęcie do relacji','Zgódź się na inne ujęcie z konkursu'],
    ['Wiadomość po ostatnim skoku','Stefan Hula','Lokalne radio zbiera głosy zawodników po zakończeniu zawodów. Wystarczy komentarz o jednym szczególe dnia.','Nagraj komentarz do radia','Zostaw krótkie podziękowanie']
  ])
];
