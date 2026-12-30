import {extraCareerStories} from './career-stories-extra.mjs';

// Each scene has its own dialogue and choices. Gates refer to the current career,
// so a scene can belong to a phase, a result, or the next episode of a storyline.
const scene=(id,title,speaker,line,options,gate={})=>({id,title,speaker,line,options,gate});
const group=(theme,min,max,scenes)=>scenes.map(entry=>({...entry,theme,min,max}));

export const careerStories=[
  ...group('Klub i początki',0,1,[
    scene('first-session','Pierwszy klucz do skoczni','Kierownik klubu','„Zostaliśmy po treningu sami. Możesz jeszcze obejrzeć próg z trenerem albo oddać klucz i odpocząć przed debiutem.”',[
      ['Przejdź próg z trenerem',{xp:1,ready:-5}],['Zakończ trening wcześniej',{ready:10}]
    ],{first:true}),
    scene('junior-mentor','Młodszy kolega na belce','Trener klubowy','„Pierwszy raz ma zjechać z wyższej belki. Uspokoi go głos kogoś, kto jeszcze pamięta swój debiut.”',[
      ['Zostań z nim do końca treningu',{xp:1,ready:-6}],['Poproś o pomoc starszego kolegę',{ready:5}]
    ]),
    scene('club-fundraiser','Zrzutka na maty','Rada klubu','„Potrzebujemy zebrać pieniądze na nowe maty. Możesz poprowadzić pokaz na małej skoczni albo dorzucić się do zakupu.”',[
      ['Poprowadź pokaz',{media:4,ready:-8}],['Dorzucić 60 zł do naprawy',{cash:-60,xp:1}]
    ]),
    scene('borrowed-video','Kamera rodziców','Rodzic z klubu','„Nagrałem twój ostatni skok z boku. Po południu możemy go przejrzeć razem z trenerem.”',[
      ['Przeanalizuj cały skok',{xp:1,ready:-4}],['Zabierz nagranie i zwolnij wieczór',{ready:7}]
    ],{post:true}),
    scene('club-van','Ostatnie miejsce w busie','Kierownik wyjazdu','„Jest jedno wolne miejsce w busie. Jeśli pojedziesz rano, przejdziesz z grupą obejście skoczni. Dołączyć można też później.”',[
      ['Jedź rano z grupą',{blocks:1,ready:-8}],['Dołącz po odpoczynku',{ready:7,cash:-35}]
    ]),
    scene('club-dues','Dodatkowy dyżur','Kierownik klubu','„Możemy zwrócić ci część składki, jeśli zastąpisz mnie przy wydawaniu sprzętu po treningu.”',[
      ['Weź dyżur i zwrot składki',{cash:75,ready:-6}],['Zostaw wieczór na własne przygotowania',{ready:6}]
    ]),
    scene('school-assembly','Apel w szkole','Wychowawczyni','„Klasa chce usłyszeć, jak wyglądał twój pierwszy konkurs. Dziesięć minut na apelu, jeśli się zgodzisz.”',[
      ['Opowiedz o debiucie',{media:4,ready:-4}],['Wyślij krótką relację do gazetki',{media:1,ready:4}]
    ],{post:true}),
    scene('club-cup','Puchar w warsztacie','Klubowy serwisant','„Puchar z dawnych zawodów stoi między ściskami. Jego właściciel wpadnie wieczorem opowiedzieć o treningach.”',[
      ['Zostań na rozmowie o technice',{xp:1,ready:-4}],['Zostaw mu wiadomość i idź odpocząć',{ready:7}]
    ]),
    scene('first-bib','Numer dla kibica','Wolontariuszka','„Dzieciaki proszą o numer startowy. Możesz spotkać się z nimi po odprawie albo zostawić podpisany numer w klubie.”',[
      ['Spotkaj się z kibicami',{media:4,ready:-5}],['Zostaw podpisany numer',{media:1,ready:5}]
    ],{post:true}),
    scene('budget-envelope','Koperta za pomoc','Kierownik klubu','„Za pomoc przy zawodach należy ci się zwrot kosztów. Mogę wypłacić go dziś albo opłacić dodatkowy trening.”',[
      ['Weź zwrot kosztów',{cash:95}],['Przeznacz zwrot na blok treningowy',{blocks:1}]
    ],{post:true})
  ]),
  ...group('Trening i regeneracja',0,5,[
    scene('gate-rhythm','Za szybkie odbicie','Trener techniki','„Ręce zaczynają ruch przed biodrami. Rozbijemy odbicie na dwa ruchy na sali albo od razu zrobimy dodatkowy skok.”',[
      ['Wybierz ćwiczenie na sali',{xp:1,ready:-3}],['Wybierz dodatkowy skok',{blocks:1,ready:-10}]
    ]),
    scene('quiet-flight','Lot bez pogoni za metrami','Trener lotu','„Dziś wystarczy, że wyjdziesz z progu spokojnie. Przez pierwsze dwie sekundy skup się na ustawieniu nart.”',[
      ['Rozpisz z trenerem wskazówki do lotu',{xp:1,ready:-5}],['Zwolnij sesję i zregeneruj się',{ready:10}]
    ]),
    scene('telemark-mats','Ślady telemarku','Fizjoterapeutka','„Na macie widać, że zwykle obciążasz jedną nogę. Zróbmy spokojną sesję albo skróćmy dzień treningowy.”',[
      ['Przećwicz równy nacisk na macie',{xp:1,cash:-70}],['Zakończ dzień krótszym treningiem',{ready:8}]
    ]),
    scene('cold-morning','Poranek pod śniegiem','Trener przygotowania','„Tory są zasypane i sesja przesunie się na wieczór. Możemy zachować termin albo zrobić ćwiczenia w hali.”',[
      ['Zostań na wieczorną sesję',{blocks:1,ready:-9}],['Ćwicz w hali i wcześniej wróć',{ready:8,cash:-45}]
    ]),
    scene('sleep-review','Rozmowa o śnie','Fizjoterapeutka','„Od dwóch dni trudniej ci się skoncentrować. Zwolnię jeden blok na regenerację albo zmienimy godziny treningów.”',[
      ['Zwolnij blok na sen',{ready:18,blocks:-1}],['Przełóż sesję i omów rytm dnia',{xp:1,ready:-3}]
    ]),
    scene('dress-rehearsal','Próba generalna','Asystent trenera','„Ustawiliśmy zegar jak na konkursie. Przejdź całą procedurę albo skup się wyłącznie na rozgrzewce.”',[
      ['Przejdź pełną symulację startu',{xp:2,ready:-12}],['Popracuj wyłącznie nad rozgrzewką',{ready:9}]
    ]),
    scene('the-short-jump','Co powiedział krótki skok','Trener techniki','„Zapiszmy pierwszy błąd, który dało się zobaczyć. Możemy obejrzeć klatki lub wrócić do nich rano po odpoczynku.”',[
      ['Zostań na odprawie klatka po klatce',{xp:1,ready:-6}],['Zamknij dzień i odpocznij',{ready:12}]
    ],{post:true}),
    scene('practice-pair','Trening w parach','Asystent trenera','„Drugi zawodnik chce porównać sekwencje ruchu. Musicie zostać dłużej, ale dostaniesz dodatkowy blok na pracę ze mną.”',[
      ['Przećwicz sekwencję w parze',{blocks:1,ready:-8}],['Odpocznij po własnej serii',{ready:8}]
    ]),
    scene('hands-off','Bez podpowiedzi pod progiem','Trener techniki','„W następnym konkursie mogę tylko podać rytm przed wejściem na belkę. Sprawdzisz, czy przeniosłeś trening na zawody?”',[
      ['Przyjmij cel: ukończyć konkurs',{xp:1,ready:-3,goal:{finish:true,success:{xp:2},fail:{ready:4}}}],
      ['Przećwicz rytm jeszcze raz w spokojnych warunkach',{ready:8}]
    ]),
    scene('walking-recovery','Zamiast drugiej serii','Fizjoterapeutka','„Po konkursie możesz zostać z analizą albo przejść się z nami i odciążyć nogi przed wyjazdem.”',[
      ['Wybierz dodatkową analizę',{xp:1,ready:-5}],['Zrób spacer regeneracyjny',{ready:12}]
    ],{post:true})
  ]),
  ...group('Sprzęt i serwis',0,5,[
    scene('ski-edges','Ślad na krawędzi','Serwisant','„Jedna krawędź ma zadzior po hamowaniu. Ogarnę komplet teraz za opłatą albo nauczę cię sprawdzić go samemu.”',[
      ['Zleć szybki serwis',{cash:-85,ready:9}],['Zostań i naucz się sprawdzać krawędzie',{xp:1,ready:-5}]
    ]),
    scene('boot-fit','But po zmianie wkładek','Serwisantka','„Pięta siedzi pewnie, ale zmienił się nacisk pod stopą. Mogę zamówić nowe wkładki albo zarezerwować blok próbny.”',[
      ['Opłać dopasowanie wkładek',{cash:-110,ready:8}],['Sprawdź ułożenie w dodatkowej próbie',{blocks:1,ready:-7}]
    ]),
    scene('bindings-mark','Dwie kreski na wiązaniu','Kontroler sprzętu','„Zaznaczyliśmy położenie wiązania przed podróżą. Porównamy je z kartą albo oddasz zestaw do ponownego pomiaru.”',[
      ['Przejdź pomiar samodzielnie z kontrolerem',{xp:1,ready:-5}],['Zleć pomiar warsztatowi',{cash:-65,ready:7}]
    ]),
    scene('warm-suit','Kombinezon po suszeniu','Serwisantka','„Po suszeniu materiał układa się inaczej. Warto przyjść na dodatkową kontrolę albo zostawić strój nam i wrócić rano.”',[
      ['Przyjdź na sesję kontroli materiału',{xp:1,ready:-4}],['Zostaw strój do przygotowania',{cash:-75,ready:6}]
    ]),
    scene('twin-set','Dwa komplety na stojaku','Serwisant','„Różnica w odczuciu może być mniejsza niż różnica pogody między skokami. Dajemy ci blok na porównanie w tych samych warunkach.”',[
      ['Zarezerwuj blok na porównanie',{blocks:1,ready:-8}],['Zachowaj znany zestaw i odpocznij',{ready:9}]
    ]),
    scene('lost-strap','Zapasowy pasek','Kolega z kadry','„Znalazłem zapasowy pasek. Mogę zamówić część do twojego zestawu albo razem poszukamy wymiarów w katalogu.”',[
      ['Zapłać za szybką wysyłkę',{cash:-55,ready:6}],['Sprawdź z nim części zamienne',{xp:1,ready:-4}]
    ]),
    scene('wax-notebook','Notatki o smarowaniu','Serwisant','„Mam spis warunków z całego weekendu. Uzupełnisz go ze mną albo wezmę notatki na siebie, a ty skorzystasz ze zwrotu za pomoc.”',[
      ['Porównaj śnieg i ułożenie nart',{xp:1,ready:-4}],['Odbierz zwrot za wcześniejszy dyżur',{cash:70}]
    ],{post:true}),
    scene('sponsor-demo','Narty na pokazie sponsora','Opiekunka kontraktu','„Potrzebujemy zdjęć nowego oznaczenia. Przed startem możemy przygotować sesję albo oddać blok na porównanie zestawów.”',[
      ['Zrób sesję ze sprzętem',{media:5,ready:-7}],['Zarezerwuj blok na porównanie A/B',{blocks:1,ready:-8}]
    ],{contract:true}),
    scene('ski-report','Zwrot po próbach','Serwisantka','„W notatkach z testu brakuje opisu odjazdu. Dokończysz raport albo zostawisz mi sprzęt do sprawdzenia?”',[
      ['Opisz różnicę w prowadzeniu nart',{xp:1,ready:-4}],['Zleć końcowy przegląd',{cash:-90,ready:8}]
    ],{post:true}),
    scene('kit-presentation','Sprzęt przed debiutem w PŚ','Trener i opiekunka kontraktu','„Na belce liczy się pewność starego zestawu. Sponsor prosi o zdjęcia nowego. Możemy znaleźć czas na próbę porównawczą.”',[
      ['Trzymaj się sprawdzonego zestawu',{ready:11}],['Wynegocjuj dodatkowy blok na test A/B',{blocks:1,ready:-6,media:2}],
      ['Zrób pokaz nowego zestawu przed startem',{media:6,ready:-9}]
    ],{chapter:4,opening:true,contract:true,priority:true})
  ]),
  ...group('Podróże i zaplecze',1,5,[
    scene('night-train','Miejsce w wagonie sypialnym','Kierownik ekipy','„Po zmianie rozkładu zostają dwa miejsca w kuszetce i jeden zwykły wagon. Dopłata jest możliwa do wieczora.”',[
      ['Dopłać do kuszetki',{cash:-120,ready:13}],['Jedź zwykłym wagonem',{ready:-5}]
    ]),
    scene('hotel-meal','Kuchnia kończy wcześniej','Kierownik hotelu','„Po treningu kuchnia będzie zamknięta. Rezerwujemy posiłek wcześniej albo zamawiamy coś po powrocie.”',[
      ['Zarezerwuj posiłek przed wyjściem',{cash:-70,ready:9}],['Zorganizuj wspólny posiłek z ekipą',{xp:1,ready:-4}]
    ]),
    scene('foreign-hill','Obejście obcej skoczni','Gospodarz skoczni','„Zaraz jadę na górę. Zabiorę cię na krótkie obejście albo przyślę szkic zeskoku do hotelu.”',[
      ['Obejdź skocznię z gospodarzem',{xp:1,blocks:1,ready:-11}],['Obejrzyj szkic w czasie odpoczynku',{ready:6}]
    ]),
    scene('bag-delay','Torba została na lotnisku','Kierownik ekipy','„Narty przyjechały, ale brakuje torby serwisowej. Kurier dowiezie ją rano albo zorganizujemy narzędzia od gospodarzy.”',[
      ['Zamów poranną dostawę',{cash:-130,ready:7}],['Pomóż skompletować narzędzia na miejscu',{xp:1,ready:-6}]
    ]),
    scene('the-detour','Objazd do hotelu','Kierowca ekipy','„Droga przez przełęcz jest zamknięta. Możemy dopłacić do postoju bliżej skoczni lub poczekać z wyjazdem do rana.”',[
      ['Zapłać za nocleg bliżej skoczni',{cash:-160,ready:12}],['Poczekaj na wspólny wyjazd',{ready:-4}]
    ]),
    scene('two-time-zones','Pobudka według starego zegara','Fizjoterapeuta','„Masz do wyboru krótki poranny rozruch albo odpoczynek do śniadania. Obie wersje mieszczą się w planie ekipy.”',[
      ['Zrób krótki rozruch z fizjoterapeutą',{xp:1,ready:-3}],['Śpij do śniadania',{ready:10}]
    ]),
    scene('team-laundry','Ostatnia suszarka','Kierowniczka wyjazdu','„Można wykupić dodatkowy cykl suszenia. Jeśli zostaniesz z grupą, pomożecie sobie rozłożyć sprzęt na noc.”',[
      ['Wykup szybkie suszenie',{cash:-50,ready:6}],['Zorganizuj wspólne suszenie',{xp:1,ready:-4}]
    ],{post:true}),
    scene('home-return','Przesiadka przed świtem','Kierowca ekipy','„Wracamy od razu po odprawie. Możesz zostać jedną noc i dojechać pociągiem, jeśli potrzebujesz odpocząć.”',[
      ['Zostań na noc i wróć rano',{cash:-160,ready:16}],['Wracaj z ekipą i podzielcie się kosztami',{cash:55,ready:-5}]
    ],{post:true}),
    scene('service-sharing','Stół warsztatowy na dwie ekipy','Gospodarz skoczni','„Jedna reprezentacja odda wam miejsce przy stole, jeśli pomożesz uprzątnąć zaplecze po wieczornej sesji.”',[
      ['Pomóż i weź blok na przygotowanie',{blocks:1,ready:-8}],['Zleć przygotowanie odpłatnie',{cash:-105,ready:7}]
    ]),
    scene('flight-change','Dzień dłużej w drodze','Kierownik ekipy','„Lot przesunięto o dobę. Możesz przygotować z nami krótką relację dla kibiców albo odpocząć po odprawie biletowej.”',[
      ['Nagraj relację z podróży',{media:4,ready:-6}],['Odpocznij przed lotem',{ready:10}]
    ],{post:true})
  ]),
  ...group('Kadra i sztab',1,5,[
    scene('b-team-camp','Pierwszy telefon z kadry B','Sztab kadry B','„Mamy miejsce na treningu wyjazdowym przed pierwszym startem. Jeśli wolisz zostać ze swoim trenerem klubowym, rozumiemy.”',[
      ['Jedź na zgrupowanie',{cash:-120,blocks:1,xp:1,ready:-5}],['Zostań z trenerem klubowym',{ready:13}]
    ],{chapter:3,opening:true,priority:true}),
    scene('b-team-review','Odprawa po zgrupowaniu','Sztab kadry B','„Widzieliśmy skok po naszym zgrupowaniu. Możemy dalej wspólnie pracować albo przekażemy nagrania twojemu trenerowi.”',[
      ['Zaplanuj z kadrą wspólny blok',{blocks:1,xp:1,ready:-6}],['Przekaż analizę trenerowi klubowemu',{ready:9}]
    ],{post:true,after:['b-team-camp',0]}),
    scene('club-coach-checkin','Wiadomość z klubu','Trener klubowy','„Zanim wszyscy zaczną ci zmieniać rytm, prześlij mi jeden skok. Mogę go porównać z twoim pierwszym sezonem.”',[
      ['Porównaj nagrania z trenerem',{xp:1,ready:-4}],['Ustal stały termin krótkich rozmów',{ready:8}]
    ]),
    scene('coach-disagreement','Dwie uwagi do jednego skoku','Sztab','„Jedna analiza sugeruje spokojniejsze wyjście z progu, druga pracę nad nartami. Na dziś mamy czas na jedną rozmowę.”',[
      ['Zostań na analizie wybicia',{xp:1,ready:-3}],['Weź blok na kontrolę pozycji w locie',{blocks:1,ready:-8}]
    ]),
    scene('assistant-change','Zmiana osoby przy belce','Asystent kadry','„Jutro trener prowadzi drugi skład. Będę na wieży ja. Ustalmy sygnał dziś albo przejdźmy procedurę rano.”',[
      ['Ustal dziś sygnał i plan awaryjny',{ready:9}],['Przećwicz procedurę w dodatkowym bloku',{blocks:1,ready:-7}]
    ]),
    scene('reserve-hall','Miejsce w kadrze rezerwowej','Koordynator kadry','„Do środy czekamy na potwierdzenie składu. Możesz pracować z rezerwą albo wrócić do swojego tygodniowego planu.”',[
      ['Pracuj z rezerwą i ukończ kolejny start',{blocks:1,ready:-8,goal:{finish:true,success:{xp:2},fail:{ready:5}}}],
      ['Wróć do tygodniowego planu',{ready:11}]
    ]),
    scene('team-captain','Kto prowadzi odprawę','Kierownik kadry','„Młodsi czekają, aż ktoś zacznie rozmowę o dzisiejszych skokach. Odezwiesz się czy powierzysz to trenerowi?”',[
      ['Poprowadź krótką rozmowę z ekipą',{xp:1,media:2,ready:-5}],['Oddaj odprawę trenerowi',{ready:8}]
    ],{post:true}),
    scene('data-sharing','Dane do wspólnej analizy','Analityczka kadry','„Ekipa może zebrać twoje próby w jednym zestawieniu. Potrzebuje czasu na opis warunków i zgodę na pokazanie go grupie.”',[
      ['Opracuj dane z analityczką',{xp:2,ready:-8}],['Zachowaj osobisty raport i odpocznij',{ready:7}]
    ],{post:true}),
    scene('qualification-focus','Ostatnia próba przed listą','Trener kadry','„Lista startowa jest prawie zamknięta. Pokażmy na kolejnym starcie powtarzalność albo zobowiążmy się tylko do spokojnego ukończenia.”',[
      ['Zadeklaruj miejsce w TOP 15',{ready:-3,goal:{top:15,success:{xp:2,media:3},fail:{media:-1}}}],
      ['Ustal spokojny plan ukończenia',{ready:10}]
    ]),
    scene('quiet-desk','Rozmowa po nieudanym starcie','Trener kadry','„Dzisiejszy wynik zamkniemy w jednym zdaniu. Chcesz od razu przejść do następnego celu czy dać sobie dzień na oddech?”',[
      ['Ustal z trenerem następny mierzalny cel',{xp:1,ready:-3}],['Zarezerwuj czas na odpoczynek',{ready:14}]
    ],{post:true,miss:true})
  ]),
  ...group('Media i kibice',0,5,[
    scene('first-press-podium','Mikrofon po pierwszym podium','Reporterka','„To twoje pierwsze podium w tej karierze. Co obiecasz kibicom przed kolejnym konkursem?”',[
      ['Zapowiedz walkę o TOP 10',{media:4,goal:{top:10,success:{media:7,xp:1},fail:{media:-3}}}],
      ['Opowiedz o spokojnym budowaniu formy',{media:2,ready:6}]
    ],{post:true,podium:true,priority:true}),
    scene('press-followup','Powrót do wywiadu','Reporterka','„Obietnica TOP 10 poszła w świat. Dziś możesz opowiedzieć, jak zareagowałeś na wynik, albo zostawić komentarz ekipie.”',[
      ['Opowiedz o następnym kroku',{media:5,ready:-6}],['Zostaw krótkie oświadczenie',{media:1,ready:6}]
    ],{post:true,after:['first-press-podium',0]}),
    scene('local-radio','Kwadrans w lokalnym radiu','Prowadzący','„Redakcja chce nagrać rozmowę przed poranną próbą. Możemy też puścić krótkie nagranie z telefonu.”',[
      ['Przyjdź na rozmowę na żywo',{media:5,ready:-7}],['Nagraj krótką wiadomość',{media:2,ready:3}]
    ]),
    scene('negative-headline','Nagłówek o presji','Rzeczniczka ekipy','„Sieć już komentuje twój skok. Proponuję krótką rozmowę o przygotowaniach albo dzień ciszy przed odpowiedzią.”',[
      ['Opowiedz wprost o przygotowaniach',{media:4,xp:1,ready:-8}],['Odpocznij przed odpowiedzią',{ready:10}]
    ],{post:true}),
    scene('fan-questions','Pytania od najmłodszych kibiców','Klub kibica','„Zebraliśmy pytania o telemark i pierwsze narty. Możesz wpaść na spotkanie albo wysłać nam odpowiedzi do publikacji.”',[
      ['Spotkaj się z kibicami',{media:5,ready:-7}],['Odpowiedz pisemnie',{media:2,ready:4}]
    ]),
    scene('photo-queue','Zdjęcia za strefą wyników','Fotograf','„Ustawiliśmy mały punkt zdjęć. Dłuższa kolejka to więcej kibiców, ale twój transport rusza po odprawie.”',[
      ['Zostań do końca kolejki',{media:6,ready:-8}],['Zrób jedno wspólne zdjęcie',{media:2,ready:5}]
    ],{post:true}),
    scene('home-mural','Plakat w rodzinnej miejscowości','Organizatorka','„Chcemy pokazać, jak zaczynałeś. Przyjedziesz na otwarcie lub nagramy wcześniej krótkie zaproszenie?”',[
      ['Przyjedź na otwarcie z klubem',{media:6,ready:-8}],['Nagraj zaproszenie przed treningiem',{media:2,ready:4}]
    ]),
    scene('club-credit','Komu przypisać dobry wynik','Reporter','„Chcemy wyróżnić ciebie, ale możesz oddać głos serwisantom i trenerom. Materiał pójdzie po zawodach.”',[
      ['Zaprezentuj ekipę za kulisami',{media:3,xp:1,ready:-5}],['Opowiedz o emocjach po swoim skoku',{media:5,ready:-6}]
    ],{post:true}),
    scene('training-film','Kadr z zimowego poranka','Ekipa filmowa','„Krótki film pokaże rozgrzewkę i rytm treningu. Możemy też dostać jeden materiał z twojej kamery.”',[
      ['Poświęć część dnia na film',{media:7,blocks:-1}],['Przekaż krótki fragment ze swojej kamery',{media:2,ready:4}]
    ]),
    scene('fans-after-fall','Wiadomości po upadku','Rzeczniczka ekipy','„Kibice pytają, jak się czujesz. Chcesz odpowiedzieć osobiście czy poprosić ekipę o krótki komunikat?”',[
      ['Odpowiedz osobiście',{media:5,ready:-4}],['Daj rzecznikowi przekazać wiadomość',{ready:12}]
    ],{post:true,fall:true})
  ]),
  ...group('Sponsorzy i kontrakty',0,5,[
    scene('contract-checkin','Rozmowa po otwarciu kontraktu','Opiekunka kontraktu','„Dobrze byłoby ustalić, jak pokażemy pracę ekipy w trakcie umowy. Masz czas na zdjęcia albo wolną rękę przy wyborze formy.”',[
      ['Nagraj materiał o przygotowaniach',{media:5,ready:-7}],['Weź zwrot kosztów materiałów i przekaż zdjęcia',{cash:140,media:1}]
    ],{contract:true}),
    scene('score-renegotiation','O jedno miejsce od celu','Opiekunka kontraktu','„To był pierwszy start umowy i zabrakło jednego miejsca do celu. Możemy rozliczyć o jeden dobry wynik mniej i zostawić połowę premii.”',[
      ['Utrzymaj ustalenia i pełną premię',{}],['Przyjmij łatwiejszy cel za połowę premii',{amend:true}]
    ],{post:true,nearTarget:true,priority:true}),
    scene('contract-return','Co dała nowa umowa','Opiekunka kontraktu','„Między startami zmieniliśmy cel, a teraz znamy pierwszy wynik po renegocjacji. Pokażemy przebieg współpracy kibicom?”',[
      ['Pokaż, jak zmienił się plan',{media:5,ready:-6}],['Poproś o krótkie podsumowanie od sponsora',{ready:8}]
    ],{post:true,after:['score-renegotiation',1]}),
    scene('invoice-weekend','Rachunek za przygotowania','Księgowa sponsora','„Mamy budżet na dodatkowy blok serwisu albo zwrot części wydatków za podróż. Dziś możemy rozliczyć jedną rzecz.”',[
      ['Weź zwrot związany z podróżą',{cash:200}],['Zarezerwuj blok ze wsparciem sponsora',{blocks:1}]
    ],{contract:true}),
    scene('brand-day','Dzień partnera w klubie','Koordynator sponsora','„Po zawodach organizujemy otwarte spotkanie. Możesz omówić skoki z kibicami albo zostawić sprzęt do prezentacji.”',[
      ['Weź udział w spotkaniu',{media:6,cash:100,ready:-8}],['Zostaw zestaw do prezentacji',{media:2,ready:5}]
    ],{post:true,contract:true}),
    scene('community-scholarship','Stypendium na dojazdy','Lokalna fundacja','„Rozliczamy dojazdy zawodników z regionu. Możesz złożyć kosztorys lub przygotować z nami pokaz na małej skoczni.”',[
      ['Rozlicz koszty dojazdów',{cash:160,ready:-4}],['Pomóż przygotować pokaz dla szkół',{media:5,ready:-6}]
    ],{max:2}),
    scene('dealer-visit','Wizyta w sklepie sportowym','Kierownik sklepu','„Jeśli opowiesz o przygotowaniu nart, pokryjemy koszty dojazdu. Alternatywą jest krótki instruktaż dla klubu.”',[
      ['Spotkaj się z klientami sklepu',{cash:170,media:3,ready:-7}],['Zrób pokaz klubowy z serwisantem',{xp:1,media:2}]
    ],{max:3}),
    scene('sponsor-content','Jedno miejsce w kalendarzu','Opiekunka kontraktu','„Zostało nam jedno okno przed kolejnym startem. Sesja zdjęciowa da większy zasięg, krótki kontakt oszczędzi czas.”',[
      ['Zrób pełną sesję reklamową',{media:8,ready:-11}],['Wyślij parę zdjęć ze skoczni',{media:2,ready:4}]
    ],{contract:true}),
    scene('sponsor-result','Premia promocyjna za następny start','Opiekunka kontraktu','„Po tym weekendzie możemy ogłosić cel na kolejny konkurs. Dodatkowe pieniądze będą za miejsce w czołówce.”',[
      ['Ogłoś próbę wejścia do TOP 8',{media:2,goal:{top:8,success:{cash:700,media:3},fail:{media:-2}}}],
      ['Zostaw w komunikacie relację z dzisiejszych skoków',{media:2,ready:5}]
    ],{post:true,min:2,contract:true}),
    scene('thank-you-note','Podziękowania dla partnera','Koordynator klubu','„Możemy przygotować krótką relację o wydatkach na sprzęt albo wręczyć partnerowi podpisany numer startowy.”',[
      ['Omów wydatki i pokaż efekty wsparcia',{cash:125,media:3,ready:-5}],['Zostaw podpisany numer',{media:2,ready:5}]
    ],{post:true,contract:true})
  ]),
  ...group('Rywalizacja i drużyna',1,5,[
    scene('familiar-rival','Rywal z tej samej skoczni','Kolega z drużyny','„Na ostatniej skoczni wyprzedził cię o punkt. Trener proponuje wspólny trening albo przygotowanie własnej próby.”',[
      ['Przyjmij wspólny blok treningowy',{blocks:1,ready:-7}],['Ułóż własny spokojny plan',{ready:9}]
    ]),
    scene('photo-line-rival','Zdjęcie z rywalem','Fotografka zawodów','„Kibice zauważyli, że podaliście sobie rękę po lądowaniu. Chcą wspólnego zdjęcia i dwóch krótkich zdań.”',[
      ['Zaproś rywala do wspólnego zdjęcia',{media:5,ready:-5}],['Podziękuj przy wyjściu ze strefy',{media:1,ready:6}]
    ],{post:true}),
    scene('borrow-tape','Rolki taśmy w serwisie','Rywal z sąsiedniego stołu','„Zabrakło nam taśmy do przewozu sprzętu. Pożyczycie rolkę? Wieczorem pomogę posprzątać wasze stanowisko.”',[
      ['Podziel się zapasem',{cash:-35,xp:1}],['Skieruj ekipę do wspólnego magazynu',{media:1,ready:4}]
    ]),
    scene('start-order-room','Kto obserwuje wiatr','Asystent kadry','„Dwóch zawodników skacze przed tobą. Możesz obejrzeć ich próby z wieży albo polegać na krótkiej informacji trenera.”',[
      ['Obejrzyj próby z wieży',{xp:1,ready:-5}],['Zostań przy własnej rozgrzewce',{ready:10}]
    ]),
    scene('team-badge','Naszywka na wyjazd','Koleżanka ze sztabu','„Zawodnicy chcą wspólną naszywkę na zdjęcie wyjazdowe. Pomożesz zorganizować odprawę grupy?”',[
      ['Zorganizuj ekipę do wspólnego zdjęcia',{media:4,ready:-5}],['Zostaw swój komplet kierownikowi',{ready:7}]
    ]),
    scene('narrow-win','Pół punktu różnicy','Rywal','„Dziś zabrakło mi pół punktu. Pogadamy o tym, gdzie lądowaliśmy, albo odłożymy rozmowę do następnego wyjazdu.”',[
      ['Porównaj przebieg dwóch prób',{xp:1,ready:-5}],['Pogratuluj i wróć na odprawę',{ready:8}]
    ],{post:true}),
    scene('young-team','Pierwszy wyjazd nowego zawodnika','Trener kadry','„Nowy skoczek potrzebuje pomocy w przejściu procedur. Możesz go oprowadzić, a ja zostanę z tobą na kolejnym treningu.”',[
      ['Oprowadź nowego i ustalcie blok',{blocks:1,ready:-6}],['Zapisz mu najważniejsze wskazówki',{media:1,ready:5}]
    ]),
    scene('finish-camera','Wspólna kamera na zeskoku','Zawodnik z innej ekipy','„Mamy podobny problem z telemarkiem. Porównamy nagrania po zawodach, jeśli zostaniesz chwilę w strefie wyników.”',[
      ['Przejrzyjcie wspólnie nagrania',{xp:1,ready:-5}],['Wyślij swój fragment i odpocznij',{media:1,ready:6}]
    ],{post:true}),
    scene('friendly-challenge','Zakład o równe skoki','Kolega z drużyny','„Kto z nas pierwszy skończy konkurs w pierwszej dziesiątce, opowiada na odprawie, co mu pomogło.”',[
      ['Podejmij wyzwanie TOP 10',{goal:{top:10,success:{xp:2,media:2},fail:{ready:4}}}],
      ['Poproś o spokojne porównanie treningów',{ready:7}]
    ]),
    scene('rival-podium','Dwa kluby na podium','Kierownik ekipy','„To dobra okazja do wspólnego wywiadu z rywalem albo do spokojnego podziękowania ekipie przed wyjazdem.”',[
      ['Porozmawiajcie wspólnie z mediami',{media:7,ready:-7}],['Podziękuj ekipie na osobnej odprawie',{xp:1,ready:3}]
    ],{post:true,podium:true})
  ]),
  ...group('Puchar Świata i Turniej Czterech Skoczni',4,4,[
    scene('wc-first-number','Pierwszy numer Pucharu Świata','Trener kadry','„Jutro debiut. Możemy zarezerwować blok na pełną procedurę albo zacząć dzień tak samo jak na niższym szczeblu.”',[
      ['Zrób próbę całej procedury',{blocks:1,ready:-8}],['Zachowaj swój rytm przygotowań',{ready:11}]
    ],{opening:true}),
    scene('ko-board','Przy tablicy par KO','Asystent trenera','„Na odprawie omówimy, jak podejść do pojedynku. Możesz zostać na pełnej analizie albo wrócić do swojego rytmu rozgrzewki.”',[
      ['Przeanalizuj plan pojedynku z trenerem',{xp:2,ready:-8}],['Zachowaj własną rozgrzewkę',{ready:9}]
    ],{tour:true}),
    scene('tour-oberstdorf','Wieczór otwarcia w Oberstdorfie','Rzecznik turnieju','„Przed pierwszym konkursem część ekipy wyjdzie do kibiców. Możesz dołączyć na dłużej albo pojawić się tylko przy prezentacji.”',[
      ['Wyjdź na pełne spotkanie',{media:8,ready:-10}],['Dołącz na krótką prezentację',{media:2,ready:6}]
    ],{week:1}),
    scene('tour-new-year','Cisza przed konkursem noworocznym','Kierownik ekipy','„Wieczorna kolacja jest dobrowolna. Wiemy, że kilka godzin później trzeba być na skoczni.”',[
      ['Zostań na krótkiej kolacji z drużyną',{media:4,ready:-5}],['Wróć wcześniej do pokoju',{ready:13}]
    ],{week:2}),
    scene('tour-innsbruck','Przerwa na analizę w Innsbrucku','Trener kadry','„Krajobraz się zmienił, a plan z poprzednich zawodów nadal jest w zeszycie. Możesz go poprawić z nami albo zamówić krótki briefing.”',[
      ['Przejdź pełną analizę kolejnej skoczni',{xp:2,ready:-8}],['Poproś o rozpisany briefing',{cash:-210,ready:10}]
    ],{week:3}),
    scene('tour-final','Wieczór przed finałem w Bischofshofen','Kierownik kadry','„Przed ostatnim konkursem możesz ogłosić osobisty cel dla kibiców lub utrzymać zwykłą rutynę.”',[
      ['Ogłoś walkę o podium w konkursie',{media:4,goal:{top:3,success:{media:9,cash:600},fail:{media:-3}}}],
      ['Zostaw dzień wolny od dodatkowych rozmów',{ready:12}]
    ],{week:4}),
    scene('tour-score','Różnica w klasyfikacji','Analityk kadry','„Po tej rundzie policzymy, skąd wzięła się różnica w punktach. Wolisz omówić ją dziś czy dostać rano zestawienie?”',[
      ['Omów różnicę punkt po punkcie',{xp:2,ready:-7}],['Odbierz zestawienie rano',{ready:10}]
    ],{tour:true,post:true}),
    scene('tour-crowds','Strefa kibiców w Zakopanem','Organizator','„Po serii jest spotkanie dla kibiców z Podhala. Zostaniesz na rozmowę albo wpadniesz tylko na zdjęcie?”',[
      ['Zostań na rozmowę w strefie kibiców',{media:8,ready:-9}],['Wpadnij na wspólne zdjęcie',{media:3,ready:7}]
    ],{week:5,post:true}),
    scene('wc-wind-wait','Czekanie pod wieżą','Kierownik ekipy','„Po serii wszyscy czekają na komunikat. Możesz wrócić na odprawę teraz albo pomóc nam zebrać obserwacje ze skoczni.”',[
      ['Zbierz obserwacje z trenerem',{xp:1,ready:-6}],['Odpocznij przed odjazdem',{ready:12}]
    ],{post:true}),
    scene('wc-podium-routine','Pierwsze wyjście do kamer po podium PŚ','Rzecznik zawodów','„Zachowana jest chwila dla kibiców i transmisji. Po zdjęciach możesz zostać na rozmowę o następnym celu.”',[
      ['Zapowiedz kolejny wynik w TOP 10',{media:5,goal:{top:10,success:{media:6,xp:2},fail:{media:-3}}}],
      ['Podziękuj po ceremonii i zakończ dzień',{media:3,ready:8}]
    ],{post:true,podium:true})
  ]),
  ...group('Mistrzostwa i igrzyska',5,5,[
    scene('falun-course','Rano pod Lugnet','Trener mistrzowski','„Mamy dostęp do skoczni przed oficjalnym rozruchem. Możesz przejść trasę albo przygotować spokojny poranek w hotelu.”',[
      ['Obejdź skocznię z trenerem',{xp:2,ready:-8}],['Odpocznij przed rozruchem',{ready:13}]
    ],{week:0}),
    scene('falun-review','Notatnik po Falun','Analityczka kadry','„Nagrałam pozycję z innego kąta. Omówimy dwa fragmenty dziś albo włączę je do odprawy następnego wyjazdu.”',[
      ['Omów oba fragmenty od razu',{xp:2,ready:-7}],['Przenieś analizę na kolejną odprawę',{ready:12}]
    ],{week:0,post:true}),
    scene('olympic-opening','Wieczór w wiosce olimpijskiej','Kierowniczka reprezentacji','„Zawodnicy idą na wspólne spotkanie delegacji. Możesz dołączyć albo skorzystać z ciszy przed skocznią normalną.”',[
      ['Spotkaj się z delegacją',{media:9,ready:-10}],['Zostań przy swoim planie odpoczynku',{ready:14}]
    ],{week:1}),
    scene('olympic-normal-review','Dwie miary sukcesu','Trener olimpijski','„Skocznia normalna jest za nami. Możemy omówić, gdzie uciekł czas na progu, albo odpocząć przed zmianą skoczni.”',[
      ['Zostań na dokładną odprawę',{xp:2,ready:-8}],['Zregeneruj się przed zmianą skoczni',{ready:13}]
    ],{week:1,post:true}),
    scene('olympic-large','Presja przed dużą skocznią','Rzeczniczka reprezentacji','„Po treningu czeka wywiad o celu na dużą skocznię. Masz prawo powiedzieć, że wolisz zostać przy własnym planie.”',[
      ['Ogłoś walkę o medal',{media:6,goal:{top:3,success:{media:10,xp:2},fail:{media:-4}}}],
      ['Poproś o rozmowę po konkursie',{ready:11}]
    ],{week:2}),
    scene('medal-family','Telefon do domu po medalu','Rzecznik reprezentacji','„Rodzina czeka na rozmowę, a transmisja chce dłuższego wywiadu. Obie rzeczy da się pogodzić, jeśli zostaniesz w strefie.”',[
      ['Zostań dłużej i zadzwoń po wywiadzie',{media:10,ready:-10}],['Zadzwoń teraz i nagraj krótkie podziękowanie',{media:4,ready:7}]
    ],{post:true,podium:true}),
    scene('planica-distance','Rozmowa o pierwszym locie','Trener lotów','„Planica to cztery serie. Możemy dziś dopracować reakcję na podmuch lub zachować siły na długi konkurs.”',[
      ['Weź blok na próbny lot',{blocks:1,xp:1,ready:-10}],['Zachowaj siły na cztery serie',{ready:16}]
    ],{week:3}),
    scene('planica-steps','Schody pod Velikanką','Kierownik ekipy','„Kibice proszą o chwilę po konkursie. Możesz zejść z nimi do strefy zdjęć albo nagrać krótkie podziękowanie przy wyjściu.”',[
      ['Zostań na spotkaniu w Planicy',{media:9,ready:-8}],['Nagraj podziękowania przy wyjściu',{media:3,ready:8}]
    ],{week:3,post:true}),
    scene('equipment-control-major','Próba sprzętu przed kontrolą','Serwisantka reprezentacji','„Mamy możliwość jeszcze raz przejść cały pomiar sprzętu. Możesz być przy stole lub powierzyć go sztabowi.”',[
      ['Przejdź pomiar ze sztabem',{xp:2,ready:-7}],['Zleć dodatkowy przegląd',{cash:-300,ready:12}]
    ]),
    scene('season-photo','Ostatnie zdjęcie sezonu mistrzowskiego','Kierownik reprezentacji','„Zanim wszyscy rozjadą się do klubów, możemy zrobić zdjęcie całego sztabu. To też okazja do zamknięcia sezonu rozmową z kibicami.”',[
      ['Zostań na spotkaniu kończącym sezon',{media:8,xp:1,ready:-9}],['Podziękuj sztabowi i przejdź do regeneracji',{media:3,ready:11}]
    ],{week:3,post:true})
  ]),
  ...group('Przygoda: Zagubione narty',1,5,[
    scene('adv-skis-1','Zagubiony pokrowiec na lotnisku','Kierownik ekipy','„Torba ze startowymi nartami utknęła w przesiadce. Możemy wypożyczyć parę od lokalnego serwisu albo ściągnąć rezerwę kurierem.”',[
      ['Pożycz narty na miejscu i trenuj',{xp:1,ready:-6}],
      ['Zamów ekspresowy kurier z rezerwą',{cash:-260,ready:4}]
    ],{priority:true}),
    scene('adv-skis-2','Wieczór w warsztacie przed startem','Serwisant','„Pożyczona para ma inne odbicie na progu. Zostajesz do późna, żeby wyczuć smarowanie, czy idziesz spać?”',[
      ['Testuj woskowanie z serwisantem',{xp:2,ready:-8}],
      ['Zaufaj ekipie i odpocznij',{ready:11}]
    ],{after:['adv-skis-1',0],post:false}),
    scene('adv-skis-3','Finał zamieszania ze sprzętem','Trener','„Twoje właściwe narty właśnie dotarły. Cała sytuacja pokazała, jak reagujesz pod presją.”',[
      ['Wykorzystaj doświadczenie w rozmowie z mediami',{media:7,xp:1}],
      ['Zanotuj wnioski i skup się na kolejnym starcie',{ready:12,xp:1}]
    ],{after:['adv-skis-2',0],post:true})
  ]),
  ...group('Przygoda: Tajny obóz lotów',2,5,[
    scene('adv-camp-1','Zaproszenie na obóz na mamucie','Trener lotów','„Zwolniło się jedno miejsce na zamkniętym treningu. Duży skok doświadczenia, ale nogi mocno to odczują.”',[
      ['Przyjmij zaproszenie',{xp:3,ready:-14,blocks:-1}],
      ['Zostań przy normalnym cyklu',{ready:10,xp:1}]
    ],{priority:true}),
    scene('adv-camp-2','Powiew w połowie zeskoku','Trener lotów','„Na tym obiekcie powietrze nosi inaczej niż na dużych skoczniach. Chcesz spróbować wyższej belki?”',[
      ['Weź wyższą belkę i powalcz o daleki lot',{xp:2,media:6,ready:-8}],
      ['Utrzymaj bezpieczną belkę i szlifuj styl',{xp:2,ready:6}]
    ],{after:['adv-camp-1',0],post:false}),
    scene('adv-camp-3','Echa obozu lotów','Dziennikarz','„W środowisku już głośno o Twoich próbach z obozu. Jak odpowiadasz na pytanie o rekord?”',[
      ['Zapowiedz walkę o życiówkę',{media:9,goal:{top:10,success:{media:8,xp:2},fail:{media:-3}}}],
      ['Powiedz, że najważniejsza jest równość',{media:4,ready:9}]
    ],{after:['adv-camp-2',0],post:true})
  ]),
  ...group('Przygoda: Ostatnia szansa',0,4,[
    scene('adv-chance-1','Decydujący weekend przed powołaniem','Selekcjoner','„Patrzymy uważnie na ten start. Jedna czysta seria może otworzyć Ci drzwi do kolejnej kadry.”',[
      ['Podejmij pełne ryzyko i zaatakuj TOP 10',{media:6,goal:{top:10,success:{xp:3,cash:240},fail:{ready:-5}}}],
      ['Skacz pewnie i buduj formę krok po kroku',{xp:1,ready:8}]
    ],{priority:true}),
    scene('adv-chance-2','Rozmowa po decydującej próbie','Trener','„To był weekend, który buduje charakter. Chcesz od razu wejść w nowy blok analizy czy najpierw złapać oddech?”',[
      ['Przeanalizuj wideo z obu skoków',{xp:2,ready:-6}],
      ['Zregeneruj głowę i ciało przed trasą',{ready:14}]
    ],{after:['adv-chance-1',0],post:true})
  ]),
  ...extraCareerStories
];
