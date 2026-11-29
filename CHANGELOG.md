## 2026-11-29 — feat(realizacja): planowane fakturowanie (cena ofertowa pozycji) - kolumna Fakt. plan. w Macierzy z suma w naglowku galezi oraz kolumna w eksporcie (Podsumowanie galezi i arkusze szczegolowe), Plan w Podsumowaniu to Plan kosztow (v2026.11.29.1639)

### architektura / API
- `ui-kolumna` „Planowane fakturowanie” — w wierszach „Pozycja” arkuszy „Wynik na dzień DD.MM” i „Wyniki prognozowane” (`offerPriceOf`), w ich sumach `SUMIFS` oraz w „Podsumowaniu” (SUMIFS per gałąź główna, Razem = SUM); w Podsumowaniu kolumna „Plan” to teraz „Plan kosztów”
- `ui-kolumna` „Fakt. plan.” w Macierzy Realizacji — przed kolumną Plan; nagłówek gałęzi pokazuje „plan … · fakt. …”; kwota wchodzi też do filtra tekstowego

### słownik
- dodano `eksport-pozycji-fakturowanie`, `realizacja-macierz-fakturowanie`

### wytyczne
- `ui-kolumna` „Planowane fakturowanie” — ta sama formuła co „Przychód (oferta)” w Kokpicie (`offerPriceOf`), pozycja spoza baseline ma 0; suma musi się zgadzać z kafelkiem Kokpitu

## 2026-11-29 — feat(realizacja): eksport pozycji WBS - arkusz Podsumowanie z galeziami glownymi, plan vs realizacja na dzien i kolumna roznicy (formuly SUMIFS z arkusza wyniku) (v2026.11.29.1616)

### architektura / API
- `ui-funkcja` `wypelnijPodsumowanie()` — pierwszy arkusz eksportu „Podsumowanie”: wiersz = gałąź główna (pierwsza pod zoomem), Pozycje / Plan / Realizacja na dzień DD.MM / Różnica (realizacja − plan); liczby to `COUNTIFS`/`SUMIFS` po wierszach „Pozycja” arkusza „Wynik na dzień DD.MM” (gałąź = ścieżka albo ścieżka + „ › *”), na dole „Razem”
- `ui-funkcja` `glownaOf()` w `RealizacjaPanel` — przekazuje do eksportu gałąź główną pozycji; pozycje leżące wprost w zoomie mają własny wiersz

### słownik
- dodano `eksport-pozycji-podsumowanie`, `realizacja-eksport-glowna-galaz`

### wytyczne
- `ui-funkcja` `eksportPozycjiXlsx` — pusta ścieżka gałęzi zapisywana jako pusta komórka (`null`, nie `""`): kryterium `"="` w SUMIFS Podsumowania łapie tylko komórki puste; nazwy gałęzi w kryteriach mają zdjęte znaczenie `* ? ~` (prefiks `~`)

## 2026-11-29 — feat(realizacja): Macierz z filtrem tabeli po dowolnym fragmencie tekstu (bez wielkosci liter i polskich znakow) i po statusie zakupu / robot, bez kolumn Terminy i Sygnaly (v2026.11.29.1527)

### słownik
- dodano `realizacja-macierz-filtr` — pole filtra nad tabelą Macierzy i `bezOgonkow()` w `RealizacjaPanel.jsx`
- dodano `realizacja-macierz-filtr-statusu` — listy „Zakup” i „Roboty” nad tabelą Macierzy (`KOLEJNOSC_STATUSOW`, porównanie z `osEtykieta`)

## 2026-11-29 — feat(realizacja): eksport pozycji WBS z zakupami - arkusz Wynik na dzien DD.MM (poniesione) i nowy arkusz Wyniki prognozowane z wierszem Prognoza pozycji, krotsza nazwa pliku <zamowienie>_zakupy.xlsx (v2026.11.29.1444)

### architektura / API
- `ui-funkcja` `eksportPozycjiXlsx()` — dwa arkusze: „Wynik na dzień DD.MM” (dotychczasowy, tylko koszty poniesione) i „Wyniki prognozowane”: pod zakupami pozycji wiersz „Prognoza” = `MAX(0, plan − SUMIFS zakupów planowych)` z terminami, dostawcami i komentarzami wpisów prognozowanych; kwota pozycji = SUM zakupów + prognozy, na dole „w tym poniesione” / „w tym prognoza”
- nazwa pliku skrócona do `<zamówienie>[ - <gałąź>]_zakupy.xlsx`

### słownik
- dodano `eksport-pozycji-arkusz` — `dodajArkusz()` w `eksportPozycjiXlsx.js`

### wytyczne
- `ui-funkcja` `eksportPozycjiXlsx` — prognoza pozycji liczona tą samą regułą co `realizationOf` (`byStatus.FORECAST`): pozycja zamknięta (`realizationClosed`) nie dostaje wiersza „Prognoza”; suma arkusza prognozowanego = „Plan wydatków” z Kokpitu, gdy żadna pozycja nie przekroczyła planu zakupami planowymi

## 2026-11-29 — feat(realizacja): eksport Excel pozycji WBS z zakupami w naglowku Realizacji - pozycja z baseline lub spoza z kwota planowana, kwota realizacji = formula SUM jej zakupow, pod nia zakupy z kwotami i komentarzami (v2026.11.29.1428)

### architektura / API
- `ui-przycisk` „Excel” w nagłówku Realizacji (role z dostępem do kwot) — eksportuje pozycje w zoomie (po wyszukiwarce) w kolejności drzewa WBS
- `ui-funkcja` `eksportPozycjiXlsx()` — arkusz „Pozycje WBS”: wiersz „Pozycja” (źródło baseline / poza baseline, ilość × koszt jedn. planu = kwota planowana, kwota realizacji = `SUM` wierszy jej zakupów, Δ), pod nim wiersze „Zakup” (`LeafActual`: data, dostawca, dokument, produkt/zakres, ilość × koszt jedn., `comment`), na dole `SUMIFS` z podziałem baseline / poza baseline

### słownik
- dodano `realizacja-eksport-pozycji`, `realizacja-eksport-przycisk`, `eksport-pozycji-xlsx`

### wytyczne
- `ui-funkcja` `eksportPozycjiXlsx` — wpisy prognozowane (`LeafActual.status = FORECAST`) pomijane, bo niosą tylko termin dostawy; kwota realizacji pozycji = suma zakupów planowych i pozaplanowych (= „Poniesione” w Kokpicie)

## 2026-11-29 — feat(dostawcy): nazwa spoza listy w wyborze dostawcy dopisywana automatycznie jako dostawca bez NIP (Enter / Tab / klik obok), Esc porzuca, klik poza lista ja zamyka (v2026.11.29.1018)

### słownik
- dodano `supplier-picker-auto-create` — `handleAutoCreate()` w `SupplierPicker.jsx`: dostawca spoza listy tworzony bez NIP z wpisanej nazwy

### wytyczne
- `ui-funkcja` `handleAutoCreate` — automatycznie tylko przy ZEROWYM dopasowaniu (min. 2 znaki); gdy coś pasuje częściowo, dopisanie zostaje jawnym przyciskiem, bo nowa nazwa może być literówką istniejącego dostawcy

## 2026-11-29 — feat(realizacja): nowy zakup / wykonanie w szufladzie Zrealizowane zakupy dodawany przez modal z etykietami pol zamiast pustego wiersza tabeli (v2026.11.29.1002)

### słownik
- zmieniono `realization-new-entry-form` — `EntryForm` to teraz modal (`ui-modal`), nie ostatni wiersz szuflady
- zmieniono `realization-new-entry-form-unsaved` — pytanie o zapis przy Esc lub kliku w tło modala

## 2026-11-13 — feat(powiadomienia): klik w powiadomienie z czatu / maila gałęzi otwiera Realizację → Kokpit na tej pozycji, wątek od razu na filtrze Czat / Q&A / Maile, stare powiadomienia uzupełnione migracją (v2026.11.13.0113)

### schema.prisma
- dodano pole `wbsRootId String?` w modelu `Notification` — klucz węzła WBS (`sourceWbsNodeId ?? id`) czatu/maila gałęzi, cel kliknięcia; migracja `20261113090000_notification_wbs_root_id`
- migracja `20261113091000_notification_wbs_root_id_backfill` — uzupełnia `wbsRootId` w starych powiadomieniach z czatu/maila gałęzi (najbliższy wcześniejszy wpis `comments` z `wbsNodeId` w tym zamówieniu, do 2 min, preferowany węzeł z nazwą w tytule); bez tego stare powiadomienia nadal prowadziły do ogólnego czatu

### architektura / API
- `back-serwis` `NotificationsService.create()` — nowy parametr `wbsRootId`; zapisują go czat gałęzi (`POST /comments/order/:orderId` z `wbsNodeId`) i odpowiedzi mailowe wątku (`watek-mail-replies-powiadom`); `GET /notifications` zwraca pole `wbsRootId`
- push czatu/maila gałęzi niesie `{ tab: 'realizacja', wbsRootId }`; `sw.js` przenosi `wbsRootId` w query zimnego startu i w `NAVIGATE_TO_ORDER`
- `ui-funkcja` `ustawCelRealizacji()` — cel dla Realizacji (dzwonek, push, zimny start); `RealizacjaPanel` po wczytaniu danych przełącza na Kokpit: gałąź = zoom, pozycja/milestone = szczegóły z wątkiem
- wątek (pozycji, milestone'a i gałęzi w Kokpicie) otwiera się od razu na filtrze wiadomości: Czat, Q&A (odpowiedź na pytanie wisi pod wpisem Q&A) albo Maile (odpowiedź mailem); push niesie `watek`, dzwonek bierze go z tytułu (`watekZPowiadomienia`)
- `ui-funkcja` powiadomienie dla już otwartego zamówienia przełącza zakładkę (wcześniej działało tylko otwarcie czatu)

### słownik
- dodano `notification-wbs-root-id`, `comment-push-wbs-root`, `cel-realizacji`, `ustaw-cel-realizacji`, `use-cel-realizacji`, `realizacja-cel-powiadomienia`, `notification-to-kokpit`, `notification-same-order-tab`, `watek-z-powiadomienia`, `realizacja-watek-start`

### wytyczne
- `schema-pole` `Notification.wbsRootId` — zapisuj KLUCZ węzła (`sourceWbsNodeId ?? id`), nie id wiersza: powiadomienie mogło przyjść z wersji roboczej, a Realizacja stoi na baseline

## 2026-11-13 — feat(onedrive): eksporty finansowe luzem w 01, bez katalogu „Analiza budżetu”, „Oferty dostawców” zakładane przy pierwszej ofercie, „Zamówienia i faktury” w Plikach finansowych (v2026.11.13.0023)

### architektura / API
- struktura zamówienia na OneDrive: usunięto katalog „01/Analiza budżetu”; „01/Oferty dostawców” (`lazy`) zakładany dopiero przy pierwszym zapisie z aplikacji (ręcznie założony na OneDrive jest odnajdywany przy synchronizacji); „01/Zamówienia i faktury” synchronizowany jako kategoria `invoice`
- eksporty oferty i budżetu (Excel i PDF sekcji) zapisują się luzem w „01 Dokumenty finansowe” (`folderKey` = `root:finance`)
- pliki luzem w „01” → kategoria `finance` (zakładka Pliki finansowe), luzem w „02”/„03” → `standard` jak dotąd; pliki z dawnej „Analizy budżetu” liczą się jak luzem w „01”. Pierwsza synchronizacja po wdrożeniu przepina kategorie istniejących dokumentów (bez duplikatów — dokument jest aktualizowany), a pominięte dotąd pliki z „Zamówień i faktur” trafiają do kolejki
- `back-endpoint` `GET /onedrive/folders` — lista `folders` zawiera też katalogi główne (`root:finance`, `root:project`, `root:realization`); `POST /onedrive/upload` przyjmuje `folderKey` = `root:<…>`, domyślny katalog (bez `folderKey`) = `root:finance` zamiast `budget`

### słownik
- dodano `back-stala` `ORDER_ROOT_TARGETS` (`order-root-targets`), `back-funkcja` `orderFolderTarget` (`order-folder-target`), `back-funkcja` `adoptLazyFolders` (`onedrive-adopt-lazy-folders`)

### wytyczne
- `back-stala` `ORDER_FOLDERS` — nie rozdrabniamy struktury: nowe eksporty finansowe zapisuj do `root:finance`, nowy podkatalog tylko gdy naprawdę potrzebny, a rzadko używany oznacz `lazy`

## 2026-11-12 — feat(szkolenia): usunięta kolumna „Zamówienia” (ręczne przypisanie pracownika do zamówień) — powiązanie pracownik ↔ zamówienie wyłącznie przez zespół zamówienia (v2026.11.12.2234)

### schema.prisma
- usunięto model `UserOrder` (tabela `user_orders`) oraz relacje `User.assignedOrders` i `ProcessNode.assignedUsers` — migracja `20261112220000_drop_user_orders` (na produkcji 2 wiersze, obie osoby były też w zespole zamówienia)

### architektura / API
- usunięto `back-endpoint` `PUT /trainings/users/:userId/orders` i `back-funkcja` `setUserOrders()`
- `back-endpoint` `GET /trainings/overview` — usunięto pole `users[].orderIds`; zamówienia osoby = `users[].teamOrderIds`
- `back-funkcja` `computeAlerts()` — braki szkoleń liczone tylko dla członków zespołu zamówienia
- `ui-tabela` macierz Szkoleń bez kolumny „Zamówienia”; filtr i wyszukiwarka po zamówieniu używają zespołu zamówienia; `ui-funkcja` `exportTrainingsExcel()` — arkusz „Szkolenia” bez kolumny „Zamówienia”, w „Szczegółach” kolumna „Pracownik w zespole tych zamówień”

### słownik
- usunięto `user-order`, `user-assigned-orders`, `process-node-assigned-users`, `trainings-set-user-orders`, `trainings-user-orders-endpoint`
- zmieniono `training-order-people` — tylko zespół zamówienia

### wytyczne
- `schema-relacja` `Team.orderNodeId` — jedyne źródło „pracownik jest w projekcie” dla Szkoleń: wymagania projektu (`TrainingTypeOrder`) porównywane są ze szkoleniami członków zespołu zamówienia; nie wprowadzać drugiej, ręcznej listy przypisań

## 2026-11-12 — feat(szkolenia): przypomnienia o wygasających zaświadczeniach do każdego pracownika (mail + dzwonek) niezależnie od zamówień, braki szkoleń liczone też dla zespołu zamówienia (v2026.11.12.2208)

### architektura / API
- `back-funkcja` `computeAlerts()` — pozycje EXPIRED/EXPIRING liczone dla KAŻDEGO aktywnego pracownika i każdego jego zaświadczenia z datą ważności, bez względu na zamówienia i etapy; `order` = null, nowe pole `orders` (kontekst: aktywne zamówienia osoby wymagające szkolenia). MISSING bez zmian co do zamówień, ale osoby = przypisani (`UserOrder`) ∪ zespół zamówienia (`Team.orderNodeId`)
- `back-funkcja` `run()` — oprócz zbiorczego maila do ADMIN-ów każdy pracownik z NOWĄ pozycją o swoim zaświadczeniu dostaje osobisty mail i powiadomienie w dzwonku (`Notification.type = TRAINING_EXPIRY`); `TrainingAlertRun.recipients` = liczba faktycznie doręczonych maili, `error` zbiera uwagi (np. pracownik bez e-maila) także przy statusie SENT
- `back-endpoint` `GET /trainings/alerts/preview` — nowe pole `userMails[]` (`{ user, items, newCount, mail }`); `items[].user.email`, `items[].orders`
- `back-funkcja` `buildMail()` — zbiorczy mail: sekcja „Wygasające i wygasłe zaświadczenia” (z kolumną „Wymagane w”) + braki pogrupowane po zamówieniach
- `TrainingAlertLog.key` dla zaświadczeń zmienia format na `userId|trainingTypeId|validUntil|próg` (bez zamówienia) — po wdrożeniu bieżące wygasające pozycje zgłoszą się jednorazowo jeszcze raz
- `ui-zakladka` `TrainingAlertsTab` — nowy opis reguły, lista „Przypomnienia do pracowników”, wybór podglądu maila (zbiorczy / konkretny pracownik); `ui-ikona` dzwonka dla `TRAINING_EXPIRY`

### słownik
- dodano `training-user-mail`, `training-notification-type`, `training-user-mails`, `training-order-people`, `training-alerts-preview-target`

### wytyczne
- `back-funkcja` `computeAlerts()` — przypomnienie o wygasaniu zaświadczenia NIE może zależeć od przypisania do zamówienia ani od zespołu; zamówienia są tylko kontekstem (kolumna „Wymagane w”)
- `schema-model` `UserOrder` — kolumna „Zamówienia” w Szkoleniach nie jest warunkiem alertów; dla braków szkoleń zespół zamówienia wystarcza

## 2026-11-12 — feat(szkolenia): edycja inline szkoleń w macierzy, szufladzie i Tabeli, link „Szkolenia” w Informacjach o zamówieniu, filtr zamówień obejmuje zespół zamówienia (v2026.11.12.1825)

### architektura / API
- `back-endpoint` `GET /trainings/overview` — nowe pole `users[].teamOrderIds` (zamówienia, w których zespole jest osoba — `Team.orderNodeId`); `users[].team` zawiera teraz tylko zespoły działowe (jak wcześniej, filtr przeniesiony do JS)
- `ui-modal` `TrainingCellEditor` — popover edycji pary pracownik × typ (Ukończone / Ważne do / Nr zaświadczenia) pod klikniętą komórką macierzy, szuflady pracownika i widoku Tabela; zapis przez istniejący `PUT /trainings/user-trainings` (bez zmian w API); pusta komórka = nowe szkolenie z dzisiejszą datą
- `ui-przycisk` `order-trainings-link` — w Informacjach o zamówieniu (pasek „Zespół zamówienia”) przycisk „Szkolenia” → `/szkolenia?zamowienie=<id>`, tylko ADMIN
- `ui-funkcja` `visibleRows` — filtr zamówień pokazuje osoby przypisane (`orderIds`) ORAZ zespół zamówienia (`teamOrderIds`); `ui-sekcja` plakietka „zespół zamówienia” (⚠ czerwona, gdy brakuje szkoleń wymaganych przez zamówienie)

### słownik
- dodano `training-cell-editor`, `trainings-cell-edit`, `open-training-cell-edit`, `trainings-order-url`, `trainings-is-admin`, `order-trainings-link`, `trainings-team-order-ids`, `trainings-team-badge`

### wytyczne
- `ui-modal` `TrainingCellEditor` — Enter zapisuje, Esc anuluje; klik obok zapisuje tylko po zmianie pola (przypadkowe otwarcie pustej komórki niczego nie tworzy); „Ważne do” liczone z okresu typu, dopóki nie nadpisane ręcznie (wtedy wysyłane jawnie, '' = bezterminowe)
- `ui-funkcja` `orderIdsFromUrl` — `?zamowienie=` czytany tylko przy montażu macierzy; linki do `/szkolenia` pokazywać wyłącznie adminowi (`isAdminToken`)

## 2026-11-11 — feat(wbs,realizacja): szybkie dodawanie milestone'a (POST /wbs-nodes/milestone), milestone dodany po akceptacji bez baselinu, mniejsze czcionki zrealizowanych zakupów w Realizacji (v2026.11.11.1729)

### architektura / API
- `back-endpoint` `POST /wbs-nodes/milestone` — body `{ nodeId, versionId?, parentId, name, ganttStart, ganttEnd?, beforeId? }` → `{ node, zaleznych }`; tylko ADMIN/MANAGER (403); rodzic = gałąź tej samej wersji (nie milestone, nie pozycja kosztowa); jedna transakcja: węzeł `type = 'milestone'` z datą (`ganttEnd` wyłączny, domyślnie +1 dzień) + przenumerowanie `sortOrder` rodzeństwa + wpis `AuditLog` CREATE `WbsNode.milestone`
- miejsce w kolejności: `beforeId` albo przed pierwsze rodzeństwo, którego poddrzewo startuje (zapisany `ganttStart`) w dniu końca milestone'a lub później; `zaleznych` = rodzeństwo za milestone'em do następnego milestone'a
- `back-funkcja` `getMilestonesBaseline` — milestone utworzony po `ProcessNode.acceptedAt` dostaje `nowy: true` i puste daty (bez odtwarzania „przed” z AuditLog)
- `ui-tabela` Kokpit „Najbliższe milestone'y” — w kolumnie Baseline „nowy” zamiast daty, bez poślizgu; opis milestone'a na Harmonogramie „nowy — bez baselinu”

### słownik
- dodano `wbs-nodes-create-milestone`, `wbs-create-milestone-service`, `wbs-milestones-baseline-nowy`, `realizacja-ms-nowy`

### wytyczne
- `back-endpoint` `POST /wbs-nodes/milestone` — kolejność rodzeństwa wyznacza zależnych; front znający daty domyślne (Harmonogram) podaje `beforeId`, bez niego backend decyduje tylko po zapisanych `ganttStart`
- `ui-funkcja` `dodajMilestoneApi` — każda zakładka zapisuje milestone do wersji, którą pokazuje: Planowanie (i pozostałe zakładki) do wersji roboczej, Realizacja do baseline — jak przy zmianie dat w Harmonogramie
- `ui-funkcja` `planowanie-dodaj-ms` — w Planowaniu przed `POST` czekać na koniec zapisu Struktury i po nim przeładować drzewo (`fetchData`): `saveTree` ze starym drzewem skasowałby nowy milestone

## 2026-11-11 — feat(harmonogram): bez rombów dostaw; pole treści maila w wątku na 5 wierszy (v2026.11.11.1024)

### architektura / API
- `ui-sekcja` `Harmonogram` — usunięto warstwę dostaw (romby z wpisów FORECAST, checkbox „dostawy”, pozycje legendy); propsy `actualsOf`, `czyDostawa`, `kolizje` usunięte. Kolizje dostaw zostają w Kokpicie (karta „Kolizje dostaw”) i sygnałach drzewa
- `ui-formularz` `MailWatku` — treść maila startuje z 5 wierszy (`AutoResizeTextarea rows={5}`), dalej rośnie z treścią

### słownik
- zmieniono `opisPaskaRobot` (`realizacja-opis-paska`) — bez `czyDostawa`

## 2026-11-11 — feat(realizacja): kolizje zależnych od milestone'a liczone od jego prognozy (blokery), poślizg idzie łańcuchem

### architektura / API
- `ui-funkcja` `prognozyMilestonow` (`harmonogramCzas.js`) — prognoza końca milestone'a = plan + największy wpływ otwartych blokerów (dni rob.); milestone zależny od innego (A → B) jest wypychany, gdy startuje przed pierwszym dniem roboczym po prognozie A; własne blokery vs wypchnięcie — późniejsza data; nieruchomy zostaje
- `ui-funkcja` `msAnaliza` (`realizacja-ms-analiza`) — kolizje zależnych liczone od prognozy milestone'a (bez prognozy — od planu); pole `zPrognozy` = kolizja tylko przez prognozę; sygnały w drzewie, karta Kokpitu „Kolizje z milestone'em” (plakietka „prognoza”) i treść blokera „Ustaw bloker” to uwzględniają
- `ui-sekcja` `Harmonogram` — pozycja kolidująca z prognozą: czerwony pasek, podpowiedź z prognozą i planem, przerywany cień „gdzie wypadnie” (`prognozaZaleznego`: start po prognozie, ta sama liczba dni pracy); milestone wypchnięty łańcuchem ma cień prognozy z opisem „poślizg poprzedniego milestone'a”
- zapisane daty bez zmian — prognoza to ostrzeżenie, nie plan; dociąganie przy przeciąganiu (`minOdOf`) zostaje przy planie milestone'a; Planowanie bez zmian (nie ma blokerów)

### słownik
- dodano `prognozyMilestonow`, `prognozaZaleznego`, `kolizjaMsOf`, `harmonogram-cien-kolizji`, `harmonogram-cien-kolizji-css`, `msWezlyHarm`

### wytyczne
- `ui-funkcja` `kolizjaMsOf` / `msAnaliza` — kolizja z milestone'em zawsze wobec jego prognozy (`prognoza || planDo`); twarde reguły zapisu (dociąganie startu) tylko wobec planu

## 2026-11-11 — fix(realizacja): zakup „planowy” liczy się planowo tylko do wysokości planu z wyceny, reszta pozaplanowo

### architektura / API
- `ui-funkcja` `podzialPlanowych` (`realizationShared.js`) — wpisy `LeafActual` o statusie PLANNED zajmują plan pozycji (`planValueOf`) od najwcześniejszej daty zakupu; część ponad plan liczy się jako pozaplanowa. Przykład: plan 3910 zł, zakup planowy 1260 × 11 = 13 860 zł → planowo 3910, pozaplanowo 9950, prognoza 0
- `ui-funkcja` `realizationOf` — `byStatus.PLANNED` nigdy ponad plan, nadwyżka w `byStatus.UNPLANNED`; nowe pola `ponadPlan` (suma nadwyżki) i `podzial` (Map id wpisu → { planowo, ponadPlan }). Wszystkie sumy (karta Wykonanie/Zakupy, Kokpit, Realizacja (tabela), arkusz „Realizacja” w Excelu) liczą się z tego jednego miejsca
- pod statusem wpisu w tabeli zakupów: „planowo X · pozaplanowo Y”, gdy wpis planowy wychodzi ponad plan; plakietka „pozaplanowe +…” w nagłówku tabeli liczy też tę nadwyżkę
- status wpisu w bazie się nie zmienia — podział liczony przy odczycie, zmiana planu przelicza go sama

### słownik
- dodano `podzialPlanowych` (`realization-planned-split`), `EntryRow.podzial` (`entry-row-ponad-plan`), `realizacja-ponad-plan`

### wytyczne
- `schema-pole` `LeafActual.status` = PLANNED oznacza „w planie, o ile plan starcza” — sumy planowe zawsze przez `realizationOf`/`podzialPlanowych`, nigdy przez proste sumowanie wpisów po statusie

## 2026-11-11 — feat(harmonogram): praca w dni wolne osobno dla sobót i niedziel/świąt, dni liczone osobno (v2026.11.11.0825)

### architektura / API
- `ui-stan` `pracaWolne` (dawniej `wow`) w `ui-sekcja` `Harmonogram` — gałąź ma dwa przełączniki zamiast jednego „pracuje w dni wolne”: `sob.` i `nd.` (niedziele i święta); stan sesji jak dotąd, bez zmian w bazie
- dni pozycji liczone osobno: przy nazwie i na pasku „17 d. + 3 sob. + 1 nd.”, w podpowiedzi pełny opis z sumą; przycisk gałęzi pokazuje, ile różnych sobót / niedziel-świąt gałąź pracuje
- na pasku (zakres 14 dni / miesiąc): dzień wolny, w który gałąź nie pracuje = przerwa, sobota pracująca = żółty znacznik, niedziela/święto pracujące = czerwony znacznik
- `ui-funkcja` `liczDniPracy`, `rodzajDnia`, `czyWolnyDla`, `normPw` w `harmonogramCzas.js`; `advanceToWorkingDay` / `retreatToWorkingDay` / `addWorkingDays` / `pierwszyDozwolonyDzien` przyjmują ustawienie gałęzi `{ sob, nd }` (`true` = dawne „wszystkie dni wolne”)
- eksport Excel (arkusz „Harmonogram”): gdy któraś gałąź pracuje w dni wolne — kolumny „Dni robocze (pn–pt)”, „Soboty”, „Niedziele i święta”, „Dni razem” z żywymi formułami (`NETWORKDAYS`, `_xlfn.NETWORKDAYS.INTL`) i sumami `SUBTOTAL`
- eksport PDF harmonogramu: gdy są dni pracy w sobotę/niedzielę — kolumny „Dni rob.”, „Sob.”, „Nd./św.”, przy gałęzi dopisek „pracuje w soboty / niedziele i święta”
- `addWorkingDays` liczy dni przez `setDate`, nie `− DAY_MS` (doba przy zmianie czasu ma 23/25 h)

### słownik
- dodano `rodzajDnia`, `normPw`, `czyWolnyDla`, `liczDniPracy`, `RODZAJE_WOLNYCH`, `opisDni`, `wolneGalezi`, `harmonogram-pw-css`
- zmieniono `wow` → `pracaWolne` (anchor `harmonogram-praca-w-wolne` bez zmian); opisy `dniRobocze`, `getExcelData`, `pierwszyDozwolonyDzien`

### wytyczne
- `ui-funkcja` `rodzajDnia` — święto w dowolny dzień tygodnia liczy się jak niedziela (Kodeks pracy łączy niedziele i święta); gałąź „sob.” nie pracuje w święto wypadające w sobotę
- `ui-funkcja` `liczDniPracy` — każde liczenie dni pracy pozycji Harmonogramu idzie przez nią z ustawieniem gałęzi, nie przez własną pętlę po `isNonWorkingDay`
## 2026-11-11 — fix(urlopy): liczba dni urlopu pomija święta ustawowe, nie tylko weekendy (v2026.11.11.0905)

### architektura / API
- `back-funkcja` `LeaveRequestsService.workingDaysBetween` (`working-days-between-requests`) — domyślny `daysCount` wniosku (`POST /leave-requests`, zmiana dat w `PATCH`) pomija soboty, niedziele i święta z `HolidaysService.holidayKeys`; urlop 9–13.11.2026 = 4 dni, nie 5
- `back-funkcja` `LeavesService.workingDaysBetween` (`working-days-between`) — to samo dla domyślnego `daysCount` wpisu urlopowego
- `back-funkcja` `LeavesService.splitDaysIntoMonths` (`split-days-into-months`) — rozbicie dla DAK liczy dni robocze bez świąt; pole `workingDays` w `GET /leaves/monthly-breakdown` zmienia się dla urlopów obejmujących święto, a stare wpisy z `daysCount` liczonym ze świętem pokażą się jako rozjazd (`mismatch`)
- `ui-funkcja` `workingDays` w `LeaveRequestModal.jsx` (`working-days-between-front`) — liczy przez `nonWorkingDayReason` z `polishHolidays.js`, ta sama lista co backend
- `ui-funkcja` `countWorkingDays` w `RequirementsTab.jsx` — „Czas: N dni rob." w Informacjach o zamówieniu (i w PDF) pomija święta przez `isNonWorkingDay` z `harmonogramCzas.js`
- zapisane wnioski i wpisy zachowują swój `daysCount` — bez przeliczania wstecz
- test: `test/leave-days-holidays.test.mjs` (nowy), `test/monthly-split-check.js` i `test/leave-calendar-segments.test.js` liczą na prawdziwym kodzie przez wspólny `test/leaves-backend-loader.cjs`

### słownik
- dodano `HolidaysService.holidayKeysForYears` (`holiday-keys-for-years`) — święta z zakresu lat (urlop przez sylwestra); używa go też `LeaveRequestsService.calendarSegments`

### wytyczne
- `back-funkcja` liczenie dni urlopu — dzień urlopu = pn–pt i nie święto; zbiór świąt zawsze z `HolidaysService.holidayKeysForYears(rokOd, rokDo)` (backend) albo `nonWorkingDayReason` (frontend), nigdy własna lista ani sam `getUTCDay()`
- `schema-pole` `LeaveRequest.daysCount` / `Leave.daysCount` — zmiana reguły liczenia nie przelicza zapisanych rekordów; ewentualna korekta wstecz tylko za zgodą użytkownika

## 2026-11-11 — fix(swieta): Wigilia 24.12 dniem ustawowo wolnym od 2025 w harmonogramie, eksporcie Excel i urlopach (v2026.11.11.0858)

### architektura / API
- `back-stala` `POLISH_FIXED_HOLIDAYS` i `ui-stala` `POLISH_FIXED_HOLIDAYS (frontend)` — nowy wpis 24.12 „Wigilia Bożego Narodzenia” z polem `fromYear: 2025`; `back-funkcja` `HolidaysService.holidayKeys()` i `proposalsForYear()` biorą listę przez `fixedHolidaysForYear(year)` — 24.12 w sobotę (np. 2033) daje propozycję dnia wolnego za sobotę
- `harmonogramCzas.js` `polishHolidaysSet(year)` — 24.12 od 2025; dni robocze harmonogramu, prognozy i arkusz `Dni_wolne` (NETWORKDAYS) w eksporcie Excel liczą Wigilię jako wolną
- test: `test/wigilia-dzien-wolny.test.mjs` (3 listy + zgodność dni wolnych 2020–2040), `test/milestone-zaleznosci.test.mjs` — 23.12.2026 → pierwszy dzień roboczy 28.12

### słownik
- dodano `HolidaysService.fixedHolidaysForYear` (`fixed-holidays-for-year`) i `fixedHolidaysForYear (frontend)` (`fixed-holidays-for-year-frontend`)

### wytyczne
- `back-stala` `POLISH_FIXED_HOLIDAYS` — święto obowiązujące od danego roku dostaje `fromYear`; czytaj listę przez `fixedHolidaysForYear(year)`, nigdy wprost, inaczej wcześniejsze lata dostaną dzień wolny wstecz
- listy świąt są trzy i muszą być zgodne: `back-funkcja` `HolidaysService.holidayKeys()`, `ui-funkcja` `holidayNames()` (`leaves/polishHolidays.js`), `ui-funkcja` `polishHolidaysSet()` (`harmonogramCzas.js`) — zmiana w jednej = zmiana w pozostałych, pilnuje `test/wigilia-dzien-wolny.test.mjs` (sekcja 4)

## 2026-11-11 — fix(bezpieczenstwo): globalny guard JWT, koniec samorejestracji, ścieżki plików tylko w uploads, allowlista pól PATCH wymagań i propozycji (v2026.11.11.0809)

### architektura / API
- dodano `back-guard` `JwtAuthGuard` jako globalny `APP_GUARD` (`global-jwt-guard`) — każda trasa wymaga JWT, wyjątki tylko przez `back-guard` `@Public()`; dotąd bez logowania działały całe moduły `documents`, `ai`, `schematics`, `hardware` (m.in. `DELETE /documents/reset/all`, `POST /ai/chat`)
- `@Public()`: `GET /`, `GET /health`, `POST /auth/login`, `GET /onedrive/callback`, `GET /onedrive/content/:nodeId` (własna weryfikacja tokenu), `GET /leave-requests/decision-link|withdrawal-link`, `GET /schematics/file/:fileName`, `GET /documents/download/:id[/:filename]`
- `back-endpoint` `GET /schematics/file/:fileName` — wydaje tylko pliki zarejestrowane jako `SchematicDocument.fileUrl` albo `MarkerAttachment.fileUrl` (`schematics-get-file`)
- usunięto `back-endpoint` `POST /auth/register` i `back-dto` `RegisterDto` — konta zakłada ADMIN przez `POST /users`; formularz rejestracji zniknął z `ui-widok` `LoginPage`
- `back-funkcja` `uploadPath` — ścieżka absolutna spoza `UPLOADS_ROOT` = 400; stare absolutne `/usr/src/app/uploads/...` mapowane przez `back-stala` `LEGACY_UPLOADS_ROOTS`; usunięto lokalne obejścia `resolveUploadPath` (wymagania, materiały); obraz propozycji zapisuje sam `fileName` i czyta przez `uploadPath`
- `back-endpoint` `PATCH /material-requirements/:id` zapisuje do kolumn tylko `back-stala` `MAT_REQ_PATCH_FIELDS`; `PATCH /material-requirements/proposals/:id` tylko `back-stala` `PROPOSAL_PATCH_FIELDS` (`back-funkcja` `pickPatchFields`); `dataSheetUrl`/`complianceUrl` z body walidowane przez `back-funkcja` `assertUploadRef`
- frontend: `GET /ai/config` (AIChatSidebar) i `GET /ai/versions/:nodeId` (DashboardPage) wysyłają nagłówek JWT

### słownik
- dodano `IS_PUBLIC_KEY`, `Public`, `JwtAuthGuard`, `global-jwt-guard`, `auth-login-endpoint`, `schematics-get-file`, `LEGACY_UPLOADS_ROOTS`, `assertUploadRef`, `pickPatchFields`, `MAT_REQ_PATCH_FIELDS`, `PROPOSAL_PATCH_FIELDS`, `mat-req-patch-allowlist`, `proposal-patch-allowlist`, `LoginPage`
- usunięto `resolveUploadPath` (`resolve-upload-path`) i `MaterialsService.resolveUploadPath` (`materials-resolve-upload-path`)

### wytyczne
- `back-guard` `@Public()` — nowa trasa jest domyślnie za JWT; `@Public()` tylko gdy klient z definicji nie ma nagłówka (redirect OAuth, link z maila, plik w `<img>`/`<video>`/react-pdf) i trasa sama ogranicza, co wydaje
- `back-funkcja` `uploadPath` — każdy odczyt/zapis/usunięcie pliku po wartości z bazy albo z URL-a idzie przez `uploadPath`; nigdy `fs.*(rekord.pole)` wprost
- `back-funkcja` `pickPatchFields` — PATCH z `@Body() body: any` nie może robić `data: { ...body }`; lista dozwolonych kolumn jawnie, ścieżki plików tylko z uploadu, wartości ofertowe tylko przez pola objęte `assertOfferEditable`
- frontend: wrapper `fetch` w `App.jsx` wylogowuje na każde 401 — każde wywołanie API poza trasami `@Public()` musi mieć nagłówek `Authorization`

## 2026-11-10 — feat(waluta): waluta zamówienia PLN/EUR i zakup w walucie obcej przeliczany kursem NBP (v2026.11.10.2133)

### schema.prisma
- dodano pole `schema-pole` `ProcessNode.currency` (String, domyślnie `PLN`) — waluta całego zamówienia; pole globalne, nie wersji (poza `cloneVersionData`)
- dodano pola `schema-pole` `LeafActual.currency`, `unitCostOriginal`, `exchangeRate`, `rateDate` — oryginał zakupu w walucie faktury i kurs, po którym wszedł do sum; migracja `20261110220000_order_currency`

### architektura / API
- dodano `back-endpoint` `GET /process-tree/:id/currency` i `PATCH /process-tree/:id/currency` {currency: PLN | EUR} — znacznik w zakładce „Informacje o zamówieniu”, kwot nie przelicza
- dodano `back-endpoint` `GET /exchange-rates/cross?from&to&date` — kurs NBP (tabela A) z dnia roboczego przed datą, kurs krzyżowy przez PLN
- `back-endpoint` `POST/PATCH /leaf-actuals` przyjmują `currency`, `unitCostOriginal`, `exchangeRate` (ręczny); `unitCost` liczy serwer w walucie zamówienia
- frontend: symbol waluty w etykietach, nagłówkach kolumn, eksportach PDF i Excel bierze się z `ui-funkcja` `currencySymbol` / `currencyCode` (`utils/currency.js`) zamiast zaszytego „zł” / „PLN”; ceny ofert dostawców przeliczane na walutę zamówienia (`toOrderCurrency`)

### słownik
- dodano `ProcessNode.currency`, `LeafActual.currency/unitCostOriginal/exchangeRate/rateDate`, `fetchNbpRateBefore`, `getCrossRate`, `currencyFields`, `ORDER_CURRENCIES`, endpointy waluty, moduł `utils/currency.js`, `CurrencyPill`, `useRatePreview`, `ConvertedNote`

### wytyczne
- `schema-pole` `LeafActual.unitCost` — zawsze w walucie zamówienia; oryginał faktury w `unitCostOriginal` + `currency`, kurs w `exchangeRate` (`rateDate` NULL = kurs ręczny)
- `schema-pole` `ProcessNode.currency` — zmiana waluty nie przelicza kwot; wszystkie wpisy zamówienia uznaje się za wpisane w wybranej walucie
- `ui-funkcja` `currencySymbol` — nowa kwota w UI/eksporcie zamówienia dostaje symbol z `utils/currency.js`, nigdy zaszyte „zł” / „PLN” (wyjątek: globalny katalog materiałów i QuickQuote, które są w PLN)

## 2026-11-10 — feat(realizacja): odpowiedź w czacie spod pytania Q&A widoczna pod tym pytaniem (v2026.11.10.0957)

### schema.prisma
- dodano pole `schema-pole` `Comment.qaId` (String?) — id pary z `WbsNode.qa`, na którą odpowiada wiadomość czatu; migracja `20261110090000_comment_qa_id`

### architektura / API
- `back-endpoint` `POST /comments/order/:orderId` przyjmuje `qaId` (zapisywane tylko przy `wbsNodeId`)
- `ui-funkcja` `wyslij` (`useWatekRealizacji`) ma parametr `qaId`; `zbudujWatek` dokleja takie wiadomości do wpisu Q&A (`odpowiedziCzat`) zamiast osobnego wpisu czatu

### słownik
- dodano `Comment.qaId`, `odpowiedziQa`, sekcję odpowiedzi czatu pod wpisem Q&A

### wytyczne
- `schema-pole` `Comment.qaId` — wiadomość z `qaId` nie jest osobnym wpisem czatu w wątku Realizacji; pokazuje się pod pytaniem, które podbija w sortowaniu

## 2026-11-09 — feat(poczta): przypisanie domeny poczty do zamówień przeniesione do Poczty SMTP

### architektura / API
- dodano `back-endpoint` `GET /mail-domains/orders` i `PATCH /mail-domains/orders/:orderId` {mailDomainId} (tylko ADMIN) — tabela zamówień z domeną i zespołem w `ui-sekcja` `OrderMailDomainsPanel` na stronie System → Poczta SMTP
- usunięto `back-endpoint` `GET /mail-domains/:id/coverage` — brakujące skrzynki liczy teraz `GET /mail-domains/orders`
- usunięto pole `back-dto` `UpsertOrderRequirementsDto.mailDomainId` i pasek domeny z `ui-sekcja` `RequirementsTab`; Zespół zamówienia zostaje w Informacjach o zamówieniu

### słownik
- dodano `OrderMailDomainsPanel`, `assign`, `GET /mail-domains/orders`, `PATCH /mail-domains/orders/:orderId`, `MailboxesService.listOrderDomains`, `MailboxesService.setOrderDomain`
- usunięto `MailboxesService.coverage`, `GET /mail-domains/:id/coverage`, `UpsertOrderRequirementsDto.mailDomainId`, `mailDomains`, `mailCoverage`, `requirements-mail-domain-bar`

### wytyczne
- `schema-pole` `OrderRequirements.mailDomainId` — ustawia wyłącznie ADMIN w Poczcie SMTP, zapis zawsze w wierszu baseline (`versionId = null`)

## 2026-11-08 — feat(uzytkownicy): tabela ubrań roboczych z rozmiarówką, nowymi pozycjami i eksportem Excel; prognoza realizacji liczona z planu budżetu (v2026.11.08.1842)

### schema.prisma
- dodano model `schema-model` `UserWorkwear` (`item`, `sizeScale`, `size`, unikalne `userId` + `item`) oraz relację `schema-relacja` `User.workwear` — rozmiary ubrań roboczych pracowników; migracja `20261108180000_user_workwear`
- dodano model `schema-model` `WorkwearItem` (`name` unikalne) — pozycje ubrania dodane przez użytkownika; migracja `20261108190000_workwear_items`

### architektura / API
- dodano `back-modul` `WorkwearModule` (tylko ADMIN), `back-endpoint` `GET /workwear/overview`, `POST /workwear/items` {name} i `PUT /workwear/users/:userId/items/:item` {sizeScale, size}
- dodano `ui-widok` `WorkwearPage` pod `/ubrania-robocze`, pozycja „Ubrania robocze" w menu Użytkownicy, kafel na tablecie, dodawanie pozycji w modalu, eksport Excel przez `ExportChoiceModal` (pobranie lub mail)

### słownik
- dodano wpisy `WorkwearPage`, `NewWorkwearItemModal`, `buildWorkwearExcel`, `WorkwearItem`, kafel i widok tabletowy, `WorkwearModule`, `WorkwearController`, `WorkwearService`, `WORKWEAR_ITEMS`, `WORKWEAR_SCALES`, `UserWorkwear` i pola

### wytyczne
- `back-stala` `WORKWEAR_ITEMS` + `schema-model` `WorkwearItem` — razem tworzą listę pozycji; kolumny tabeli i eksportu idą z odpowiedzi `GET /workwear/overview`
- `schema-pole` `UserWorkwear.size` — zmiana `sizeScale` zeruje rozmiar, bo wartość musi należeć do wybranej rozmiarówki

## 2026-11-07 — feat(realizacja): załączniki w mailach wątku — Ctrl+V zrzutu ekranu, przeciąganie i „+ Załącznik”, obrazki w treści maila, zapis obrazków i plików z odpowiedzi klienta (v2026.11.07.2245)

### schema.prisma
- dodano pole `schema-pole` `attachments String?` w `WatekMail` i `WatekMailReply` — JSON [{ fileName, name, mime, size }], pliki w uploads/watek-mail; migracja `20261107230000_watek_mail_attachments`

### architektura / API
- `back-endpoint` `POST /watek-mail/order/:processNodeId/zalaczniki` (jeden plik ≤ 15 MB, bez wykonywalnych) i `GET /watek-mail/zalaczniki/:fileName?name=` (za JWT)
- `back-endpoint` `POST /watek-mail/send` przyjmuje `attachments` — obrazki idą w treści maila (CID pod tekstem), reszta jako zwykłe załączniki
- odbiór odpowiedzi zapisuje załączniki i obrazki z treści; pomija obrazki osadzone < 20 KB (logo, ikonki stopki) i pliki wykonywalne
- frontend: w formularzu maila Ctrl+V, przeciąganie i „+ Załącznik” z miniaturami i usuwaniem; w rozmowie miniatury obrazków (klik = pełny rozmiar) i pliki do pobrania

### słownik
- dodano `watek-mail-attachments`, `watek-mail-reply-attachments`, `watek-mail-zal-*`, `post-watek-mail-zalacznik`, `get-watek-mail-zalacznik`, `watek-mail-send-zalaczniki`, `watek-mail-replies-zalaczniki`, `zalaczniki-maila`, `mail-form-zalaczniki`

### wytyczne
- `schema-pole` `WatekMailReply.attachments` — małe obrazki osadzone w treści (< 20 KB) to zwykle logo ze stopki i są pomijane; zrzut ekranu jest większy

## 2026-11-07 — feat(realizacja): maile w wątku jako rozmowy — odpowiedź wcięta pod pierwotnym mailem, osobne rozmowy, treść bez podpisu, formularz nowego maila po rozwinięciu (v2026.11.07.2227)

### architektura / API
- `back-endpoint` `GET /watek-mail/order/:processNodeId` zwraca `replyToReplyId` (mail wysłany jako odpowiedź na odpowiedź klienta) — front składa z tego rozmowy
- `ui-funkcja` rozmowy w `zbudujWatek`: jeden wpis „mail” na rozmowę (pierwszy mail na górze, pod nim odpowiedzi i kolejne maile po czasie, wcięte); nagłówek „odebrano odpowiedź (n)” / „czeka na odpowiedź”, „odpowiedz mailem” odpowiada na ostatnią odpowiedź
- `back-funkcja` / `ui-funkcja` `bezPodpisu` — z odpowiedzi wycinany podpis (formuły pożegnalne PL/EN/DE, „-- ”, „Sent from…”, końcowy blok kontaktowy); przy nowych odpowiedziach już przy imporcie, istniejące na froncie; „cały mail” pokazuje oryginał
- odpowiedzi w rozmowie bez pól adresatów i tematu — tylko kto, kiedy i treść (pełne dane pod „cały mail”); pierwszy mail rozmowy pokazuje tylko datę wysłania (Od/Do/DW w podpowiedzi po najechaniu); w Q&A usunięte pole „Źródło”
- `ui-przycisk` `NowyMail` — formularz zwinięty do „+ Nowy mail”, po wysyłce / Anuluj zwija się

### słownik
- dodano `watek-mail-rozmowy`, `watek-bez-podpisu`, `mail-bez-podpisu`, `realizacja-rozmowa-maila`
- usunięto `watek-mail-po-komentarzu`, `watek-mail-info`

## 2026-11-07 — feat(realizacja): jeden czytelny układ każdego wpisu wątku — rodzaj, gałąź, status, temat, szczegóły (właściciel, termin), treść; Zadanie na szaro (v2026.11.07.2211)

### architektura / API
- `ui-funkcja` `ukladWpisu` + `ui-sekcja` blok wpisu: nagłówek „rodzaj · gałąź › pozycja · status · kiedy”, pod nim temat (tytuł zadania, opis blokera, pytanie, temat maila), szczegóły „etykieta: wartość” (Odpowiedzialny / Właściciel / Autor, Termin, Rodzaj, Wpływ, Od/Do) i treść (opis zadania, notatka, odpowiedź, wiadomość); lewa kreska w kolorze rodzaju
- `ui-hook` `useWatekRealizacji` odświeża wątek sam (push o zamówieniu, powrót do karty, co 60 s); „sprawdź pocztę” zawsze odświeża — odpowiedź zaimportowana przez cron nie pojawiała się bez przeładowania
- mail korzysta z tego samego bloku (usunięty osobny `realizacja-mail-uklad`); rodzaj „Zadanie” szary

### słownik
- dodano `realizacja-uklad-wpisu`, `realizacja-wpis-blok`, `watek-auto-odswiez`
- usunięto `realizacja-mail-uklad`

## 2026-11-07 — feat(realizacja): mail w wątku w układzie poczty — temat, Od, Do/DW, data, treść pod spodem (v2026.11.07.2203)

### architektura / API
- `ui-sekcja` wpis „Mail” w wątku: ramka z tematem, Od, Do (DW), datą wysłania/odebrania i jaśniejszą treścią pod spodem; status „wysłany”/„odebrany” jako pill zamiast emoji (nie renderowały się); „cały mail” podmienia treść w ramce

### słownik
- dodano `watek-mail-info`, `realizacja-mail-uklad`, `realizacja-data-pelna`

## 2026-11-07 — feat(realizacja): wątek gałęzi / pozycji / milestone'a — wszystkie rodzaje w filtrach nagłówka, formularz nowego wpisu wybranego rodzaju na dole (v2026.11.07.2126)

### architektura / API
- `ui-sekcja` `WatekKarta` — jedna karta wątku dla Kokpitu, pozycji i milestone'a: chipy wszystkich rodzajów (też w pustym wątku), pod listą `ui-formularz` `NowyWpis` rodzaju z filtra (czat, bloker, pytanie Q&A, zadanie, mail, zakup, podpowiedź dla odbiorów); usunięte rozrzucone „+ Zadanie” w nagłówku, „+ Bloker”, „+ Mail”
- `ui-funkcja` `dodajQa` — nowe pytanie Q&A z wątku (`PATCH /wbs-nodes/:id { qa }`)
- `ui-propsy` `PurchaseDrawer.addSignal` — filtr „Zakupy” w wątku pozycji otwiera formularz wpisu w szufladzie zakupów
- wpisy wątku pozycji i milestone'a rozwijają się do edycji jak w Kokpicie

### słownik
- dodano `realizacja-watek-karta`, `realizacja-nowy-wpis`, `realizacja-nowe-pytanie`, `realizacja-dodaj-qa`, `realizacja-sygnal-zakupu`, `purchase-drawer-add-signal`
- usunięto `realizacja-nowy-bloker`, `realizacja-dodaj-zadanie`

## 2026-11-07 — feat(realizacja): maile z wątku gałęzi / pozycji — wybór adresatów, wysyłka ze skrzynki firmowej, odbiór odpowiedzi i import do wątku (v2026.11.07.2042)

### schema.prisma
- dodano model `schema-model` `WatekMail` (`watek_mails`) — mail z wątku Realizacji: `key` (IGW-…), `messageId`, `wbsNodeId` węzła wątku, adresaci, `body`, `commentId` wpisu MAIL_OUT, `inReplyTo`
- dodano model `schema-model` `WatekMailReply` (`watek_mail_replies`) — odpowiedź z INBOX, pełna treść `text`, `commentId` wpisu MAIL_IN
- dodano pola `schema-pole` `UserMailbox.watekImapLastUid` / `watekImapUidValidity` — osobny kursor IMAP dla maili wątków (niezależny od Q&A)
- migracja `20261107120000_watek_mail`

### architektura / API
- nowy `back-modul` `WatekMailModule` (osobno od `QaMailModule`): `GET /watek-mail/order/:id/context?wbsNodeId=` (nadawca, adresaci klient + zespół, domyślny temat), `GET /watek-mail/order/:id` (maile z odpowiedziami), `POST /watek-mail/send`, `POST /watek-mail/check`
- cron co 5 min (`WATEK_MAIL_REPLY_CRON=false` wyłącza — ustawione w `docker-compose.override.yml` na dev); odpowiedź dopasowana po In-Reply-To/References albo `[IGW-…]` w temacie trafia do wątku jako `Comment` typu `MAIL_IN` (bez cytatu i stopki) + powiadomienie zespołu
- `back-funkcja` `MailboxesService.sendFromMailbox` przyjmuje `inReplyTo` / `references` („odpowiedz mailem” w tym samym wątku poczty)
- frontend: `MailWatku.jsx` (`MailForm`, `NowyMail`, `MailCtx`) — „+ Mail” i „sprawdź pocztę” pod wątkiem Kokpitu gałęzi, pozycji i milestone'a; rodzaj wpisu „Mail” z tematem, „cały mail” i „odpowiedz mailem”

### słownik
- dodano `watek-mail*`, `watek-mail-reply*`, `user-mailbox-watek-*`, `process-node-watek-mails`, `temat-bez-klucza`, `mail-ctx`, `mail-form`, `nowy-mail`, `realizacja-mail-ctx`, `realizacja-kokpit-mail`, `realizacja-wpis-mail`, `watek-mail-po-komentarzu`, endpointy `get-/post-watek-mail-*`

### wytyczne
- `schema-model` `WatekMail` — klucz w temacie ma prefiks `IGW-` (Q&A: `IGN-`), a odbiór ma własny kursor `UserMailbox.watekImapLastUid`; nie łączyć kursorów, bo jeden odbiornik przesuwałby UID drugiemu
- `schema-pole` `Comment.type` — `MAIL_OUT` / `MAIL_IN` = wpisy maila w czacie gałęzi; autor MAIL_IN w bazie to nadawca oryginału, prawdziwy nadawca jest w `WatekMailReply`

## 2026-11-07 — feat(realizacja): pytanie Q&A w powiadomieniu o odpowiedzi, pełna nazwa rodzaju i osoba w nagłówku wpisu wątku, układ kolumn szuflady zakupów

### architektura / API
- `back-endpoint` `POST /comments/order/:orderId` przyjmuje opcjonalne `qaQuestion` (nie zapisywane w bazie) — powiadomienie (push + `Notification`) dostaje tytuł „odpowiedź na pytanie” i treść `❓ pytanie ↳ odpowiedź`
- `ui-funkcja` `wyslij` (`useWatekRealizacji`) — piąty parametr `qaQuestion`; odpowiedź z rozwiniętego wpisu Q&A przekazuje treść pytania

### słownik
- dodano `comment-push-qa-question`, `realizacja-wpis-rodzaj`, `realization-new-drawer-cols`

## 2026-11-06 — feat(realizacja): bloker jako zadanie, zadania w Realizacji, czat i bloker w Kokpicie, dwie kolumny bez panelu blokerów, Kokpit domyślnym widokiem (v2026.11.06.1244)

### schema.prisma
- dodano pole `schema-pole` `constraintId String? @unique` w modelu `UserTask` (relacja `schema-relacja` `UserTask.constraint` ↔ `Constraint.task`, onDelete SetNull) — zadanie blokera; migracja `20261106120000_user_task_constraint`

### architektura / API
- `back-serwis` `ConstraintsService.create` tworzy zadanie blokera („Bloker: …”, odpowiedzialny = właściciel blokera albo autor, termin = `dueAt`); `update` przenosi status/tytuł/opis/termin/właściciela na zadanie; `remove` usuwa zadanie
- `back-serwis` `UserTasksService.update` i sync MS To Do: zamknięcie zadania blokera (DONE/CANCELLED) zamyka bloker, ponowne otwarcie go otwiera (`syncConstraintFromTask`)
- `ui-hook` `useWatekRealizacji` pobiera zadania z `GET /my-tasks/project/:id` (było `/user-tasks/...` — 404, zadania nigdy nie dochodziły)
- Kokpit: pole czatu gałęzi, formularz blokera gałęzi, „+ Zadanie” (TaskModal) w wątkach; Kokpit domyślnym widokiem Realizacji
- Kokpit / Pozycja / Milestone: układ dwóch kolumn (wątek · szczegóły), bez panelu blokerów — blokery w wątku (filtr Blokery sortuje po terminie i wpływie), „+ Bloker” pod wątkiem; nagłówek wpisu: status · gałąź › pozycja · termin · osoba; Q&A jako akapity P/O; chipy liczą tylko aktywne wpisy

### słownik
- dodano `realizacja-kokpit-czat`, `realizacja-kokpit-bloker`, `realizacja-zadanie-ctx`, `realizacja-zadanie-modal`, `realizacja-dodaj-zadanie`, `realizacja-wpis-aktywny`, `realizacja-status-wpisu`, `realizacja-wpis-naglowek`, `realizacja-nowy-bloker`, `realizacja-qa-akapity`, `watek-zadanie-blokera`, `user-task-constraint-id`, `constraint-task`, `user-tasks-sync-constraint`, `user-tasks-update-for-constraint`, `user-tasks-delete-for-constraint`, `constraints-create-task`, `constraints-update-task`
- zmieniono `realizacja-trzy-kolumny` → `realizacja-dwie-kolumny` (`DwieKolumny`)

### wytyczne
- `schema-pole` `UserTask.constraintId` — zadanie blokera nie jest osobnym wpisem wątku Realizacji; status synchronizuje się w obie strony, bez pętli (zapis tylko gdy stan się różni)
- `back-serwis` `ConstraintsService` — błąd tworzenia/aktualizacji zadania nie cofa operacji na blokerze (tylko log)

## 2026-11-05 — feat(mail): eksport strategii tylko do zespołu — odbiorcy z Ignite, bez kopii na OneDrive, podpowiedzi PM z użytkowników (v2026.11.05.2224)

### architektura / API
- zmieniono `back-endpoint` `GET /mail/recipients/:nodeId` — nowy opcjonalny query `scope=team`: zwraca wyłącznie aktywnych użytkowników Ignite (bez kontaktów klienta, lokalizacji i firmy)
- zmieniono `back-endpoint` `POST /mail/send-export` — opcjonalne pole `scope=team`: 400, gdy którykolwiek adres Do/DW jest spoza aktywnych użytkowników
- zmieniono `back-serwis` `UsersService` (wyszukiwanie użytkowników) — bez limitu 50 wyników

### wytyczne
- `ui-propsy` `ExportChoiceModal.recipientScope='team'` + `mailArchive={false}` — dokumenty wewnętrzne (strategia/zadania/Q&A) nie mogą wyjść do klienta i nie trafiają do teczki OneDrive przy wysyłce mailem

## 2026-11-05 — feat(realizacja): Kokpit — najbliższe milestone'y z baseline, prognozą i poślizgiem, kolizje z milestone'em + „Ustaw bloker”, sygnał ◆ w drzewie (M4)

### schema.prisma
- `schema-pole` `Constraint.sourceType` — nowa wartość `MILESTONE` (bez migracji, String): bloker z kolizji pozycji z milestone'em, `sourceId` = `msId:pozycjaId`

### architektura / API
- dodano `back-endpoint` `GET /wbs-nodes/milestones/baseline/:nodeId` → `{ acceptedVersionId, acceptedAt, items: { [id]: { ganttStart, ganttEnd, root } } }` — daty milestone'ów zaakceptowanej wersji; ponieważ Realizacja pracuje NA tej wersji, daty przesunięte po akceptacji odtwarzane są z pierwszego wpisu AuditLog `WbsNode.ganttDates` (stan „przed”)
- `back-serwis` `ConstraintsService` — `SOURCE_TYPES` + `MILESTONE`
- `ui-sekcja` `Harmonogram` — milestone zapisuje się zawsze zbiorczo (`gantt-dates/batch`), także bez zależnych, żeby każda zmiana jego terminu trafiła do AuditLog; cień prognozy (przerywany romb +N dni z blokerów, podpis „prognoza +N d.”), zagrożony milestone na czerwono
- `ui-sekcja` Kokpit `RealizacjaPanel` — karta „Najbliższe milestone'y” (plan, baseline, prognoza = plan + największy `impactDays` otwartych blokerów na milestonie w dniach roboczych, poślizg prognozy względem baseline), karta „Kolizje z milestone'em” (pozycje startujące przed pierwszym dozwolonym dniem, „w toku”, „Ustaw bloker” → bloker TECH na pozycji, termin = pierwszy dozwolony dzień, wpływ = dni za wcześnie); kafel Blokery liczy kolizje z milestone'em
- `ui-funkcja` `sygnalyWezlow` — sygnały `ms` (zagrożony milestone: prognoza, poślizg albo kolizja) i `kms` (kolizja bez blokera); `ui-panel` `SidebarBranchTree` — znacznik ◆ przy gałęzi i ◆K przy pozycji, filtr „sygnały” je uwzględnia

### słownik
- dodano `wbs-nodes-milestones-baseline`, `wbs-milestones-baseline-service`, `realizacja-najblizsze-milestony`, `realizacja-kolizje-milestone`, `realizacja-ms-baseline`, `realizacja-ms-analiza`, `realizacja-bloker-kolizji-ms`, `harmonogram-cien-prognozy`, `sygnaly-wezlow-ms`, `sidebar-branch-tree-ms`

### wytyczne
- `schema-pole` `WbsNode.ganttStart/ganttEnd` milestone'a — zmieniać przez `PATCH /wbs-nodes/gantt-dates/batch`; zmiana przez `PATCH /wbs-nodes/:id` (np. kolumny od/do w tabeli WBS) nie zostawia śladu w AuditLog i po akceptacji nadpisuje baseline bez możliwości odtworzenia
- `schema-pole` `Constraint.impactDays` na milestonie — nie zmienia planu, tylko prognozę (największy wpływ z otwartych blokerów, dni robocze)

## 2026-11-05 — feat(harmonogram): milestone ogranicza zależnych — „nie wcześniej niż”, przesuwanie z zachowaniem odstępu, zapis zbiorczy dat (M3)

### architektura / API
- dodano `back-endpoint` `PATCH /wbs-nodes/gantt-dates/batch` `{ items: [{ id, ganttStart, ganttEnd }] }` — wszystko albo nic (transakcja), jeden wpis `AuditLog` (`entity` = `WbsNode.ganttDates`, `entityId` = zamówienie, `diff.items` z datami przed/po); 400 dla pustej listy, złej daty, końca przed startem i węzłów z różnych wersji, 404 dla nieistniejących
- `ui-funkcja` `harmonogramCzas.js` — czyste funkcje `zaleznyOdMilestone`, `zalezniMilestone`, `pierwszyDozwolonyDzien`, `przesunZaleznych` (+ `roznicaDniRoboczych`, `przesunORobocze`, `splaszczDrzewo`), test `test/milestone-zaleznosci.test.mjs`
- `ui-funkcja` `buildTasksFromTree` — domyślny start zależnego = max(start projektu, pierwszy dzień roboczy po końcu milestone'a); zapisane daty bez zmian
- `ui-sekcja` `Harmonogram` — przeciągnięcie / daty z pól przed milestone dociągają start do pierwszego dozwolonego dnia (komunikat `hg-info`); przesunięcie milestone'a przesuwa zależnych o tyle samo dni roboczych w obie strony z podglądem na żywo i zapisem zbiorczym; pozycja startująca przed swoim milestone'em = kolizja (czerwony pasek / romb, legenda)
- `ui-sekcja` `RealizacjaPanel` — reguły liczone na całym zamówieniu; pozycje z `execStatus` IN_PROGRESS / DONE / HANDED_OVER / INVOICED się nie ruszają (kolizja na czerwono)

### słownik
- dodano `wbs-nodes-gantt-dates-batch`, `wbs-gantt-dates-batch-service`, `realization-save-plan-dates-batch`, `splaszcz-drzewo`, `zalezny-od-milestone`, `zalezni-milestone`, `pierwszy-dozwolony-dzien`, `roznica-dni-roboczych`, `przesun-o-robocze`, `przesun-zaleznych`, `build-tasks-ms-regula`, `harmonogram-ms-propsy`, `harmonogram-min-od`, `harmonogram-zapisz`, `harmonogram-podglad-zaleznych`, `harmonogram-planowanie-ms`, `harmonogram-planowanie-batch`, `handle-gantt-dates-batch`, `realizacja-ms-reguly`, `realizacja-nieruchome-exec`

### wytyczne
- `ui-funkcja` `zaleznyOdMilestone` — zależni = rodzeństwo ZA milestone'em wg `WbsNode.sortOrder` z całymi poddrzewami; następny milestone zamyka zakres i sam zależy od poprzedniego. Zmiana `sortOrder` zmienia więc zależności
- `back-endpoint` `PATCH /wbs-nodes/gantt-dates/batch` — każde przesunięcie kilku pasków naraz (milestone + zależni) idzie tym endpointem, nie seriami `PATCH /wbs-nodes/:id`
- przesunięcie milestone'a = wariant „zachowaj odstęp” (decyzja użytkownika); w Realizacji rozpoczętych / wykonanych / odebranych robót nie ruszamy — konflikt zostaje widoczny

## 2026-11-05 — feat(harmonogram): milestone jako romb na Harmonogramie, w wierszu gałęzi Realizacji i w eksportach (M2)

### architektura / API
- `ui-funkcja` `buildTasksFromTree` — milestone jest zadaniem typu `milestone`: zapisane okno `ganttStart..ganttEnd` albo 1 dzień od domyślnego startu; nie zmienia ilości pozycji (`_canUpdateDuration` = false). `ganttDatesByNode` daje więc milestone'om `planOd/planDo` także w Realizacji
- `ui-sekcja` `Harmonogram` — fioletowy romb na terminie (ostatni dzień okna) + przerywane okno, gdy milestone trwa kilka dni; przeciąganie rombu przesuwa całość, krawędzie okna je zmieniają (1-dniowy romb bez rozciągania); legenda; klik po przeciągnięciu nie przenosi już startu (`poDragu`)
- `ui-sekcja` `RealizacjaPanel` — milestone'y gałęzi w wierszu gałęzi Harmonogramu (romb + nazwa) i Macierzy (chip); klik → szczegóły milestone'a (wątek z @wzmiankami, termin, status, Q&A, blokery); sygnały i wątek gałęzi obejmują jej milestone'y
- eksport Harmonogramu: Excel — wiersz `◆ nazwa`, dni „—”, okno na osi fioletowe (`FILL_MILESTONE`), cash flow pomija milestone'y jak dotąd; PDF — romb z oknem zamiast paska, dni „—”

### słownik
- dodano `is-milestone-type`, `harmonogram-przesun-milestone`, `harmonogram-rysuj-milestone`, `harmonogram-milestony-galezi`, `realizacja-milestony`, `realizacja-milestony-chipy`, `realizacja-szczegoly-milestone`

### wytyczne
- `ui-funkcja` `przesunMilestone` — termin milestone'a jest kalendarzowy: okno jedzie o tyle dni kalendarzowych, ile przeciągnięto; tylko 1-dniowy romb dociąga do dnia roboczego

## 2026-11-05 — feat(wbs): typ węzła milestone — niekosztowy, bez dzieci, daty od/do w tabeli WBS

### architektura / API
- `schema-pole` `WbsNode.type` — nowa wartość `milestone` (bez migracji: kolumna String). Milestone jest niekosztowy (`NON_COST_NODE_TYPES` = group, milestone): zero w wycenie, budżecie, ofercie, eksportach i materiałach; daty w `ganttStart/ganttEnd` (koniec wyłączny)
- `back-endpoint` `POST /wbs-nodes`, `PATCH /wbs-nodes/:id`, `POST /wbs-nodes/unified/:nodeId` — 400, gdy pod milestone'em powstaje/trafia węzeł, gdy milestone ma dzieci albo stoi na najwyższym poziomie (`assertMilestoneTree`, `wbs-create-milestone-guard`, `wbs-update-milestone-guard`)
- `ui-tabela` `WBSHybridTable` — typ „◆ Milestone” (wyłączony dla węzła z dziećmi); wiersz milestone'a zamiast ilości i jednostki ma daty od/do, bez „+ dziecko” i wklejania
- `ui-funkcja` `axisStatusCodeOf` — milestone nie wchodzi do sumy statusów gałęzi
- `ui-funkcja` `buildBranchIndex` — milestone nie jest gałęzią; osobna lista `milestones` z `branchId`
- typ milestone ukryty w selekcie typu tabeli Budżet i w katalogu materiałów

### słownik
- dodano `milestone-type`, `is-milestone-node`, `milestone-type-back`, `is-milestone-type-back`, `milestone-shape-errors`, `assert-milestone-tree`, `wbs-create-milestone-guard`, `wbs-update-milestone-guard`, `wbs-type-milestone`, `wbs-milestone-dates`, `realization-branch-milestones`, `data-lokalna-iso`, `zakres-dni-do-gantt`
- dodano (M0, refaktor) `non-cost-node-types`, `is-cost-node`, `non-cost-node-types-back`, `is-cost-node-back`

### wytyczne
- `ui-funkcja` `isCostNode` / `back-funkcja` `isCostNode` — „czy to pozycja kosztowa” sprawdzamy wyłącznie tym helperem, nie `type === 'group'`; jawne `group` tylko tam, gdzie chodzi o pakiet (mnożnik ilości). Listy front/backend pilnuje `test/typy-lustro.test.mjs`
- `schema-pole` `WbsNode.type` = `milestone` — zawsze węzeł bez dzieci, dziecko gałęzi; milestone pod przedmiotem projektu = milestone całego przedmiotu

## 2026-11-05 — feat(harmonogram): jeden Harmonogram zamiast Gantta i Lookahead — wygląd Lookahead, zakresy 14 dni / miesiąc / całość, dni wolne, edycja dat, eksporty

### architektura / API
- dodano `ui-sekcja` `Harmonogram` (`components/shared/harmonogram/Harmonogram.jsx`) — wspólny widok robót dla Planowania i Realizacji, zbudowany na Lookahead (ten sam wygląd: pasek nawigacji, nagłówki dni, paski, romby dostaw, chipy gotowości, legenda). Nowe: zakres osi 14 dni / Miesiąc / Całość, tło dni wolnych (weekendy + polskie święta), przerwy w pasku na dni wolne, linia „dziś”, markery startu/końca projektu, przełącznik „praca w dni wolne” per gałąź, edycja dat z pól przy nazwie, rok przy datach spoza bieżącego roku, oś rozciągnięta do pełnej szerokości
- przesunięcie paska zachowuje liczbę dni roboczych (zasada dawnego Gantta) także w Realizacji; rozciągnięcie zmienia jedną krawędź
- dodano `ui-sekcja` `HarmonogramPlanowanie` — zastępuje `GanttSection` w sekcji „Harmonogram” Planowania; Start/Koniec projektu, zmiana Startu przesuwa zapisane paski; rozciągnięcie paska pracy w dniach nadal zmienia ilość pozycji (`handleGanttDurationChange`); eksport Excel (`appendGanttSheet`) i PDF dostają dane z `getExcelData` / `getHtml` w tym samym kształcie co z Gantta
- `ui-sekcja` `RealizacjaPanel` — widok „Lookahead” zastąpiony „Harmonogramem” (zapamiętany widok `lookahead` przechodzi na `harmonogram`); w Realizacji ilość pozycji się nie zmienia (bez `onDurationChange`)
- dodano `ui-funkcja` moduł `harmonogramCzas.js` — logika dat przeniesiona z `GanttSection` (święta, dni robocze, `buildTasksFromTree`, `ganttDatesByNode`, `buildExcelTimeline`); `useRealizationData` importuje stąd
- usunięto `GanttSection.jsx`, zależność `gantt-task-react` i jej nadpisania w `index.css`

### słownik
- dodano `harmonogram`, `harmonogram-dni-robocze`, `harmonogram-przesun`, `harmonogram-przesun-okna`, `harmonogram-praca-w-wolne`, `harmonogram-szerokosc`, `harmonogram-okno`, `harmonogram-drag`, `harmonogram-excel-data`, `harmonogram-html`, `harmonogram-planowanie`, `harmonogram-planowanie-start`, `harmonogram-planowanie-overrides`, `harmonogram-planowanie-przesun-start`, `realizacja-opis-paska`
- zmieniono ścieżkę `gantt-daty-wezlow`, `node-duration-months`, `add-calendar-months`, `is-valid-gantt-date`, `build-excel-timeline` → `harmonogram/harmonogramCzas.js`; skrót `GANTT` → `HARMONOGRAM`
- usunięto `realizacja-lookahead`, `realizacja-lookahead-okno`, `realizacja-lookahead-drag`, `gantt-section`, `gantt-col-branch`, `shift-project-start`, `project-date-inputs`

### wytyczne
- `ui-sekcja` `Harmonogram` — jedyny widok harmonogramu w aplikacji; nowe warstwy (np. milestone'y) dodaje się tutaj, nie w osobnym komponencie
- `ui-sekcja` `Harmonogram` — daty zawsze przez `savePlanDates` → `WbsNode.ganttStart/ganttEnd` (koniec wyłączny); `onDurationChange` (zmiana ilości) podaje tylko Planowanie

## 2026-11-03 — fix(materialy): panel Materiały pokazuje tylko materiał i sprzęt, także managerowi

### architektura / API
- `ui-sekcja` `WbsMaterialsPanel` — `matNodes` filtruje zawsze po `OPEN_LEAF_TYPES` (material, equipment), bez rozróżnienia ról; usunięto prop `userRoles` (podawały go `UnifiedWbsPanel` i `LogistykaMaterialListsTab`). Cofa decyzję z 2026-08-13, kiedy panel dostał praca/usługa/nocleg/paliwo dla managera

### wytyczne
- `ui-sekcja` `WbsMaterialsPanel` — panel to lista TOWARU: tylko liście `material` i `equipment` dla każdej roli. Wpisy wykonania pracy, usług, noclegów i paliwa prowadzi się w Realizacji, nie w Materiałach

## 2026-11-02 — feat(realizacja): Lookahead jako tablica planowania — te same daty co Gantt, przeciąganie i rozciąganie pasków robót

### architektura / API
- `ui-funkcja` `ganttDatesByNode` (GanttSection) — jedno źródło dat robót: zapisane `ganttStart/ganttEnd` albo domyślne daty, które Gantt liczy w locie (start projektu + czas trwania) i których nie zapisuje; wcześniej Lookahead widział tylko ręcznie poprawione paski
- `ui-hook` `useRealizationData` — pobiera `order-requirements` wersji (start projektu), dokłada pozycjom `planOd/planDo`; nowa mutacja `savePlanDates` → `PATCH /wbs-nodes/:id { ganttStart, ganttEnd }`
- `ui-sekcja` `Lookahead` — przeciągnięcie paska przesuwa roboty, krawędź zmienia start/koniec, klik w dzień przenosi start; okno przewijane o tydzień, 14/28 dni, przełącznik „wszystkie roboty”, znaczniki robót poza oknem; widok przemianowany na „Lookahead”
- Kokpit, Tablica i kolizje dostaw czytają `planOd/planDo` zamiast surowych `ganttStart/ganttEnd`

### słownik
- dodano `realizacja-lookahead-okno`, `realizacja-lookahead-drag`, `gantt-daty-wezlow`, `realization-plan-od-do`, `realization-save-plan-dates`

### wytyczne
- `ui-funkcja` `ganttDatesByNode` — każda funkcja pokazująca daty robót poza Gantem liczy je przez tę funkcję, nigdy z samego `WbsNode.ganttStart` (puste dla nieruszonych pasków)
- `schema-pole` `WbsNode.ganttEnd` — koniec wyłączny (dzień po ostatnim dniu robót); `planDo` w realizacji to ostatni dzień (domknięty)
- `ui-sekcja` `Lookahead` — zmiana dat w realizacji nie zmienia ilości pozycji (plan po baseline), w odróżnieniu od rozciągania paska pracy w Gantcie

## 2026-11-02 — feat(realizacja): rejestr blokerów (Constraint), kontrola kolizji dostaw i Lookahead 14 dni z Gantta; wygląd Realizacji jak w mockupie

### schema.prisma
- dodano `schema-model` `Constraint` (tabela `wbs_constraints`, migracja `20261102230000_wbs_constraints`) — bloker na pozycji/gałęzi: `kind`, `title`, `note`, `ownerId`, `dueAt`, `impactDays`, `status` OPEN|CLOSED, `sourceType`/`sourceId` (QA → id pary z `WbsNode.qa`, COLLISION → id wpisu dostawy `LeafActual`), `createdById`, `closedAt`, `closedById`
- dodano `schema-relacja` `ProcessNode.constraints` (Cascade) i `User.ownedConstraints` (`ConstraintOwner`, SetNull)

### architektura / API
- dodano `back-modul` `ConstraintsModule`: `GET /constraints/order/:nodeId` (każdy zalogowany), `POST /constraints/order/:nodeId`, `PATCH /constraints/:id`, `DELETE /constraints/:id` (ADMIN/MANAGER/LOGISTYK); wpisy w AuditLog (entity `Constraint`)
- `ui-zakladka` `RealizacjaPanel` — trzeci widok „Lookahead 14 dni”: paski robót z `WbsNode.ganttStart/End`, romby dostaw z `LeafActual` FORECAST (czerwony = mniej niż 2 dni przed robotami w gałęzi), chipy gotowości MAT/PYT/BLK
- `ui-zakladka` `RealizacjaPanel` — rejestr blokerów: formularz w rozwiniętej pozycji, „rozwiązane” / „otwórz ponownie”, pytanie Q&A „→ bloker” (kind CLIENT); Kokpit sortuje blokery po terminie i wpływie
- `ui-funkcja` `wykryjKolizje` — kontrola kolizji dostaw: prognozowana dostawa materiału/sprzętu (FORECAST, pozycja niedostarczona) mniej niż 2 dni przed startem robót z Gantta w tej samej gałęzi; karta „Kolizje dostaw” w Kokpicie z „→ bloker” (kind MATERIAL, termin = start robót, wpływ w dniach), czerwony romb w Lookahead, licznik „K” w drzewie, pill w nagłówku
- Macierz / Kokpit / Lookahead — prognoza pracy i usługi nie jest już podpisywana jako dostawa („progn.” zamiast „dost.”, bez rombu)
- wygląd Realizacji przeniesiony z mockupu (`realizacja.css` pod `.rz`, fonty Archivo / IBM Plex z Google Fonts w `index.html`)

### słownik
- dodano 49 anchorów: model `Constraint` i pola, `ConstraintsModule/Controller/Service`, `BlokerForm`, `Lookahead`, `GotowoscChipy`, `gotowoscPozycji`, `dniOkna`, `indeksDnia`, `RODZAJE_BLOKERA`, `dodajBloker`, `zmienBloker`, `ownerUsers`, `wykryjKolizje`, `BUFOR_DOSTAWY_DNI`, `KolizjeDostaw`

### wytyczne
- `schema-model` `Constraint` — klucz `wbsRootId` jak w `LeafActual`; NIE dodawać do `cloneVersionData`
- `schema-pole` `WbsNode.qa` — zostaje źródłem prawdy pytań (decyzja 2026-11-02: bez migracji do NodeQuestion); bloker z pytania wskazuje parę przez `Constraint.sourceId = qaId`
- `ui-funkcja` `wykryjKolizje` — kolizja to sygnał liczony na froncie, nie rekord; bloker powstaje dopiero po „→ bloker” (`sourceType COLLISION`), bez automatycznego zapisu
- `ui-sekcja` `Lookahead` — daty robót wyłącznie z Gantta (`ganttStart/ganttEnd`), nie z zadań
- `ui-zakladka` `RealizacjaPanel` — nowe blokery to `Constraint`; dawne pilne wpisy czatu (`URGENT`) nadal liczą się jako blokery, dopóki ktoś ich nie zamknie

## 2026-11-02 — feat(realizacja): nowy UI realizacji (MVP) — start realizacji po baseline, Kokpit i Macierz z wątkiem pozycji, drzewo gałęzi w lewym panelu

### schema.prisma
- dodano `schema-pole` `WbsNode.shortName String?` — krótka nazwa do drzewa i Macierzy; pełna `name` zostaje w ofercie, protokołach, eksportach (migracja `20261102200000_wbs_node_short_name`, kopiowane w `cloneVersionData`)

### architektura / API
- dodano `back-endpoint` `POST /orders/:nodeId/start-realization` — `orderStage` ZAAKCEPTOWANE → REALIZACJA, ADMIN/MANAGER, AuditLog `START_REALIZATION`
- dodano `back-endpoint` `POST /orders/:nodeId/stop-realization` — REALIZACJA → ZAAKCEPTOWANE, AuditLog `STOP_REALIZATION`
- zmieniono `back-endpoint` `POST /orders/:nodeId/revoke-accept` — odmowa przy etapie REALIZACJA
- zmieniono `back-endpoint` `PATCH /wbs-nodes/:id` — przyjmuje `shortName` (pusty = NULL); `GET /wbs-nodes/unified/:nodeId` zwraca `shortName`
- dodano `ui-zakladka` `RealizacjaPanel` (zakładka „Realizacja”), stara zakładka przemianowana na „Realizacja (tabela)”
- dodano `ui-panel` `SidebarBranchTree` — gałęzie WBS aktywnego zamówienia w lewym panelu (`MainLayout.branchNav` przez kontekst Outlet)

### słownik
- dodano sekcję „Moduł Realizacja — nowy UI (MVP)” — 41 anchorów (backend orders, DashboardPage, MainLayout, SidebarBranchTree, realizacja/*)

### wytyczne
- `schema-pole` `WbsNode.shortName` — tylko do wyświetlania; dokumenty (oferta, protokół, eksporty) zawsze używają pełnej `name`
- `ui-zakladka` `RealizacjaPanel` — w MVP bloker = wpis czatu pozycji typu `URGENT`, zamknięcie = `RESOLVED`; bez nowych tabel
- `back-endpoint` `revoke-accept` — przy etapie REALIZACJA najpierw `stop-realization`

## 2026-11-02 — feat(qa): odpowiedzi z maila w Q&A całego drzewa; AI samo wpisuje odpowiedzi klienta i pokazuje popup „Dodano odpowiedzi z maila”

### schema.prisma
- `schema-pole` `QaMailReply.status` — nowa wartość `AUTO` (AI wpisało odpowiedzi do Q&A, popup jeszcze niepotwierdzony); komentarz pola, bez migracji

### architektura / API
- dodano `back-funkcja` `QaMailRepliesService.autoApply` — po odebraniu i analizie AI nowego maila propozycje z odpowiedzią trafiają od razu do `WbsNode.qa` (tylko pytania bez odpowiedzi), zamykają zadania „Wyjaśnić czy…”, propozycja dostaje `applied: true`, mail status `AUTO`
- dodano `back-funkcja` `QaMailRepliesService.recomposeBranchFor` — backendowe złożenie strategii gałęzi (lustro frontowego `composeBranchStrategy`)
- `GET /qa-mail/replies/:processNodeId` zwraca też maile `AUTO`; `POST /qa-mail/replies/:id/resolve` z `DONE` potwierdza popup
- dodano `ui-modal` `QaMailAutoNotice` (UnifiedWbsPanel) — popup co 60 s sprawdza maile `AUTO`, trzyma się do zamknięcia / „Otwórz Q&A”
- `ui-widok` `QaTreeView` — przycisk „Odpowiedzi z maila” (QaMailRepliesModal) jak w Q&A węzła; nowe `ui-propsy` `highlightReplyIds` — nowe odpowiedzi z maila na zielono
- `ui-funkcja` `composeBranchStrategy` (WBSHybridTable) — eksportowana

### słownik
- dodano `qa-mail-replies-auto-apply`, `qa-mail-replies-recompose-branch`, `qa-mail-auto-notice`, `qa-highlight-reply-ids`, `qa-tree-mail-replies`, `answer-qa-tree-from-mail`

### wytyczne
- `back-funkcja` `autoApply` — nigdy nie nadpisuje odpowiedzi już wpisanej w Q&A; ręczne „Podpowiedz AI” w oknie odpowiedzi nie wpisuje automatycznie

## 2026-11-01 — fix(zadania): szuflada Zadania gałęzi głównej pokazuje zadania całego poddrzewa (jak PDF strategii)

### architektura / API
- zmieniono `back-endpoint` `GET /my-tasks/by-wbs-node/:wbsNodeId` — nowy parametr `?subtree=1`: zadania węzła z całym poddrzewem
- `ui-panel` `WbsTasksDrawer` — nowe `ui-propsy` `branch` (gałąź główna z dziećmi): pobiera poddrzewo, przy zadaniu nazwa pozycji; licznik ikony Zadania na gałęzi sumuje poddrzewo

## 2026-11-01 — feat(poczta): strategia PDF mailem tylko do osób z zespołu i bez kopii na OneDrive

### architektura / API
- zmieniono `back-endpoint` `POST /mail/send-export` — nowe pole `scope`; `scope: 'team'` przepuszcza tylko adresy aktywnych użytkowników Ignite (inaczej 400 z listą adresów spoza zespołu)
- zmieniono `back-endpoint` `GET /mail/recipients/:nodeId` — nowy parametr `?scope=team`: tylko użytkownicy (właściciel, uprawnieni, zespoły, cały zespół), bez kontaktów klienta, lokalizacji i firmy
- `ui-modal` `ExportChoiceModal` — nowe `ui-propsy` `recipientScope` ('team') i `mailArchive` (false = wysyłka mailem bez kopii na OneDrive); `ui-input` `RecipientInput` — `scope='team'` odrzuca adres spoza podpowiedzi
- `ui-przycisk` „Strategia PDF” (UnifiedWbsPanel) — `recipientScope: 'team'`, `mailArchive: false`

### słownik
- dodano `mail-send-export-team-scope` — mail.service.ts

### wytyczne
- `ui-propsy` `ExportChoiceModal.recipientScope` — dokumenty wewnętrzne (strategia, notatki zespołu) otwierać z `recipientScope: 'team'`; blokada jest też w backendzie, więc sam front nie wystarcza do obejścia

## 2026-11-01 — feat(poczta): wysyłka eksportów mailem ze skrzynki firmowej użytkownika (domena zamówienia, podpis, kopia w „Wysłanych”)

### architektura / API
- zmieniono `back-endpoint` `POST /mail/send-export` — gdy zamówienie węzła ma domenę poczty, mail idzie ze skrzynki zalogowanego użytkownika w tej domenie (podpis skrzynki, obrazki jako CID, kopia w „Wysłanych”); bez skrzynki → 400 z powodem. Zamówienie bez domeny / węzeł spoza zamówienia → konto systemowe jak dotąd. Odpowiedź ma nowe pola `from` i `sentCopyError`
- dodano `back-endpoint` `GET /mail/export-sender/:nodeId` → `{ domain, sender, senderError }` (`back-funkcja` `MailService.exportSender`)
- dodano `back-funkcja` `MailboxesService.orderInfo`, `orderSender`, `sendFromMailbox` — wspólna zasada wysyłki z kont firmowych dla eksportów i pytań Q&A (`QaMailService` korzysta z nich zamiast własnej kopii)
- `MailModule` importuje `MailboxesModule`
- `ui-modal` `ExportChoiceModal` — w formularzu maila pole „Od”: skrzynka z informacją o podpisie i kopii w „Wysłanych”, ostrzeżenie i zablokowany przycisk, gdy brak skrzynki w domenie zamówienia, albo „Konto systemowe Ignite”

### słownik
- dodano `mailboxes-order-info`, `mailboxes-order-sender`, `mailboxes-send-from-mailbox` — mailboxes.service.ts; `mail-export-sender` — mail.service.ts; `get-mail-export-sender` — mail.controller.ts; `fetch-export-sender` — exportMail.js; `export-choice-sender` — ExportChoiceModal.jsx

### wytyczne
- `back-funkcja` `MailboxesService.orderSender` — każda nowa wysyłka maila „w imieniu zamówienia” ma przez nią przechodzić: zamówienie z domeną = tylko skrzynka firmowa użytkownika, nigdy cicho konto systemowe
- `back-funkcja` `MailboxesService.sendFromMailbox` — `html` podaje się BEZ podpisu; podpis dokleja funkcja

## 2026-11-01 — feat(qa): odbiór odpowiedzi klienta na maile z pytaniami (IMAP co 5 min, dopasowanie po nagłówkach i Ref number, propozycje AI do zatwierdzenia w Q&A)

### schema.prisma
- dodano `schema-model` `QaMailReply` (tabela `qa_mail_replies`) — odebrana odpowiedź klienta: `qaMailId`, `processNodeId` (kopia z QaMail), `messageId` (unikalny — ten sam mail nie zapisze się drugi raz), `matchedBy` (`header` | `subject`), `fromEmail`, `fromName`, `subject`, `text`, `receivedAt`, `proposals` (`schema-json` `[{ wbsNodeId, qaId, question, nodeName, answer }]`), `aiError`, `status` (`NEW` | `DONE` | `IGNORED`), `handledById`, `handledAt`
- dodano `schema-relacja` `QaMail.replies` (Cascade)
- migracja `20261101160000_qa_mail_replies`
- `schema-json` `WbsNode.qa` — para dostaje `mailReplyId`, `mailReplyAt` i `answerSource: 'mail'`; `cleanQaPair` je zachowuje

### architektura / API
- dodano `back-serwis` `QaMailRepliesService` — IMAP INBOX skrzynki nadawcy tylko do odczytu, od `UserMailbox.imapLastUid` (reset przy zmianie `imapUidValidity`); dopasowanie In-Reply-To/References = `QaMail.messageId`, potem `[IGN-…]` w temacie; treść przez `mailparser` (`simpleParser`); AI (`VectorService.generateRaw`) dopasowuje odpowiedzi do pytań
- dodano `back-serwis` `QaMailRepliesCronService` — co 5 min skrzynki z mailami z ostatnich 120 dni; `back-env` `QA_MAIL_REPLY_CRON=false` wyłącza (na dev wyłączone w `docker-compose.override.yml`)
- dodano `back-endpoint` `GET /qa-mail/replies/:processNodeId`, `POST /qa-mail/replies/check` `{ processNodeId }`, `POST /qa-mail/replies/:id/analyze`, `POST /qa-mail/replies/:id/resolve` `{ status }`
- dodano zależność `mailparser` 3.9.8 w `apps/backend/package.json` (była tylko pośrednio)
- `ui-modal` `QaMailRepliesModal` — odpowiedzi z treścią maila, propozycje AI do poprawienia, „Wpisz do Q&A”, „Pomiń mail”, „Podpowiedz AI”, „Sprawdź pocztę”, lista obsłużonych z „Przywróć”; `ui-przycisk` „Odpowiedzi z maila (N)” w nagłówku szuflady Q&A; przy odpowiedzi znacznik „odpowiedź mailem dd.mm”

### słownik
- dodano `qa-mail-reply*`, `qa-mail-replies` — schema.prisma; `qa-mail-replies-*`, `qa-mail-reply-key-re` — qa-mail-replies(.cron).service.ts; `get-qa-mail-replies`, `post-qa-mail-replies-check`, `post-qa-mail-reply-analyze`, `post-qa-mail-reply-resolve` — qa-mail.controller.ts; `qa-mail-replies-modal`, `qa-mail-reply-card` — QaMailRepliesModal.jsx; `mail-replies`, `answer-questions-from-mail` — WBSHybridTable.jsx

### wytyczne
- `back-serwis` `QaMailRepliesService.pollMailbox` — INBOX zawsze `readOnly`, żeby odbiór nie oznaczał maili klienta jako przeczytanych w skrzynce użytkownika
- `ui-funkcja` `answerQuestionsFromMail` — odpowiedzi zapisuje front przez `handleQaChange` + `persistQa` (jak czat), żeby zamykało się zadanie „Wyjaśnić czy…” i odświeżała strategia; backend tylko zmienia status odpowiedzi
- `back-env` `QA_MAIL_REPLY_CRON` — na produkcji po deployu sprawdzić `npm ls mailparser` w kontenerze (wolumen `node_modules`)

## 2026-11-01 — feat(qa): mail z pytaniami po angielsku (przełącznik PL/EN), klucz „Ref number [IGN-…]” na końcu tematu, pytania bez zamiany na małe litery

### architektura / API
- zmieniono `back-endpoint` `POST /qa-mail/send` — nowe opcjonalne pole `lang` (`'pl'` | `'en'`, domyślnie `'pl'`): język tematu, powitania, domyślnego wstępu i zamknięcia maila
- zmieniono temat maila: `<Pytania do zamówienia | Questions regarding order> <zamówienie>[ — element] Ref number [IGN-XXXXXX]` (klucz na końcu zamiast na początku)
- `ui-modal` `QaMailModal` — przełącznik Polski / English nad treścią; wybór pamiętany w `localStorage` (`qaMailLang`)
- `ui-funkcja` Q&A w `WBSHybridTable` — pytania zapisywane tak, jak wpisano (tylko trim); odpowiedzi dalej małymi literami (`normalizeLowerText`)

### słownik
- dodano `QA_MAIL_TEXTS` (`qa-mail-texts`) — qa-mail.service.ts; `MAIL_TEXTS` (`qa-mail-lang-texts`), `lang` (`qa-mail-lang`) — QaMailModal.jsx
- dodano `wbs-outside-click-close` — WBSHybridTable.jsx (klik poza szufladą zamyka wszystkie szuflady)

### wytyczne
- `back-stala` `QA_MAIL_TEXTS` / `ui-stala` `MAIL_TEXTS` — domyślny wstęp musi być identyczny w obu miejscach, inaczej przełączenie języka w oknie nie podmieni wstępu
- `schema-json` `WbsNode.qa` — `question` nie jest normalizowane do małych liter; `answer` jest

## 2026-11-01 — feat(qa): wysyłka pytań z Q&A mailem do klienta ze skrzynki firmowej (klucz [IGN-…] w temacie, kopia w „Wysłanych”)

### schema.prisma
- dodano `schema-model` `QaMail` (tabela `qa_mails`) — wysłany mail z pytaniami: `key` (`IGN-XXXXXX` w temacie), `messageId` (Message-ID, cel In-Reply-To odpowiedzi), `processNodeId`, `mailboxId`, `sentById`, `fromEmail`, `toEmails`/`ccEmails` (JSON), `subject`, `items` (`schema-json` `[{ wbsNodeId, qaId, question, nodeName }]`), `sentCopyError`, `sentAt`
- dodano `schema-relacja` `ProcessNode.qaMails` (Cascade), `UserMailbox.qaMails` (SetNull)
- migracja `20261101140000_qa_mails`

### architektura / API
- dodano `back-modul` `QaMailModule` z `back-serwis` `QaMailService`
- dodano `back-endpoint` `GET /qa-mail/order/:processNodeId` — nadawca (skrzynka użytkownika w domenie zamówienia albo powód braku), podpowiedzi odbiorców (PM + kontakty klienta z „Informacji o zamówieniu”), dotychczasowe maile
- dodano `back-endpoint` `POST /qa-mail/send` `{ processNodeId, to, cc?, intro?, questions: [{ wbsNodeId, qaId, question }] }` — buduje MIME raz (podpis skrzynki, obrazki jako CID), wysyła SMTP skrzynki, ten sam MIME dokłada przez IMAP do folderu „Wysłane”; zwraca `{ mail, nodes }`
- `back-funkcja` `MailboxesService` — nowe `senderFor`, `senderName`, `smtpTransport`, `appendToSent` (wspólne z mailem testowym)
- `schema-json` `WbsNode.qa` — para dostaje `mailId`, `mailSentAt`, `mailTo` (ostatni mail z tym pytaniem); `cleanQaPair` je zachowuje
- `ui-modal` `QaMailModal` — wybór odbiorców (kontakty klienta + wolne adresy, DW), wstęp, lista otwartych pytań (domyślnie niewysłane); `ui-przycisk` „Wyślij mailem” w nagłówku szuflady Q&A (liść: jego pytania, gałąź główna: całe poddrzewo); przy pytaniu znacznik „wysłane mailem dd.mm”

### słownik
- dodano `qa-mail*`, `process-node-qa-mails`, `user-mailbox-qa-mails` — schema.prisma; `mailboxes-sender-for`, `mailboxes-sender-name`, `mailboxes-smtp-transport`, `mailboxes-append-to-sent` — mailboxes.service.ts; `qa-mail-module`, `qa-mail-service`, `qa-mail-context`, `qa-mail-send`, `normalize-mail-list`, `new-qa-mail-key`, `qa-mail-controller`, `get-qa-mail-context`, `post-qa-mail-send` — qa-mail/; `qa-mail-modal`, `qa-mail-node`, `collect-mail-questions`, `apply-qa-mail-sent` — frontend

### wytyczne
- `back-funkcja` `QaMailService.send` — starsze pary Q&A nie mają w bazie `id` (`cleanQaPair` nadaje losowe przy każdym odczycie), więc para szukana jest po `id`, a potem po treści pytania; przy zapisie znacznika dostaje stałe id. Front podmienia id pary wg `nodes[].sent` (`clientQaId` → `qaId`)
- `schema-model` `QaMail` — błąd kopii do „Wysłane” nie cofa wysyłki (mail już poszedł); zapisywany w `sentCopyError` i pokazywany w oknie

## 2026-11-01 — feat(poczta): mail testowy z podpisem ze skrzynki firmowej na jej własny adres; przy edycji skrzynki widać tylko ją

### architektura / API
- dodano `back-endpoint` `POST /mailboxes/me/:id/send-test` (`back-funkcja` `MailboxesService.sendTestMine`) — wysyła ze skrzynki (SMTP domeny) mail testowy z podpisem na jej własny adres; obrazki podpisu jako załączniki CID (`attachDataUrls`)
- `ui-sekcja` `MyMailboxesPanel` — przycisk „Mail testowy” w wierszu skrzynki; przy otwartym formularzu lista pokazuje tylko edytowaną skrzynkę

### słownik
- dodano `mailboxes-send-test-mine` — mailboxes.service.ts; `post-my-mailbox-send-test` — mailboxes.controller.ts; `my-mailboxes-send-test` — MyMailboxesPanel.jsx

## 2026-11-01 — feat(poczta): podpis HTML skrzynki firmowej z wklejanym obrazkiem; formularz skrzynki dokleja domenę do adresu i kopiuje adres jako login

### schema.prisma
- dodano pole `schema-pole` `UserMailbox.signatureHtml` — podpis doklejany do maili z tej skrzynki, obrazki inline jako data:URI
- migracja `20261101123000_user_mailbox_signature`

### architektura / API
- `back-endpoint` `POST /mailboxes/me`, `PATCH /mailboxes/me/:id` — przyjmują `signatureHtml` (czyszczony przez `back-funkcja` `cleanMailSignature`: bez skryptów/ramek/on*, limit ~2 MB); zmiana podpisu nie unieważnia testu skrzynki
- `ui-formularz` skrzynki w „Moim koncie” — adres wpisuje się bez domeny (`@domena` dopisywana z wybranej domeny), login kopiuje adres, dopóki użytkownik nie wpisze własnego; `ui-sekcja` `SignatureEditor` — edytor podpisu z wklejaniem obrazka (Ctrl+V) i przyciskiem „Wstaw obrazek”

### słownik
- dodano `user-mailbox-signature-html` — schema.prisma; `clean-mail-signature` — mailboxes.service.ts; `image-file-to-data-url`, `signature-editor` — MyMailboxesPanel.jsx

### wytyczne
- `schema-pole` `UserMailbox.signatureHtml` — przy wysyłce maila ze skrzynki doklejać podpis do HTML i tworzyć transport nodemailera z `attachDataUrls: true` (data:URI → załączniki CID; Gmail/Outlook nie pokazują obrazków data:)

## 2026-11-01 — feat(wbs): pytania do klienta w strategii elementu WBS — znacznik {{q:id}} uzupełnia się odpowiedzią z Q&A albo z czatu, zadanie „Wyjaśnić czy…” zamyka się samo

### schema.prisma
- `schema-json` `WbsNode.qa` — para dostaje `id` (stały cel znacznika w strategii) oraz opcjonalnie `taskId` (zadanie „Wyjaśnić czy…”), `chatMessageId` (wiadomość czatu z odpowiedzią), `askedMessageId` (wiadomość czatu, która zadała pytanie), `answerSource` (`chat`); bez zmiany kolumny

### architektura / API
- `back-funkcja` `cleanQaPair` — odczyt i zapis `qa` (PATCH /wbs-nodes/:id, drzewo) zachowuje `id`/`taskId`/`chatMessageId`/`answerSource` (wcześniej obcinane do pytanie/odpowiedź) i dopisuje `id` parom bez niego
- `back-funkcja` `resolveStrategyTokens` (`common/strategy-tokens.util.ts`) — opis zakresu (ScopeDocument) dostaje strategie ze znacznikami zamienionymi na odpowiedzi / „[do ustalenia z klientem: …]”
- `ui-sekcja` `LeafStrategyCell` — komórka Strategii liścia: przycisk „?” dopisuje pytanie w nowym wierszu na końcu strategii (para w Q&A + opcjonalne zadanie dla mnie); ze znacznikami podgląd ⏳/odpowiedź i licznik „czeka na odpowiedź” / „czeka na N odpowiedzi”, klik → edycja surowego tekstu
- złożenie strategii gałęzi (`compose-branch-strategy`) zapisuje tekst z rozwiązanymi znacznikami; odpowiedź w Q&A lub z czatu przelicza złożenie (`recompose-root-strategy-for-qa`)
- szuflada Czat — przy wiadomości „↳ to odpowiedź na pytanie…” wpisuje jej treść jako odpowiedź; wiadomość przypisana pokazuje „↳ odpowiedź na: …”
- szuflada Czat — przycisk „?” przy polu wiadomości: „Nowe pytanie” (wiadomość typu `QUESTION` dopisuje parę do Q&A węzła wątku) albo wysłanie istniejącego pytania z Q&A; wiadomość-pytanie pokazuje „❓ pytanie · czeka na odpowiedź / odpowiedź: …”
- eksporty PDF (Planowanie, „Strategia, zadania, Q&A”), arkusz Excel „Strategia” i analiza AI oferty dostają strategie liści z rozwiązanymi znacznikami

### słownik
- dodano `strategy-token-re`, `new-qa-id`, `ensure-qa-ids`, `strategy-has-tokens`, `strategy-token-ids`, `build-qa-index`, `resolve-strategy-text`, `pending-strategy-questions`, `split-strategy-tokens` — wbs/strategyQuestions.js
- dodano `wbs-chat-ask-mode`, `wbs-chat-ask-button`, `ask-question-from-chat` — wbs/WBSHybridTable.jsx
- dodano `strategy-tokens`, `leaf-strategy-cell`, `strategy-add-question-button`, `wbs-chat-answering`, `recompose-root-strategy-for-qa`, `handle-qa-change`, `add-strategy-question`, `answer-question-from-chat` — wbs/WBSHybridTable.jsx
- dodano `clean-qa-pair` — wbs-nodes.service.ts; `build-qa-index-from-rows`, `resolve-strategy-tokens` — common/strategy-tokens.util.ts

### wytyczne
- `schema-pole` `WbsNode.strategy` — może zawierać `{{q:<id>}}` wskazujące parę z `WbsNode.qa` tego węzła; każdy NOWY odczyt strategii do eksportu/AI/dokumentu przepuszczać przez `resolveStrategyText` (front) / `resolveStrategyTokens` (backend), edycja zawsze na surowym tekście
- `schema-json` `WbsNode.qa` — nie przebudowywać par bez zachowania `id` (spread `{...p}`), inaczej znaczniki w strategii tracą cel
- `ui-funkcja` `handleQaChange` — para z `taskId`, która zyskała/straciła odpowiedź, ustawia zadanie DONE/TO_DO

## 2026-11-01 — feat(poczta): domeny pocztowe firm (Airtel, Europrim…), skrzynki firmowe użytkowników z testem SMTP/IMAP i domena nadawcy w „Informacjach o zamówieniu”

### schema.prisma
- dodano `schema-model` `MailDomain` (tabela `mail_domains`) — domena firmy (`domain`, `label`) z serwerem SMTP (`smtpHost`, `smtpPort`, `smtpSecure`) i IMAP (`imapHost`, `imapPort`, `imapSecure`) wspólnym dla wszystkich skrzynek domeny, `isActive`
- dodano `schema-model` `UserMailbox` (tabela `user_mailboxes`) — skrzynka użytkownika w domenie: `email`, `displayName`, `username`, `password` (zaszyfrowane), `sentFolder` (wykryty folder „Wysłane”), `verifiedAt`, `lastError`, `imapLastUid` / `imapUidValidity` (pod odbiór odpowiedzi); unikalna para (`userId`, `domainId`)
- dodano `schema-relacja` `User.mailboxes`, `MailDomain.mailboxes`, `MailDomain.orderRequirements`
- dodano pole `schema-pole` `OrderRequirements.mailDomainId` (+ `schema-relacja` `OrderRequirements.mailDomain`, SetNull) — domena, z której wychodzą maile zamówienia
- migracja `20261101120000_mail_domains_mailboxes`

### architektura / API
- dodano `back-modul` `MailboxesModule` z `back-serwis` `MailboxesService`
- dodano `back-endpoint` `GET /mail-domains` (każdy zalogowany; `?all=true` z nieaktywnymi), `GET /mail-domains/:id/coverage` (kto ma skrzynkę w domenie), `POST /mail-domains`, `PATCH /mail-domains/:id`, `DELETE /mail-domains/:id` (ADMIN)
- dodano `back-endpoint` `GET/POST /mailboxes/me`, `PATCH/DELETE /mailboxes/me/:id`, `POST /mailboxes/me/:id/test` — skrzynki zalogowanego użytkownika; test loguje się do SMTP (`verify`) i IMAP (`imapflow`), wykrywa folder „Wysłane” po fladze `\Sent` lub nazwie
- `back-dto` `UpsertOrderRequirementsDto.mailDomainId` — zapis domeny w `POST /order-requirements` (pusty string = wyczyść)
- dodano `back-funkcja` `encryptSecret` / `decryptSecret` (`common/secret-crypto.util.ts`) — AES-256-CBC, klucz `MAILBOX_ENCRYPTION_KEY` z fallbackiem na `MS_TOKEN_ENCRYPTION_KEY`
- nowa zależność backendu `imapflow@1.7.8` (ostatnia linia 1.x — kontener ma Node 18, a 2.x wymaga Node 20)
- `ui-sekcja` `MailDomainsPanel` na stronie „Poczta SMTP” (ADMIN), `ui-panel` `MyMailboxesPanel` w oknie „Moje konto”, `ui-dropdown` „Maile zamówienia wychodzą z domeny” w panelu Kontakty „Informacji o zamówieniu” z listą osób z zespołu bez skrzynki w tej domenie

### słownik
- dodano anchory `mail-domain*`, `user-mailbox*`, `user-mailboxes`, `order-requirements-mail-domain*` — schema.prisma
- dodano `mailboxes-service`, `mailboxes-*` (funkcje serwisu), `normalize-mail-domain` — mailboxes/mailboxes.service.ts
- dodano `mail-domains-controller`, `mailboxes-controller` i endpointy `get-mail-domains`, `get-mail-domain-coverage`, `post-mail-domains`, `patch-mail-domain`, `delete-mail-domain`, `get-my-mailboxes`, `post-my-mailbox`, `patch-my-mailbox`, `delete-my-mailbox`, `post-my-mailbox-test` — mailboxes/mailboxes.controller.ts
- dodano `mailboxes-module`, `secret-crypto-key`, `encrypt-secret`, `decrypt-secret`, `upsert-order-requirements-mail-domain-id`
- dodano `mail-domains-panel`, `mail-domains-save`, `my-mailboxes-panel`, `my-mailboxes-test`, `my-mailboxes-save`, `requirements-mail-domains`, `requirements-mail-coverage`, `requirements-mail-domain-bar`

### wytyczne
- `schema-pole` `OrderRequirements.mailDomainId` — pole globalne (wiersz baseline `versionId = null`); kopiowane w `cloneVersionData`
- `schema-pole` `UserMailbox.password` — tylko przez `encryptSecret`; nigdy nie wraca do frontu (API zwraca `hasPassword`); puste hasło przy zapisie = bez zmiany
- `schema-model` `UserMailbox` — jedna skrzynka na (użytkownik, domena): domena zamówienia jednoznacznie wskazuje adres nadawcy; adres musi kończyć się na `@<MailDomain.domain>`
- `back-funkcja` `MailboxesService.updateMine` — zmiana adresu, loginu lub hasła zeruje `verifiedAt`, `sentFolder` i stan odczytu IMAP (trzeba przetestować ponownie)
- `schema-pole` `MailDomain.domain` — nie zmieniamy nazwy domeny, w której są skrzynki (adresy przestałyby pasować)
- `back-kontener` `erp-backend` — nowe paczki npm trzeba doinstalować też w kontenerze (`docker exec erp-backend npm install … --ignore-scripts`), bo `node_modules` to osobny wolumen

## 2026-11-01 — fix(mobile): wyszukiwarka gałęzi w nowym wątku czatu pomija zamówienia z obszaru Archiwum

### architektura / API
- `back-endpoint` `GET /comments/my-chat-nodes` (`back-funkcja` `getMyChatNodes`) — pomija węzły zamówień leżących pod obszarem `Archiwum` (`ProcessNode.type = 'area'`, przez `ProcessNodeClosure`), tak jak synchronizacja OneDrive

### wytyczne
- `back-funkcja` `getMyChatNodes` — zamówienie zamknięte = pod obszarem „Archiwum” w drzewie; rozpoznawane po nazwie obszaru, nie po polu w modelu

## 2026-11-01 — feat(mobile): nowy wątek czatu — wyszukiwarka gałęzi i liści WBS ze wszystkich zamówień od razu, przed wyborem zamówienia

### architektura / API
- dodano `back-endpoint` `GET /comments/my-chat-nodes` (`back-funkcja` `getMyChatNodes`) — węzły WBS ze wszystkich zamówień z zespołów użytkownika jednym zapytaniem `[{ id, name, parentId, depth, hasChildren, orderId, orderName, parentName }]`; reguła ról jak w `getChatNodes`
- `ui-input` `mobile-chat-global-node-filter` — pole „Szukaj gałęzi lub elementu WBS…” na pierwszym kroku „Nowy wątek”; węzły dociągane przy pierwszej frazie, wyniki płasko z „zamówienie › rodzic”, kliknięcie otwiera/zakłada wątek bez wyboru zamówienia

### słownik
- dodano `get-my-chat-nodes` — comments.service.ts; `get-my-chat-nodes-endpoint` — comments.controller.ts
- dodano `mobile-chat-global-node-filter` — Mobile/MobileChat.jsx

## 2026-10-31 — feat(mobile): czat gałęzi WBS na telefonie — kafelek Czat z licznikiem nieprzeczytanych, lista wątków ze wszystkich zamówień użytkownika, nowy wątek, rozmowa ze zdjęciami z aparatu/galerii, zamykanie/wznawianie wątku

### architektura / API
- dodano `back-endpoint` `GET /comments/my-threads` (`back-funkcja` `getMyWbsChatThreads`) — wątki czatu gałęzi WBS ze wszystkich zamówień, w których użytkownik jest w zespole (`Team.orderNodeId`) albo sam pisał; każdy wątek: `orderId`, `orderName`, `wbsNodeId`, `wbsNodeName`, `wbsParentName`, `total`, `unread`, `status`, `last { text, images, at, author, mine }`; sortowane od najświeższej wiadomości. Poza ADMIN/MANAGER wątki liści finansowych (bez dzieci) wypadają, wątki węzłów usuniętych z WBS też
- dodano `ui-widok` `MobileChat` (mobileView `'chat'`) — lista wątków z czerwoną plakietką nieprzeczytanych, przełącznik Archiwum (zamknięte wątki), odświeżanie co 15 s
- dodano `ui-sekcja` `MobileChatConversation` — rozmowa jednego wątku (`GET /comments/order/:orderId?wbsNodeId=`), oznaczanie jako przeczytane przy otwarciu i odświeżeniu, wysyłka tekstu i zdjęć (aparat/galeria przez `POST /comments/order/:orderId/images`), Zamknij/Otwórz wątek (`PATCH /comments/order/:orderId/threads/:wbsNodeId`)
- dodano `back-endpoint` `GET /comments/my-orders` (`back-funkcja` `getMyChatOrders`) — zamówienia z zespołów użytkownika `[{ id, name }]`, pierwszy krok nowego wątku
- dodano `back-endpoint` `GET /comments/order/:orderId/chat-nodes` (`back-funkcja` `getChatNodes`) — węzły WBS aktywnej wersji zamówienia (fallback: baseline) w kolejności drzewa `[{ id, name, parentId, depth, hasChildren }]`; reguła ról jak w czacie gałęzi
- dodano `ui-sekcja` `MobileChatNewThread` — przycisk „Nowy” w widoku Czat: wybór zamówienia → elementu WBS; węzeł z istniejącą rozmową otwiera ją (z archiwum wznawia), nowy wątek powstaje z pierwszą wiadomością
- `ui-sekcja` `MobileChatNewThread` — gdy użytkownik ma dostęp tylko do jednego zamówienia, krok wyboru zamówienia jest pomijany i od razu widać gałęzie WBS (strzałka wstecz wraca do listy wątków)
- `ui-input` `mobile-chat-node-filter` — pole „Szukaj elementu WBS…” w kroku wyboru węzła; dopasowanie bez wielkości liter i polskich znaków, wyniki płasko z nazwą rodzica
- `ui-input` `mobile-chat-photo-source` — w rozmowie osobno „Zrób zdjęcie” (`capture="environment"`) i „Wybierz z galerii” (wiele naraz); przycisk Zamknij ukryty w pustym wątku
- `ui-widok` `MobileHome` — nowy kafelek „Czat” z sumą nieprzeczytanych (`ui-stan` `chatUnread`, odświeżanie co 30 s)

### słownik
- dodano `get-my-wbs-chat-threads` — comments.service.ts; `get-my-wbs-chat-threads-endpoint` — comments.controller.ts
- dodano `mobile-chat`, `mobile-chat-conversation`, `mobile-chat-image`, `mobile-chat-new-thread`, `mobile-chat-photo-source`, `mobile-chat-node-filter` — Mobile/MobileChat.jsx
- dodano `get-my-chat-orders`, `get-chat-nodes` — comments.service.ts; `get-my-chat-orders-endpoint`, `get-chat-nodes-endpoint` — comments.controller.ts
- dodano `mobile-home-tile-chat`, `home-chat-unread` — Mobile/MobileHome.jsx; `mobile-view-chat` — App.jsx

### wytyczne
- `back-endpoint` `GET /comments/order/:orderId/chat-nodes` — id węzłów z aktywnej wersji WBS, tej samej którą desktop otwiera domyślnie; inaczej wątek z telefonu nie pojawi się przy dymku na desktopie

## 2026-10-31 — feat(wbs): czat gałęzi WBS — dymek pod nazwą węzła, szuflada czatu z czerwoną belką, powiadomienia dla zespołu zamówienia, obrazki w wiadomościach, gałąź główna zbiera czat podgałęzi, status wątku aktywny/zamknięty z archiwum; usunięta kolumna Attach.

### schema.prisma
- dodano pole `wbsNodeId String?` w modelu `Comment` (+ indeks `[orderId, wbsNodeId]`) — wpis czatu przypięty do węzła WBS; NULL = ogólny czat zamówienia. Migracja `20261031210000_comment_wbs_node`
- dodano pole `images String[]` w modelu `Comment` — nazwy plików obrazków wiadomości w `uploads/chat/`. Migracja `20261031220000_comment_images`
- dodano model `WbsChatThread` (`orderId`, `wbsNodeId`, `status` ACTIVE|CLOSED, `closedAt`, `closedById`; unikalne `[orderId, wbsNodeId]`) — status wątku czatu gałęzi; brak wiersza = aktywny. Migracja `20261031230000_wbs_chat_threads`

### architektura / API
- `back-endpoint` `GET /comments/order/:orderId` — opcjonalny `?wbsNodeId=` zawęża do czatu jednej gałęzi; `?branchOf=` zwraca węzeł + wszystkich potomków wg tabeli `wbs_nodes` (z `wbsNodeName`), z tą samą regułą ról co drzewo WBS — pracownik nie dostaje wątków liści finansowych
- `back-endpoint` `POST /comments/order/:orderId` — przyjmuje `wbsNodeId`; wpis gałęzi powiadamia cały zespół zamówienia (`Team.orderNodeId`) + @oznaczonych, poza autorem
- `back-endpoint` `POST /comments/order/:orderId/mark-read` — opcjonalny `?wbsNodeId=` oznacza przeczytane tylko w tej gałęzi
- dodano `back-endpoint` `GET /comments/order/:orderId/wbs-summary` — `{ [wbsNodeId]: { total, unread } }` dla zalogowanego
- `ui-tabela` `WBSHybridTable` — `ui-ikona` dymku pod nazwą węzła (szary / szary z liczbą / niebieski z czerwoną plakietką nieprzeczytanych), `ui-zakladka` `WbsChatDrawer` w szufladzie pod wierszem (karta jak Q&A + `DRAWER.chatBar`); nieprzeczytane w potomkach widać przy dymku rodzica jako czerwony obrys „↓N” (`ui-stan` `branchChatUnread`)
- `ui-kolumna` „Attach.” usunięta z tabeli WBS razem z `AttachmentCell`, `MarkerAttachmentsModal` i odpytywaniem `/schematics/wbs-node-markers/batch` co 30 s
- dodano `back-endpoint` `POST /comments/order/:orderId/images` — upload jednego obrazka (PNG/JPG/GIF/WEBP, max 15 MB, diskStorage do `uploads/chat/`), zwraca `{ fileName }`
- dodano `back-endpoint` `GET /comments/images/:fileName` — obrazek czatu za JWT; nazwa tylko w formacie uuid.ext
- dodano `back-endpoint` `GET /comments/order/:orderId/threads` — `{ [wbsNodeId]: { status, closedAt, closedBy } }`
- dodano `back-endpoint` `PATCH /comments/order/:orderId/threads/:wbsNodeId` — `{ status: ACTIVE | CLOSED }`; zamknięcie = archiwum
- `back-endpoint` `POST /comments/order/:orderId` — przyjmuje `images: string[]`; wiadomość może być bez tekstu, gdy ma obrazki (powiadomienie „📷 obrazek”)
- `ui-zakladka` `WbsChatDrawer` — przycisk „załącz obrazek”, wklejanie Ctrl+V, miniatury przed wysłaniem, miniatury w wiadomościach (`ui-funkcja` `ChatImage`, blob przez fetch z tokenem) i podgląd pełnoekranowy
- `ui-zakladka` `WbsChatDrawer` gałęzi głównej (depth 0 z dziećmi) — dwie połowy: po lewej lista wątków (gałąź główna + liście z wiadomościami, nazwa wersalikami, liczba i godzina ostatniej, podgląd ostatniej wiadomości, czerwona kropka = nieprzeczytane, „+ Nowy wątek w…” dla liści bez rozmowy), po prawej rozmowa wybranego wątku z polem wpisywania — wiadomość idzie do tego wątku; domyślnie otwiera się najnowszy nieprzeczytany wątek; oznacza wiadomości całej gałęzi jako przeczytane; szuflada czatu ma stałą wysokość pół ekranu, pole wpisywania zawsze na dole
- `ui-sekcja` nagłówek wątku czatu: status Aktywny/Zamknięty, „Zamknij wątek” / „Otwórz ponownie”; zamknięty wątek tylko do odczytu, znika z listy (archiwum) — checkbox „Pokaż archiwalne (N)” nad listą wątków; gdy wybrany wątek jest w archiwum, po prawej pusty stan zamiast wątku na siłę; „Nowy wątek w…” obejmuje też gałąź główną i liście z wątkiem w archiwum (wybranie wznawia wątek)
- klik poza otwartym czatem gałęzi zamyka go

### słownik
- dodano `wbs-chat-summary`, `load-chat-summary`, `branch-chat-unread`, `wbs-chat-icon`, `wbs-chat-drawer` — WBSHybridTable.jsx
- dodano `drawer-chat-bar` — wbsConstants.js
- dodano `comment-wbs-node-id` — schema.prisma
- dodano `mark-read-by-wbs-node`, `get-wbs-chat-summary` — comments.service.ts
- dodano `get-wbs-chat-summary-endpoint` — comments.controller.ts
- dodano `comment-images` — schema.prisma
- dodano `chat-image-dir`, `chat-image-max-bytes`, `chat-image-name-re`, `chat-image-upload-options` — comments/chat-image.storage.ts
- dodano `upload-chat-image-endpoint`, `get-chat-image-endpoint` — comments.controller.ts
- dodano `wbs-chat-thread`, `wbs-chat-thread-status` — schema.prisma
- dodano `get-branch-node-names`, `get-wbs-chat-threads`, `set-wbs-chat-thread-status` — comments.service.ts; `get-wbs-chat-threads-endpoint`, `set-wbs-chat-thread-status-endpoint` — comments.controller.ts
- dodano `wbs-chat-thread-statuses`, `wbs-chat-show-archived`, `set-thread-status`, `wbs-chat-thread-header` — WBSHybridTable.jsx
- dodano `collect-branch-names`, `group-chat-threads`, `wbs-chat-thread-list`, `wbs-chat-new-thread-picker`, `wbs-chat-drawer-height`, `wbs-chat-reply-to`, `wbs-chat-unread-threads`, `chat-image-max-bytes-front`, `chat-image-cache`, `chat-image`, `upload-chat-images` — WBSHybridTable.jsx

### wytyczne
- `schema-pole` `Comment.wbsNodeId` — UUID węzła z JSON tree, nie FK; węzły każdej wersji WBS mają własne id, więc czat jest per wersja (jak `UserTask.wbsNodeId`)
- `back-endpoint` `POST /comments/order/:orderId` z `wbsNodeId` — powiadomienia idą do zespołu zamówienia, nie do wszystkich użytkowników; ogólny czat bez zmian
- `schema-pole` `Comment.images` — tylko nazwy nadane przez upload (`CHAT_IMAGE_NAME_RE`); obrazki leżą w `UPLOADS_ROOT/chat/`, na produkcji w katalogu backendu podmontowanym z hosta
- `schema-model` `WbsChatThread` — wiersz powstaje dopiero przy pierwszej zmianie statusu; brak wiersza traktuj jak ACTIVE

## 2026-10-31 — feat(zadania): etap 9 ujednolicenia - usuniecie modelu Subtask, modulu subtasks i SubtaskModal

### schema.prisma
- usunięto `schema-model` `Subtask`, `SubtaskFile`, `SubtaskMarkerLink` (tabele `subtasks`, `subtask_files`, `subtask_marker_links`) — jedynym modelem zadania jest `UserTask`
- usunięto `schema-pole` `BudgetLineItem.subtaskId`, `SchematicDocument.subtaskId`, `SchematicMarker.subtaskId`, `MaterialRequirement.assignedSubtaskId` i ich relacje (`User.assignedSubtasks`, `ProcessNode.subtasks`, `ProjectVersion.subtasks`, `SchematicMarker.subtaskLinks`)
- migracja `20261031190000_drop_subtasks` — najpierw FK i kolumny, potem DROP TABLE; bez DELETE, więc kaskady z budżetu / schematów nie odpalają
- `SubtaskTemplate` zostaje (szablony zadań w `TaskModal`)

### architektura / API
- usunięto `back-modul` `SubtasksModule` (endpointy `/subtasks/*`) i `ui-modal` `SubtaskModal`
- outbox mobile: stare wpisy `SUBTASK_STATUS` schodzą z kolejki bez akcji
- skrypty jednorazowe (`check-counts.js`, `seed-restore.js`, `migrate-baseline-to-first-version.js`) bez Subtasków; `check-chars.js` usunięty

### słownik
- usunięto `open-date-picker`, `subtask-split-date-time`, `subtask-join-date-time`, `subtask-start-time`, `subtask-end-time` (SubtaskModal), `mat-req-assigned-subtask-id`, `mat-req-assigned-subtask`

### wytyczne
- `schema-model` `UserTask` — jedyny model zadania (kalendarz, WBS, mobile, schemat, budżet, materiały); nowe powiązania z zadaniem zawsze przez `userTaskId`
- `schema-pole` `UserTask.legacySubtaskId` — tylko ślad migracji; nie używać w nowej logice

## 2026-10-31 — feat(zadania): etap 8 ujednolicenia - pozostali konsumenci Subtask na UserTask (schemat, mobile offline, AI, budzet, materialy, wersje), migracja roznic

### schema.prisma
- migracja `20261031180000_subtasks_to_user_tasks_delta` — dogrywa Subtaski założone / zmienione po deployu etapów 2–7 (idempotentnie po `schema-pole` `UserTask.legacySubtaskId`), od razu w formacie Od–Do; FK przepina tylko tam, gdzie wiersz nie wskazuje jeszcze zadania

### architektura / API
- `back-endpoint` `GET /schematics/subtask/:subtaskId` → `GET /schematics/user-task/:userTaskId`, `GET /schematics/subtask/:subtaskId/markers` → `GET /schematics/user-task/:userTaskId/markers` (po `UserTaskMarkerLink`)
- `back-endpoint` `POST /schematics/upload` — pole `userTaskId` zamiast `subtaskId`; `PATCH /schematics/markers/:id` — `userTaskId` (link `UserTaskMarkerLink`); odpowiedzi schematów niosą `userTask { id, title }` zamiast `subtask { id, name }`
- `back-serwis` budżet / materiały: `userTask` / `assignedUserTask { id, title }`; ekstrakcja AI materiałów proponuje `assignedUserTaskId` z zadań zamówienia; indeks wektorowy: źródło `user_task` zamiast `subtask`
- `back-funkcja` `cloneVersionData` — nie klonuje zadań (decyzja 1); budżet i materiały w klonie wskazują te same zadania
- nowe zamówienie: „Wizja lokalna” jako `UserTask` (odpowiedzialny = zakładający); DOCX wersji i analiza planu AI biorą zadania zamówienia
- `order-requirements`: zmiana nazwy pozycji projektu zmienia tytuł powiązanych zadań; usunięcie pozycji NIE kasuje zadań (tylko `requirementItemId = null`)
- `ui-modal` `AllTasksModal` — tylko UserTaski, etykieta statusu EXEC, przywrócenie = `TO_DO`
- mobile: `ui-widok` `MobileDashboard` — lista i szczegóły zadań (UserTask) z cache offline (`ui-hook` `useCachedUserTasks`, Dexie v5 `userTasks`), statusy EXEC, szybkie odhaczanie; zmiana statusu offline w outboxie `USER_TASK_STATUS`; sekcja `MobileUserTasks` wchłonięta przez dashboard
- schemat (desktop i mobile), kolejka uploadów, osierocone załączniki: `userTaskId` zamiast `subtaskId`

### słownik
- dodano `dexie-user-tasks`, `outbox-user-task-status`, `use-cached-user-tasks`, `replace-my-user-tasks`, `get-all-user-tasks`, `mobile-task-status-change`, `schematics-by-user-task-endpoint`, `markers-by-user-task-endpoint`
- zmieniono `mobile-user-task-on-day` — przeniesione do MobileDashboard.jsx
- usunięto `all-tasks-subtask-status`, `mobile-user-tasks`, `mobile-user-tasks-refresh-key`

### wytyczne
- `ui-stala` `SUBTASK_STATUS` (outbox) — gałąź tylko dla wpisów sprzed ujednolicenia; usunąć w etapie 9 razem z endpointem `/subtasks`

## 2026-10-31 — fix(zadania): etap 7 ujednolicenia - lista zadan wezla WBS zwraca Od (plannedStart) i respektuje widocznosc

### architektura / API
- `back-endpoint` `GET /my-tasks/by-wbs-node/:wbsNodeId` — zwraca `plannedStart` (bez niego szuflada pokazywała złe Od–Do, a TaskModal otwarty z listy brał Do jako Od i zapis przesuwał zadanie); filtr widoczności `visibilityWhere` jak w kalendarzu; sortowanie: otwarte najpierw, potem wg Od
- `back-endpoint` `GET /my-tasks/wbs-summary/:processNodeId` — liczniki na ikonie Zadania też wg widoczności oglądającego

## 2026-10-31 — feat(zadania): etap 6 ujednolicenia - kalendarz zamówienia tylko z UserTask, wszystkie statusy, kolor wg statusu, godzina na kafelku

### architektura / API
- `ui-sekcja` `TasksCalendarSection` — usunięto warstwę Subtasków (pobieranie `/subtasks/node`, zapis `/subtasks/batch`, `SubtaskModal`, drop pozycji projektu); zmigrowane zadania nie są już pokazywane podwójnie
- kalendarz pobiera `GET /my-tasks?status=ALL` i `GET /my-tasks/project/:id?status=ALL` — widać też zadania wykonane i odwołane (przekreślone)
- `ui-funkcja` `markUserTaskDone` — checkbox przełącza otwarte → DONE, zamknięte → TO_DO (zamiast chować zadanie)
- `ui-funkcja` `rescheduleUserTask` — przeciągnięcie zawsze przesuwa Od i Do o tyle samo dni, godzina zostaje
- `ui-widok` `CalendarView` — tylko UserTaski; kafelek w kolorze statusu, godzina Od w dniu startu, legenda statusów w pasku

### słownik
- dodano `task-tile-style` — `TASK_TILE_STYLE`, CalendarView.jsx

## 2026-10-31 — fix(przypomnienia): push dla serii cyklicznych co interwał, push nie gasi przypomnienia, tylko otwarte zadania

### schema.prisma
- dodano `schema-pole` `TaskReminder.lastPushedAt` — ostatnie wystąpienie wysłane pushem (osobny kursor od `lastFiredAt` okienka w aplikacji); migracja `20261031160000_task_reminder_last_pushed_at`

### architektura / API
- `back-funkcja` `dispatchReminders` (notification-cron, co minutę): push dla bieżącego wystąpienia (`reminderOccurrence`) nowszego niż `lastPushedAt`; seria cykliczna — push co interwał aż do `recurEnd`; jednorazowe — raz i ponownie po odłożeniu. Push NIE ustawia już `sentAt` (wcześniej pierwszy push gasił całą serię cykliczną i chował przypomnienie z okienka w aplikacji). Pomija zadania zamknięte (DONE / CANCELLED) i usunięte
- dodano `back-funkcja` `reminderOccurrence` — wspólne liczenie wystąpienia dla pushy i `getDueReminders`
- odłożenie serii cyklicznej (snooze) przesuwa też `lastPushedAt` — push milknie na ten sam czas co okienko

### słownik
- dodano `task-reminder-last-pushed-at` — schema.prisma; `reminder-occurrence` — user-tasks.service.ts

### wytyczne
- `schema-pole` `TaskReminder.sentAt` — ustawia WYŁĄCZNIE „Zamknij” (dismiss) użytkownika; wysyłka push przesuwa tylko `lastPushedAt`

## 2026-10-31 — feat(zadania): zadanie Od–Do (data + godzina, także kilkudniowe) i wybór węzła WBS z drzewa

### schema.prisma
- zmieniono znaczenie `schema-pole` `UserTask.plannedStart` / `UserTask.plannedEnd` / `UserTask.durationMinutes`: `plannedStart` = Od (początek wydarzenia w Outlooku, przypomnienie), `plannedEnd` = Do (termin w MS To Do, przeterminowanie), `durationMinutes` = minuty od Od do Do (ustawione = zadanie ma godzinę). Dotąd `plannedEnd` niósł początek wydarzenia, a `durationMinutes` jego długość
- migracja `20261031150000_user_task_start_end`: zmigrowane Subtaski — Od = pierwszy dzień 8:00, Do = ostatni dzień 9:00; pozostałe zadania z godziną — `plannedStart := plannedEnd`, `plannedEnd += durationMinutes`

### architektura / API
- dodano `back-funkcja` `taskStart` — `plannedStart ?? plannedEnd`; od niego startuje wydarzenie Outlook (`syncCalendarEvent`) i przypomnienie (`syncReminderForTask`)
- MS To Do: przesunięcie terminu w To Do przesuwa o tyle samo `plannedStart` (zadanie kilkudniowe zachowuje długość)
- MS To Do: zadanie z godziną dostaje przypomnienie `reminderDateTime` = Od (czas polski, `isReminderOn: true`) — przy utworzeniu, zmianie Od/Do i pushu z synchronizacji; bez godziny `isReminderOn: false` (`back-funkcja` `toTodoReminder`)
- `ui-modal` `TaskModal` — pola Od i Do (data + godzina, co 30 min) zamiast terminu + czasu trwania; przesunięcie Od przesuwa Do o tyle samo; koniec musi być po początku
- dodano `ui-dropdown` `WbsNodeTreePicker` — wybór węzła z rozwijanego drzewa z wyszukiwarką (klik w nazwę przypisuje), zamiast `<select>` z pełnymi ścieżkami
- kalendarz zamówienia: zadanie widoczne w każdym dniu od Od do Do; przeciągnięcie przesuwa Od i Do razem; szuflada WBS pokazuje „Od–Do”

### słownik
- dodano `task-start`, `to-todo-reminder` — user-tasks.service.ts; `task-modal-start`, `task-modal-end` — TaskModal.jsx; `wbs-node-tree-picker`, `wbs-node-tree-expanded` — WbsNodeTreePicker.jsx
- usunięto `wbs-node-options`

### wytyczne
- `schema-pole` `UserTask.plannedEnd` — to KONIEC zadania (termin); początek zawsze przez `taskStart()` / `plannedStart`, nigdy `plannedEnd`

## 2026-10-31 — feat(zadania): etap 5 ujednolicenia — jeden modal zadania (TaskModal) w kalendarzu i w WBS (v2026.10.31.1005)

### architektura / API
- dodano `ui-modal` `TaskModal` (TaskModal.jsx) — tworzenie i edycja UserTask: tytuł, węzeł WBS (wymagany dla zadania z zamówieniem), komentarz, status z `EXEC_STATUS_META`, odpowiedzialny, termin + godzina (`TaskTimePicker`, domyślnie 8:00, bez opcji „bez godziny”) + czas trwania, widoczność, kategoria, faza, szablony
- kalendarz zamówienia (`ui-sekcja` `TasksCalendarSection`): klik w dzień i klik w kafelek zadania otwierają `TaskModal`; usunięto `ui-modal` `UserTaskEditModal`
- szuflada „Zadania” węzła WBS (`ui-sekcja` `WbsTasksDrawer`): lista zadań (status, termin z godziną, odpowiedzialny) + „Dodaj zadanie” otwierający `TaskModal` z węzłem tego wiersza; usunięto inline formularz, edycję komentarza i zmianę odpowiedzialnego w wierszu (są w modalu)
- dodano `back-endpoint` `GET /my-tasks/templates` i `POST /my-tasks/templates` (upsert po nazwie) — szablony zadań (`SubtaskTemplate`) dostępne bez modułu `subtasks`
- `back-endpoint` `GET /my-tasks/by-wbs-node/:wbsNodeId` zwraca też `nodeId`, `wbsNodeId`, `durationMinutes`, `msEventId`, `visibilityType`, `category`, `phase`, `wbsNode` (edycja w modalu)
- `ui-dropdown` `TaskTimePicker` — prop `allowEmpty` (domyślnie true)
- odpowiedzialny tylko z zespołu zamówienia: `ui-dropdown` w `TaskModal` pokazuje wyłącznie `GET /my-tasks/project-team/:id` (dotychczasowy odpowiedzialny spoza zespołu — widoczny, nie do wybrania); `back-endpoint` `POST /my-tasks` i `PATCH /my-tasks/:id` odrzucają osobę spoza zespołu (400), `POST` sprawdza też autora wskazanego jako odpowiedzialny

### słownik
- dodano `task-modal`, `task-modal-people`, `task-modal-initial-when`, `wbs-node-options`, `task-visibility-options`, `task-modal-description`, `task-modal-wbs-node-id`, `task-modal-save-as-template` — TaskModal.jsx
- dodano `task-status-codes`, `closed-task-status-codes`, `is-task-closed` — wbsConstants.js
- dodano `tasks-calendar-new-task-date` — TasksCalendarSection.jsx; `wbs-task-modal` — WBSHybridTable.jsx
- dodano `user-tasks-templates`, `user-tasks-save-template`, `user-tasks-templates-endpoint`, `user-tasks-save-template-endpoint`
- usunięto `user-task-edit-modal`, `user-task-edit-time`, `user-task-edit-description`, `user-task-edit-duration`, `wbs-task-assignee`, `wbs-task-comment`, `wbs-task-save-comment`, `wbs-new-task-comment`, `wbs-new-task-alarm`, `wbs-new-task-time`, `wbs-new-task-duration`, `wbs-task-team`, `wbs-task-option-style`

### wytyczne
- `ui-modal` `TaskModal` — jedyny formularz zadania; nowe miejsca tworzenia/edycji zadań używają go zamiast własnych formularzy
- `back-funkcja` `resolveAssignee` — zadanie z zamówieniem można powierzyć tylko osobie z `projectTeam` (właściciel + `Team.orderNodeId`)

## 2026-10-31 — feat(zadania): etap 4 ujednolicenia — backend UserTask ze statusami EXEC, polami harmonogramu i widocznością

### architektura / API
- `back-endpoint` `GET /my-tasks/project/:processNodeId?status=` — dodano `status=ALL` (kalendarz zamówienia: wszystkie zadania, kolor wg statusu); `OPEN` = TO_DO / IN_PROGRESS / ON_HOLD, `DONE` = DONE / CANCELLED; lista filtrowana wg `UserTask.visibilityType` i ról oglądającego (`back-funkcja` `visibilityWhere`)
- `back-endpoint` `POST /my-tasks` i `PATCH /my-tasks/:id` — przyjmują `status` (kody EXEC; stary `OPEN` = `TO_DO`, nieznany → 400), `visibilityType`, `category`, `phase`, `requirementItemId`, `isAiGenerated`, `isApproved`; PATCH także `wbsNodeId` (wybór węzła w modalu)
- `GET /my-tasks` i przypomnienia (`getDueReminders`) — „otwarte” = `OPEN_TASK_STATUSES` zamiast `status = 'OPEN'`
- MS To Do: `back-funkcja` `toTodoStatus` (DONE / CANCELLED → completed), `back-funkcja` `fromTodoStatus` (notStarted nie nadpisuje IN_PROGRESS / ON_HOLD, completed nie nadpisuje CANCELLED)
- zadanie `source = SUBTASK_MIGRATION`: bez wydarzenia w Outlooku; pierwsza edycja zmienia `source` na IGNITE i — gdy zadanie otwarte — tworzy przypomnienie, wpis w MS To Do i wydarzenie (`back-funkcja` `activateMigratedTask`)
- wersjonowanie: `createVersion` i `setActiveVersion` przepinają `UserTask.wbsNodeId` na węzły aktywnej wersji po korzeniu klonu (`back-funkcja` `moveTasksToVersion`); zadania nie są klonowane

### słownik
- dodano `task-statuses`, `open-task-statuses`, `closed-task-statuses`, `normalize-task-status`, `to-todo-status`, `status-filter`, `task-visibility-types`, `task-viewer`, `visibility-where`, `schedule-data`, `user-tasks-activate-migrated-task` — user-tasks.service.ts
- dodano `from-todo-status` — task-sync.service.ts
- dodano `move-tasks-to-version` — versioning.service.ts

### wytyczne
- `back-stala` `TASK_STATUSES` — jedyne dozwolone statusy zadania; porównania „otwarte / zamknięte” zawsze przez `OPEN_TASK_STATUSES` / `CLOSED_TASK_STATUSES`, nigdy `status === 'OPEN'`

## 2026-10-31 — feat(zadania): etap 3 ujednolicenia — migracja danych subtasks → user_tasks

### schema.prisma
- zmieniono `schema-pole` `UserTask.status` — domyślnie `TO_DO` zamiast `OPEN`; kody z `EXEC_STATUS_META` (TO_DO / IN_PROGRESS / ON_HOLD / DONE / CANCELLED)
- migracja `20261031130000_subtasks_to_user_tasks`: OPEN → TO_DO w istniejących zadaniach; Subtaski z wersji aktywnej (albo baseline) → `UserTask` z `source = SUBTASK_MIGRATION`, `legacySubtaskId`, terminem 8:00 / 60 min, bez osoby → andrzej@gigatel.app, `wbsNodeId = NULL`; przepięcie `userTaskId` w budżecie, schematach, znacznikach, materiałach i linkach znaczników
- podgląd bez zapisu: `test/migracja-zadan-dryrun.sql`

### wytyczne
- `schema-pole` `UserTask.source` = `SUBTASK_MIGRATION` — zadanie bez syncu do MS To Do / Outlooka i bez przypomnień, dopóki ktoś go nie edytuje; `DONE` / `CANCELLED` nigdy nie trafiają do MS
- `schema-pole` `UserTask.status` — backend wdrażany RAZEM z tą migracją (stary kod filtruje po `OPEN`); przed deployem `/srv/apps/erp/backup-db.sh`

## 2026-10-31 — feat(zadania): etap 2 ujednolicenia Subtask → UserTask — pola harmonogramu w UserTask i FK userTaskId

### schema.prisma
- dodano pola `schema-pole` `UserTask.visibilityType` (domyślnie ALL), `UserTask.category`, `UserTask.phase`, `UserTask.requirementItemId`, `UserTask.isAiGenerated`, `UserTask.isApproved` — przejmują formanty `Subtask`
- dodano `schema-pole` `UserTask.legacySubtaskId` (unique) — id źródłowego wiersza `subtasks` przy migracji danych (etap 3)
- dodano `schema-pole` `BudgetLineItem.userTaskId`, `SchematicDocument.userTaskId`, `SchematicMarker.userTaskId`, `MaterialRequirement.assignedUserTaskId` — następcy FK do `Subtask`, wszystkie `onDelete: SetNull`
- dodano `schema-model` `UserTaskMarkerLink` (`user_task_marker_links`) — następca `SubtaskMarkerLink`
- stare kolumny `subtaskId` / `assignedSubtaskId` i model `Subtask` zostają do etapu 9
- migracja `20261031120000_user_task_subtask_fields`

### słownik
- dodano anchory pól i relacji `user-task-*`, `user-task-marker-link*`, `budget-line-item-user-task*`, `schematic-document-user-task*`, `schematic-marker-user-task*`, `mat-req-assigned-user-task*`

### wytyczne
- `schema-model` `UserTask` — NIE jest klonowany z wersją projektu; nowa aktywna wersja przepina `wbsNodeId` zadań na sklonowane węzły (plan: docs/PLAN-UJEDNOLICENIE-ZADAN.md, decyzja 1)
- `schema-pole` `BudgetLineItem.userTaskId` — `SetNull`, nie `Cascade` jak przy `subtaskId`: usunięcie zadania nie może kasować pozycji budżetu

## 2026-10-30 — feat(onedrive): „Otwórz w OneDrive” otwiera przeglądarkę folderu zamówienia w modalu (v2026.10.30.2326)

### architektura / API
- dodano `back-endpoint` `GET /onedrive/items/:nodeId?itemId=` — zawartość folderu zamówienia (foldery, potem pliki); `itemId` spoza folderu → 403
- `back-endpoint` `GET /onedrive/content/:nodeId` — podgląd pliku tylko w obrębie folderu zamówienia (wcześniej dowolny `itemId` z dysku)
- dodano `back-funkcja` `listNodeItems` i `back-funkcja` `assertInNodeFolder` (porównanie `parentReference.path` z Graph)
- dodano `ui-modal` `OneDriveBrowserModal` — breadcrumb od folderu zamówienia bez wyjścia wyżej, podgląd plików w `DocumentViewer`; „Otwórz w OneDrive” w `DashboardPage` otwiera modal zamiast onedrive.live.com

### słownik
- dodano `onedrive-list-node-items`, `onedrive-assert-in-node-folder` — onedrive.service.ts
- dodano `onedrive-node-items-endpoint` — onedrive.controller.ts
- dodano `onedrive-browser-modal`, `onedrive-browser-stack` — OneDriveBrowserModal.jsx
- dodano `show-onedrive-browser` — DashboardPage.jsx

### wytyczne
- `back-funkcja` `assertInNodeFolder` — każdy endpoint przyjmujący `itemId` OneDrive dla zamówienia musi go wołać, inaczej da się czytać cały dysk konta wspólnego

## 2026-10-30 — feat(onedrive): folder zamówienia i konto wspólne MS tylko dla osób z listy uprawnionych (v2026.10.30.2319)

### architektura / API
- dodano `back-stala` `ONEDRIVE_MANAGER_EMAILS` (andrzej@gigatel.app, aromanowicz@europrim.com.pl, a.romanowicz@airtel.com.pl), `back-funkcja` `canManageOneDrive` i `back-guard` `OneDriveManagerGuard` (onedrive-manager.guard.ts)
- `back-endpoint` `POST /onedrive/set-folder` i `POST /onedrive/structure/:nodeId` — `OneDriveManagerGuard`; spoza listy (także admin) dostaje 403
- `back-endpoint` `DELETE /onedrive/disconnect` i `DELETE /ms-todo/disconnect` — osoba spoza listy nie może odłączyć konta, które jest kontem wspólnym (403); własne konto (MS To Do) odłącza każdy
- `back-endpoint` `GET /onedrive/status` zwraca dodatkowo `canManage`
- dodano `back-funkcja` `sharedTokenRecord` (wspólny wybór konta dla `getSharedToken`/`getStatus`/odłączania) i `back-funkcja` `assertCanDisconnect`
- `ui-dropdown` menu OneDrive w `DashboardPage` — bez `canManage` widać tylko „Otwórz w OneDrive”; klik w przycisk bez przypisanego folderu nic nie robi (`ui-stan` `oneDriveCanManage`)
- `ui-sekcja` `MsAccountPanel` — pokazuje komunikat, gdy odłączenie zostało odrzucone

### słownik
- dodano `onedrive-shared-token-record` — `sharedTokenRecord`, onedrive.service.ts
- dodano `onedrive-assert-can-disconnect` — `assertCanDisconnect`, onedrive.service.ts
- dodano `onedrive-manager-emails`, `can-manage-onedrive`, `onedrive-manager-guard` — onedrive-manager.guard.ts
- dodano `onedrive-can-manage` — `oneDriveCanManage`, DashboardPage.jsx

### wytyczne
- `back-endpoint` odłączanie konta MS — każda nowa droga kasująca `UserMsToken` musi wołać `assertCanDisconnect`, inaczej osoba spoza listy odetnie pliki zamówień wszystkim
- `back-stala` `ONEDRIVE_MANAGER_EMAILS` — uprawnienia OneDrive zamówień idą po adresie e-mail, nie po roli; frontend nie trzyma kopii listy, bierze `canManage` z `/onedrive/status`
- `back-guard` `RolesGuard` — role pochodzą z bazy (JwtStrategy.validate), nie z payloadu JWT

## 2026-10-30 — feat(drzewo): drag&drop w lewej belce — zmiana kolejności węzłów i przenoszenie na najwyższy poziom + przycisk „Moje konto” w belce (v2026.10.30.2147)

### schema.prisma
- dodano `schema-pole` `ProcessNode.sortOrder` (Int, default 0) — kolejność wśród rodzeństwa; remis → `createdAt`
- migracja `20261030220000_process_node_sort_order`

### architektura / API
- `back-endpoint` `PATCH /process-tree/:id/move` przyjmuje `targetId` + `position` (`before` | `after` | `inside`); before/after = rodzeństwo targetId (także na najwyższym poziomie, parentId = null), inside = ostatnie dziecko; stare `newParentId` nadal działa
- `back-stala` `CHILD_ORDER` — drzewo (korzenie i dzieci) sortowane po `sortOrder`, potem `createdAt`
- `ui-przycisk` „Moje konto” w sekcji System belki (dla każdego) — otwiera okno z połączeniem konta Microsoft, wcześniej dostępne tylko przez klik w „Zalogowany jako”
- `ui-sekcja` `DynamicSidebar` — górna/dolna ćwiartka wiersza = wstaw przed/po (niebieska linia), środek = do środka (ramka); na najwyższym poziomie widać też zamówienia, nie tylko foldery

### wytyczne
- `schema-pole` `ProcessNode.sortOrder` — przy pobieraniu dzieci/korzeni drzewa zawsze `orderBy: CHILD_ORDER`, inaczej drag&drop w belce nie ma efektu

## 2026-10-30 — feat(zadania): godzina zadania i wydarzenie w kalendarzu Outlook odpowiedzialnego + konto Microsoft w „Moje konto” (v2026.10.30.2138)

### schema.prisma
- dodano `schema-pole` `UserTask.durationMinutes` (Int?) — ustawione = `plannedEnd` niesie godzinę startu i zadanie ma wydarzenie w Outlooku
- dodano `schema-pole` `UserTask.msEventId` (String?) — id wydarzenia w kalendarzu odpowiedzialnego (Graph `/me/events`)
- migracja `20261030170000_user_task_outlook_event`

### architektura / API
- `back-endpoint` `POST /my-tasks` i `PATCH /my-tasks/:id` przyjmują `durationMinutes` (null = bez godziny, wydarzenie usuwane)
- nowy `back-serwis` `MsCalendarService` (moduł ms-todo) — create/update/delete wydarzeń; 401/403 NIE ustawia `needsReauth`
- `back-funkcja` `syncCalendarEvent` wołane przy tworzeniu, edycji, przepisaniu (usunięcie u starego, nowe u nowego), usunięciu, alarmie cyklicznym z datą „Do” i przy zmianie terminu z To Do
- `back-stala` `SCOPES` + `Calendars.ReadWrite`; odświeżanie tokenu przez `REFRESH_SCOPES` (`.default`), żeby konta bez nowej zgody nie traciły To Do/OneDrive
- termin do MS To Do wysyłany jako dzień w czasie polskim (`toTodoDue`) — koniec przesuwania dnia dla godzin przy północy
- UI: pola Godzina + Czas trwania w `ui-modal` `UserTaskEditModal` i w formularzu nowego zadania `ui-sekcja` `WbsTasksDrawer`
- połączenie z kontem Microsoft przeniesione ze strony Powiadomienia do `ui-modal` `MyAccountModal` (klik w „Zalogowany jako” w stopce paska bocznego); `back-endpoint` `GET /onedrive/callback` przekierowuje na `/?ms=connected|error` i okno otwiera się samo

### słownik
- dodano `user-task-duration-minutes`, `user-task-ms-event-id`, `user-tasks-sync-calendar-event`, `user-tasks-delete-calendar-event`, `to-todo-due`, `with-warsaw-day`, `ms-calendar-service`, `ms-calendar-event-input`, `to-warsaw-local`, `ms-calendar-payload`, `ms-calendar-create-event`, `ms-calendar-update-event`, `ms-calendar-delete-event`, `onedrive-refresh-scopes`, `user-task-edit-time`, `user-task-edit-duration`, `task-duration-options`, `wbs-new-task-time`, `wbs-new-task-duration`, `ms-account-panel`, `ms-account-confirm-disconnect`, `my-account-modal`, `my-account-open`
- usunięto `ms-todo-connection-state`, `ms-todo-connection-panel`

### wytyczne
- `schema-pole` `UserTask.durationMinutes` — sync z To Do (data bez godziny) nie może nadpisać godziny: `withWarsawDay` zachowuje godzinę, zmienia tylko dzień
- `back-serwis` `MsCalendarService` — przed deployem dodać w Azure uprawnienie Delegated `Calendars.ReadWrite` + Grant admin consent; bez tego wydarzenia się nie tworzą (tylko warn w logach)
- wykonane zadanie zostaje w kalendarzu Outlook; usunięcie zadania lub zdjęcie godziny usuwa wydarzenie

## 2026-10-27 — feat(wbs): usuwanie typu pozycji z listy domyślnych wartości zamówienia — brak stawki nie blokuje zapisu (v2026.10.27.2018)

### architektura / API
- `schema-json` `WbsLeafDefaults.data` — nowa flaga `excluded: true` per typ liścia (np. `{ fuel: { excluded: true } }`); backend zapisuje JSON bez zmian
- `ui-modal` „Domyślne wartości pozycji” — przycisk usuń / przywróć w każdym wierszu typu

### wytyczne
- `ui-funkcja` `getLeafDefaultFrom()` zwraca `null` dla typu z `excluded` — zmiana typu pozycji nie podstawia wtedy ceny ani narzutu
- `ui-funkcja` `leafDefaultsMissing()` pomija typy `excluded`; usunięte Paliwo zdejmuje też wymóg odległości do klienta, a `apply-fuel-defaults` nie rusza istniejących liści Paliwo

## 2026-10-25 — fix(onedrive): rozmiar pliku jako Float — pliki > 2 GB wywalały sync (INT4 overflow) + limit pobierania 20 MB (v2026.10.25.2048)

### schema.prisma
- zmieniono typ `schema-pole` `DriveFile.size` Int? → Float? — plik 3 347 592 417 B z OneDrive (projekt Durr) przekraczał INT4, `driveFile.create()` rzucał ConversionError
- zmieniono typ `schema-pole` `ProcessNode.fileSize` Int? → Float? — ten sam rozmiar trafia do dokumentu przy pobraniu
- migracja `20261025170000_file_size_float`

### architektura / API
- sync OneDrive nie pobiera dokumentów > 20 MB (`back-stala` `MAX_DOWNLOAD_BYTES`) — status `skipped` z komunikatem i linkiem do OneDrive

### słownik
- dodano `onedrive-max-download-bytes`

### wytyczne
- `schema-pole` rozmiary plików przechowuj jako Float (double, dokładny do 2^53), nie Int ani BigInt — BigInt nie serializuje się do JSON

## 2026-10-25 — Mobile: zadania filtrowane po wybranym dniu (v2026.10.25.1652)

### słownik
- dodano `mobile-user-task-on-day`

### wytyczne
- `ui-funkcja` `isUserTaskOnDay` — zadanie widoczne od `plannedStart` (bez niego od dnia utworzenia) do `plannedEnd` włącznie, daty lokalne (nie `toISOString`, bo termin o północy PL to poprzedni dzień w UTC); bez terminu tylko dziś; przeterminowane otwarte dochodzą do dzisiejszego dnia

## 2026-10-25 — Mobile: zadania (UserTask) w widoku Moje Zadania obok harmonogramu (v2026.10.25.1548)

### architektura / API
- `ui-sekcja` `MobileUserTasks` — mobilny widok „Moje Zadania” pokazuje otwarte zadania zalogowanego (`GET /my-tasks`) nad harmonogramem (`Subtask`); odhaczanie online, kopia offline w IndexedDB per użytkownik (`mobile-user-tasks:<sub>`)
- `back-endpoint` `GET /my-tasks` — zwraca `wbsNode { id, name }` (kontekst „projekt › pozycja”)

### słownik
- dodano `mobile-user-tasks`, `mobile-user-tasks-refresh-key`

### wytyczne
- `ui-widok` mobile „Moje Zadania” — dwa źródła: `UserTask` (zadania z WBS / Moje zadania / kalendarz) i `Subtask` (harmonogram); nowe typy zadań trzeba dopinać do obu widoków, desktopowego i mobilnego

## 2026-10-25 — Eksport PDF: strategia, zadania i Q&A per gałąź główna (v2026.10.25.0729)

### architektura / API
- `ui-funkcja` `buildStrategyTasksQaPdfArtifact` (nowy `utils/strategyTasksQaPdfExport.js`) — PDF: każda gałąź główna od nowej strony; Strategia (wpisy potomków, czcionka maleje z głębokością, nic większego niż nazwa gałęzi 17 px), Zadania (lista: zadanie + odpowiedzialny, otwarte i wykonane z `GET /my-tasks/project/:processNodeId`), Q&A (pary per pozycja, brak odpowiedzi wyróżniony)
- `ui-przycisk` „Strategia + zadania + Q&A” w pasku WBS obok „Q&A PDF” — przez `openExport` (pobierz / mail / OneDrive `reports`)

### słownik
- dodano `build-strategy-tasks-qa-pdf-artifact`, `strategy-tasks-qa-pdf-css`, `fetch-project-tasks-all`, `strategy-tasks-qa-pdf-export`, `strategy-tasks-qa-pdf-button`

### wytyczne
- `schema-pole` `WbsNode.strategy` gałęzi głównej — to złożenie wpisów dzieci; eksporty pokazują wpisy dzieci, a pole gałęzi tylko gdy dzieci nie mają strategii (inaczej treść dubluje się)

## 2026-10-25 — Zadania WBS: komentarz w wierszu zadania i alarm cykliczny (v2026.10.25.0544)

### architektura / API
- `back-endpoint` `GET /my-tasks/by-wbs-node/:id` — zwraca `description` zadania i `reminders` (aktywna seria alarmu cyklicznego)
- `ui-sekcja` `WbsTasksDrawer` — przycisk alarmu cyklicznego (`CyclicAlarmEditor` z `MyTasksModal`) przy zadaniach, za które odpowiada zalogowany
- `ui-sekcja` `WbsTaskComment` — komentarz w wierszu zadania w szufladzie Zadania; zapis na blur przez `PATCH /my-tasks/:id` (`description`)

### słownik
- dodano `wbs-task-comment`, `wbs-task-save-comment`

### wytyczne
- `back-serwis` `UserTasksService.createReminder` — alarm (także cykliczny) może ustawić odpowiedzialny lub zlecający; `TaskReminder.userId` = zawsze odpowiedzialny (`UserTask.userId`), u niego dzwoni push i jego MS To Do dostaje termin
- `schema-pole` `UserTask.plannedEnd` — zapis alarmu cyklicznego z datą „Do” (`POST /my-tasks/:id/reminders` z `intervalMinutes`) przesuwa termin zadania na tę datę (także w MS To Do)
- `schema-pole` `UserTask.description` — pełni rolę komentarza zadania (jeden na zadanie); edytuje odpowiedzialny lub zlecający, pozostali widzą tylko do odczytu

## 2026-10-24 — Wszystkie zadania: grupowanie po gałęziach WBS, nazwa gałęzi przy zadaniu (v2026.10.24.1951)

### architektura / API
- `back-endpoint` `GET /my-tasks/project/:processNodeId` — parametr `status` (OPEN/DONE) i pole `wbsPath` (nazwy od gałęzi top-level do węzła) przy każdym zadaniu
- `ui-modal` `AllTasksModal` — zadania WSZYSTKICH osób w projekcie (zamiast moich ze wszystkich projektów), sekcje per gałąź top-level, pod nazwą ścieżka w gałęzi i odpowiedzialny; cudze zadania tylko do odczytu; sekcje „Bez gałęzi” i „Harmonogram — podzadania” na końcu

### słownik
- dodano `UserTasksService.wbsPaths`, `all-tasks-branch-groups`

## 2026-10-24 — Zespół zamówienia jedynym źródłem widoczności zamówienia; kontakty: w zespole / zewnętrzny; modal „kto widzi” przy tworzeniu zamówienia (v2026.10.24.1943)

### schema.prisma
- dodano `schema-pole` `Team.orderNodeId` (String? @unique, FK → `process_nodes`, ON DELETE CASCADE) — zespół należący do zamówienia
- dodano `schema-relacja` `Team.orderNode` / `ProcessNode.orderTeam`
- migracja `20261024210000_order_team`: każde istniejące zamówienie dostaje zespół (nazwa = nazwa zamówienia, przy kolizji dopisek z id); członkowie = wszyscy, którzy dotąd mieli dostęp (właściciel, uprawnienia bezpośrednie, członkowie zespołów z uprawnień zamówienia i folderów `team` nad nim); zamówienia pod publicznym folderem → `public`; pozostałe `visibility = 'team'`; stare `NodePermission` osób/zespołów na zamówieniach zastąpione jednym wpisem VIEW dla zespołu zamówienia

### architektura / API
- `back-funkcja` `canSee` — zamówienie widzi wyłącznie ADMIN, właściciel, członek zespołu zamówienia albo wszyscy gdy publiczne; bez dziedziczenia z folderu; węzły wewnątrz zamówienia rozstrzyga najbliższe zamówienie; `canEdit` zamówienia = członkostwo
- drzewo: niewidoczny folder pokazuje się jako ścieżka do zamówień, w których zespole jest użytkownik (`getFolderPassthrough`)
- `back-endpoint` `POST /process-tree` przyjmuje `teamUserIds`, `isPublic` — zamówienie rodzi się z zespołem (autor zawsze w środku)
- dodano `back-endpoint` `GET /process-tree/:id/team` (członkowie, autor, publiczność; 403 dla spoza zespołu) i `PUT /process-tree/:id/team` (TREE_EDIT)
- `back-endpoint` `POST /process-tree/:id/contacts` — konto użytkownika (jeśli brak) + członek zespołu zamówienia zamiast NodePermission; `DELETE /process-tree/:id/contacts/:userId` — usuwa z zespołu (autora nie)
- zmiana nazwy zamówienia zmienia nazwę zespołu
- `GET /teams`, lista użytkowników i Szkolenia pomijają zespoły zamówień; edycja użytkownika (`teams.set`) zachowuje jego członkostwa w zespołach zamówień
- `GET /my-tasks/project-team/:processNodeId` — członkowie zespołu zamówienia (+ właściciel)
- lista „Właściciel” w WBS (Planowanie) i w Realizacja_new — członkowie zespołu zamówienia (`GET /process-tree/:id/team`) + kontakty zamówienia; wcześniej filtr po zespołach z `/users` po migracji gubił zespół zamówienia
- `ui-modal` `OrderTeamModal` — krok „kto widzi” przy tworzeniu zamówienia (AddNodeModal) i zamiast modalu uprawnień dla węzłów typu zamówienie
- `ui-sekcja` Kontakty (Informacje o zamówieniu): pasek zespołu zamówienia z „Zarządzaj”; przy każdym kontakcie „W zespole — widzi zamówienie” + „Usuń z zespołu” albo „Kontakt zewnętrzny — nie widzi” + „Dodaj do zespołu”; usunięcie kontaktu z listy usuwa go też z zespołu

### słownik
- dodano `Team.orderNodeId`, `Team.orderNode`, `ProcessNode.orderTeam`, `UpdateOrderTeamDto`, `canSee — gałąź zamówienia`, `getFolderPassthrough`, `uniqueTeamName`, `createOrderTeam`, `ensureOrderTeam`, `getOrderTeam`, `setOrderTeam`, `GET /process-tree/:id/team`, `PUT /process-tree/:id/team`, `OrderTeamModal`, `teamStep (AddNodeModal)`, `createNode (AddNodeModal)`, `orderTeam (RequirementsTab)`, `removeFromTeam`, `renderContactTeamStatus`, `pasek zespołu zamówienia w Kontaktach`

### wytyczne
- `schema-pole` `Team.orderNodeId` — widoczność i uprawnienia zamówienia biorą się WYŁĄCZNIE z zespołu zamówienia; nie dodawać `NodePermission` osób/zespołów na węzłach `order`
- `back-funkcja` `canSee` — folder nad zamówieniem nie daje dostępu do zamówienia; nowe ścieżki tworzenia zamówień muszą wołać `createOrderTeam`/`ensureOrderTeam`
- `ui-sekcja` kontakty — kontakt bez członkostwa w zespole to tylko wpis (figurant), nie widzi zamówienia

## 2026-10-24 — Zadania WBS: odpowiedzialny ≠ autor, MS To Do odpowiedzialnego, kalendarz projektu z zadaniami wszystkich (v2026.10.24.1900)

### schema.prisma
- dodano `schema-pole` `UserTask.createdById` (String?, FK → `users`, ON DELETE SET NULL) — autor/zlecający; `UserTask.userId` = odpowiedzialny
- dodano `schema-relacja` `UserTask.createdBy` / `User.createdUserTasks`; dotychczasowa relacja `user` nazwana `"UserTaskOwner"`
- migracja `20261024190000_user_task_created_by` (backfill `createdById = userId`)

### architektura / API
- `back-endpoint` `POST /my-tasks` przyjmuje `assigneeUserId` — zadanie trafia do MS To Do i przypomnień odpowiedzialnego
- `back-endpoint` `PATCH /my-tasks/:id` — edytuje odpowiedzialny ALBO autor; `assigneeUserId` przepisuje zadanie (usuwa wpis z To Do poprzedniego, tworzy u nowego, przenosi przypomnienie); pola DTO whitelistowane
- `back-endpoint` `DELETE /my-tasks/:id` — także autor; oznaczenie w To Do idzie tokenem odpowiedzialnego
- dodano `back-endpoint` `GET /my-tasks/project/:processNodeId` — otwarte zadania wszystkich osób w projekcie (z osobą i pozycją WBS)
- dodano `back-endpoint` `GET /my-tasks/project-team/:processNodeId` — zespół projektowy zamówienia: właściciel + użytkownicy i członkowie zespołów z `NodePermission` (aktywni); jedyne źródło listy odpowiedzialnych w szufladzie
- `ui-sekcja` `WbsTasksDrawer` — wybór odpowiedzialnego przy dodawaniu (domyślnie ja) i zmiana odpowiedzialnego na liście, tylko z zespołu projektowego (+ ja); „od: X” gdy zlecił ktoś inny; ciemne opcje listy (`OPTION_STYLE`), e-mail przy zdublowanych nazwiskach
- `ui-sekcja` kalendarz Planowanie → Zadania: zakresy „Ten projekt — wszyscy” (domyślny) / „Tylko moje” / „Wszystkie moje”; cudze zadania bez checkboxa i bez przeciągania, z nazwiskiem odpowiedzialnego

### słownik
- dodano `UserTask.createdById`, `UserTask.createdBy`, `User.createdUserTasks`, `UserTasksService.listForProject`, `resolveAssignee`, `findEditable`, `projectTeam`, `GET /my-tasks/project/:processNodeId`, `GET /my-tasks/project-team/:processNodeId`, `assigneeId`, `team`, `OPTION_STYLE`, `projectTasks`, `fetchProjectTasks`

### wytyczne
- `schema-pole` `UserTask.userId` — to ODPOWIEDZIALNY (jego To Do, jego przypomnienia, jego token Graph); autor jest w `createdById`. Wywołania Graph zawsze z `task.userId`, nie z id zalogowanego
- `back-funkcja` `findEditable` — prawo edycji/usunięcia zadania ma odpowiedzialny lub autor; reszta widzi tylko do odczytu

## 2026-10-24 — WBS: przyciski akcji pod nazwą, szuflada Zadania / Q&A zamiast kolumny Q&A (v2026.10.24.1840)

### schema.prisma
- dodano `schema-pole` `UserTask.wbsNodeId` (String?, FK → `wbs_nodes`, ON DELETE SET NULL, indeks) — zadanie przypięte do liścia/gałęzi WBS
- dodano `schema-relacja` `UserTask.wbsNode` / `WbsNode.userTasks`
- migracja `20261024120000_user_task_wbs_node`

### architektura / API
- dodano `back-endpoint` `GET /my-tasks/by-wbs-node/:wbsNodeId` — zadania WSZYSTKICH użytkowników przypięte do węzła WBS (z imieniem/nazwiskiem autora), otwarte najpierw
- `back-endpoint` `POST /my-tasks` przyjmuje `wbsNodeId`
- dodano `back-endpoint` `GET /my-tasks/wbs-summary/:processNodeId` — `{ [wbsNodeId]: { open, overdue, done } }` dla kolorowania ikony Zadania
- `ui-ikona` Zadania i Q&A w pasku akcji kolorowane stanem: czerwona = coś po terminie, pomarańczowa = coś niezamknięte, zielona = wszystko zamknięte, szara = brak wpisów; Q&A bez odpowiedzi = otwarte (bez terminów, więc nigdy czerwone)
- `ui-sekcja` pasek akcji (kopiuj/wklej/dodaj/karta materiałowa/zadania/Q&A/usuń) przeniesiony spod prawej krawędzi komórki pod nazwę węzła
- usunięto kolumnę Q&A z tabeli WBS (`TOTAL_COLS` 15/12 → 14/11); Q&A i Zadania otwierają jedną szufladę pod wierszem (`ui-stan` `nodeDrawerTab`), wykluczającą się z kartą materiałową
- usunięto `ui-modal` `QaModal`, `QaBranchModal`, `AddTaskModal` (zastąpione szufladą)
- `ui-sekcja` `QaBranchView` — Q&A gałęzi top-level edytowalne w szufladzie (dotąd podgląd read-only); zapis trafia do `qa` konkretnego dziecka

### słownik
- dodano `DRAWER_STATUS_COLOR`, `taskSummary`, `loadTaskSummary`, `UserTasksService.wbsSummaryForProcessNode`, `GET /my-tasks/wbs-summary/:processNodeId`, `QaBranchView`, `WbsTasksDrawer`, `nodeDrawerTab`, `toggleDrawerTab`, `toggleMaterialCard`, `wbs-node-action-bar`, `UserTask.wbsNodeId`, `UserTask.wbsNode`, `WbsNode.userTasks`, `UserTasksService.listForWbsNode`, `GET /my-tasks/by-wbs-node/:wbsNodeId`
- usunięto `QaModal`, `qaModalNode`, `qaBranchNode`, `QaBranchModal`, `addTaskNode`, `AddTaskModal`, `handleSubmit (AddTaskModal)`

### wytyczne
- `ui-sekcja` `WbsTasksDrawer` — cudze zadania tylko do odczytu; odhaczanie/usuwanie wyłącznie własnych (backend filtruje PATCH/DELETE po userId)
- `schema-pole` `UserTask.wbsNodeId` — zadania nie są klonowane przy snapshotach wersji; zostają przy węźle wersji roboczej

## 2026-10-21 — Szkolenia: przypisanie wielu pracowników × wielu typów szkoleń w jednym podejściu (v2026.10.21.2102)

### architektura / API
- dodano `PUT /trainings/user-trainings/bulk` {userIds, trainingTypeIds, completedAt, validUntil?, certificateNo?} — upsert każdej pary pracownik × typ w jednej transakcji; zwraca {total, created, renewed}
- modal „Przypisz szkolenia”: dwie listy z wyszukiwaniem fuzzy i checkboxami (pracownicy, typy), „zaznacz widoczne”, licznik par i odnowień
- przyciski „Przypisz szkolenie” / „Nowy typ szkolenia” przeniesione na lewo, pod opis strony

### wytyczne
- `back-funkcja` `bulkUpsertUserTrainings()` — `validUntil` podane wprost tylko przy jednym typie (inaczej 400); bez niego ważność liczy się osobno z `validityMonths` każdego typu. Limit 1000 par na żądanie

## 2026-10-21 — Szkolenia pracowników: macierz ważności, przypisanie do zamówień, alerty e-mail do ADMIN-ów (v2026.10.21.2012)

### schema.prisma
- dodano model `TrainingType` (`name` unique, `code`, `validityMonths` — NULL = bezterminowe, `description`) — rodzaj szkolenia / uprawnień
- dodano model `TrainingTypeOrder` (PK `trainingTypeId` + `orderId`) — zamówienia, dla których szkolenie jest wymagane
- dodano model `UserTraining` (`completedAt`, `validUntil` — @db.Date, `certificateNo`; unique `userId` + `trainingTypeId`) — aktualne szkolenie pracownika, odnowienie nadpisuje wpis
- dodano model `UserOrder` (PK `userId` + `orderId`) — pracownik przypisany do zamówienia (kolumna „Zamówienia” w Szkoleniach)
- dodano modele `TrainingAlertRun` (historia wysyłek) i `TrainingAlertLog` (`key` unique — wysłane progi, żeby nie dublować maili)
- dodano relacje `User.trainings`, `User.assignedOrders`, `ProcessNode.requiredTrainings`, `ProcessNode.assignedUsers`
- dodano pola w `SystemNotificationSettings`: `trainingAlertsEnabled`, `trainingAlertStages` (Json), `trainingAlertWarnDays`, `trainingAlertHour`, `trainingAlertMode` (PROGI / DAILY / ONCE), `trainingAlertIncludeMissing`
- migracja `20261021200000_trainings` (prod: `migrate deploy` przy starcie; dev: zastosowana ręcznie + wpis w `_prisma_migrations`)

### architektura / API
- nowy moduł `TrainingsModule` (`/trainings`, tylko ADMIN): `GET overview`, `POST/PATCH/DELETE types`, `PUT user-trainings`, `DELETE user-trainings/:id`, `PUT users/:userId/orders`, `GET/PATCH alerts/settings`, `GET alerts/preview`, `GET alerts/runs`, `POST alerts/send-test`, `POST alerts/run`
- `TrainingAlertsCronService` — co godzinę; o godzinie z ustawień (czas polski) raz dziennie wysyła zbiorczy mail do aktywnych ADMIN-ów przez globalny SMTP. Zmienna `TRAINING_ALERTS_CRON=false` wyłącza automat (ustawiona lokalnie na dev w `docker-compose.override.yml`)
- `orderClosureState()` (backend, `common/order-closure.util.ts`) — lustro frontowego `stanZamkniecia()`; zamówienie zamknięte nie generuje alertów
- front: strona `/szkolenia` (`TrainingsPage`) z zakładkami Pracownicy / Typy szkoleń / Powiadomienia e-mail; szuflada „Użytkownicy” w pasku bocznym (Lista użytkowników + Szkolenia); kafel „Szkolenia” w widoku tabletowym (ADMIN)
- eksport Excel (`exportTrainingsExcel`) — wiersze widoczne po filtrach, arkusze „Szkolenia” (macierz) i „Szczegóły”

### wytyczne
- `schema-model` `UserTraining` — jeden wpis na parę pracownik × typ; „Odnów” nadpisuje `completedAt`/`validUntil`, historii odnowień nie ma
- `schema-pole` `UserTraining.validUntil` — kolumna @db.Date: daty z frontu przychodzą jako RRRR-MM-DD i zapisują się jako północ UTC (`parseIsoDay`), porównania dni robić na datach kalendarzowych w strefie Europe/Warsaw (`warsawNow`, `todayIso`)
- `back-funkcja` `computeAlerts()` — aktywne zamówienie = etap z `trainingAlertStages` i NIE zamknięte; alert = przypisany pracownik × szkolenie wymagane przez zamówienie, wygasłe lub kończące się w progu. Mail idzie tylko, gdy jest choć jedna NOWA pozycja (`TrainingAlertLog.key`), ale zawiera wszystkie bieżące
- `back-env` `TRAINING_ALERTS_CRON` — na dev zawsze `false`: baza dev to kopia produkcji z prawdziwymi adresami adminów
- `ui-funkcja` `visibleRows()` — jedno źródło dla macierzy i eksportu Excel; pracownik bez żadnego szkolenia nie pojawia się na liście

## 2026-10-21 — Realizacja_new: statusy wykonania „Odebrane protokołem” i „Zafakturowane”, zamknięcie zamówienia (v2026.10.21.1952)

### architektura / API
- `WbsNode.execStatus` — nowy kod `INVOICED` („Zafakturowane”, faktura do klienta za pozycję odebraną); `HANDED_OVER` ma etykietę „Odebrane protokołem”. Backend nie waliduje kodów osi, migracja niepotrzebna
- bilans wykonania (Realizacja_new, stara Realizacja, arkusz „Podsumowanie” eksportu Excel) — nowy przekrój „Zafakturowane”
- Realizacja_new: plakietka „Zamówienie zamknięte” / „odebrane protokołem X z Y” nad tabelą

### wytyczne
- `ui-funkcja` `stanZamkniecia()` — zamówienie jest zamknięte, gdy każda pozycja z osią wykonania ma `HANDED_OVER` albo `INVOICED`; nie liczą się `CANCELLED`, `UNFINISHED`, pozycje odrzucone w planie i liście bez osi wykonania. Stan wyliczany, nie zapisywany; zamknięte zamówienie nie jest aktywnym projektem (alerty szkoleń go pomijają)
- `ui-stala` `EXEC_STATUS_META.INVOICED` ≠ `PURCHASE_STATUS_META.INVOICED` — ten sam kod na dwóch różnych osiach: faktura do klienta vs faktura dostawcy

## 2026-10-17 — Realizacja: status wpisu planowy / pozaplanowy / prognozowany, wynik zamówienia z przychodu oferty (v2026.10.17.1852)

### schema.prisma
- dodano enum `LeafActualStatus` (PLANNED, UNPLANNED, FORECAST)
- dodano pole `status LeafActualStatus @default(PLANNED)` w modelu `LeafActual` — status wpisu; prognozowany = koszt, który dopiero przyjdzie
- usunięto pole `isSurplus` z modelu `LeafActual` — migracja `20261017120000_leaf_actual_status` przepisuje `isSurplus = true` na `UNPLANNED`

### architektura / API
- `POST /leaf-actuals`, `PATCH /leaf-actuals/:id` — pole `status` (PLANNED / UNPLANNED / FORECAST) zamiast `isSurplus`; nieznana wartość → 400
- `GET /orders/:nodeId/comparison` — pomija wpisy prognozowane (porównanie pokazuje koszty poniesione)
- Realizacja_new: kolumna „Status” w szufladzie (trzy przyciski przy dodawaniu, plakietka po zapisie), blok „Wynik zamówienia” w analizie: przychód z oferty, koszt planowy / pozaplanowy / prognozowany, koszt całkowity, wynik i marża
- Realizacja_new: kolumny „Zakup / wykonanie” i „Δ ilość” usunięte, „Ilość wyceny” → „Planowana ilość”, „Koszt jedn. wyceny” → „Planowany koszt jedn.”
- eksport Excel realizacji: kolumna „Rozliczenie” → „Status”, kategorie planowy / pozaplanowy / prognozowany (bursztynowe tło), powód „oznaczony ręcznie”
- eksport Excel realizacji, arkusz „Realizacja”: nowe kolumny Koszt planowy / pozaplanowy / prognozowany i Przychód z oferty (z sumą)
- eksport Excel realizacji, arkusz „Podsumowanie”: sekcja „Wynik zamówienia” (koszty wg statusów → koszt całkowity → przychód → wynik → marża, żywe formuły, kolory czcionek jak w aplikacji); zdania „Analizy” rozdzielają koszty poniesione i prognozowane i podają wynik
- eksport Excel realizacji, „Podsumowanie”: tabela „Porównanie wyników” (wynik planowany, bieżący, zysk nadzwyczajny / strata); „niezrealizowany budżet” zastąpiony „zyskiem nadzwyczajnym”
- Realizacja_new: usunięty rząd kafli Wycena / Zakupy zrealizowane / Pozostaje do wydania / Dni niezrealizowane / Wykonane-odebrane
- eksport Excel realizacji: „wycena” → „koszt planowany” we wszystkich arkuszach i zdaniach analizy; powody „bez kosztu planowanego”, „usunięta z planu”
- eksport Excel realizacji: kolumny „Podzakres” usunięte ze wszystkich arkuszy (zostaje „Zakres”); Zakupy: „Planowy koszt jednostkowy”
- eksport Excel realizacji: kolumny kosztowe kolorowane we wszystkich arkuszach (plan pomarańcz, realizacja czerwień, Δ warunkowo wg znaku); „Porównanie globalne” w kolorach wyniku
- eksport Excel realizacji: „Koszt planowy / pozaplanowy” → „Poniesione koszty planowe / pozaplanowe”; „Prognoza wydatków” bez kolumn Prognoza i Δ do planu

### słownik
- zmieniono `schema-pole` `LeafActual.isSurplus` → `LeafActual.status` (@anchor leaf-actual-status), dodano `schema-enum` `LeafActualStatus`
- zmieniono `back-dto` `LeafActualInput.isSurplus` → `LeafActualInput.status`, dodano `back-stala` `LEAF_ACTUAL_STATUSES`
- zmieniono `ui-przycisk` `SurplusToggle` → `StatusPicker` (@anchor realization-new-status-picker)
- dodano `ui-stala` `ENTRY_STATUS` / `ENTRY_STATUS_META`, `ui-funkcja` `offerPriceOf`, `realizationOf.byStatus`, `ui-sekcja` `WynikZamowienia`, `ui-stala` `BURSZTYN_TLO`
- dodano `ui-stala` `KOLOR_WYNIKU`, `ui-kolumna` `realization-export-cost-by-status`, `ui-sekcja` `realization-export-result`, `ui-funkcja` `realization-export-totals-status`, `realization-export-analysis-status`
- usunięto `ui-stala` `deltaZamkniete` (@anchor realization-new-delta-zamkniete) razem z kaflem „Wykonane / odebrane”

### wytyczne
- `schema-pole` `LeafActual.status` — koszt całkowity pozycji = suma wpisów wszystkich trzech statusów; „poniesione” (zakupy zrealizowane, pokrycie wyceny) = tylko PLANNED + UNPLANNED
- `ui-sekcja` `realization-export-result` — koszty niższe od wyceny opisujemy jako zysk nadzwyczajny ponad wynik planowany, nigdy jako budżet „do wykorzystania” (wycena to sufit kosztów)
- `ui-funkcja` `offerPriceOf` — przychód z oferty pomija pozycje dodane po akceptacji (`_outOfBaseline`); ich kwota pokazywana osobno w opisie kafla

## 2026-10-07 — Eksport realizacji: gałęzie i podgałęzie w osobnych kolumnach, wiersze sortowane gałęziami (v2026.10.07.1900)

### architektura / API
- arkusze „Realizacja”, „Zakupy”, „Analiza zakupów” — kolumna „Przedmiot projektu” zastąpiona kolumnami „Gałąź”, „Podgałąź 1”, „Podgałąź 2”… (liczba = najgłębsza ścieżka w eksporcie)
- wiersze wszystkich arkuszy posortowane gałęziami (`porownajGalezie`), stabilnie — w gałęzi kolejność z ekranu
- formuły eksportu adresują kolumny po kluczu (`kol(arkusz, klucz)`), nie sztywnymi literami

### słownik
- dodano `ui-funkcja` `porownajGalezie` — sortowanie wierszy eksportu gałęziami (RealizationTab.jsx, @anchor realization-export-branch-sort)
- dodano `ui-kolumna` `realization-export-branch-cols` — kolumny gałęzi w eksporcie realizacji (RealizationTab.jsx)

### wytyczne
- `ui-funkcja` `eksportRealizacjiXlsx` — nowe formuły pisać przez `W()/Z()/AZ()/RZ()` (litera z klucza kolumny); litery na sztywno rozjadą się przy innej głębokości drzewa

## 2026-10-07 — Eksport realizacji: wartość oferty w Zakupach i Analizie zakupów ograniczona do ilości z wyceny, kolumna Koszt planowany (v2026.10.07.1815)

### architektura / API
- arkusz Excel „Zakupy” — nowa ukryta kolumna Y „Ilość wyceny”; „Wartość oferty” = MIN(ilość wpisu, ilość wyceny − wcześniejsze wpisy „w ofercie” tej pozycji) × cena ofertowa
- arkusz „Analiza zakupów” — sumy wartości oferty liczone z tak ograniczonych wierszy
- arkusz „Analiza zakupów” — nowa kolumna K „Koszt planowany” (ilość wyceny × koszt jedn. z baseline; 0 dla pozycji spoza baseline), suma w „Suma końcowa” oraz wiersz „Koszt planowany — cały baseline” (wszystkie pozycje zakupowe eksportu, także bez zakupów)

### słownik
- dodano `ui-funkcja` `realization-export-offer-cap` — limit wartości oferty do ilości z wyceny (RealizationTab.jsx)
- dodano `ui-kolumna` `realization-export-planned-cost` — Koszt planowany w Analizie zakupów (RealizationTab.jsx)

### wytyczne
- `ui-funkcja` `eksportRealizacjiXlsx` — wartość oferty pozycji nigdy nie przekracza ilość z wyceny × cena; zakup ponad plan bez znacznika nadmiarowy ma wartość oferty 0

## 2026-10-07 — Realizacja_new: wyraźna walidacja formularza wpisu i skrócone nazwy firm (v2026.10.07.1730)

### słownik
- dodano `ui-funkcja` `shortCompanyName` — nazwa firmy bez formy prawnej, tylko do wyświetlania (realizationShared.js, @anchor short-company-name)
- dodano `ui-stala` `BRAK_ETYKIETY_NEW` — etykiety brakujących pól formularza wpisu (RealizationNewTab.jsx, @anchor realization-new-missing-labels)

### wytyczne
- `ui-formularz` `EntryForm` (Realizacja_new) — niezapisany wpis musi być widoczny: czerwone obwódki brakujących pól + fokus na pierwszym; drobny napis wyglądał jak zapisany wiersz
- `ui-funkcja` `shortCompanyName` — tylko na ekranie; w bazie i w dymku zostaje pełna nazwa

## 2026-10-06 — Eksport tabel oferty: ilość, j.m. i cena jednostkowa w tabeli Pozycje (Excel WBS3 + PDF) (v2026.10.06.1845)

### architektura / API
- `ui-funkcja` `buildWbsHtmlTable` (depth=3) — tabela PDF „Pozycje” ma kolumny Ilość, J.m., Cena jedn. (PLN) przed Ceną ofertową; pozycja zbierająca kilka liści ma te pola puste
- arkusz Excel „WBS3 - Szczegóły” — kolumny Ilość, J.m., Cena jedn. netto; Cena netto = formuła Ilość × Cena jedn., brutto/VAT liczone od niej

## 2026-10-06 — Pozycja ofertowana w częściach: cena z kilku pozycji ofert lub z całej oferty (v2026.10.06.1700)

### schema.prisma
- dodano model `MaterialRequirementOfferPart` (`material_requirement_offer_parts`) — części składające cenę jednego wymagania: `offerId`, `positionIdx` (NULL = cała oferta), `qty` (ilość części na 1 jedn. wymagania), `snapshot` (JSON), `sortOrder`; kaskada po `materialRequirementId`, `offerId` bez FK
- dodano relację `offerParts` w modelu `MaterialRequirement`
- migracja `20261006120000_mat_req_offer_parts`

### architektura / API
- dodano `back-endpoint` `PUT /material-requirements/:id/offer-parts` body `{ parts: [{ offerId, positionIdx|null, qty }] }` — zastępuje cały skład; pusta lista = usunięcie przypisania; jedna pozycja z qty=1 idzie starą ścieżką `assignOfferPosition`
- `budgetedPriceNetto` = Σ(cena części × qty); cała oferta = Σ(cena × ilość pozycji); `offerPositionSnapshot` dostaje zagregowany snapshot (`composite`, `lp` „1+2+całość”, `parts[]`) — stare widoki czytają go bez zmian
- `PATCH /:id/offer` i `DELETE /:id/offer` czyszczą części; `cloneVersionData` klonuje części na nowe ID wymagań
- `ui-modal` `OfferPartsModal` zastąpił listę rozwijaną `OfferPickerDropdown` w karcie produktu: wielokrotny wybór pozycji z wielu ofert + „Cała oferta”, ilość na część, suma na żywo; ołówek przy cenie otwiera edycję składu

### słownik
- dodano `mat-req-offer-parts`, `mat-req-offer-part` (+ 8 anchorów pól), `mat-req-put-offer-parts`, `set-offer-parts`, `build-offer-part-snapshot`, `offer-parts-modal`, `save-offer-parts`

### wytyczne
- `schema-model` `MaterialRequirementOfferPart` — źródło prawdy składu ceny; `MaterialRequirement.offerPositionSnapshot` to tylko kopia dla czytelników, nie edytuj go z pominięciem `setOfferParts`
- `schema-pole` `MaterialRequirementOfferPart.qty` — ilość części na 1 jedn. wymagania; dla całej oferty przy ilości wymagania N domyślnie 1/N (oferta pokrywa całą ilość)

## 2026-10-05 — Opis zakresu prac: okno w sekcji Oferta (układ, metryczka, treść, zakres ilościowy, PDF) (v2026.10.05.2310)

### architektura / API
- dodano `ui-modal` `ScopeDocumentModal` (zakładki: Układ — AI rozpoznanie, zatwierdzenie, łączenie/zmiana nazw/usuwanie pakietów i lokalizacji; Metryczka — tytuł, przedmiot, inwestor, ważność, gwarancja, czas prac, skrót i logo firmy Zamawiającego; Treść — edytory sekcji 1/2/4/6/7/8/9 z „AI od nowa"; Zakres ilościowy — podgląd tabeli i wybór pozycji drzewa, „AI: zaproponuj pozycje"); podgląd HTML i zapis PDF
- `ui-przycisk` „Opis zakresu prac" w pasku sekcji Oferta (UnifiedWbsPanel)
- `GET /scope-documents/:nodeId` zwraca `supplier` (id, skrót, logo) i ilości pozycji drzewa; `PATCH` scala teksty pakietów per klucz (`null` = usuń)

### słownik
- dodano `scope-api`, `scope-document-modal`, `scope-document-open`, `scope-document-button`

### wytyczne
- `schema-json` `ScopeDocument.sections.packages` — kluczowane nazwą pakietu; zmiana nazwy/łączenie pakietów w UI przenosi teksty (stary klucz = null)

## 2026-10-05 — Opis zakresu prac: backend (AI układ/sekcje/pozycje, numer oferty, PDF) (v2026.10.05.2200)

### architektura / API
- dodano `back-modul` `ScopeDocumentsModule` z `back-controller` `ScopeDocumentsController` (`/scope-documents/:nodeId`):
  - `GET` — dokument + model z drzewa (pakiety, lokalizacje, macierz, zakres ilościowy, metryczka)
  - `PATCH` — teksty sekcji, układ, `layoutConfirmed`, `validityDays`, `warrantyMonths`, `workDuration`
  - `POST detect-layout` — AI: najwyższe gałęzie to pakiety czy lokalizacje; łączy warianty tej samej funkcji w jeden pakiet
  - `POST generate` — AI: tytuł, przedmiot, inwestor, sekcja 1 (Cel projektu + parsowana dokumentacja z Qdrant), 2 (strategie), 4 (opis pakietów); `only` wymusza nadpisanie wskazanych sekcji
  - `POST suggest-items` — AI wybiera kluczowe elementy (unikalne nazwa+j.m.) → `showInScope=true`
  - `GET preview` — HTML dokumentu; `POST pdf` — numer oferty (raz), wersja +1, PDF do dokumentów zamówienia (kategoria `clientOffer`)
- `PATCH /wbs-nodes/:id` przyjmuje `showInScope`
- `PATCH /suppliers/:id` przyjmuje `shortCode` (3 litery A-Z); dodano `POST/GET /suppliers/:id/logo`
- szablon PDF `buildScopeDocumentHtml` — stała struktura: metryczka + 9 sekcji (pusta = „—"), podpisy

### słownik
- dodano anchory modułu `scope-documents` (serwis, kontroler, 7 endpointów, `build-scope-document-html`, `derive-short-code`, `assign-offer-number` …) oraz `suppliers-set-logo`, `suppliers-logo-file`, `suppliers-logo-upload-endpoint`, `suppliers-logo-get-endpoint`

### wytyczne
- `back-funkcja` `loadRequirements` (scope) — wymagania wersji uzupełniane polami z wiersza bazowego (PM i cel bywają tylko tam)
- `back-funkcja` `assignOfferNumber` — skrót z firmy Zamawiającego (`Supplier` po NIP/nazwie); brak skrótu = wyliczony z nazwy i zapisany w firmie
- `back-funkcja` `savePdf` — zapis wysyła plik na OneDrive zamówienia (`clientOffer`); na dev (kopia prod) testować na zamówieniu bez `oneDriveFolderId`

## 2026-10-05 — Opis zakresu prac: model danych (skrót i logo firmy, flaga pozycji w zakresie, dokument i licznik numerów ofert) (v2026.10.05.2000)

### schema.prisma
- dodano `schema-pole` `Supplier.shortCode` — 3 litery (A-Z, bez polskich znaków), prefiks numeru oferty `SKR/n/RRRR`
- dodano `schema-pole` `Supplier.logoPath` — logo Zamawiającego w nagłówku Opisu zakresu
- dodano `schema-pole` `WbsNode.showInScope` (domyślnie false) — pozycja w tabeli „Zakres ilościowy"
- dodano `schema-model` `ScopeDocument` (jeden na zamówienie, `nodeId` unique) — numer oferty, `revision`, `validityDays` (30), `warrantyMonths` (24), `workDuration`, `layout` (JSON: pakiety/lokalizacje), `layoutConfirmed`, `sections` (JSON teksty sekcji), `documentId`
- dodano `schema-model` `OfferNumberCounter` (`year` PK, `lastNumber`) — wspólny licznik numerów ofert w roku
- dodano `schema-relacja` `ProcessNode.scopeDocument`
- migracja `20261005200000_scope_document`

### architektura / API
- `cloneVersionData` klonuje `WbsNode.showInScope`; `GET /wbs-nodes/unified` zwraca `showInScope`

### słownik
- dodano `supplier-short-code`, `supplier-logo-path`, `wbs-node-show-in-scope`, `process-node-scope-document`, `scope-document*`, `offer-number-counter*`

### wytyczne
- `schema-pole` `ScopeDocument.offerNumber` — nadawany raz przy pierwszym zapisie PDF (inkrement `OfferNumberCounter` w transakcji), potem niezmienny; `revision` rośnie przy każdym zapisie
- `schema-json` `ScopeDocument.sections` — edycje żyją tylko w dokumencie, nie nadpisują `OrderRequirements.projectGoal` ani `WbsNode.strategy`
- `schema-pole` `WbsNode.showInScope` — ilości w tabeli liczyć z mnożnikiem pakietów (`groupQtyFactor`), nie z surowego `quantity`

## 2026-10-04 — Ilość gałęzi grupującej (pakietu) mnoży całe poddrzewo: drzewo, Budżet, oferta, eksporty, karty materiałowe, Realizacja (v2026.10.04.1230)

### architektura / API
- dodano `back-funkcja` `groupMultiplierMap()` / `groupQtyFactor()` (`common/group-qty.util.ts`) i frontowe odpowiedniki `ui-funkcja` `buildGroupMultiplierMap()` / `applyGroupMultipliers()` (`wbsConstants.js`)
- `ui-stala` `budgetScopeData` (UnifiedWbsPanel) — rozwinięte pakiety: `quantity` = własna × pakiety, `totalCost`/`totalPrice` przeskalowane; Budżet edytuje ilość własną (`_ownQuantity`), mnożnik w `_groupMult`
- `back-funkcja` `syncMaterialsFromWbsNode` — ilość karty = ilość węzła × pakiety; zmiana ilości/typu pakietu przelicza karty całego poddrzewa (`resyncGroupSubtree`, w `updateNode` i `/budget`)
- `back-funkcja` `writeWbsNodeQuantity` — ilość z karty wraca na węzeł podzielona przez mnożnik pakietów
- `orders.service` `acceptPreview` i `comparison` — ilości/wartości pozycji z mnożnikiem pakietów
- Realizacja (obie zakładki), panel Materiałów, tryby Budżetu, eksport PDF projektu — ilość planu z pakietami

### słownik
- dodano `group-qty-factor`, `build-group-multiplier-map`, `apply-group-multipliers`, `group-qty-factor-back`, `group-multiplier-map-back`, `wbs-group-qty-resync`, `resync-group-subtree`, `group-mult-for-scope-of`

### wytyczne
- `schema-pole` `WbsNode.quantity` na `type='group'` — mnożnik poddrzewa (pusta/0 ⇒ 1); na pozycji pod pakietem to ilość NA JEDEN pakiet. W bazie zostaje ilość własna, mnożenie zawsze w runtime
- `schema-pole` `MaterialRequirement.quantity` / `wbsNodeAllocations` — ilość ZAKUPOWA (własna × pakiety); przy zapisie z karty na węzeł dzielić przez mnożnik
- nowe miejsce liczące pieniądze/ilości z WBS — brać `budgetScopeData` albo `applyGroupMultipliers()`, nie surowe `wbsData`

## 2026-10-03 — OneDrive: pliki poza strukturą 01/02/03 nie są importowane (v2026.10.03.2300)

### architektura / API
- `back-stala` `OUTSIDE_KEY` — plik luzem w folderze zamówienia albo w jego dawnych podkatalogach (spoza 01/02/03) dostaje `folderKey = '__outside'` i status `skipped`: bez pobierania, dokumentu i indeksu; wyniesienie pliku ze struktury usuwa go z aplikacji (zostaje na OneDrive)
- pliki bezpośrednio w `01`/`02`/`03` (bez podkatalogu) dalej importowane jako dokumentacja (`standard`)

### wytyczne
- `back-funkcja` `resolveFolderKeys` — aplikacja importuje wyłącznie zawartość struktury 01/02/03; wcześniejsza zawartość folderów zamówień zostaje na OneDrive bez zmian

## 2026-10-03 — OneDrive etap 5: wspólny katalog ofert dostawców (dostawca → zamówienie) z dopasowaniem i ręcznym przypisaniem (v2026.10.03.2230)

### schema.prisma
- dodano model `OneDriveSettings` (`onedrive_settings`, jeden wiersz `singleton`) — `sharedOffersFolderId`, `sharedOffersDriveId`, `sharedOffersFolderName`, `sharedOffersDeltaLink`, `sharedOffersSyncedAt`, `sharedOffersSyncError`
- dodano pole `oneDriveFolderId` (unique) w modelu `Supplier` — katalog dostawcy we wspólnym katalogu ofert
- dodano pola `scope` (order | sharedOffers), `supplierId`, `orderNodeId`, `hash` (quickXorHash) w modelu `DriveFile`; nowy status `unmatched`
- migracja `20261003210000_shared_offers`

### architektura / API
- `back-serwis` `OneDriveSharedOffersService` — `<katalog>/<Dostawca>/plik` → oferta ogólna (Logistyka → Oferty, `documentCategory = offer`), `<katalog>/<Dostawca>/<Zamówienie>/…/plik` → Pliki finansowe zamówienia (`financial`); dostawca dopasowywany po znormalizowanej nazwie (bez polskich znaków i form prawnych, tylko jednoznaczne trafienie) i zapamiętywany w `Supplier.oneDriveFolderId`; zamówienie po nazwie zamówienia lub nazwie jego folderu OneDrive, zapamiętywane na wpisie katalogu (`DriveFile.orderNodeId`); nierozpoznane zamówienie → pliki `unmatched` do ręcznego przypisania
- `back-endpoint` `GET/PUT /onedrive/shared-offers`, `POST /onedrive/shared-offers/sync`, `GET /onedrive/shared-offers/orders`, `POST /onedrive/shared-offers/match`
- `back-funkcja` `fetchDelta` / `applyDeltaItems` — wspólne dla folderu zamówienia i katalogu wspólnego; logika zamówienia filtruje `scope = 'order'`
- `back-funkcja` `processFile` — duplikat (ten sam `hash` jako dokument tego samego zamówienia) → `skipped` bez parsowania i indeksu; `uploadFile` zapisuje `hash`
- `back-funkcja` `OffersService.create` — gdy w modalu nie wybrano dostawcy, oferta z katalogu wspólnego dostaje dostawcę z katalogu
- `back-endpoint` `GET /documents/node/:nodeId` — `oneDrive` zawiera `supplierId`, dla katalogu wspólnego `folderPath = 'Wspólne oferty'`
- auto-sync katalogu wspólnego `@Cron` 15 i 45 min każdej godziny (ten sam wyłącznik `ONEDRIVE_AUTO_SYNC`)
- `ui-sekcja` `SharedOffersOneDrive` w Logistyka → Oferty: wybór katalogu (`OneDriveFolderPicker`), synchronizacja, przypisania dostawców i zamówień

### wytyczne
- `schema-pole` `DriveFile.nodeId` — dla `scope = sharedOffers` to cel dokumentu (zamówienie albo obszar Logistyka), ustalany przez `resolveShared`, nie przez deltę
- `schema-pole` `DriveFile.scope` — każde zapytanie synchronizacji zamówienia filtruje `scope = 'order'` (inaczej pełna synchronizacja zamówienia skasowałaby przypisane do niego oferty z katalogu wspólnego)

## 2026-10-03 — OneDrive etap 4: automatyczna synchronizacja aktywnych zamówień + sprzątanie kopii usuniętych plików (v2026.10.03.2110)

### architektura / API
- `back-funkcja` `autoSyncAll` — `@Cron` co 30 min: zamówienia z folderem OneDrive, bez Archiwum i `ROZLICZONE`, po kolei; wyłączane `back-env` `ONEDRIVE_AUTO_SYNC=false`
- `back-funkcja` `cleanupDeleted` — `@Cron` 3:30 codziennie: kasuje z serwera kopie plików usuniętych na OneDrive lub w aplikacji ponad 30 dni temu (wpis `DriveFile` zostaje, `storagePath = null`); plik wskazywany przez dokument zostaje
- `ui-funkcja` synchronizacja przy wejściu do zakładki Dokumentacja / Pliki finansowe, gdy ostatnia starsza niż 5 min
- dev: `ONEDRIVE_AUTO_SYNC=false` w `apps/docker-compose.override.yml(.example)` — baza dev to kopia produkcji z prawdziwymi folderami
- webhooki Graph (subskrypcje) odłożone — synchronizacja przy wejściu + co 30 min wystarcza

### wytyczne
- `back-env` `ONEDRIVE_AUTO_SYNC` — na dev zawsze `false`; na produkcji brak zmiennej = włączone

## 2026-10-03 — OneDrive etap 3: eksporty i uploady z aplikacji do katalogów struktury zamówienia (v2026.10.03.2030)

### architektura / API
- `back-endpoint` `POST /onedrive/upload` — ZMIANA sygnatury: `folderKey` (katalog ORDER_FOLDERS) + opcjonalny `subfolder` zamiast `category`; zwraca `{ webUrl, itemId, path }`; `category` ('finanse' / 'dokumentacja') przyjmowane przejściowo od starych klientów
- `back-funkcja` `uploadFile` — zapis do katalogu struktury (`ensureOrderFolder` weryfikuje id, przy braku uzupełnia strukturę), `replaceItemId` podmienia treść istniejącego pliku zamiast tworzyć kopię; każdy zapis → `DriveFile(source='app', processedTag=cTag)`, więc synchronizacja go nie importuje
- `back-funkcja` `putContent` — pliki > 4 MB przez upload session (kawałki 10 MB)
- `back-funkcja` `pushDocument` — plik wgrany w zakładce Dokumentacja / Pliki finansowe (i raport Analizy AI) trafia na OneDrive do katalogu wg kategorii (`UPLOAD_CATEGORY_FOLDER`); ponowny upload podmienia treść; zamówienia archiwalne / rozliczone pomijane
- `back-funkcja` `processDocument` — nowy 4. parametr `oneDriveFolderKey`; raport Analizy AI → `01 Dokumenty finansowe/Analizy AI` (w aplikacji dalej w dokumentacji)
- `back-endpoint` `GET /onedrive/folders` — dodatkowo `categoryFolders`; `GET /documents/tree/:nodeId` — dodatkowo `documentCategory`
- stare katalogi `pliki_finansowe` / `dokumentacja_projektowa` nie są już zakładane (tylko odczyt archiwum w `listFiles`)
- `ui-funkcja` `uploadToOneDrive` — `folderKey` zamiast `category`; `ExportChoiceModal` — propsy `oneDriveFolderKey` / `oneDriveDocumentCategory` zamiast `oneDriveCategory`, ścieżka katalogu z `GET /onedrive/folders`
- mapowanie eksportów: budżet (też „same koszty”) → `budget`; tabele oferty i PDF sekcji Oferta → `clientOffer`; harmonogram (XLSX, PDF) → `schedule`; materiały (XLSX, PDF) → `materials`; PDF pozostałych sekcji, wszystkie sekcje, Q&A, Informacje o zamówieniu → `reports`; protokół odbioru → `protocols/<gałąź>`; dokument z podglądu → katalog wg jego kategorii

### wytyczne
- `back-funkcja` `uploadFile` — każdy zapis z aplikacji na OneDrive tylko przez tę funkcję (rejestr `DriveFile` chroni przed ponownym importem przez synchronizację)
- `ui-sekcja` `ExportChoiceModal` — nowy eksport musi podać `oneDriveFolderKey` (domyślnie `reports`)

## 2026-10-03 — OneDrive etap 2: synchronizacja folderu zamówienia (delta) → dokumenty z kategorią wg katalogu + indeks AI (v2026.10.03.1900)

### schema.prisma
- dodano model `DriveFile` (`drive_files`) — rejestr plików i katalogów folderu zamówienia: `driveItemId` (unique), `parentItemId`, `isFolder`, `folderKey`, `cTag`, `processedTag`, `documentId`, `storagePath`, `status` (discovered | pending | downloaded | indexed | skipped | error | deleted), `attempts`, `error`, `ignored`, `source`
- dodano pola `oneDriveDeltaLink`, `oneDriveSyncedAt`, `oneDriveSyncError` oraz relację `driveFiles` w modelu `ProcessNode`
- migracja `20261003180000_drive_files`

### architektura / API
- `back-serwis` `OneDriveSyncService` — Graph delta na folderze zamówienia (działa na podfolderze OneDrive for Business), `folderKey` ustalany po `parentItemId` w górę do katalogów `oneDriveFolderIds`; kolejka `@Interval(30 s)`, 2 pliki naraz, 3 próby, pauza przy 429/503
- pliki pobierane strumieniowo do `uploads/<nodeId>/<katalog struktury>/<driveItemId>.<ext>`; dokument `ProcessNode(type='document')` z `documentCategory` z `ORDER_FOLDERS`; indeks AI tylko dla PDF/DOC/DOCX/TXT z katalogów `index: true` (i plików luzem)
- `Zamówienia i faktury` oraz stare `pliki_finansowe` / `dokumentacja_projektowa` → `skipped` (bez pobierania)
- `back-endpoint` `POST /onedrive/sync/:nodeId` (zwraca `{ newFiles, changed, deleted, pending, fullSync }`), `GET /onedrive/sync/:nodeId/status`
- `back-endpoint` `GET /documents/node/:nodeId` — ZMIANA: `category=financial` obejmuje `FINANCIAL_TAB_CATEGORIES`, `standard` obejmuje `STANDARD_TAB_CATEGORIES`; każdy dokument ma pole `oneDrive: { webUrl, folderPath } | null`
- `back-funkcja` `deleteDocument` — usunięcie przez użytkownika ustawia `DriveFile.ignored` (sync nie odtwarza pliku); `processDocument` rozbity na `createDocumentNode` + `indexDocumentBuffer` (wspólne z synchronizacją)
- `ui-sekcja` `OneDriveSyncBar` w zakładkach Dokumentacja / Pliki finansowe: „Synchronizuj OneDrive”, czas, liczniki, lista błędów; dokumenty z OneDrive oznaczone ☁ + katalog

### wytyczne
- `schema-model` `DriveFile` — nowe pliki dostają `discovered` i przechodzą w `pending` dopiero po `resolveFolderKeys` (inaczej kolejka weźmie plik bez katalogu); `documentId` zapisywany zaraz po utworzeniu dokumentu, przed indeksem (ponowienie nie dubluje dokumentu)
- `back-funkcja` `indexDocumentBuffer` — w synchronizacji z `strict = true` (błąd indeksu = status `error`); upload z aplikacji zostaje non-fatal
- plik usunięty z OneDrive → dokument usuwany z aplikacji i indeksu; kopia na serwerze zostaje (sprzątanie — etap 4)
- `back-funkcja` `syncBlockedReason` — zamówienia pod obszarem „Archiwum” i z `orderStage = ROZLICZONE` nie są synchronizowane (ręcznie → 409, kolejka → `skipped`); dotyczy też automatycznej synchronizacji z etapu 4

## 2026-10-03 — OneDrive etap 1: struktura katalogów zamówienia (01/02/03 + podkatalogi) i wspólny helper ścieżek uploads (v2026.10.03.1200)

### schema.prisma
- dodano pole `oneDriveFolderIds Json?` w modelu `ProcessNode` — id katalogów struktury `ORDER_FOLDERS` (`root:<finance|project|realization>` + klucz podkatalogu); migracja `20261003120000_onedrive_folder_ids`

### architektura / API
- `back-stala` `ORDER_FOLDERS` / `ORDER_ROOT_FOLDERS` (`apps/backend/src/onedrive/order-folders.ts`) — struktura katalogów zamówienia: katalog → `documentCategory`, indeks AI; plan w `docs/PLAN-onedrive-sync.md`
- `back-funkcja` `ensureOrderFolders` — zakłada brakujące katalogi, rozpoznaje istniejące po zapisanym id, potem po nazwie
- `back-endpoint` `POST /onedrive/set-folder` — ZMIANA: zakłada nową strukturę zamiast `pliki_finansowe` / `dokumentacja_projektowa`, zeruje `oneDriveFinanseId` / `oneDriveDocumentacjaId`, zwraca `{ created, existing, errors, folderIds }`
- `back-endpoint` `POST /onedrive/structure/:nodeId` — uzupełnia strukturę (zamówienia powiązane wcześniej); w UI menu OneDrive → „Utwórz strukturę katalogów”
- `back-endpoint` `GET /onedrive/folders` — definicja struktury dla frontu
- `back-funkcja` `uploadPath` + `back-stala` `UPLOADS_ROOT` (`apps/backend/src/common/uploads.util.ts`) — jedna definicja katalogu plików serwera (env `UPLOADS_ROOT`), obsługa ścieżek względnych z podkatalogami, legacy absolutnych i blokada wyjścia poza katalog; podpięte w documents, material-requirements, materials, schematics

### wytyczne
- `back-stala` `ORDER_FOLDERS` — numerowane są tylko katalogi główne (01/02/03), podkatalogi nie; katalogi rozpoznawane po id z `ProcessNode.oneDriveFolderIds`, nie po nazwie
- `back-funkcja` `uploadPath` — każdy odczyt/zapis pliku z `uploads/` przez ten helper, nie `path.join(process.cwd(), 'uploads', …)`
- stare katalogi `pliki_finansowe` / `dokumentacja_projektowa` zostają bez migracji; do etapu 3 eksporty dalej tam trafiają (`ensureCategoryFolder` zakłada je przy pierwszym zapisie)

## 2026-10-01 — Paliwo bez ceny 0,70 na sztywno; domyślne paliwa i km z odległości trafiają na istniejące liście Paliwo (v2026.10.01.1200)

### architektura / API
- `back-serwis` `ProcessTreeService.create` — auto-liść „Koszty ogólne > Paliwo” nie dostaje już `unitCost: 0.7` (ani w `WbsNode`, ani w mirrorze `OrderRequirements.wbsTree`). Cenę nadaje modal „Domyślne wartości”.
- `back-funkcja` `flattenForInsert` — dla liścia `type='fuel'` przenosi `quantity` z drzewa przy tworzeniu węzła (km = 2 × odległość); dla pozostałych typów nadal celowo nie.
- `ui-funkcja` `buildFuelLeaf` — usunięty fallback 0,70 zł/km; brak stawki w modalu = 0, ilość = 2 × `order.distanceKm`.

### słownik
- dodano `apply-fuel-defaults` — `applyFuelDefaults`, UnifiedWbsPanel.jsx: po zapisie modalu „Domyślne wartości” przenosi koszt jedn., narzut i km na liście Paliwo w drzewie

### wytyczne
- `ui-funkcja` `applyFuelDefaults` — nadpisuje tylko wartości nietknięte ręcznie (0, dawne 0,70, poprzednia wartość domyślna; ilość ≤ 1 lub poprzednie 2 × odległość); po akceptacji baseline nie działa.
- `back-endpoint` `PATCH /wbs-nodes/:id/budget` — wysyłając którekolwiek pole cenowe, wysyłaj komplet (`unitCost`, `margin`, `discount`), inaczej brakujące są zerowane.

## 2026-09-30 — Analiza AI oferty liczona w tle na serwerze + toast + porównanie pozycji budżetu między sobą

### schema.prisma
- dodano model `OfferAiAnalysis` (`offer_ai_analyses`) — jedno uruchomienie analizy AI oferty: `status` (RUNNING | DONE | ERROR),
  `result Json?`, `error`, `documentId` (raport PDF w dokumentacji), `createdById`, `finishedAt`; indeks `(nodeId, versionId, createdAt)`
- migracja `20260930180000_offer_ai_analysis` (`CREATE TABLE IF NOT EXISTS`)

### architektura / API
- `back-endpoint` `POST /ai/offer-budget-check` — ZMIANA sygnatury: nie czeka na wynik, zwraca wiersz `OfferAiAnalysis` (RUNNING);
  trwająca analiza tej samej oferty/wersji nie startuje drugi raz (zwracany jest trwający wiersz)
- `back-endpoint` `GET /ai/offer-budget-check/latest?nodeId&versionId` — `{ job, done }`: ostatnie uruchomienie i ostatni udany wynik
- `back-funkcja` `runOfferBudgetJob` — w tle: AI → raport PDF (`PdfService`) → dokumentacja (`DocumentsService.processDocument`) →
  powiadomienie `AI_OFFER_ANALYSIS` (dzwonek + push z `tab: unified, section: oferta`)
- `back-funkcja` `findUnitCostMismatches` — programowo: ta sama pozycja (nazwa + jednostka) z różnym kosztem jednostkowym
- prompt: KROK 3 — porównanie pozycji budżetu między sobą (kategoria `miedzy_pozycjami`)
- raport PDF budowany na serwerze (`apps/backend/src/ai/offer-ai-report.ts`); usunięto `apps/frontend/src/utils/offerAiReport.js`;
  nagłówek raportu: „Przygotowano: DD.MM.RRRR, GG:MM” (czas Europe/Warsaw)
- `back-serwis` `DocumentsService.processDocument` — przy podmianie dokumentu o tej samej nazwie usuwa stary plik z `uploads/`
- `ui-modal` `OfferAiToast` w `MainLayout` — toast „Analiza AI oferty gotowa" w całej aplikacji (odpytuje `GET /notifications` co 15 s)

### wytyczne
- `schema-model` `OfferAiAnalysis` — celowo POZA `cloneVersionData`: raport z konkretnej chwili, `result` wskazuje id węzłów tej wersji
- `back-funkcja` `runOfferBudgetJob` — zadanie żyje w pamięci procesu; restart backendu oznacza wiersze RUNNING jako ERROR (`onModuleInit`)

## 2026-09-30 — Analiza AI oferta vs budżet, arkusze Strategia / Schematy / Analiza AI w eksporcie budżetu, eksport „same koszty”

### architektura / API
- `back-endpoint` `POST /ai/offer-budget-check` (JwtAuthGuard) — body `{ nodeId, versionId, projectName, offerText, nodes[] }`;
  `nodes` = drzewo WBS w kolejności DFS (gałęzie z sumami `isBranch`, liście budżetu z wartościami, strategie przy węzłach).
  Zwraca `{ createdAt, model, projectUnderstanding, summary, itemsChecked, strategiesChecked, findings[] }`
- `back-funkcja` `AiService.checkOfferVsBudget` — prompt dwuetapowy: najpierw zrozumienie przedmiotu projektu
  (cel/zakres z `OrderRequirements` + drzewo WBS), potem rozbieżności w 4 kategoriach; liście dostają refy B1..Bn
- `ui-modal` `OfferAiCheckModal` + `ui-przycisk` „Analiza AI vs budżet” w zakładce Oferta; ostatni wynik w localStorage
  (`offerAiCheck:<nodeId>:<versionId>`)
- eksport „Analiza projektu do Excel”: nowe arkusze „Strategia”, „Schematy” (obrazy stron ze znacznikami) i „Analiza AI”;
  checkbox „Eksport: same koszty” w kaflu Marża (`stripRevenueFromWorkbook`)
- raport analizy AI zapisywany automatycznie jako PDF w dokumentacji projektu (`POST /documents/upload`, kategoria standard,
  nazwa `Analiza AI oferty - <nazwa oferty>.pdf` — nowa analiza nadpisuje poprzednią); panel Dokumentacji odświeża listę
  po zdarzeniu `documents-changed`
- `back-kontener` frontend nginx `location /api` — `proxy_read_timeout`/`proxy_send_timeout` 300s (analiza AI trwa ~1,5 min, domyślne 60 s dawało 504)

### słownik
- dodano `AI_OFERTA_VS_BUDZET` — płatne wywołanie Gemini, `ai.service.ts` → `checkOfferVsBudget()`

### wytyczne
- `back-endpoint` `POST /ai/offer-budget-check` — tylko ręcznie z UI, nigdy z crona (koszt Gemini)
- `ui-funkcja` `saveOfferAiReportToDocs` — raport czytamy w panelu Dokumentacji obok edytowanego budżetu, nie w modalu blokującym ekran
- `ui-funkcja` `buildOfferAiPayload` — agent musi dostać strukturę WBS (gałęzie + składowe), nie płaską listę pozycji

## 2026-09-23 — realizacja_new: zakupy nadmiarowe, status oferty „Poza ofertą”, kolumna Rozliczenie i arkusz Analiza zakupow w eksporcie, delta w kolumnie Koszt calkowity

### schema.prisma
- dodano pole `isSurplus Boolean @default(false)` w modelu `LeafActual` — zakup ponad ilosc
  z wyceny, oznaczany recznie w karcie pozycji; nie ma wartosci ofertowej
- migracja `20260923120000_leaf_actual_is_surplus` (`ADD COLUMN IF NOT EXISTS`, bez backfillu)

### architektura / API
- `back-endpoint` `POST /leaf-actuals` i `PATCH /leaf-actuals/:id` — przyjmuja `isSurplus`
- `back-endpoint` `GET /leaf-actuals/order/:nodeId` — kazdy wpis niesie `isSurplus`, `leafName`
  i `leafType` (z najnowszego klonu korzenia), zeby eksport nazwal zakup pozycji spoza baseline
- `back-stala` `ENTRY_SELECT` — jeden ksztalt wpisu dla listy, dodania i poprawki
- `ui-sekcja` `PurchaseDrawer` — kolumna „Rozliczenie" z przelacznikiem „nadmiarowy", czerwone tlo
  wpisu nadmiarowego, ostrzezenie „przekroczono wycene o X — oznacz nadmiarowe" i znacznik sumy
  nadmiarowych; nowy wpis domyslnie nadmiarowy, gdy plan jest juz pokryty
- eksport Excel, arkusz „Zakupy": nowe kolumny „Rozliczenie" (w ofercie / poza oferta, lista
  wyboru), „Powod" (nadmiarowy / bez ceny w wycenie / dodana po akceptacji / usunieta z wyceny),
  „Wartosc oferty" i ukryte „Id pozycji"; autofiltr bez wiersza „Razem";
  Δ jedn. i Δ % tylko dla zakupu w ofercie, Δ wartosc = wartosc zakupu − wartosc oferty;
  wiersze poza oferta na czerwono (formatowanie warunkowe)
- eksport Excel, nowy arkusz „Analiza zakupow" — pozycja → rozliczenie, sumy przez SUMIFS
  z arkusza „Zakupy", suma koncowa z rozbiciem na w ofercie / poza oferta i powody
- `back-endpoint` `GET /wbs-nodes/unified/:nodeId` — kazda pozycja niesie `createdAt`
- `ui-kolumna` „Status oferty" w realizacja_new — pozycja dodana po akceptacji (`WbsNode.createdAt`
  > `ProcessNode.acceptedAt`) dostaje czerwony status „Poza oferta" (wyliczany, nie zapisywany);
  jej wycena = 0, filtr kolumny ma te opcje, eksport liczy ja jako „poza oferta"
- `ui-kolumna` „Koszt calkowity" w realizacja_new — trzecia linia Δ (zakup − wycena) w wierszu
  i w stopce „Razem widoczne", jak w zakladce Realizacja

### slownik
- dodano `leaf-actual-is-surplus` — schema.prisma
- dodano `leaf-actual-entry-select` / `leaf-actual-input-is-surplus` / `leaf-actuals-leaf-label` — leaf-actuals.service.ts
- dodano `realization-settlement` / `realization-settlement-reason` / `realization-settlement-of` — realizationShared.js
- dodano `realization-export-red` / `realization-export-settlement-col` / `realization-export-offer-value` / `realization-export-red-rows` / `realization-export-purchase-analysis` — RealizationTab.jsx
- dodano `wbs-unified-created-at` — wbs-nodes.service.ts
- dodano `realization-out-of-baseline` / `realization-out-of-baseline-meta` — realizationShared.js
- dodano `realization-new-offer-status-meta` — RealizationNewTab.jsx
- dodano `realization-new-surplus-split` / `realization-new-surplus-toggle` / `realization-new-orphan-entries` / `realization-new-delta-line` — RealizationNewTab.jsx

### wytyczne
- `schema-pole` `LeafActual.isSurplus` — ktory zakup jest nadmiarowy, decyduje czlowiek; nie
  wyliczac tego z dat ani kolejnosci wpisow. Wpis nadmiarowy nie pokrywa wyceny: ilosc „w ofercie"
  to suma wpisow BEZ znacznika.
- `ui-funkcja` `rozliczenieOf` — rozliczenie ma DWIE wartosci (w ofercie / poza oferta), szczegol
  niesie osobny powod; nie dokladac kolejnych wartosci do „Rozliczenia", tylko do `POWOD_POZA_OFERTA`.
  Tylko „w ofercie" ma wartosc ofertowa. Brak ceny/ilosci w wycenie wygrywa ze znacznikiem.
- `ui-funkcja` `markOutOfBaseline` — „poza baseline" rozstrzyga data utworzenia pozycji wobec daty
  akceptacji, NIE porownanie wersji: po akceptacji manager dopisuje pozycje do tej samej wersji,
  ktora jest baseline'em. Wymaga, zeby zapis drzewa WBS dalej robil upsert po id (zachowuje `createdAt`).

## 2026-09-11 — kod EAN w karcie produktu, edycja osoby odpowiedzialnej w realizacja_new, oferent z recznej propozycji

### schema.prisma
- dodano pole `ean` w modelu `MaterialRequirement` — kod EAN TEJ pozycji; dziala zanim pozycja
  dostanie produkt katalogowy, tak samo jak `availability`
- dodano pole `ean` w modelu `Material` — pamiec katalogu: raz wpisany kod wraca przy kazdym
  kolejnym uzyciu tej samej pary producent+model
- migracja `20260911120000_product_card_ean` (dwa `ADD COLUMN IF NOT EXISTS`, bez backfillu)

### architektura / API
- `back-serwis` `MaterialRequirementsService.update` — `ean` zapisuje sie na wymaganiu i schodzi
  do `Material`; odczyt (`findAllByNode`, `findOne`) woli kod pozycji, katalogowy jest fallbackiem
- `back-serwis` `MaterialRequirementsService.update` — propozycja wybrana przez wpisanie producenta
  i modelu w karcie oddaje karcie swojego OFERENTA (dotad robil to wylacznie `selectProposal`,
  wiec oferent recznej propozycji zostawal na niej, a pole „Oferent produktu" swiecilo pustka)
- `ui-zakladka` `RealizationNewTab` — kolumna „Osoba odpowiedzialna" jest edytowalna w miejscu
  (`PATCH /wbs-nodes/:id`), z lista wyboru wspolna ze Struktura projektu
- `ui-funkcja` `selectProposal` — odmowa backendu (403 z `assertOfferEditable`) zatrzymuje
  optymistyczny zapis zamiast malowac zielony znacznik „wybrana" nad niezmieniona baza

### slownik
- dodano `product-card-ean` — pole „Kod EAN" w karcie produktu, WbsMaterialsPanel.jsx
- dodano `mat-req-ean` / `material-ean` — kolumny EAN, schema.prisma
- dodano `mat-req-ean-read` / `mat-req-ean-write` — odczyt i zapis EAN, material-requirements.service.ts
- dodano `mat-req-pick-supplier-up` — oferent z auto-wybranej propozycji na karte, material-requirements.service.ts
- dodano `proposal-select-rejected` — odmowa backendu zatrzymuje wybor propozycji, WbsMaterialsPanel.jsx
- dodano `user-owner-label` / `build-owner-options` — wspolna lista osob odpowiedzialnych, wbsConstants.js
- dodano `realization-new-owner-cell` / `realization-new-owner-options` / `realization-new-save-owner` — RealizationNewTab.jsx

### wytyczne
- `schema-pole` `MaterialRequirement.ean` — kod pozycji ma pierwszenstwo przed `Material.ean`
  przy odczycie; zapis idzie w OBA miejsca, zeby katalog zapamietal kod na przyszlosc
- `ui-funkcja` `buildOwnerOptions` — KAZDY widok edytujacy `WbsNode.owner` bierze liste stad.
  Pole trzyma etykiete, nie klucz obcy, wiec dwie listy skladane osobno znaczylyby dwie rozne
  etykiety tej samej osoby w bazie. Wartosci juz zapisane na pozycjach wchodza do listy jako
  `extras` — inaczej select stalby pusty nad niepusta baza i pierwszy klik kasowalby nazwisko.
- `ui-funkcja` `selectProposal` — kazdy optymistyczny zapis w karcie produktu musi sprawdzic
  `res.ok`; przy zamowieniu z zaakceptowanym baseline backend odrzuca zmiany wartosci ofertowych,
  a cichy 403 wyglada jak blad przenoszenia danych.

## 2026-09-11 — realizacja_new: naglowki sekcji i sekcja „Zakupy" w karcie pozycji

### architektura / API
- karta pozycji dostala trzecia sekcje — wpisy `LeafActual` tej pozycji (data, dokument, oferent,
  ilosc x koszt jedn., wartosc, zakres/komentarz), tylko do odczytu. Edycja i dopisywanie zostaja
  w szufladzie pod wierszem, gdzie mieszcza sie wszystkie kolumny naraz.

### slownik
- dodano `realization-new-section-title` — naglowek sekcji karty pozycji, RealizationNewTab.jsx
- dodano `realization-new-purchase-line` — wpis LeafActual w sekcji „Zakupy", RealizationNewTab.jsx
- dodano `realization-new-card-purchases` — sekcja „Zakupy" / „Wykonanie" karty, RealizationNewTab.jsx

### wytyczne
- `ui-funkcja` `SectionTitle` — kazdy blok karty pozycji zaczyna sie naglowkiem sekcji (14 px,
  turkus, kreskowana podstawa); 10-pikselowa szara etykieta zostaje WYLACZNIE dla podpisu
  pojedynczego pola, inaczej nie widac, gdzie konczy sie jedna sekcja, a zaczyna druga.
- `ui-sekcja` `realization-new-card-purchases` — nazwa sekcji idzie za typem liscia, tak samo jak
  naglowek szuflady: material i sprzet sie KUPUJE („Zakupy"), prace i usluge WYKONUJE („Wykonanie").

## 2026-09-11 — realizacja_new: karta pozycji z kompletem pol karty produktu

### architektura / API
- `back-serwis` `MaterialRequirementsService.findAllByNode` i `findOne` — dorzucony `include.supplier
  { id, name }`. Karta pozycji w Realizacja_new pokazuje oferenta POZYCJI jako tekst; samo
  `supplierId` kazaloby jej dociagac caly rejestr dostawcow tylko po to, zeby zamienic UUID na nazwe.

### slownik
- dodano `realization-new-card-field` — wiersz „etykieta : wartosc" karty pozycji, RealizationNewTab.jsx
- dodano `realization-new-card-link` — adres produktu / propozycji bez protokolu, RealizationNewTab.jsx
- dodano `realization-new-proposal-line` — propozycja produktu w karcie pozycji, RealizationNewTab.jsx
- dodano `realization-new-fetch-cards` — przeladowanie samych kart produktowych, RealizationNewTab.jsx
- dodano `requirement-image-box-size` — prop `boxClass` kafla zdjecia, WbsMaterialsPanel.jsx
- dodano `requirement-image-box-read-only` — prop `readOnly` kafla zdjecia, WbsMaterialsPanel.jsx

### wytyczne
- `ui-panel` `LeafCard` — pola karty produktu sa w realizacji WYLACZNIE do odczytu; wycene ustawia
  sie w Strukturze projektu. Jedyny wyjatek to zdjecie pozycji: nie zmienia wyceny, a bez niego nie
  widac, co ma przyjsc.
- `ui-propsy` `RequirementImageBox.boxClass` — rozmiar kafla podaje wolajacy zamiast nadpisywac
  `w-44 h-[86px]` wlasna klasa; dwie klasy szerokosci w jednym `className` rozstrzyga kolejnosc
  regul w arkuszu Tailwinda, nie kolejnosc w stringu.

## 2026-09-11 — Realizacja_new: osoba odpowiedzialna, podświetlenie gałęzi wybranej pozycji, zakładka dla wszystkich ról (v2026.09.11.1400)

### architektura / API
- `ui-stala` `realization-new-cols` — czternasta kolumna tabeli pozycji: `Osoba odpowiedzialna` (`schema-pole` `WbsNode.owner`), `prio: 2`, TYLKO DO ODCZYTU. Przypisania dokonuje się dalej w Strukturze projektu (`node-can-have-owner`) — tu odpowiada na pytanie „kogo o to zapytać", które przy zakupach pada najczęściej zaraz po „co i za ile". Kolumna wchodzi do filtrów słownikowych (`NEW_DROPDOWN_FILTER_COLS`); pozycje bez właściciela dostają własną wartość filtra `BRAK_WLASCICIELA` = `(brak)`, bo pusty napis wypadłby z listy opcji i nie dałoby się wyfiltrować pozycji niczyich.
- `ui-stan` `realization-new-leaf-branch-path` — kliknięcie liścia w środkowej tabeli podświetla w lewym panelu ŚCIEŻKĘ gałęzi: pełny seledyn na gałęzi pozycji, przygaszony na jej przodkach, plus `scrollIntoView({ block: 'nearest' })`. Tabela pokazuje płaską listę całego poddrzewa, a nazwy gałęzi celowo nie ma w żadnej kolumnie, więc po kliknięciu w wiersz nie dało się powiedzieć, skąd on jest. Podświetlenie NIE rusza `selectedBranch` — zmiana wyboru gałęzi przefiltrowałaby tabelę, czyli kliknięcie w wiersz zmieniałoby to, na co się patrzy. Pasek jedzie na `border-left` z obniżonym `padding-left`, więc włączenie podświetlenia nie przesuwa treści wiersza.
- `ui-zakladka` `tab-realization-new` — zdjęty gate podglądu po e-mailu. Zakładkę widzi KAŻDY, kto widzi zamówienie (`cond: isOrder`), także pracownik — dzisiejsza „Realizacja" jest przed nim schowana. Usunięta razem z gate'em `ui-stala` `REALIZATION_NEW_PREVIEW_EMAILS` i pochodna `canSeeRealizationNew`; `decodeToken()` nie wyciąga już `email`.
- `ui-stala` `realization-new-visible-types` — typy liści wg roli, jeden do jednego z `realization-visible-types` z zakładki „Realizacja": ADMIN i MANAGER widzą `LEAF_TYPES`, każda inna rola `OPEN_LEAF_TYPES` (materiał + sprzęt). Praca, usługa, nocleg i paliwo to koszty własne firmy. Filtr wchodzi jako trzeci parametr `buildBranchIndex(flatNodes, rootName, visibleTypes)` i zawęża WYNIK (`leaves`), a nie rozpoznawanie gałęzi — `isLeaf` musi dalej widzieć wszystkie typy kosztowe, inaczej odfiltrowana praca zaczęłaby udawać gałąź i materiał podwieszony pod nią zawisłby na węźle spoza drzewa. Odfiltrowane pozycje nie wchodzą ani do drzewa, ani do sum, ani do analizy, ani do eksportu Excel (`visibleTypes` zamiast zaszytego `LEAF_TYPES`).
- `ui-stala` `realization-new-can-see-money` + `ui-kolumna` `realization-new-branch-money` — jeden warunek roli na całą analizę kwotową: kafle, mierniki, bilanse ORAZ dwie kolumny kwotowe w drzewie gałęzi (`Wycena` / `Zakup`). Widzą je ADMIN, MANAGER i LOGISTYK; pracownik dostaje w miejscu analizy komunikat zastępczy, a drzewo z samą liczbą pozycji. Logistyk widzi kwoty, bo po filtrze typów zostaje mu materiał i sprzęt — dokładnie to, co sam kupuje. Sumy gałęzi liczą się tylko wtedy, gdy jest je komu pokazać.

### słownik
- dodano `realization-new-brak-wlasciciela`, `realization-new-leaf-branch-path`, `realization-new-branch-money`, `realization-new-visible-types`, `realization-new-can-see-money`
- usunięto `realization-new-preview-emails`
- zmieniono `realization-new-cols` (13 → 14 kolumn), `tab-realization-new` (bez gate'a po e-mailu)

### wytyczne
- `ui-stan` `realization-new-leaf-branch-path` — wybór pozycji w środkowej tabeli nie może zmieniać `selectedBranch`. Lewy panel filtruje tabelę, więc „podświetl gałąź" i „wybierz gałąź" to dwie różne rzeczy; zlanie ich w jedno sprawia, że kliknięcie w wiersz wyrzuca z widoku pozostałe pozycje.
- `ui-stala` `realization-new-visible-types` — widoczność typów liści w „Realizacji" i „Realizacja_new" musi zostać identyczna. Ta sama osoba nie może zobaczyć robocizny w jednym układzie i nie zobaczyć jej w drugim; rozjazd pozwala policzyć koszt własny z różnicy sum.
- `ui-stala` `realization-new-can-see-money` — kwoty w drzewie gałęzi i analiza nad tabelą idą ZA JEDNYM warunkiem. Rozjazd znaczyłby, że tę samą kwotę da się odczytać z drzewa, a nie da się z kafla nad nim.

## 2026-09-10 — Realizacja i Realizacja_new na mniejszych ekranach: płynna typografia, karta pozycji jako szuflada, priorytet kolumn, płaska lista pozycji (v2026.09.10.1600)

### architektura / API
- `ui-stala` `realization-fluid-scale` — nowa skala typografii w `apps/frontend/src/index.css` (klasa `.rn-fluid` na korzeniu Realizacja_new). Rozmiary 18–24 px były dobrane pod monitor 3440×1440; jedno pokrętło `--rn-base` interpoluje teraz 13 px @≤1440 → 22 px @≥3440, a `--rn-2xl`…`--rn-md` i `--rn-field-h` są jego proporcją. Mikro-etykiety 10/11 px celowo nie skalują się w dół.
- `ui-panel` `realization-new-card-mode` — karta pozycji ma trzy zachowania zamiast jednego: ≥2200 px zadokowana kolumna, poniżej szuflada `position:absolute` nad tabelą (tabela nie traci szerokości), zamknięta zostawia szynę 24 px z pionowym podpisem. Wybór użytkownika ląduje w `localStorage` (`realizacja-new:karta`) i przebija automat. Esc zamyka wyłącznie szufladę.
- `ui-stala` `realization-new-col-prio` — kolumny tabeli pozycji dostały `prio` 1–3 i znikają wg ZMIERZONEJ szerokości tabeli (<900 px → prio 1, <1300 px → prio 2). Kolumna z aktywnym filtrem nie znika nigdy; nagłówek panelu podpisuje, ile kolumn schowano. Szerokość mierzona dwoma źródłami — `useLayoutEffect` po każdym renderze i `ResizeObserver` — bo samo RO nie odpala w karcie nieaktywnej.
- `ui-stan` `realization-new-kpi-open` — kafle i mierniki analizy zwinięte za przyciskiem, w jednym rzędzie z dwiema tabelami analitycznymi.
- `ui-stala` `realization-new-stage-dist` — paski „Zakup materiałów" i „Stopień wykonania prac" (dawniej „Oś zakupu" / „Oś wykonania") dzielą się udziałem KWOT wyceny w każdym statusie, nie liczbą pozycji. Liczniki `n` zostają obok kwot dla tooltipa i ostrzeżenia o nieuzupełnionym statusie wykonania. Kolumna „Poz." usunięta — licznik wrócił do etykiety przycisku.
- `ui-wiersz` `realization-flat-rows` — zakładka „Realizacja" renderuje płaską listę pozycji kosztowych bez nagłówków gałęzi. Nagłówki brały się z `parentId`, a rodzicem liścia jest w prawdziwych danych węzeł typu `group` (21 z 87 w zamówieniu CMC) — treść wymagania, nie zakres prac. Usunięte razem z nimi: `RealizationGroupRow`, `BranchAxisBadge`, `execCodeOf`, memo `groups`, stan `openGroupKey` z synchronizacją i `nodeById`.
- `ui-stala` `realization-card-drawer` + `realization-card-drawer-css` — rozwinięcie pozycji w „Realizacji" przeszło z wariantu z kręgosłupem na wariant KARTY, jeden do jednego z Realizacja_new: wspólny prostokąt obwiedziony turkusem wokół wiersza, panelu, wpisów i formularza, w środku zaokrąglona karta `DRAWER.card`.

### słownik
- dodano `realization-fluid-scale`, `realization-new-kpi-open`, `realization-new-card-mode`, `realization-new-col-prio`, `realization-new-stage-dist`, `realization-flat-rows`, `realization-card-drawer`, `realization-card-drawer-css`
- usunięto `realization-group-row`, `realization-branch-badge`, `realization-groups`, `realization-open-group`, `realization-open-group-sync`, `realization-group-cap`, `realization-node-by-id`, `realization-exec-code-of`
- zmieniono `realization-new-field-font` (rozmiar z tokena, nie 22 px), `realization-drawer-cap` (dolna krawędź karty zamiast listwy)

### wytyczne
- `ui-stala` `realization-new-col-prio` — szerokość do decyzji o kolumnach mierzyć na ELEMENCIE tabeli, nie na oknie: to samo okno daje inny panel przy karcie zadokowanej i schowanej. Sam `ResizeObserver` nie wystarcza — w karcie przeglądarki, która nie jest na wierzchu, callbacki RO nie przychodzą razem z całym rysowaniem; potrzebny odczyt `offsetWidth` po renderze.
- `ui-stala` `realization-fluid-scale` — nowe rozmiary w Realizacja_new dokładać jako tokeny `--rn-*`, nie jako `text-[Npx]`. Wartość zaszyta w klasie zostaje przy 3440 px i wraca do rozjeżdżonego układu na laptopie.
- węzły typu `group` — to TREŚĆ WYMAGANIA, nie poziom kosztowy. Nie używać ich jako poziomu grupowania w widokach realizacji; koszt niosą dopiero ich dzieci (`material`/`work`/`service`/`equipment`/`fuel`).

## 2026-09-09 — Limit rozmiaru załącznika, 413 osobno od osierocenia, upload na dysk zamiast do RAM (v2026.09.09.1035)

### architektura / API
- `ui-stala` `max-attachment-bytes` — nowy twardy limit rozmiaru pojedynczego załącznika (90 MiB) w `apps/frontend/src/config.js`, sprawdzany w `uploadFile` PRZED zapisem draftu do IndexedDB. Powód: `erp.gigatel.org` stoi za proxy Cloudflare, które na planach Free i Pro odrzuca żądania powyżej 100 MB własnym 413 — na krawędzi, więc backend takiego uploadu w ogóle nie widzi. Zmierzone na produkcji: 95 MB dochodzi, 105 MB wraca jako 413 po 0,48 s. Film z telefonu (150–200 MB) wpadał w to po cichu.
- `ui-funkcja` `mark-outbox-blocked` — nowy stan wpisu kolejki `blocked` + `blockedReason`, rozłączny z `orphaned`. `getAllPending` pomija oba, ale z innych powodów: `orphaned` = nie wiadomo, do którego markera przypiąć (naprawialne ręcznie), `blocked` = plik nie do przepchnięcia (naprawialne tylko zmniejszeniem pliku).
- `syncOutbox` — 413 rozpoznawane jako odrzucenie TRWAŁE i obsługiwane PRZED progiem `MAX_RETRIES`, więc nie trafia już do `markOrphaned`. Wcześniej plik za duży dobijał do szóstej próby i lądował w koszu „osierocone", podsuwając użytkownikowi panel ręcznego przypisania, który nie miał prawa niczego naprawić. Dołożony też pre-flight na rozmiar draftu — plik ponad limit nie jest w ogóle wysyłany, zamiast wypychać kilkadziesiąt MB przez transmisję komórkową co 60 s po to samo 413.
- `ui-sekcja` `sync-warning-banner` — trzecia sekcja banera dla plików odrzuconych na stałe: nazwa pliku, powód i przycisk „Usuń" (dwustopniowy) zamiast „Ponów", który byłby tu obietnicą bez pokrycia.
- `back-stala` `schematics-upload-options` — `FileInterceptor` w `SchematicsController` (oba endpointy: `POST /schematics/upload` i `POST /schematics/markers/:markerId/attachments`) przechodzi z domyślnego multer memoryStorage na `diskStorage`. Wcześniej cały plik lądował w RAM procesu, a serwis przepisywał go przez `file.buffer`; przy 90 MB wideo i `mem_limit: 1g` (dzielonym z Chromium od eksportu PDF) kilka równoległych wysyłek kończyło się OOM-em. `SchematicsService` czyta teraz `file.filename` / `file.path`, `ensureUploadDir` i `uuidv4` przestały być potrzebne i zostały usunięte.
- Serwerowy limit zwraca 413, nie 500 — sprawdzone na dev: `FileInterceptor` z `@nestjs/platform-express` sam mapuje multerowy `LIMIT_FILE_SIZE` na `PayloadTooLargeException`, więc własne mapowanie w `AllExceptionsFilter` okazało się zbędne i nie zostało dodane.

### słownik
- dodano `max-attachment-bytes`, `format-bytes`, `mark-outbox-blocked`, `get-blocked-attachments`, `sync-warning-blocked`, `sync-warning-drop-blocked`, `marker-upload-error`, `upload-error-el`, `schematics-upload-dir`, `max-upload-bytes`, `schematics-upload-options`

### wytyczne
- `ui-stala` `max-attachment-bytes` i `back-stala` `max-upload-bytes` — muszą pozostać zgodne. Front blokuje plik przed dodaniem do kolejki, backend jest drugą linią obrony (stare klienty z cache'owanym SW, wysyłki spoza aplikacji). Prawdziwy sufit narzuca Cloudflare, nie nasz kod — podniesienie limitu bez zmiany planu lub przejścia na wysyłkę porcjami nic nie da.
- `ui-funkcja` `mark-outbox-blocked` — nie mieszać z `mark-outbox-orphaned`. Do `orphaned` trafia wyłącznie załącznik bez rozwiązywalnego markera; wszystko, co odbija się od limitu rozmiaru, idzie do `blocked`. Wrzucanie jednego w drugie daje użytkownikowi lekarstwo, które nie działa.
- upload plików w nowych endpointach — zawsze `diskStorage`, nigdy domyślny memoryStorage. Pozostałe moduły (`documents`, `material-requirements`, `onedrive`, `mail`) nadal trzymają pliki w pamięci i czekają na tę samą zmianę.

## 2026-09-09 — Szuflada obrysowuje najgłębszą otwartą gałąź, nie top-level (v2026.09.09.1034)

### architektura / API
- `ui-funkcja` `has-open-branch-below` — nowy predykat: czy w pod-drzewie gałęzi stoi jeszcze jakaś otwarta gałąź z dziećmi. Warunek nagłówka szuflady w `WBSHybridTable` to teraz `hasChildren && isOpen(rowId) && !hasOpenBranchBelow(node)`, wcześniej sam `hasChildren && isOpen(rowId)`.
- Skutek: rozwinięcie podgałęzi obrysowuje właśnie ją i jej liście. Wcześniej kręgosłup brała gałąź top-level i szuflada obejmowała też całe rodzeństwo, które z rozwinięciem nie miało nic wspólnego. Gałęzie wyżej, otwarte tylko po to, żeby tę pokazać, zostają zwykłymi wierszami.

### słownik
- dodano `has-open-branch-below`

### wytyczne
- `ui-stala` `wbs-drawer-css` — na jednej ścieżce rysuje się DOKŁADNIE JEDNA szuflada, na gałęzi najgłębszej z otwartych. Wszystkie kręgosłupy idą w tym samym miejscu (x=0 wiersza), więc dwa naraz i tak byłyby nie do odróżnienia. Jednoznaczność „najgłębszej” gwarantuje akordeon w `toggle`, który zamyka rodzeństwo na każdym poziomie.

## 2026-09-09 — Szuflada w Planowaniu jak w Realizacja_new: jedna karta zamiast kręgosłupa (v2026.09.09.1033)

### architektura / API
- `ui-stala` `drawer-card` — `DRAWER` dostaje wariant „JEDNA KARTA” obok istniejącego `spine`: `card`, `cardHead`, `cardTitle`, `cardCell` plus per akcent `card` / `cell` / `title` / `edge` / `fill`. Wcześniej ten wygląd był wpisany na sztywno w JSX `realization-new-purchase-drawer`; teraz jest jednym źródłem dla obu widoków, więc nie rozjadą się przy następnej zmianie. `edge` i `fill` to surowe kolory, nie klasy — idą do custom properties w CSS.
- `ui-stala` `wbs-leaf-open-css` — rozwinięty liść materiałowy w `WBSHybridTable` i jego szuflada czytają się jako jedna karta: wiersz dostaje górną i boczne krawędzie w akcencie oferty, jaśniejsze tło i traci dolną, a komórka szuflady domyka ramkę. Ramka przez CSS na komórkach, nie klasą na każdym `<td>` — komórek w wierszu WBS jest 15.
- `MaterialReqExpandPanel` — karta produktu w wariancie `card` (zaokrąglenie, ciemniejsze tło, obwódka akcentu) z pełnowymiarowym nagłówkiem „Karta produktu” zamiast mikro-etykiety 10 px.
- `realization-new-purchase-drawer` — przepisany na wspólne stałe; klasy wynikowe identyczne, wygląd Realizacja_new bez zmian.

### słownik
- dodano `drawer-card`, `wbs-leaf-open-css`

### wytyczne
- `ui-stala` `DRAWER` — dwa warianty mają różne zastosowania: `spine` (kręgosłup) dla list, gdzie rozwinięć bywa kilka naraz, `card` dla rozwinięcia pojedynczego, które ma czytać się jako osobny obiekt. Akcent zostaje kontekstowy: `offer` (niebieski) w wycenie, `real` (seledynowy) w realizacji.

## 2026-09-09 — Odległość do klienta w domyślnych wartościach, wymuszone przy pierwszym wejściu w drzewo (v2026.09.09.1032)

### architektura / API
- `ui-stala` `zero-order-defaults` — `leafDefaults` dostaje sekcję `order` (na razie `distanceKm`) obok sekcji per typ liścia. Odległość dotyczy CAŁEGO zamówienia, nie typu pozycji. `null` = jeszcze nie podano, `0` = świadome „klient na miejscu” — rozróżnienie potrzebne, bo wymuszony modal żądałby inaczej kłamstwa przy robocie bez dojazdu. Bez migracji: `wbs_leaf_defaults.data` to swobodny JSON.
- `ui-funkcja` `merge-leaf-defaults` — scala teraz również sekcję `order`, więc stare wpisy (zapisane zanim odległość istniała) dostają pełny kształt przy odczycie.
- `ui-funkcja` `leaf-defaults-missing` — lista braków w domyślnych zamówienia (odległość + koszt jedn. każdego wycenianego typu). Steruje blokadą zapisu w wymuszonym modalu.
- `ui-stan` `leaf-defaults-forced` — przy pierwszym wejściu w drzewo zamówienia (brak wiersza w `wbs_leaf_defaults`) modal „Domyślne wartości” otwiera się sam i nie da się go zamknąć: bez X, bez Anuluj, kliknięcie tła nic nie robi, „Zapisz domyślne” nieaktywne dopóki czegoś brakuje. Poza zasięgiem: kto nie ustawia cen (nie MANAGER/ADMIN) i zamówienie po akceptacji baseline (`offerLocked`).
- `ui-input` `leaf-defaults-distance-row` — nowa sekcja „Dojazd” w modalu, pod tabelą typów: odległość w JEDNĄ stronę, w km.
- `ui-stala` `priced-leaf-types` — wyciągnięty filtr „typy, którym cenę ustawia się z góry” (bez materiału i sprzętu), wcześniej wpisany na sztywno w JSX modalu; używa go też walidator.

### słownik
- dodano `priced-leaf-types`, `zero-order-defaults`, `order-defaults-from`, `leaf-defaults-missing`, `leaf-defaults-forced`, `leaf-defaults-draft-missing`, `leaf-defaults-distance-row`

### wytyczne
- `ui-stala` `ZERO_ORDER_DEFAULTS.distanceKm` — odległość trzymamy w JEDNĄ stronę. Przejazd tam i z powrotem to `2 × distanceKm`; mnożnik należy do wyliczenia, nie do przechowywanej wartości.

## 2026-09-09 — Paliwo raz na główną gałąź, a nie pod każdą pracę (v2026.09.09.1031)

### architektura / API
- `ui-funkcja` `ensure-fuel-leaf` — zmiana reguły auto-dodawania liścia **Paliwo**: dotąd każdy liść z typem `praca` dostawał własne dziecko „Paliwo”, więc gałąź z kilkunastoma pracami miała kilkanaście identycznych pozycji. Teraz paliwo dokładane jest **raz na gałąź top-level** (bezpośrednie dziecko korzenia), przy pierwszej pracy w tej gałęzi. Funkcja przyjmuje id liścia (wcześniej id rodzica) i sama znajduje swój korzeń.
- `ui-funkcja` `subtree-has-fuel` — nowy helper: sprawdza obecność paliwa w CAŁYM poddrzewie gałęzi, nie tylko wśród jej dzieci. Dzięki temu starsze zlecenia (paliwo dolepione pod liśćmi pracy przez poprzednią regułę) nie dostają drugiej pozycji na górze gałęzi.
- Bez zmian: `back-serwis` `process-tree.service.ts` nadal tworzy jeden liść „Paliwo” w gałęzi „Koszty ogólne” dla każdego nowego zlecenia.

### słownik
- dodano `subtree-has-fuel` — czy w poddrzewie stoi liść typ=paliwo, `WBSHybridTable.jsx`

### wytyczne
- `ui-funkcja` `ensureFuelLeaf` — paliwo to koszt przejazdu na budowę: jedna pozycja na gałąź top-level, nigdy per liść pracy.

## 2026-09-08 — Bilans stanu wykonania także w arkuszu „Podsumowanie"

### architektura / API
- `ui-funkcja` `realization-bilans-wykonania` — nowy moduł `wbs/realizationBilans.js`: `liczBilansWykonania(rows)` liczy podział zamówienia wg statusu wykonania (przekroje `realization-zamkniete-cuts`, „W realizacji" `realization-w-realizacji`, reszta przez odejmowanie). Woła go i tabela pod analizą w „Realizacja_new", i eksport Excel — jeden podział, żeby arkusz nie pokazywał czegoś innego niż ekran, z którego powstał. Wcześniej reguły siedziały w ciele `RealizationNewTab`.
- `ui-funkcja` `realization-export-excel` — arkusz **„Podsumowanie" dostał sekcję „STAN WYKONANIA — PODZIAŁ ZAMÓWIENIA"** pod dotychczasową treścią: wiersz na każdy przekrój plus „Domknięte łącznie", „W realizacji", „Prace nierozpoczęte / materiały niezainstalowane" i „Razem zamówienie". Δ, pokrycie wyceny i udział wyceny są **formułami** (`D-C`, `D/C`, `C/$C$razem`), więc ręczna poprawka kwoty w arkuszu przelicza je sama. Doszła kolumna `g` w arkuszu podsumowania.
- Nierozpoczęte liczą się przez ODEJMOWANIE (całość − domknięte − w realizacji), nie własnym testem: nowy stan osi wpadnie tam sam, zamiast wypaść z bilansu i cicho rozjechać sumę.
- `test/test-eksport-realizacji.cjs` — test czyta teraz wygenerowany plik z powrotem i sprawdza, że domknięte + w realizacji + nierozpoczęte równa się „Razem zamówienie".

### słownik
- przeniesiono `realization-zamkniete-cuts`, `realization-w-realizacji` z `RealizationNewTab.jsx` do `wbs/realizationBilans.js`
- dodano `realization-bilans-wykonania`

## 2026-09-08 — Eksport Excel i protokół odbioru wspólne dla obu zakładek realizacji

### architektura / API
- `ui-funkcja` `realization-export-excel` — **eksport Excel wyjęty z ciała `RealizationTab` na poziom modułu** jako `eksportRealizacjiXlsx({ rows, visibleTypes, odbiorByRoot, orderName, searchQuery, colFilters, etykietyKolumn, accepted })`. Woła go teraz także zakładka „Realizacja_new" — jeden arkusz dla obu widoków, zamiast dwóch plików o tej samej nazwie i różnej zawartości. W komponencie został cienki `realization-export-excel-call` ze stanem „eksportuję…" i komunikatem o błędzie.
- `ui-funkcja` `realization-totals` i `realization-analysis` — `liczTotals(rows)` i `liczAnalize(rows)` też na poziomie modułu: liczy je i nagłówek tabeli, i arkusz „Podsumowanie".
- `ui-funkcja` `realization-plan-value` — `planValueOf` przeniesione do `wbs/realizationShared.js`; wcześniej istniało osobno w obu zakładkach, a po wyjęciu eksportu z komponentu zostałoby bez wartości.
- `ui-zakladka` `RealizationNewTab` — przyciski **Excel** i **Protokół** obok plakietki baselinu, plus licznik „w eksporcie: N z M pozycji". Oba działają na `realization-new-export-rows`, czyli dokładnie na tym, co widać po wyborze gałęzi, filtrach kolumn i przełączniku „Tylko niedomknięte". Modal protokołu jest ten sam co w „Realizacji"; zakładka dostała propsy `accepted` i `oneDriveFolderName` z `DashboardPage`.
- `test/test-eksport-realizacji.cjs` — nowy test dymny: buduje zakładkę esbuildem, podstawia zaślepki DOM i **wykonuje cały eksport** na sztucznych danych. Złapał dwa identyfikatory, które po przeniesieniu zostały bez wartości (`planValueOf`, `accepted`) — parser takich błędów nie widzi.

### wytyczne
- `ui-funkcja` `eksportRealizacjiXlsx` — arkusz opisuje ZAWARTOŚĆ tabeli, nie zakładkę. Nowy widok z wierszami `{ node, card, realization }` ma go wołać, a nie kopiować; różnice widoku (nazwy kolumn w filtrach) przekazuje się przez `etykietyKolumn`.

### słownik
- zmieniono `realization-totals`, `realization-analysis`, `realization-export-excel` — z komponentu na poziom modułu
- dodano `realization-export-excel-call`, `realization-new-export-rows`
- przeniesiono `planValueOf` do `wbs/realizationShared.js` jako `realization-plan-value` (był `realization-new-plan-value`)

## 2026-09-08 — Realizacja_new: filtry kolumn w tabeli pozycji

### architektura / API
- `ui-wiersz` `realization-new-filter-row` — drugi wiersz nagłówka tabeli środkowej z filtrem na każdą kolumnę. Podział jak w „Realizacji" (`realization-col-filter-apply`): `ui-stala` `realization-new-col-filters` — kolumny słownikowe (typ, oferent, status oferty, status zakupu, status wykonania) dostają wielowybór `FilterDropdown` dopasowujący WARTOŚĆ, nie podciąg; nazwa i komentarz dzielą wpis na frazy po `;` na OR; kolumny liczbowe filtrują podciągiem.
- Opcje filtrów liczą się z pozycji wybranej gałęzi PRZED filtrowaniem — inaczej po zaznaczeniu jednego statusu reszta znikałaby z listy i nie dałoby się dobrać drugiego. Filtry składają się z wyborem gałęzi w lewym panelu i z przełącznikiem „Tylko niedomknięte"; pusty wynik pokazuje komunikat z przyciskiem czyszczenia, a wiersz filtrów zostaje na ekranie.
- Czcionka tabeli pozycji podniesiona z 14px na 22px (nagłówki 14px, drobne opisy 18px, szuflada zakupów 20px), szerokości kolumn przeskalowane o ok. 40%, żeby nazwy nie łamały się na kilka linii.

### słownik
- dodano `realization-new-col-filters`, `realization-new-filter-row` — `RealizationNewTab.jsx`

## 2026-09-08 — Realizacja_new: zapis osi, komentarza i wpisów zakupowych

### architektura / API
- **Zakładka „Realizacja_new" przestaje być tylko do odczytu.** Zapisuje: `ui-dropdown` `realization-new-axis-select` — osie `WbsNode.purchaseStatus` i `execStatus`; `ui-input` `realization-new-comment-cell` — `WbsNode.comment` (blur, tylko gdy treść się zmieniła, z rozgłoszeniem `wbs-comment-changed`); `ui-wiersz` `realization-new-entry-row` i `ui-formularz` `realization-new-entry-form` — wpisy `LeafActual` (dodanie, poprawka w miejscu, usunięcie); `ui-funkcja` `realization-new-set-closed` — znacznik `realizationClosed` przyciskiem na karcie pozycji.
- Bez nowych endpointów — te same, co w `RealizationTab`: `PATCH /wbs-nodes/:id`, `POST | PATCH | DELETE /leaf-actuals`, `PATCH /leaf-actuals/close/:id`.
- `ui-funkcja` `realization-new-save-axis` — przeniesiona 1:1 reguła **„cofnięcie zakupu cofa też wykonanie"** (`realization-save-axis`): powrót `purchaseStatus` przed `PARTIALLY_DELIVERED` albo na `CANCELLED` zeruje `execStatus` do NULL, żeby bramka etapu wróciła na swoje miejsce. Tak samo przeniesione: usunięcie ostatniego wpisu zdejmuje `realizationClosed`, a komentarz nowego wpisu dopisuje się do komentarza pozycji osobną linią „zakup: …".
- **Status PLANU (`WbsNode.status`) zostaje read-only** — decyduje o nim Struktura projektu, tak samo jak w starej zakładce. Poza zapisem zostają też filtry, sortowanie, eksport Excel i protokół odbioru.
- Prawo zapisu ma `ADMIN`, `MANAGER`, `LOGISTYK` (ta sama trójka co w `RealizationTab`); analiza kwotowa nad tabelą nadal tylko dla `ADMIN` i `MANAGER`.
- `back-funkcja` — nowy moduł `apps/frontend/src/components/shared/wbs/entryFields.js`: `ENTRY_INPUT`, `FORMULA_HINT`, `NUMERIC_ENTRY_FIELDS`, `growsWithText`, `resolveEntryNumber`, `selectAllOnFocus`, `focusNextInRow` **wyjęte z ciała `RealizationTab`** i współdzielone przez obie zakładki. Bez tego działanie „=4,3*220", Enter do następnego pola i zaznaczanie treści przy wejściu istniałyby w dwóch kopiach i rozjechały się przy pierwszej poprawce.

### wytyczne
- `ui-zakladka` `RealizationNewTab` — **poprzednia wytyczna „widok tylko do odczytu" jest nieaktualna**: zakładka zapisuje. Dopóki obie zakładki żyją obok siebie, każda zmiana reguły zapisu (kolejność osi, bramki, dopisywanie komentarza wpisu) musi trafić do OBU — mutacje siedzą w ciele obu komponentów. Docelowo mają zejść do wspólnego hooka, tak jak zeszły pola wpisu do `entryFields.js`.
- `ui-funkcja` `resolveEntryNumber` — reguła „=" należy do `wbs/entryFields.js`, nie do widoku. Nowy widok z wpisami realizacji importuje ją stamtąd, nie kopiuje.

### słownik
- dodano 10 anchorów zapisu w `RealizationNewTab.jsx` (`realization-new-fetch-actuals`, `-save-comment`, `-save-axis`, `-add-actual`, `-set-closed`, `-axis-select`, `-comment-cell`, `-entry-field`, `-entry-row`, `-entry-form`)
- dodano `entry-input-class` — `wbs/entryFields.js`
- zmieniono ścieżkę 6 anchorów przeniesionych z `RealizationTab.jsx` do `wbs/entryFields.js`

## 2026-09-08 — Realizacja_new: bilans domkniętych pozycji i kolejność kolumn w tabeli zakresów

### architektura / API
- `ui-tabela` `realization-new-bilans-zamkniete` — nowa sekcja analizy: **bilans kwotowy pozycji, które są już za nami**, liczony wyłącznie z osi wykonania: wykonane / zainstalowane (`execStatus = DONE`) i odebrane (`HANDED_OVER`), plus wiersze „Domknięte łącznie", „W realizacji" i „Prace nierozpoczęte / materiały niezainstalowane". Statusy w drodze (do wykonania, w toku, wstrzymane) oraz zamknięcia bez wykonania (`UNFINISHED`, `CANCELLED`) siedzą w wierszu „Do wykonania". Dotąd analiza pokazywała tylko UDZIAŁ POZYCJI na pasku osi, bez kwot.
- `ui-stala` `realization-new-zamkniete-cuts` — definicje przekrojów. `DONE` i `HANDED_OVER` wykluczają się wzajemnie (to jedno pole), więc suma wierszy jest sumą pozycji. Osobno stoi **fakt z dziennika** — pozycje z co najmniej jednym wpisem `LeafActual`; przecina się ze statusami i celowo NIE wchodzi do „Domknięte łącznie", bo faktura bez przestawionego statusu nie znaczy, że robota jest za nami.
- Nowy kafel „Wykonane / zakupione / zamknięte" w górnym rzędzie analizy: wycena domkniętych pozycji, licznik z ilu, zakup i procent wyceny zamówienia.
- `ui-tabela` — w tabeli „Realizacja zakresów głównych" zmieniona kolejność kolumn: nazwa zakresu (zwężona do 170 px, pełna w tooltipie) → pokrycie kwotowe → oś zakupu → oś wykonania → poz. → wycena → zakup → Δ → dni wyk./plan. Paski wizualne stoją teraz przy nazwach, liczby zebrane po prawej.

### wytyczne
- `ui-tabela` `BilansZamkniete` — kwoty w tym bilansie to **wycena i zakup CAŁEJ pozycji**, nie wartość samej robocizny. `WbsNode.execStatus` wisi na pozycji razem z materiałem, który do niej wszedł, i rozdzielenie tego wymagałoby osobnego pola w schemacie.

### słownik
- dodano `realization-new-zamkniete-cuts` — cztery przekroje pozycji domkniętych, `RealizationNewTab.jsx`
- dodano `realization-new-bilans-zamkniete` — tabela bilansu domkniętych pozycji, `RealizationNewTab.jsx`

## 2026-09-08 — Zakładka „Realizacja_new" — ścieżka odczytu nowego układu Realizacji

### architektura / API
- `ui-zakladka` `tab-realization-new` — nowa zakładka **„Realizacja_new"** obok dzisiejszej „Realizacji", **wyłącznie do odczytu**. Przenosi do aplikacji układ z makiety `test/prototypy-realizacja/5-split-zakupy.html`: trzy panele (lewo GDZIE — drzewo gałęzi, środek ILE I ZA CO — 13 kolumn z szufladą zakupów, prawo CO DOKŁADNIE — karta pozycji) plus analiza zamówienia nad nimi. Stoi obok starej zakładki celowo — dopiero porównanie obu na tym samym zamówieniu rozstrzyga, czy układ wchodzi na stałe.
- `ui-stala` `realization-new-preview-emails` — zakładkę widzi wyłącznie `andrzej@gigatel.app`. Gate po **e-mailu z tokenu**, nie po roli: to podgląd jednej osoby, a nie uprawnienie — ADMIN ma go nie otwierać nikomu innemu. Wymagało dołożenia `email` do tego, co `decodeToken()` zwraca z JWT (payload już je niósł, front go nie czytał).
- `ui-funkcja` `realization-new-branch-index` — **`branchId` liczony na froncie**: najbliższa gałąź w górę drzewa. W prawdziwych danych liść bywa podwieszony pod innym liściem („licencja ACC7 - ENT" pod kamerą Avigilon, która sama jest pozycją kosztową z zakupami), więc grupowanie po `parentId` wsadzało go pod nieistniejącą gałąź i gubiło razem z jego zakupami. Pola nie ma w bazie — jeśli układ wejdzie na stałe, warto je policzyć w `getUnifiedTree`, a nie w każdym widoku osobno.
- Gałęzie najwyższego poziomu mają `parentId = NULL`, więc drzewo nie ma jednego wierzchołka — lewy panel dokłada syntetyczny korzeń `__root__` (`realization-new-synthetic-root`). Nie jest nigdzie zapisywany.
- Zakładka nie konsumuje `searchQuery`, więc pole wyszukiwania w nagłówku jest na niej **ukryte** — filtry i szukajka to otwarta część projektu tego układu, a pole, które nic nie robi, kłamałoby.
- Zestaw kolumn przycięty z 16 do 13 wobec `realization-col-defs`. Wypadły: „Przedmiot projektu" (duplikat wyboru z lewego panelu), „Produkt / zakres" (powtarzał „Nazwę" w 77 z 80 pozycji), „Dokument" (0 z 8 wpisów ma numer — został w szufladzie, bo faktura opisuje pojedynczy zakup), „Wpisy" (licznik powtarzał strzałkę i nagłówek panelu). Doszła „Typ" jako osobna kolumna.
- Bez własnych reguł liczenia: `planUnitOf`, `purchaseUnitOf`, `realizationOf`, `buildCardMap` i `axisGateOf` pochodzą z `realizationShared.js` i `wbsConstants.js`, tych samych, z których liczy „Realizacja" i panel Materiały. Zweryfikowane na `CMC- Serwerownia ZDC1-K9_2026`: obie zakładki pokazują **409 429,68 zł wyceny i 19 427,00 zł zakupów** na 80 pozycjach.

- `ui-funkcja` `realization-resolve-card` — **tag `req:<id>` ustępuje karcie, która jawnie należy do liścia** (`wbsNodeId === node.id` albo `=== node.sourceWbsNodeId`). Nowy helper `realization-card-tag-owned` rozstrzyga „czyja to karta". Gdy nic nie przypisuje się do liścia wprost, tag nadal wygrywa — dla snapszotów bywa jedynym wiązaniem, jakie zostało; kolejność po zmianie: karta z tagu (jeśli własna) → karta po `wbsNodeId` → karta z tagu (obca) → dopasowanie po nazwie. Zasięg dopasowania bez zmian: na `CMC- Serwerownia ZDC1-K9_2026` przed i po zmianie 37 liści ma kartę, 0 zgubionych, 12 wskazuje teraz własną zamiast obcej.
- **Rozjazd wyceny Realizacja ↔ Budżet naprawiony.** Liść „Bypass" miał tag `req:` do karty INNEGO węzła (cena 2,00 zł) mimo własnej karty z poprawnymi 8000,00 zł, więc Realizacja pokazywała wycenę zamówienia o 7998,00 zł niższą niż Budżet (409 429,68 zł zamiast 417 427,68 zł). Po poprawce obie zakładki i Budżet pokazują **417 427,68 zł**. Dotyczyło to obu zakładek realizacji i panelu Materiały, bo `buildCardMap` jest wspólne.

- `ui-stala` `realization-baseline-version` — **Realizacja czyta koszty jedn. i ilości z BASELINU, nie z wersji wybranej w belce górnej.** Kolejność: `ProcessNode.acceptedVersionId` (zaakceptowana oferta) → aktywny snapszot (`ProjectVersion.isActive`) gdy zamówienie nie ma jeszcze baselinu. Dotąd obie zakładki dostawały `selectedVersionId`, więc obejrzenie starego snapszotu w nagłówku podmieniało liczby, wobec których rozliczane są zakupy — a realizacja rozlicza się wobec zakresu przyjętego przez klienta, nie wobec tego, co ktoś akurat ogląda. Wpisy `LeafActual` wiszą po `wbsRootId`, czyli poza wersją, więc zmiana źródła planu nie rusza ani jednego zakupu.
- `ui-propsy` `realization-plan-label` — nagłówek obu zakładek realizacji niesie plakietkę „Plan z baselinu: <wersja>" albo „Brak baselinu — plan z aktywnego snapszotu: <wersja>". Bez niej przełącznik wersji, który nie zmienia liczb, wygląda na zepsuty. Plakietkę widzi każda rola, także ta bez dostępu do analizy kwotowej.
- `SnapshotEditGuard` nie blokuje już zakładek realizacji przy wybranym nieaktywnym snapszocie — pokazują baseline, więc nie ma tam czego chronić. Dla pozostałych zakładek zachowanie bez zmian.
- Stan na dziś: baseline **nigdzie nie różni się** od aktywnej wersji (dev 2 zamówienia z baselinem i 33 bez, produkcja 2 i 34), więc wdrożenie nie przesuwa żadnej dzisiejszej liczby — porządkuje zachowanie na przyszłość i odcina przełącznik wersji od realizacji.

- `ui-funkcja` `realization-plan-unit-of` — **odwrócona kolejność źródeł kosztu jedn. planu: `WbsNode.unitCost` przed kartą** (`MaterialRequirement.budgetedPriceNetto`). Karta wchodzi już tylko wtedy, gdy węzeł nie ma własnej ceny. Powód: karta i węzeł są edytowalne osobno, więc Budżet i Realizacja cicho rozjeżdżały się na tej samej pozycji. Zweryfikowane na pełnym zrzucie produkcji przeniesionym na dev (36 zamówień, 33 z pozycjami kosztowymi, 1248 liści): przed zmianą **5 zamówień** miało rozjazd na łącznie **72 922,40 zł**, po zmianie **0 zamówień i 0,00 zł**.
- Sama poprawka `buildCardMap` NIE wystarczyła — zamknęła tylko część przypadków (76 836,17 zł → 72 922,40 zł). Reszta to liście, których WŁASNA karta ma inną cenę niż węzeł: „Szafa Rack - zabudowa kioskowa" 8000 vs 13000 zł/szt (+30 000 zł), „szafka BTS 32U" 1100 vs 3000 (+3800), „Patchcord" 50 vs 15 (−35). Najgorszy jest „Głośniki" z kartą wycenioną na **0 zł** przy węźle 4836 zł/szt — `??` nie przepuszcza zera, więc plan pokazywał 0 zamiast 38 688 zł.
- Odwrócenie jest bezpieczne w drugą stronę: z **174 liści z `unitCost = 0` ani jeden** nie ma karty z ceną, więc nic nie ginie. Poprawka `buildCardMap` zostaje mimo to — obca karta nadal fałszowałaby specyfikację techniczną, propozycje, zdjęcie i cenę zakupu (`purchaseUnitOf`).

### słownik
- dodano sekcję `#### Zakładka „Realizacja_new"` — 17 anchorów komponentu `RealizationNewTab` oraz gate i wpis TAB_META w `DashboardPage.jsx`

### wytyczne
- `ui-zakladka` `RealizationNewTab` — widok jest **tylko do odczytu** i taki ma zostać, dopóki układ nie zostanie przyjęty. Edycja statusów, wpisów, filtry, sortowanie, eksport Excel i protokół odbioru zostają w `RealizationTab`; dublowanie zapisu w dwóch zakładkach rozjechałoby oba widoki.
- `ui-stala` `REALIZATION_NEW_PREVIEW_EMAILS` — lista podglądu, nie uprawnienie. Rozszerzać wyłącznie na wyraźną prośbę, nie „przy okazji" nadawania ról.
- `ui-funkcja` `planUnitOf` — **plan czyta `WbsNode.unitCost`, nie kartę**. Budżet liczy z węzła i to jego liczbę widzi klient; każde inne źródło rozjeżdża ekrany bez ostrzeżenia. Karta materiałowa opisuje PRODUKT (specyfikacja, propozycje, cena zakupu), nie cenę ofertową pozycji.
- **USUNIĘTY (produkcja i dev, 2026-09-08):** wpis `68073ca7-5ec6-4270-8f1e-41e8e6e92b4f`, 100 szt × 4,19 zł = 419,00 zł, dostawca SONEPAR, bez autora i bez numeru dokumentu. Kopia wiersza jako `INSERT` leży poza repo w scratchpadzie sesji (`wpis-419-backup.sql`) obok pełnego zrzutu produkcji z 14:44. Po usunięciu: CMC ma 53 wpisy na 204 983,16 zł, ZERO sierot poza baselinem, a pozycji „złączki uziemienia" zostają 2 zakupy na 335,20 zł (80 szt wobec planu 100). Liczba widoczna w zakładce NIE zmieniła się — usunięte zostały wyłącznie dane, których interfejs i tak nie pokazywał.
- **jeden wpis realizacji na produkcji siedział na innej kopii pozycji niż baseline.** Pozycja „złączki uziemienia do korytek" istnieje w 7 egzemplarzach (żywe drzewo + 6 wersji) i zakupy rozeszły się na dwa z nich: 100 szt = 419,00 zł na kopii z żywego drzewa (niewidoczne w Realizacji) oraz 50 szt = 209,50 zł i 30 szt = 125,70 zł na kopii z baselinu (widoczne). Dwa pierwsze wpisy powstały W TEJ SAMEJ SEKUNDZIE (2026-08-16 14:45:31), z tą samą datą i ceną, komentarze „Przeniesione z propozycji zakupu" i „Według Piotra wystarczy 50 sztuk" — to wygląda na jednorazowy import, który zapisał ten sam zakup dwa razy, i późniejszą korektę ilości na jednej kopii. Czyli prawdopodobnie DUPLIKAT, a Realizacja pokazuje właściwą wersję. Do rozstrzygnięcia biznesowo, nie kodem.
- **Wersjonowanie WBS działa poprawnie — sprawdzone eksperymentem, nie rozumowaniem.** Na produkcji `sourceWbsNodeId` jest NULL na wszystkich 2607 sklonowanych węzłach, co wyglądało na zepsuty łańcuch wersji, ale ma dwie niegroźne przyczyny: 6 wersji CMC powstało PRZED migracją `20260813150000_leaf_actuals`, która dodała tę kolumnę (baseline „zakres ostateczny" = 2026-08-04), a jedyne dwie wersje utworzone później mają zero węzłów w żywym drzewie — ich WBS powstał od razu wewnątrz wersji i nigdy nie był klonowany, więc NULL jest tam poprawny (węzeł jest własnym korzeniem). Od dodania kolumny NIE ODBYŁO SIĘ ani jedno klonowanie, więc mechanizm był po prostu nieużywany. Test na kopii produkcji: utworzenie wersji z baselinu CMC dało 112/112 węzłów z wypełnionym `sourceWbsNodeId` i **wszystkie 53 wpisy realizacji (204 983,16 zł) pozostały widoczne**. Wersja testowa usunięta, aktywna przywrócona.
- `ui-zakladka` Realizacja i Realizacja_new — **źródłem planu jest baseline, nigdy `selectedVersionId`**. Każdy nowy widok rozliczeniowy ma brać wersję z `realizationVersionId`, a nie z przełącznika w belce górnej.
- `ui-funkcja` `buildCardMap` — **tag `req:` na węźle NIE JEST wiarygodny sam z siebie**. Kopiowanie pozycji i `auto-requirement` zostawiają wskaźniki do kart innych węzłów o tej samej nazwie: na dev 12 z 18 rozwiązywalnych tagów wskazywało obcą kartę, na produkcji 248 liści. Każde nowe dopasowanie liść↔karta ma najpierw pytać, czy karta należy do tego węzła.
- **wycena w Realizacji musi zgadzać się z Budżetem** — Budżet liczy `SUM(WbsNode.unitCost × quantity)` i to jest liczba, którą widzi klient. Każdy widok, który dla strony planu sięga po `MaterialRequirement.budgetedPriceNetto`, musi trafiać na kartę TEGO liścia; rozjazd między ekranami nie ma gdzie się ujawnić i potrafi stać miesiącami.
- `schema-pole` `WbsNode.branchId` — **nie istnieje**. Każdy widok grupujący liście po gałęzi musi policzyć go sam (`buildBranchIndex`); `parentId` do tego nie wystarcza.

## 2026-09-07 — Ciemna szuflada, zawijane nagłówki i wielowybór filtrów w Realizacji

### architektura / API
- **szuflada jest CIEMNIEJSZA od wierszy wokół, nie jaśniejsza** (`expand-drawer`): `DRAWER.surface` z `#182236` na `#05080f`. Jasna płaszczyzna na ciemnym tle tabeli ledwie się odcinała — rozwinięcie czytało się jak wiersz z lekko innym odcieniem. Ciemna „studnia" cofa rozwiniętą pozycję pod poziom listy, a akcent (kręgosłup + listwa domykająca) zostaje jedynym jasnym elementem szuflady i dlatego prowadzi wzrok. Zmiana obejmuje WSZYSTKIE TRZY tabele liści (Materiały, WBS, Realizacja) — `DRAWER` jest jednym źródłem wyglądu szuflady i rozjazd między widokami byłby regresem, nie oszczędnością.
- `ui-kolumna` `realization-header-wrap` — nagłówki tabeli realizacji ZAWIJAJĄ się na kolejne wiersze zamiast urywać wielokropkiem. Przy domyślnych szerokościach „Koszt jedn. wyce…" i „Koszt jedn. zaku…" wyglądały identycznie i nie dało się poznać, która kolumna jest która. `align-bottom` na `<th>` trzyma wszystkie napisy przy dolnej krawędzi, więc wiersz nagłówka nie faluje przy różnej liczbie linii.
- **filtr kolumny SŁOWNIKOWEJ to wielowybór z polami wyboru** (OR wewnątrz kolumny, AND między kolumnami) — ten sam mechanizm co w tabeli Budżet. Objęte kolumny: `Przedmiot projektu` (gałąź), `Dostawca`, `Status oferty`, `Status zakupu`, `Status wykonania`. Kolumny wolnotekstowe (`Nazwa`, `Produkt / zakres`, `Dokument`, `Komentarz`) przyjmują kilka fraz rozdzielonych `;`, też na OR. Kolumny liczbowe zostają przy dopasowaniu podciągu.
- wielowybór dopasowuje WARTOŚĆ, nie podciąg: „Zamówione" nie łapie się na „Nie zamówione", a gałąź „Kamery" na „Kamery zewnętrzne" — dotąd filtr statusu był polem tekstowym i takie fałszywe trafienia były jedyną dostępną drogą.
- `ui-dropdown` `FilterDropdown` wyprowadzony z `BudgetTable.jsx` do własnego pliku `wbs/FilterDropdown.jsx` i współdzielony przez Budżet i Realizację. Prop `accent` niesie stronę widoku (`blue` = wycena, `teal` = zakup/realizacja) — ta sama semantyka koloru co w `DRAWER.accent`.
- `ui-stan` `filterOptions` liczy listę wyborów z CAŁEJ tabeli, nie z wierszy po filtrze: gdyby liczyła z wyniku, po zaznaczeniu jednego statusu reszta zniknęłaby z listy i nie dałoby się dobrać drugiego.
- arkusz „Podsumowanie" w eksporcie Excel wypisuje wielowybór jako listę przez „lub" — ma powiedzieć, CO było zaznaczone, a nie że filtr w ogóle istniał.

### słownik
- zmieniono `budget-filter-dropdown` → `filter-dropdown` — komponent przeniesiony do `apps/frontend/src/components/shared/wbs/FilterDropdown.jsx`
- dodano `realization-filter-cols` — `ui-stala` `DROPDOWN_FILTER_COLS` / `TEXT_FILTER_COLS`, rodzaj filtra kolumny, `RealizationTab.jsx`
- dodano `realization-has-col-filter` — `ui-funkcja` `hasColFilter`, czy filtr kolumny cokolwiek zawęża, `RealizationTab.jsx`
- dodano `realization-filter-options` — `ui-stan` `filterOptions`, wartości do wielowyboru, `RealizationTab.jsx`
- dodano `realization-col-filter-apply` — `ui-funkcja` zastosowania filtrów kolumnowych, `RealizationTab.jsx`
- dodano `realization-header-wrap` — `ui-kolumna` zawijanie nagłówków tabeli realizacji, `RealizationTab.jsx`

### wytyczne
- `ui-sekcja` szuflada — kierunek kontrastu jest CIEMNY: rozwinięcie schodzi pod poziom listy, nie wychodzi nad nią. Jasnym elementem szuflady zostaje wyłącznie akcent (kręgosłup, listwa). Nowe rozwinięcia w innych tabelach mają iść tą samą drogą.
- `ui-funkcja` `hasColFilter` — pusta tablica wielowyboru jest w JS PRAWDZIWA. Każde miejsce sprawdzające „czy filtr aktywny" ma iść przez tę funkcję; gołe `if (val)` uznaje odznaczony dropdown za filtr i zostawia pustą tabelę.
- `ui-dropdown` filtr kolumny — kolumna o SKOŃCZONYM zbiorze wartości dostaje wielowybór, kolumna o otwartym zbiorze pole tekstowe. Wpisywanie statusu z klawiatury zawsze skończy się fałszywym trafieniem albo literówką.

## 2026-09-07 — Szuflada gałęzi w Realizacji, jedna otwarta na raz

### architektura / API
- gałąź w zakładce Realizacja rozwija się jak SZUFLADA — dokładnie ta sama forma co przy rozwiniętej pozycji (`expand-drawer`): nagłówek gałęzi dostaje płaszczyznę `DRAWER.surface` i górną krawędź w kolorze akcentu, wszystkie jej pozycje (razem z wpisami, panelem i formularzem) jadą na wspólnym kręgosłupie przy lewej krawędzi, a całość domyka pełna listwa `DRAWER.cap`. Ten sam zabieg co `wbs-drawer-css` w drzewie WBS, tyle że w turkusie strony realizacji.
- otwarta jest NAJWYŻEJ JEDNA gałąź: `ui-stan` `openGroupKey` trzyma klucz otwartej zamiast zbioru zwiniętych (`collapsedGroups`), więc „jedna szuflada na raz" jest STANEM, a nie regułą pilnowaną przy każdym kliknięciu. Widok otwiera się z gałęziami zamkniętymi — nagłówek niesie liczbę pozycji, sumy wyceny i zakupu oraz plakietki trzech osi, więc sama lista gałęzi jest podsumowaniem zamówienia.
- `ui-hook` `realization-open-group-sync` pilnuje, żeby otwarta gałąź istniała w tym, co zostawił filtr; gdy po zawężeniu zostaje JEDNA gałąź, otwiera się sama — inaczej wyszukiwarka zawężająca do jednej gałęzi pokazywałaby sam nagłówek. Zależnością jest PODPIS zestawu gałęzi, nie tablica `groups`: ta przelicza się przy każdej edycji wiersza i zamykałaby gałąź w trakcie pisania.
- listwa domykająca pozycję (`realization-drawer-cap`) nie rysuje się na OSTATNIEJ pozycji gałęzi — tam domknięcie robi już listwa gałęzi, a dwie stykające się czytałyby się jak jedna gruba na 8 px zamiast jak dwa domknięcia.
- kręgosłup na wierszu pozycji jest teraz bezwarunkowy: wiersz renderuje się wyłącznie wewnątrz otwartej gałęzi, więc należy do jej szuflady niezależnie od tego, czy sam jest rozwinięty.

### słownik
- usunięto `realization-collapsed-groups` — zbiór zwiniętych gałęzi zniknął razem z kodem
- dodano `realization-open-group` — `ui-stan` `openGroupKey`, klucz otwartej gałęzi, `apps/frontend/src/components/shared/RealizationTab.jsx`
- dodano `realization-open-group-sync` — `ui-hook` dopasowujący otwartą gałąź do wyniku filtra, `apps/frontend/src/components/shared/RealizationTab.jsx`
- dodano `realization-group-cap` — `ui-wiersz` listwa domykająca szufladę gałęzi, `apps/frontend/src/components/shared/RealizationTab.jsx`

### wytyczne
- `ui-sekcja` szuflada — rozwinięcie na KAŻDYM poziomie tabeli (gałąź, pozycja) ma tę samą formę: płaszczyzna + kręgosłup + listwa domykająca. Poziom rozróżnia ZASIĘG, nie wygląd.
- `ui-stan` akordeon — stan otwarcia trzymaj jako KLUCZ otwartego elementu, nie jako zbiór zamkniętych. Zbiór wymaga pilnowania niezmiennika „najwyżej jeden" przy każdym zapisie i rozjeżdża się, gdy element znika z widoku po filtrze.

## 2026-09-03 — „Odebrane" wprost w dropdownie osi wykonania

### architektura / API
- `ui-dropdown` select osi wykonania w zakładce Realizacja pokazuje `HANDED_OVER` WPROST (`ui-stan` `execSelectCode`), zamiast wieszać pod sobą osobną plakietkę „Odebrane". Wartość dalej NIE idzie do bazy — liczy ją `handedOverFromProtocol` z rejestru protokolów odbioru, więc wycofanie dokumentu samo cofa pozycję do `DONE`. Numery protokołów przeniosły się z plakietki do tooltipa selecta.
- komórka mówi teraz to samo, co wyszukiwarka, sortowanie i eksport (`execStatusLabelOf` / `execCodeOf`), które od początku składały „Odebrane" do jednego kodu — select był jedynym miejscem pokazującym surowy `WbsNode.execStatus`.
- plakietka na wierszu GAŁĘZI (`BranchAxisBadge`) zostaje bez zmian — tam „Odebrane" to agregat z pozycji poniżej, a nie stan jednej pozycji.

### słownik
- usunięto `realization-handed-over-badge` — plakietka „Odebrane" zniknęła razem z kodem
- dodano `realization-exec-select-code` — `ui-stan` `execSelectCode`, kod pokazywany w selekcie osi wykonania, `apps/frontend/src/components/shared/RealizationTab.jsx`

### wytyczne
- `ui-dropdown` oś wykonania — stan WYLICZONY z dokumentu pokazuj W kontrolce, nie obok niej. Warunek `execStatus === 'DONE'` w `handedOverFromProtocol` sprawia, że wybór innej wartości sam zdejmuje „Odebrane", więc select nie odbija wyboru użytkownika mimo że wartość jest wyliczana, a nie zapisywana.

## 2026-09-03 — akceptacja całej wyceny kciukiem, baseline jako kopia bez pozycji odrzuconych

### architektura / API
- **kciuk zamraża KOPIĘ, nie akceptowaną wersję.** `POST /orders/:nodeId/accept` tworzy nową `ProjectVersion` o etykiecie `„<etykieta akceptowanej wersji> zaakceptowany"`, klonuje do niej pełny freeze danych (`VersioningService.createFrozenCopy`), KASUJE z kopii pozycje odrzucone razem z poddrzewami i dopiero na nią ustawia `ProcessNode.acceptedVersionId`. Zamrożony snapshot zawiera wyłącznie to, co klient kupił — bez polegania na filtrze przy odczycie. Ręczne kopiowanie wersji i wycinanie z niej odrzuconych gałęzi przed kciukiem robi się teraz samo, w jednej transakcji.
- kopia jest NIEAKTYWNA — praca dalej idzie na wersji, która była aktywna przed kciukiem (ACTIVE ≠ BASELINE). `createVersion` aktywuje nową wersję i dlatego NIE nadaje się do tego zadania; `createFrozenCopy` bierze `tx` z zewnątrz, więc kopia i wskaźnik baseline powstają albo razem, albo wcale.
- akceptowana wersja zostaje NIETKNIĘTA razem z pozycjami odrzuconymi — to historia tego, co poszło do klienta.
- przycięcie kopii kasuje wyłącznie KORZENIE odrzuconych pozycji: `WbsNode.parent` i `MaterialRequirement.wbsNode` mają `onDelete: Cascade`, więc podpozycje i karty materiałowe lecą razem z rodzicem.
- `ProjectVersion` ma `@@unique([nodeId, label])`, więc etykieta kopii rozbija kolizję licznikiem (`… zaakceptowany (2)`) — po cofnięciu akceptacji poprzednia kopia ZOSTAJE w liście wersji.
- `acceptPreview` zwraca `snapshotLabel` — modal mówi wprost, jaka kopia powstanie.
- cofnięcie akceptacji dopasowuje wpis `ACCEPT` po `diff.snapshotVersionId` (fallback na `diff.versionId` dla akceptacji sprzed wdrożenia kopii). Kopia po cofnięciu ZOSTAJE — jest zapisem tego, co raz zaakceptowano.
- kciuk managera (`POST /orders/:nodeId/accept`) domyka DECYZJE PLANU: każda pozycja akceptowanej wersji, której klient nie odrzucił, przechodzi na `CONFIRMED`. Dotąd akceptacja ustawiała sam wskaźnik `ProcessNode.acceptedVersionId`, więc pozycje zostawały na „Nowe"/„Zaproponowane", a `axisGateOf` trzymał obie osie realizacji za bramką „Czeka na akceptację" — status trzeba było przeklikać pozycja po pozycji.
- masowy zapis obejmuje też wersję AKTYWNĄ, gdy różni się od akceptowanej (ACTIVE ≠ BASELINE): realizację prowadzi się na wierszach żywych, więc to ICH status otwiera osie. Parowanie po korzeniu klonu (`sourceWbsNodeId ?? id`), tak samo jak w `comparison`. Pozycja dopisana do wersji żywej PO snapshocie zostaje bez zmian.
- pozycje ODRZUCONE wypadają z zakresu baseline: z sumy w modalu akceptacji (`acceptPreview`) i z porównania wycena↔zakup (`comparison` — wierszy, sum KPI i mianownika pokrycia). Zostają w wersji jako historia. Dotąd jedyną drogą do baseline bez odrzuconych było skopiowanie snapshotu, ręczne wykasowanie odrzuconych liści i gałęzi i dopiero akceptacja tej kopii — czyli akceptowało się INNĄ wersję niż ta wysłana do klienta, a odrzucone znikały bez śladu.
- `acceptPreview` zwraca dodatkowo `rejectedCount`, `rejectedSum` i `toConfirmCount`; modal pokazuje, ile pozycji i za jaką kwotę zostaje poza baseline oraz ile statusów przestawi kciuk.
- odrzucona pozycja nie jest „zakresem+" w porównaniu: filtr `isRejectedPlan` stoi w `onlyPositions`, więc działa na OBU stronach naraz — baseline i wersji żywej.
- cofnięcie akceptacji (`POST /orders/:nodeId/revoke-accept`) zdejmuje masowe `CONFIRMED` — tak samo jak cofnięcie zakupu cofa oś wykonania. Cofa WYŁĄCZNIE pozycje zapisane przez ten kciuk (lista `{id, from}` w `AuditLog.diff.confirmed`) i tylko te, których nikt potem nie ruszył: pozycja ze zmienionym statusem albo z ruszoną realizacją (`purchaseStatus` / `execStatus`) zostaje nietknięta.
- nowy `apps/backend/src/common/plan-status.util.ts` — serwerowe lustro `planStatusFromAny` z `wbsConstants.js` razem ze słownikami etykiet (import z arkusza zapisuje do `WbsNode.status` polską nazwę, nie kod).

### zakres pieniędzy — pozycje odrzucone poza budżetem
- `ui-funkcja` `stripRejectedNodes` (`wbsConstants.js`) — jedno źródło zakresu dla PIENIĘDZY. Pozycja odrzucona wypada z tabeli Budżet, z kafli KOSZT/PRZYCHÓD/ZYSK/MARŻA, ze stopki „Wartość zafiltrowana", z walidacji wyceny przed eksportem i z eksportów oferty oraz budżetu. W drzewie WBS (Struktura projektu) ZOSTAJE — tam jest historia oferty i dropdown, którym cofa się decyzję.
- `ui-stan` `budgetScopeData` (`UnifiedWbsPanel.jsx`) — `wbsData` bez odrzuconych; czytają z niego `buildRows(VIEWS.BUDGET)`, `offerRevenueTotal`, `workDaysMemo`, tabele w Założeniach, `buildWbsTreeDump`, `handleExportBudgetExcel` i `handleExportOfertaWbsExcel`. Drzewo WBS dalej czyta `wbsData`.
- `ui-funkcja` `sumChildrenCost` / `sumChildrenOfferPrice` (`WBSHybridTable.jsx`) — sumy gałęzi zwracają 0 dla pozycji odrzuconej, więc wartość nad gałęzią zgadza się z tabelą Budżet.
- `back-funkcja` `MaterialRequirementsService.budgetSums` — karty materiałowe wiszące na pozycjach odrzuconych wypadają z `sumWycena`, `sumZakup` i `purchaseDelta` (kafle „Rzeczywiste").
- `BudgetModesPanel` (tryby baseline) i sekcja Budżet w `projectPdfExport.js` liczą ten sam zawężony zakres.
- odrzucenie pozycji zabiera ze sobą CAŁE poddrzewo (`rejectedNodeIds` na backendzie, `stripRejectedNodes` na froncie): „drabinka kablowa" z 7 podpozycjami to jedna decyzja klienta, nie osiem. Na danych dev odrzucenie samej drabinki zdejmuje z budżetu 12 451,30 zł zamiast 1 002,40 zł.

### testy
- `test/plan-status-lustro.test.mjs` — front (`planStatusFromAny`) i backend MUSZĄ dawać ten sam kod dla każdego wejścia: kodu planu, starego kodu realizacyjnego, etykiety z importu, pustki. Test wyciąga słowniki WPROST z pliku backendu, więc pilnuje źródła, nie kopii. Wyłapał dwa rozjazdy w pierwszej wersji lustra („Zaproponowane" i kod małymi literami).

### wytyczne
- `back-funkcja` `planStatusFromAny` — ZAKRES BASELINE zależy od tej funkcji, więc obie strony muszą czytać status identycznie. Rozjazd znaczy, że pozycja przekreślona na ekranie jako odrzucona siedzi w kwocie akceptacji. Każda zmiana reguły idzie równolegle na froncie i w `plan-status.util.ts`, a `test/plan-status-lustro.test.mjs` musi przejść.
- `schema-pole` `WbsNode.status` — dopasowanie BEZ wielkości liter dotyczy wyłącznie ETYKIET („odrzucone" z importu). Kody porównujemy dosłownie: `rejected` małymi literami NIE jest `REJECTED` po żadnej ze stron. Nie „naprawiać" tego jednostronnie.
- pozycji odrzuconej nie kasujemy z wersji, żeby zawęzić baseline — od tego są statusy. Kasowanie gubi historię tego, co klient dostał w ofercie i odrzucił.
- `ui-funkcja` `stripRejectedNodes` / `back-funkcja` `rejectedNodeIds` — każdy NOWY licznik pieniędzy (kafel, stopka, eksport, suma gałęzi) ma iść przez jedną z tych dwóch funkcji. Wynik jest domknięty na przodkach, więc kod chodzący po łańcuchu rodziców nie musi się bronić przed dziurą w drzewie.
- pozycja odrzucona ZOSTAJE widoczna w drzewie WBS. Znika wyłącznie tam, gdzie liczą się pieniądze — inaczej nie dałoby się cofnąć decyzji klienta.
- `back-funkcja` `OrdersService.accept` — kopia, przycięcie, statusy i wskaźnik baseline MUSZĄ zostać w jednej transakcji (`timeout: 120 s`, bo klon całej wersji nie mieści się w domyślnych 5 s Prisma). Rozbicie na dwie zostawiłoby przy błędzie albo kopię-śmiecia bez wskaźnika, albo wskaźnik na niedokończoną kopię.
- zamrożonej kopii NIE edytujemy — to zapis stanu z chwili akceptacji. Zmiany zakresu po akceptacji idą na wersji aktywnej i widać je jako odchylenia w porównaniu wycena↔zakup.
- `back-funkcja` `OrdersService.accept` — masowy zapis statusów zostawia `REJECTED` nietknięte. Gdyby kiedyś obejmował wszystko, akceptacja skasowałaby decyzję klienta jednym kliknięciem.

## 2026-09-03 — właściciel tylko na pozycjach, domyślny logistyk dla materiału i sprzętu

### architektura / API
- `WbsNode.owner` przypisywany WYŁĄCZNIE do pozycji (typ kosztowy albo węzeł bez dzieci) — gałąź porządkowa i przedmiot projektu pokazują wartość zapisaną wcześniej, ale bez edycji. Reguła lustrzana do statusu (`nodeHasOwnStatus`), egzekwowana po obu stronach: front nie pokazuje `<select>`, `updateNode` pomija pole w zapisie.
- pozycja typu `material` / `equipment` dostaje domyślnego właściciela — logistyka zamówienia. Domyślny logistyk NIE jest osobnym polem w bazie: czytamy go z `OrderRequirements.clientContacts`, z pierwszego kontaktu, którego wolnotekstowa `role` pasuje do `/logisty/i`.
- domyślna wartość wstawiana w trzech miejscach, żeby objąć wszystkie drogi powstania pozycji zakupowej: `createNode` (przeciągnięcie wymagania, generowanie z listy materiałowej), `updateNode` (zmiana typu z zewnątrz) i zmiana typu w tabeli WBS.
- kolumna „Osoba odpowiedzialna" w WBS podpowiada teraz także kontakty zamówienia — `UnifiedWbsPanel` przekazuje je do `WBSHybridTable` propsem `projectContacts`, który wcześniej istniał w sygnaturze, ale nikt go nie podawał (zawsze `[]`).

### słownik
- dodano `node-can-have-owner` — czy węzeł może mieć własną osobę odpowiedzialną, `wbsConstants.js`
- dodano `logistician-role-re`, `contact-owner-label`, `default-logistician-owner` — rozpoznanie logistyka i składanie etykiety właściciela, `wbsConstants.js`
- dodano `project-contacts` — stan kontaktów zamówienia w `UnifiedWbsPanel.jsx`
- dodano `purchase-leaf-types-backend`, `is-purchase-leaf-type` — lustro osi zakupu w `leaf-types.util.ts`
- dodano `logistician-role-re-backend`, `contact-owner-label-backend`, `default-logistician-owner-backend` — nowy plik `default-logistician.util.ts`
- dodano `default-owner-for-purchase`, `wbs-node-owner-leaf-guard`, `wbs-node-owner-default-logistician` — `wbs-nodes.service.ts`

### wytyczne
- `schema-pole` `WbsNode.owner` — trzyma ETYKIETĘ osoby, nie klucz obcy. Etykietę składa WYŁĄCZNIE `contactOwnerLabel` (front) / `contactOwnerLabel` (backend, `default-logistician.util.ts`); inny format po którejkolwiek stronie i `<select>` dostaje wartość spoza opcji, więc pokazuje puste pole nad nazwiskiem zapisanym w bazie.
- `back-funkcja` `defaultOwnerForPurchase` — zapis właściciela na gałęzi POMIJAMY (log + `delete`), nie rzucamy błędem: przez `updateNode` idą PATCH-e innych pól i odrzucenie żądania zablokowałoby np. przemianowanie gałęzi ze starym właścicielem w formularzu.
- domyślny logistyk nadpisuje TYLKO puste pole — zmiana typu nie ma zdejmować nazwiska wpisanego ręcznie.
- domyślnego logistyka NIE bierzemy z reguły `ExtraOrderNotifierService.logisticiansForOrder` (użytkownicy z rolą LOGISTYK mający dostęp do węzła): zwraca wszystkich pasujących, więc wybór jednego byłby losowy. Właścicielem ma być osoba WPISANA do zamówienia.

## 2026-09-03 — Oś zakupu tylko dla materiału i sprzętu

### architektura / API
- `ui-stala` `PURCHASE_LEAF_TYPES` zawężone z `material, equipment, service, lodging, fuel` do `material, equipment`. Nad każdą pozycją „Paliwo" wisiało „Do zamówienia", czego nikt nigdy nie przestawiał — bo w tankowaniu nie ma czego zamawiać. Oś zakupu opisuje DROGĘ TOWARU (zamówione → dostarczone → wydane → zafakturowane), a ta istnieje tylko tam, gdzie „kupione" jest innym stanem niż „zużyte".
- `usługa` zostaje z samą osią WYKONANIA: „dostarczona" i „wykonana" to dla niej ten sam akt, więc dwie osie mówiłyby to samo dwa razy. Fakt zlecenia podwykonawcy widnieje w dostawcy i dokumencie na wpisie realizacji.
- `nocleg` i `paliwo` nie mają odtąd ŻADNEJ osi realizacji — obie kolumny statusowe pokazują „—". To czysty koszt: rozliczają się wpisami realizacji (ilość, kwota, faktura) i to jest cała ich historia.
- `ui-funkcja` `axisGateOf` — bramka „Czeka na dostawę" pyta teraz wprost `hasPurchaseAxis` zamiast `usesMontageLabels`. Po zawężeniu obie listy pokrywają się co do typu, ale predykat opisuje właściwy powód: montaż czeka na zakup wyłącznie tam, gdzie w ogóle jest co kupować.

### migracja danych
- Sama zmiana idzie BEZ migracji: wartości na typach, które straciły oś, ZOSTAJĄ w bazie i przestają być tylko pokazywane. Sprzątanie jest osobną, świadomą decyzją — poniższe skrypty ją przygotowują, ale nic się nie uruchamia samo.
- `test/czyszczenie-osi-zakupu-dryrun.sql` — SAME SELECT-y. Dzieli wiersze na trzy grupy zamiast pokazywać jedną liczbę: **A** oś wykonania niesie już ten sam stan (kasowanie niczego nie gubi), **B** oś wykonania pusta, więc zakup jest JEDYNYM zapisem realizacji, **C** oś wykonania na typie, który jej nie ma. Kubełki są rozłączne i ich suma musi się zgadzać z kontrolą końcową.
- `test/czyszczenie-osi-zakupu.sql` — jedna transakcja, trzy kroki w NIEODWRACALNEJ kolejności: najpierw przeniesienie stanu usług i prac z osi zakupu na oś wykonania (`ISSUED`/`INVOICED`/`DELIVERED` → `DONE`, `PARTIALLY_DELIVERED` → `IN_PROGRESS`, `CANCELLED` → `CANCELLED`), potem dopiero kasowanie. Odwrócenie kroków zgubiłoby wszystko, co krok pierwszy miał uratować.
- `test/czyszczenie-osi-zakupu-rollback.sql` — przywraca DOKŁADNY stan sprzed migracji, wpisany po ID (7 wierszy zrzuconych z produkcji 2026-09-03). Reguła by tego nie odtworzyła: po migracji nie ma już w bazie śladu po skasowanym `ORDERED`.
- Stan produkcji z dry-runu: 2 wiersze w grupie A, 1 do przeniesienia (`Mulczerowanie`, `ISSUED` → `DONE`), 3 usługi z `ORDERED` do skasowania bez przeniesienia, 1 paliwo z `execStatus = DONE`. Razem 7.
- `ORDERED` na usłudze PRZEPADA — oś wykonania nie ma kodu „Zlecone" (decyzja z tego samego dnia: sama oś wykonania wystarczy). Trzy usługi na produkcji stracą informację, że podwykonawca dostał zlecenie. Zostaje ona wyłącznie w dostawcy i numerze dokumentu na wpisie realizacji, o ile ktoś je tam wpisał — na tych trzech pozycjach nie ma ani jednego wpisu.

### testy
- `test/status-agregacja.test.mjs` — tabela osi przepisana pod nowy podział (usługa traci zakup, nocleg i paliwo tracą obie osie).
- `test/status-etap5.test.mjs` — zmienione oczekiwania dla usługi i paliwa, dołożone przypadki „nocleg/usługa nie mają osi zakupu". Gałąź „Montaż" (praca + paliwo) pokazuje na osi zakupu „Brak" zamiast dawnego „Dostarczone" z paliwa.
- `test/sprawdz-eksport-statusy.py` — sprawdza „—" dla KAŻDEGO typu bez danej osi (praca, usługa, nocleg, paliwo) i pilnuje, żeby materiał i sprzęt miały obie osie wypełnione treścią.

### wytyczne
- Skrypt migracyjny, który KASUJE kolumnę, musi najpierw sprawdzić, czy ta kolumna nie jest jedynym zapisem czegoś. Tu połowa wierszy miała pustą oś wykonania i sam zakup — zwykłe `SET kolumna = NULL` cofnęłoby te pozycje do stanu „nikt ich nie tknął". Dry-run ma dzielić wiersze na grupy wg tego, co się z nimi stanie, a nie pokazywać jedną sumę.
- `ui-stala` `PURCHASE_LEAF_TYPES` / `EXEC_LEAF_TYPES` — o przynależności do osi decyduje to, czy oś ma nad danym typem CO OPISYWAĆ, a nie czy pozycja ma dostawcę i fakturę. Nocleg się kupuje i fakturuje, a mimo to osi zakupu nie ma: nie przechodzi przez żaden stan pośredni, więc kolumna stałaby na wartości startowej przez całe życie pozycji.

## 2026-09-03 — Statusy etap 5: realizacja wynika z faktów, nie z klikania

### architektura / API
- `ui-stala` `PURCHASE_STATUS_META` — dołożony kod `PARTIALLY_DELIVERED` („Dostawa częściowa") między `ORDERED` a `DELIVERED`. Opisuje towar W DRODZE: część dojechała, reszta nie. Kod rodzi się razem z tym etapem, więc w bazie nie ma ani jednego wiersza do migracji.
- `ui-przycisk` `StatusHint` — PODPOWIEDŹ statusu realizacji pod dropdownem w zakładce Realizacja, liczona z dziennika wpisów (`realizationOf`): 0 < Σ ilości < plan → zakup „Dostawa częściowa", Σ ilości >= plan → zakup „Dostarczone", pierwszy wpis → wykonanie „W toku". Klik zapisuje tą samą drogą co ręczna zmiana; brak kliku nie zmienia niczego. Świadomie NIE jest automatem — wpis bywa zaliczką, a nie dostawą, i tylko człowiek wie, który to przypadek.
- `ui-funkcja` `suggestAxisStatus` — reguła podpowiedzi w jednym miejscu, wspólna dla komórki i testu. Podpowiedź nigdy nie COFA (porównanie przez `AXIS_STATUS_ORDER`): pozycja „Zafakturowana" nie wraca na „Dostarczone", a wstrzymana nie odwiesza się sama. Pozycja z ręcznym znacznikiem „rozliczone" nie dostaje podpowiedzi w ogóle.
- `ui-funkcja` `aggregateBranchStatus` / `buildAggregatedStatusMap` — agregacja gałęzi uogólniona na TRZY osie parametrem `axis` (`plan` | `purchase` | `exec`). Dotychczasowa reguła bez zmian: rekurencja zatrzymuje się na pierwszym węźle z własnym statusem, a pozycja kosztowa z dziećmi liczy się jako liść. Liść bez danej osi (praca nie ma zakupu, paliwo nie ma wykonania) WYPADA z sumy zamiast wchodzić do niej jako wartość startowa.
- `ui-wiersz` `RealizationGroupRow` — zakładka Realizacja przestała być płaską listą: pozycje jadą pod zwijanymi nagłówkami gałęzi, a nagłówek niesie wyliczone statusy trzech osi plus sumy kosztów gałęzi. Kolejność grup bierze się z kolejności SORTOWANIA wierszy, więc sortowanie po dowolnej kolumnie nadal rządzi widokiem.
- `ui-funkcja` `axisGateOf` — ŁAŃCUCH ETAPÓW `plan → zakup → montaż`. Dopóki oferta nie jest „Zaakceptowana", obie osie realizacji stoją za plakietką „Czeka na akceptację" (pozycja odrzucona: „Oferta odrzucona"); po akceptacji montaż materiału i sprzętu czeka jeszcze na „Czeka na dostawę", dopóki zakup nie dojdzie do „Dostawa częściowa" albo dalej. Wcześniej świeżo dopisana pozycja pokazywała „Nowe / Do zamówienia / Do montażu" — trzy kolumny mówiły o trzech różnych światach i żadna nie zdradzała, że dwie z nich są jeszcze puste. Podpięta została istniejąca od etapu 4, ale nigdzie nieużywana stała `isRealizationOpen`.
- `ui-sekcja` `AxisGateBadge` — zablokowana oś pokazuje plakietkę z klepsydrą ZAMIAST dropdowna, nie obok niego: skoro etap czeka, nie ma czego wybierać, a wyszarzony select czytałoby się jak brak uprawnień. Klepsydra odróżnia „czeka na poprzedni etap" od łańcucha w `BranchAxisBadge` („wyliczone z pozycji poddrzewa") — oba są nieedytowalne, ale z innego powodu.
- Bramka NIE dotyczy usługi na osi wykonania: dla niej „dostarczona" i „wykonana" to ten sam akt. (Wpis z 2026-09-03 „Oś zakupu tylko dla materiału i sprzętu" poszedł dalej i zabrał usłudze oś zakupu w ogóle.) Czeka wyłącznie to, co się MONTUJE — materiał i sprzęt.
- Oś za bramką nie wchodzi do sumy gałęzi ani nie dostaje podpowiedzi z wpisów — łańcuch etapów jest ważniejszy niż fakt z dziennika. W eksporcie Excel w kolumnie statusu staje etykieta oczekiwania, tak samo jak na ekranie.
- `ui-funkcja` `handedOverFromProtocol` — „Odebrane" (`HANDED_OVER`) WYLICZANE z rejestru protokołów (`GET /acceptance-protocols/:nodeId/status`), nie zapisywane do bazy. Warunek: protokół domknął pozycję (`pelny`) I pozycja jest już `DONE` — odbiór nie może wyprzedzić wykonania. Wycofanie protokołu samo cofa etykietę.
- `ui-funkcja` `execStatusLabelOf` — przyjmuje wpis rejestru odbiorów, żeby wyszukiwarka, filtr kolumny i sortowanie czytały dokładnie to, co widać w komórce.
- `ui-kolumna` `realization-export-status-cols` — arkusz „Realizacja" w eksporcie Excel dostał trzy kolumny statusu (P „Status oferty", Q „Status zakupu", R „Status wykonania"), w tej samej kolejności co na ekranie: po kwotach, przed „Rozliczone". Oś, której dany typ liścia NIE MA, dostaje „—", a nie pustą komórkę — puste znaczyłoby „nikt jeszcze nie ustawił". Oś wykonania niesie stan WYLICZONY, więc pozycja odebrana protokołem wychodzi w Excelu jako „Odebrane", tak samo jak w tabeli.
- Wstawienie tych kolumn przesunęło „Rozliczone" P→S i „Wpisy" Q→T; razem z nimi przesunięto sumę wpisów w wierszu „Razem" i `COUNTIFS` w arkuszu „Podsumowanie", który liczy rozliczone pozycje. Zakres autofiltra `A1:R1` → `A1:U1`. Arkusz „Zakupy" bez zmian — jego wiersz to POJEDYNCZY wpis, a status jest cechą pozycji i powtarzałby się w każdej dostawie.

### słownik
- dodano `AXIS_STATUS_META`, `AXIS_STATUS_ORDER`, `axisStatusCodeOf`, `suggestAxisStatus`, `handedOverFromProtocol` — `wbsConstants.js`
- dodano `execCodeOf`, `StatusHint`, `BranchAxisBadge`, `RealizationGroupRow`, `hints`, `groups`, `collapsedGroups`, `nodeById`, `odbiorByRoot`, `fetchOdbior` — `RealizationTab.jsx`

### testy
- `test/status-etap5.test.mjs` — podpowiedzi (w tym „nie cofa" i „pozycja rozliczona nie dostaje"), wyliczone „Odebrane" i zgodność agregacji drzewiastej z płaską na każdej z trzech osi. Uruchamiać z `apps/frontend`: `node ../../test/status-etap5.test.mjs`.
- `test/sprawdz-eksport-statusy.py` — kontrola WYGENEROWANEGO pliku .xlsx: czy trzy kolumny statusu stoją na P/Q/R, czy formuły odwołujące się do kolumn za nimi przesunęły się razem z nimi i czy oś, której liść nie ma, ma „—". Uruchamiać na pobranym eksporcie: `python test/sprawdz-eksport-statusy.py <plik.xlsx>`.

### wytyczne
- `ui-funkcja` `suggestAxisStatus` — podpowiedź statusu ZAWSZE wymaga zatwierdzenia klikiem. Wpis realizacji jest dowodem, że coś się wydarzyło, ale nie mówi CO: zaliczka, dostawa częściowa i pełna dostawa wyglądają w dzienniku tak samo.
- `ui-funkcja` `handedOverFromProtocol` — `HANDED_OVER` nie jest zapisywany do `WbsNode.execStatus`. Zapisany kod zostałby na pozycji po wycofanym protokole, a stan odbioru ma żyć razem z dokumentem, który go tworzy.
- `ui-funkcja` `axisGateOf` — bramka blokuje WYŁĄCZNIE etap, który jeszcze nie ruszył (oś stoi na NULL). Oś z zapisaną wartością pokazujemy zawsze, nawet gdy warunek nie jest spełniony: na produkcji siedzą pozycje „Nowe" z zapisanym `ORDERED` po migracji i schowanie ich za plakietką ukryłoby dokładnie ten rozjazd, który trzeba naprawić. Bramka ma nie pozwolić ZACZĄĆ etapu poza kolejnością, a nie przepisywać historii.
- Nowy kod na osi realizacji trzeba dopisać do `AXIS_STATUS_ORDER`, inaczej podpowiedzi potraktują go jak stan startowy i będą potrafiły go cofnąć.
- Wstawienie kolumny w środek arkusza Excel przesuwa litery WSZYSTKICH kolumn za nią — razem z każdą formułą, która się do nich odwołuje, także z innego arkusza (`Realizacja!$S$`) — i z zakresem autofiltra. Po każdej takiej zmianie przepuść pobrany plik przez `test/sprawdz-eksport-statusy.py`: ExcelJS niczego tu nie sprawdza, a błędna formuła nie wywala eksportu, tylko po cichu liczy złą kolumnę.
- Nagłówek gałęzi w zakładce Realizacja sumuje pozycje WIDOCZNE po filtrach — ta sama zasada co stopka tabeli. Rozjazd między plakietką a wierszami pod nią czytałoby się jak błąd danych, a nie jak inny zakres.

## 2026-09-02 — Statusy etap 4: realizacja dostaje własne osie — zakup i wykonanie

### schema.prisma
- dodano pole `purchaseStatus` w modelu `WbsNode` — droga TOWARU albo ZLECENIA: TO_ORDER | ORDERED | DELIVERED | ISSUED | INVOICED | CANCELLED. NULL = oś nie dotyczy tego liścia (praca własna) albo pozycja nie weszła jeszcze do realizacji.
- dodano pole `execStatus` w modelu `WbsNode` — droga ROBOTY: TO_DO | IN_PROGRESS | ON_HOLD | DONE | HANDED_OVER | CANCELLED. Dla materiału i sprzętu czyta się jako MONTAŻ („Zainstalowane" zamiast „Wykonane"); NULL dla noclegu i paliwa.
- migracja `20260902120000_wbs_realization_statuses` — obie kolumny NULLABLE, BEZ backfillu. Stare stany realizacji zapisane w `status` zostają tam nietknięte; ich przeniesienie to osobna, świadoma decyzja.

### architektura / API
- `back-endpoint` `PATCH /wbs-nodes/:id` przyjmuje `purchaseStatus` i `execStatus`; `GET /wbs-nodes/unified/:nodeId` je zwraca.
- `ui-kolumna` `Status zakupu` i `Status wykonania` w zakładce Realizacja — dropdowny widoczne tylko dla typów, których dana oś dotyczy (`hasPurchaseAxis` / `hasExecAxis`); pozostałe pokazują „—". Kolumna `Status oferty` jest tam READ-ONLY: status planu przenosi się z wyceny, ale zmienia się go w Strukturze projektu.
- `ui-funkcja` `saveAxis` — zapis osi realizacji osobnym PATCH-em, niezależnie od statusu planu. Zmiana w planowaniu nie kasuje już stanu zakupu ani montażu.
- `ui-modal` `protokol-modal-wybor-statusu` — po zapisaniu odbioru protokół przestawia stan realizacji: praca i usługa dostają `execStatus = DONE` automatycznie, a dla materiału i sprzętu pytamy, czy protokół był odbiorem DOSTAWY (`purchaseStatus = DELIVERED`) czy MONTAŻU (`execStatus = DONE`) — z samego dokumentu tego nie widać.

### słownik
- dodano `PURCHASE_STATUS_META`, `EXEC_STATUS_META`, `PURCHASE_LEAF_TYPES`, `EXEC_LEAF_TYPES`, `hasPurchaseAxis`, `hasExecAxis`, `usesMontageLabels`, `execStatusLabel`, `isRealizationOpen`, `DEFAULT_PURCHASE_STATUS`, `DEFAULT_EXEC_STATUS` — `wbsConstants.js`
- dodano `saveAxis`, `purchaseStatusLabel`, `execStatusLabelOf` — `RealizationTab.jsx`
- dodano `wyborStatusu`, `patchStatusWezla`, `poOdbiorzeUstawStatusy`, `zastosujWyborStatusu` — `ProtokolOdbioruModal.jsx`
- dodano `WbsNode.purchaseStatus`, `WbsNode.execStatus` — `schema.prisma`

### migracja danych
- `test/migracja-statusy-realizacja-dryrun.sql` — DRY-RUN (same SELECT): pokazuje, które pozycje niosą stan realizacji w starej kolumnie, co dostaną na osiach, ile kart materiałowych nie ma powiązania z węzłem (ich stan zakupu nie ma dokąd trafić) i które pozycje były „Dodatkowym zamówieniem".
- `test/migracja-statusy-realizacja.sql` — migracja właściwa w JEDNEJ transakcji: przenosi stany na osie (`COALESCE`, więc nie nadpisuje tego, co ktoś ustawił ręcznie po wdrożeniu), potem czyści starą kolumnę do czterech kodów planu i zamienia `PENDING`/`''` na `NEW`.
- Stan dev przed migracją: 18 węzłów WBS (11 `IN_STOCK`, 3 `ORDERED`, 2 `EXTRA_ORDER`, 2 `ISSUED`) i 32 karty z powiązaniem; 17 kart BEZ `wbsNodeId` straci stan realizacji, 4 pozycje `EXTRA_ORDER` stracą znacznik domówienia (nowy model go nie ma).
- `ui-stala` `EXEC_STATUS_META` — dołożony kod `UNFINISHED` („Niedokończone" / „Montaż niedokończony"), żeby stary robociznowy stan miał dokąd trafić przy migracji.

### wytyczne
- `schema-pole` `WbsNode.purchaseStatus` / `WbsNode.execStatus` — NULL znaczy „oś nie dotyczy tego typu ALBO pozycja nie weszła do realizacji". To inna informacja niż „Do zamówienia" i nie wolno jej backfillować hurtem.
- Kody osi realizacji MUSZĄ być rozłączne z kodami planu (`PLAN_STATUS_CODES`) — inaczej jeden odczyt nie wie, o którym etapie mówi. Pilnuje tego `test/status-agregacja.test.mjs`.
- Wersjonowanie: oba nowe pola dopisz do `cloneVersionData` w `versioning.service.ts`, zanim powstanie kolejna wersja wyceny.
- `HANDED_OVER` („Odebrane") ustawia protokół odbioru, nie użytkownik ręcznie.

## 2026-09-02 — Statusy etap 3: planowanie kończy się na zaakceptowane / odrzucone

### architektura / API
- `ui-stala` `PLAN_STATUS_META` — jedna lista statusów ETAPU PLANU dla WSZYSTKICH typów liści: Nowe → Zaproponowane → Zaakceptowane / Odrzucone. Wcześniej planowanie pokazywało dwa pełne słowniki realizacyjne: magazynowy nad materiałem i sprzętem („Zamówione", „Na magazynie", „Wydane", „Zainstalowane") i robociznowy nad pracą, usługą, noclegiem i paliwem („Rozpoczęte", „Wstrzymane", „Zakończone", „Nieskończone", „Odwołane"). Oba opisują świat, który zaczyna się PO akceptacji oferty.
- `ui-funkcja` `planStatusFromAny` — kod planistyczny do POKAZANIA dla pozycji, która w bazie ma kod realizacyjny. Pusty / `PENDING` / `NEW` → Nowe; `PROPOSAL` → Zaproponowane; `REJECTED` → Odrzucone; wszystko pozostałe (`ORDERED`, `IN_STOCK`, `ISSUED`, `INSTALLED`, `STARTED`, `COMPLETED`…) → Zaakceptowane, bo skoro pozycję zamówiono albo ekipa ją zaczęła, klient przyjął ją wcześniej. Wyłącznie ODCZYT — nic z tego nie idzie do bazy.
- `ui-sekcja` `StatusSelect` (WBSHybridTable) i kolumna „Status oferty" w `WbsMaterialsPanel` — obie listy zawężone do czterech kodów planu. Miejsce ZAPISU bez zmian: materiał i sprzęt piszą do `MaterialRequirement.status`, praca, usługa, nocleg i paliwo do `WbsNode.status`.
- `ui-funkcja` `getInheritedMaterialStatus` (widok Budżet, eksporty) — materiał przestaje dziedziczyć status z alokacji magazynowych; w planie ma status swojej pozycji, tak samo jak praca.
- Agregacja gałęzi liczy na kodach planu — plakietka mówi „Nowe 58" zamiast dawnego „Nowe 34, Oczekuje 24" (dwa słowa na jeden stan).
- Zakładka Realizacja zostaje nietknięta: pełne słowniki magazynowy i robociznowy działają tam bez zmian.

### wytyczne
- `schema-pole` `WbsNode.status` — nadal JEDNA kolumna na oba etapy. Zapis z planowania nadpisuje kod realizacyjny (pozycja „Zamówiona" przestawiona w planie na „Nowe" traci ślad zamówienia). Rozdział na osobne pole `planStatus` to następny krok — do czasu jego wdrożenia nie zmieniaj statusu w planowaniu pozycji, która jest już w realizacji.
- Etap planu = decyzja handlowa (czy klient to bierze). Etap realizacji = stan rzeczy i robót. Nowy status dokładaj do właściwego słownika, nigdy do obu.

## 2026-09-02 — Statusy etap 2: jeden słownik typów dla WBS, wymagań i katalogu

### schema.prisma
- `schema-pole` `Material.type` — komentarz opisuje teraz typy WBS (material | equipment | work | service | lodging | fuel) zamiast starego enuma DEVICE | MATERIAL | CABLE | SOFTWARE | SERVICE. Kolumna bez zmian typu — zmienia się to, co do niej wolno zapisać.
- `schema-pole` `MaterialRequirement.type` — jw. Dane były już przemigrowane (material 1334, equipment 508, service 160, work 22 na dev); rozjeżdżał się wyłącznie kod, który nadal stemplował nowe wpisy kodem `DEVICE`.

### architektura / API
- `back-funkcja` `normalizeLeafType` — jedno wejście sprowadzające dowolny typ (stary enum, typ WBS, dowolna wielkość liter z importu) do kanonicznego typu liścia. Odpowiednik `wbsTypeFromAny` z frontu; jedyne celowe rozejście to `group` (typ węzła drzewa, nie pozycji kosztowej).
- `back-stala` `DEFAULT_CATALOG_TYPE` = `equipment` — typ nadawany produktowi katalogu i pozycji wyciągniętej przez AI, gdy typu nie da się rozpoznać. Dokładnie to znaczyło dawne `DEVICE`.
- `back-serwis` `MaterialRequirementsService` / `MaterialsService` — pięć miejsc zapisujących `'DEVICE'` (parser kart katalogowych, import z oferty, tworzenie produktu z propozycji, dwie whitelisty walidacyjne) zapisuje teraz typ kanoniczny. Prompt AI prosi o `material|equipment|service|work` zamiast starego enuma.
- Migracja danych katalogu: `test/migracja-typy-katalogu.sql` (DEVICE→equipment, MATERIAL→material, CABLE→material, SOFTWARE→service). Wykonana na dev — 88 wierszy; na produkcji URUCHAMIAĆ ŚWIADOMIE, po backupie.

### słownik
- dodano `LEGACY_REQ_TYPE_MAP` (backend), `normalizeLeafType`, `DEFAULT_CATALOG_TYPE` — `apps/backend/src/common/leaf-types.util.ts`

### wytyczne
- `schema-pole` `Material.type` / `MaterialRequirement.type` / `WbsNode.type` — jeden słownik dla wszystkich trzech. Każde wejście z zewnątrz (import, AI, formularz) przepuszczaj przez `normalizeLeafType`; nigdy nie zapisuj kodu ze starego enuma.
- Nowy typ liścia dopisuje się w DWÓCH miejscach naraz: `ALL_LEAF_TYPES` (backend) i `TYPE_OPTIONS` (front). Zgodności pilnuje `test/typy-lustro.test.mjs`.

## 2026-09-02 — Statusy etap 1: gałąź nie ma własnego statusu (wylicza go z pozycji)

### architektura / API
- `back-endpoint` `PATCH /wbs-nodes/:id` — odrzuca (400) zapis pola `status` na węźle, który własnego statusu nie ma: przedmiot projektu (`parentId = null`) i gałąź grupująca z dziećmi. Pozycja kosztowa z dziećmi (np. „Avigilon + licencje") status ZACHOWUJE — kosztowo jest liściem, tak samo jak w `leafNodesOf()`.
- `ui-sekcja` `AggregatedStatusBadge` — w drzewie WBS gałąź pokazuje plakietkę READ-ONLY z wartością wyliczoną z pozycji poddrzewa (jeden wspólny kod → ten kod, więcej niż jeden → „Mieszany", brak pozycji → „Brak"); tooltip niesie rozbicie („Nowe 12, Zamówione 8"). Dropdown statusu zostaje wyłącznie na pozycjach.
- `ui-funkcja` `buildAggregatedStatusMap` — te same wyliczone statusy dla danych PŁASKICH (widok Budżet, eksporty Excel/PDF). Bez tego tabela pokazywałaby status wyliczony, a plik obok — starą wartość z bazy.
- Dane NIE są migrowane: statusy zapisane wcześniej na gałęziach zostają w bazie, przestają być tylko pokazywane i zapisywane. Czyszczenie wchodzi dopiero z etapem rozdziału `planStatus` / `realizationStatus`.

### słownik
- dodano `nodeHasOwnStatus`, `collectOwnStatusCodes`, `aggregateBranchStatus`, `summarizeStatusCodes`, `buildAggregatedStatusMap` — `apps/frontend/src/components/shared/wbs/wbsConstants.js`
- dodano `AggregatedStatusBadge` — `apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx`
- dodano `aggregatedStatusByNodeId` — `apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx`
- dodano `isCostLeafType`, `nodeHasOwnStatus` (backend) — `apps/backend/src/common/leaf-types.util.ts`
- dodano guard zapisu statusu gałęzi — `apps/backend/src/wbs-nodes/wbs-nodes.service.ts`

### wytyczne
- `schema-pole` `WbsNode.status` — na gałęzi grupującej i na przedmiocie projektu jest polem MARTWYM: nie czytaj go i nie zapisuj, wartość liczy się z pozycji poddrzewa.
- `ui-funkcja` `nodeHasOwnStatus` — jedyne miejsce decydujące, kto ma własny status; backendowy odpowiednik (`backend-node-has-own-status`) musi mówić to samo, inaczej front chowa dropdown, a API dalej przyjmuje zapis.
- Agregacja zatrzymuje się na pierwszym węźle z własnym statusem — podpozycje pozycji kosztowej nie wchodzą do sumy gałęzi wyżej.

## 2026-09-01 — Po ujednoliceniu materiałów eksport startuje od nowa (świeże dane)

### architektura / API
- `ui-funkcja` `startGuardedExcelExport` — jeden punkt startu eksportów Excel przechodzących przez bramki (rozjazd jednostek/typów, braki wyceny); zastępuje logikę wklejoną w trzy `onClick`.
- `ui-stan` `queuedExport` + efekt ponawiający — „Ujednolić i eksportuj" przerywa bieżący przebieg i uruchamia go ponownie po odświeżeniu `wbsData`. Wcześniej `makeArtifact` przekazany do `ExportChoiceModal` domykał się nad starym stanem, więc mimo poprawki do pliku szły przedpoprawkowe typy i jednostki.

### wytyczne
- `ui-funkcja` `openExport` — `makeArtifact` zamraża stan z chwili wywołania; po każdej zmianie danych, która ma trafić do pliku, przerwij przebieg i wywołaj eksport ponownie zamiast kontynuować istniejący.

## 2026-09-01 — Rozjazd jednostek/typów wykrywany na wszystkich liściach WBS

### architektura / API
- `ui-funkcja` `validateMaterialConsistency` — reguła obejmowała tylko liście typu Materiał/Sprzęt, więc ta sama nazwa raz jako `material`, raz jako `work` (przypadek „kabel" na dev) przechodziła bez ostrzeżenia. Teraz sprawdzane są WSZYSTKIE liście (bez gałęzi grupujących i węzłów z dziećmi), a selektor typu w modalu oferuje pełne `LEAF_TYPE_OPTIONS` zamiast pary Materiał/Sprzęt.

### wytyczne
- konflikt liczony jest per nazwa liścia (case-insensitive) w obrębie zlecenia i wersji — ta sama nazwa z różną jednostką LUB różnym typem; gałęzie i węzły z dziećmi nigdy nie wchodzą do porównania.

## 2026-09-01 — Ujednolicanie jednostek/typów materiałów wprost w modalu eksportu

### architektura / API
- `ui-funkcja` `handleUnifyMaterialConflicts` — w modalu rozjazdu można wybrać docelową jednostkę (i typ, gdy się różni) i zapisać ją na wszystkich pozycjach konfliktu bez wracania do `WBSHybridTable`. Zapis idzie przez `ui-funkcja` `updateNodeField`, więc ciągnie tę samą synchronizację do kart materiałowych co ręczna edycja; ilości NIE są przeliczane.
- `ui-modal` `material-conflict-modal` — dropdown „Ujednolić do" per konflikt (jednostki obecne w projekcie + `UNIT_OPTIONS`), oznaczenie „← zmieni się" przy pozycjach do zmiany, przyciski „Ujednolić i eksportuj" / „Eksportuj mimo to" / „Anuluj — poprawię"; domyślny wariant = ten z największej liczby pozycji (remis → większa łączna ilość).

### słownik
- dodano `handleUnifyMaterialConflicts`, `materialUnifyChoices`, `materialUnifying` — `apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx`

### wytyczne
- ujednolicenie zmienia wyłącznie etykietę jednostki/typ — nigdy nie przeliczaj przy nim ilości; przeliczenie metrów na sztuki wymaga decyzji człowieka.

## 2026-09-01 — Ostrzeżenie o rozjeździe jednostek/typów materiałów przed eksportem

### architektura / API
- `ui-funkcja` `validateMaterialConsistency` — wykrywa liście typu Materiał/Sprzęt o tej samej nazwie (case-insensitive), ale różnej jednostce lub różnym typie. To one rozbijają klucz agregacji `typ||nazwa||wymagania||jednostka` w arkuszu `Materiały (agregacja)` na kilka wierszy (przypadek: korytko 250 „metry" osobno od 100 „sztuki").
- `ui-funkcja` `guardMaterialConsistencyBeforeExport` + `ui-modal` `material-conflict-modal` — ostrzeżenie (nie blokada) przed eksportami „Tabele oferty (Excel)", „Analiza projektu (Excel)" i „Materiały (Excel)": lista konfliktów z ilością, jednostką, typem i ścieżką WBS oraz wybór „Eksportuj mimo to" / „Anuluj — poprawię".

### słownik
- dodano `validateMaterialConsistency`, `guardMaterialConsistencyBeforeExport`, `askMaterialConflict`, `materialConflictPrompt`, modal `material-conflict-modal` — `apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx`

### wytyczne
- rozjazd jednostek jest ostrzeżeniem, nie błędem — ta sama nazwa w różnych jednostkach bywa zamierzona; nigdy nie scalaj takich pozycji automatycznie w agregacji, bo sumowałoby to metry ze sztukami.

## 2026-09-01 — Eksport bez cen: pozycje o cenie 0 zostają w arkuszach oferty

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — arkusze `Oferta-podział na Typy`, `WBS1 - Zakresy`, `WBS2 - Składowe`, `WBS3 - Szczegóły` filtrowały pozycje warunkiem `price <= 0`, więc w eksporcie „bez cen" wypadały dokładnie te liście, dla których ten eksport powstaje (z 26 materiałów do WBS3 wchodził 1). Filtr działa teraz tylko poza trybem „bez cen".
- `ui-funkcja` `buildWbsHtmlTable` — nowy parametr `opts.includeZeroPriced` (domyślnie false); PDF oferty w trybie „bez cen" przekazuje `true`, dzięki czemu tabele `{tabela wbs1..3}` pokazują pełny zakres.

### wytyczne
- każdy nowy arkusz/tabela oferty odsiewająca pozycje po cenie MUSI respektować `ui-stan` `exportNoPricesRef` — inaczej eksport bez cen wychodzi niekompletny.

## 2026-09-01 — Eksport oferty/budżetu „bez cen" zamiast twardej blokady przy brakach wyceny

### architektura / API
- nowy plik `apps/frontend/src/utils/exportWithoutPrices.js` — post-processing artefaktu eksportu: `ui-funkcja` `stripPricesFromWorkbook` (ExcelJS) i `ui-funkcja` `stripPricesFromHtml` (HTML PDF-a) usuwają WSZYSTKIE wartości i formuły pieniężne (kolumny wg nagłówka `ui-stala` `MONEY_HEADER_RE`, wiersze etykieta→wartość, sumy „Razem"). Nic się nie przelicza — komórki są puste, nie zerowe.
- `ui-funkcja` `validateBudgetPricing` — nadal wykrywa braki (koszt jedn. = 0 lub narzut = 0), ale NIE przerywa już eksportu; decyzję podejmuje użytkownik w `ui-modal` `pricing-gap-modal` („Eksportuj bez cen" / „Anuluj — uzupełnię ceny").
- `ui-funkcja` `guardPricingBeforeExport` — wspólna bramka dla eksportów PDF (oferta/budżet/pełny projekt), „Tabele oferty (Excel)" i „Analiza projektu (Excel)"; ustawia `ui-stan` `exportNoPricesRef` dla builderów.
- `ui-funkcja` `appendBudgetSheet` — w trybie „bez cen" buduje arkusz normalnie (zamiast zwracać `ok:false`); wartości znikają dopiero przy zapisie pliku.
- eksport bez cen dostaje znacznik w nazwie pliku (`_BEZ-CEN`, `ui-funkcja` `noPricesFilename`) i czerwony pasek ostrzegawczy w PDF (`ui-funkcja` `noPricesBannerHtml`, `ui-stala` `NO_PRICES_NOTE`).

### słownik
- dodano `stripPricesFromWorkbook`, `stripPricesFromHtml`, `noPricesFilename`, `noPricesBannerHtml`, `MONEY_HEADER_RE`, `NO_PRICES_NOTE` — `apps/frontend/src/utils/exportWithoutPrices.js`
- dodano `guardPricingBeforeExport`, `askPricingGap`, `exportNoPricesRef`, `pricingGapPrompt`, modal `pricing-gap-modal` — `apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx`

### wytyczne
- `ui-stan` `exportNoPricesRef` — eksporty spoza bramki (Q&A, harmonogram, materiały, pełny PDF projektu) MUSZĄ zerować tę flagę przed `openExport`, żeby nie odziedziczyć trybu „bez cen" po poprzednim eksporcie.
- nowe kolumny/arkusze z wartościami nie wymagają zmian w sanitizerze pod warunkiem, że nagłówek zawiera słowo pieniężne (cena/koszt/narzut/rabat/wartość/zysk/kwota) — inaczej dopisz wzorzec do `MONEY_HEADER_RE`.

## 2026-09-01 — WBS: gałąź „Koszty ogólne" zamiast „Zarządzanie projektem"/„Gwarancja 24m", narzut na automatycznym Paliwie

### architektura / API
- `back-serwis` `ProcessTreeService.create` — gałąź domyślna nowego zlecenia zmieniła nazwę z `Zarządzanie projektem` na `Koszty ogólne`; dołożone liście `Dokumentacja powykonawcza` (work, pakiet), `Wizyta gwarancyjna` (work, dni, ilość 2) i `Logistyka` (work, pakiet) — obok istniejących `Zarządzanie projektem`, `Wizja lokalna`, `Paliwo`. Mirror `OrderRequirements.wbsTree` zaktualizowany o te same węzły.
- `ui-tabela` `WBSHybridTable` — usunięta gałąź `Gwarancja 24m` zakładana przy każdym nowym przedmiocie projektu (`buildDefaultWarrantyBranch`); wizyta gwarancyjna żyje teraz raz na zlecenie w `Koszty ogólne`.
- `ui-funkcja` `buildFuelLeaf` — nowy builder liścia `Paliwo`: bierze jednostkę, cenę i NARZUT z modalu „Domyślne wartości" (`leafDefaults.fuel`), fallback `kilometry` / `0,70 zł`. Wcześniej narzut nie był wypełniany i automatycznie dodane paliwo wchodziło do oferty z pustym narzutem.

### słownik
- dodano `buildFuelLeaf` — builder liścia Paliwo z wartościami domyślnymi, `apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx`, `@anchor build-fuel-leaf`
- usunięto `buildDefaultWarrantyBranch`

### wytyczne
- `ui-funkcja` `buildFuelLeaf` — każdy automatycznie dodawany liść Paliwo MUSI przechodzić przez ten builder, żeby dostać narzut z domyślnych; nie twórz go inline.
- `back-serwis` `ProcessTreeService.create` — liście `Koszty ogólne` powstają przed zapisem `wbs-leaf-defaults` zlecenia, więc nie mają narzutu z modalu; użytkownik ustawia go ręcznie lub przez „Domyślne wartości".

## 2026-09-01 — Schemat: przypisywanie znacznika do liści drzewa WBS

### architektura / API
- `ui-funkcja` `flattenWbsNodes` (MarkerDetailsPanel) — zwraca teraz `depth`, `parentId`, `hasChildren` i znormalizowany `type`; wycina podgałęzie typu `fuel` i `lodging`
- panel znacznika renderuje rozwijane drzewo WBS zamiast samych korzeni — znacznik można przypiąć do dowolnego liścia
- dropdown „+ Nowe wymaganie" listuje całe drzewo (wcięcia wg poziomu), nie tylko gałęzie najwyższego poziomu

- ten sam mechanizm w `SchematTab.jsx` (panel znacznika w widoku desktopowym Schemat) — tam trafia klik w znacznik na schemacie

### słownik
- dodano `schemat-wbs-hidden-marker-types`, `schemat-flatten-wbs-nodes`, `schemat-expanded-wbs`, `schemat-toggle-wbs-expand`, `schemat-visible-wbs-nodes` — drzewo WBS w panelu znacznika SchematTab
- dodano `wbs-hidden-marker-types` — lista typów WBS nieprzypisywalnych do znaczników (paliwo, nocleg)
- dodano `expanded-wbs`, `toggle-wbs-expand`, `visible-wbs-nodes`, `render-wbs-rows`, `flatten-wbs-nodes` — stan i render drzewa WBS w MarkerDetailsPanel

### wytyczne
- `ui-stan` `expandedWbs` — po wczytaniu `wbsLinks` gałęzie nadrzędne przypisanych węzłów rozwijają się automatycznie, inaczej istniejące przypisania do liści są niewidoczne

## 2026-08-31 — urlopy: rozklad urlopow na miesiace (raport placowy dla DAK)

### architektura / API
- dodano `back-endpoint` `GET /leaves/monthly-breakdown?from=YYYY-MM&to=YYYY-MM` — kazdy urlop dotykajacy okna z rozpiska ile dni przypada na ktory miesiac; brak parametrow = miesiac poprzedni. Dostep wylacznie dla rol z `LEAVE_VIEW_ALL_ROLES` (ADMIN, DAK), bo to dane placowe calej firmy
- dodano `back-funkcja` `monthlyBreakdown()`, `splitDaysIntoMonths()`, `monthRange()`, `previousMonthKey()`, `monthKey()` w `LeavesService`
- dodano `back-dto` `MonthlyBreakdownRow` i `MonthlyBreakdownResult`
- dodano `ui-modal` `LeaveMonthlyBreakdownModal` — tabela raportu z filtrem miesiecy i eksportem do Excela
- dodano `ui-funkcja` `buildLeaveMonthlyWorkbook()` / `downloadLeaveMonthlyExcel()` w nowym pliku `apps/frontend/src/utils/leaveMonthlyExcel.js`
- dodano `ui-sekcja` `dashboard-monthly-breakdown-card` w zakladce Dashboard — przycisk otwierajacy raport

### wytyczne
- `back-funkcja` `splitDaysIntoMonths()` — rozbicie miesieczne trzyma sie zapisanego `Leave.daysCount`, NIE przeliczonych dni roboczych. Dni robocze (pn-pt) sluza wylacznie jako wagi podzialu, a reszta z zaokraglen ladu je w ostatnim miesiacu. Powod: DAK liczy wyplaty z wymiaru zapisanego na wpisie — raport nie moze pokazywac innej sumy niz sam wpis
- `back-funkcja` `monthlyBreakdown()` — urlop wchodzacy w okno tylko czescia dni pokazuje w tabeli WYLACZNIE miesiace z okna; suma kolumn miesiecy bywa wtedy mniejsza niz kolumna „Dni razem". Wiersze z `mismatch = true` (urlop godzinowy, wpis reczny) sa podswietlone i wymagaja recznej weryfikacji
- `ui-funkcja` `buildLeaveMonthlyWorkbook()` — sumy w kolumnach miesiecy to zywe formule `SUM()`, zgodnie z zasada eksportow Excel

## 2026-08-31 — saldo urlopowe: pula za rok biezacy liczona ze stazu, reczna edycja na zadanie

### architektura / API
- dodano `back-endpoint` `POST /leave-balances/entitlement/recalculate` — podstawia do puli roku biezacego wymiar wyliczony ze stazu (art. 154 par. 1 KP), z bariera „nigdy ponizej juz wykorzystanych dni"
- dodano `back-funkcja` `recalculateFromExperience()` i `back-dto` `RecalculateEntitlementDto` w `LeaveBalancesService`
- `ui-input` pula za rok biezacy w panelu „Dni jeszcze do wybrania" jest domyslnie zablokowany; odblokowuje go przycisk „Edytuj recznie". Lata wsteczne (urlop zalegly) pozostaja edytowalne jak dotad
- dodano naglowki kolumn (rok / przysluguje / zostalo) w panelu salda dni

### slownik
- dodano `dashboard-balance-head`, `dashboard-manual-entitlement`, `dashboard-current-balance-year`, `dashboard-recalculate-entitlement`, `dashboard-entitlement-actions`
- dodano `recalculate-entitlement-dto`, `recalculate-entitlement-from-experience`, `leave-balances-recalculate-endpoint`

### wytyczne
- `schema-pole` `LeaveBalance.entitlementDays` — wyliczenie ze stazu NIE dzieje sie automatycznie po uzupelnieniu daty rozpoczecia pracy. Powod: model nie odroznia wiersza wpisanego przez kadre od zmaterializowanego przez `applyDeductions()` przy zatwierdzaniu wniosku, wiec automat kasowalby reczne korekty. Przeliczenie uruchamia administrator przyciskiem „Przelicz ze stazu"
- `back-funkcja` `defaultEntitlementDays()` — fallback ze stazu dziala WYLACZNIE gdy brak wiersza za rok biezacy; pierwszy zatwierdzony wniosek materializuje wiersz i fallback przestaje dzialac na zawsze

## 2026-08-31 — urlopy: jedna karta „Przegląd urlopowy", koniec przeciągalnych kart

### architektura / API
- usunieto `back-endpoint` `GET /leaves/layout` i `PUT /leaves/layout` — uklad kart zakladki „Moje dane" przestal istniec, wiec nie ma czego zapisywac
- usunieto `back-funkcja` `getLayout()` i `saveLayout()` z `LeavesService` oraz `back-stala` `LEAVES_LAYOUT_ENTITY` (`leaves-cards-layout`)
- usunieto `ui-karta` `DraggableCard.jsx` i `ui-funkcja` `resolveCardOverlaps()` (`cardsLayout.js`) — pliki bez zadnych uzyc po scaleniu kart
- scalono karty zakladki „Moje dane" w jeden panel: cztery sekcje w rzedzie (dane osobowe z podopiecznymi, saldo, wykorzystane dni, swieta w sobote) plus tabela „Moje urlopy" na pelnej szerokosci pod nimi
- przeniesiono `ui-sekcja` `HolidayAdminPanel` z zakladki „Moje dane" do zakladki „Dashboard" (obok panelu synchronizacji kalendarza, nadal tylko ADMIN)

### slownik
- usunieto `draggable-card`, `draggable-card-start`, `draggable-card-offset-ref`, `draggable-card-measure`, `cards-layout-gap`, `resolve-card-overlaps`
- usunieto `leaves-layout-get-endpoint`, `leaves-layout-put-endpoint`, `leaves-layout-entity-type`, `get-leaves-layout`, `save-leaves-layout`
- usunieto `my-leaves-default-layout`, `my-leaves-card-ids`, `my-leaves-layout-state`, `my-leaves-layout-dirty`, `my-leaves-cards-layer`, `my-leaves-layout-toolbar`, `my-leaves-save-layout-button`, `my-leaves-save-layout`, `my-leaves-reset-layout`, `my-leaves-measure-card`, `my-leaves-drag-end`, `fetch-my-layout`, `card-dependents`, `card-holidays-admin`
- dodano `card-overview` — karta „Przeglad urlopowy" skupiajaca wszystkie sekcje zakladki „Moje dane"
- dodano `my-leaves-section` — podpanel sekcji wewnatrz tej karty (wspolna wysokosc w rzedzie)
- dodano `card-personal-dependents-section` — podopieczni wewnatrz karty danych osobowych
- dodano `dashboard-holidays-admin-panel` — zarzadzanie dniami wolnymi w zakladce Dashboard

### wytyczne
- `back-endpoint` `/leaves/layout` — wiersze `UserEntityConfig` z `entityType = 'leaves-cards-layout'` zostaja w bazie jako martwe dane; nie czyscimy ich migracja, bo nic ich nie odczytuje

## 2026-08-31 — kalendarz Google: zatwierdzone urlopy w formacie AppSheet, pasek przerywany dniami wolnymi

### schema.prisma
- usunieto pole `googleEventId` w modelu `LeaveRequest` — jeden wniosek moze dac kilka zdarzen, wiec pojedyncze id przestalo wystarczac (kolumna w bazie zostaje martwa do czasu merge galezi `urlopy`, kod jej nie uzywa)
- dodano pole `googleEventIds` (`String[]`) w modelu `LeaveRequest` — lista zdarzen kalendarza zalozonych dla wniosku
- dodano pole `googleSyncedAt` w modelu `LeaveRequest` — kiedy stan kalendarza ostatnio zgodzil sie z wnioskiem
- dodano pole `googleSyncError` w modelu `LeaveRequest` — komunikat ostatniego nieudanego zapisu, podstawa do ponowienia
- dodano pole `calendarInitials` w modelu `User` — reczny skrot do tytulu wydarzenia, rozwiazuje kolizje trzyznakowych skrotow
- dodano pole `calendarLabel` w modelu `LeaveType` — tekst po mysliku w tytule wydarzenia, zmienialny bez deployu
- dodano model `LeaveCalendarSettings` (singleton) — przelacznik `syncEnabled` plus slad ostatniego przebiegu automatu (`lastRunAt`, `lastRunSummary`)
- migracje `20260831120000_leave_calendar_multi_event`, `20260831150000_leave_calendar_settings`

### architektura / API
- `GoogleCalendarService.upsertLeaveEvent` zastapiony przez `syncLeaveEvents` — przyjmuje liste segmentow i doprowadza kalendarz do stanu z wniosku: aktualizuje istniejace zdarzenia, zaklada brakujace, kasuje nadmiarowe po skroceniu urlopu
- kazde zdarzenie Ignite dostaje `extendedProperties.private.source=ignite` — rekoncyliacja rusza wylacznie wlasne wpisy, reczne (spotkania, wyjazdy, „HO") zostaja nietkniete
- tytul wydarzenia w formacie zastanym po AppSheet: `AWL-urlop` (pierwsza litera imienia + dwie nazwiska, bez kropki, etykieta rodzaju po mysliku)
- opis wydarzenia obciety do liczby dni i noty o zrodle — kalendarz oglada cala firma, komentarz z wniosku przy „L4" bywa informacja o zdrowiu
- zakres wniosku tniemy na ciagle bloki dni roboczych — weekend i swieto ustawowe przerywaja pasek, bo Google nie umie zrobic dziury w srodku zdarzenia calodniowego
- urlop wypoczynkowy z godzinami zapisuje sie jako zdarzenie godzinowe w `Europe/Warsaw` zamiast calodniowego
- dodano `POST /leave-requests/calendar/resync?months=N` (ADMIN) — reczna rekoncyliacja kalendarza z baza, zwraca liczbe sprawdzonych, poprawionych i bledow
- home office („HO" w kalendarzu, 19 wpisow w 2026) swiadomie poza modulem — brak rodzaju urlopu w bazie, wpisy robione recznie
- dodano `back-serwis` `LeaveCalendarCronService` — cogodzinna rekoncyliacja kalendarza z baza, uruchamiana wylacznie gdy administrator wlaczy przelacznik (domyslnie OFF, bo rownolegly zapis z AppSheet mnozylby wpisy)
- dodano `GET /leave-requests/calendar/sync` i `PATCH /leave-requests/calendar/sync` (ADMIN) — odczyt i przelaczanie synchronizacji; stan trzymany w bazie, wiec przezywa restart kontenera i nie wymaga deployu
- dodano `ui-panel` `CalendarSyncPanel` w zakladce Dashboard modulu Urlopy (tylko ADMIN) — przelacznik automatu, przycisk jednorazowego przebiegu i wynik ostatniej synchronizacji
- dodano `test/gcal-resync.js` — rekoncyliacja z linii polecen, domyslnie tylko raport, zapis po `--zapisz`

- dodano `apps/frontend/src/components/shared/leaves/polishHolidays.js` — lista dni ustawowo wolnych po stronie frontendu (swieta stale + ruchome liczone od Wielkanocy), blizniacza do `HolidaysService.holidayKeys()`
- bezpieczniki dat we wniosku urlopowym: data „od" pozniejsza niz „do" pociaga „do" za soba; dzien wolny w polu „od" przesuwa wybor na najblizszy dzien roboczy, a w polu „do" cofa na poprzedni. Zapis nie jest blokowany — pole robi sie czerwone z wyjasnieniem, co i dlaczego zostalo zmienione

### słownik
- usunieto `google-calendar-upsert-leave-event`, `google-calendar-find-event-id`, `google-calendar-delete-leave-event`, `leave-request-google-event-id`
- dodano `google-calendar-sync-leave-events`, `google-calendar-find-event-ids`, `google-calendar-delete-event`, `google-calendar-delete-leave-events`, `google-calendar-source-marker`, `google-calendar-event-segment`, `google-calendar-sync-result` — nowe API serwisu kalendarza
- dodano `leave-request-google-event-ids`, `leave-request-google-synced-at`, `leave-request-google-sync-error`, `user-calendar-initials`, `leave-type-calendar-label` — nowe pola schematu
- dodano `calendar-labels`, `calendar-initials-length`, `build-calendar-initials`, `calendar-event-summary`, `calendar-event-description`, `calendar-event-segments`, `resync-google-calendar` — logika tytulu i segmentow w module Urlopy
- dodano `easter-sunday`, `polish-holiday-keys` — swieta ruchome potrzebne do przerywania paska
- dodano `leave-requests-calendar-resync-endpoint`, `leave-requests-calendar-sync-status-endpoint`, `leave-requests-calendar-sync-toggle-endpoint` — endpointy rekoncyliacji i przelacznika
- dodano `calendar-resync-result`, `calendar-sync-status`, `set-calendar-sync`, `calendar-sync-is-enabled`, `reconcile-calendar` — obsluga przelacznika i wspolny rdzen rekoncyliacji
- dodano `leave-calendar-settings`, `leave-calendar-settings-id`, `leave-calendar-sync-enabled`, `leave-calendar-last-run-at`, `leave-calendar-last-run-summary`, `leave-calendar-updated-by-id` — model ustawien
- dodano `leave-calendar-cron-service`, `leave-calendar-cron-run`, `leave-calendar-cron-months-back` — cron rekoncyliacji
- dodano `calendar-sync-panel`, `format-sync-date`, `fetch-calendar-sync-status`, `toggle-calendar-sync`, `run-calendar-sync-now`, `calendar-sync-toggle-button`, `calendar-sync-run-now-button`, `dashboard-calendar-sync-panel`, `dashboard-is-admin` — panel administratora w Dashboardzie

### wytyczne
- `schema-pole` `LeaveRequest.googleEventIds` — kolejnosc id odpowiada kolejnosci segmentow; przy zmianie logiki ciecia zakresu zawsze przepuszczaj wniosek przez `syncLeaveEvents`, nie zapisuj id recznie
- `back-stala` `IGNITE_EVENT_SOURCE` — kazde zdarzenie zapisywane do wspolnego kalendarza musi niesc ten znacznik; bez niego rekoncyliacja uzna wpis za reczny i go nie ruszy, a duplikatu nie wykryje
- `back-funkcja` `calendarSegments` — dni wolne biora sie z `HolidaysService.holidayKeys()` (swieta stale + ruchome liczone od Wielkanocy), a nie z samego weekendu; ta sama lista ma obowiazywac wszedzie, gdzie liczymy dni robocze
- `back-funkcja` `calendarDescription` — do opisu wydarzenia nie wpisujemy komentarza wniosku ani danych osobowych; kalendarz jest wspolny dla calej firmy
- `back-serwis` `LeaveCalendarCronService` — automatu nie wlaczac, dopoki AppSheet pisze do tego samego kalendarza; przelacznik istnieje wlasnie po to, zeby wlaczenie bylo swiadoma decyzja po migracji
- `back-env` `GOOGLE_CALENDAR_ID` — dev MUSI wskazywac osobny kalendarz testowy; przy wspolnym adresie kazde zatwierdzenie wniosku na dev laduje w firmowym kalendarzu
- synchronizacja jest jednokierunkowa: baza jest zrodlem prawdy, skasowanie wydarzenia w Google nie unieważnia urlopu (automat je odtworzy) — urlop odwoluje sie decyzja w aplikacji
- dev na Dockerze: zmiana kodu = `docker restart erp-backend`, zmiana `.env` = `docker compose up -d backend` (restart nie doczytuje `env_file`)
- konto serwisowe kalendarza wymaga uprawnienia „Wprowadzaj zmiany i wyswietlaj wszystkie szczegoly wydarzen" — wariant „wydarzenia prywatne jako zajete" zaslania szczegoly i psuje rekoncyliacje

## 2026-08-31 — adnotacja o rozbieżnościach edytowalna, mail eksportu archiwizuje na OneDrive (v2026.08.31.942)

### architektura / API
- `ui-sekcja` `ExportChoiceModal` — wysyłka mailem po udanym `sendExport` wgrywa TEN SAM artefakt przez `uploadToOneDrive` (kategoria i podkatalog jak w przycisku OneDrive). Wcześniej trzy akcje modala były rozłączne i protokół wysłany mailem nie trafiał do teczki projektu.
- `ui-stan` `adnotacjaReczna` w `ProtokolOdbioruModal` — adnotacja o rozjeździe oferta↔odbiór jest polem edytowalnym; do dokumentu wchodzi wersja ręczna, a `Przywróć wyliczoną` wraca do treści liczonej z kwot.

### słownik
- dodano `export-choice-mail-na-od` — archiwizacja maila na OneDrive, ExportChoiceModal.jsx
- dodano `protokol-adnotacja-reczna` — ręcznie poprawiona treść adnotacji o rozbieżnościach
- dodano `protokol-adnotacja-finalna` — treść adnotacji faktycznie doklejana do uwag dokumentu

### wytyczne
- `ui-sekcja` `ExportChoiceModal` — każda ścieżka wysyłki dokumentu na zewnątrz musi archiwizować plik na OneDrive; błąd uploadu nie unieważnia wysłanego maila, tylko dopisuje ostrzeżenie.

## 2026-08-30 — role systemowe: brak wiersza DAK na produkcji

### architektura / API
- brak zmian w kodzie — na produkcji brakowalo wiersza `DAK` w tabeli `roles`, przez co zapis uzytkownika z ta rola konczyl sie bledem `Roles DAK not found` (users.service.ts, `update`). Naprawione uruchomieniem `apps/backend/prisma/ensure-roles.js` na kontenerze erp-backend

### wytyczne
- `back-skrypt` `ensure-roles.js` — po KAZDYM dodaniu nowej roli w kodzie odpalic na produkcji zaraz po deployu: `docker exec -w /usr/src/app erp-backend node prisma/ensure-roles.js`. Rola dodana tylko w UI i w logice uprawnien nie istnieje w tabeli `roles`, a `users.service.ts` rzuca `Roles <NAZWA> not found` przy zapisie uzytkownika. Skrypt jest idempotentny i dotyka WYLACZNIE slownika rol — nie jest seedem danych, wiec nie lamie zasady „zadnego seedowania na produkcji"

## 2026-08-30 — protokoly: lista wystawionych i bilans kwotowy w jednej karcie

### architektura / API
- bez zmian w API — zmiana ukladu modalu protokolu odbioru

### slownik
- zmieniono `protokol-lista-wystawionych` — karta obejmuje teraz zwijana liste protokolow ORAZ bilans pod nia
- zmieniono `protokol-pasek-podsumowania` — bilans stoi wewnatrz karty protokolow, pod lista; widoczny takze bez zadnego protokolu

## 2026-08-30 — protokoly: blokada pola kwoty odcieta od domkniecia pozycji

### architektura / API
- bez zmian w API — poprawka wylacznie w modalu protokolu odbioru

### slownik
- usunieto `protokol-domknij-reczne` — jeden przelacznik odpowiadal za dwie rozne rzeczy
- dodano `protokol-kwota-odblokowana` — pozycje z odblokowanym polem kwoty (sama blokada pola)
- dodano `protokol-domkniecie-czesciowe` — jawna zgoda na zamkniecie pozycji na nizszej kwocie
- dodano `protokol-pelna-kwota-of` — czy pozycja idzie za cala pozostala kwote
- dodano `protokol-kwota-zablokowana-of` — czy pole kwoty jest zablokowane
- dodano `protokol-domknij-nizsza` — przycisk „domknij mimo nizszej kwoty"

### wytyczne
- `ui-funkcja` `pelnyOf` — domkniecie pozycji wynika WYLACZNIE z pelnej kwoty albo z jawnego przelacznika `domknieciaCzesciowe`; stan blokady pola kwoty nie ma prawa go dotykac
- `ui-przycisk` `protokol-blokada-kwoty` — powrot do odbioru calej pozycji kasuje wpisana kwote i zgode na domkniecie czesciowe

## 2026-08-30 — onedrive: jedno konto MS dla calej aplikacji, samonaprawa folderu kategorii

### architektura / API
- operacje plikowe OneDrive (upload, lista, pobranie, przegladanie folderow, wiazanie folderu) korzystaja z JEDNEGO konta Microsoft — `getSharedToken()` zamiast tokenu zalogowanego uzytkownika. Konto wskazuje `MS_SHARED_ACCOUNT_EMAIL`, bez zmiennej brany jest najstarszy podpiety token
- `getValidToken(userId)` zostaje bez zmian dla MS To Do (prywatne zadania uzytkownika)
- `GET /onedrive/status` zwraca teraz stan konta WSPOLNEGO + pola `shared` i `own`
- id folderow `pliki_finansowe` / `dokumentacja_projektowa` sa weryfikowane przed uzyciem i odtwarzane po nazwie, gdy Graph zwroci 404 (folder skasowany albo odtworzony recznie na OneDrive dostaje nowe id)

### slownik
- dodano `onedrive-shared-token` — token wspolnego konta MS dla operacji plikowych, onedrive.service.ts
- dodano `onedrive-token-from-record` — odswiezanie access tokenu z wpisu w bazie, onedrive.service.ts
- dodano `onedrive-ensure-category-folder` — weryfikacja i odtworzenie folderu kategorii, onedrive.service.ts
- dodano `MS_SHARED_ACCOUNT_EMAIL` — adres uzytkownika ERP z podpietym kontem uslugowym OneDrive

### wytyczne
- `back-serwis` `OneDriveService` — kazda NOWA operacja na plikach zamowienia ma isc przez `getSharedToken()`; `getValidToken(userId)` tylko dla rzeczy prywatnych uzytkownika (MS To Do)
- `schema-pole` `ProcessNode.oneDriveFinanseId` — traktowac jako cache, nie zrodlo prawdy: id moze wskazywac na skasowany folder, zawsze przez `ensureCategoryFolder`

## 2026-08-30 — protokoly: podsumowanie kwotowe odbiorow i reset formularza po wystawieniu

### architektura / API
- bez zmian w API — podsumowanie liczone na froncie z danych, ktore modal juz pobiera (`/acceptance-protocols/:nodeId/status`)

### slownik
- dodano `protokol-reset-formularza` — czysci tresc protokolu przy kazdym otwarciu modalu, ProtokolOdbioruModal.jsx
- dodano `protokol-podsumowanie` — bilans plan / odebrane / pozostalo liczony po wierszach tabeli, ProtokolOdbioruModal.jsx
- dodano `protokol-pasek-podsumowania` — sekcja UI z bilansem i paskiem procentowym, ProtokolOdbioruModal.jsx

### wytyczne
- `ui-funkcja` `resetFormularza` — modal protokolu nie jest odmontowywany po zamknieciu (steruje nim `open`), wiec kazde nowe pole formularza trzeba dopisac takze tutaj, inaczej przeniesie sie do kolejnego protokolu
- `ui-funkcja` `podsumowanie` — `odebrane` przycinane do planu pozycji, zeby protokol na kwote wyzsza od oferty nie wypychal paska ponad 100%

## 2026-08-30 — protokół: strony Zamawiający/Wykonawca, NIP w kontaktach zamówienia

### schema.prisma
- dodano pole `clientProjectManagerNip` w modelu `OrderRequirements` — NIP firmy PM-a zamówienia; sam klucz, bo nazwę, adres i status VAT trzyma rejestr firm. Migracja `20260830140000_order_contacts_nip`. Dopisane do `cloneVersionData` w `versioning.service.ts`
- NIP dodatkowych kontaktów siedzi w JSON-ie `clientContacts` (pole `nip`) — bez zmiany schematu

### architektura / API
- protokół dostał dwa wiersze NAD „Dotyczy Umowy nr.": nagłówki „Zamawiający / Ordering party" i „Wykonawca / Contractor", pod nimi nazwa, adres i NIP każdej strony. Braki drukują się jako „—", żeby było widać, czego nie uzupełniono
- `ProtokolOdbioruDto` dostał `zamawiajacy` i `wykonawca` typu `ProtokolStronaDto` (nazwa, adres, nip)
- „Zamawiający" bierze się z singletona `Company` (nazwa + adres + `number`, które w panelu firmy jest opisane jako „np. NIP, REGON, kod"). „Wykonawca" składa się z trzech źródeł: etykieta właściciela gałęzi WBS („Firma — Imię Nazwisko") mówi kto, kontakt zamówienia dokłada NIP, rejestr firm pełną nazwę i adres
- sekcja „Kontakty" w zakładce „Informacje o zamówieniu" ma pole NIP przy PM-ie i przy każdym dodatkowym kontakcie; siatka z 4 na 5 kolumn. Wyjście z pola woła `POST /suppliers`, które dociąga dane z Białej listy VAT i zapisuje firmę w rejestrze (dedup po NIP). Nazwa firmy podstawia się tylko do PUSTEGO pola — ręcznie wpisany skrót zostaje
- `UsersService.findByRole` zwraca `company` (z poprzedniego wpisu) — bez zmian tutaj

- `stronaWykonawcy` dopasowuje firmę czterema drogami po kolei: kontakt zamówienia o tej samej firmie → wpis rejestru o zbieżnej NAZWIE → wpis rejestru, którego OSOBA KONTAKTOWA to właściciel gałęzi → jedyny kontakt z NIP-em. Trzeci krok jest niezbędny dla jednoosobowych działalności: Biała lista zna „Elnets" jako „TADEUSZ LIBUSZEWSKI", więc bez niego wypadały z protokołu
- dane firm zamówienia CMC uzupełnione skryptem `test/uzupelnij-firmy-cmc.ts` (9 firm w rejestrze + NIP-y w kontaktach wszystkich wersji zamówienia); skrypt pobiera NIP-y z Białej listy przy każdym uruchomieniu i robi backup kontaktów przed zapisem

### słownik
- dodano `order-requirements-pm-nip`, `acceptance-protocol-party-dto`, `acceptance-protocol-parties-rows`
- dodano `protokol-osoba-wlasciciela` — osoba z etykiety właściciela gałęzi
- dodano `protokol-norm-nip`, `protokol-firma-wlasciciela`, `protokol-strona-zamawiajacego`, `protokol-strona-wykonawcy`, `protokol-strony`, `protokol-strony-danych`
- dodano `requirements-nip-lookup`, `requirements-nip-status`

### wytyczne
- `schema-model` `Supplier` — JEDEN rejestr firm dla całej aplikacji: dostawcy materiałów i wykonawcy robót to ten sam wpis, kluczowany NIP-em (`nip` unique, dedup w `SuppliersService.create`). Nie zakładać drugiej tabeli na kontrahentów — przypisanie roli robi relacja, nie osobny byt. Nazwa modelu została historyczna
- `schema-pole` `OrderRequirements.clientProjectManagerNip` — w zamówieniu trzymamy WYŁĄCZNIE NIP. Nazwa i adres firmy mają jedno źródło (rejestr firm + Biała lista); kopiowanie ich do zamówienia rozjeżdża dane przy pierwszej zmianie w rejestrze

## 2026-08-30 — protokół odbioru: częściowy z wartości, blokada kwoty jako kłódka, DW do działu DAK

### architektura / API
- rodzaj odbioru idzie za KWOTĄ: kwota niższa od pozostałej oferty ustawia „częściowy" zawsze, także po ręcznym wyborze; przycisk „Całościowy" jest wtedy nieaktywny z wyjaśnieniem w dymku. Ręczny wybór zostaje tylko przy pełnej kwocie, a „Zakres nie odebrany" nie podlega wyliczeniu. Poprzednia reguła patrzyła na przełącznik domknięcia, więc pozycja zamknięta na 60% oferty przechodziła jako odbiór całościowy
- przycisk blokady kwoty mówi, CO ZROBI: przy pełnej (zablokowanej) kwocie „Odblokuj pozycję", po odblokowaniu pomarańczowy „Zablokuj pozycję". Zastąpił zielone „Zamknij pozycję", które przy zablokowanym polu czytało się jak polecenie zamknięcia czegoś już zamkniętego
- różnica wobec oferty pokazywana przy KAŻDEJ kwocie innej niż ofertowa (wcześniej tylko przy pozycji domkniętej), z dopiskiem, czy różnica wraca do puli („zostanie do odbioru"), czy przepada („pozycja domknięta"); nadwyżka nadal na czerwono
- `ExportChoiceModal` dostał pole „DW (do wiadomości)" (`defaultCc`) — `sendExport` i `POST /mail/send-export` obsługiwały `cc` od początku, brakowało tylko pola w formularzu
- protokół odbioru wypełnia DW adresem DAK-a Airtel Services (`GET /users/by-role/DAK` + filtr po `User.company`) — protokół jest podstawą faktury, więc księgowość dostaje kopię bez proszenia. Rolę DAK ma po jednej osobie w każdej spółce grupy, więc bez filtra kopia szła też do Airtel Systems; brak trafienia na spółkę → cały dział. Pole zostaje edytowalne
- `UsersService.findByRole` zwraca dodatkowo `company` — bez tego nie da się odróżnić DAK-ów poszczególnych spółek

### słownik
- dodano `protokol-pelna-wartosc` — czy protokół bierze 100% oferty ruszonych gałęzi
- dodano `protokol-blokada-kwoty`, `protokol-roznica-kwoty` — przycisk kłódki i różnica wobec oferty
- dodano `protokol-dak-odbiorcy`, `protokol-dak-spolka` — adresy DW z roli DAK zawężone do spółki
- dodano `users-find-by-role` — lista użytkowników roli wraz z firmą
- dodano `export-choice-cc` — stan pola DW w modalu eksportu

### wytyczne
- `ui-stan` `pelnaWartosc` — „całościowy" liczy się z KWOT, nie z przełącznika domknięcia. Domknięcie mówi „nie wracamy po resztę", a nie „odebrano całość oferty" — te dwa pojęcia nie mogą się skleić z powrotem
- `ui-przycisk` `protokol-blokada-kwoty` — etykieta przycisku nazywa AKCJĘ (co się stanie po kliknięciu), nie stan pola. Ta sama zasada obowiązuje przy każdym przełączniku blokującym input w tym modalu

## 2026-08-30 — protokół odbioru: tytuł „prac", opis zakresu zwinięty w tabelę wartości

### architektura / API
- tytuł dokumentu (PDF i DOCX) zmieniony z „PROTOKÓŁ ODBIORU ROBÓT" na „PROTOKÓŁ ODBIORU PRAC" — angielskie „COMMISIONING PROTOCOL" (z literówką ze wzoru Airtela) zostaje bez zmian
- usunięty punkt „Opis zakresu robót"; tabela wartości przeniesiona na jego miejsce (nad rodzaj i wynik odbioru) i przemianowana na „Opis i wartość odbieranego zakresu / Description and value of commissioned scope" — dwa punkty wymieniały te same pozycje, jeden z kwotami, drugi bez
- usunięte `ProtokolSekcjaDto` i pole `ProtokolOdbioruDto.sekcje` wraz z generatorem `opisZakresu()` (DOCX) i renderem `zakres` (HTML) — po zwinięciu punktu nie miały już odbiorcy. `buildSekcjeIWartosci` zwraca `{ wartosci, suma, branches }`
- z `PROTOKOL_CSS` wypadły martwe klasy `.pr-sec` i `.pr-poz`; `.pr-poz-row` (wcięcie liścia w tabeli wartości) zostaje
- nagłówek modala i tooltip przycisku w `RealizationTab` mówią teraz „Protokół odbioru prac"

### słownik
- usunięto `acceptance-protocol-section-dto` — `ProtokolSekcjaDto` nie istnieje
- usunięto `acceptance-protocol-scope-paragraphs` — `opisZakresu()` nie istnieje

### wytyczne
- `back-dto` `ProtokolOdbioruDto` — opis odbieranego zakresu żyje WYŁĄCZNIE w `wartosci` (gałąź → liście z kwotami). Nie wracać do osobnej listy nazw bez kwot: dwa źródła tych samych pozycji rozjeżdżały się przy każdej zmianie zaznaczenia

## 2026-08-30 — protokół odbioru: wynik odbioru, zakres nie odebrany, opis bez numeracji WBS

### architektura / API
- `ProtokolOdbioruDto.wynik` (`POZYTYWNY` | `NEGATYWNY`) — nowa oś, niezależna od `odbior`: rodzaj mówi ILE odebrano, wynik mówi JAK. Renderowany jako wiersz dwóch pól wyboru pod rodzajem odbioru, w PDF (`buildProtokolBodyHtml`) i w DOCX (`wierszWynikuOdbioru`)
- trzecia opcja rodzaju odbioru zmieniona z „Nie dotyczy / Not applicable" na „Zakres nie odebrany z uwagi na wady/braki / Scope not accepted due to defects/deficiencies" — wybór tej opcji w modalu przestawia wynik na negatywny (podpowiedź, nie blokada)
- blok wyboru (rodzaj + wynik odbioru) przeniesiony NAD tabelę „Wartość odbieranego zakresu" — kwotę czyta się po tym, czy roboty przeszły, a nie przed
- `ProtokolSekcjaDto.nr` usunięty — nagłówki w „Opisie zakresu robót" idą bez numeru gałęzi z drzewa WBS (odbierający widział „4." bez pozycji 1–3). Kolejność sekcji nadal bierze się z `branchIndex`
- tabela wyboru w PDF stoi na `<colgroup>` sześciu kolumn: rodzaj odbioru zajmuje po 2, wynik po 3, więc oba wiersze dzielą jedną siatkę `table-layout: fixed`

### słownik
- dodano `acceptance-protocol-result` — typ `OdbiorWynik`, `acceptance-protocol.dto.ts`
- dodano `acceptance-protocol-result-row` — wiersz wyniku odbioru w DOCX, `acceptance-protocols.service.ts`
- dodano `protokol-wynik-odbioru` — stan wyniku odbioru w modalu, `ProtokolOdbioruModal.jsx`

### wytyczne
- `back-dto` `ProtokolOdbioruDto.wynik` — wynik i rodzaj odbioru to DWA niezależne pola; odbiór częściowy bywa pozytywny, całościowy da się zakwestionować. Nie sklejać ich w jedno pole ani nie wyprowadzać jednego z drugiego w renderze
- `ui-stan` `wynik` — sprzężenie „nie odebrany → negatywny" żyje TYLKO w handlerze przycisku rodzaju odbioru. Ma być nadpisywalne ręcznie, więc nie przenosić go do `useEffect`

## 2026-08-30 — protokoły: wysyłka mailem z podpowiedzianym adresatem, tematem i treścią

### architektura / API
- `GET /users/profile` zwraca dodatkowo `firstName`, `lastName`, `phone` — pola dopisane do obiektu z `JwtStrategy.validate()`, więc jadą z każdym `req.user` bez dodatkowego zapytania do bazy (rekord użytkownika jest tam już wczytany). Potrzebne do podpisu pod mailem z protokołem
- `ExportChoiceModal` przyjmuje `defaultTo`, `defaultSubject`, `defaultMessage` — wartości startowe formularza maila, wszystkie pola zostają edytowalne. Reset formularza zawężony do momentu OTWARCIA modala: wcześniej zależał też od `title` i `defaultFilename`, a przy dynamicznej treści kasowałby tekst w trakcie pisania
- protokół odbioru podpowiada mail: adresat = osoby odpowiedzialne za odbierany zakres (te same, co nad kreską „Przedstawiciel Podwykonawcy"), temat = numer protokołu, treść = standardowa formuła z datą odbioru i podpisem zalogowanego użytkownika
- adres właściciela odzyskiwany po nazwisku z `GET /mail/recipients/:nodeId`, bo `WbsNode.owner` trzyma tylko ETYKIETĘ z listy wyboru („Firma — Imię Nazwisko"), nie klucz obcy. Brak trafienia zostawia puste pole „Do"
- pozycja odebrana w całości nie jest już wygaszana przezroczystością (`opacity-40`) — zostaje przekreślenie i czytelny tekst; kwota odebrana ponad ofertę wyświetla się na czerwono
- „Zamknij pozycję" blokuje pole kwoty odbioru — zamknięcie znaczy „tyle i koniec". Odbiór częściowy wymaga ODZNACZENIA przełącznika, dzięki czemu stan pola idzie dokładnie za tym, co pokazuje przycisk
- pola dat w protokole (data odbioru + trzy daty podpisu) to kalendarz `react-datepicker` zamiast wpisywania tekstu — ten sam wzorzec co w urlopach: portal `ignite-dp` z ciemnym motywem, format `dd.MM.yyyy`, wartość pusta dozwolona
- daty podpisu podwykonawcy i inspektora startują PUSTE (Airtel nadal z dzisiejszą). W chwili wystawiania dokumentu nikt nie wie, kiedy tamci podpiszą; PDF i DOCX drukują wtedy „Data —" do wypełnienia długopisem
- dodano `.ignite-dp-field` w `index.css` — wrapper `react-datepicker` jest inline-block, więc bez tego input z `w-full` nie rozciąga się na kolumnę; przy okazji ciemny krzyżyk czyszczenia daty

### słownik
- dodano `protokol-email-wlasciciela` — etykieta właściciela gałęzi → adres e-mail, `ProtokolOdbioruModal.jsx`
- dodano `protokol-profil`, `protokol-kontakty`, `protokol-pobierz-mail-dane` — dane do podpisu i książka adresowa zamówienia
- dodano `protokol-mail-domyslni`, `protokol-mail-tresc` — domyślny adresat i domyślna treść maila
- dodano `protokol-nadwyzka` — czy odebrano ponad ofertę (sygnał czerwonej czcionki)
- zmieniono `protokol-pozycja-domknieta` — opis „wyszarzona" → „przekreślona"

### wytyczne
- `ui-funkcja` `emailWlasciciela` — `WbsNode.owner` to etykieta, NIE relacja do `User`. Każde mapowanie właściciela na konto/adres musi iść przez dopasowanie nazwiska i znosić brak trafienia; nie zakładaj, że właściciel ma konto w systemie
- `ui-propsy` `defaultMessage` — podpowiedzi `ExportChoiceModal` wolno czytać TYLKO przy otwarciu modala. Wciągnięcie ich do zależności `useEffect` kasuje tekst pisany przez użytkownika przy każdym przeliczeniu zakresu
- `ui-input` `protokol-kwota-zablokowana` — blokada pola idzie za `pelnyOf(r)`, czyli za stanem przycisku, a NIE za samym ręcznym domknięciem. Rozjazd tych dwóch dawałby przycisk pokazujący „zamknięte" nad polem, które nadal da się edytować
- `ui-input` `protokol-pole-daty` — kalendarz w modalu MUSI iść przez `popperContainer` (portal), bo formularz protokołu scrolluje się w `overflow-y-auto`, który przyciąłby rozwinięty kalendarz. Portal siedzi w drzewie Reacta pod kartą modala, więc kliknięcie w dzień nie dochodzi do backdropu i nie zamyka modala

## 2026-08-30 — protokoły: pozycja z wyczerpaną kwotą zamknięta na froncie i na backendzie

### architektura / API
- `POST /acceptance-protocols/:nodeId/record` odrzuca (400) protokół zawierający pozycję domkniętą INNYM protokołem — komunikat wskazuje nazwę pozycji i numer protokołu, który ją zamknął. Ponowny eksport tego samego numeru nie blokuje sam siebie (filtr po `numer`, nie po id), więc upsert działa jak dotąd
- `zapiszOdbior` przepuszcza komunikat backendu zamiast samego kodu HTTP — bez tego odbierający widział „nie udało się zapisać odbioru (400)" bez powodu
- modal protokołu zamyka pozycję nie tylko flagą `pelny` z rejestru, ale też przy WYCZERPANIU kwoty (odebrano cały plan albo więcej). Wcześniej protokół wystawiony na pełną kwotę bez zaznaczenia „domyka" zostawiał pozycję z zerem do odbioru, a mimo to klikalną — dało się ją odebrać drugi raz na dowolną kwotę
- wyszarzona pozycja pokazuje kwotę ODEBRANĄ, nie plan; dymek podaje numery protokołów, kwotę wobec planu i drogę odwrotu (wycofanie protokołu)
- przełącznik „domyka" przy pozycji nazywa się teraz „Zamknij pozycję"
- testy: `test/test-protokol-blokada.mjs` — 12 przypadków na `pozycjaZamknieta`; `test/test-protokol-rejestr.ts` rozszerzony o 4 przypadki blokady. Wszystkie przechodzą

### słownik
- dodano `protokol-zamknieta` — reguła „pozycja niedostępna do odbioru" wyjęta z komponentu do czystej funkcji w utilu

### wytyczne
- `ui-funkcja` `pozycjaZamknieta` — o dostępności pozycji do odbioru decyduje TA JEDNA funkcja. Warunek `odebrane > 0` jest w niej konieczny: bez niego pozycja bez wyceny (plan = 0) byłaby zamknięta, zanim ktokolwiek ją tknął
- blokada odbioru musi stać po OBU stronach — front wyszarza, backend odrzuca. Sam front nie wystarczy: rejestr bywa nieodświeżony, a drugi odbiór tej samej roboty to podwójna płatność

## 2026-08-30 — protokoły: lista wystawionych z wycofaniem, zapis wprost na OneDrive, adnotacja o różnicy dla każdej pozycji

### architektura / API
- modal protokołu pokazuje listę wystawionych protokołów zamówienia (numer, data, rodzaj odbioru, suma, autor) z przyciskiem „cofnij"; wycofanie kasuje WPIS w rejestrze i zwraca pozycje do puli, plik na OneDrive zostaje
- przycisk „Generuj na OneDrive" wgrywa dokument wprost do podpiętego folderu zamówienia: `pliki_finansowe/<nazwa gałęzi>` — i dopiero ten zapis odkłada odbiór w rejestrze. Pobranie i mail zostały pod osobnym przyciskiem „Pobierz / wyślij"
- dodano `uploadToOneDrive` w `apps/frontend/src/utils/exportMail.js` — jedna implementacja uploadu dla modala eksportu i dla przycisku w protokole
- adnotacja o różnicy wobec oferty liczy się dla KAŻDEJ odbieranej pozycji, nie tylko domykanej — akceptacja bywa wystawiona na inną kwotę już w pierwszym protokole. Pozycja pozostawiona otwarta dostaje dopisek o reszcie do odbioru, żeby „odbiór niższy od oferty" nie czytało się jak rabat
- logika różnic wyjęta z komponentu do czystych funkcji `budujRoznice` / `tekstRoznic`; test `test/test-protokol-roznice.mjs` — 8 przypadków, wszystkie przechodzą

### słownik
- dodano `protokol-fetch-protokoly`, `protokol-usun`, `protokol-buduj-roznice`, `upload-to-onedrive`
- dodano `protokol-wystawione`, `protokol-odswiez-rejestr`, `protokol-na-onedrive`, `protokol-wycofaj`, `protokol-lista-wystawionych`, `protokol-wycofaj-potwierdzenie`

### wytyczne
- `ui-funkcja` `protokol-buduj-roznice` — tekst dokumentu składany w czystych funkcjach w utilu, nie w `useMemo` komponentu. Inaczej nie da się go pokryć testem, a przy pierwszym zgłoszeniu „nie pojawiła się adnotacja" zostaje zgadywanie
- testy porównujące sformatowane kwoty budują oczekiwania TYM SAMYM formaterem co kod — `toLocaleString('pl-PL')` daje różny separator tysięcy w Node bez pełnego ICU i w przeglądarce, więc kwota wpisana w test na sztywno wywraca go na jednym z tych środowisk

## 2026-08-30 — rejestr odbiorów: co odebrane zostaje odebrane, kwoty edytowalne, adnotacja o różnicy wobec oferty

### schema.prisma
- dodano model `AcceptanceProtocolRecord` — nagłówek wystawionego protokołu odbioru (`numer`, `data`, `odbior`, `authorId`). Klucz unikalny `nodeId + numer`: powtórny eksport tego samego protokołu nadpisuje wpis zamiast podwajać odebrane kwoty
- dodano model `AcceptanceProtocolItem` — ile z danego liścia odebrano danym protokołem (`wbsRootId`, `nazwa`, `wartosc`, `pelny`)
- dodano relację `ProcessNode.acceptanceProtocols` oraz `User.acceptanceProtocols`
- migracja `20260830120000_acceptance_protocols`

### architektura / API
- dodano `GET /acceptance-protocols/:nodeId/status` — ile z której pozycji już odebrano i czy jest domknięta
- dodano `POST /acceptance-protocols/:nodeId/record` — zapis wystawionego protokołu (upsert po `nodeId + numer`, pozycje wymieniane w transakcji)
- dodano `GET /acceptance-protocols/:nodeId` oraz `DELETE /acceptance-protocols/:nodeId/:protocolId` — lista i wycofanie zapisu
- `ExportChoiceModal` dostał props `onExported` — wołany po UDANYM eksporcie (pobranie, mail, OneDrive). Protokół zapisuje odbiór dopiero wtedy; podgląd niczego nie odbiera
- modal protokołu pokazuje pozycje odebrane w całości jako wyszarzone i nieklikalne, a przy pozycjach ruszonych — ile już odebrano i ile zostaje
- kwota odbioru pozycji jest edytowalna i NIE jest ograniczona wyceną: akceptacja bywa wystawiona na inną kwotę niż oferta
- doszedł przełącznik „domyka" per pozycja — odbiór za kwotę niższą od oferty (rabat, korekta zakresu) też zamyka pozycję
- różnica między ofertą a kwotą odbioru domykanych pozycji dokleja się automatycznie do „Innych uwag" protokołu, z rozbiciem na pozycje i sumą
- test `test/test-protokol-rejestr.ts` — 8 przypadków na bazie dev (zapis, brak podwojenia przy powtórnym eksporcie, domknięcie w drugim protokole, wycofanie, kaskada)

### słownik
- dodano `acceptance-protocol-record`, `acceptance-protocol-item` wraz z polami i relacjami — modele rejestru odbiorów
- dodano `acceptance-protocols-status`, `acceptance-protocols-record`, `acceptance-protocols-list`, `acceptance-protocols-remove` i odpowiadające im endpointy
- dodano `acceptance-protocol-record-dto`, `acceptance-protocol-status-dto`
- dodano `protokol-fetch-status`, `protokol-wbs-root-of`, `protokol-pozostalo`, `protokol-zapisz-odbior` — warstwa klienta rejestru
- dodano `protokol-status-odbioru`, `protokol-kwoty-reczne`, `protokol-domknij-reczne`, `protokol-pozostalo-of`, `protokol-domkniete-of`, `protokol-kwota-odbioru`, `protokol-pelny-of`, `protokol-adnotacja-roznic`, `protokol-tekst-roznic`, `protokol-po-eksporcie`, `protokol-pozycja-domknieta`, `protokol-kwota-input` — stan i obsługa w modalu

### wytyczne
- `schema-model` `AcceptanceProtocolRecord`, `AcceptanceProtocolItem` — kluczowane po `nodeId` i `wbsRootId`, ŚWIADOMIE bez `versionId`, tak samo jak `LeafActual`. Odbiór zdarzył się w świecie rzeczywistym i NIE wchodzi do `cloneVersionData` w `versioning.service.ts`
- `schema-pole` `AcceptanceProtocolItem.pelny` — domknięcie pozycji trzymamy jako FLAGĘ, nie wyliczamy z porównania kwot. Późniejsza zmiana wyceny nie ma prawa otworzyć podpisanego odbioru
- `schema-pole` `AcceptanceProtocolItem.nazwa` — nazwa liścia kopiowana w chwili odbioru. Protokół jest dokumentem, nie widokiem: zmiana nazwy pozycji w WBS nie może zmienić treści podpisanego papieru
- `ui-funkcja` `protokol-po-eksporcie` — odbiór zapisujemy dopiero gdy dokument OPUŚCI aplikację. Zapis przy generowaniu podglądu zamykałby pozycje przy każdym zerknięciu na wydruk
- `ui-funkcja` `protokol-kwota-odbioru` — kwoty odbioru NIE obcinamy do wyceny. Dokument ma nieść to, na co opiewa akceptacja; rozjazd z ofertą opisuje adnotacja w uwagach, a nie ciche zaokrąglenie w dół

## 2026-08-30 — protokoły odbioru robót z liści WBS (PDF + DOCX, archiwum na OneDrive)

### architektura / API
- dodano moduł `apps/backend/src/acceptance-protocols/` — generator protokołu odbioru robót odwzorowujący formularz Airtela („protokół odbioru technicznego.docx"). Dokument budowany OD ZERA biblioteką `docx` (już w zależnościach), a nie podmianą tekstu w szablonie: opis zakresu i tabela wartości mają zmienną liczbę wierszy
- dodano `POST /acceptance-protocols/docx` — protokół jako plik Word z danych przysłanych przez front
- dodano `apps/frontend/src/utils/protokolOdbioruExport.js` — ten sam kształt danych renderowany do HTML, a dalej do PDF przez istniejące `buildPdfDocument` + `POST /pdf/render`. Jedno źródło treści dla obu wyjść
- dodano `apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx` — wybór odbieranych liści WBS + pytania o pola, których w bazie nie ma (umowa, wady, uwagi, załączniki, przedstawiciele)
- zmieniono sygnaturę `OneDriveService.uploadFile` — doszedł opcjonalny `subfolder`; `POST /onedrive/upload` przyjmuje go w `FormData`. Protokoły lądują w `pliki_finansowe/<nazwa gałęzi WBS>`
- zmieniono `ExportChoiceModal` — nowy props `oneDriveSubfolder`, komunikat po zapisie pokazuje pełną ścieżkę
- dodano `apps/frontend/public/podpis-airtel.png` — skan podpisu przedstawiciela Airtel wyjęty z oryginalnego formularza, wklejany do protokołu automatycznie
- protokół NIE jest zapisywany w bazie — jedynym archiwum jest OneDrive
- zmieniono `PDF_BASE_CSS` i `buildPdfDocument` w `apps/frontend/src/utils/wbsPdfExport.js` — `@page` ma teraz margines 0, a marginesy dokumentu daje padding wewnątrz `.outer-wrap` (nagłówek tabeli powtarza się na każdej stronie, doszła pusta stopka-rozpórka). Chrome drukuje własny nagłówek i stopkę w marginesie strony, więc przy zerowym marginesie znika z wydruku adres `blob:http://localhost:5174/…`, data i numer strony. Dotyczy WSZYSTKICH eksportów PDF aplikacji
- rozbito wspólną datę podpisu na trzy osobne — `dataPodpisuAirtel`, `dataPodpisuPodwykonawcy`, `dataPodpisuInspektora`. Data stoi nad podpisem w kolumnie danego uczestnika, bo każda strona podpisuje protokół kiedy indziej
- skan podpisu skaluje się do 80% szerokości kolumny, wysokość z proporcji pliku. Miejsce na podpis rezerwuje KAŻDA kolumna, także ta bez skanu — inaczej kreski pod podpisami stoją na różnych wysokościach
- przycięto `apps/frontend/public/podpis-airtel.png` do zawartości (361x137 → 318x58) — plik miał wokół podpisu przezroczysty margines, przez co obrazek rozciągnięty na 80% kolumny dawał widoczny podpis na jakieś 60%
- tabela „Wartość odbieranego zakresu" schodzi do POZIOMU LIŚCIA — gałąź niesie podsumę, pod nią stoją pojedyncze pozycje z własnymi kwotami. `ProtokolWartoscDto` dostało pole `pozycje`
- przedstawiciel podwykonawcy podpowiada się właścicielem odbieranej gałęzi (`WbsNode.owner` węzła top-level, z zejściem do właścicieli zaznaczonych liści gdy gałąź go nie ma). Podpowiedź wchodzi TYLKO gdy wartość jest niepusta i ustępuje ręcznej edycji
- usunięto `przedstawicielPodwykonawcy` z pól pamiętanych w przeglądarce — ma teraz własne źródło danych, a zapamiętane nazwisko wjeżdżałoby do protokołu dotyczącego innej gałęzi i innego wykonawcy
- domyślny numer protokołu to `Protokół odbioru prac -{zamówienie} {gałąź} {data}` — myślnik przykleja się do nazwy zamówienia bez spacji, tak jak w numerach wpisywanych dotąd ręcznie

### słownik
- dodano `acceptance-protocols-module`, `acceptance-protocols-controller`, `acceptance-protocols-service`, `acceptance-protocols-build-docx` — moduł generatora DOCX
- dodano `acceptance-protocol-dto`, `acceptance-protocol-section-dto`, `acceptance-protocol-value-row-dto`, `acceptance-protocol-payload-dto` — kształt protokołu wspólny dla PDF i DOCX
- dodano `acceptance-protocol-data-url-to-buffer`, `acceptance-protocol-label-row`, `acceptance-protocol-value-table`, `acceptance-protocol-scope-paragraphs`, `acceptance-protocol-signature` — klocki dokumentu Word
- dodano `onedrive-ensure-subfolder` — podkatalog „załóż albo znajdź"
- dodano `protokol-odbioru-export`, `protokol-fmt-zl`, `protokol-fmt-data`, `protokol-branch-of`, `protokol-branch-index`, `protokol-build-sections`, `protokol-default-number`, `protokol-filename`, `protokol-fetch-data-url`, `protokol-css`, `protokol-lab-cell`, `protokol-build-body-html`, `protokol-build-html`, `protokol-open-pdf`, `protokol-make-docx`, `protokol-make-pdf` — warstwa danych i renderowania po stronie frontu
- dodano `protokol-odbioru-modal`, `protokol-remembered-fields`, `protokol-modal-groups`, `protokol-auto-number`, `protokol-auto-odbior`, `realization-protokol-open` — modal i jego podpięcie w zakładce Realizacja
- dodano `acceptance-protocol-signature-dates`, `protokol-signature-fields` — osobna data podpisu dla każdego uczestnika
- dodano `acceptance-protocol-signature-size` — wyliczany rozmiar skanu podpisu w DOCX
- dodano `protokol-branch-owners`, `protokol-selected-owners`, `protokol-auto-podwykonawca` — właściciel gałęzi jako przedstawiciel podwykonawcy

### wytyczne
- `ui-funkcja` `buildSekcjeIWartosci` — wartość w protokole liczy się funkcją `planValueOf` przekazaną z `RealizationTab`, nie własną formułą. Kwota w dokumencie ma się zgadzać co do grosza z kolumną planu, na którą patrzy odbierający
- `ui-funkcja` `protokol-branch-index` — numer sekcji opisu zakresu to pozycja gałęzi w CAŁYM zamówieniu, nie kolejność w protokole. Wzór z 21.08.2026 zaczyna się od „2.", bo gałąź pierwsza nie była odbierana; renumerowanie od 1 zrywa zgodność z ofertą
- `ui-stala` `PROTOKOL_CSS` — wnętrze template literal: backticki w komentarzach CSS kończą string i wywracają build. Zdarzyło się raz, kosztowało jeden przebieg
- `back-funkcja` `ensureSubfolder` — do powtarzalnego zakładania katalogu NIE używać `createFolder`: ma `conflictBehavior: 'rename'`, więc drugi zapis tworzy „nazwa 1", trzeci „nazwa 2"
- literówka „COMMISIONING PROTOCOL" jest w oryginalnym formularzu Airtela i zostaje w generowanych dokumentach — zgodność znakowa z wzorem obiegającym u klienta jest ważniejsza niż poprawność pisowni
- `ui-funkcja` `protokol-fetch-data-url` — obrazki wklejane do dokumentów trzymamy PRZYCIĘTE do zawartości. Przezroczysty margines w pliku nie jest widoczny w podglądzie assetu, a w dokumencie zjada procenty szerokości i wygląda jak błąd skalowania
- `ui-stala` `PDF_BASE_CSS` — marginesy strony trzymamy w paddingu `.outer-wrap`, NIE w `@page { margin }`. Niezerowy margines `@page` to dla Chrome miejsce na jego własny nagłówek i stopkę, przez co w każdym wydruku z przeglądarki lądował adres `blob:…`

## 2026-08-29 — eksport/import użytkowników w Excelu, autoodświeżanie co 5 min, luźniejszy język komunikatów

### architektura / API
- dodano `apps/frontend/src/utils/usersExcel.js` — jedna definicja struktury arkusza użytkowników, wspólna dla eksportu i importu (kolumny, mapa nagłówek→pole, role)
- dodano `apps/frontend/src/components/shared/ImportUsersModal.jsx` — import XLSX dwoma przebiegami: najpierw zakładanie kont (`POST /users`), potem uzupełnianie danych i powiązań (`PATCH /users/:id`), żeby przełożony mógł powstać w tym samym pliku co jego podwładni
- dodano `apps/frontend/src/hooks/useAutoRefresh.js` — cykliczne odświeżanie danych co 5 min, wstrzymane gdy karta przeglądarki jest schowana
- podpięto autoodświeżanie w `UsersPage`, `LeavesPage`, `LeaveRequestsTab`, `LeavesDashboardTab`, `MyLeavesTab`
- przepisano komunikaty modułu Urlopy (backend + frontend) na drugą osobę i mniej formalny ton

### słownik
- dodano `normalize-key`, `user-role-labels`, `user-role-by-label`, `users-excel-columns`, `users-excel-header-map`, `export-users-workbook`, `parse-users-workbook` — struktura i obsługa arkusza użytkowników
- dodano `import-users-modal`, `run-users-import` — modal importu i sam przebieg wczytywania
- dodano `users-import-modal-state`, `handle-export-users`, `users-export-button`, `users-import-button`, `users-auto-refresh` — obsługa w `UsersPage`
- dodano `use-auto-refresh`, `auto-refresh-interval-ms` — hook autoodświeżania
- dodano `leaves-meta-auto-refresh`, `leaves-auto-refresh-note`, `leave-requests-auto-refresh`, `leaves-dashboard-auto-refresh`, `my-leaves-auto-refresh` — autoodświeżanie w module Urlopy

### wytyczne
- komunikaty dla użytkownika piszemy w drugiej osobie i mniej formalnie („Masz już wniosek na ten termin — sprawdź kalendarz” zamiast „Termin nachodzi na inny wniosek tego pracownika”). Dotyczy walidacji backendu, blokad w formularzach i tekstów pomocniczych w UI
- `use-auto-refresh` — odświeżanie w tle nigdy nie ustawia spinnera ani nie kasuje danych z ekranu przy błędzie sieci; każda funkcja pobierająca dane dostaje parametr `silent`
- struktura arkusza użytkowników żyje wyłącznie w `users-excel-columns` — eksport i import czytają ją z jednego miejsca, nowa kolumna = jeden wpis w tej tablicy

## 2026-08-29 — feat(urlopy): wycofanie zatwierdzonego urlopu za zgodą przełożonego (v2026.08.29.917)

### schema.prisma

- dodano wartość `WITHDRAWN` w enumie `LeaveRequestStatus` — urlop był zatwierdzony, ale pracownik poprosił o wycofanie, a przełożony to potwierdził
- dodano pole `withdrawalRequestedAt` w modelu `LeaveRequest` — kiedy pracownik poprosił o wycofanie. Wniosek zostaje `APPROVED` do czasu decyzji, więc sama prośba niczego nie cofa
- dodano pola `withdrawalDecidedAt`, `withdrawalDecidedById` w modelu `LeaveRequest` oraz relację `withdrawalDecidedBy` / `User.leaveWithdrawalDecisions` — kto i kiedy rozpatrzył prośbę (osobno od `decidedById`, który zatwierdzał sam urlop)
- migracja `20260829180000_leave_request_withdrawal`

### architektura / API

- **`POST /leave-requests/:id/withdrawal` — pracownik prosi o wycofanie WŁASNEGO zatwierdzonego urlopu.** Zatwierdzonego urlopu nie da się usunąć samodzielnie (`remove` przepuszcza właściciela tylko przy `PENDING`), a to była jedyna droga. Prośba wymaga statusu `APPROVED`, nie może się dublować i przyjmuje opcjonalny powód, który trafia do maila
- **`PATCH /leave-requests/:id/withdrawal` — decyzja przełożonego albo administratora.** Potwierdzenie idzie tą samą ścieżką co wyjście ze stanu APPROVED: `revertDeductions` oddaje dni do puli, wpis `Leave` znika, `syncGoogleCalendar` kasuje zdarzenie i zeruje `googleEventId`, status przechodzi na `WITHDRAWN`. Odmowa czyści samą prośbę — urlop zostaje w mocy
- **`GET /leave-requests/withdrawal-link?token=` — przycisk z maila, bez logowania.** Osobny endpoint i osobny rodzaj tokenu (`kind: 'WITHDRAWAL'` w `LeaveDecisionTokenPayload`), żeby podpis decyzji o wniosku nie działał na wycofanie i odwrotnie. Brak pola `kind` = stary token = `DECISION`, więc linki wysłane wcześniej nadal działają. Te same trzy warunki tożsamości co przy decyzji o wniosku
- **`sendLeaveWithdrawalRequest` — mail do przełożonego z przyciskiem „Wycofaj zatwierdzony urlop {imię nazwisko}".** Nazwisko jest w treści przycisku, bo przełożony może mieć w skrzynce kilka takich próśb naraz. Drugi przycisk „Zostaw urlop" zamyka ścieżkę odmowy bez wchodzenia do aplikacji
- **`sendLeaveWithdrawalDecision`** — mail do pracownika z rozstrzygnięciem i skutkami (dni wróciły do puli / urlop zostaje w mocy)
- **`renderResult` w `LeaveDecisionLinkController`** — wspólna strona wyniku dla obu przycisków z maila, wcześniej wklejona w `decisionLink`

### słownik

- dodano `requestWithdrawal`, `decideWithdrawal`, `withdrawByToken`, `notifySupervisorWithdrawalRequest`, `notifyApplicantWithdrawalDecision`, `leave-withdrawal-link-urls`, `RequestWithdrawalDto`, `DecideWithdrawalDto`, `sendLeaveWithdrawalRequest`, `sendLeaveWithdrawalDecision`, trzy endpointy wycofania, `renderResult`, cztery pola i dwie relacje wycofania w schemacie, `LeaveWithdrawalModal`, `isWithdrawalPending`, `requestWithdrawal (front)`, `decideWithdrawal (front)`

### wytyczne

- `schema-pole` `LeaveRequest.withdrawalRequestedAt` — wypełnione pole przy statusie `APPROVED` znaczy „prośba czeka na decyzję", a NIE „urlop wycofany". Każde miejsce liczące nieobecności ma traktować taki urlop jak obowiązujący, dopóki status nie zmieni się na `WITHDRAWN`
- `back-typ` `LeaveDecisionTokenPayload.kind` — dokładając nowy rodzaj przycisku w mailu dodaj nową wartość `kind` i osobny endpoint. Nigdy nie rozszerzaj znaczenia istniejącego tokenu: jeden podpis ma otwierać dokładnie jedną akcję

## 2026-08-29 — feat(urlopy): mail do przełożonego po wycofaniu wniosku przez pracownika (v2026.08.29.916)

### architektura / API

- **`MailService.sendLeaveRequestWithdrawn` — wycofanie wniosku zawiadamia przełożonego.** Domknięcie drugiej strony powiadomień przy `DELETE /leave-requests/:id`: gdy kasuje właściciel, mail idzie do przełożonego; gdy kasuje ktoś inny, do wnioskodawcy (`notifyApplicantDeleted`). Przełożony ma w skrzynce wiadomość z przyciskami Zatwierdź / Odrzuć, które po usunięciu wniosku prowadzą do „Wniosek nie istnieje" — mail mówi wprost, że te linki są już martwe i że nie trzeba nic robić
- **`notifySupervisorWithdrawn`** — adresatem jest `User.supervisorId` wnioskodawcy, ten sam, który dostał pierwotne powiadomienie o złożeniu wniosku. Brak przełożonego albo adresu = brak maila. Przy wniosku wcześniej zatwierdzonym treść dodaje, że dni wróciły do puli, a wpis zniknął z kalendarza

### słownik

- dodano `MailService.sendLeaveRequestWithdrawn`, `notifySupervisorWithdrawn`

## 2026-08-29 — feat(urlopy): mail do wnioskodawcy po usunięciu jego wniosku (v2026.08.29.915)

### architektura / API

- **`MailService.sendLeaveRequestDeleted` — usunięcie wniosku zawiadamia wnioskodawcę.** Dotąd `DELETE /leave-requests/:id` kasowało wniosek bez śladu: pracownik widział tylko, że pozycja zniknęła z listy, bez informacji kto i dlaczego. Usunięcie nie jest odrzuceniem — nie zostawia statusu ani uzasadnienia, więc mail jest jedynym nośnikiem tej informacji
- **`notifyApplicantDeleted` — powiadomienie tylko gdy kasuje ktoś inny.** Właściciel kasujący własny wniosek maila nie dostaje. Przy wniosku wcześniej zatwierdzonym mail mówi wprost, że dni wróciły do puli i wpis zniknął z kalendarza urlopowego. Best-effort — błąd SMTP nie cofa usunięcia
- **`remove` czyta wniosek z `REQUEST_INCLUDE`** — potrzebne dane pracownika i rodzaju urlopu do treści maila

### słownik

- dodano `MailService.sendLeaveRequestDeleted`, `notifyApplicantDeleted`

## 2026-08-29 — fix(urlopy): pula dni liczona ze stażu, gdy administrator jej nie wpisał (v2026.08.29.914)

### architektura / API

- **`defaultEntitlementDays` — wymiar urlopu ze stażu jako źródło puli.** Dotąd saldo brało się wyłącznie z wierszy `leave_balances`, zakładanych ręcznie przez `PUT /leave-balances/entitlement`. Pracownik bez wpisanej puli miał `0 − 0 = 0` dni i nie mógł złożyć ŻADNEGO wniosku konsumującego saldo — mimo widocznego w UsersPage wyliczonego wymiaru. Na dev dotyczyło to 6 z 8 aktywnych pracowników modułu. Brak wiersza na rok bieżący oznacza teraz wymiar z `calculateLeaveEntitlement` (20/26 dni wg art. 154 §1 KP)
- **`fallbackYear` — podstawianie tylko za rok bieżący.** Lata wsteczne w oknie salda zostają zerami: pula z lat minionych to urlop zaległy, którego wysokość zna kadra i wpisuje ręcznie. Automatyczne wypełnienie całego okna dałoby 5 × 26 dni z powietrza
- **Ręcznie wpisana pula ma pierwszeństwo.** Fallback działa wyłącznie przy BRAKU wiersza, więc jawnie ustawione przez administratora 0 zostaje zerem
- **`applyDeductions` używa tego samego fallbacku i materializuje wiersz.** Bez tego wniosek przechodziłby walidację na puli wyliczonej, a przy odejmowaniu dni trafiał na zero i zatwierdzenie by się wywracało. Zakładany wiersz dostaje wyliczony wymiar, więc saldo przestaje być liczone w locie i zgadza się z tym, co pracownik widział składając wniosek

### słownik

- dodano `defaultEntitlementDays`, `fallbackYear`

### wytyczne

- `back-funkcja` `defaultEntitlementDays` — powiązanie „na żądanie" z pulą wypoczynkowego jest zamierzone i zgodne z art. 167² KP: 4 dni na żądanie mieszczą się W RAMACH wymiaru urlopu wypoczynkowego. `NA_ZADANIE.consumesBalance` ma zostać `true`, a `maxDaysPerYear = 4` pilnuje limitu rocznego. Odłączenie dałoby pracownikowi 26 + 4 dni
- `schema-pole` `LeaveBalance.entitlementDays` — wiersz w bazie jest nadrzędny wobec wyliczenia ze stażu. Dokładając nowe miejsce czytające pulę, użyj tego samego fallbacku co `getBalance`, inaczej walidacja i odejmowanie dni rozjadą się między sobą

## 2026-08-29 — feat(urlopy): blokada nachodzących nieobecności tego samego pracownika (v2026.08.29.912)

### architektura / API

- **`assertNoSelfOverlap` — ten sam pracownik nie może mieć dwóch nieobecności w tym samym terminie.** Walidacja wpięta w `create` (nowy wniosek) i w `update` (zmiana dat, z pominięciem edytowanego wniosku przez `excludeRequestId`). Kolizję liczymy względem wniosków `PENDING` i `APPROVED` — nierozpatrzony też blokuje, inaczej dwa równoległe wnioski przeszłyby oba. Komunikat błędu nazywa kolidujący wniosek: rodzaj, okres i stan
- **`findOverlappingAbsences` przestaje wycinać wnioskodawcę.** Dotąd warunek `userId: { not: request.userId }` ukrywał najważniejszą możliwą kolizję — własną nieobecność pracownika w tym samym terminie. Nowe wnioski blokuje już walidacja, ale dane sprzed blokady takie pary mają, więc przełożony musi je widzieć. Wiersze własne idą na górę listy, są wyróżnione w mailu i poprzedzone ostrzeżeniem „dwa urlopy tej samej osoby naraz"

### słownik

- dodano `assertNoSelfOverlap`
- zmieniono `OverlappingAbsence` — doszło pole `self` (nieobecność samego wnioskodawcy)

### wytyczne

- `back-funkcja` `assertNoSelfOverlap` — blokada obejmuje WSZYSTKIE rodzaje nieobecności, także L4 nachodzące na zaplanowany urlop wypoczynkowy. Jeśli taki przypadek ma być dopuszczalny (choroba przerywa urlop), wyjątek trzeba dodać jawnie po kodzie rodzaju, a nie przez rozluźnienie warunku dat

## 2026-08-29 — feat(urlopy): kolizje urlopów w mailu, powiadomienie managerów i zapis do kalendarza Google (v2026.08.29.911)

### schema.prisma

- dodano pole `googleEventId` w modelu `LeaveRequest` — id zdarzenia założonego we wspólnym kalendarzu Google przy zatwierdzeniu wniosku. NULL = brak zdarzenia (wniosek nierozpatrzony, integracja wyłączona albo API odmówiło)
- migracja `20260829120000_leave_request_google_event_id`

### architektura / API

- **Sekcja „W tym samym czasie nieobecni" w mailu z wnioskiem.** `findOverlappingAbsences` zbiera wnioski `PENDING` i `APPROVED`, których okres nachodzi na wnioskowany (`dateStart <= cudzy koniec AND dateEnd >= cudzy start`), z wyłączeniem samego wnioskodawcy i bieżącego wniosku. Zakres to wszystkie firmy z `LEAVE_COMPANIES` — Airtel Systems, Airtel Services i LinkedTeam działają jako jedna grupa obsadowa. Pusta lista też się renderuje: „w tym terminie nikt inny nie jest nieobecny" jest informacją tak samo istotną jak kolizja
- **`MailService.sendLeaveApprovalBroadcast` — zatwierdzony urlop osoby kluczowej idzie do managerów.** Wyzwalają go role z `LEAVE_BROADCAST_TRIGGER_ROLES` (LOGISTYK, MANAGER); odbiorcami są aktywni użytkownicy z rolą z `LEAVE_MANAGER_ROLES` w firmach `LEAVE_COMPANIES`, bez wnioskodawcy i bez osoby podejmującej decyzję — oboje już wiedzą. Mail niesie to samo zestawienie kolizji, co wniosek
- **`GoogleCalendarModule` / `GoogleCalendarService` — zapis zatwierdzonych urlopów do wspólnego kalendarza.** Dotąd kalendarz `airtel.urlopy@gmail.com` był tylko do odczytu (iframe w zakładce „Kalendarz"). Uwierzytelnienie kontem serwisowym: JWT RS256 podpisany `crypto` → token OAuth2 → REST Calendar v3 przez `axios`, bez nowej zależności npm. Zdarzenia całodniowe, data końca +1 dzień (Google traktuje ją jako wyłączną), daty liczone w `Europe/Warsaw`
- **Cykl życia zdarzenia w kalendarzu.** `decide` → APPROVED zakłada/aktualizuje zdarzenie i zapisuje `googleEventId`; wyjście z APPROVED kasuje zdarzenie i zeruje pole. `update` zatwierdzonego wniosku przestawia termin zdarzenia zamiast tworzyć drugie. `remove` kasuje zdarzenie po usunięciu wniosku. Zdarzenie skasowane ręcznie w kalendarzu (404/410) jest zakładane od nowa; `leaveRequestId` w `extendedProperties` pozwala je odnaleźć bez zapisanego id
- **Integracja bez kompletu zmiennych środowiskowych jest wyłączona.** `GOOGLE_SERVICE_ACCOUNT_EMAIL` + `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` (opcjonalnie `GOOGLE_CALENDAR_ID`, `GOOGLE_CALENDAR_IMPERSONATE`) — bez nich `isEnabled()` zwraca false i wszystkie metody są no-opem. Instrukcja konfiguracji po stronie Google w `apps/ENV_README.md`

### słownik

- dodano `OverlappingAbsence`, `formatLeaveDay`, `overlappingBlock`, `sendLeaveRequest.overlapping`, `MailService.sendLeaveApprovalBroadcast`, `LEAVE_BROADCAST_TRIGGER_ROLES`, `LEAVE_MANAGER_ROLES`, `findOverlappingAbsences`, `syncGoogleCalendar`, `notifyManagers`, `GoogleCalendarService`, `GoogleCalendarModule`, `DEFAULT_CALENDAR_ID`, `GoogleLeaveEventParams`, `toCalendarDate`, `addDays`, `isEnabled`, `accessToken`, `eventBody`, `upsertLeaveEvent`, `findEventId`, `deleteLeaveEvent`, `LeaveRequest.googleEventId`

### wytyczne

- `back-serwis` `GoogleCalendarService` — wszystkie metody są best-effort i nie rzucają wyjątków. Zapis do kalendarza nigdy nie może cofnąć ani zablokować decyzji o urlopie, która jest już w bazie; awarie idą do logu, nie do użytkownika
- `back-funkcja` `toCalendarDate` — nie używaj `toISOString().slice(0,10)` dla dat kalendarzowych. Daty urlopowe siedzą w bazie o północy UTC i przy dodatnim offsecie Warszawy naiwna konwersja przesuwa dzień
- `schema-pole` `LeaveRequest.googleEventId` — jedyne źródło powiązania wniosku ze zdarzeniem. Każda ścieżka zmieniająca status na inny niż APPROVED musi je wyczyścić razem z kasowaniem zdarzenia, inaczej kolejne zatwierdzenie odtworzy zdarzenie w starym terminie
- `back-stala` `LEAVE_BROADCAST_TRIGGER_ROLES` — lista ról, których nieobecność jest informacją dla kierownictwa. Rozszerzając ją pamiętaj, że rola musi istnieć w tabeli `roles` (patrz `ensure-roles.js`)

## 2026-08-29 — feat(users): rola DAK z podglądem urlopów wszystkich i rozpoczęcie pracy zamiast ręcznego stażu (v2026.08.29.910)

### schema.prisma

- dodano pole `workStartYear` w modelu `User` — rok rozpoczęcia pracy (z zaliczonymi okresami nauki)
- dodano pole `workStartMonth` w modelu `User` — miesiąc rozpoczęcia pracy (1–12), brak = styczeń. Razem z rokiem jest źródłem prawdy dla stażu, który liczy się w runtime i rośnie co miesiąc
- migracja `20260823150000_user_work_start_year`

### architektura / API

- **Rola `DAK` (dział administracyjno-księgowy) w uprawnieniach użytkownika.** Wybierana w `AddUserModal` i `EditUserModal`, etykieta zostaje skrótem — pełna nazwa tylko w tooltipie
- **`LeaveAccess.canViewAll` — nowa flaga oddzielająca podgląd od decyzji.** ADMIN i DAK widzą w module Urlopy wszystkich pracowników (`visibleUserIds` → null, `GET /leave-requests/dashboard?userId=` dla dowolnego pracownika, `GET /leave-balances?userId=`), ale rozpatrywanie wniosków i edycja wpisów dalej wiszą na `canEdit` (ADMIN) albo byciu przełożonym. `canDecideSubject` liczy się teraz z `canEdit`, nie ze `scope === 'ALL'`
- **`enabled` w `resolveAccess` uwzględnia role podglądowe** — DAK wchodzi do modułu niezależnie od firmy, tak jak ADMIN
- **`calculateWorkExperienceMonths` / `calculateWorkExperienceYears`** — staż liczony z roku i miesiąca rozpoczęcia pracy. `GET /users` zwraca wyliczony staż (`workExperienceYears`, `workExperienceMonths`) i wymiar urlopu; ręcznie wpisany staż z bazy służy już tylko jako fallback dla pracowników bez daty rozpoczęcia
- **`PATCH /users/:id` przyjmuje `workStartYear` i `workStartMonth`** — walidacja (rok 1950–bieżący, miesiąc 1–12), przeliczenie stażu przy każdej zmianie, wyczyszczenie roku kasuje też miesiąc i wyliczony staż
- **`apps/backend/prisma/ensure-roles.js`** — idempotentny upsert samych ról systemowych (ADMIN, MANAGER, USER, LOGISTYK, DAK), bez danych użytkowników. Do uruchomienia po dodaniu nowej roli, także na produkcji

### słownik

- dodano `LEAVE_VIEW_ALL_ROLES`, `LeaveAccess.canViewAll`, `calculateWorkExperienceMonths`, `calculateWorkExperienceYears`, `user-update-work-start-date`, `ensure-roles.js`, `User.workStartYear`, `User.workStartMonth`, `calculateWorkExperienceMonths (front)`, `calculateWorkExperienceYears (front)`, `formatWorkExperience (front)`, `ROLE_OPTIONS (EditUserModal)`, `MONTH_OPTIONS (EditUserModal)`, `edit-user-work-start-field`, `edit-user-experience-preview`, `users-work-start-column`, `dashboard-can-pick-employee`

### wytyczne

- `back-typ` `LeaveAccess.canViewAll` — flaga daje wyłącznie podgląd. Nowy warunek „widzi cudze dane" opieraj na niej, a nie na `scope === 'ALL'`; `scope === 'ALL'` i `canEdit` zostawiaj tam, gdzie chodzi o zmianę danych albo decyzję o wniosku
- `back-stala` `LEAVE_VIEW_ALL_ROLES` — dokładając rolę do tej listy dodaj ją też w `ensure-roles.js` i w `seed.js`, inaczej PATCH użytkownika poleci na `Roles ... not found` (role są wierszami w tabeli `roles`, nie enumem)
- `schema-pole` `User.workExperienceYears` — nie jest już polem do ręcznej edycji, gdy pracownik ma `workStartYear`. Trzymana wartość to fallback dla danych historycznych; do wyliczeń zawsze bierz wynik `calculateWorkExperienceYears`

## 2026-08-23 — feat(urlopy): przyciski Zatwierdź / Odrzuć w mailu do przełożonego (v2026.08.23.908)

### architektura / API

- **`LeaveDecisionTokenService` — podpisany token decyzji.** HMAC-SHA256 na `JWT_SECRET`, bez wpisu w bazie. Payload niesie `requestId`, `deciderId`, `deciderEmail`, `decision` i `exp` (14 dni). Akcja siedzi w podpisie, nie w parametrze URL — podmiana `APPROVED` na `REJECTED` unieważnia token
- **`GET /leave-requests/decision-link?token=` — publiczny endpoint bez `JwtAuthGuard`.** Przełożony klika z klienta pocztowego, gdzie nie ma sesji aplikacji. Zwraca stronę HTML z wynikiem, nie JSON
- **`decideByToken` — trzy warunki tożsamości sprawdzane na bieżąco:** konto decydenta istnieje, adres wpisany w podpis to nadal adres tego konta, a konto jest nadal przełożonym wnioskodawcy. Zmiana adresu albo przełożonego unieważnia wszystkie wcześniej wysłane linki. Dalej idzie ta sama ścieżka co `PATCH /:id/decision` — odjęcie dni z puli, wpis urlopowy, mail zwrotny
- **Jednorazowość z logiki, nie z bazy.** Link działa tylko dopóki wniosek ma status `PENDING`; drugie kliknięcie pokazuje „Wniosek już rozpatrzony" i niczego nie zmienia
- **`sendLeaveRequest` — dwa przyciski w mailu** (zielony Zatwierdź, czerwony Odrzuć) plus nota o 14-dniowej ważności. Bez `approveUrl`/`rejectUrl` mail wygląda jak dotąd

### słownik

- dodano `LeaveDecisionTokenService`, `LeaveDecisionTokenPayload`, `LEAVE_DECISION_TOKEN_TTL_DAYS`, `issue`, `verify`, `LeaveDecisionLinkController`, `GET /leave-requests/decision-link`, `decideByToken`, `decision-token-identity-check`, `leave-decision-link-urls`, `mail-leave-decision-buttons`

### wytyczne

- `back-controller` `LeaveDecisionLinkController` — jedyny kontroler modułu Urlopy bez `JwtAuthGuard`. Nie dokładaj do niego endpointów: wszystko, co tu trafi, jest dostępne bez logowania
- `back-funkcja` `decideByToken` — nie rzuca wyjątków na zły token. Przełożony ma zobaczyć czytelną stronę, a nie surowe 401; wszystkie odmowy zwracają ten sam komunikat, żeby nie podpowiadać, który element tokenu jest nie tak
- `back-typ` `LeaveDecisionTokenPayload` — dokładając pole do payloadu pamiętaj, że stare linki w skrzynkach nadal je pominą. `verify` musi odrzucać brak pola, inaczej stary token przechodzi z pustą wartością

## 2026-08-23 — feat(urlopy): jedna tabela urlopów w „Moje dane" z kolumną komentarza (v2026.08.23.906)

### architektura / API

- **Karta „Moje urlopy" (filtr po rodzaju) usunięta.** Jej rolę przejmuje dawna „Urlopy z lat poprzednich" — pokazywana domyślnie, bez przycisku pokaż/ukryj, z tytułem „Moje urlopy" i filtrem po roku zamiast zakładek rodzaju. Rodzaj urlopu jest kolumną, więc jedna tabela pokazuje wszystkie wpisy naraz
- **Nowa kolumna „Komentarz".** Źródło: `Leave.note`, do którego przy zatwierdzeniu wniosku przepisywany jest `LeaveRequest.comment`. `fetchLeaveUsage` niesie teraz `note` w pozycjach
- **`DEFAULT_LAYOUT` — usunięta karta `tabela`, `historia` przejmuje jej miejsce** (x 0, y 620, 1120×520). Zapisany wcześniej układ użytkownika zachowuje starą pozycję karty `historia`; przywraca go przycisk resetu układu

### słownik

- dodano `my-leaves-history-comment-column`, `leave-usage-item-note`
- usunięto `my-leaves-visible`, `my-leaves-col-defs`, `my-leaves-history-open`, `fetch-my-leaves`, `my-leaves-table`, `my-leaves-type-filter`, `card-usage-details-button`

### wytyczne

- `ui-kolumna` `my-leaves-history-comment-column` — czyta `note` z wpisu urlopowego, nie `comment` z wniosku. Wpis założony ręcznie przez administratora nie ma powiązanego wniosku, więc sięganie po `leaveRequest.comment` dawałoby puste komórki

## 2026-08-23 — feat(urlopy): wniosek za święto w sobotę wskazuje konkretne święto (v2026.08.23.903)

### schema.prisma

- dodano pole `holidayDayOffId` (String?) w modelu `LeaveRequest` — za które święto wypadające w sobotę odbierany jest dzień wolny; wymagane dla rodzaju `ZA_SWIETO_SOB`, dla pozostałych zawsze NULL
- dodano relację `LeaveRequest.holidayDayOff` → `HolidayDayOff` (onDelete: SetNull) oraz odwrotną `HolidayDayOff.requests`
- migracja `20260823140000_leave_request_holiday_day_off` — kolumna, indeks i FK

### architektura / API

- **`assertHolidayDayOffValid` — święto obowiązkowe i tylko z listy admina.** Brak wskazania → 400; święto niezatwierdzone przez administratora → 400; święto już odebrane przez tego pracownika (wniosek PENDING albo APPROVED) → 400 z datą i nazwą. Dla innych rodzajów urlopu przekazanie `holidayDayOffId` jest odrzucane
- **`GET /leave-requests/holiday-days?userId=&year=&requestId=`** — zatwierdzone święta w sobotę na dany rok z flagą `used` (czy ten pracownik już odebrał za nie dzień). `requestId` wyłącza z liczenia edytowany wniosek
- **`HolidayDayOff.id` wystawiony w `GET /leaves/holidays`.** Lista propozycji niosła dotąd samą datę; wniosek wskazuje święto po id, więc `SaturdayHolidayProposal` dostał pole `id` (null dopóki admin nie podjął decyzji)
- **LeaveRequestModal — sekcja „Za które święto".** Widoczna tylko dla rodzaju `ZA_SWIETO_SOB`, lista ładowana dla roku z daty rozpoczęcia; jedno wolne święto wybierane automatycznie, odebrane pozycje wyszarzone. Zapis zablokowany bez wskazania święta
- **LeaveRequestsTab — kolumna „Za święto"** z datą i nazwą święta

### słownik

- dodano `LeaveRequest.holidayDayOffId`, `assertHolidayDayOffValid`, `holidayDaysForRequest`, `listApprovedForUser`, `GET /leave-requests/holiday-days`
- dodano `SATURDAY_HOLIDAY_CODE` (front), `isSaturdayHolidayLeave`, `holidayDays`, `leave-request-holiday-field`, `leave-requests-holiday-column`

### wytyczne

- `schema-pole` `LeaveRequest.holidayDayOffId` — jedno święto = jeden wniosek na pracownika. Limit roczny liczony dotąd sumą dni (`assertSaturdayHolidayDaysAvailable`) zostaje jako druga bariera, ale źródłem prawdy o tym, co już odebrano, jest powiązanie ze świętem
- `back-funkcja` `assertHolidayDayOffValid` — sprawdza `approved`, nie samą obecność wiersza. Wiersz `HolidayDayOff` powstaje też przy cofnięciu zatwierdzenia, więc brak flagi = dzień nie przysługuje

## 2026-08-23 — feat(urlopy): kalendarz bez godzin dla urlopów pełnodniowych, pełne godziny dla godzinowych (v2026.08.23.902)

### schema.prisma

- dodano pole `allowsHourly` (Boolean, default false) w modelu `LeaveType` — czy wniosek tego rodzaju dzieli się na godziny. Migracja `20260823130000_leave_type_allows_hourly` ustawia `true` wyłącznie dla `WYPOCZYNKOWY`

### architektura / API

- **Podstawa prawna per rodzaj — `HOURLY_LEAVE_CODES`.** `WYPOCZYNKOWY` godzinowy (art. 154² §4 KP — wymiar godzinowy odpowiadający części dobowego wymiaru czasu pracy). Pełnodniowe: `NA_ZADANIE` (art. 167² — część urlopu wypoczynkowego, ale udzielana na dzień), `OPIEKA` (art. 173¹ §3 — „udziela się w dni, które są dla pracownika dniami pracy"), `BEZPLATNY` (art. 174 — w dniach), `ZA_SWIETO_SOB` (art. 130 §2 — cały dzień wolny), `L4` (zwolnienie w dniach kalendarzowych)
- **`assertHoursValid` — dla rodzaju godzinowego wyłącznie pełne godziny.** `timeStart`/`timeEnd` musi pasować do `HH:00`, inaczej 400. Sprawdzane w `POST` i `PATCH /leave-requests/:id`
- **LeaveRequestModal — `datetime-local` rozbity na kalendarz + wybór godziny.** Rodzaj pełnodniowy: sam `input[type=date]`, wniosek zapisywany jako 00:00–23:59 z `timeStart`/`timeEnd` = null. Rodzaj godzinowy: kalendarz + `select` z 24 pełnymi godzinami, minuty niedostępne. Przełączenie rodzaju normalizuje już wpisane wartości

### słownik

- dodano `LeaveType.allowsHourly`, `HOURLY_LEAVE_CODES`, `assertHoursValid` — podział wniosku na godziny
- dodano `allowsHourly`, `HOUR_OPTIONS`, `setDayPart`, `leave-request-date-fields` w `LeaveRequestModal.jsx`

### wytyczne

- `schema-pole` `LeaveType.allowsHourly` — źródło prawdy w runtime. `back-stala` `HOURLY_LEAVE_CODES` tylko dokumentuje podstawę prawną i wartość startową migracji; zmiana stałej nie zmienia zachowania bez migracji albo UPDATE-u
- `ui-input` `leave-request-date-fields` — nigdy nie wracamy do `datetime-local`: pozwala wpisać dowolne minuty, których backend nie przyjmie dla urlopu godzinowego, a dla pełnodniowego są bezsensowne

## 2026-08-23 — feat(urlopy): urlop opiekuńczy wymaga uzasadnienia w komentarzu (v2026.08.23.901)

### architektura / API

- **`assertCommentValid` — komentarz obowiązkowy dla rodzajów z ustawowym wymogiem uzasadnienia.** Dziś lista to wyłącznie `OPIEKA` (art. 173¹ §5 KP). Pusty komentarz albo krótszy niż 20 znaków → 400 z treścią wymogu. Sprawdzane w `POST /leave-requests` i w `PATCH /leave-requests/:id` (zmiana rodzaju albo komentarza nie może zostawić wniosku bez uzasadnienia)
- **Pozostałe rodzaje sprawdzone — bez wymogu komentarza.** `WYPOCZYNKOWY` (art. 152), `NA_ZADANIE` (art. 167²), `BEZPLATNY` (art. 174 — wniosek pisemny, ale ustawa nie żąda przyczyny), `ZA_SWIETO_SOB` (art. 130 §2), `L4` (zwolnienie lekarskie, nie wniosek pracownika)
- **LeaveRequestModal — istniejące pole komentarza zmienia rolę przy opiece.** Ten sam input (bez nowego modala): etykieta „Uzasadnienie" z gwiazdką, `textarea` zamiast jednolinijkowego pola, podpowiedź z wymogami art. 173¹ §5 i przykład wpisu. Przycisk zapisu zablokowany dopóki uzasadnienie nie spełnia warunku

### słownik

- dodano `assertCommentValid`, `LEAVE_TYPES_REQUIRING_COMMENT`, `LEAVE_COMMENT_MIN_LENGTH`, `CARE_LEAVE_COMMENT_HINT` — walidacja uzasadnienia, `leave-requests.service.ts` + lustra w `leavesTheme.js`
- dodano `commentRequired`, `commentBlock`, `leave-request-comment-field` — wymuszenie uzasadnienia w `LeaveRequestModal.jsx`

### wytyczne

- `back-stala` `LEAVE_TYPES_REQUIRING_COMMENT` — lista kodów, nie flaga na `LeaveType`. Wymóg wynika z ustawy, nie z konfiguracji administratora, więc nie może być wyklikany w UI
- `back-funkcja` `assertCommentValid` — imienia i nazwiska osoby wymagającej opieki NIE szukamy w komentarzu, niesie je `LeaveRequest.dependentId`. Komentarz pokrywa wyłącznie przyczynę i stopień pokrewieństwa / adres
- `ui-input` `leave-request-comment-field` — to jedno pole dla wszystkich rodzajów urlopu; przy opiece zmienia się etykieta i walidacja, nie powstaje osobny formularz

## 2026-08-23 — feat(urlopy): staż pracy pracownika i wyliczany wymiar urlopu (v2026.08.23.900)

### schema.prisma

- dodano pole `workExperienceYears` (Float?) w modelu `User` — ogólny staż pracy w latach (zatrudnienie + zaliczone okresy nauki), podstawa wyliczenia wymiaru urlopu wypoczynkowego

### architektura / API

- **`calculateLeaveEntitlement` — wymiar urlopu z Kodeksu pracy art. 154 §1.** Staż < 10 lat → 20 dni, staż ≥ 10 lat → 26 dni. Brak podanego stażu zwraca `null`, żeby UI nie pokazywał wyliczenia z powietrza
- **`GET /users` zwraca wirtualne pole `leaveEntitlementDays`.** Liczone w locie z `workExperienceYears`, nie trzymane w bazie — zmiana stażu od razu zmienia wymiar, bez migracji danych
- **`PATCH /users/:id` przyjmuje `workExperienceYears`.** Wartość z gridu (string, przecinek dziesiętny) normalizowana do liczby, pusta = `null`, ujemna odrzucana jako 400
- **UsersPage — dwie nowe kolumny.** „Staż pracy (lata)" edytowalna wyłącznie dla firm z modułem Urlopy (Airtel Services, Airtel Systems, LinkedTeam) i tylko dla ADMIN/MANAGER; „Wymiar urlopu (dni)" nieedytowalna, liczona po stronie frontu tym samym wzorem co backend

### słownik

- dodano `calculateLeaveEntitlement` — wymiar urlopu ze stażu, `leaves.service.ts` + lustro w `leaveCompanies.js`
- dodano `LEAVE_ENTITLEMENT_THRESHOLD_YEARS`, `LEAVE_ENTITLEMENT_DAYS_BELOW`, `LEAVE_ENTITLEMENT_DAYS_ABOVE` — progi z art. 154 §1
- dodano `User.workExperienceYears` — staż pracy w latach
- dodano kolumny `users-work-experience-column`, `users-leave-entitlement-column` w `UsersPage.jsx`

### wytyczne

- `schema-pole` `User.workExperienceYears` — trzymamy staż, nie wymiar urlopu. Wymiar zawsze liczony funkcją, nigdy zapisywany w bazie, żeby próg 10 lat nie rozjechał się między rekordami
- `back-funkcja` `calculateLeaveEntitlement` — nie uwzględnia proporcji dla niepełnego etatu (art. 154 §2). Obsługa niepełnych etatów wymaga osobnego pola z wymiarem etatu i jest świadomie poza tą zmianą
- `ui-kolumna` `users-work-experience-column` — staż edytowalny tylko dla firm z `LEAVE_COMPANIES`; dla pozostałych obie kolumny zostają puste, bo moduł Urlopy ich nie dotyczy

## 2026-08-23 — feat(wbs): zatwierdzenie podpowiedzianej nazwy przepisuje ustawienia bliźniaka (v2026.08.23.899)

### architektura / API

- **`applyTwinDefaults` — nazwa zatwierdzona = ustawienia przepisane.** Gdy nazwa liścia (z podpowiedzi albo wpisana ręcznie) pokrywa się z pozycją już obecną w drzewie, węzeł dostaje jej typ, jednostkę, cenę jednostkową i narzut. Wypełniamy WYŁĄCZNIE pola puste — nic wpisanego ręcznie nie jest nadpisywane. Skopiowany typ pociąga te same skutki co wybór z listy: `work` zakłada liść Paliwo, `material`/`equipment` zakłada kartę produktową
- **`pickTwinDefaults` — wartość najczęstsza, pole po polu.** Przy kilku bliźniakach każde pole głosowane osobno, wartości puste (typ '', jednostka '', cena 0, narzut 0) nie biorą udziału. Jeden bliźniak z niedokończoną konfiguracją nie psuje wtedy podpowiedzi dla pozostałych
- **`twinFlash` — podświetlenie przepisanych komórek na 2 s.** Cena i typ nie mogą zmienić się bezgłośnie po wyjściu z pola nazwy

### słownik

- dodano `pickTwinDefaults` — ustawienia bliźniaka do przepisania, `wbsNameSuggest.js`
- dodano `applyTwinDefaults` — nałożenie ustawień na węzeł, `WBSHybridTable.jsx`
- dodano `twinFlash`, `twinFlashClass` — podświetlenie przepisanych pól, `WBSHybridTable.jsx`
- zmieniono `buildNameSuggestionPool` — wpis puli niesie teraz `twins[]` (typ, jednostka, cena, narzut każdego nosiciela nazwy)

### wytyczne

- `ui-funkcja` `applyTwinDefaults` — kopiuj tylko do pól pustych i NIGDY do `unitCost`/`margin` przy `offerLocked`. `unit === 'sztuki'` traktuj jako puste (wartość startowa nowego węzła), tak samo jak robi to podpowiadacz jednostki przy zmianie typu
- `ui-stan` `nameSuggestionPool` — memo przelicza się przy każdej zmianie drzewa, bo `items` dostaje nową tożsamość przy każdym znaku. Zmierzone 1,5 ms dla 2751 węzłów, więc świadomie bez dodatkowego debounce'u

## 2026-08-23 — fix(materialy): PATCH karty z producentem i modelem nie kończy się już 500 (v2026.08.23.898)

### architektura / API

- **`PATCH /material-requirements/:id` wywalał się 500**, gdy karta niosła producenta i model, a wymaganie nie miało jeszcze propozycji tej pary. Gałąź tworząca propozycję podawała `productName: pn ?? undefined`, a `ProductProposal.productName` jest w schemacie WYMAGANE — Prisma odbijała `Argument `productName` is missing` (`PrismaClientValidationError`). Front dostawał 500, propozycja nie powstawała, a ProductCard wracał wyzerowany. To ta sama pułapka co w `addManual` po stronie frontu (v897), tyle że na drugiej drodze zapisu — kartą, nie formularzem „Dodaj ręcznie"
- **`mat-req-proposal-name-fallback` — nazwa składa się sama**, tak jak `composeProposalName` na froncie: wpisana ręcznie → nazwa z upsertowanego `Material` dla pary producent+model → złożenie „PRODUCENT MODEL"

### słownik

- dodano `mat-req-proposal-name-fallback` — składanie nazwy handlowej nowej propozycji tworzonej z karty, `material-requirements.service.ts`

### wytyczne

- `schema-pole` `ProductProposal.productName` — pole jest wymagane, więc **żadna ścieżka tworząca propozycję nie ma prawa podać tu `undefined`**. Producent i model wystarczą do zapisu; nazwę handlową składa się z nich (front: `composeProposalName`, backend: `mat-req-proposal-name-fallback`). Wzorzec `x ?? undefined` na wymaganym polu Prismy to nie „pomiń pole", tylko błąd walidacji w runtime

## 2026-08-23 — fix(materialy): ręczna propozycja zapisuje się od producenta i modelu (v2026.08.23.897)

### architektura / API

- **`addManual` nie kończy się już cichym `return`** — `ProductProposal.productName` jest w schemacie WYMAGANE, więc bez nazwy handlowej propozycja nie ma prawa powstać, ale dotąd przycisk „Dodaj" po prostu nic nie robił i nic tego nie tłumaczyło. Naturalna droga wpisywania to producent → model (lista zawężona producentem) → zapis, a ona z założenia zostawia nazwę handlową pustą
- **`composeProposalName` — nazwa handlowa składa się sama**: najpierw nazwa z katalogu materiałów dla pary producent+model, w drugiej kolejności złożenie „PRODUCENT MODEL". Wpisana ręcznie ma pierwszeństwo. Logika wyodrębniona do `proposalName.js`, bez Reacta, żeby dała się odpalić w Node
- **`manualError` — komunikat pod formularzem** zamiast ciszy, gdy brakuje producenta
- **Migracja produkcyjna (AMP_5G):** 9 węzłów materiałowych bez własnej karty i bez tagu `req:` pożyczało kartę sąsiada przez fallback po NAZWIE w `WbsMaterialsPanel` — propozycja dodana przy jednej gałęzi pojawiała się przy wszystkich o tej samej nazwie. Każdy dostał własną kartę (nazwa, ilość i jednostka z węzła; cena, wymagania techniczne, produkt i dostawca z karty pożyczanej). Przeliczono też 5 kart-wzorców, żeby usamodzielniona gałąź nie liczyła się dwa razy: `cybant` 675→325, `zapinki do cybantów` 675→325, `mufa łącząca rhdp` 38→10, `mufa światłowodowa 48j` 2→1, `łączniki kątowe` 41→1. Po migracji sumy się domykają: `cybant` 795 w WBS i 795 na kartach
- **Test:** `test/test-proposal-name.mjs` — 9 sprawdzeń składania nazwy

### słownik

- dodano `compose-proposal-name` — `composeProposalName`, składanie nazwy handlowej propozycji, `proposalName.js`
- dodano `manual-proposal-name-fallback` — gałąź zapisu ręcznej propozycji bez nazwy handlowej, `WbsMaterialsPanel.jsx`
- dodano `manual-proposal-error` — `manualError`, komunikat pod formularzem ręcznej propozycji, `WbsMaterialsPanel.jsx`

### wytyczne

- `ui-formularz` — **nigdy nie kończ zapisu cichym `return`.** Brak wymaganego pola ma dać komunikat przy formularzu; martwy przycisk jest nie do zdiagnozowania z zewnątrz i wygląda jak awaria backendu
- `ui-panel` `WbsMaterialsPanel` — dopasowanie węzeł↔karta ma trzeci stopień: **po NAZWIE**. Węzeł bez własnej karty pokazuje wtedy kartę sąsiada i edycja na jednym widać na wszystkich. Każdy węzeł materiałowy musi mieć własną kartę, inaczej fallback skleja pozycje o tej samej nazwie

## 2026-08-22 — fix(wbs): karta zbiorcza liczy się z rzeczywistych ilości gałęzi (v2026.08.22.896)

### architektura / API

- **`syncMaterialsFromWbsNode` szuka KAŻDEJ karty wymieniającej ten węzeł**, nie tylko tej posiadanej przez niego przez relację 1:1. Karta może obejmować kilka gałęzi WBS (`wbsNodeAllocations`), a właścicielem jest tylko jedna z nich — dwie dziury z tego wynikające, obie widoczne w AMP_5G: edycja gałęzi WTÓRNEJ nie ruszała karty w ogóle (`updateMany({ where: { wbsNodeId } })` trafia wyłącznie w kartę właściciela, a tabela `WbsNodeMaterial` jest dla większości pozycji pusta), a edycja WŁAŚCICIELA nadpisywała sumę ilością jednej gałęzi — karta `cybant` pokazywała 325 przy mapie `{…:1, …:350}`, gałąź 350 wypadła z zakupów
- **Suma liczona z RZECZYWISTYCH ilości węzłów z mapy, nie z wartości w mapie** — nieaktualne wpisy same się goją
- **Gałąź mająca WŁASNĄ kartę nie jest doliczana** — jej ilość jest już policzona po tamtej stronie. Bez tego `Przełącznica 48j` doliczałaby `Przełącznicę SC/PC` i rosłaby z 1 na 3, dając 9 sztuk w Materiałach przy 7 w WBS
- **Trzy bezpieczniki:** właściciel zostaje w sumie nawet gdy mapa go nie wymienia; wpis na nieistniejący węzeł zachowuje dotychczasową wartość (usunięcie obniżyłoby ilość zakupową po cichu, przy okazji niepowiązanej edycji); karta bez właściciela, której wszystkie gałęzie mają własne karty, zostaje NIETKNIĘTA — bez tego 12 pozycji w CMC spadłoby do zera
- **Test:** `test/sync-materials-from-wbs-node.spec.ts` — 9 sprawdzeń na atrapie prisma, w tym obie regresje i wszystkie trzy bezpieczniki

### wytyczne

- `back-funkcja` `syncMaterialsFromWbsNode` — zmiana ilości na węźle dotyka KAŻDEJ karty, która ten węzeł wymienia. Relacja 1:1 `wbsNodeId` wskazuje tylko właściciela; gałąź wtórna nie ma własnej karty i nie da się jej znaleźć po tej relacji
- `schema-pole` `MaterialRequirement.wbsNodeAllocations` — wpis na węzeł, który MA własną kartę, jest śladem po nieaktualnym powiązaniu (najczęściej po kopiuj/wklej gałęzi). Nie wliczaj go — to podwójne liczenie w zakupach

## 2026-08-22 — feat(wbs): autouzupełnianie nazwy liścia z nazw już użytych w drzewie (v2026.08.22.895)

### architektura / API

- **`WbsNameAutocomplete` — kolumna Nazwa podpowiada jak Excel.** Po wpisaniu ≥3 znaków, które są prefiksem nazwy istniejącej już w tym samym drzewie WBS, pole dopisuje resztę nazwy i ZAZNACZA dopisany ogon. Dalsze pisanie nadpisuje zaznaczenie, Backspace/Delete je kasuje, Escape wraca do wpisanego prefiksu, a Enter / Tab / strzałka w prawo / wyjście z pola zatwierdzają. Podpowiedź działa tylko przy dopisywaniu na końcu tekstu — edycja w środku istniejącej nazwy jest nietknięta
- **`wbsNameSuggest.js` — czysta logika dopasowania, bez Reacta.** Rozdzielona od komponentu, żeby dała się odpalić w Node; `test/test-name-autocomplete.mjs` sprawdza ją na 855 prawdziwych nazwach z bazy dev (185 unikalnych)
- **`AutoResizeTextarea` przyjmuje `inputRef`** — dostęp do elementu DOM dla `setSelectionRange`. Zwykłe `ref` nie przechodzi przez `{...rest}` komponentu funkcyjnego

### słownik

- dodano `WbsNameAutocomplete` — pole nazwy węzła WBS z podpowiedzią, `WbsNameAutocomplete.jsx`, `@anchor wbs-name-autocomplete`
- dodano `buildNameSuggestionPool` — pula nazw z drzewa, posortowana wg częstości użycia, `wbsNameSuggest.js`
- dodano `findNameSuggestion` — pierwsza nazwa z puli zaczynająca się od prefiksu, `wbsNameSuggest.js`
- dodano `normalizeNameKey` — klucz porównania nazw (wielkość liter + spacje), `wbsNameSuggest.js`
- dodano `MIN_PREFIX` — próg 3 znaków, poniżej którego nie podpowiadamy, `wbsNameSuggest.js`
- dodano `nameSuggestionPool` — memo puli w `WBSHybridTable.jsx`

### wytyczne

- `ui-funkcja` `findNameSuggestion` — dopasowanie jest DOSŁOWNYM prefiksem (różni się tylko wielkością liter i spacjami). Świadomie bez fuzzy: podpowiedź wstawiana automatycznie w pole musi być pewna. Dopasowanie rozmyte to osobny krok, z pytaniem do użytkownika, nie z cichym wstawieniem
- `ui-input` `WbsNameAutocomplete` — zaznaczenie ogona nakładaj OD RAZU na DOM w `onChange`, nie tylko w `useLayoutEffect`. Gdy podpowiedź równa się dotychczasowej wartości pola, React nie przerysowuje (ten sam stan), efekt nie odpala i ogon zostaje niezaznaczony
- `ui-stan` `nameSuggestionPool` — licz w `useMemo` po `items`, nigdy przy każdym znaku: drzewa mają 2–3 tys. węzłów

## 2026-08-22 — fix(materialy): cichy błąd zapisu produktu katalogowego zostawia ślad (v2026.08.22.894)

### architektura / API

- **`material.update` w gałęzi katalogowej `update()` loguje błąd zamiast go połykać** — `.catch(() => {})` zamienione na `.catch(e => logger.warn(...))`. Zapis pozycji nadal nie wywraca się przez błąd pól katalogowych, ale przestaje milczeć. To ta sama klasa błędu, która przez pół roku utrzymywała martwe `syncAllocationsToRelational` i przekierowała zapis ilości w złą gałąź

### schema.prisma

- opisano `MaterialRequirement.wbsNodeIds` i `wbsNodeAllocations` — zdjęta myląca adnotacja `@deprecated`. Migracja do `WbsNodeMaterial` nigdy nie została dokończona, oba pola są żywe i czytane; `wbsNodeAllocations` jest źródłem prawdy dla rozbicia pozycji na gałęzie
- opisano `WbsNodeMaterial.materialId` — trzyma `materials.id`, NIE id `MaterialRequirement`. Bez tego rozróżnienia dwa miejsca w `material-requirements` pytały złą przestrzeń id: zapytania zwracały 0 wierszy, zapisy leciały na klucz obcy pod pustym `.catch`

### wytyczne

- `schema-pole` `MaterialRequirement.wbsNodeAllocations` — pole opisuje ROZBICIE pozycji na gałęzie WBS. Ilość wymagania to SUMA tej mapy, każdy węzeł trzyma swój udział, a właścicielem przez relację 1:1 jest tylko jeden z nich. **Brak własnej karty na gałęzi wtórnej NIE jest błędem** i nie należy jej tam zakładać
- `back-serwis` — `.catch(() => {})` przy zapisie do bazy jest zakazane. Gdy błąd nie ma wywracać operacji, łap go do `logger.warn` z id rekordu. Ciche pomijanie zapisów ukryło w tym projekcie dwie niedokończone migracje

## 2026-08-22 — Eksport tabel oferty: czytelność arkuszy Plan działania / Oferta / Q&A (v2026.08.22.891)

### architektura / API
- `ui-funkcja` `buildMarkdownSheet` (UnifiedWbsPanel) — wiersze tekstowe (nagłówki, listy, akapity) nie dostają już jawnej wysokości; przy `wrapText` Excel auto-dopasowuje wysokość do zawiniętej treści.
- linia zakończona dwukropkiem („Konwektory RRH Installation:") jest pogrubiana jako etykieta pozycji, komentarz pod nią zostaje zwykłą czcionką; nagłówki `####`–`######` traktowane jak `###` zamiast wpadać do akapitu.
- pusty wiersz separujący pozycje ma normalną wysokość (wcześniej `height = 4`, co dawało zawężone paski), a ciąg pustych linii Markdown zwija się do jednego wiersza.
- nowy parametr `opts.skipBlankRows` — arkusz „Oferta" generowany bez pustych wierszy, „Plan działania" z nimi.
- arkusz „Q&A" — wiersze bez jawnej wysokości, Excel dopasowuje ją do najdłuższej z kolumn (ścieżka / pytanie / odpowiedź) zamiast liczyć tylko z odpowiedzi.

### wytyczne
- `ui-funkcja` `buildMarkdownSheet` — dla komórek z `wrapText` nie ustawiać `row.height`; jawna wysokość ucina zawinięty tekst.

## 2026-08-22 — Arkusz „Zakupy": cena ofertowa i porównanie z ceną zakupu (v2026.08.22.885)

### architektura / API
- `ui-kolumna` arkusz „Zakupy" — dodano `Cena ofertowa` (`planUnitOf`: karta produktowa, a dla liści bez karty `WbsNode.unitCost`), `Δ jedn.` (`zakup − oferta`), `Δ %` (`Δ jedn. ÷ cena ofertowa`) i `Δ wartość` (`ilość × Δ jedn.`); kolumnę `Koszt jedn.` przemianowano na `Cena zakupu`, `Wartość` na `Wartość zakupu`. Wszystkie porównania to żywe formuły, stopka sumuje wartość zakupu i Δ wartość.
- wiersz bez ceny ofertowej zostawia komórki porównania puste i nie wchodzi do sumy Δ.

### słownik
- dodano `realization-export-purchase-vs-offer` — kolumny porównania ceny ofertowej z ceną zakupu w arkuszu Zakupy, RealizationTab.jsx

## 2026-08-22 — Eksport Realizacji: arkusz „Zakupy" z kolumną wymagania (v2026.08.22.884)

### architektura / API
- `ui-funkcja` `exportExcel` (RealizationTab) — dodano trzeci arkusz „Zakupy": jeden wiersz na wpis `LeafActual`, wyłącznie dla liści kupowanych (materiał, sprzęt, nocleg, paliwo — praca i usługa to wykonanie). Kolumny: Wymaganie, Przedmiot projektu, Pozycja, Typ, Data zakupu, Producent, Model, Kod EAN, Dostawca, Dokument, Ilość, Jedn., Koszt jedn., Wartość (formuła `ilość × koszt jedn.`), Kupujący, Komentarz; stopka z SUM.
- pierwsza kolumna „Wymaganie" niesie `MaterialRequirement.name` dopasowane do liścia przez `buildCardMap`; liść bez karty produktowej dostaje „—".

### słownik
- dodano `realization-export-purchases` — arkusz „Zakupy" w eksporcie Excel zakładki Realizacja, RealizationTab.jsx

### wytyczne
- `ui-funkcja` `exportExcel` — arkusz „Zakupy" rozbija wpisy, arkusz „Realizacja" je agreguje do pozycji; przy zmianie kolumn wpisu aktualizować oba.

## 2026-08-22 — feat(excel): Podsumowanie per główne gałęzie w analizie projektu (v2026.08.22.883)

### układ eksportu

- **Arkusz `Podsumowanie` — nowa tabela „Podsumowanie per główne gałęzie"** (między tabelą per typ a tabelą per osoba odpowiedzialna). Kolumny identyczne z tabelą per typ: `Główna gałąź` / `Koszt` / `Przychód` / `Zysk` / `Marża %`. Jeden wiersz na przedmiot (węzeł depth=0, kolumna `Zakres` w arkuszu `Budżet`), sortowanie malejąco po koszcie, wiersz `Razem` na `SUBTOTAL(9,…)`.
- **Wartości liczone formułami z arkusza `Budżet`, nie stałymi z aplikacji** — `Koszt`/`Przychód` = `SUMIF` po kolumnie `Zakres`, pozycje bez zakresu (`(puste)`) przez `SUMPRODUCT((TRIM(zakres)="")*…)`; `Zysk`/`Marża %` = formuły z sąsiednich komórek.

### architektura / API

- **`appendBudgetSheet` — `ref.cols` zwraca dodatkowo `subjectName`** (litera kolumny `Zakres`), żeby `Podsumowanie` mogło adresować ją w `SUMIF`/`SUMPRODUCT`.

## 2026-08-22 — feat(excel): Podsumowanie liczone formułami z arkusza Budżet + sumy na górze (v2026.08.22.882)

### architektura / API

- **Eksport „Analiza projektu do Excel" — arkusz `Podsumowanie` nie zawiera już stałych liczb z aplikacji.** Wszystkie kwoty są formułami czytającymi arkusz `Budżet`: koszt całkowity i przychód przed rabatami = `SUM` po zakresie pozycji, tabele „per typ" i „per osoba odpowiedzialna" = `SUMIF` po kolumnach `Typ` / `Osoba odpowiedzialna`, „Liczba dni pracy" = `SUMPRODUCT` po typie `Praca` i jednostce dniowej. Edycja pozycji w arkuszu `Budżet` przelicza całe podsumowanie w pliku, bez ponownego eksportu z aplikacji.
- **Wiersze bez etykiety (`—` w typie, `(puste)` w osobie odpowiedzialnej) liczone przez `SUMPRODUCT((TRIM(zakres)="")*…)`** — `SUMIF` nie dopasowuje pustych komórek.
- **Rabat całościowy ma jedno źródło prawdy.** `Budżet!B1` jest formułą `='Podsumowanie'!$B$7`, a `Budżet!E1` = `MAX(0, Razem cena ofertowa − rabat)`. Zmiana rabatu procentowego/kwotowego w `Podsumowanie!B5`/`B6` przelicza oba arkusze.
- **`appendBudgetSheet(workbook, opts)`** — nowy parametr `opts.discountRef` (adres komórki z rabatem całościowym; bez niego rabat zapisywany jako stała) oraz nowe pole `ref` w zwracanym obiekcie: geometria arkusza (litery kolumn, pierwszy/ostatni wiersz danych, wiersz sum) do budowania formuł w innych zakładkach.

### układ eksportu

- **Arkusz `Budżet` — wiersz „Razem" przeniesiony z dołu tabeli na górę.** Nowy układ: wiersz 1 = rabat całościowy, wiersz 2 = „Razem" (`SUBTOTAL(9,…)` po zakresie danych, respektuje autofiltr), wiersz 3 = nagłówek, dane od wiersza 4. Zamrożony podział przesunięty na 3 wiersze, autofiltr od wiersza 3.

### wytyczne

- `ui-funkcja` `appendBudgetSheet` — układ wierszy arkusza `Budżet` (1 rabat / 2 Razem / 3 nagłówek / 4+ dane) jest kontraktem dla formuł w `Podsumowaniu`; przy zmianie układu aktualizuj stałe `DISCOUNT_ROW`/`TOTALS_ROW`/`HEADER_ROW`/`FIRST_DATA_ROW` i zwracane `ref`, nigdy nie wpisuj numerów wierszy na sztywno w innych zakładkach.
- `ui-funkcja` `appendBudgetSheet` — po zmianie układu wierszy re-import budżetu wymaga wskazania wiersza nagłówka **3** (a nie 2) w oknie importu; pole jest wybierane ręcznie przez użytkownika.
- `Podsumowanie` — sumy celowo używają `SUM` (cały projekt), a nie `SUBTOTAL`; autofiltr w arkuszu `Budżet` nie zmienia podsumowania.

## 2026-08-22 — fix(budzet): rzeczywiste = zakupy, ukryte bez baseline + sumy zafiltrowane (v2026.08.22.881)

### architektura / API

- **`GET /material-requirements/node/:nodeId/budget-sums` zwraca `purchaseDelta` i `purchasedCount`** — `purchaseDelta` to Σ (cena zakupu − cena ofertowa) × ilość, liczona WYŁĄCZNIE po pozycjach z propozycją `isPurchase`. Front dolicza tę różnicę do kosztu ofertowego z WBS zamiast podmieniać całą podstawę kosztu materiałów na `sumZakup`
- **Kafle KPI „Rzeczywiste" liczą teraz zakupy, nie drugi wariant oferty** — poprzednia formuła brała koszt materiałów z `MaterialRequirement × ProductProposal`, a ofertowy z `WbsNode.unitCost × quantity`. Dwa różne źródła dawały rozjazd nawet przy ZEROWEJ liczbie zakupów: na produkcji AMP_5G (`d1bb2395…`, wersja „pierwszy", 0 propozycji `isPurchase`) kafel Koszt pokazywał 16 377 PLN różnicy z trzech powodów — 76 ze 131 wymagań bez propozycji `isOffer` spadało na `budgetedPriceNetto` (8 679 PLN), `budgetSums` ignorował `wbsNodeAllocations` i liczył pełne `r.quantity` (5 804 PLN), a 4 wiersze WBS typu material/equipment nie miały w ogóle powiązanego wymagania (1 895 PLN). Teraz brak zakupów ⇒ rzeczywiste == oferta
- **Wiersz „Rzeczywiste" znika przed akceptacją baseline** — backend zwracał `accepted` od początku, ale front nigdy go nie czytał. Bez `ProcessNode.acceptedVersionId` nie ma czego porównywać, więc cztery kafle (koszt/przychód/zysk/marża) pokazują sam wiersz „Oferta"
- **Nowa stopka tabeli Budżet „Wartość zafiltrowana"** — przyklejona do dołu, sumuje ilość, koszt całkowity i cenę ofertową z wierszy widocznych po filtrach kolumnowych, plus licznik `N z M poz.`. Bez filtrów pokrywa się z kaflem KPI „Oferta"
- **Test:** `test/budget-kpi-harness.html` — 21 sprawdzeń na żywym komponencie w dev serwerze (mock `budget-sums`): brak baseline ⇒ jeden wiersz, baseline + zero zakupów ⇒ rzeczywiste == oferta co do grosza, `purchaseDelta` przenosi się 1:1 na kafel, stopka ma tyle komórek co nagłówek (13), filtr dokłada trzeci wiersz kursywą 8px/12px wobec 10px/14px i znika po wyczyszczeniu
- **Trzeci wiersz „Zafiltrowane" w czterech kaflach KPI** (koszt / przychód / zysk / marża) — kursywa, czcionka o 2px mniejsza od reszty kafla (etykieta 8px zamiast 10px, wartość 12px zamiast 14px). Pokazuje się tylko przy aktywnym filtrze kolumnowym; bez filtrów powielałby wiersz „Oferta". Liczony tą samą funkcją `calcSummary` co „Oferta", więc po wyczyszczeniu filtrów obie liczby zgadzają się co do grosza. Kafle pokazują przychód PO rabacie globalnym, stopka tabeli — sumę kolumny „Cena ofert." przed rabatem, bo stopka musi się zgadzać z tym, co widać w wierszach

### słownik

- dodano `budget-show-real` — warunek widoczności wiersza „Rzeczywiste" w kaflach KPI, `BudgetTable.jsx`
- dodano `budget-filtered-sums` — sumy ilości/kosztu/ceny z wierszy po filtrach, `BudgetTable.jsx`
- dodano `budget-filtered-footer` — stopka `<tfoot>` „Wartość zafiltrowana", `BudgetTable.jsx`

### wytyczne

- `ui-sekcja` `budget-kpi-tiles` — wiersz „Rzeczywiste" ZAWSZE liczy się jako korekta wartości ofertowej o realne zakupy, nigdy jako niezależna suma z drugiego źródła. Ofertę i rzeczywiste wolno zestawiać tylko wtedy, gdy obie liczby wychodzą z tej samej podstawy — inaczej kafel pokazuje różnicę w jakości danych, nie w pieniądzach
- `back-funkcja` `budgetSums` — `sumWycena`/`sumZakup` nie respektują `wbsNodeAllocations` (biorą pełne `MaterialRequirement.quantity`), więc nie nadają się do zestawiania z sumami WBS. Do porównań z budżetem używaj `purchaseDelta`

## 2026-08-22 — fix(materialy): cena katalogowa produktu tylko z modulu Materialy (v2026.08.22.879)

### architektura / API

- **`PATCH /material-requirements/:id` nie zapisuje już `Material.priceNetto`** — cena wpisana w karcie pozycji jest ceną TEJ pozycji (leci na `budgetedPriceNetto`), a nie ceną katalogową produktu wspólną dla całej firmy. Zapis szedł z trzech miejsc w `update()`: aktualizacji istniejącego wpisu katalogu i tworzenia nowego w gałęzi „producent + model", oraz z `matPatch` w gałęzi forwardowania pól katalogowych. Edycja ceny w jednym projekcie przestawiała cenę produktu widzianą przez wszystkie pozostałe
- **Skutek dla QuickQuote:** `addStockItems` czyta `Material.priceNetto` przy wycenie z magazynu. Materiały, które ceny nie mają ustawionej świadomie przez moduł Materiały, będą pomijane z powodem `brak ceny katalogowej materiału` — pozycja trafia na listę `skipped`, nie do wyceny po fałszywej cenie
- **`selectProposal` też nie zasiewa katalogu ceną** — akceptacja propozycji tworzyła NOWY wpis `materials` z ceną tej jednej oferty. Nie nadpisywała istniejącej, więc nie fałszowała cudzych projektów, ale ponieważ produkty wchodzą do katalogu głównie przez pracę na projektach, tą drogą powstawała większość cen katalogowych. Na produkcji 47 ze 106 wycenionych materiałów ma cenę co do grosza równą propozycji ze swojej pozycji. Wpis rodzi się teraz bez ceny — tak samo jak przy `assignOfferPosition` i upsercie z ekstrakcji AI, które nigdy jej nie zapisywały
- **Katalog zachowuje własną drogę zapisu** — `materials-create` / `materials-update` w module Materiały. Bez zmian: propozycja produktowa nadal dostaje cenę z karty (`mat-req-sync-offer-proposal-price`), bo to nośnik ceny dla splitu Wycena/Zakup
- **Test:** `test/catalog-price-guard.spec.ts` — 9 sprawdzeń na atrapie prisma: obie gałęzie katalogowe `update()`, pozycja bez materiału, `budgetedPriceNetto`, propozycja oraz `selectProposal` (nowy wpis bez ceny, istniejący nietknięty, cena nadal na pozycji)

### słownik

- dodano `mat-req-catalog-price-guard` — granica między ceną pozycji a ceną katalogową produktu, `material-requirements.service.ts`

### wytyczne

- `schema-pole` `Material.priceNetto` — to cena katalogowa produktu dla CAŁEJ firmy, jedyna droga zapisu prowadzi przez moduł Materiały. Żaden przepływ projektowy (karta pozycji, wybór propozycji, przypisanie pozycji z oferty) nie ma prawa jej stemplować — cena projektu mieszka w `MaterialRequirement.budgetedPriceNetto`, cena oferty w `ProductProposal.priceNetto`
- `back-funkcja` uruchamianie testów backendu: `cd apps/backend && npx jest --roots "<abs>/test"`. `ts-jest` leży w `apps/backend/node_modules`, więc podmiana `--rootDir` na korzeń repo psuje rozwiązywanie transformera — wskazuj katalog testów przez `--roots`

## 2026-08-22 — docs(wbs): karty dla węzłów bez własnej + wytyczne do dalszej pracy

### architektura / API

- **Migracja produkcyjna:** 21 kart „niczyich" (`wbsNodeId IS NULL`) podpiętych do węzłów, które i tak z nich korzystały, oraz 15 nowych kart dla węzłów żyjących na cudzej. Nazwa, ilość i jednostka z węzła; typ, cena budżetowa, wymagania techniczne, produkt katalogowy i dostawca skopiowane z karty, na której węzeł dotąd żył. Propozycje produktowe NIE kopiowane — powielenie ofert dublowałoby pozycje po stronie zakupowej. Węzły typu `group` pominięte
- **`docs/PLAN-wbs-karty-i-alokacje.md`** — dokument przekazania: zasady pracy z bazą produkcyjną, stan wdrożenia, otwarte punkty per projekt, model danych (dwa łącza węzeł↔karta, alokacje wielogałęziowe, trzy różne ceny) i błędy sesji do niepowtarzania

### wytyczne

- `schema-pole` `ProjectVersion.isActive` — **bieżącą wersję projektu wyznacza `isActive`, NIGDY `createdAt DESC`.** Projekt trzyma kilka wersji WBS w tych samych tabelach, rozróżnianych `versionId`, a aplikacja pokazuje tę z flagą. W tej sesji wybór po dacie skierował 66 zmian tagów, 2 nowe karty i 1 podpięcie do wersji testowych (RPWIK-Tychy `trzeci testowy`, WZE Zielonki `trzecia versja szafy ZPAS`). Objaw: użytkownik nie widzi u siebie pozycji, o których raportuje asystent
- `schema-relacja` `MaterialRequirement.wbsNodeId` — jest `@unique`, więc podpięcie karty z jednej wersji do węzła z innej ZABIERA kartę wersji, w której użytkownik pracuje. Każde zapytanie łączące karty z węzłami musi trzymać się jednej wersji
- W raportach cytuj nazwy z bazy dosłownie — bez upiększania i bez uzupełniania uciętych końcówek. Nazwy w tym projekcie bywają ucięte, z podwójnymi spacjami i wariantami; opakowuj je w `'[' || name || ']'`

## 2026-08-22 — fix(wbs): wklejony liść dostaje własną kartę produktową (v2026.08.22.878)

### architektura / API

- **Klonowanie węzła nie kopiuje już tagów `req:` ani `auto-requirement`** — `deepCloneNodeWithMappings` robił `{ ...n, id: newId }`, więc tag ze wskaźnikiem na kartę ŹRÓDŁA jechał ze spreadem. Wklejony liść edytował kartę oryginału: wymagania techniczne, status i dostawca lądowały na pozycji, z której kopiowano. Nowy helper `isTagDroppedOnClone` odcina oba tagi przy klonowaniu
- **`clone-for-wbs` dopisuje węzłowi tag jego WŁASNEJ karty** — nowa metoda `retagWbsNodeToRequirement`, odpowiednik kroku 9b z wersjonowania (`versioning.service.ts` remapuje `req:` przy klonowaniu wersji; kopiuj/wklej tego kroku nie miało). Wskaźnik jest poprawny niezależnie od tego, którą drogą klon powstał
- **`clone-for-wbs` kopiuje propozycje produktowe razem z kartą** — nowa metoda `cloneProposalsForRequirement`. Dotąd klon dostawał kartę z ceną budżetową, ale bez propozycji `isOffer`, która tę cenę niesie: pozycja wyglądała na wycenioną w tabeli i pustą w widoku Wycena/Zakup. Na produkcji 135 klonów, źródło miało oferty w 35 przypadkach, klon w 5
- **`handlePasteCloned` kasuje debounce zapisu drzewa po `clone-for-wbs`** — serwer dopisuje wtedy tagi, których lokalne drzewo jeszcze nie zna, więc zapis z debounce'u cofnąłby jego robotę
- **Migracja produkcyjna:** 209 węzłów w najnowszych wersjach projektów przepiętych na własne karty. Zakres: wyłącznie tagi — żadnej ilości, ceny ani treści karty. Wersje archiwalne nietknięte (zamrożony zapis). Węzeł BEZ własnej karty, którego tag wskazuje żywą kartę innego węzła, zostawiony świadomie — zdjęcie tagu odebrałoby mu jedyną kartę, jaką widzi (37 przypadków)
- **Test:** `test/clone-for-wbs.spec.ts` — 9 sprawdzeń obu nowych metod na atrapie prisma

### słownik

- dodano `clone-dropped-tags` — `isTagDroppedOnClone`, tagi odcinane przy klonowaniu węzła, `WBSHybridTable.jsx`
- dodano `deep-clone-node-with-mappings` — `deepCloneNodeWithMappings`, klon gałęzi z mapowaniem id, `WBSHybridTable.jsx`
- dodano `mat-req-clone-proposals` — `cloneProposalsForRequirement`, propozycje jadą z klonowaną kartą, `material-requirements.service.ts`
- dodano `mat-req-retag-wbs-node` — `retagWbsNodeToRequirement`, węzeł dostaje tag własnej karty, `material-requirements.service.ts`

### wytyczne

- `ui-funkcja` `deepCloneNodeWithMappings` — **tag jest WSKAŹNIKIEM, nie wartością.** Kopiowanie węzła przez spread przenosi wskaźniki tak samo jak wartości, więc każde nowe pole typu `req:<id>` w `tags` trzeba świadomie odciąć albo przemapować. Wzorzec: `versioning.service.ts` krok 9b
- `back-endpoint` `POST /material-requirements/clone-for-wbs` — kopia pozycji ma być 1:1 w momencie wklejenia i w pełni niezależna PO nim. Wspólny może zostać produkt katalogowy (`Material`), nigdy pola karty ani propozycje

## 2026-08-22 — ops(backup): dzienny zrzut bazy, procedura odtworzenia i kopia lokalna

### architektura / API

- **`backup-db.sh` — dzienny zrzut produkcyjnej bazy z crona `deploy` (02:30 UTC)**, retencja 30 dziennych + 12 miesięcznych (twardy link, więc miesięczny nie zajmuje miejsca drugi raz). Zrzut pisany do `.part` i dopiero kompletny dostaje docelową nazwę; przed przyjęciem sprawdzany na rozmiar i `gzip -t`. `flock` przeciw nakładaniu się przebiegów. Do tej pory produkcja nie miała ŻADNEGO backupu automatycznego — najnowszy zrzut na serwerze był z 11 czerwca
- **`restore-db.sh` — odtworzenie bazy ze zrzutu bez ładowania go wprost na produkcję.** Zrzut niesie `DROP`-y, więc przerwane ładowanie zostawiłoby produkcję w gruzach bez drogi powrotnej. Skrypt ładuje do bazy obok, porównuje liczby wierszy w tabelach kontrolnych i dopiero sprawną bazę podmienia przez `ALTER DATABASE ... RENAME`. Stara baza zostaje jako `erp_db_przed_odtworzeniem_<ts>` do ręcznego skasowania. Tryb domyślny to PRÓBA — przełącza dopiero `--zapis`
- **`pull-backup.ps1` — kopia zrzutów na komputer lokalny**, z weryfikacją SHA256 względem sumy po stronie serwera i pobieraniem do `.part`. Zrzuty na serwerze leżą na tym samym dysku co baza, więc chronią przed złym zapisem, ale nie przed utratą maszyny
- **`DEPLOY.md` — sekcje ④ (kopie zapasowe) i ⑤ (odtworzenie)** z pełnym runbookiem i komendą odtworzenia wpisu crontaba przy stawianiu serwera od zera

### słownik

- dodano `backup-db-script` — `backup-db.sh`, dzienny zrzut bazy, korzeń repo
- dodano `restore-db-script` — `restore-db.sh`, odtworzenie bazy ze zrzutu, korzeń repo
- dodano `pull-backup-script` — `pull-backup.ps1`, kopia zrzutów na komputer lokalny, korzeń repo

### wytyczne

- `back-skrypt` `backup-db.sh` — cron woła go przez `bash`, nie wprost. Bit wykonywalności ginie przy `git reset --hard` na maszynach z `core.filemode=false`, a cicho niedziałający backup jest gorszy niż jego brak
- **Zapis wprost do produkcyjnej bazy = najpierw zrzut.** Transakcja i próba na sucho nie zastępują punktu przywracania — pokazała to migracja ilości z v877, puszczona bez świeżego backupu
- **Zrzut niesprawdzony to zrzut, którego nie ma** — procedurę odtworzenia ćwicz w trybie próby, nie przy pierwszej awarii
- Pliki PowerShell (`.ps1`) pisz WYŁĄCZNIE w ASCII. PowerShell 5.1 czyta plik bez BOM jako Windows-1252, więc `—` (`E2 80 94`) rozpada się na `â€"`, gdzie bajt `94` to typograficzny cudzysłów domykający string w połowie linii. Skrypt psuje się cicho, w miejscu niezwiązanym z błędem

## 2026-08-22 — fix(wbs): ilość na wierszu WBS nie rośnie o cudzą alokację (v2026.08.22.877)

### architektura / API

- **`PATCH /material-requirements/:id` nigdy nie wpisuje `dto.quantity` wprost na węzeł WBS** — `MaterialRequirement.quantity` to SUMA wszystkich gałęzi, na które pozycja jest rozbita, a węzeł ma dostać wyłącznie swój udział. Nowy prywatny guard `nodeShareFromDto` czyta udział z mapy `wbsNodeAllocations` przysłanej w tym samym PATCH-u; gdy mapy nie ma — ilość dotyczy tego jednego węzła; gdy mapa jest, ale bez tego węzła — węzeł zostaje nietknięty. Bez tego wpisane 450 wracało do tabeli jako 451, bo w mapie wisiał obcy wpis o wartości 1
- **Wybór gałęzi „ile alokacji" idzie po `req.materialId`, nie po id wymagania** — kolumna `WbsNodeMaterial.materialId` wskazuje `materials.id` (migracja `ce75dbe`), więc zapytanie po id wymagania zwracało zawsze 0 wierszy i KAŻDY zapis ilości wpadał w gałąź „bez alokacji", niezależnie od faktycznego rozbicia na gałęzie
- **`syncMaterialsFromWbsNode` faktycznie dowozi ilość do wymagania rozbitego na gałęzie** — `materialRequirement.update({ where: { id: materialId } })` (id materiału w polu id wymagania) nie trafiało w żaden wiersz, a `.catch(() => {})` połykał `P2025`; teraz `updateMany({ where: { materialId } })`
- **Frontend przestał zapisywać ilość drugą, przeciwną drogą** — `syncMaterialRequirementsFromWbsQuantity` obsługuje już wyłącznie DOPIĘCIE wymagania-sieroty (bez relacji 1:1 `wbsNodeId`) i wysyła ilość wprost, nigdy sumy. Wymaganie spięte z tym węzłem dostaje ilość kaskadą po `PATCH /wbs-nodes/:id/budget`; wymaganie spięte z innym węzłem zostaje nietknięte, żeby nie ukraść go sąsiadowi (klon wiersza kopiuje tag `req:`)
- **Dual-write `syncAllocationsToRelational` zdjęty z obu wywołań** — oba podawały id wymagania do kolumny trzymającej `materials.id`, więc `create` leciał na klucz obcy pod `.catch(() => {})`. Funkcja zostaje jako referencja z opisem warunków powrotu
- **Test:** `test/node-share-from-dto.spec.ts` — 7 sprawdzeń guardu, w tym regresja AMP5G (mapa `{obcy: 1, ten: 450}` + `quantity 451` → na węzeł idzie 450)

### słownik

- dodano `mat-req-node-share-from-dto` — `nodeShareFromDto`, udział pojedynczego węzła w ilości wymagania, `material-requirements.service.ts`
- dodano `sync-material-requirements-from-wbs-quantity` — `syncMaterialRequirementsFromWbsQuantity`, dopięcie wymagania-sieroty do węzła WBS, `UnifiedWbsPanel.jsx`

### wytyczne

- `schema-pole` `MaterialRequirement.wbsNodeAllocations` — pole jest `@deprecated` i NIE jest wiarygodne: potrafi trzymać wpisy węzłów, które dawno mają własną ilość. Nie licz z niego sum, które trafią na `WbsNode.quantity`
- `back-funkcja` `nodeShareFromDto` — jedyna droga zamiany ilości z PATCH-a wymagania na wartość dla węzła WBS. Nowy zapis na `WbsNode.quantity` z poziomu `material-requirements` MUSI przejść przez ten guard
- `schema-pole` `WbsNodeMaterial.materialId` — trzyma `materials.id`, NIE id wymagania. Każde zapytanie do tej tabeli z poziomu `material-requirements` idzie przez `req.materialId`
- `back-serwis` — nie owijaj zapisów w `.catch(() => {})`. Trzy ciche połykacze utrzymały niedokończoną migrację `ce75dbe` przy życiu przez pół roku i to one przekierowały zapis ilości w złą gałąź

## 2026-08-20 — feat(realizacja): pola tekstowe w wierszu zakupu rosną razem z treścią (v2026.08.20.876)

### architektura / API

- **Pola TEKSTOWE wpisu realizacji renderują się jako `AutoResizeTextarea`, nie `input`** — komentarz, producent, model, EAN, numer dokumentu i zakres rosną do wysokości treści, więc cały wpis widać naraz. Kolumny są wąskie, a jednolinijkowy `input` chował nadmiar za krawędzią: żeby przeczytać własny komentarz, trzeba było przewijać tekst kursorem wewnątrz pola. Dotyczy obu miejsc: wiersza zapisanego wpisu (`RealizationEntryLine`) i formularza nowego zakupu (`RealizationEntryForm`)
- **Jednolinijkowe zostają wyłącznie pola o z góry znanej długości** — data i liczby (ilość, koszt jedn.). Decyduje o tym jedna funkcja `growsWithText`, więc nowe pole wpisu jest domyślnie rosnące, a wyjątek trzeba dopisać świadomie
- **Enter dalej idzie do następnego okna wiersza, nie łamie linii** — `onKey` robi `preventDefault`, więc zamiana `input` na `textarea` nie zmienia trasy klawiatury. Tekst zawija się sam i tak rośnie pole
- **`AutoResizeTextarea` składa `onFocus` wołającego z własnym przeliczeniem wysokości** — dotąd `{...rest}` szedł na końcu i po cichu podmieniał handler, więc pole otwarte na już wpisanej treści (wpisy realizacji zaznaczają całą treść na focus) zostawałoby jednolinijkowe
- **Test:** `test/test-realization-render.mjs` — doszły 3 sprawdzenia (tekst wchodzi do textarei jako zawartość, pola tekstowe są textareami, data i liczby zostają `input`ami)

### słownik

- dodano `realization-entry-growing-fields` — `growsWithText`, które pola wpisu rosną z treścią, `RealizationTab.jsx`

### wytyczne

- `ui-input` — **pole tekstowe w tabeli ma rosnąć z treścią**, nie chować jej za krawędzią: używaj `AutoResizeTextarea`, a jednolinijkowy `input` zostawiaj wyłącznie dla wartości o z góry znanej długości (data, liczba, kod). Dotyczy każdej edytowalnej kolumny tekstowej, nie tylko komentarza
- `ui-propsy` `AutoResizeTextarea` — handlery przekazywane przez `{...rest}` NADPISUJĄ własne handlery komponentu (spread stoi na końcu). Każdy nowy handler, który komponent obsługuje sam, wyciągaj do destrukturyzacji i składaj ręcznie

## 2026-08-20 — feat(realizacja): pole kosztu jedn. i ilości w karcie zakupu przyjmuje działania matematyczne (v2026.08.20.875)

### architektura / API

- **Pola liczbowe wpisu realizacji (`qty`, `unitCost`) liczą DZIAŁANIE** — „=4,3*220" zapisuje się jako 946. Liczy je `parsePriceInput` z `wbsConstants`, czyli ta sama droga co w Budżecie i panelu Materiały — ten sam zapis znaczy w całej aplikacji to samo. Dotyczy OBU miejsc: formularza nowego zakupu i edycji zapisanego wpisu w dzienniku
- **Do backendu idzie WYNIK, nie zapis działania** — `LeafActualsService` czyta liczby `parseFloat`em, więc surowe „=4,3*220" dawało `NaN`: przy cenie ciche `unitCost = 0`, przy ilości odrzucony zapis („Ilość musi być większa od zera"). Formularz (`resolveEntryNumber` w `submit`) i wiersz wpisu (`commit`) rozwiązują działanie PRZED wysłaniem, więc backend zostaje bez zmian
- **Niedokończone działanie („=4,3*") nie zapisuje się w ogóle** — tekst zostaje w polu do poprawki, zamiast zamienić się w 0 zł. W formularzu pole podświetla się na czerwono, a komunikat mówi teraz „Uzupełnij lub popraw: …", bo pole bywa niepuste, tylko nieprzeliczalne
- **Podgląd „Wartość" liczy się na bieżąco z działania** — kwota pod ilością × kosztem pokazuje wynik jeszcze przed zapisem, więc widać, co się właśnie policzyło
- **Dymek nad polem** (`FORMULA_HINT`) mówi o możliwości wpisania działania — kolumna jest wąska, a podpowiedź w placeholderze zasłaniałaby wpisywaną treść
- **Test:** `test/test-realization-formula.mjs` — 16 sprawdzeń: parser (`=4.3* 220` → 946, przecinek dziesiętny, nawiasy, dzielenie, zero jako cena, niedokończone działanie → `null`) oraz droga wartości w `RealizationTab`

### słownik

- dodano `realization-entry-numeric-fields` — `NUMERIC_ENTRY_FIELDS`, pola wpisu niosące liczbę (`qty`, `unitCost`), `RealizationTab.jsx`
- dodano `realization-entry-formula` — `resolveEntryNumber`, zamiana działania na wynik przed zapisem, `RealizationTab.jsx`
- dodano `realization-formula-hint` — `FORMULA_HINT`, dymek nad polem liczbowym wpisu, `RealizationTab.jsx`
- zmieniono `realization-missing-labels` — komunikat to teraz „Uzupełnij lub popraw: …"

### wytyczne

- `ui-input` — każde pole przepuszczone przez `sanitizeQtyInput` MUSI po drugiej stronie przejść przez `parsePriceInput` przed wysłaniem. Sanitizer świadomie przepuszcza „=" i znaki matematyczne, więc bez przeliczenia surowy zapis działania dolatuje do backendu, gdzie `parseFloat` robi z niego `NaN` → zapisane 0

## 2026-08-19 — fix(materialy): zdjecie pozycji wraca na liste + kosz i lupka na kaflu karty produktu (v2026.08.19.874)

### architektura / API

- **`findByNode` gubiło zdjęcie POZYCJI** — mapper listy spłaszczał `imageUrl: item.material?.imageUrl ?? null`, czyli brał wyłącznie obrazek katalogowy i wyrzucał `MaterialRequirement.imageUrl`. Panel Materiały karmi karty właśnie z tej listy, a kafel zdjęcia pobiera obrazek dopiero, gdy `card.imageUrl` jest niepuste — więc zdjęcie wgrane do pozycji bez materiału z katalogu NIE pokazywało się w karcie produktu. Teraz kolejność jest ta sama co w `findOne`: własny obrazek pozycji → katalogowy
- **Kafel zdjęcia w `ProductCard` został bez zmian** (klik = wybór pliku, najechanie + Ctrl+V = wklejenie, ten sam efekt pobierania) — doszły do niego tylko dwa przyciski widoczne po najechaniu: lupka otwiera `ImageLightbox` w pełnej rozdzielczości, kosz kasuje obrazek pozycji (katalogowy zostaje i wraca jako fallback). Wcześniejsza próba podmiany całego kafla na `RequirementImageBox` (v873) została wycofana
- **`ImageLightbox` zatrzymuje klik w tło** — portal ląduje w `body`, ale zdarzenia Reacta bąbelkują po drzewie KOMPONENTÓW, a lightbox renderuje się wewnątrz klikalnego kafla: bez `stopPropagation` zamknięcie podglądu otwierało okno wyboru pliku

### słownik

- dodano `product-card-image-actions` — kosz i lupka na kaflu zdjęcia karty produktu, `WbsMaterialsPanel.jsx`

### wytyczne

- `back-funkcja` `findByNode` — mapper listy i `findOne` MUSZĄ spłaszczać te same pola w tej samej kolejności. Rozjazd między nimi jest niewidoczny w testach endpointu (oba zwracają 200) i wychodzi dopiero jako puste pole w UI, bo front kieruje się wartością z listy
- `ui-ikona` `product-card-image-actions` — każdy przycisk na kaflu zdjęcia MUSI mieć `e.stopPropagation()`: klik w kafel jest podpięty pod otwarcie okna wyboru pliku

## 2026-08-19 — fix(uprawnienia): logistyk nie widzi liści innych niż materiał i sprzęt w ŻADNYM widoku (v2026.08.19.872)

### architektura / API

- **Filtr siedzi w `WbsNodesService`, nie w komponentach** — `getUnifiedTree` i `getTree` przepuszczają odpowiedź przez `visibleForCaller()`, które dla ról spoza ADMIN/MANAGER zdejmuje liście typu `work`, `service`, `lodging`, `fuel`. Z tego jednego drzewa żyją WSZYSTKIE widoki liści (WBS/Planowanie, WBS/Materiały, Realizacja, Gantt, QA, Schemat, Dokumentacja, Listy materiałowe logistyka, eksporty PDF i Excel), więc zawężenie w jednym miejscu zamyka je naraz — i przeżywa zakładkę „Sieć" w narzędziach deweloperskich, czego filtr w przeglądarce nie potrafi
- **`CLOSED_LEAF_TYPES` liczone z różnicy `ALL_LEAF_TYPES` − `OPEN_LEAF_TYPES`**, nie wpisane ręcznie: nowy typ liścia jest domyślnie zamknięty. Pominięcie go w `OPEN_LEAF_TYPES` ma znaczyć „nie pokazuj", a nie „pokaż wszystkim"
- **Węzeł zamkniętego typu, który ma widoczne dzieci, ZOSTAJE — ale z wyzerowanymi kwotami** (`stripMoney`). Usunięcie go osierociłoby materiały pod nim: frontend buduje hierarchię po `parentId` i takie poddrzewo znika bez śladu. Filtr chodzi w pętli, więc gdy wypadnie ostatnie widoczne dziecko, wypada i rodzic
- **`saveTree` nie kasuje tego, czego autor zapisu nie widział** — strategia zapisu to „usuń wszystko, czego nie ma w przysłanym drzewie", a nie-manager dostaje drzewo bez ukrytych liści i odsyła je przy każdej edycji struktury. Bez tego wyjątku PIERWSZY zapis logistyka skasowałby całą pracę, usługi, noclegi i paliwo razem z ich budżetem
- **Brak roli w kontekście = widok zawężony** (fail-closed) — `seesClosedLeaves()` czyta role z CLS (`user.roles`, ustawiane przez `JwtAuthGuard`); pusty kontekst daje widok najwęższy, nie najszerszy
- **`WbsMaterialsPanel` dostał prop `userRoles`** i buduje `matNodes` z `OPEN_LEAF_TYPES` — zawężenie po stronie UI zostaje jako druga warstwa (ten sam wzorzec co `visibleTypes` w `RealizationTab`). Rolę podają obie drogi wejścia do panelu: `UnifiedWbsPanel` (zakładka „Planowanie") i `LogistykaMaterialListsTab` (obszar Logistyka)
- **Bez zmian, bo już filtrowały po roli:** `/orders/:id/comparison` (`comparison-role-filter`), `/leaf-actuals/order/:nodeId` (`leaf-actuals-role-filter`), zakładka Realizacja
- **Test:** `test/wbs-role-filter.test.mjs` — 16 sprawdzeń na prawdziwym `WbsNodesService` z `dist/` (atrapy Prisma i CLS): widoczność dla managera/logistyka/pracownika, grupy i osierocenia, zerowanie kwot, oba kierunki `saveTree`

### słownik

- dodano `ALL_LEAF_TYPES`, `CLOSED_LEAF_TYPES`, `isClosedLeafType` — `common/leaf-types.util.ts`
- dodano `wbs-nodes-sees-closed-leaves`, `wbs-nodes-visible-for-caller`, `wbs-nodes-strip-money`, `wbs-nodes-save-tree-hidden-guard` — `wbs-nodes.service.ts`
- dodano `wbs-materials-visible-types` — filtr typów liści po roli w panelu Materiały, `WbsMaterialsPanel.jsx`

### wytyczne

- `back-funkcja` `saveTree` — zapis metodą „skasuj wszystko, czego nie ma w przysłanym drzewie" MUSI pytać, ile z tego drzewa autor zapisu w ogóle widział. Każde nowe zawężenie odpowiedzi `getUnifiedTree` po roli wymaga bliźniaczego wyjątku w `idsToDelete`, inaczej zawężenie zamienia się w kasowanie danych
- `back-stala` `CLOSED_LEAF_TYPES` — nowy typ liścia dopisuj do `ALL_LEAF_TYPES` (i do `LEAF_TYPES` w `realizationShared.js`). Do `OPEN_LEAF_TYPES` tylko wtedy, gdy świadomie ma go oglądać każda rola
- `ui-propsy` `WbsMaterialsPanel.userRoles` — brak propa znaczy „rola nieznana", a nie „manager": domyślne `[]` daje widok zawężony. Nowe osadzenie panelu musi świadomie podać role, inaczej pokaże mniej, a nie więcej

## 2026-08-18 — fix(auth): rola czytana z tokenu TEJ karty, nie ostatniego logowania w profilu (v2026.08.18.871)

### architektura / API

- **`activeToken()`** w `App.jsx` — jedno miejsce, z ktorego straznik tras administracyjnych i wylogowanie biora token. Kolejnosc `sessionStorage` → `localStorage`, czyli ta sama co w calej reszcie aplikacji (16 plikow)
- **Objaw:** admin klikal „Uzytkownicy" i dostawal „Brak dostepu", mimo ze wszystkie zapytania do API szly poprawnie jako admin. `tokenRoles()` czytalo `localStorage` PRZED `sessionStorage`, a `localStorage` jest wspolny dla calego profilu przegladarki i logowanie zapisuje do OBU magazynow. Wystarczylo zalogowac sie na drugie konto w sasiednim oknie, zeby okno admina zaczelo raportowac cudza role
- **Ten sam blad w `doLogout`** — wylogowanie zdejmowalo subskrypcje push tego, kto zalogowal sie ostatni, a nie tej karty. Oraz w `MobileDashboard`, gdzie odwrocona kolejnosc decydowala, czyje zadania sie ladują
- Backend nie byl w to zamieszany: JWT niesie `roles` poprawnie, a straznik po stronie serwera dziala niezaleznie — to byla wylacznie zla tozsamosc po stronie UI

### slownik

- dodano `activeToken` — token biezacej karty, jedno zrodlo dla straznika i wylogowania, `App.jsx`

### wytyczne

- `ui-funkcja` `activeToken` — token czytaj ZAWSZE `sessionStorage` przed `localStorage`. `sessionStorage` jest per-karta i niesie tozsamosc TEGO okna, `localStorage` jest wspolny dla profilu i niesie tozsamosc ostatniego logowania gdziekolwiek. Odwrotna kolejnosc daje bledy, ktore wygladaja jak problem z uprawnieniami w bazie, a sa problemem z tym, czyj token wlasnie przeczytano

## 2026-08-18 — feat(powiadomienia): push do logistyka o pierwszym „Dodatkowym zamowieniu" w zamowieniu (v2026.08.18.870)

### architektura / API

- **`ExtraOrderNotifierService`** (`notifications/extra-order-notifier.service.ts`) — gdy pozycja WCHODZI w status `EXTRA_ORDER`, logistycy zamowienia dostaja push i wpis w dzwonku. Wolany z dwoch miejsc, bo status ma dwie drogi zapisu: `MaterialRequirementsService.update/create` (karta) i `WbsNodesService.updateNode` (wezel WBS)
- **RAZ NA ZAMOWIENIE, nie raz na pozycje.** Domowienie idzie zwykle seria — brakło dziesieciu rzeczy z jednej dostawy — i push per pozycja zamienilby kanal w spam, ktorego logistyk przestanie czytac. Progiem jest istniejacy wpis `Notification` typu `EXTRA_ORDER` dla tego `orderId`, wiec przezywa restart backendu BEZ dokladania kolumny do schematu. Ten sam warunek zalatwia przy okazji podwojny zapis z UI: drugie zadanie widzi juz wpis
- **Reaguje na WEJSCIE w status, nie na stan zastany** — `statusBefore` czytany przed zapisem. UI zapisuje pole statusu przy okazji innych zmian, wiec bez tego kazdy zapis pozycji, ktora juz ma ten status, generowalby powiadomienie
- **Brak odbiorcow to NIE jest „wyslane"** — gdy nikt nie pasuje, swiadomie nie powstaje wpis progowy. Inaczej prog zamknalby sie na zamowieniu, o ktorym nikt sie nie dowiedzial, i pozniejsze nadanie uprawnien logistykowi juz nic by nie dalo. W logu zostaje ostrzezenie z id zamowienia
- **Odbiorca: „LOGISTYK z dostepem do wezla lub jego przodka, bezposrednio ALBO przez zespol".** Gałąź zespolowa nie jest ozdobnikiem — zmierzone na bazie dev (`test/extra-order-recipients.mjs`): reguła liczaca wylacznie `NodePermission.userId` dawala **0/34** zamowien z odbiorca, bo user-owe wpisy na zamowieniach to prawie wylacznie kontakty zewnetrzne (rola USER) z `addProjectContact`, a etatowy logistyk ma dostep przez zespol („Services", „Systems"). Z zespolami: **23/34**. Pozostale 11 zamowien siedzi pod obszarami, ktorych zespoly nie obejmuja — te nie powiadomia nikogo i mowi o tym log
- **Globalny wylacznik `SystemNotificationSettings.webPushEnabled` gasi WYLACZNIE pusha** — wpis w dzwonku zostaje, bo to osobny kanal i wylaczenie Web Push nie znaczy „nie informuj mnie w ogole"
- **Link prowadzi do WBS → Materialy tego zamowienia.** Payload niesie `tab: 'unified'` i `section: 'materials'`; service worker przenosi je do `notification.data`, przekazuje w `NAVIGATE_TO_ORDER` przy otwartej aplikacji i doklada do query przy zimnym starcie
- **Dwie dziury w nawigacji push zaslepione przy okazji** — obie sprzed tej zmiany: (1) `App.jsx` rozglaszal zdarzenie `push-navigate-order`, ktorego NIKT nie sluchal, wiec klikniecie w push przy otwartej aplikacji dawalo tylko focus i zostawialo uzytkownika tam, gdzie byl; (2) `openWindow('/?orderId=…')` przy zimnym starcie prowadzil donikad, bo zaden kod nie czytal tego parametru
- **Poprawiona zakladka w dzwonku** — `MainLayout` ustawial `tab: 'materials'` dla powiadomien o pozycji, a takiej zakladki w `DashboardPage` nie ma (sa `requirements`, `unified`, `materialLists`, `offers`, `realization`, …). `setActiveTab` dostawal nazwe, ktorej nikt nie renderuje. Teraz `unified` + sekcja `materials`
- **Bez migracji bazy** — nowy typ powiadomienia to zwykly string w `Notification.type`, a odbiorcow liczymy z istniejacych `NodePermission`, `ProcessNodeClosure` i przynaleznosci do zespolu

### slownik

- dodano `ExtraOrderNotifierService` — powiadomienie o dodatkowym zamowieniu, `extra-order-notifier.service.ts`
- dodano `EXTRA_ORDER_STATUS` — kod statusu wyzwalajacego, `extra-order-notifier.service.ts`
- dodano `EXTRA_ORDER_NOTIFICATION_TYPE` — typ wpisu i zarazem prog deduplikacji, `extra-order-notifier.service.ts`
- dodano `resolveOrderNodeId` — wspinaczka do wezla `type='order'`, `extra-order-notifier.service.ts`
- dodano `logisticiansForOrder` — odbiorcy: rola + uprawnienie wlasne lub zespolowe, `extra-order-notifier.service.ts`
- dodano `mat-req-extra-order-hook` — wykrycie wejscia w status na karcie, `material-requirements.service.ts`
- dodano `wbs-node-extra-order-hook` — wykrycie wejscia w status na wezle, `wbs-nodes.service.ts`
- dodano `pendingSectionRef` — sekcja do rozwiniecia po nawigacji, `MainLayout.jsx`
- dodano `pushNavigateListener` — obsluga klikniecia w push przy otwartej aplikacji, `MainLayout.jsx`
- dodano `pushColdStartNavigate` — obsluga klikniecia przy zamknietej aplikacji, `MainLayout.jsx`
- dodano `pendingWbsSection` — sekcja przekazywana do panelu WBS, `DashboardPage.jsx`
- dodano `initialSection` — sekcja rozwijana raz po wejsciu z powiadomienia, `UnifiedWbsPanel.jsx`

### wytyczne

- `back-funkcja` `logisticiansForOrder` — regule „kto jest przypisany do wezla" WERYFIKUJ na danych, zanim ja zakodujesz. Wersja po samym `NodePermission.userId` kompilowala sie, przechodzila typy i dawala zero odbiorcow na wszystkich 34 zamowieniach; feature milczalby, a nikt by nie wiedzial dlaczego. Uprawnienia user-owe na zamowieniach to w tym systemie kontakty zewnetrzne, dostep etatowy idzie przez zespol
- `back-serwis` `ExtraOrderNotifierService` — prog „raz na X" opieraj na wpisie, ktory i tak powstaje (`Notification`), a nie na pamieci procesu ani nowej kolumnie. Pamiec ginie przy restarcie, kolumna wymaga migracji na produkcji
- `back-serwis` `ExtraOrderNotifierService` — gdy nie ma do kogo wyslac, NIE zamykaj progu. Zapisany prog bez dostarczonej wiadomosci to cicha strata: pozniejsza naprawa uprawnien nic juz nie odblokuje
- `ui-funkcja` `pushNavigateListener` — powiadomienie musi niesc CEL (`tab`, `section`), nie tylko identyfikator obiektu. Sam `orderId` otwiera zamowienie na ostatnio ogladanej zakladce, czyli prowadzi donikad w polowie przypadkow

## 2026-08-18 — feat(status): osobna lista statusow dla lisci praca / usluga / nocleg / paliwo + status startowy „Nowy" dla wszystkich (v2026.08.18.869)

### architektura / API

- **Statusy pozycji rozdzielone na DWA rozlaczne slowniki.** Dotad wszystkie liscie — od switcha po dzien pracy ekipy — dzielily jedna liste materialowa (Oczekuje → Propozycja → Potwierdzone → Zamowione → Na magazynie → Wydane → Zainstalowane). Ta lista opisuje droge TOWARU przez zakup i magazyn; robocizna, usluga obca, nocleg i paliwo zadnej z tych faz nie maja. Nie da sie „zamowic na magazyn" dnia pracy ani „wydac z magazynu" przejechanych kilometrow
- **Nowy slownik dla `work`, `service`, `lodging`, `fuel`** — szesc kodow, w tej kolejnosci: `NEW` „Nowe", `STARTED` „Rozpoczete", `ON_HOLD` „Wstrzymane", `COMPLETED` „Zakonczone", `UNFINISHED` „Nieskonczone", `CANCELLED` „Odwolane". Trzy ostatnie celowo sie nie sklejaja: „Zakonczone" = plan wykonany, „Nieskonczone" = przerwane przed meta, „Odwolane" = nigdy nie ruszylo
- **`NEW` to status startowy KAZDEJ nowej pozycji — takze materialu i sprzetu.** Snapshot bez zaakceptowanego baseline to zamowienie, w ktorym pozycje dopiero powstaly. Materialowe „Oczekuje" mowilo tam co innego — „czeka na oferte dostawcy", czyli ktos juz ruszyl — i bylo nieprawda przez pierwsze tygodnie zycia kazdej pozycji. `defaultStatusForType` zwraca `NEW` dla wszystkich typow, a `mkNode` bierze typ i pyta o status wlasnie ja, wiec automatyczny lisc Paliwo i galaz gwarancyjna tez rodza sie jako nowe
- **`NEW` to JEDYNY kod wspolny obu slownikom.** „Dopiero powstala" znaczy to samo nad switchem i nad dniem pracy ekipy, wiec rozdzielanie tego na dwa kody kazaloby kazdemu odczytowi pytac o typ, zanim odpowie „czy to nowe". Rozni sie tylko etykieta, bo rozni sie rodzaj rzeczownika: **„Nowy"** materiał i sprzet, **„Nowe"** praca, usluga, nocleg i paliwo. Pozostale kody pozostaja rozlaczne — inaczej jedna wartosc w kolumnie `WbsNode.status` znaczylaby dwie rzeczy zaleznie od typu wiersza
- **Karta materialowa (`MaterialRequirement`) tez startuje jako `NEW`.** W panelu Materialy kolumna Status nad materialem i sprzetem edytuje status KARTY, nie wezla — bez tej zmiany swiezo utworzony lisc pokazywalby „Nowy" w WBS i „Oczekuje" w Materialach. Objete wszystkie trzy sciezki tworzenia: reczna (`create`), klon listy i ekstrakcja AI. Status nadawany w KODZIE, nie kolumnowym `@default` — zmiana defaultu w schemacie wymaga migracji na produkcji, a kazda sciezka i tak przechodzi przez ten kod
- **Jedno zrodlo prawdy, cztery konsumentow.** `wbsConstants` oddaje `statusMetaForType` / `statusOptionsForType` / `statusLabelForType` / `resolveStatusCode`; WBS, Realizacja, Materialy i eksporty pytaja o mape wlasciwa dla typu zamiast trzymac wlasna kopie. Poprzednim razem to wlasnie piata kopia listy kazala drukowac surowy kod zamiast nazwy
- **Bez migracji bazy i bez ruszania produkcyjnych rekordow.** `WbsNode.status` to `String` bez enuma i bez whitelisty w backendzie, a nowe kody sa rozlaczne z materialowymi. Lisc pracy, ktory ma dzis w bazie `PENDING` albo `ORDERED`, POKAZUJE sie jako „Nowe" (`resolveStatusCode`), a dopiero reczna zmiana utrwala kod z nowego slownika
- **Kolumna „Status" w panelu Materialy przestala byc martwa nad ta czworka.** Material i sprzet edytuja status KARTY (`MaterialRequirement.status`), praca / usluga / nocleg / paliwo — status WEZLA (`WbsNode.status`), bo karty nie maja i do tej pory widnialo tam „—". Szukajka, filtr kolumny, sortowanie i eksport XLS ida przez wspolne `rowStatusLabel`, wiec widza dokladnie to, co komorka
- **Eksport budzetu XLS drukowal surowy kod** w kolumnie Status („PENDING" jechalo do klienta) — teraz etykiete, przez `getStatusLabel` swiadome typu
- `normalizeStatusCode` czyta etykiety OBU slownikow, wiec import z arkusza rozumie „Rozpoczete" tak samo jak „Zamowione"
- Testy: `test/status-work-leaves.mjs` 80/80 (czysty node, bez backendu), `test/status-dropdowns.html` 20/20 w przegladarce — w tym PRAWDZIWY `StatusSelect` z `type="work"` i wartoscia `ORDERED` z bazy, ktory renderuje szesc opcji i pokazuje „Nowe". Backend `tsc --noEmit` czysty, `vite build` przechodzi

### slownik

- dodano `NEW` — status startowy kazdej nowej pozycji, „Nowy" po stronie materialowej, `wbsConstants.js`
- dodano `WORK_STATUS_LEAF_TYPES` — typy lisci objete nowym slownikiem, `wbsConstants.js`
- dodano `WORK_STATUS_LABELS` — szesc etykiet, jedno zrodlo, `wbsConstants.js`
- dodano `WORK_STATUS_META` — etykiety + kolory, kolejnosc opcji w dropdownie, `wbsConstants.js`
- dodano `WORK_STATUS_LABEL_TO_CODE` — etykieta → kod przy imporcie, `wbsConstants.js`
- dodano `DEFAULT_STATUS_NEW` — stan startowy liscia niematerialnego, `wbsConstants.js`
- dodano `usesWorkStatuses` — czy typ liscia idzie nowym slownikiem, `wbsConstants.js`
- dodano `defaultStatusForType` — status nowo tworzonej pozycji, `wbsConstants.js`
- dodano `statusMetaForType` — mapa statusow wlasciwa dla typu, `wbsConstants.js`
- dodano `resolveStatusCode` — obcy kod z bazy → „Nowe", bez zapisu, `wbsConstants.js`
- dodano `statusLabelForType` — etykieta dla komorki, filtra i eksportu, `wbsConstants.js`
- dodano `statusOptionsForType` — kody do wyboru w dropdownie, `wbsConstants.js`
- dodano `WORK_STRUCT_STATUS_META` — plakietkowa kopia slownika w tabeli WBS, `WBSHybridTable.jsx`
- dodano `structStatusMetaFor` — plakietki wlasciwe dla typu liscia, `WBSHybridTable.jsx`
- dodano `mkNode` — nowy wezel WBS, typ decyduje o statusie startowym, `WBSHybridTable.jsx`
- dodano `rowStatusLabel` — etykieta statusu wiersza: karta albo wezel, `WbsMaterialsPanel.jsx`
- dodano `getStatusLabel` — etykieta statusu swiadoma typu pozycji, `UnifiedWbsPanel.jsx`

### wytyczne

- `ui-stala` `WORK_STATUS_LABELS` — kody nowego slownika MUSZA pozostac rozlaczne z materialowymi. `WbsNode.status` to jedna kolumna `String` bez enuma; powtorzony kod znaczylby dwie rozne rzeczy zaleznie od typu wiersza i nie dalby sie odczytac z samej bazy
- `ui-funkcja` `resolveStatusCode` — KAZDY odczyt statusu liscia (komorka, filtr, sortowanie, PDF, XLS) idzie przez slownik wlasciwy dla typu. Pominiecie choc jednego miejsca wypuszcza surowy kod z bazy na ekran albo do arkusza u klienta — dokladnie to zdarzylo sie przy `EXTRA_ORDER`
- `ui-funkcja` `resolveStatusCode` — zmiana slownika statusow rozwiazywana w ODCZYCIE, nie migracja bazy. Dane produkcyjne zostaja nietkniete, a pierwszy reczny wybor utrwala nowy kod; migracja zapisalaby domysl narzedzia jako decyzje uzytkownika
- `ui-stala` `NEW` — kod wspolny obu slownikom, ale etykieta osobna per slownik. Wspolny kod dlatego, ze „dopiero powstala" nie zalezy od typu pozycji; osobna etykieta dlatego, ze polszczyzna zalezy („Nowy" materiał, „Nowe" praca). Kazdy nowy status wspoldzielony miedzy slownikami wymaga tego samego uzasadnienia — inaczej wracamy do jednej listy dla wszystkiego
- `schema-pole` `MaterialRequirement.status` — status startowy nadawaj w KODZIE serwisu, nie kolumnowym `@default`. Kolumnowy default wymaga migracji na produkcji, a i tak nie zadziala, bo kazda sciezka tworzenia karty przekazuje status jawnie. `@default("PENDING")` w schemacie zostaje jako martwy zapis — nie sugerowac sie nim przy czytaniu kodu

## 2026-08-17 — feat(monitoring): serwer wykrywa cisze w naplywie zalacznikow i alarmuje adminow push (v2026.08.17.867)

### architektura / API

- **`NotificationCronService.checkAttachmentSilence()`** — codziennie o 7:00 sprawdza `marker_attachments`. Jesli przez `ATTACHMENT_SILENCE_DAYS` (7) nie dotarl ANI JEDEN zalacznik, a w poprzedzajacych `ATTACHMENT_BASELINE_DAYS` (60) cos przychodzilo — push do wszystkich aktywnych uzytkownikow z rola ADMIN
- **Powod istnienia:** awaria z 15 lipca zyla MIESIAC, bo nikt nie zauwazyl, ze zdjecia przestaly przychodzic. Wszystkie pozostale zabezpieczenia (banner, licznik prob, kafelek osieroconych) siedza na TELEFONIE — ten jeden jest po stronie serwera i dlatego zadziala niezaleznie od tego, co sie zepsulo: blad klienta, proxy, nieudany deploy. Stroz nie moze dzielic losu z tym, czego pilnuje
- **Warunek baseline** chroni przed alarmowaniem na instalacji, ktora po prostu nie uzywa zalacznikow — bez niego swieza baza krzyczalaby codziennie
- **Alarm w 7. dniu ciszy, potem co tydzien** (`mod(dniCiszy, 7) = 0`), nie codziennie. Codzienny nag przy awarii ciagnacej sie tygodniami uczy adminow odklikiwac powiadomienia bez czytania, czyli psuje kanal, na ktorym nam zalezy
- **Bez zmian w schemacie** — reuzywa istniejacego `SystemNotificationSettings.webPushEnabled` jako globalnego wylacznika, wiec zadnej migracji na produkcji
- Zweryfikowane na danych z prawdziwego incydentu: symulacja detektora dzien po dniu na oknie 16.07–17.08 pokazuje alarm **23 lipca** (8 dni po awarii, zamiast miesiaca) i przypomnienia 30.07, 06.08, 13.08

### slownik

- dodano `notification-cron-attachment-silence` — detektor ciszy w naplywie zalacznikow, `notification-cron.service.ts`
- dodano `attachment-silence-days` — prog ciszy w dniach, `notification-cron.service.ts`
- dodano `attachment-baseline-days` — okno dowodu, ze wczesniej cos przychodzilo, `notification-cron.service.ts`

### wytyczne

- `back-funkcja` `checkAttachmentSilence` — monitoring przeplywu danych MUSI stac po stronie serwera, nie klienta. Sygnal wysylany przez aplikacje, ktora sama moze byc zepsuta, milczy dokladnie wtedy, kiedy jest najbardziej potrzebny
- `back-funkcja` `checkAttachmentSilence` — kazdy detektor ciszy potrzebuje warunku baseline (czy wczesniej w ogole cos bylo) oraz ograniczenia czestotliwosci przypomnien. Bez pierwszego alarmuje na pustej instalacji, bez drugiego uczy adminow ignorowac alerty

## 2026-08-17 — feat(mobile): ostrzezenie „zdjecia nie wysylaja sie" + limit prob w kolejce (v2026.08.17.866)

### architektura / API

- **Pole `retries` w wpisie outboxa wreszcie cokolwiek robi.** `enqueue()` zapisywalo `retries: 0` od poczatku istnienia kolejki i NIC tego nigdy nie czytalo ani nie zwiekszalo — w calym froncie bylo to jedyne wystapienie tego slowa. Teraz kazda nieudana proba wywoluje `bumpRetry()`, ktory podbija licznik i zapamietuje `lastError` oraz `lastTriedAt`
- **`SyncWarningBanner`** w obu widokach mobilnych (`MobileHome`, `MobileDashboard`). Po `WARN_AFTER_RETRIES` (3, czyli ~3 min przy syncu co 60 s) mowi wprost, ze zdjecia nie ida na serwer, pokazuje liczbe plikow, liczbe prob i ostatni blad, oraz uspokaja, ze pliki sa bezpieczne na telefonie i nie wolno kasowac aplikacji. Przycisk „Ponow" zeruje licznik i odpala sync od razu
- **Offline nie jest awaria** — bez sieci banner jest szary i mowi „czekaja na zasieg, nic nie ginie", zamiast straszyc czerwonym alertem technika w terenie bez zasiegu
- **Limit prob domyka druga dziure z tej samej rodziny.** Zalacznik wskazujacy na REALNE, ale skasowane id markera lecial dotad w kolko: pelne zdjecie na serwer co 60 s, w nieskonczonosc, bez sladu dla uzytkownika — flaga `orphaned` lapala wylacznie martwe `temp_`. Po `MAX_RETRIES` (6) wpis jest oznaczany `orphaned`, znika z petli i trafia do kafelka „Niewyslane zdjecia" razem z reszta
- Powod istnienia tego wszystkiego: zdjecie, ktore NIE przechodzi, wygladalo dokladnie tak samo jak zdjecie czekajace na zasieg — ⏳ przy miniaturze i cisza. Blad z 15 lipca zyl miesiac wlasnie dlatego, ze nic nie odrozniało jednego od drugiego

### slownik

- dodano `warn-after-retries` — prog ostrzezenia uzytkownika, `outboxRepo.js`
- dodano `max-outbox-retries` — prog trwalego zablokowania wpisu, `outboxRepo.js`
- dodano `bump-outbox-retry` — licznik nieudanych prob + ostatni blad, `outboxRepo.js`
- dodano `get-stuck-attachments` — zalaczniki po progu ostrzezenia, `outboxRepo.js`
- dodano `reset-outbox-retries` — zerowanie licznika przy recznym ponowieniu, `outboxRepo.js`
- dodano `sync-warning-banner` — ostrzezenie o braku synchronizacji, `SyncWarningBanner.jsx`
- dodano `sync-warning-retry-now` — reczne ponowienie z bannera, `SyncWarningBanner.jsx`

### wytyczne

- `ui-funkcja` `syncOutbox` — kazda nieudana proba MUSI zostawic slad w wpisie (`retries`, `lastError`). Bez tego nie da sie odroznic „czeka na zasieg" od „leci w kolko i nigdy nie przejdzie", a to jest dokladnie ta roznica, ktora ukryla awarie zalacznikow na miesiac
- `ui-sekcja` `SyncWarningBanner` — brak sieci to NIE jest awaria i nie moze wygladac jak awaria. Czerwony alert w terenie bez zasiegu uczy technika ignorowac ostrzezenia
- `ui-stala` `MAX_RETRIES` — kazdy typ wpisu kolejki, ktory moze trwale nie przejsc, potrzebuje limitu prob. Wieczny retry to zmarnowany transfer z telefonu i cisza tam, gdzie powinien byc komunikat

## 2026-08-17 — fix(mobile): kafelek niewyslanych zdjec na ekranie wyboru widoku (v2026.08.17.865)

### architektura / API

- **Wejscie do panelu przypisania przeniesione na `MobileHome`** — ekran „Wybierz widok". Licznik osieroconych siedzial dotad wylacznie w naglowku „Moich Zadan", czyli trzeba bylo wejsc w widok, ktory z przypisywaniem zdjec nie ma nic wspolnego, i wypatrzyc male czerwone kolko przy ikonie odswiezania. Teraz na ekranie wejsciowym stoi pelnowymiarowy kafelek „Niewyslane zdjecia" z liczba w plakietce, obok „Moich Zadan" i „Drzewa Zamowien"
- Kafelek pokazuje sie **wylacznie gdy jest co przypisac** — przy pustej kolejce ekran wyglada jak dotad. Licznik odswieza sie co 10 s oraz na zdarzeniach `attachment-orphaned` i `attachment-synced`, wiec znika sam po wyslaniu ostatniego zdjecia
- Wskaznik w naglowku `MobileDashboard` zostaje — te same dane, dwa wejscia

### slownik

- dodano `home-orphan-count` — licznik osieroconych na ekranie wyboru widoku, `MobileHome.jsx`
- dodano `mobile-home-tile-orphans` — kafelek „Niewyslane zdjecia", `MobileHome.jsx`

### wytyczne

- `ui-karta` `mobile-home-tile-orphans` — zadanie, ktore nie nalezy do zadnego widoku (jak przypisanie zaleglych zdjec), ma wejscie na ekranie wyboru widoku, nie doklejone do przypadkowego widoku. Plakietka przy ikonie w naglowku cudzego widoku jest nie do znalezienia

## 2026-08-17 — feat(schemat): panel recznego przypisania osieroconych zalacznikow drag&drop (v2026.08.17.864)

### architektura / API

- **`GET /schematics/markers/all`** — plaska lista WSZYSTKICH znacznikow w systemie z nazwa zamowienia. Schematy wisza zawsze na wezle `type='order'` (sprawdzone na produkcji: 75 schematow, 173 znaczniki, wszystkie na `order`), wiec nazwa zamowienia to jeden join — bez chodzenia po `process_node_closure`. Zwraca `id, name, note, subtaskId, nodeId, orderId, orderName, schematicName, attachmentsCount, createdAt`
- **`OrphanAttachmentsPanel`** — pelnoekranowy panel: pasek osieroconych zdjec u gory, lista znaczników pogrupowana po zamowieniu nizej, szukajka po nazwie zamowienia / znacznika / schematu. Osierocone zdjecie nie niesie ZADNEJ informacji o swoim znaczniku (jedynym lacznikiem byl martwy `temp_` id), wiec zamiast zgadywac oddajemy wybor uzytkownikowi
- **Dwie drogi przypisania**, bo panel zyje na telefonie: przeciagniecie zdjecia na znacznik ORAZ tap w zdjecie + tap w znacznik. Celowanie kciukiem w wiersz dlugiej listy podczas ciagniecia jest meczace — dwa tapniecia sa pewniejsze
- **Przeciaganie palcem na Pointer Events**, jak przenoszenie wezlow w `WBSHybridTable`: HTML5 drag&drop nie dostaje z dotyku zadnych zdarzen. Prog 6 px (samo dotkniecie kafelka nie zaczyna gestu — bez tego kazdy tap podnosilby zdjecie), `touch-action: none` na kafelku, auto-przewijanie listy przy krawedziach, podglad zdjecia pod palcem. Mysz zostaje na natywnym DnD
- **Wskaznik na pulpicie mobilnym** — czerwony licznik osieroconych obok istniejacego licznika kolejki, otwiera panel. Liczony osobno od `pendingCount`, bo osierocone wpisy same z siebie NIGDY nie zejda z kolejki i zawyzalyby licznik "do wyslania" bez konca
- Sekcja odzysku w `MarkerDetailsPanel` dostala przycisk otwierajacy panel; dotychczasowe "przypisz wszystkie tutaj" zostaje jako skrot

### slownik

- dodano `all-markers-flat` — plaska lista znacznikow z nazwa zamowienia, `schematics.service.ts`
- dodano `orphan-attachments-panel` — panel recznego przypisania, `OrphanAttachmentsPanel.jsx`
- dodano `load-orphans-panel` — wczytanie osieroconych z IndexedDB, `OrphanAttachmentsPanel.jsx`
- dodano `assign-orphan-to-marker` — przypisanie i wysylka, `OrphanAttachmentsPanel.jsx`
- dodano `orphan-selected-id` — zaznaczone zdjecie w trybie dwoch tapniec, `OrphanAttachmentsPanel.jsx`
- dodano `orphan-row-tap-assign` — tap w wiersz znacznika przypisuje, `OrphanAttachmentsPanel.jsx`
- dodano `orphan-panel-open` — otwarcie panelu ze szczegolow znacznika, `MarkerDetailsPanel.jsx`
- dodano `mobile-orphan-count` — licznik osieroconych na pulpicie, `MobileDashboard.jsx`

### wytyczne

- `ui-widok` `OrphanAttachmentsPanel` — panel MUSI dzialac na telefonie, bo osierocone zdjecia leza w IndexedDB urzadzenia, ktore je zrobilo. IndexedDB jest per-urzadzenie i per-domena, wiec z desktopu nie ma do nich fizycznego dostepu. Kazdy gest projektowany pod dotyk, nie pod mysz
- `ui-funkcja` `onCardPointerDown` — gest dotykowy w tym projekcie idzie na Pointer Events z progiem 6 px. HTML5 drag&drop nie dostaje z palca zadnych zdarzen, a bez progu tap nie da sie odroznic od poczatku przeciagania
- `back-endpoint` `GET /schematics/markers/all` — dwa segmenty w sciezce, wiec nie koliduje z jednosegmentowym `@Get(':id')` w tym samym kontrolerze. Kazdy nowy `markers/*` GET trzymac dwusegmentowo

## 2026-08-17 — feat(status): status „Dodatkowe zamówienie" w WBS, Realizacji i Materiałach (v2026.08.17.863)

### architektura / API

- **Nowy status pozycji `EXTRA_ORDER` — „Dodatkowe zamówienie"**, do wyboru w kolumnie Status we wszystkich trzech widokach: WBS (`WBSHybridTable`), Realizacja (`RealizationTab`) i Materiały (`WbsMaterialsPanel`). Na liście stoi zaraz po `ORDERED`, kolor fuksja (jedyny wolny odcień — fiolet, cyjan, szmaragd i limonka są już zajęte przez sąsiednie statusy). Osobny kod, a nie powtórne `ORDERED`, bo inaczej nie da się odróżnić pozycji zamówionej raz od takiej, która pochłonęła drugi zakup
- **Bez migracji bazy** — `WbsNode.status` i `MaterialRequirement.status` to `String`, nie enum, a backend nie ma whitelisty statusów (brak `IsIn`/`IsEnum` w DTO). Nowy kod przechodzi obiema ścieżkami zapisu jako zwykły string; potwierdzone testem na dev (HTTP 200 na `PATCH /wbs-nodes/:id` i `PATCH /material-requirements/:id`)
- **Pięć kopii mapy etykiet statusów zastąpione jednym źródłem** (`MATERIAL_STATUS_LABELS`): `UnifiedWbsPanel` (eksport PDF, arkusz „Zamówienie", eksport XLS), `WbsMaterialsPanel` (eksport XLS) i `projectPdfExport`. Każda kopia miała własne 7 statusów i zatrzymała się przed `DONE`/`INSTALLED` — drukowały surowy kod zamiast nazwy, a nowy status trafiłby do PDF jako `EXTRA_ORDER`. Zakładka „Baza materiałów" (`MaterialDatabaseTab`, tylko odczyt) czyta ten sam status i dostała etykietę oraz kolor
- **`StatusSelect` i `STRUCT_STATUS_META` eksportowane nazwanym eksportem** z `WBSHybridTable` — harness `test/status-dropdowns.html` renderuje PRAWDZIWY select widoku WBS, nie jego kopię; kopia przeszłaby test także wtedy, gdyby lista w komponencie się rozjechała
- **Poprawiona literówka `STRUCTURE_STATUS_META.ORDERED`**: „Zamowione" → „Zamówione". Kolumna Status w Realizacji pokazywała tę samą pozycję pod inną nazwą niż WBS i Materiały

### testy

- `test/status-extra-order-sync.js` — odtwarza sekwencję żądań każdego z trzech widoków na prawdziwej pozycji (dev, „Przychodnia Bojków" / „Rack 19""), po każdej czyta OBIE kolumny i endpoint `/wbs-nodes/unified/:nodeId`. Na koniec przywraca stan sprzed testu. 9/9 OK
- `test/status-dropdowns.html` — sprawdza, że kod jest na liście wyboru w trzech widokach, że wszystkie trzy nazywają go tak samo, że etykieta jest w mapie eksportów i że `MIXED` nadal nie da się wybrać ręcznie. 9/9 OK

### słownik

- dodano `status-extra-order` — status „Dodatkowe zamówienie" (`EXTRA_ORDER`), `wbsConstants.js`

### wytyczne

- `ui-stala` `STRUCTURE_STATUS_META` / `STRUCT_STATUS_META` / `STATUS_META` — lista statusów żyje w TRZECH tablicach (osobne formaty stylu: klasa tekstu, klasa badge'a, ikona). Nowy status dopisujemy do wszystkich trzech w jednym commicie i pod tym samym kodem ORAZ tą samą etykietą — status jedzie między widokami jako goły string, więc rozjazd kodu daje w drugim widoku surowy kod zamiast nazwy, a rozjazd etykiety pokazuje tę samą pozycję pod dwiema nazwami
- `ui-stala` `MATERIAL_STATUS_LABELS` — etykiety statusów do eksportów bierzemy STĄD, nigdy przez lokalną kopię mapy. Każda kopia zatrzymuje się na statusach z dnia, w którym powstała

## 2026-08-17 — fix(status): status pozycji zapisywany na obu polach we wszystkich trzech widokach (v2026.08.17.862)

### architektura / API

- **status pozycji mieszka w DWÓCH kolumnach** — `MaterialRequirement.status` (czyta go panel Materiały) i `WbsNode.status` (czytają go `WBSHybridTable` i zakładka Realizacja). Panel Materiały zapisywał WYŁĄCZNIE kartę, więc status ustawiony w Materiałach nie docierał do pozostałych dwóch widoków. Wyglądało to na różnicę między użytkownikami — manager ustawia status z drzewa WBS (tamten zapis szedł na oba pola), logistyk z panelu Materiały — ale rozstrzyga MIEJSCE edycji, nie rola ani uprawnienia
- **`patchCard` w `WbsMaterialsPanel`** przy zmianie `status` wysyła teraz też `PATCH /wbs-nodes/:id` na wszystkie węzły przypięte do tej karty (jedna karta bywa dopasowana do kilku liści przez fallback po nazwie)
- **`WBSHybridTable`** szuka wymagania do synchronizacji najpierw po tagu `req:<id>`, a gdy go nie ma — po `MaterialRequirement.wbsNodeId`. Wcześniej ścieżka była wyłącznie tagowa i 15 pozycji na produkcji (stare węzły bez taga) nie przenosiło statusu do Materiałów. Fallback po NAZWIE celowo pominięty przy zapisie — przy odczycie dopasowuje, przy zapisie ostemplowałby kartę innej pozycji o tej samej nazwie
- **`saveStatus` w `RealizationTab`** rozlicza oba zapisy osobno: nieudany zapis węzła cofa wartość w tabeli, nieudany zapis karty ZOSTAWIA ją (jest prawdziwa) i mówi wprost, że panel Materiały może pokazywać starą wartość

### stan produkcji

- w chwili poprawki 131 z 976 par węzeł↔karta miało rozjechane statusy; dominujący wzorzec to „karta ma realny status (IN_STOCK / ORDERED / CONFIRMED), węzeł pusty albo PENDING", czyli ślad po edycjach z panelu Materiały
- **rozjazd naprawiony jednorazowym UPDATE na bazie produkcyjnej** (decyzja użytkownika co do kierunku): zamówienie `CMC- Serwerownia ZDC1-K9_2026` — 40 węzłów wzięło status z karty (panel Materiały jako źródło prawdy), pozostałe 13 zamówień — 91 par ustawionych na `PENDING` po obu stronach. Po migracji 0 rozjazdów na 976 par
- migracja objęła WYŁĄCZNIE pary już rozjechane; wiersze, w których węzeł i karta się zgadzały, zostały nietknięte
- stan sprzed migracji zrzucony do `test/status-rozjazd-backup-2026-08-17.txt` (poza repo) — 6 pozycji w CMC straciło status obecny tylko na węźle (`IN_STOCK`, `PROPOSAL`, `ISSUED` ×2, `CONFIRMED`), bo reguła „z Materiałów" działa w obie strony

### wytyczne

- `schema-pole` `WbsNode.status` / `MaterialRequirement.status` — dopóki status żyje w dwóch kolumnach, KAŻDA ścieżka zapisu musi ustawiać obie. Nowy widok pokazujący status zaczyna od pytania, którą kolumnę czyta i czy jego zapis trafia w drugą
- `ui-funkcja` `wbs-status-req-link` — fallback po nazwie jest dobry do ODCZYTU (dopasowanie węzeł↔karta), nigdy do ZAPISU: dwie pozycje o tej samej nazwie w różnych gałęziach dostałyby cudzy status

## 2026-08-17 — fix(marker): usuwanie znacznika i załącznika przez modal React zamiast window.confirm (v2026.08.17.861)

### architektura / API

- **`ConfirmDeleteModal`** — modal potwierdzenia w `MarkerDetailsPanel.jsx` zastępuje oba `window.confirm` (usunięcie znacznika, usunięcie załącznika). Natywne okno ma nieedytowalne OK/Anuluj, nie pozwala nazwać przycisków TAK/NIE ani powiedzieć CO dokładnie zniknie, a na mobile bywa tłumione przez przeglądarkę w trybie PWA
- **Komunikat mówi o konkretnym obiekcie**, nie o abstrakcyjnym „załączniku": nazwa pliku / nazwa znacznika w treści, a dla załącznika jeszcze niewysłanego osobne ostrzeżenie, że plik czeka w kolejce i przepadnie bezpowrotnie (na serwerze go nie ma, więc nie da się go odzyskać)
- **Focus startuje na NIE**, nie na TAK — odruchowe Enter/spacja nie kasuje danych. Enter = TAK, Escape = NIE, klik w tło = NIE, klik w treść modala nic nie robi
- `handleDeleteMarker` / `handleDeleteAttachment` rozdzielone na „zapytaj" (otwiera modal) i `doDeleteMarker` / `doDeleteAttachment` (wykonuje) — logika kasowania bez zmian
- `ConfirmDeleteModal` eksportowany nazwanym eksportem, żeby dało się go wyrenderować w podglądzie `test/confirm-delete-modal.html` bez montowania całego panelu

### słownik

- dodano `confirm-delete-modal` — modal potwierdzenia usunięcia (TAK/NIE), `MarkerDetailsPanel.jsx`
- dodano `marker-confirm-state` — stan otwartego potwierdzenia, `MarkerDetailsPanel.jsx`

### wytyczne

- `ui-modal` `ConfirmDeleteModal` — w potwierdzeniu operacji nieodwracalnej focus MUSI startować na przycisku odmowy. Przy focusie na TAK odruchowy Enter kasuje dane bez przeczytania komunikatu
- `ui-modal` `ConfirmDeleteModal` — treść nazywa konkretny obiekt (nazwa pliku / znacznika) i skutek. „Usunąć załącznik?" nie daje użytkownikowi żadnej podstawy do decyzji, gdy na ekranie jest kilkanaście miniatur

## 2026-08-17 — fix(schemat): załączniki znacznika nie trafiały na serwer od 2026-07-15 (v2026.08.17.860)

### architektura / API

- **Regresja z `ec6135a` (2026-07-15, „upload załączników outbox-first")**: od tego commitu KAŻDE zdjęcie szło przez kolejkę outbox, co odsłoniło błąd, który wcześniej omijała bezpośrednia wysyłka online. Ostatni załącznik w bazie produkcyjnej: **2026-07-15 05:22**, commit: 07:33 tego samego dnia. Zero nowych załączników przez miesiąc, przy dalej działającym zapisie znaczników
- **Przyczyna**: znacznik utworzony offline dostaje `temp_<uuid>`. Po syncu `ADD_MARKER` serwer nadaje realne id, ale `SchematicViewer` odświeżał otwarty panel wyłącznie przez dopasowanie `m.id === selectedMarker.id` — po podmianie takie id już nie istnieje, więc panel zostawał z martwym `temp_` id. Zdjęcie dodane w tym panelu lądowało w kolejce jako `markerId: temp_…`, a jedyny mechanizm podmiany temp→real siedział w handlerze `ADD_MARKER`, który był już usunięty z outboxa. Efekt: POST na `/schematics/markers/temp_…/attachments` → FK violation → **HTTP 500 co 60 s w nieskończoność**, plik zostawał w IndexedDB (widoczny na telefonie, nieobecny na serwerze)
- **`markerIdMap`** — nowy store Dexie (`db.version(4)`) trzymający mapowanie `temp_<uuid>` → realne id markera. Zapisywany przy syncu `ADD_MARKER`, przeżywa usunięcie wpisu z outboxa. `ADD_ATTACHMENT` tłumaczy `temp_` id tuż przed wysyłką, więc załącznik zakolejkowany JUŻ PO zsynchronizowaniu markera trafia na właściwy rekord
- **`SchematicViewer` przepina otwarty panel**: zdarzenie `schematic-synced` niesie teraz `tempId` i `realId`, a handler jawnie podmienia `selectedMarker` na realny znacznik. Kolejne zdjęcia od razu dostają prawidłowe id
- **Pętla synca czyta wpis ze świeża** tuż przed wysyłką (`db.outbox.get`) zamiast polegać na snapshocie sprzed przetwarzania. Wcześniej podmiana temp→real zapisana przez `ADD_MARKER` w tej samej iteracji nie była widoczna i pierwsza próba zawsze kończyła się 500
- **Osierocone załączniki** (brak mapowania i brak wpisu `ADD_MARKER` w kolejce) są znakowane `orphaned` i zdejmowane z pętli synca — koniec z dobijaniem serwera błędami 500. Plik zostaje nietknięty w IndexedDB
- **Panel odzysku w znaczniku**: sekcja „Niewysłane zdjęcia (N)" z miniaturami osieroconych plików i przyciskiem „Przypisz do tego znacznika". Nie da się zgadnąć właściciela automatycznie, więc wybór należy do użytkownika; po przypisaniu pliki idą na serwer normalnym syncem
- **Brak draftu przy wpisie `ADD_ATTACHMENT`** loguje teraz `console.error` zamiast cicho kasować wpis z kolejki — utrata pliku przestaje być niewidoczna
- `vite.config.js` — `server.fs.allow` obejmuje `/test`, żeby harnessy testowe z korzenia repo dało się uruchomić na dev serwerze (tylko tryb dev, bez wpływu na build)

### słownik

- dodano `marker-id-map` — store Dexie z mapą temp→real id markera, `services/db.js`
- dodano `remember-marker-id` — zapis mapowania po syncu `ADD_MARKER`, `services/db.js`
- dodano `resolve-marker-id` — tłumaczenie `temp_` id na realne przed wysyłką, `services/db.js`
- dodano `get-orphaned-attachments` — lista osieroconych załączników, `services/repos/outboxRepo.js`
- dodano `mark-outbox-orphaned` — zdjęcie wpisu z pętli synca bez kasowania pliku, `services/repos/outboxRepo.js`
- dodano `reassign-orphaned-attachment` — ręczne przypisanie do wskazanego markera, `services/repos/outboxRepo.js`
- dodano `outbox-keep` — sentinel zatrzymujący wpis w kolejce mimo braku błędu, `services/sync/syncOutbox.js`
- dodano `orphan-drafts` — stan osieroconych draftów w panelu, `MarkerDetailsPanel.jsx`
- dodano `load-orphan-drafts` — wczytanie osieroconych draftów z IndexedDB, `MarkerDetailsPanel.jsx`
- dodano `reassign-orphans-to-marker` — handler przycisku „Przypisz do tego znacznika", `MarkerDetailsPanel.jsx`
- dodano `orphan-recovery-section` — sekcja odzysku niewysłanych zdjęć, `MarkerDetailsPanel.jsx`

### wytyczne

- `ui-funkcja` `processItem` — każdy typ wpisu outboxa odwołujący się do encji tworzonej offline MUSI tłumaczyć `temp_` id na realne tuż przed wysyłką, a nie liczyć na podmianę wykonaną przez inny wpis kolejki. Wpis-źródło mapowania (`ADD_MARKER`) znika z outboxa po swoim syncu i od tej chwili nie ma już czego podmieniać
- `ui-funkcja` `syncOutbox` — wpis czytamy z bazy tuż przed wysyłką. Snapshot listy pobrany na starcie pętli nie widzi zmian zapisanych przez wcześniejsze iteracje tej samej pętli
- `ui-funkcja` `syncOutbox` — wpis, który zawsze zwróci ten sam błąd (martwy klucz obcy), NIE może zostawać w pętli retry. Znakujemy `orphaned` i oddajemy użytkownikowi, inaczej klient bije w serwer 500-kami co 60 s bez końca
- `ui-stan` `selectedMarker` — komponent trzymający encję po ID musi mieć jawną ścieżkę przepięcia przy podmianie `temp_`→real. Efekt synchronizujący po `m.id === prev.id` nigdy nie trafi, bo stare ID przestaje istnieć
- `ui-funkcja` `processItem` — cichy `return` przy brakującym drafcie kasuje wpis z kolejki razem z plikiem. Każde porzucenie danych użytkownika loguj głośno

## 2026-08-17 — feat(realizacja): edytowalna kolumna „Status" w tabeli Realizacja (v2026.08.17.859)

### architektura / API

- **kolumna „Status" w `RealizationTab`** czyta `WbsNode.status` z tego samego `/wbs-nodes/unified/:nodeId`, z którego bierze się reszta wiersza — żadnego nowego zapytania ani pola. To ten sam status, który w Strukturze projektu (`WBSHybridTable`) stoi w kolumnie „Status"
- **edytowalna na miejscu**: `<select>` zapisuje przez `PATCH /wbs-nodes/:id` (`status` jest na liście dozwolonych pól w `updateNode`), a dla liścia z kartą materiałową leci DRUGI zapis na `PATCH /material-requirements/:id` — tak samo jak robi to WBS przez `handleHybridNodeStatusChange`. Bez niego kolumna „Status oferty" w panelu Materiały (czyta `MaterialRequirement.status`) zostawałaby ze starą wartością
- nieudany zapis cofa wartość w tabeli i mówi o tym wprost — inaczej widok twierdzi, że status się zmienił, a po przeładowaniu wraca stary
- etykiety i kolory z `STRUCTURE_STATUS_META` (`wbsConstants.js`) — wspólne z WBS i panelem Materiały, bez własnej kopii słownika statusów
- kolumna wchodzi w filtr kolumnowy, sortowanie i wyszukiwarkę globalną tabeli; eksport Excel zostaje bez zmian
- edycja podlega roli: `readOnly` (spoza ADMIN / MANAGER / LOGISTYK) blokuje `<select>`, tak jak resztę pól tabeli

### słownik

- dodano `realization-status-col` — kolumna „Status" w tabeli Realizacja, `RealizationTab.jsx`
- dodano `realization-status-label` — etykieta statusu liścia dla komórki, filtra i sortowania, `RealizationTab.jsx`
- dodano `realization-status-options` — kody statusów do wyboru (bez `MIXED`), `RealizationTab.jsx`
- dodano `realization-save-status` — zapis statusu: węzeł WBS + karta materiałowa, `RealizationTab.jsx`

### wytyczne

- `ui-funkcja` `saveStatus` — zmiana `WbsNode.status` liścia z kartą materiałową MUSI iść na oba pola (węzeł + `MaterialRequirement.status`). Dwa widoki czytają status z dwóch różnych miejsc, więc zapis w jedno z nich rozjeżdża Realizację z panelem Materiały
- `ui-funkcja` `statusLabel` — komórka, filtr kolumny i sortowanie MUSZĄ czytać etykietę z tej jednej funkcji; osobne wyliczanie labelki w każdym z tych miejsc rozjeżdża filtr z tym, co widać w tabeli
- `ui-kolumna` `realization-status-col` — status spoza `STRUCTURE_STATUS_META` (dane sprzed ujednolicenia kodów, np. `NEW`) zostaje na liście `<select>` jako własna opcja. Bez tego przeglądarka pokazuje pierwszą opcję z listy i wiersz kłamie o tym, co jest w bazie

## 2026-08-16 — chore(deploy): deploy przycina cache buildów po wystawieniu kontenerów

### architektura / API

- **`deploy.sh` kończy się `docker builder prune -f --reserved-space 10GB`**: build leci z `--no-cache`, ale warstwy pośrednie i tak lądują w cache'u i nic ich stamtąd nie usuwa — przy dzisiejszym tempie deployów urosło to do **112,9 GB i zajęło 83% dysku serwera** (26 GB wolnego). Jednorazowe wyczyszczenie odzyskało 104 GB, dysk zszedł do 11%. `--reserved-space` to w Dockerze 29 następca wycofanego `--keep-storage`
- sprzątanie idzie PO `docker compose up`, żeby nie opóźniać wystawienia aplikacji, i ma `|| true` mimo `set -e` — nieudane czyszczenie nie może wywrócić deployu, który się już udał
- deploy kończy się wypisaniem stanu dysku (`df -h /`)

### wytyczne

- `back-skrypt` `deploy.sh` — cache buildów jest wspólny dla CAŁEGO demona Dockera, nie per projekt: przycięcie w deployu ERP dotyka też kpricera, task-trackera i airtela. Przy `--no-cache` bez znaczenia, ale ich pierwszy build po deployu ERP będzie wolniejszy
- `back-skrypt` — krok sprzątający po udanym wdrożeniu zawsze z `|| true`; inaczej `set -e` zamienia nieudane porządki w nieudany deploy

## 2026-08-16 — chore(deploy): `deploy.sh` wykonuje się zawsze na serwerze

### architektura / API

- **`deploy.sh` sam przerzuca się na serwer**: uruchomiony lokalnie sprawdza, czy istnieje `/srv/apps/erp`, i jeśli nie — loguje się przez `ssh gigatel` i woła sam siebie po tamtej stronie. Po drugiej stronie katalog już jest, więc idzie prosto w deploy i rekurencji nie ma. Wcześniej trzeba było pamiętać, żeby odpalić go NA serwerze: przesłanie treści z Windowsa do powłoki serwera (`ssh gigatel 'bash -s' < deploy.sh`) niosło windowsowe końce linii i wywalało się na pierwszej komendzie (`set: - : invalid option`, `cd: /srv/apps/erp\r`)
- **cały skrypt objęty klamrą `{ … }`**: bash wczytuje taki blok w całości przed wykonaniem. Bez tego `git reset --hard origin/main` podmieniał w trakcie deployu plik samego skryptu, a bash doczytywałby dalsze linie już z nowej wersji, licząc od starego offsetu w pliku
- **`.gitattributes`: `*.sh text eol=lf`** — skrypty powłoki zostają w linuksowym formacie także w kopii roboczej na Windowsie. Repozytorium i serwer zawsze miały LF; CR dokładał lokalnie `core.autocrlf=true` przy checkoucie
- deploy raportuje teraz, gdzie się wykonuje (`hostname`), na jakim commicie stanął (`git log -1`) i w jakim stanie są kontenery (`docker compose ps`)

### wytyczne

- `back-skrypt` `deploy.sh` — uruchamiać przez `bash deploy.sh` z katalogu repo; skrypt sam decyduje, czy potrzebne jest `ssh`. Nie przesyłać jego treści strumieniem (`bash -s < deploy.sh`) — to jedyny sposób, w jaki lokalne końce linii trafiają do powłoki serwera
- `back-skrypt` — skrypt, który w trakcie działania aktualizuje własne repo (`git pull` / `git reset --hard`), musi być objęty klamrą `{ … }` z `exit 0` na końcu, inaczej bash może wykonać sklejkę starej i nowej wersji

## 2026-08-16 — style(wbs): jedna płaszczyzna szuflady w trzech widokach, zielony nagłówek sekcji (v2026.08.16.854)

### architektura / API

- **cała szuflada rozwiniętej pozycji na JEDNEJ płaszczyźnie** (`expand-drawer`): `DRAWER.surface` obowiązuje teraz od wiersza, który rozwinięto, przez kartę / panel, pasek zakupów, wpisy realizacji aż po formularz nowego wpisu. Wcześniej każdy kawałek miał własne tło (`bg-blue-500/[0.12]`, `bg-black/20`, `bg-black/25`, `bg-teal-500/[0.06]`) i jedno rozwinięcie czytało się jak cztery osobne bloki. Hover w środku szuflady dokłada się bielą (`DRAWER.hoverRow`), nie czernią — czerń zmieniała odcień płaszczyzny
- **szuflada domknięta pełną listwą, nie krawędzią** (`DRAWER.cap`, `materials-group-cap`, `realization-drawer-cap`, `wbs-drawer-css`): 4 px w kolorze kręgosłupa zamiast 1–2 px `border-bottom`. Cienka krawędź ginęła między wierszami tabeli i nie było widać, gdzie grupa się kończy. Realizacja domknięcia w ogóle nie miała — teraz rysuje je zawsze jako ostatni wiersz fragmentu, niezależnie od tego, które sekcje się pokazały
- **kręgosłup biegnie przez wpisy zakupu** w Realizacji i w Materiałach (`DRAWER.spine`) — 3 px w kolorze akcentu zamiast wcześniejszych 2 px / półprzezroczystego turkusu, więc pas jest ciągły od wiersza pozycji po listwę domykającą
- **nagłówek rozwiniętej sekcji odcięty kolorem** (`section-head`): stonowana, lekko przezroczysta zieleń plus grubsza krawędź od spodu. Rozwinięta sekcja miała `bg-[#0b0f17]`, czyli to samo ciemne tło co tabela pod spodem — nagłówek tonął we własnej treści i przy przewijaniu nie było wiadomo, którą sekcję się ogląda. Zieleń kładziona warstwą `background-image` na nieprzezroczystej bazie, bo nagłówek jest `sticky` i treść nie może przez niego prześwitywać
- **koszt całkowity wyceny na pomarańczowo** (`realization-total-plan-color`): kolor niesie STRONĘ, nie kolumnę — pomarańcz to wycena (tak jak „Koszt jedn. wyceny"), czerwień zakup (tak jak „Koszt jedn. zakupu"). Obie liczby w komórce były czerwone i różnił je tylko odcień. Ta sama zmiana w stopce „Razem"
- **Δ w kolumnie kosztu całkowitego powiększona** do stopnia kwot nad nią (wiersz `text-sm`, stopka `text-base`, obie pogrubione) — była najdrobniejszą liczbą w kolumnie, a to o nią chodzi w całym porównaniu

### słownik

- dodano `realization-drawer-cap` — listwa domykająca szufladę pozycji, `RealizationTab.jsx`
- dodano `realization-total-plan-color` — pomarańcz kosztu całkowitego wyceny, `RealizationTab.jsx`
- dodano `section-head` — nagłówek sekcji w `UnifiedWbsPanel.jsx`
- zmieniono `expand-drawer` — `DRAWER` dostał `hoverRow` i `cap`, `accent.*.row` zastąpione przez `accent.*.cap`

### wytyczne

- `ui-sekcja` — rozwinięty blok (szuflada, sekcja) trzyma JEDNO tło na całej wysokości. Odrębne kawałki wyróżniać akcentem, kręgosłupem albo etykietą, nie własnym odcieniem tła — kilka odcieni w jednym rozwinięciu czyta się jak kilka osobnych widoków
- `ui-sekcja` — domknięcie bloku rysować pełną listwą (≥ 3 px, kolor akcentu), nie krawędzią 1–2 px: krawędź ginie między wierszami tabeli
- `ui-sekcja` — tło elementu `sticky` musi mieć nieprzezroczystą bazę; przezroczysty akcent kłaść osobną warstwą (`background-image`), inaczej treść prześwituje przy przewijaniu
- `ui-kolumna` — w kolumnach zestawiających plan z wykonaniem kolor oznacza STRONĘ (pomarańcz = wycena, czerwień = zakup), nie kolumnę. Dwie liczby tej samej barwy w jednej komórce są nie do rozróżnienia

## 2026-08-16 — feat(realizacja): lista dostawców, zapis zamyka formularz, walidacja wpisu (v2026.08.16.853)

### architektura / API

- **kolumna „Dostawca" wymienia wszystkich, każdego w osobnym wierszu komórki** (`realization-row-suppliers`): skrót „IT-Planet +1" ukrywał, u kogo się kupowało — żeby zobaczyć drugiego dostawcę, trzeba było rozwijać pozycję. To dana rozliczeniowa, nie szczegół. Nazwy dostawców są krótkie, więc lista mieści się w kolumnie
- **zapis wpisu ZAMYKA formularz** (`realization-entry-form-submit`): wcześniej po udanym zapisie podstawiał się kolejny pusty wiersz „na wszelki wypadek" i pod pozycją wisiał formularz, którego nikt nie zamawiał. Kolejną dostawę dopisuje się i tak przyciskiem „+", więc nic to nie oszczędzało
- **przycisk zapisu nazywa się „Zapisz zakup"** (`ADD_ENTRY_LABEL`), nie „Dodaj zakup" — po zmianie wyżej kończy czynność, zamiast zapowiadać następną
- **zapis wpisu waliduje pola rozliczeniowe** (`realization-entry-form-validate`, `realization-entry-form-missing`, `realization-missing-labels`): ilość, koszt jedn. oraz producent + model (a na liściach bez karty — zakres) muszą być wypełnione, inaczej zapis się zatrzymuje, puste pola dostają czerwoną obwódkę, kursor skacze do pierwszego z nich (namierzany po `data-entry-key`), a przy przycisku zapisu staje „Uzupełnij: …" wymieniające je z nazwy. Zakup bez ceny nie wchodzi do porównania z wyceną, a bez producenta i modelu nie wiadomo, CO kupiono. Cena jest sprawdzana na WYPEŁNIENIE, nie na wartość dodatnią — zakup za 0 zł (wymiana gwarancyjna, gratis) ma prawo wejść do rozliczenia, byle wpisanym zerem

### słownik

- dodano `realization-row-suppliers` — lista dostawców pozycji, `RealizationTab.jsx`
- dodano `realization-entry-form-submit` — zapis wpisu zamykający formularz, `RealizationTab.jsx`
- dodano `realization-entry-form-validate` — walidacja formularza wpisu, `RealizationTab.jsx`
- dodano `realization-entry-form-missing` — stan pustych pól wymaganych, `RealizationTab.jsx`
- dodano `realization-missing-labels` — nazwy pól w komunikacie „Uzupełnij: …", `RealizationTab.jsx`

### wytyczne

- `ui-kolumna` — skrótu „pierwszy +N" nie stosować do danych rozliczeniowych (dostawca, numer dokumentu). Licznik mówi ILE, a pytanie brzmi KTÓRZY; jeśli wartości są krótkie, wymienić je w osobnych wierszach komórki
- `ui-formularz` — po zapisie nie podstawiać kolejnego pustego formularza. Otwarte pole wygląda jak niedokończona robota, a wejście w kolejny wpis jest jednym kliknięciem
- `ui-formularz` — pola kwotowe walidować na WYPEŁNIENIE, nie na wartość dodatnią. Zero bywa prawdziwą wartością rozliczeniową (gratis, gwarancja); regułę „> 0" trzymać tylko tam, gdzie zero nie jest zdarzeniem (ilość)

## 2026-08-16 — feat(realizacja): kod EAN na wpisie, producent w osobnej kolumnie, osobne pytanie o dostawcę (v2026.08.16.851)

### schema.prisma

- dodano pole `ean` w modelu `LeafActual` (`leaf-actual-ean`) — kod EAN kupionego egzemplarza. Producent i model bywają wpisane różnie przy każdej dostawie („Janitza" vs „JANITZA electronics"), więc po nich nie da się pewnie stwierdzić, czy druga dostawa to ten sam towar. `TEXT`, nie liczba: EAN-13 miewa wiodące zera i wychodzi poza bezpieczny zakres liczb w JS. Migracja `20260816140000_leaf_actual_ean`

### architektura / API

- **`POST /leaf-actuals` i `PATCH /leaf-actuals/:id` przyjmują `ean`** (`leaf-actual-input-ean`); pole wchodzi też do wszystkich trzech `select` serwisu, więc wraca w liście wpisów zamówienia
- **producent przeniesiony do kolumny „Nazwa"** (`realization-entry-line-manufacturer`): w wierszach wpisu kolumna była pusta, a para producent + model wciśnięta w jedną komórkę „Produkt" robiła z niej najwęższe miejsce w wierszu. Pod „Produktem" zostaje model, pod nim EAN. Ten sam podział w formularzu i w zapisanych wpisach, więc pola pokrywają się w pionie. Filtry kolumn poszły za układem: „Nazwa" szuka też po producencie wpisu, „Produkt" po modelu, EAN-ie i zakresie
- **nagłówki nad polami formularza nowego wpisu** (`realization-field-label`): nagłówki tabeli są przyklejone u góry, a formularz otwiera się w środku długiej listy — bez podpisu przy samym polu nie widać, co się wypełnia. Tylko w formularzu; nad zapisanymi wpisami powtarzałyby się w każdym wierszu
- **pytanie o dostawcę oddzielone od pytania o produkt** (`product-confirm-modal`): modal ma teraz dwa kroki — „ten sam produkt?", a po „tak" „ten sam dostawca?". Produkt i dostawca to osobne decyzje: ten sam miernik bywa kupiony u innego dostawcy, a ten sam dostawca dowozi zamiennik. Jedno „tak" na oba naraz wpisywało do zakupu dostawcę, którego nikt nie potwierdził. Po „nie" na produkt o dostawcę nie pytamy — przy zamienniku wycena nie ma czego podpowiedzieć
- **remount formularza wpisu na liczniku** (`realization-form-seed-key`) zamiast na kształcie seeda: `blank()` czyta seed wyłącznie przy inicjalizacji stanu, więc ta sama odpowiedź co poprzednio nie zmieniała `key` i podpowiedź nie wchodziła do już otwartego formularza

### słownik

- dodano `leaf-actual-ean` — pole EAN na wpisie realizacji, `schema.prisma`
- dodano `leaf-actual-input-ean` — EAN w DTO wpisu, `leaf-actuals.service.ts`
- dodano `realization-entry-line-manufacturer` — producent w kolumnie „Nazwa", `RealizationTab.jsx`
- dodano `realization-field-label` — nagłówek nad polem formularza, `RealizationTab.jsx`
- dodano `realization-form-seed-key` — licznik remountu formularza wpisu, `RealizationTab.jsx`

### wytyczne

- `ui-modal` — podpowiadanie danych z wyceny do zakupu rozbijać na tyle pytań, ile jest niezależnych decyzji. Produkt i dostawca zmieniają się osobno, więc jedno „tak" nie może przepisywać obu. Dane rozliczeniowe wchodzą do wpisu wyłącznie po świadomym potwierdzeniu — tak samo jak cena, której nie podpowiadamy nigdy
- `schema-pole` `LeafActual.ean` — kody kreskowe trzymać jako `TEXT`. EAN-13 i GTIN mają wiodące zera (ginące w typie liczbowym) i przekraczają `Number.MAX_SAFE_INTEGER`
- `ui-formularz` — pola formularza otwieranego w środku długiej tabeli potrzebują własnych nagłówków. Nagłówki tabeli są przyklejone u góry ekranu, a placeholder znika po wpisaniu pierwszego znaku

## 2026-08-16 — feat(realizacja): własny modal „ten sam produkt?" z przyciskami TAK / NIE (v2026.08.16.850)

### architektura / API

- **`window.confirm` zastąpiony komponentem `ProductConfirmModal`** (`product-confirm-modal`): natywne okno przeglądarki ma nieedytowalne etykiety OK / Anuluj — jedyny sposób na TAK / NIE to własny modal. Styl zgodny z resztą aplikacji (`ExportChoiceModal`): overlay `bg-[#05070bcc]`, karta `bg-[#0b0f17]`, produkt z wyceny w wyróżnionej ramce. Enter = TAK, Esc = NIE, autofocus na „Tak" — zachowanie okna systemowego zostaje
- **pytanie stało się asynchroniczne** (`realization-product-confirm`, `realization-resolve-product-confirm`): `openEntryForm` nie ustawia już `formNodeId` od razu, tylko odkłada `{ nodeId, offer, opis }` do stanu; formularz wpisu montuje się DOPIERO po odpowiedzi. Inaczej mignąłby pusty, a zaraz potem przemontował się z danymi z wyceny (zmiana `key`). Ścieżka bez produktu w wycenie otwiera formularz natychmiast, jak dotąd

### słownik

- dodano `realization-product-confirm` — stan oczekującego pytania o produkt, `RealizationTab.jsx`
- dodano `realization-resolve-product-confirm` — rozwiązanie pytania TAK/NIE, `RealizationTab.jsx`
- dodano `product-confirm-modal` — modal pytania o produkt, `RealizationTab.jsx`

### wytyczne

- `ui-modal` — NIE używać `window.confirm`, `window.alert` ani `window.prompt`. Zawsze własny modal React: natywne okna mają nieedytowalne, angielskie etykiety przycisków i systemowy wygląd obcy ciemnemu UI. Wzorzec: overlay `fixed inset-0 z-[140] bg-[#05070bcc] backdrop-blur-sm`, karta `max-w-md rounded-2xl border border-white/10 bg-[#0b0f17]`, Enter = potwierdzenie, Esc = odrzucenie
- `ui-modal` — zamiana `window.confirm` na modal zmienia kod z synchronicznego na asynchroniczny. Wszystko, co po odpowiedzi ma się wydarzyć, przenieść do callbacka rozwiązującego; stan otwierany PRZED pytaniem trzeba przejrzeć, bo `window.confirm` blokował render, a modal nie

## 2026-08-16 — fix(realizacja): pusty wynik filtra nie zabiera całej tabeli (v2026.08.16.849)

### architektura / API

- **komunikat „Brak pozycji pasujących do filtra" przeniesiony do `<tbody>`** (`realization-empty-filter-row`): wcześniej pusty wynik podmieniał CAŁĄ tabelę na komunikat, więc znikał też nagłówek z polami filtrów — filtr dało się cofnąć tylko przeładowaniem widoku. Teraz nagłówek i pola filtrów zostają, a komunikat siedzi w wierszu `colSpan` z przyciskiem „Wyczyść filtry kolumn"; gdy działa wyszukiwarka strony (`searchQuery`, prop), komunikat wypisuje szukaną frazę, bo tego pola tabela nie kontroluje
- **stan „brak pozycji kosztowych" odcięty od stanu filtra**: tabela chowa się tylko przy `leaves.length === 0` (nic do filtrowania), stopka „Razem" chowa się przy pustym wyniku

### słownik

- dodano `realization-empty-filter-row` — pusty wynik filtra wewnątrz tabeli, `RealizationTab.jsx`

### wytyczne

- `ui-tabela` — pusty wynik filtrowania NIGDY nie może zastępować tabeli razem z nagłówkiem. Kontrolki, które doprowadziły do pustego wyniku, muszą zostać na ekranie, inaczej użytkownik nie ma czym cofnąć filtra. Komunikat idzie w wiersz `colSpan`, nie zamiast `<table>`

## 2026-08-16 — feat(realizacja): analiza wykonania budżetu w eksporcie Excel (v2026.08.16.848)

### architektura / API

- **arkusz „Podsumowanie" jako pierwsza zakładka** (`realization-export-excel`): kolejność bierze się z kolejności `addWorksheet`, więc oba arkusze zakładane są na początku, a wypełniane niżej. Formuły `Realizacja!…` adresują po nazwie, więc kolejność arkuszy ich nie dotyczy
- **narracyjna sekcja „Analiza"** (`realization-analysis`): kilka zdań budowanych z liczb — ile budżetu zrealizowano, na ilu pozycjach ruszyła realizacja, czy na nich jesteśmy do przodu czy przekraczamy, rozkład taniej/drożej. Każde zdanie w scalonej komórce A:F z `wrapText`. Sekcja podaje wynik, nie metodę liczenia
- **tabela „Prognoza wydatków"**: osobny wiersz na każdy rodzaj kosztów (`Rodzaj kosztów | Wycena | Wykonanie | % wykonania | Prognoza | Δ do oferty`) zamknięty wierszem `Razem` liczonym formułami `SUM` — prognoza całego budżetu
- **próg wiarygodności prognozy** (`realization-forecast-min-share`, `PROG_MIN_UDZIAL = 0.1`): dopóki wykonanie rodzaju kosztów nie osiągnie 10% jego wyceny, prognoza zostaje na 100% wyceny zamiast iść za odchyleniem (próg domykający — równe 10% już wystarcza). Przy paru wpisach odchylenie nie opisuje rynku, tylko przypadek — praca wyceniona na 67 311 zł z jednym wpisem na 100 zł dawała prognozę 3 365,55 zł i 64 tys. „oszczędności" wziętej z powietrza. Pod tabelą wiersz wymieniający rodzaje trzymane na 100%, żeby taka pozycja nie wyglądała na błąd rachunku
- **prognoza liczona OSOBNO dla każdego rodzaju kosztów**: współczynnik `realRuszone / planRuszone` wyznaczany per typ i mnożony przez CAŁY plan tego typu; rodzaj bez żadnych wydatków wchodzi po 100% wyceny (wsp. 1). Globalny współczynnik przenosił rabat z materiału na robociznę — inny rynek, inne odchylenie. Test `test/test-realization-excel-format.mjs` przypadek B pokazuje rozjazd: per typ 13 000 zł wobec 10 000 zł globalnie
- **„Porównanie globalne" liczone w plus**: `Wartość niezrealizowanego budżetu ofertowego` = wycena − realizacja, `Procentowa realizacja budżetu` = realizacja ÷ wycena. Wcześniej obie pozycje pokazywały wartość ujemną (−401 113,68 zł i −98,5%) mimo nazw sugerujących wielkość dodatnią
- **format walutowy PLN** (`#,##0.00\ [$zł-415]`) na wszystkich kwotach w obu arkuszach; kolumny ilościowe zostają bez formatu (ogólne), bo jednostka siedzi w osobnej kolumnie
- **opis zakresu wymienia rodzaje kosztów**: „cały zakres zamówienia" albo „część zakresu — rodzaje kosztów: Materiał, Sprzęt" zamiast programistycznego „wszystkie typy liści"
- **długie teksty w scalonych komórkach**: wartości opisowe (zamówienie, zakres, fraza, filtry) scalone B:F, zdania Analizy A:F, oba z `wrapText` i jawną wysokością wiersza — Excel NIE auto-dopasowuje wysokości wiersza ze scaloną komórką, więc tekst urywał się w połowie zdania. Wysokość liczona z długości tekstu przy założeniu ~83% nominalnej szerokości scalenia (łamanie idzie po słowach); pilnuje tego `test/test-realization-excel-wysokosc.mjs`
- nazwa pliku eksportu: `{nazwa zamówienia}_analiza finansowa realizacji projektu.xlsx`
- przycisk eksportu Excel przeniesiony z prawej krawędzi nagłówka na lewo, obok tytułu „Tabela realizacji"; stopka tabeli realizacji o 2px większa niż wiersze (13/16px wobec 11/14px)

### słownik

- dodano `realization-analysis` — odchylenia i prognoza per rodzaj kosztów, `RealizationTab.jsx`

### wytyczne

- `ui-stan` `analiza` — prognozy wykonania NIE liczyć jednym globalnym współczynnikiem. Odchylenie z materiału nie ma prawa schodzić na pracę czy usługę; rodzaj bez wydatków zakładać po 100% wyceny, bo brak danych nie jest powodem, żeby obiecywać oszczędność
- `ui-stala` `PROG_MIN_UDZIAL` — każda ekstrapolacja odchylenia potrzebuje progu minimalnej próbki. Bez niego jeden wpis na 100 zł przy wycenie 67 tys. „prognozuje" 64 tys. oszczędności. Gdy próg blokuje ekstrapolację, wynik trzeba opisać w arkuszu — inaczej prognoza równa wycenie wygląda na niepoliczoną
- `ui-funkcja` `exportExcel` — formaty liczbowe w arkuszu „Podsumowanie" ustawiać PER KOMÓRKA, nie przez `getColumn().numFmt`. Kolumny niosą różne znaczenia w różnych sekcjach: D to `% wykonania` w tabeli prognozy i `Wycena` w rozbiciu po typie — format kolumnowy zamienia procent na złotówki
- `ui-funkcja` `exportExcel` — teksty w eksportach i w UI bez slangu WBS („liść", „gałąź"). Do użytkownika mówimy językiem zarządzania projektem: pozycja, rodzaj kosztów, zakres
- `ui-funkcja` `exportExcel` — zdania budowane z liczb muszą mieć osobny wariant dla stanów granicznych (zero realizacji, wycena 0 zł, budżet przekroczony). Podstawianie wartości do jednego szablonu daje „zrealizowano — budżetu" i kwoty ujemne tam, gdzie z nazwy mają być dodatnie
- `ui-funkcja` `exportExcel` — polska odmiana liczebników: po przyimku „z" zawsze dopełniacz („z 4 pozycji"), a w wyliczeniach unikać orzeczenia, bo przy zmiennej liczbie każda forma („wypadła / wypadły / wypadło") będzie błędna dla pozostałych przypadków

## 2026-08-16 — feat(materialy): rozwinięta pozycja czytelnie odcięta od tabeli (v2026.08.16.843)

### architektura / API

- **kręgosłup grupy** (`materials-group-spine`, `materials-card-surface`, `materials-group-cap`): rozwinięty liść to jeden blok — 3 px pionowy pasek biegnie przez wiersz pozycji, kartę produktu, pasek zakupów i wpisy realizacji, a domyka go pasek tej samej grubości. Karta dostała własną, jaśniejszą płaszczyznę `#182236` zamiast `bg-black/20`, która różniła się od wiersza tabeli o kilka procent krycia bieli. Niebieski, bo to strona wyceny — turkus zostaje dla zakupu/realizacji
- **jeden rozmiar tekstu w rozwiniętej pozycji** (`realization-row-font`): pola karty, wiersze propozycji i wiersze wpisów zakupowych mają `text-xs`; wcześniej wpisy szły w `text-[22px]`, a propozycje w `text-[10px]`
- `SupplierPicker` — „Dodaj po NIP" i „Wolny wpis (bez NIP)" nad listą dostawców, zaraz pod polem szukania; przy dłuższej liście były poza ekranem
- „Szukaj AI" i „Dodaj ręcznie" przy nagłówku „Propozycje produktów" zamiast przy prawej krawędzi karty
- **działania matematyczne w polach ceny i ilości** (`parse-price-input`): „=1200*1.23" zapisuje 1476. Objęte: koszt jedn. propozycji i formularza „Dodaj ręcznie", koszt jedn. karty produktu, kolumna „Koszt jedn. oferty", ilość i koszt jedn. wpisu zakupu. Wcześniej `sanitizeQtyInput` wpuszczał „=" do wszystkich tych pól, ale liczyła je TYLKO kolumna ilości — w pozostałych formuła po prostu nie zapisywała się, bez żadnego komunikatu. Testy: `test/test-price-formula.mjs` (19 przypadków, w tym `=12*alert(1)` → 12, czyli brak injectionu)

### słownik

- dodano `materials-group-spine` — kręgosłup rozwiniętej pozycji, `WbsMaterialsPanel.jsx`
- dodano `materials-card-surface` — płaszczyzna karty produktu, `WbsMaterialsPanel.jsx`
- dodano `materials-group-cap` — domknięcie grupy rozwiniętej pozycji, `WbsMaterialsPanel.jsx`
- dodano `parse-price-input` — wpis z pola ceny/ilości na liczbę, `wbsConstants.js`
- dodano `proposal-field-num` — flaga pola liczbowego propozycji, `WbsMaterialsPanel.jsx`
- dodano `realization-entry-num-keys` — pola liczbowe wpisu realizacji, `WbsMaterialsPanel.jsx`

### wytyczne

- `ui-stala` `GROUP_SPINE` — każda nowa sekcja dopinana pod rozwiniętym liściem (karta, pasek zakupów, wpisy) musi dostać ten sam kręgosłup, inaczej wypada z grupy wizualnie mimo że należy do pozycji
- `ui-wiersz` `materials-group-cap` — domknięcie renderuj ZAWSZE jako ostatni element fragmentu, nigdy jako `border-b` konkretnej sekcji: które sekcje się pokażą, zależy od `accepted` i `purchasesOpen`
- `ui-funkcja` `sanitizeQtyInput` ↔ `ui-funkcja` `parsePriceInput` — chodzą parą. Pole, które wpuszcza „=" przy wpisywaniu, MUSI liczyć formułę przy zapisie; sam `sanitizeQtyInput` daje pole, w którym da się napisać działanie, a zapis po cichu przepada

## 2026-08-16 — fix(materialy): karta pozycji i wybrana propozycja trzymają jeden oferent i jeden koszt (v2026.08.16.842)

### architektura / API

- **oferent karty schodzi na propozycję będącą produktem karty** (`mat-req-supplier-sync` w `update()`): cel wybierany kolejnością `isOffer` → `isSelected` → najstarsza, czyli tą samą co `mat-req-existing-proposal-pick`. Kopia zakupowa (`isPurchase`) i konkurencyjne oferty od innych firm zostają nietknięte — każda trzyma własnego oferenta, bo to osobne oferty
- **i w drugą stronę**: `updateProposal` przenosi oferenta na pozycję, gdy zmieniana propozycja jest produktem karty (`isOffer` albo `isSelected`); `selectProposal` i `setOffer` przenoszą go razem z ceną przy wyborze produktu. Propozycja BEZ oferenta nie kasuje oferenta karty — brak danych to nie jest informacja „nikt"
- bez tego pole rozjeżdżało się zależnie od tego, w którym z dwóch okien akurat kliknięto, choć oba opisują ten sam produkt

### poprawki

- **`ProposalRow` nadąża za zmianami przychodzącymi z zewnątrz** (`proposal-row-sync`). Stan pól wiersza zasiewał się wyłącznie przy zmianie `p.id`, więc edycja w karcie pozycji — która po stronie backendu schodzi na wybraną propozycję — nie miała jak wejść do inputa. Objaw zgłoszony przez użytkownika: karta pokazuje koszt jedn. `5000`, wiersz propozycji zostaje pusty. **W bazie obie wartości były równe od początku** (`material_requirements.budgetedPriceNetto = 5000` i `product_proposals.priceNetto = 5000` — sprawdzone na dev w `test/diag-oferent-sync.mjs`), więc to była wyłącznie warstwa widoku, nie utrata danych
- resync nadpisuje TYLKO te pola, których wartość przyszła inna niż poprzednio z propsów. To, co użytkownik właśnie wpisuje (różni się od propsów, ale propsy się nie zmieniły), zostaje nietknięte aż do zapisu na blurze — inaczej odświeżenie w trakcie pisania kasowałoby wpisywaną cenę

### słownik

- dodano `proposal-row-sync` — resync pól wiersza propozycji, `WbsMaterialsPanel.jsx`
- dodano `mat-req-supplier-sync` — zejście oferenta z karty na propozycję, `material-requirements.service.ts`

### wytyczne

- `ui-wiersz` `ProposalRow` — pola wiersza są stanem lokalnym zapisywanym na blurze, więc KAŻDE nowe pole edytowalne dopisuj do `incoming` w `proposal-row-sync`. Zasiew tylko po `[p.id]` cicho zamraża wartość: dane w bazie są poprawne, a ekran pokazuje stare
- `schema-pole` `MaterialRequirement.supplierId` ↔ `schema-pole` `ProductProposal.supplierId` — dwa okna na JEDNO pole, dopóki propozycja jest produktem karty. Zmieniając jedną stronę, sprawdź czy druga nadal się synchronizuje; rozjazd wolno mieć wyłącznie propozycjom, które produktem karty nie są

## 2026-08-16 — feat(materialy): „Oferent produktu" na pozycji i na każdej propozycji (v2026.08.16.841)

### schema.prisma

- dodano pole `supplierId` w modelu `MaterialRequirement` (`mat-req-supplier-id`) — oferent produktu POZYCJI, czyli kto nam ją zaofertował. Odpowiednik istniejącego `ProductProposal.supplierId`, tylko o poziom wyżej: karta produktu ma jeden produkt wiodący, a propozycji bywa kilka, każda od innej firmy
- dodano relację `MaterialRequirement.supplier` → `Supplier` (`mat-req-supplier`, `onDelete: SetNull`) i odwrotną `Supplier.materialRequirements` (`supplier-material-requirements`)
- migracja `20260816120000_mat_req_supplier` — `ADD COLUMN IF NOT EXISTS` + FK w bloku `DO $$` łapiącym `duplicate_object`, żeby powtórne wykonanie na bazie z ręcznie dołożoną kolumną nie wywracało deploya

### architektura / API

- **„Oferent produktu" to NIE dostawca zakupu** — rejestruje, kto przysłał ofertę, i nie przesądza, u kogo kupimy. Dostawcę zakupu zapisuje wpis realizacji (`LeafActual.supplierId`) i te dwa pola wolno mieć różne; dopiero razem odpowiadają na „kto ofertował" i „u kogo kupiliśmy"
- **pole jest w dwóch miejscach naraz**: w karcie pozycji (`product-card-supplier`, pisze `MaterialRequirement.supplierId`) i w każdym wierszu propozycji (`proposal-supplier-picker`, pisze `ProductProposal.supplierId`). Oba stoją między „Nazwa handlowa" a „Koszt jedn." (`PROPOSAL_SUPPLIER_AFTER`) — wiersz czyta się „ten produkt, od tej firmy, za tyle"
- **`POST /material-requirements/:id/proposals` przyjmuje `supplierId`** — kontroler i `addManualProposal` przepuszczają oferenta wybranego już w formularzu „Dodaj ręcznie" (dotąd trzeba było zapisać propozycję i dopiero potem wskazać, kto ją przysłał); odpowiedź dostała `include: { supplier: true }`, czyli ten sam kształt co `updateProposal`
- **`PATCH /material-requirements/:id` przyjmuje `supplierId`** — leci do kolumny przez `...rest`, dopisany do typu DTO
- **klon wersji przenosi oferenta pozycji** — `cloneVersionData` kopiuje `MaterialRequirement.supplierId` (propozycje swojego oferenta niosły już wcześniej). Bez tego snapshot wersji gubiłby autorstwo oferty
- **przywrócone to, co zniknęło ze splitem** (v839): `ProductProposal.supplierId` został wtedy w schemacie i backendzie, ale stracił UI razem z `ProductSideCard`, przez co „Dostawca wyceny" w `ComparisonPanel` zaczął się wypełniać pustką. Teraz znów jest gdzie go wpisać
- **`SupplierPicker` dostał `size`** (`md` / `sm` / `xs`, `supplier-picker-size`) i `placeholder` (`supplier-picker-placeholder`). Rozmiar zmienia WYŁĄCZNIE gęstość triggera — lista, NIP z Białej listy VAT, wolny wpis i czyszczenie działają identycznie, bo to ten sam wybór dostawcy co przy zakupie. Placeholder mówi „Kto zaofertował…" / „Oferent produktu…", żeby pole nie udawało dostawcy zakupu

### słownik

- dodano `mat-req-supplier-id`, `mat-req-supplier`, `supplier-material-requirements` — oferent na pozycji, `schema.prisma`
- dodano `proposal-supplier-picker`, `proposal-supplier-after`, `product-card-supplier` — pola oferenta w panelu, `WbsMaterialsPanel.jsx`
- dodano `supplier-picker-size`, `supplier-picker-placeholder` — nowe propsy `SupplierPicker.jsx`

### wytyczne

- `schema-pole` `MaterialRequirement.supplierId` i `schema-pole` `ProductProposal.supplierId` — to OFERENCI, nie dostawcy zakupu. Nie używaj ich do rozliczenia zakupu ani nie synchronizuj z `LeafActual.supplierId`: rozjazd między nimi jest informacją („ofertował A, kupiliśmy u B"), a nie błędem do naprawienia
- `ui-dropdown` `SupplierPicker` — nowe miejsce użycia dobiera `size` do sąsiednich pól, nie dokłada własnych klas triggera. Gdyby zabrakło rozmiaru, dopisz go do `SIZES`, żeby gęstości nie rozjeżdżały się po komponentach

## 2026-08-16 — feat(materialy): panel Materiały pokazuje tylko zapisane wpisy zakupu, bez wiersza dopisywania (v2026.08.16.840)

### architektura / API

- **`RealizationAddRow` usunięty z `WbsMaterialsPanel.jsx`**. Rozwinięta sekcja „Zakupy / wykonanie" pokazywała pod jednym kupionym materiałem drugi wiersz — pusty formularz z datą dzisiejszą, ilością 1 i skopiowanym producentem — który czytał się jak druga, niedokończona dostawa. Materiały są zestawieniem tego, co faktycznie kupiono, więc zostają w nich wyłącznie `RealizationEntryRow` (nadal w pełni edytowalne w miejscu, z kasowaniem wpisu). Dopisywanie zdarzeń żyje w zakładce Realizacja (`RealizationEntryForm`) — oba ekrany i tak pisały do tych samych `LeafActual`
- **`addActual` (`add-actual`) usunięty z panelu** — panel nie woła już `POST /leaf-actuals`; endpoint bez zmian, wywołuje go `RealizationTab`
- **przycisk „Rozlicz" / „Rozliczone" przeniesiony do `PurchasesBar`** — siedział w kolumnie `status` skasowanego wiersza, a to jedyne miejsce w Materiałach, z którego dało się oznaczyć pozycję jako rozliczoną. Zastępuje dotychczasowy sam znacznik „rozliczone" na pasku; w trybie podglądu (`readOnly`) zostaje sam znacznik. Pasek przestał być jednym wielkim `<button>` (przycisk rozliczenia nie może być zagnieżdżony w przycisku zwijania) — jest `<div>` z przyciskiem zwijania po lewej i rozliczeniem po prawej
- **pasek dostaje KAŻDY liść, także bez karty produktowej** (praca, usługa, nocleg, paliwo) — dotąd `purchasesShown = card ? purchasesOpen : true` pokazywał ich wpisy od razu, bo nie było nad czym zwijać. Bez wiersza dopisywania taki liść bez zdarzeń rozwijał się w nic; teraz zawsze widać podsumowanie i „Rozlicz"

### słownik

- usunięto `realization-add-row` (`RealizationAddRow`) i `add-actual` (`addActual`) — oba zniknęły z `WbsMaterialsPanel.jsx`

### wytyczne

- `ui-sekcja` `WbsMaterialsPanel` — dopisywanie wpisów realizacji NIE wraca do Materiałów. Nowe pola wpisu dodawaj w `RealizationTab` (wiersz wpisu + formularz) i w `RealizationEntryRow` w Materiałach (edycja istniejącego), ale bez formularza dopisywania w panelu

## 2026-08-16 — refactor(materialy): koniec splitu Wycena/Zakup — w karcie pozycji zostaje sam ProductCard (v2026.08.16.839)

### architektura / API — „Szukaj AI" deduplikuje

- **`POST /material-requirements/:id/search-products` nie dokłada drugiego rekordu tego samego produktu** (`mat-req-search-dedup`). Klucz jak przy edycji karty: producent + model bez względu na wielkość liter, w obrębie wymagania. Dedup działa w dwie strony — wobec propozycji już zapisanych i wewnątrz jednej odpowiedzi modelu (potrafi zwrócić ten sam model trzy razy, tak powstał `Hirschmann CA 3 LD ×3`)
- **istniejąca propozycja jest tylko UZUPEŁNIANA** o puste pola (link, `matchScore`, nazwa handlowa). Cena, role Wycena/Zakup, wybór i pliki to dorobek użytkownika — wyszukiwarka ich nie nadpisuje
- **endpoint zwraca KOMPLET propozycji wymagania**, nie tylko świeżo zapisane. Front podstawia odpowiedź wprost pod listę (`setProposals(data)`), więc przy dedupie zwrócenie samych nowych rekordów kasowałoby z ekranu te, które już tam były (przy okazji znika stary efekt „po wyszukaniu lista pokazuje tylko 3 nowe pozycje do czasu odświeżenia")
- diagnostyka duplikatów na produkcji: `test/prod-duplikaty-propozycji.sql` — zapytanie kandydatów do usunięcia (zostaje rekord najbogatszy, kasowane są wyłącznie kopie bez ról, dostawcy, zdjęcia, plików i bez własnej ceny)
- **sprzątnięte na produkcji (2026-08-16)**: 235 → 224 propozycji, usuniętych 11 czystych kopii po wcześniejszym zrzucie do `test/prod-propozycje-duplikaty-backup.csv`. Zostały 3 grupy „po dwa rekordy" — pary Wycena/Zakup (Avigilion 4800/4355, Schneider —/184,54, Baks 2,60/4,19), świadomie nietknięte, bo niosą cenę zakupu i dostawcę. Po sprzątaniu: zero wymagań z dwiema propozycjami `isSelected`, `isOffer` albo `isPurchase`. Bazy dev nie ruszano

### architektura / API — kolory eksportów i etapu zamówienia

- **jeden kolor na format eksportu w całej aplikacji**: Excel niebieski, PDF czerwony. Przemalowane: „Excel" w `ComparisonPanel` i `BudgetModesPanel` (emerald), „Excel" w zakładce Realizacja (emerald), „Analiza projektu do Excel" (green) i „Excel" w sekcji Materiały (emerald); „Q&A PDF" (blue), „PDF tej zakładki" w `RequirementsTab` (purple), oba „Eksport PDF" w `SchematTab` (emerald). Kolor niesie teraz format, a nie sekcję, w której przycisk stoi
- **`import` budżetu z Excela zostaje zielony** — nie jest eksportem, a jedyny przycisk wciągający dane do aplikacji nie powinien wyglądać jak wynoszący je na zewnątrz. Tak samo bez zmian „Karta katalogowa (PDF)" w karcie produktu — to podgląd cudzego pliku, nie eksport naszych danych
- **zakładki niosą etap zamówienia po akceptacji baseline** (`tab-stage-colors`): „planowanie" zielenieje (etap zamknięty — wycena stała się zobowiązaniem), „Realizacja" robi się pomarańczowa (etap bieżący). Przed akceptacją zostają jak były (cyan / teal). Kolor widać też na zakładce nieaktywnej (`idleColor`), bo to znacznik stanu zamówienia, nie podświetlenie wyboru

### architektura / API — propozycje produktów: skąd biorą się duplikaty

- **`mat-req-existing-proposal-pick`** — przy edycji produktu w karcie wyszukiwanie istniejącej propozycji (po producencie i modelu) nie miało `orderBy`, więc przy dwóch rekordach tego samego produktu Postgres zwracał dowolny: edycja potrafiła trafić w **kopię zakupową zamiast w produkt wyceny**. Kolejność ustalona: produkt wyceny → wybrany → najstarszy
- **wpis zakupu NIE tworzy propozycji** — `leaf-actuals.service.ts` nie dotyka `product_proposals`, więc dopisywanie zakupów w Realizacji nie może mnożyć produktów w karcie. Pary „ten sam produkt dwa razy" widoczne w karcie to **spadek po splicie**: kciuk „produkt Wyceny → Zakup" zakładał osobny rekord (`materializePurchaseCopy`, sam w sobie deduplikujący — powtórny klik nadpisywał kopię)

### architektura / API — układ rozwiniętego wiersza

- **kolejność w rozwinięciu liścia odwrócona: karta produktu na górze, wpisy zakupu pod nią**. Dotąd wiersze realizacji stały NAD kartą, więc rozwinięcie zaczynało się od zakupów, choć czyta się je dopiero po tym, co miało być kupione
- **nowy `PurchasesBar`** (`purchases-bar`) — pasek „Zakupy / wykonanie" pod kartą: przełącznik sekcji wpisów i zarazem jej podsumowanie (Σ wpisów wobec planu, liczba wpisów w polskiej odmianie przez `entriesLabel`, wartość zakupu, znacznik „rozliczone"). Sekcja jest **domyślnie zwinięta** (`wbs-materials-purchases-open`, pamiętana w `localStorage` pod `wbsPurchasesOpen`), bo rozwinięcie wiersza służy najpierw karcie, a wpisy dopisuje się świadomie
- **klik w kolumnę „Zakup / wykonanie" otwiera wiersz RAZEM z sekcją wpisów** (`onOpenPurchases`) — licznik jest skrótem do zakupów, więc nie może kończyć się na rozwinięciu samej karty; kolejny klik na otwartym wierszu zwija sekcję
- **liść bez karty produktowej (praca, usługa) nie dostaje paska** — nie ma nad czym zwijać, więc jego wpisy pokazują się od razu po rozwinięciu wiersza (`purchasesShown`)

### architektura / API

- **`BaselineSplitCard` i `ProductSideCard` usunięte** z `WbsMaterialsPanel.jsx`. Rozwinięcie liścia — i w zakładce Materiały (`wbs-materials-product-card`), i w drzewie WBS (`MaterialReqExpandPanel` w `WBSHybridTable.jsx`) — pokazuje teraz jedną kartę produktu `ProductCard` z wyszukiwarką AI, czyli dokładnie to, co dawała strona „Wycena" splitu. Podział procesu: **Wycena** = logistyk dobiera propozycje materiałowe w `wbs.materials`, **Realizacja** = wpisuje konkretne kupione materiały. Skoro zakup ma własne wiersze wpisów, druga kolumna karty nie miała już czego trzymać
- **wiersze realizacji w panelu Materiały zostają bez zmian** — `RealizationEntryRow`, `RealizationAddRow`, licznik „Zakup / wykonanie" i kolumny `baselineOnly` działają jak dotąd; karta produktu wraca pod nie jako stały (nie zwijany) blok
- **`ProductCard` przejmuje blokadę baseline** (`product-card-offer-lock`) — dotąd zamrożenie po akceptacji miała tylko strona „Wycena" splitu. Pole „Koszt jedn.", wybór propozycji (`select` ustawia `isOffer` i cenę) oraz przypięcie/odpięcie pozycji z oferty przechodzą przez modal `OfferLockGuard`; bez tego użytkownik dostawał surowe 403 z `assertOfferEditable`
- **`ProductProposal.isPurchase` / `purchasePriceNetto` zostają w schemacie i w backendzie** — endpointy `set-purchase` / `clear-purchase` i sumy `budget-sums` nie są ruszane, bo czytają je `ComparisonPanel` i kafle Budżetu; zniknął tylko UI, który je ustawiał ręcznie w splicie. Skutek do świadomego przyjęcia: **dostawca produktu wyceny (`ProductProposal.supplierId`) nie ma już własnego pola** — `SupplierPicker` stał wyłącznie w `ProductSideCard`. Dostawcę wpisuje się teraz przy wpisie realizacji; w `ComparisonPanel` kolumna „Dostawca wyceny" pozostanie pusta dla pozycji wycenianych po tej zmianie

### słownik

- usunięto `baseline-split-card`, `baseline-split-open`, `baseline-split-qty`, `baseline-split-techspec-pending`, `baseline-split-copy-to-purchase`, `baseline-split-copy-supplier-to-purchase`, `product-side-card`, `product-side-card-lock`, `product-side-card-pending-writes`, `product-side-card-ensure-proposal`, `product-side-card-fork-purchase`, `product-side-card-supplier-change`, `product-side-card-price-formula`, `product-side-card-delete-product`, `product-side-card-search-ai`, `product-side-card-offer-price-fallback`
- usunięto martwą sekcję „Moduł split ProductCard — baseline vs żywa karta (Faza 6)" — wszystkie jej anchory (`split-*` w `WBSHybridTable.jsx`) zniknęły z kodu już przy wprowadzeniu `BaselineSplitCard` (v718), a wpisy zostały w indeksie
- dodano `product-card-offer-lock` — props `ProductCard.offerLocked` + `lockProps`, oraz `wbs-materials-product-card` — miejsce osadzenia karty w rozwiniętym wierszu Materiałów
- dodano `purchases-bar` (`PurchasesBar`), `wbs-materials-purchases-open` (`purchasesOpen`), `wbs-materials-toggle-purchases` (`togglePurchases`), `pl-entries-label` (`entriesLabel`)
- dodano `tab-stage-colors` (kolory zakładek wg etapu), `mat-req-existing-proposal-pick` (wybór propozycji przy edycji karty) i `mat-req-search-dedup` (deduplikacja wyników „Szukaj AI")

### wytyczne

- `ui-karta` `ProductCard` — jedyna karta produktu w projekcie; osadzana w rozwinięciu wiersza Materiałów i w rozwinięciu liścia drzewa WBS. Nie dokładać do niej strony „zakupowej" — zakup żyje we wpisach realizacji (`LeafActual`)
- `ui-sekcja` `PurchasesBar` — rozwinięty wiersz liścia ma stałą kolejność: karta produktu (wycena) → pasek zakupów → wpisy. Nowe elementy rozwinięcia dokładać zgodnie z tą osią czasu, nie nad kartą
- `ui-przycisk` eksporty — kolor niesie FORMAT: Excel = niebieski (`blue-500/10` + `blue-300`), PDF = czerwony (`red-500/10` + `red-300`). Nowy przycisk eksportu bierze kolor z formatu, nie z palety swojej sekcji
- `schema-model` `ProductProposal` — każda ścieżka tworząca propozycję musi najpierw sprawdzić, czy wymaganie nie ma już tego producenta i modelu (klucz: producent + model, case-insensitive). Robi to `searchProducts` (`mat-req-search-dedup`) i edycja karty; przy szukaniu rekordu do nadpisania stosować `orderBy` preferujący `isOffer`, nigdy „pierwszy z brzegu". Sprzątając duplikaty NIGDY nie kasować rekordu z rolą `isOffer`/`isPurchase`, z dostawcą, zdjęciem albo własną ceną — para Wycena/Zakup to jedyny nośnik ceny zakupu sprzed wpisów realizacji
- `schema-pole` `ProductProposal.isPurchase` — od tej wersji ustawiany wyłącznie przez backend (kopie, migracje danych), nie ma UI, który by go zmieniał. Konsumenci (`ComparisonPanel`, `budget-sums`, `purchaseUnitOf`) mają traktować brak produktu zakupu jako normalny stan i sięgać po wpisy realizacji

## 2026-08-15 — feat(realizacja): filtr roli w backendzie, panel porównawczy w zakładce, zakres wpisu dla liści bez karty (v2026.08.15.833)

### architektura / API — filtr po roli PO STRONIE BACKENDU

- **`GET /orders/:nodeId/comparison` zwraca wiersze zależnie od roli** (`comparison-role-filter`) — manager i admin dostają wszystkie typy liści, każda inna rola wyłącznie materiał i sprzęt. KPI (sumy, Δ, pokrycie, liczniki odchyleń) liczą się już z wierszy, które rola faktycznie dostała: na zamówieniu CMC manager widzi 80 pozycji i 415 327,68 zł wyceny, logistyk 37 pozycji i 229 150,68 zł
- **`GET /leaf-actuals/order/:nodeId` filtruje dziennik tak samo** (`leaf-actuals-role-filter`) — wpisy z liści pracy, usługi, noclegu i paliwa nie wychodzą poza managera. Typ bierzemy ze WSZYSTKICH klonów korzenia i wymagamy, żeby każdy był otwarty: przetypowanie pozycji w nowej wersji ma zamykać wpis, nie otwierać
- wspólne `OPEN_LEAF_TYPES` / `isOpenLeafType` / `isManagerRoles` w `common/leaf-types.util.ts` — jedna lista dla obu endpointów, lustro `OPEN_LEAF_TYPES` z `realizationShared.js`
- zawężenie w komponentach ZOSTAJE (zakładka Realizacja, `ComparisonPanel`) — backend egzekwuje, front nie pokazuje pustych kolumn; nowy test `test/test-role-filter.mjs` sprawdza obie warstwy na żywym API dla tokenu admina i logistyka
- **`GET /wbs-nodes/unified/:nodeId` celowo BEZ filtra** — stoi na nim edytor struktury WBS i sumy budżetu, więc wycięcie z niego węzłów zmieniałoby hierarchię i kwoty planu, nie tylko widoczność kosztów własnych

### architektura / API — eksport Excel z zakładki Realizacja

- **przycisk „Excel" w nagłówku tabeli realizacji** (`realization-export-excel`) — eksportuje DOKŁADNIE to, co widać: wiersze po wyszukiwarce, filtrach kolumn i sortowaniu, zawężone rolą (praca, usługa, nocleg i paliwo wchodzą wyłącznie u managera). Arkusz „Realizacja" ma komplet kolumn ekranu plus znacznik `Rozliczone`
- nazewnictwo stron: **„zakup" tylko tam, gdzie faktycznie się kupuje** — kolumny i wiersze zbiorcze obejmujące wszystkie typy liści mówią „realizacja" (`Koszt jedn. realizacji`, `Koszt całk. realizacji`, kolumna `Realizacja` w rozbiciu po typie), bo pracy i usługi się nie kupuje
- **drugi arkusz „Podsumowanie"** — globalne porównanie (koszt całkowity wyceny, realizacji, Δ, Δ%), pokrycie (pozycje w widoku, rozliczone, udział rozliczonych, liczba wpisów), rozbicie po typie pozycji oraz metryczka widoku: zamówienie, data, stan baseline, użyte filtry i **zakres widoku** („wszystkie typy liści" / „materiały i sprzęt bez kosztów własnych"). Bez tej linijki nie dałoby się później odpowiedzieć, czy w pliku nie ma robocizny, bo jej nie było, czy dlatego, że rola jej nie widziała
- żywe formuły zgodnie z zasadą eksportów: Δ ilość `=I−G`, wartość wyceny `=G*K`, Δ wartość `=N−M`, sumy `SUM`, a rozbicie po typie przez `SUMIF`/`COUNTIF`/`COUNTIFS` po arkuszu „Realizacja". Koszt zakupu zostaje wartością — to suma wpisów o różnych cenach, nie iloczyn
- **`ComparisonPanel` NIE trafia do zakładki Realizacja** — próbnie osadzony, zdjęty jako klon tabeli, która stoi obok. Komponent zostaje bez zmian tam, gdzie był (Planowanie, Szybkie wyceny); wraz z nim wycofane `visibleTypes` i `kpiOf`, bo zawężanie po stronie przeglądarki zastąpił filtr w backendzie

### schema.prisma

- dodano pole `scope` w modelu `LeafActual` — zakres TEGO zdarzenia dla liści bez karty produktowej (praca, usługa, nocleg, paliwo). Kolumna „Produkt" była dla nich martwa: nad robocizną nie ma czego wpisać w „producenta", a rodzaj wykonanej pracy nigdzie nie siadał. Jedno wolne pole zamiast pary producent + model — przy pracy nie ma czego rozbijać na markę i typ. Migracja `20260815120000_leaf_actual_scope`, kolumna nullowalna, bez backfillu

### architektura / API

- **kolumna „Produkt" → „Produkt / zakres"** w zakładce Realizacja. Wiersz wpisu pokazuje producenta i model tam, gdzie liść ma kartę (materiał, sprzęt), a jedno pole „zakres" dla pozostałych typów; ten sam przełącznik steruje polem nr dokumentu (`hasDoc` → `hasCard` w `RealizationEntryLine` i `RealizationEntryForm`). W wierszu POZYCJI kolumna pokazuje wtedy zakresy zebrane z wpisów, tak jak dostawca i dokument
- to samo w panelu Materiały (`RealizationAddRow`, `RealizationEntryRow`) — oba widoki piszą do tych samych wpisów, więc pole musi być w obu, inaczej zakres dałoby się wpisać tylko z jednego ekranu
- `scope` wchodzi do wyszukiwarki nagłówka i do filtra kolumny „Produkt / zakres" — filtr sięga i po produkt z wyceny, i po zakres z wpisów, bo kolumna jest jedna
- **eksport XLSX wpisów realizacji nadal wypisuje producenta i model** — dla pracy i usług te kolumny zostają puste, zakres do arkusza jeszcze nie wchodzi

### architektura / API — poprawki z tej samej sesji

- **usunięcie OSTATNIEGO wpisu zdejmuje z pozycji znacznik `realizationClosed`** (`realization-reopen-on-empty` w `deleteActual`). Zgłoszony objaw: po rozliczeniu pozycji i skasowaniu jej wpisu kolumna „Δ ilość" pokazywała wartość UJEMNĄ (minus cały plan), pasek stał na 100%, a wiersz nadal był podpisany „rozliczone" — czytało się to jak błąd danych. Skoro kasujemy zdarzenie, na którym stało rozliczenie, wracamy do stanu „nic się nie wydarzyło". Znacznik zdejmowany jest ze WSZYSTKICH klonów liścia (wpisy wiszą po korzeniu `sourceWbsNodeId`, flaga po węźle wersji); świadome „rozliczam mimo braku dostawy" nadal ustawia przycisk „Rozlicz"
- `setClosed(node, closed)` wydzielone z `toggleClosed` — ten sam PATCH `/leaf-actuals/close/:id` wołają teraz przełącznik i automatyczne wznowienie po usunięciu wpisu
- **cała kolumna „Koszt całkowity" na czerwono** — wycena jaśniejszym odcieniem (`text-red-300`), faktyczny zakup mocniejszym (`text-red-400`), tak samo w wierszu pozycji, w wierszu wpisu i w stopce „Razem". Δ zostaje kolorowana wg znaku (teal przy oszczędności, czerwień przy przekroczeniu), bo niesie ocenę, a nie kwotę
- **wejście w pole wpisu zaznacza CAŁĄ jego treść** (`selectAllOnFocus`) — myszą tak samo jak Enterem z pola obok. Wpisy poprawia się przez nadpisanie, więc klik stawiający kursor w środku wartości wymuszał ręczne kasowanie
- **przycisk zapisu wpisu nazwany czynnością** — „dopisz" → „Dodaj zakup" (`ADD_ENTRY_LABEL`), jedna etykieta nad KAŻDYM typem liścia. Rozróżnienie zakup/wykonanie zostaje w etykiecie nad datą (`newEntryLabel`). `thisEntryPhrase` usunięty, bo po zmianie treści pytania nie miał już użycia
- **nowa treść pytania o produkt z wyceny**: „Czy zakupiłeś ten sam co wyceniany produkt? / Wypełnić dane zakupionego produktu danymi z wyceny?". Modal pojawia się wyłącznie nad materiałem i sprzętem (praca i usługa nie mają karty produktowej, więc `offerProductOf` zwraca `null`), więc treść mówi wprost o zakupie i nie potrzebuje wariantu dla wykonania
- nowy test `test/test-realization-close-delete.mjs` — przechodzi po API całą drogę zgłoszenia (wpis → „Rozlicz" → usunięcie wpisu → wznowienie) i sprawdza stan po każdym kroku; sprząta po sobie. `test/test-realization-render.mjs` sprawdza dodatkowo kolory strony zakupu i to, że pozycja bez wpisów nie pokazuje ujemnej „Δ ilość" ani podpisu „rozliczone"

### słownik

- dodano `open-leaf-types`, `is-open-leaf-type`, `is-manager-roles`, `comparison-role-filter`, `leaf-actuals-role-filter`, `realization-export-excel`, `realization-comparison-section`, `realization-comparison-toggle`, `leaf-actual-scope`, `leaf-actual-input-scope`, `realization-product-col`, `realization-entry-scope`, `realization-select-all-on-focus`, `realization-set-closed`, `realization-reopen-on-empty`, `realization-delta-qty-rule`
- zmieniono `realization-entry-noun` — `thisEntryPhrase` zastąpiony przez `addEntryLabel`

### wytyczne

- `ui-funkcja` `deleteActual` — pozycja bez ani jednego wpisu nie może zostać „rozliczona" automatycznie. Znacznik `realizationClosed` ma pochodzić z decyzji użytkownika, nie zostawać po skasowanych danych; inaczej wiersz pokazuje pełne wykonanie i ujemną Δ wobec planu
- `schema-pole` `WbsNode.realizationClosed` — siedzi na WĘŹLE wersji, a wpisy `LeafActual` po KORZENIU klonu (`sourceWbsNodeId ?? id`). Każda operacja masowa na flagach musi iść po wszystkich węzłach danego korzenia, nie po pojedynczym `node.id`
- `schema-pole` `LeafActual.scope` — wypełniamy WYŁĄCZNIE dla liści bez karty produktowej (`TYPE_META[type].hasCard === false`). Materiał i sprzęt trzymają produkt w `manufacturer` + `model`; mieszanie tych trzech pól w jednym wierszu zabiera możliwość raportu po producencie
- `back-stala` `OPEN_LEAF_TYPES` — lista żyje w dwóch miejscach (`common/leaf-types.util.ts` i `realizationShared.js`) i MUSI mówić to samo. Dodanie typu liścia widocznego dla wszystkich ról wymaga zmiany w obu plikach naraz
- `back-endpoint` dane realizacji — każdy nowy endpoint oddający koszty liści (dziennik, porównanie, eksport) filtruje po roli SAM. Zawężenie w komponencie jest wygodą użytkownika, nie zabezpieczeniem
- `ui-funkcja` `exportExcel` w Realizacji — eksport bierze `rows`, czyli stan PO filtrach i sortowaniu, nigdy surowej listy liści. Arkusz ma odpowiadać ekranowi, a metryczka „Zakres widoku" ma mówić, czego w pliku nie ma
- `ui-zakladka` `RealizationTab` i `ui-sekcja` `WbsMaterialsPanel` — piszą do tych samych `LeafActual`. Nowe pole wpisu dodawaj w OBU naraz (wiersz istniejącego wpisu, wiersz dopisywania, `addActual`), inaczej dane da się wprowadzić tylko z jednego ekranu

## 2026-08-15 — fix(realizacja): martwy `commentRef` w formularzu wpisu, test renderu obejmuje podkomponenty (v2026.08.15.826)

### architektura / API

- **naprawiony drugi biały ekran** — przy przenoszeniu komentarza wpisu spod kolumny „Nazwa" pod „Komentarz" została stara referencja `ref: commentRef`, choć `commentRef` był w tym samym commicie przemianowany na `firstFieldRef`. `RealizationEntryForm` wywalał się z `ReferenceError: commentRef is not defined` przy każdym otwarciu formularza
- **`RealizationRow`, `RealizationEntryLine`, `RealizationEntryForm`, `RealizationExpandPanel` i `COL_DEFS` wyeksportowane** — wyłącznie na potrzeby `test/test-realization-render.mjs`. Renderują się dopiero po rozwinięciu pozycji albo po otwarciu formularza, więc SSR samej zakładki nigdy do nich nie docierał; oba białe ekrany siedziały właśnie tam. Poza testem nic ich nie importuje, zakładka nadal wychodzi domyślnym eksportem
- test renderu pokrywa teraz każdy podkomponent osobno (wiersz pozycji w trybie edycji i podglądu, wiersz wpisu, formularz dla zakupu z produktem z wyceny i dla wykonania bez produktu, rozwinięcie z kartą i bez) oraz sprawdza na wyrenderowanym HTML-u zachowania z ostatnich zmian: liczbę okien `data-entry-field` (trasa Entera), PUSTY koszt jedn. w nowym wpisie, przepisanie producenta i modelu z wyceny, autora i nr dokumentu w wierszu wpisu. Zweryfikowany na żywym błędzie — po tymczasowym przywróceniu `commentRef` test wywala się z tym samym `ReferenceError`
- **poprawiony rodzaj gramatyczny etykiet** — nagłówek formularza sklejał `nowy ${entryNoun(type)}`, co nad pozycjami typu praca i usługa dawało „nowy wykonanie"; tak samo pytanie o produkt mówiło „Czy ten wykonanie…". Rzeczownik (`entryNoun`, prefiks linii w komentarzu pozycji) jest teraz oddzielony od form z zaimkiem i przymiotnikiem: `newEntryLabel` → „Nowy zakup" / „Nowe wykonanie", `thisEntryPhrase` → „ten zakup" / „to wykonanie"

### wytyczne

- `ui-zakladka` `RealizationTab` — podkomponentów renderujących się warunkowo (rozwinięcie, formularz) nie pokrywa SSR całej zakładki, bo bez DOM-u `useEffect` nie odpala i widok zatrzymuje się na spinnerze. Każdy taki podkomponent ma mieć własny przypadek w `test/test-realization-render.mjs` — inaczej błąd w nim wychodzi dopiero jako biały ekran u użytkownika
- `ui-stala` `entryNoun` — to SAM rzeczownik, do prefiksu linii komentarza. Do tekstu z zaimkiem lub przymiotnikiem używaj `newEntryLabel` albo `thisEntryPhrase`; „zakup" jest rodzaju męskiego, „wykonanie" nijakiego, więc sklejanie ich z jedną formą zawsze psuje połowę przypadków

## 2026-08-15 — fix(realizacja): pusta strona na zakładce Realizacja + test renderu (v2026.08.15.825)

### architektura / API

- **naprawiona pusta strona** — `appendEntryComment` miał `saveComment` w tablicy zależności `useCallback`, a `saveComment` było zadeklarowane 67 linii NIŻEJ w ciele komponentu. Tablica zależności jest wyliczana w trakcie renderu, więc `const` wpadał w martwą strefę i każdy render kończył się `ReferenceError: Cannot access 'saveComment' before initialization` — biały ekran. `saveComment` przeniesione ponad `appendEntryComment`
- nowy test `test/test-realization-render.mjs` — renderuje `RealizationTab` i `WbsMaterialsPanel` przez `renderToString` (react-dom/server) na bundlu z esbuilda. Łapie DOKŁADNIE tę klasę błędów, której `vite build` nie widzi: martwą strefę `const`, brakujące importy komponentów i wyjątki w ciele komponentu. Zweryfikowany na żywym błędzie — po tymczasowym przywróceniu złej kolejności test się wywala z tym samym `ReferenceError`
- test renderuje `WbsMaterialsPanel` z `externalWbsNodes` (ten props omija stan ładowania, więc powstaje prawdziwa tabela z wierszami) i sprawdza, że wyniesienie `TYPE_META`, `realizationOf`, `getParentPath`, `REAL_STATE` i formaterów do `realizationShared.js` nie rozwaliło panelu: wiersze pozycji, ścieżka rodzica, kolumny realizacji przy `accepted`, podpis „rozliczone" i format kwot `pl-PL`

### wytyczne

- `ui-zakladka` komponenty React — `vite build` NIE wykrywa użycia stałej przed deklaracją w ciele komponentu; to przechodzi build i daje biały ekran dopiero w przeglądarce. Po każdej zmianie w `RealizationTab` albo `WbsMaterialsPanel` uruchamiaj `node test/test-realization-render.mjs`. Praktyczna zasada: `useCallback`/`useMemo` deklaruj w kolejności zależności — funkcja używana w tablicy zależności innej musi stać wyżej

## 2026-08-15 — feat(realizacja): Enter przechodzi po oknach wiersza, komentarz wpisu w dzienniku pozycji (v2026.08.15.824)

### architektura / API

- **Enter przechodzi do kolejnego okna wiersza zakupu** zamiast kończyć edycję (`focusNextInRow`). Kolejność bierze się z DOM-u, więc idzie dokładnie za kolejnością kolumn i nie ma osobnej listy do utrzymania przy dodawaniu kolumny; pola oznaczone są `data-entry-field`. Na ostatnim oknie Enter zapisuje wpis (formularz) albo robi blur, czyli commit pola (istniejący wpis). Kursor po otwarciu formularza startuje w PIERWSZYM oknie (data), nie w komentarzu — inaczej Enter zapisywałby wpis od razu, bo komentarz jest teraz ostatni
- **komentarz wiersza zakupu przeniesiony pod kolumnę „Komentarz"** (był pod „Nazwą"). To ta sama treść, która dopisuje się do komentarza pozycji, więc musi stać w tej samej pionowej linii. Kolumna „Nazwa" zostaje w wierszu wpisu pusta
- **komentarz nowego wpisu dopisuje się do komentarza POZYCJI** (`appendEntryComment`) jako osobna linia `zakup: <treść>` — dla pracy i usług `wykonanie: <treść>`, zgodnie z `entryNoun`. Idzie przez `saveComment`, więc od razu trafia do `WbsNode.comment` i rozgłasza `wbs-comment-changed`: ta sama treść jest widoczna w WBS, w panelu Materiały i na markerze schematu, bez wchodzenia w rozwinięcie pozycji
- dopisywanie działa WYŁĄCZNIE przy dodaniu wpisu, nigdy przy jego późniejszej edycji — komentarz pozycji jest dziennikiem tego, co się wydarzyło, a nie kopią bieżącej treści wpisu. Poprawka wpisu po fakcie nie przepisuje historii i nie dokleja drugiej linii

### słownik

- dodano `realization-enter-next-field`, `realization-append-entry-comment`

### wytyczne

- `ui-funkcja` `focusNextInRow` — nowe okno w wierszu zakupu musi dostać atrybut `data-entry-field`, inaczej wypadnie z trasy Entera. Kolejności nie utrzymujemy w kodzie: wynika z kolejności `COL_DEFS`, bo `querySelectorAll` idzie po DOM-ie
- `ui-funkcja` `appendEntryComment` — komentarz pozycji jest DZIENNIKIEM zdarzeń, nie lustrem ostatniego wpisu. Dopisujemy przy tworzeniu, nigdy przy edycji ani przy usuwaniu; nie parsujemy tych linii z powrotem na wpisy

## 2026-08-15 — feat(realizacja): kolumna Komentarz, pytanie o produkt z wyceny, cena bez podpowiedzi (v2026.08.15.823)

### architektura / API

- **kolumna `comment` „Komentarz"** w tabeli realizacji — to samo pole `WbsNode.comment` co kolumna „Komentarz" w `WBSHybridTable` i w panelu Materiały, ta sama `AutoResizeTextarea`, zapis na blur przez `PATCH /wbs-nodes/:id`. Filtrowalna i sortowalna jak reszta kolumn
- **synchronizacja komentarza obustronna** — dotąd `WBSHybridTable`, `MarkerDetailsPanel`, `SchematTab` i panel Materiały tylko ROZGŁASZAŁY `wbs-comment-changed`, a Materiały nie słuchały wcale. Zakładka Realizacja robi oba kierunki: `saveComment` wysyła PATCH i rozgłasza zdarzenie (dociera do markera schematu i wiersza WBS), a `realization-comment-listener` przyjmuje zmiany z tamtych widoków i aktualizuje wiersz bez przeładowania tabeli. Bufor `commentVal` z `commentFocus` pilnuje, żeby komentarz zmieniony równolegle w WBS nie skasował tego, co się właśnie pisze
- **pytanie „ten sam produkt co w wycenie?" przy nowym wpisie** — `openEntryForm` sprawdza, czy pozycja ma produkt po stronie wyceny (`offerProductOf`: propozycja `isOffer`, fallback na produkt katalogowy wymagania). Jeśli tak, pyta przed otwarciem formularza: „OK" przepisuje producenta, model i dostawcę z wyceny, „Anuluj" zostawia pola puste (zamiennik wpisuje się ręcznie). Bez produktu po stronie wyceny pytania nie ma — formularz otwiera się pusty. Na produkcji dotyczy 19 z 37 kart (17 z opisem produktu)
- **koszt jedn. nowego wpisu NIE jest podpowiadany** — dotąd wchodziła cena z poprzedniego wpisu, a przy pierwszym z wyceny. Wpis zapisywał się wtedy kwotą, której nikt nie przeczytał, a to są dane rozliczeniowe idące do `AuditLog`. Teraz pole zostaje puste także przy odpowiedzi „ten sam produkt" — cena musi być wpisana świadomie. Ilość dalej podpowiada brakującą do planu (to nie jest kwota)
- wiersz wpisu trzyma swój komentarz pod kolumną „Nazwa" (jak dotąd); kolumna „Komentarz" należy do POZYCJI, nie do pojedynczej dostawy, więc w wierszach wpisów zostaje pusta
- test `test/test-realization-tab.mjs` rozszerzony o round-trip `PATCH /wbs-nodes {comment}` z przywróceniem oryginalnej wartości oraz o sprawdzenie, że propozycje `isOffer` niosą producenta, model i dostawcę w relacji

### słownik

- dodano `realization-comment-col`, `realization-row-comment`, `realization-save-comment`, `realization-comment-listener`, `realization-form-seed`, `realization-offer-product`, `realization-open-entry-form`, `realization-entry-form-no-price`

### wytyczne

- `ui-input` `unitCost` wpisu realizacji — pole ceny w formularzu nowego wpisu NIGDY nie jest wypełniane domyślną wartością (ani z wyceny, ani z poprzedniej dostawy). Kwota trafia do `AuditLog` i do rozliczenia zamówienia, więc musi przejść przez świadomą decyzję. Podpowiadać wolno tylko dane opisowe: producenta, model, dostawcę — i to po potwierdzeniu
- `ui-hook` `wbs-comment-changed` — każdy nowy widok pokazujący `WbsNode.comment` ma robić OBA kierunki: rozgłaszać po zapisie i nasłuchiwać cudzych zmian. Sam dispatch bez listenera zostawia widok ze starym komentarzem do przeładowania

## 2026-08-15 — feat(realizacja): wspólna kolejność kolumn, koszt całkowity i „+" po lewej (v2026.08.15.822)

### architektura / API

- **wpisy realizacji renderują się jako wiersze POTOMNE tabeli głównej** (`RealizationEntryLine`, `RealizationEntryForm` mapują po tej samej liście `COL_DEFS` co wiersz pozycji), a nie w osobnej pod-tabeli w rozwinięciu. Kolejność kolumn jest wspólna z definicji, nie z ręcznego dopasowania: data pod „Przedmiot projektu", komentarz pod „Nazwą", producent i model pod „Produktem", dostawca pod „Dostawcą", nr FV/PZ pod „Dokumentem", ilość pod „Zakup / wykonanie", koszt jedn. pod „Koszt jedn. zakupu", wartość pod „Kosztem całkowitym". Kolumny planu (`qty`, `deltaQty`, `price`) zostają w wierszu wpisu puste
- to samo naprawia **przypisywanie dostawcy po NIP** w zakładce Realizacja: `SupplierPicker` (wybór z rejestru, „Dodaj po NIP" z Białej listy VAT, wolny wpis bez NIP) renderuje listę jako `absolute` w `relative`, więc w poprzedniej, zagnieżdżonej pod-tabeli z `overflow-x-auto` dropdown był przycinany. Po przeniesieniu wpisów do tabeli głównej działa tak samo jak w panelu Materiały — kod pickera jest jeden i wspólny, nie było czego duplikować
- **przycisk dopisania wpisu przeniesiony na lewo** — sam „+" obok strzałki rozwijania w pierwszej kolumnie wiersza (`realization-add-button`), zamiast etykietowanego przycisku po prawej. Etykieta powtarzałaby się w każdym wierszu; rodzaj zdarzenia („Nowy zakup" / „Nowe wykonanie") niesie tooltip
- **nowa kolumna `total` „Koszt całkowity"** — koszt całkowity pozycji po stronie wyceny i po stronie zakupu, z odchyleniem pod spodem, w jednej kolumnie zamiast trzech osobnych (`planValue`, `realValue`, `deltaValue` usunięte). Sortowanie po tej kolumnie idzie odchyleniem — to pytanie, które się jej zadaje
- **stopka „Razem"** (`realization-totals-row`) — podsumowanie kosztów całkowitych wyceny i zakupów dla wszystkich WIDOCZNYCH wierszy (po filtrach), przyklejona do dołu tabeli. `sticky` siedzi na komórkach, nie na `<tfoot>` — przyklejanie samego elementu grupującego nie jest wspierane spójnie między przeglądarkami
- nowe kolumny `product` (produkt z wyceny), `supplier` i `doc` (dostawca i numery dokumentów z wpisów realizacji, zwinięte do „pierwszy +N") — potrzebne, żeby wiersz wpisu miał pod czym umieścić swoje pola; typ pozycji zszedł z osobnej kolumny pod nazwę
- rozwinięcie pozycji (`RealizationExpandPanel`) zostaje nagłówkiem: wymagania techniczne, podgląd produktu i przycisk „Rozlicz". Wpisy są pod nim, w tabeli głównej

### słownik

- dodano `realization-total-col`, `realization-add-button`, `realization-tab-entry-rows`, `realization-totals-row`
- usunięto (scalone w `realization-total-col`) — kolumny `planValue`, `realValue`, `deltaValue` nie mają już osobnych wpisów

### wytyczne

- `ui-stala` `COL_DEFS` — wiersz wpisu realizacji mapuje po TEJ SAMEJ liście kolumn co wiersz pozycji. Nowa kolumna = jeden `case` w `RealizationEntryLine` i w `RealizationEntryForm`; nie wolno renderować wpisów w osobnej tabeli, bo kolejność natychmiast się rozjeżdża
- `ui-sekcja` `SupplierPicker` — lista rozwija się jako `absolute`, więc nie wolno go osadzać w kontenerze z `overflow-hidden`/`overflow-x-auto`; dropdown zostaje wtedy przycięty i wygląda jakby wyboru dostawcy w ogóle nie było

## 2026-08-15 — feat(realizacja): zakładka Realizacja z płaską tabelą wszystkich liści (v2026.08.15.821)

### architektura / API

- nowa zakładka **Realizacja** (`RealizationTab`) na węźle `type=order`, obok „planowanie". Zawiera sekcję **Tabela realizacji**: płaska lista WSZYSTKICH liści kosztowych zamówienia z porównaniem zakupu do wyceny. Nie zakłada ani nie edytuje kart produktowych — służy wyłącznie rozliczaniu tego, co się wydarzyło. Bez `BaselineSplitCard`: realizacja nie zmienia wyceny
- kolumny tabeli (`COL_DEFS`) czytają się parami „plan → wykonanie": `parent`, `name`, `type`, `qty`, `realization` (Σ wpisów / plan z paskiem), `deltaQty`, `price`, `purchasePrice`, `planValue`, `realValue`, `deltaValue`, `actions`. Sortowanie po każdej, filtr per kolumna i zmiana szerokości — jak w panelu Materiały
- **filtr w nagłówku strony działa** — `searchQuery` z `DashboardPage` sięga nazwy, ścieżki, typu, produktu, wymagań technicznych i komentarza pozycji ORAZ treści WPISÓW (nr FV/PZ, dostawca, producent, model, komentarz), bo pozycję szuka się najczęściej po numerze faktury. Placeholder wyszukiwarki dla `activeTab='realization'`: „Szukaj po pozycji, produkcie, dostawcy, nr FV…"
- **nowy zakup jako przycisk** (`RealizationEntryForm`), nie stale widoczny wiersz: tabela czyta się jako zestawienie, a dopisywanie jest świadomą czynnością. Przycisk siedzi w kolumnie `actions` wiersza i w nagłówku dziennika w rozwinięciu; nazwa zależy od typu liścia — „Nowy zakup" dla materiału i sprzętu, „Nowe wykonanie" dla pracy i usługi. Enter zapisuje i zostawia formularz otwarty z kursorem w komentarzu. Domyślna ilość = brakująca do planu (nie sztywna 1)
- rozwinięcie wiersza (`RealizationExpandPanel`) zostawia **rozwijalne wymagania techniczne** (edytowalne, PATCH `/material-requirements/:id`) i **podgląd produktu** (`RequirementImageBox`, wklejanie Ctrl+V) — przy dopisywaniu zakupu trzeba wiedzieć, co miało być kupione. Pod spodem dziennik wpisów jako osobna tabela z własnymi nagłówkami (data, komentarz, dostawca, dokument, producent, model, ilość, koszt jedn., wartość), edytowalny w miejscu, oraz przycisk „Rozlicz"
- **liście inne niż materiał i sprzęt widoczne tylko dla managera** — `OPEN_LEAF_TYPES` = `['material','equipment']`; praca, usługa, nocleg i paliwo to koszty własne firmy i pokazują się wyłącznie roli ADMIN/MANAGER. Filtr działa na etapie budowania listy liści, więc pozycje nie wchodzą też do sum w nagłówku ani do wyszukiwarki. Na danych produkcyjnych: 80 pozycji dla managera, 37 dla logistyka
- zakładka niewidoczna dla pracownika (`cond: isOrder && !isWorker`); dopisywać może ADMIN/MANAGER/LOGISTYK (jak `@Roles` w `LeafActualsController`), reszta ma widok „tylko podgląd"
- nowy moduł `realizationShared.js` — meta typów, statusów i cała arytmetyka realizacji (`realizationOf`, `purchaseUnitOf`, `wbsRootOf`, `planUnitOf`, `leafNodesOf`, `buildCardMap`, `REAL_STATE`, formatery) wyjęte z `WbsMaterialsPanel` do wspólnego pliku. Oba widoki liczą z tych samych wpisów `LeafActual` — dwie kopie `realizationOf` znaczyłyby, że jeden ekran pokazuje inne pokrycie niż drugi
- `RequirementImageBox` wyeksportowany z `WbsMaterialsPanel` (podgląd produktu współdzielony z zakładką Realizacja)
- backend bez zmian — zakładka stoi na gotowym module `leaf-actuals` (`GET /leaf-actuals/order/:nodeId`, `POST`, `PATCH`, `DELETE`, `PATCH /close/:wbsNodeId`)
- test `test/test-realization-tab.mjs` — smoke warstwy danych: komplet pól w `/wbs-nodes/unified`, dopasowanie liść↔wymaganie, brak osieroconych wpisów, sumy nagłówka i średnia ważona kosztu zakupu

### słownik

- dodano `realization-tab`, `tab-realization`, `realization-col-defs`, `realization-entry-noun`, `realization-row`, `realization-entry-line`, `realization-entry-form`, `realization-expand-panel`, `realization-visible-types`, `realization-techspec-pending`, `realization-fetch-actuals`, `realization-refresh-card`, `realization-rows`, `realization-totals` — moduł Realizacja
- dodano `realization-open-types`, `realization-auth-headers`, `realization-flatten-wbs-nodes`, `realization-get-parent-path`, `realization-leaf-nodes-of`, `realization-resolve-card`, `realization-plan-unit-of` — `realizationShared.js`
- zmieniono ścieżkę `wbs-materials-type-meta`, `wbs-materials-leaf-types`, `realization-state-styles`, `realization-of`, `wbs-root-of`, `purchase-unit-of` — przeniesione do `realizationShared.js`

### wytyczne

- `ui-funkcja` `leafNodesOf` — „liść kosztowy" to węzeł Z TYPEM z `LEAF_TYPES`, **nie** węzeł bez dzieci. W realnych danych typowane pozycje bywają rodzicami innych pozycji i niosą własny koszt (np. „Avigilon … + licencje" `type=equipment`, `unitCost=4800`, z dzieckiem „licencja ACC7" `type=equipment`, `unitCost=1092`). Filtrowanie po bezdzietności wycięłoby 4 pozycje razem z ich zakupami — jedna z nich ma już wpis na 4355 zł. Każdy nowy widok realizacji bierze zbiór pozycji z `leafNodesOf`, nigdy z własnego `!node.children?.length`
- `ui-funkcja` `realizationOf` — jedyne źródło liczb realizacji; nowy widok importuje je z `realizationShared.js`, nie kopiuje. Dwie kopie rozjeżdżają pokrycie między ekranami
- `ui-stala` `OPEN_LEAF_TYPES` — widoczność typów liści po roli rozstrzyga się na etapie budowania listy pozycji, nie w renderze wiersza; inaczej ukryte pozycje nadal wchodziłyby do sum i do wyszukiwarki

## 2026-08-14 — fix(ui): Szukaj AI tylko po stronie Wyceny, jeden rozmiar czcionki w wierszach zakupu

### architektura / API
- `SupplierPicker` przyjmuje props `textClass` (domyślnie `text-sm`) — rozmiar czcionki triggera, pola szukania i listy. Bez tego dropdown dostawcy w wierszu wpisu zakupu odstawał (14 px) od pól obok (24 px)
- `ProductSideCard` — przycisk „Szukaj AI" renderuje się wyłącznie dla `side="offer"`; strona Zakupu bierze produkt kciukiem z Wyceny albo wpisem ręcznym
- wiersze wpisów zakupu (`RealizationEntryRow`, `RealizationAddRow`) mają jeden rozmiar czcionki we wszystkich oknach wpisu — `ROW_FONT` = 22 px, czyli największy dotychczasowy (24 px) minus 2 px. Obejmuje pola, dropdown dostawcy, wartość wpisu, autora, etykietę „nowy zakup / nowe wykonanie" oraz przyciski „dopisz" i „Rozlicz"; z przycisków zszedł `tracking-widest`, bo rozstrzelony napis przy 22 px nie mieścił się w kolumnie

### słownik
- dodano `realization-row-font` — wspólny rozmiar czcionki okien wpisu zakupu, `WbsMaterialsPanel.jsx`
- dodano `product-side-card-search-ai` — przycisk „Szukaj AI" (tylko strona Wyceny), `WbsMaterialsPanel.jsx`
- dodano `supplier-picker-text-class` — props `textClass`, `SupplierPicker.jsx`

### wytyczne
- `ui-stala` `ROW_FONT` — każde nowe okno wpisu w wierszach zakupu bierze rozmiar stąd, nie z własnej klasy `text-*`; rozmiary w tych wierszach mają być identyczne

## 2026-08-13 — feat(realizacja): etapowe wpisy zakupu i wykonania na liściu WBS (każdy typ)

### schema.prisma
- dodano model `LeafActual` (tabela `leaf_actuals`) — jeden wiersz = jedno zdarzenie zakupu albo wykonania: `entryDate`, `qty`, `unitCost`, `comment`, `docNumber`, `supplierId`, `authorId`. Kluczowany po `wbsRootId` (korzeń klonu liścia), NIE po id wiersza WBS — dzięki temu wpisy przeżywają utworzenie nowej wersji i świadomie NIE są klonowane w `cloneVersionData` (zakup zdarzył się raz w świecie rzeczywistym i nie należy do żadnej wersji). Bez FK na `wbsRootId`, bo liść bywa usuwany i odtwarzany; sprzątanie idzie kaskadą po `nodeId`
- dodano pole `sourceWbsNodeId` w modelu `WbsNode` — korzeń klonu liścia, odpowiednik `MaterialRequirement.sourceRequirementId`; klucz parowania baseline↔żywe dla WBS. Bez backfillu: kod czyta je jako `sourceWbsNodeId ?? id`, więc NULL znaczy „sam jestem korzeniem"
- dodano pole `realizationClosed` w modelu `WbsNode` — pozycja rozliczona mimo niedowykonania planu; różnica przestaje być brakiem i liczy się jako oszczędność, a liść wypada z niedokończonych w pokryciu
- dodano relacje `ProcessNode.leafActuals`, `Supplier.leafActuals`, `User.leafActuals`
- migracja `20260813150000_leaf_actuals`
- dodano pola `manufacturer` i `model` w modelu `LeafActual` — producent i model NA WPISIE, nie na pozycji: pozycja ma jeden produkt ofertowy (`ProductProposal isOffer`), a zakupów bywa kilka i mogą być zamiennikami. Migracja `20260813170000_leaf_actual_product` przepisuje produkt z propozycji `isPurchase` do wpisów z backfillu
- migracja `20260813160000_backfill_leaf_actuals` — przeniesienie dotychczasowych zakupów: każda propozycja `isPurchase` z ceną staje się PIERWSZYM wpisem swojego liścia (ilość = ilość z wyceny, data = `createdAt` propozycji, dostawca i nr oferty z propozycji, autor pusty). Bez tego pozycje już kupione pokazywałyby „0 / N · 0%". Cena wg reguły backendu (propozycja pełniąca obie role bierze `purchasePriceNetto`; brak → nie jest zakupem), idempotentna — jeden wpis na korzeń klonu i tylko dla liści bez wpisów. Na produkcji obejmie 13 z 16 propozycji zakupu (3 bez ceny zostają „jeszcze nie kupione")

### architektura / API
- nowy moduł `leaf-actuals` — `GET /leaf-actuals/order/:nodeId`, `POST /leaf-actuals`, `PATCH /leaf-actuals/:id`, `DELETE /leaf-actuals/:id`, `PATCH /leaf-actuals/close/:wbsNodeId`. Dopisywać może ADMIN/MANAGER/LOGISTYK; cudzy wpis edytuje i kasuje wyłącznie manager (pilnuje serwis, bo to zależy od autora, nie od samej roli). Każda operacja idzie do `AuditLog` — to dane rozliczeniowe
- `OrdersService.comparison` przebudowany z wymagań materiałowych na **liście WBS**: parowanie baseline↔żywe po `sourceWbsNodeId ?? id` (fallback po jednoznacznej nazwie dla wersji sprzed migracji), liść = węzeł bez dzieci. Praca i usługi wchodzą do porównania bez karty produktowej — plan biorą z `WbsNode.unitCost`, materiał i sprzęt dalej z propozycji `isOffer` / `budgetedPriceNetto`
- strona ZAKUP w porównaniu = suma wpisów `LeafActual` (cena to średnia ważona, bo każdy wpis ma własną). Brak wpisów → fallback na propozycję `isPurchase` (`source: 'PROPOSAL'`), żeby zamówienia sprzed wdrożenia nie wyzerowały się; brak i tego → `null`, czyli wprost „jeszcze nie kupione / nie zrobione"
- nowe odchylenie `NADMIAR` (kupione/wykonane więcej niż w planie) — osobne od `ILOSCIOWE`, które opisuje zmianę zakresu w wycenie. `ZAKRES_MINUS` zawsze 0: liść baseline bez żywego odpowiednika wypada z porównania
- wiersz porównania niesie teraz `wbsNodeId`, `baselineWbsNodeId`, `liveId` (id żywej karty materiałowej), `type`, `closed` i listę `entries`; `key` to id liścia baseline, nie wymagania — `BudgetModesPanel` grupuje po `baselineWbsNodeId`
- `WbsMaterialsPanel` pokazuje liście typu `work` i `service` obok `material` i `equipment` (`LEAF_TYPES`) — praca i usługa nie mają karty produktowej, więc rozwinięcie idzie prosto do wpisów, bez zakładania `MaterialRequirement`
- `WbsMaterialsPanel` — trzy nowe kolumny widoczne po akceptacji baseline: `realization` (licznik „Σ wpisów / plan" z paskiem i procentem), `deltaQty`, `deltaValue`; `purchasePrice` pokazuje teraz średnią ważoną z wpisów (fallback: propozycja `isPurchase`) i jest read-only, bo wynika z wpisów
- wpisy realizacji renderują się jako wiersze potomne liścia (`RealizationEntryRow`) z wierszem dopisywania na końcu (`RealizationAddRow`): data, komentarz, ilość, koszt jedn., dla materiału i sprzętu dodatkowo nr FV/PZ. Enter zapisuje i zostawia kursor w komentarzu; domyślki — data dziś, koszt jedn. z poprzedniego wpisu (przy pierwszym z wyceny), ilość 1
- wiersz wpisu realizacji jest w całości edytowalny w miejscu (data, komentarz, dostawca przez `SupplierPicker`, nr FV/PZ, ilość, producent, model, koszt jedn.) — zapis na blur, tylko zmienione pole; wartość wpisu liczy się na bieżąco. Czcionka w wierszach zakupowych 2× względem tabeli pozycji, bo to w nich się pracuje
- strona ZAKUP w porównaniu bierze produkt z ostatniego wpisu, który go ma (kolejne dostawy bywają zamiennikami); pełną historię niesie lista `entries`
- karta produktowa (`BaselineSplitCard`) zwija się razem z wymaganiami technicznymi, stan pamiętany w `localStorage`, domyślnie ZWINIĘTA — po wprowadzeniu wpisów rozwinięcie wiersza służy przede wszystkim zakupom
- eksport Excel z panelu Materiały: kolumny `Zakup / wykonanie`, `Koszt jedn. zakupu`, `Wartość realizacji`, `Δ ilość`, `Δ wartość`, `Rozliczone` (Δ jako żywe formuły) + nowy arkusz `Realizacja (wpisy)` z dziennikiem dostaw i wykonania
- `GET /wbs-nodes/unified/:nodeId` zwraca dodatkowo `sourceWbsNodeId` i `realizationClosed` — bez nich panel nie znałby korzenia klonu (wpisy trafiałyby pod złe id po utworzeniu wersji) ani stanu rozliczenia po przeładowaniu
- `WbsMaterialsPanel` dla liści bez karty (praca, usługa, nocleg, paliwo): kolumna „Koszt jedn. oferty" pokazuje `WbsNode.unitCost` (to z niego liczy się Δ wartość), a w kolumnie „Produkt" znika przycisk „Utwórz kartę" — zakładanie wymagań materiałowych na robociźnie nie ma sensu

### słownik
- dodano `leaf-actual` — model wpisu realizacji liścia, `schema.prisma`
- dodano `leaf-actuals-service` / `leaf-actuals-controller` / `leaf-actuals-module` — moduł CRUD wpisów, `apps/backend/src/leaf-actuals/`
- dodano `wbs-node-source-wbs-node-id`, `wbs-node-realization-closed` — nowe pola `WbsNode`, `schema.prisma`
- dodano `realization-of`, `wbs-root-of`, `realization-state-styles` — liczenie i kolory stanu realizacji, `WbsMaterialsPanel.jsx`
- dodano `realization-entry-row`, `realization-add-row`, `wbs-materials-realization-col` — wiersze wpisów i kolumna licznika, `WbsMaterialsPanel.jsx`
- dodano `fetch-actuals`, `add-actual`, `delete-actual`, `toggle-realization-closed` — operacje na wpisach, `WbsMaterialsPanel.jsx`
- dodano `wbs-materials-type-meta`, `wbs-materials-leaf-types`, `wbs-materials-actuals`, `materials-export-realization` — typy liści i eksport, `WbsMaterialsPanel.jsx`

### wytyczne
- `back-funkcja` `onlyPositions` w `comparison()` — pozycja porównania to każdy węzeł kosztowy poza `group` i poza korzeniem, DOKŁADNIE jak suma budżetu w `acceptPreview`. Nie filtrować po „węzeł bez dzieci": w tym drzewie węzeł z dzieckiem bywa osobną pozycją z własną ceną (kamera z doczepioną licencją) i taki filtr gubił jej zakup
- `schema-model` `LeafActual` — kluczować po `wbsRootId`, nigdy po id liścia; wpisy NIE wchodzą do `cloneVersionData` (wyjątek od zasady kompletności klonu: to fakt świata rzeczywistego, nie część wersji)
- `schema-pole` `WbsNode.sourceWbsNodeId` — ustawiać w klonie jako `sourceWbsNodeId ?? id`; każdy nowy kod parujący wersje WBS ma używać tego pola, nie nazwy węzła
- `ui-kolumna` `purchasePrice` — nie edytować wprost: to średnia ważona wpisów. Zmiana ceny zakupu = edycja albo dopisanie wpisu
- `back-endpoint` `PATCH /leaf-actuals/close/:wbsNodeId` — jedyna droga do `realizationClosed`; celowo poza `PATCH /wbs-nodes/:id`, bo to decyzja rozliczeniowa z wpisem do `AuditLog`
- jednostka zakupu = jednostka wyceny (1:1) — jeśli kiedyś dojdzie zakup w innej jednostce (bęben vs metry), przelicznik ma trafić na wpis, nie na liść

## 2026-08-13 — feat(materiały): kolumna Komentarz w widoku Materiały, Logistyka na tym samym panelu

### architektura / API
- `LogistykaMaterialListsTab` renderuje `WbsMaterialsPanel` zamiast `MaterialRequirementsPanel` — zakładka Logistyki jest teraz skrótem do widoku WBS/Materiały, z rozwijanym `BaselineSplitCard` (Wycena/Zakup), którego stara lista nie miała
- nowy `OrderMaterialsView` pobiera `GET /orders/:id/acceptance` per zamówienie i montuje `OfferLockGuard` — poza UnifiedWbsPanel nikt nie ustawiał stanu blokady, więc kliknięcie w zamrożone pole nie miało jak pokazać modala
- `AutoResizeTextarea` wyciągnięte z `WBSHybridTable.jsx` do własnego pliku — współdzielone przez obie tabele; import z WBSHybridTable do WbsMaterialsPanel zrobiłby cykl (WBSHybridTable już importuje stamtąd `BaselineSplitCard`)
- `COL_DEFS` w `WbsMaterialsPanel` — nowa kolumna `comment` (Komentarz) z sortowaniem, filtrem kolumnowym i wyszukiwaniem globalnym; zapis przez istniejący `PATCH /wbs-nodes/:id`
- etykieta zakładki Logistyki: „Listy Materiałowe" → „Materiały" (id zakładki `materialLists` bez zmian — zostaje w localStorage użytkowników)
- `ImageLightbox` — pełny podgląd zdjęcia produktu z kafelka `RequirementImageBox` (176×86 px `object-contain` gubi szczegóły zrzutów z kart katalogowych): tryb „dopasuj" i „1:1" z przewijaniem, wymiary w px, pobranie pliku, zamykanie Esc/kliknięciem w tło. Otwiera go osobna ikona „⤢" w rogu kafelka — klik w kafelek dalej wybiera plik, Ctrl+V dalej wkleja ze schowka

### słownik
- dodano `auto-resize-textarea` — textarea rosnąca do treści, `AutoResizeTextarea.jsx`
- dodano `image-lightbox` — modal pełnego podglądu zdjęcia produktu, `WbsMaterialsPanel.jsx`
- dodano `requirement-image-lightbox-open` — stan otwarcia lightboxa w `RequirementImageBox`, `WbsMaterialsPanel.jsx`
- dodano `wbs-material-row-comment` — edytowalna komórka Komentarz w `WbsMaterialRow`, `WbsMaterialsPanel.jsx`
- dodano `logistyka-order-materials-view` — wrapper widoku Materiały dla zamówienia, `LogistykaMaterialListsTab.jsx`

### wytyczne
- `ui-kolumna` `comment` — to samo pole `WbsNode.comment` co kolumna Komentarz w WBSHybridTable; po zapisie wysyłać `wbs-comment-changed`, bo `MarkerDetailsPanel` i `SchematTab` trzymają na tym evencie swoją kopię komentarza
- `ui-kolumna` `comment` — nie jest wartością ofertową, więc `offerLocked` (akceptacja baseline) jej nie zamraża; blokada dotyczy tylko Ilości i Kosztu jedn. oferty
- handlery `onBlur` w tabelach czytają wartość z `e.target.value`, nie ze stanu — blur potrafi wypaść w tym samym tasku co ostatnia zmiana i domknięcie ma wtedy starą wartość
- `ui-modal` `ImageLightbox` — renderowany przez `createPortal` do `body` i oznaczony `data-guard-ignore`; kafelek siedzi w komórce tabeli z `overflow:auto`, więc modal w drzewie komponentu zostałby przycięty

### znane błędy (nie naprawione tą zmianą)
- `back-serwis` `material-requirements.service.ts` — zapis obrazka idzie do stałej `UPLOADS_DIR = '/usr/src/app/uploads'` (ścieżka kontenera), a odczyt przez `resolveUploadPath()` do `process.cwd()/uploads`. W Dockerze obie wskazują to samo, ale przy backendzie odpalonym natywnie (`npm run start:dev`) upload zwraca 201 i zapisuje `imageUrl` w bazie, a `GET /:id/image` daje 404 — plik ląduje w `C:\usr\src\app\uploads`. Dotyczy też `uploadDatasheet`/`uploadCompliance`, jeśli używają tej samej stałej

## 2026-08-13 — chore(bezpieczenstwo): seed użytkowników poza startem kontenera

### architektura / API
- `apps/backend/Dockerfile.dev` CMD: usunięto `node prisma/seed-users-from-json.js` (odpalany dotąd warunkiem `NODE_ENV != production`, a compose ustawia `NODE_ENV: development`) — skrypt robi `upsert` po e-mailu, więc nadpisywał hasła istniejących kont danymi z repo
- `prisma/users-data.json` usunięty ze śledzenia i dopisany do `apps/backend/.gitignore` — trzymał hasło jawnym tekstem; wzorzec formatu w `prisma/users-data.example.json`
- `seed-users-from-json.js` — brak pliku danych kończy się czytelnym błędem i `exit 1` zamiast wyjątku `ENOENT`
- w CMD zostaje `seed.js` (same `upsert` ról i uprawnień — idempotentny)

### wytyczne
- `back-skrypt` `seed-users-from-json.js` — nigdy w komendzie startowej kontenera; uruchamiać ręcznie: `docker exec erp-backend node prisma/seed-users-from-json.js`
- produkcja jest osobnym bytem: na serwer trafia wyłącznie kod i migracje, dane pracowników wprowadzane są tam u źródła; lokalna baza służy wyłącznie testom

## 2026-08-13 — chore(deploy): backend stosuje migracje zamiast `prisma db push`

### architektura / API
- `apps/backend/Dockerfile.dev` CMD: `npx prisma db push` → `npx prisma migrate deploy`
- powód: `db push` wyliczał zmiany z różnicy schematu, więc pomijał dane zapisane w migracjach (m.in. `INSERT INTO leave_types` i limity `maxDaysPerYear`), a przy rozjeździe schematu albo przerywał start kontenera, albo — uruchomiony z `--accept-data-loss` przez `fix_db.sh` / `npm run db:init` — kasował kolumny i tabele
- stan produkcji przed zmianą: `_prisma_migrations` = 68 wpisów, pending = 8 migracji urlopowych; 13 wpisów w bazie nie ma plików w repo (skasowane historycznie) — `migrate deploy` ich nie sprawdza, bo nie wykrywa dryfu

### wytyczne
- `back-kontener` backend — zmiany schematu na produkcję trafiają wyłącznie przez pliki `prisma/migrations`; `db push` zostaje narzędziem lokalnym, `fix_db.sh` i `npm run db:init` (obie z `--accept-data-loss`) tylko po dumpie bazy

## 2026-08-13 — feat(urlopy): ustawowe limity dni dla rodzajów urlopu

### schema.prisma
- dodano pole `maxDaysPerYear` (Int?) w modelu `LeaveType` — ustawowy limit dni w roku kalendarzowym; NULL = brak limitu albo limit liczony osobno
- migracja `20260813070000_leave_type_max_days` ustawia: `NA_ZADANIE` = 4 (art. 167(2) k.p.), `OPIEKA` = 5 (art. 173(1) k.p.)

### architektura / API
- `POST /leave-requests` — nowa walidacja `assertStatutoryLimit`: suma dni wniosków `PENDING` + `APPROVED` z danego roku nie może przekroczyć `maxDaysPerYear`
- `GET /leaves/types` zwraca `maxDaysPerYear`; karta „Wykorzystane dni" pokazuje `wykorzystane / limit` dla rodzajów z limitem
- źródło liczb: gov.pl „Urlopy i zwolnienia od pracy" — wypoczynkowy 20/26 dni wg stażu, na żądanie 4, opiekuńczy 5, siła wyższa 2 dni / 16 godzin, opieka nad dzieckiem art. 188 2 dni / 16 godzin, bezpłatny bez limitu

- dodano `GET /leave-requests/type-usage?userId=&year=` — dla każdego rodzaju urlopu: `used`, `pending`, `limit`, `remaining`, `source`; limit bierze się z puli `LeaveBalance` (wypoczynkowy), `LeaveType.maxDaysPerYear` (limit ustawowy) albo zatwierdzonych `HolidayDayOff`
- modal wniosku pokazuje pod wyborem rodzaju: ile dni wybrano w roku, ile z tego oczekuje na decyzję i ile zostało (albo „bez limitu rocznego")

### wytyczne
- `back-funkcja` `typeUsage` — jedyne miejsce liczące „ile zostało" dla wniosku; przy nowym rodzaju limitu rozszerzać ten serwis, nie liczyć na froncie
- `schema-pole` `LeaveType.maxDaysPerYear` — trzymać tu wyłącznie limity ustawowe stałe w roku; limit `WYPOCZYNKOWY` wynika z `LeaveBalance` (pula z zaległymi latami), a `ZA_SWIETO_SOB` z liczby zatwierdzonych `HolidayDayOff` — obu nie dublować w tym polu

## 2026-08-12 — feat(uprawnienia): Użytkownicy i Firma tylko dla administratora

### architektura / API
- `POST /users`, `PATCH /users/:id`, `DELETE /users/:id` — zawężone z `ADMIN, MANAGER` do `ADMIN`
- `PATCH /company` — dodany `RolesGuard` + `@Roles('ADMIN')`; `GET /company` zostaje dla wszystkich zalogowanych, bo nagłówki eksportów biorą stąd dane firmy
- `GET /users` bez zmian: ADMIN i MANAGER widzą pełną listę (przypisania zadań, urlopy), pozostali wyłącznie siebie
- sidebar: pozycje „Użytkownicy" i „Firma" renderowane tylko przy roli ADMIN
- trasy `/users` i `/firma` owinięte w `AdminRoute` — wejście po URL bez roli ADMIN pokazuje „Brak dostępu"

### wytyczne
- `ui-sekcja` `AdminRoute` — strażnik tylko dla wygody UI; każdy nowy endpoint administracyjny musi mieć własny `@Roles('ADMIN')` po stronie backendu

## 2026-08-12 — feat(urlopy): dni wolne za święta wypadające w sobotę

### schema.prisma
- dodano model `HolidayDayOff` (`year`, `date` unique, `name`, `approved`, `approvedAt`, `approvedById`) — decyzja administratora o dniu wolnym za święto wypadające w sobotę; propozycje liczy backend, wiersz powstaje przy decyzji
- dodano relację `User.approvedHolidayDaysOff` ↔ `HolidayDayOff.approvedBy`
- migracja `20260812210000_holiday_days_off`

### architektura / API
- dodano `HolidaysService` — `POLISH_FIXED_HOLIDAYS` (9 świąt o stałej dacie) i wyliczanie propozycji: tylko one mogą wypaść w sobotę, święta ruchome są przypięte do dnia tygodnia
- dodano `GET /leaves/holidays?year=` — lista propozycji na rok wraz ze stanem decyzji i liczbą zatwierdzonych dni (dla każdego użytkownika modułu)
- dodano `PUT /leaves/holidays` (ADMIN) — `dates` to komplet zatwierdzonych dat dla roku; wszystko spoza listy wraca do stanu propozycji
- `POST /leave-requests` — wniosek rodzaju `ZA_SWIETO_SOB` przechodzi tylko do wysokości dni zatwierdzonych na dany rok, pomniejszonych o wnioski `PENDING`/`APPROVED`; brak zatwierdzonych dni = 400

- dodano `POST /leaves/holidays/custom` i `DELETE /leaves/holidays/custom?date=` (ADMIN) — własny dzień wolny poza kalendarzem świąt (od razu zatwierdzony) i jego usunięcie; dnia z kalendarza świąt nie można usunąć, tylko odznaczyć
- `PUT /leaves/holidays` obejmuje też dni dodane ręcznie — odznaczenie daty jest cofnięciem zatwierdzenia
- zarządzanie dniami wolnymi przeniesione z modala do osobnej karty „Dni wolne — zarządzanie", renderowanej tylko przy `access.canEdit`

### wytyczne
- `schema-model` `HolidayDayOff` — brak wiersza znaczy „propozycja niezatwierdzona"; nie zakładać wierszy seedem, tworzy je wyłącznie decyzja administratora
- `back-stala` `POLISH_FIXED_HOLIDAYS` — lista świąt ruchomych jest tu zbędna z definicji; dopisywać wyłącznie święta o stałej dacie

## 2026-08-12 — fix(urlopy): zatwierdzony wniosek zakłada wpis urlopowy

### schema.prisma
- dodano pole `leaveRequestId` (String?, `@unique`) w modelu `Leave` — wpis powstały z zatwierdzonego wniosku; NULL dla wpisów zakładanych ręcznie
- dodano relację `Leave.leaveRequest` ↔ `LeaveRequest.leave` (1:1, `onDelete: Cascade`) — usunięcie wniosku kasuje wygenerowany wpis
- migracja `20260812200000_leave_from_request`

### architektura / API
- `PATCH /leave-requests/:id/decision` — zatwierdzenie wniosku robi teraz `upsert` wpisu w `Leave` (daty, dni, komentarz jako notatka); wyjście ze stanu `APPROVED` (odrzucenie / cofnięcie) kasuje ten wpis. Wcześniej zatwierdzenie ruszało wyłącznie `LeaveBalance`, przez co tabela „Moje urlopy" i liczniki wykorzystanych dni zostawały puste
- wniosek bez `leaveTypeId` nie generuje wpisu — nie ma z czego ustalić rodzaju urlopu

### wytyczne
- `schema-pole` `Leave.leaveRequestId` — wpisy z wniosków rozpoznajemy po tym polu; nie kasować ich ręcznie, robi to zmiana statusu wniosku

## 2026-08-12 — feat(urlopy): kalendarz Google, karty „Moje dane" i zapis układu kart per użytkownik

### architektura / API
- dodano `GET /leaves/layout` i `PUT /leaves/layout` — układ kart zakładki „Moje dane" zapisywany per użytkownik w `UserEntityConfig` pod `entityType = 'leaves-cards-layout'` (bez zmian w schema.prisma)
- dodano zakładkę `Kalendarz` w module Urlopy — wspólny kalendarz Google (embed + link `cid`), bez ograniczeń uprawnień
- tabela „Moje urlopy" w „Moje dane" jest teraz tylko do odczytu (kolumny `dateFrom`, `dateTo`) — usunięto usuwanie wpisu, edycję komórek i modal edycji z tej zakładki

### słownik
- dodano `leaves-layout-entity-type`, `get-leaves-layout`, `save-leaves-layout`, `leaves-layout-get-endpoint`, `leaves-layout-put-endpoint` — zapis układu kart per użytkownik
- dodano `my-leaves-default-layout`, `my-leaves-layout-state`, `my-leaves-drag-end`, `my-leaves-save-layout`, `resolve-card-overlaps`, `find-free-spot` — sterowany układ kart i odsuwanie przykrytych kart
- dodano `leaves-calendar-tab`, `leaves-google-calendar-url`, `leaves-gov-url` — kalendarz Google i link do gov.pl
- usunięto `draggable-card-storage-key`, `reset-leaves-card-positions`, `on-my-leave-cell-changed`, `my-leaves-add-entry-button` — pozycje kart nie leżą już w localStorage, tabela jest read-only

### wytyczne
- `ui-stan` `layout` (MyLeavesTab) — pozycje kart są sterowane z góry; `DraggableCard` niczego nie zapisuje sam, zmiany wracają przez `onDragEnd` i lądują na serwerze dopiero po „Zapisz położenie kart"
- `back-endpoint` `PUT /leaves/layout` — payload to surowy JSON układu; walidacja kluczy po stronie frontu (`CARD_IDS`), backend trzyma go bez interpretacji

## 2026-08-12 — feat(urlopy): pula dni urlopowych, status wniosku i mail do przełożonego

### schema.prisma
- dodano enum `LeaveRequestStatus` (`PENDING` / `APPROVED` / `REJECTED`) — cykl życia wniosku
- dodano pole `status` w modelu `LeaveRequest` — status wniosku, backfill z `approvedAt`
- dodano pole `rejectedAt` w modelu `LeaveRequest` — data odrzucenia
- dodano pole `decisionComment` w modelu `LeaveRequest` — uzasadnienie decyzji przełożonego
- dodano pole `decidedById` + relacja `decidedBy` w modelu `LeaveRequest` — kto rozpatrzył wniosek
- dodano pole `consumesBalance` w modelu `LeaveType` — czy rodzaj urlopu pomniejsza pulę dni (seed: `WYPOCZYNKOWY`, `NA_ZADANIE`)
- dodano model `LeaveBalance` (`userId`, `year`, `entitlementDays`, `usedDays`, unique `[userId, year]`) — jedno źródło prawdy o dostępnych dniach urlopu, wiersz na rok
- dodano model `LeaveDeduction` (`leaveRequestId`, `year`, `days`) — rozksięgowanie zatwierdzonego wniosku na roczne pule, umożliwia cofnięcie decyzji
- dodano relacje `User.leaveBalances` i `User.leaveDecisions`

### architektura / API
- dodano `LeaveBalancesService` + `GET /leave-balances` i `PUT /leave-balances/entitlement` — odczyt salda (swojego zawsze, cudzego dla ADMIN / przełożonego) i ustawianie puli dni przez ADMIN
- okno lat salda liczone dynamicznie: `rok bieżący − 4 … rok bieżący` (`LEAVE_BALANCE_YEARS_BACK`); front renderuje listę lat z backendu zamiast zaszytych `remainingY1..Y4`
- `POST /leave-requests` — blokada 400, gdy pula dni pusta albo wniosek przekracza dostępne dni (tylko rodzaje z `consumesBalance`)
- `POST /leave-requests` — pola `remaining*` przestały być wejściem z formularza; backend zapisuje w nich migawkę salda z chwili złożenia
- dodano `PATCH /leave-requests/:id/decision` — zatwierdzenie / odrzucenie / cofnięcie decyzji; zatwierdzenie odejmuje dni od NAJSTARSZEGO rocznika, wyjście ze stanu `APPROVED` oddaje je do tych samych lat
- `DELETE /leave-requests/:id` — usunięcie zatwierdzonego wniosku oddaje dni do puli (kaskada sama tego nie robi)
- `GET /leave-requests/dashboard` — `balance` zwraca listę lat z pulą i pozostałymi dniami zamiast pól `remainingY*`; doszła flaga `canDecideSubject`
- dodano `MailService.sendLeaveRequest` — po złożeniu wniosku mail do przełożonego wnioskodawcy (best-effort, brak SMTP nie blokuje zapisu)
- dodano `MailService.sendLeaveDecision` — po rozpatrzeniu wniosku mail do wnioskodawcy z rozstrzygnięciem, autorem decyzji i uzasadnieniem; cofnięcie decyzji (`PENDING`) nie wysyła nic
- `EditUserModal` — konto z rolą ADMIN może zostać wskazane jako własny przełożony (pozostali nadal nie mają siebie na liście)
- `smtp_settings` obsługuje profile — wiersz `singleton` (globalny) i nowy `leaves` (moduł Urlopy); `GET/PATCH /smtp` oraz `POST /smtp/test` przyjmują `?profile=`, domyślnie globalny
- `SmtpService.sendMail` / `buildTransport` / `sendTest` przyjmują profil; profil bez wypełnionego hosta cofa się do globalnego, globalny bez hosta — do env `SMTP_*`
- maile modułu Urlopy (`sendLeaveRequest`, `sendLeaveDecision`) wychodzą przez profil `leaves`
- `SmtpSettingsPage` rozbite na `SmtpSettingsPanel` (wspólny UI edycji) + cienki wrapper; nowa zakładka „Urlopy SMTP" w module Urlopy, widoczna tylko dla ADMIN
- `LeaveRequestsTab` i `LeavesDashboardTab` — kolumna Status (oczekuje / zatwierdzony / odrzucony) oraz przyciski Akceptuj / Odrzuć / Cofnij dla przełożonego i ADMIN
- `LeavesDashboardTab` — ADMIN edytuje pulę dni za dany rok bezpośrednio w panelu salda

### słownik
- dodano wpisy modeli `LeaveBalance`, `LeaveDeduction`, enumu `LeaveRequestStatus`, serwisu `LeaveBalancesService`, endpointów salda i decyzji oraz zmiennych UI statusu i salda
- zmieniono `approve-leave-request` → `decide-leave-request-front` — `setApproval` zastąpione przez `setDecision`

### wytyczne
- `schema-model` `LeaveBalance` — jedyne źródło prawdy o dostępnych dniach; pola `LeaveRequest.remaining*` to wyłącznie migawka do wydruku formularza, nie licz z nich salda
- `back-funkcja` `applyDeductions` — każde odjęcie dni musi zapisać rozbicie w `LeaveDeduction`, inaczej cofnięcie decyzji nie odda dni do właściwych lat
- `schema-pole` `LeaveType.consumesBalance` — walidacja puli i odejmowanie dni dotyczą wyłącznie rodzajów z tą flagą; L4, bezpłatny i opieka nie ruszają salda
- `back-funkcja` `notifySupervisor` — powiadomienia mailowe modułu Urlopy są best-effort; błąd SMTP nie może wywracać zapisu wniosku
- `back-stala` `SMTP_PROFILES` — nowy profil poczty = nowa pozycja w tej stałej i wiersz w `smtp_settings`; nigdy nie twórz wierszy o dowolnym id, `resolveSmtpProfile` odrzuca nieznane wartości do profilu globalnego

## 2026-08-11 — feat(urlopy): dni wniosku bez weekendów, wymagany rodzaj urlopu i daty

### architektura / API
- `LeaveRequestsService.calendarDaysBetween` zastąpione przez `workingDaysBetween` — soboty i niedziele w zakresie nie są liczone do dni urlopu
- dodano `LeaveRequestsService.warsawDayKey` — granice dni wyznaczane w strefie Europe/Warsaw; liczenie po UTC przesuwało zakres o dobę, bo UI wysyła lokalną północ jako 22:00Z
- dodano `LeaveRequestsService.assertRequestFieldsValid` — `leaveTypeId`, `dateStart` i `dateEnd` obowiązkowe przy tworzeniu; przy edycji nie można ich wyczyścić ani odwrócić zakresu
- `LeaveRequestModal` — rodzaj urlopu oznaczony gwiazdką i walidowany przed wysyłką; licznik dni pomija weekendy, podpis pola informuje o regule

### wytyczne
- `back-funkcja` `workingDaysBetween` — reguła dni roboczych obowiązuje teraz i we wnioskach, i we wpisach `Leave`; święta ustawowe nie są jeszcze uwzględniane, bo brak słownika dni wolnych
- `schema-pole` `LeaveRequest.leaveTypeId` — w bazie pozostaje nullable (stare wnioski), ale API nie pozwala już utworzyć ani zapisać wniosku bez rodzaju urlopu
- `back-funkcja` `warsawDayKey` — każda arytmetyka dni na `LeaveRequest` musi iść przez ten helper, nigdy po `getUTCDate()` na surowej dacie z żądania

## 2026-08-11 — feat(urlopy): dni wniosku liczone z zakresu dat, widok Wnioski dla admina

### architektura / API
- dodano `LeaveRequestsService.calendarDaysBetween` — dni urlopu liczone jako dni kalendarzowe z dniem początkowym i końcowym włącznie (11.08 00:00 → 12.08 23:59 = 2 dni)
- `POST /leave-requests` — `daysCount` wyliczany z zakresu dat, gdy nie podano go jawnie
- `PATCH /leave-requests/:id` — zmiana `dateStart`/`dateEnd` bez jawnego `daysCount` przelicza liczbę dni z nowego zakresu
- `GET /leave-requests/mine` — dla roli ADMIN zwraca wnioski wszystkich pracowników, dla pozostałych wyłącznie własne
- `LeaveRequestsTab` — kolumny wnioskującego (Imię Nazwisko, Email, Firma) pokazywane w zakładce podwładnych oraz w „Wnioskach" admina
- `LeaveRequestModal` — pole „Dni urlopu" wypełnia się automatycznie przy zmianie dat; ręczna edycja wyłącza automat, przycisk „przelicz z dat" go przywraca

### wytyczne
- `back-funkcja` `calendarDaysBetween` — liczone są dni kalendarzowe, więc weekendy i święta wchodzą do sumy; wpisy `Leave` nadal używają `workingDaysBetween` (dni robocze) — te dwie reguły są celowo różne
- `back-endpoint` `GET /leave-requests/mine` — nazwa endpointu jest historyczna; dla ADMIN zwraca wszystkie wnioski, zakres rozstrzyga backend po `scope`

## 2026-08-11 — fix(urlopy): jeden przycisk Nowy wniosek w karcie danych osobowych

### architektura / API
- usunięty przycisk przenoszący z „Moich danych” do zakładki Wnioski — zmiana zakładki nie była tym, czego oczekiwał użytkownik
- przycisk „Dodaj wpis urlopu” przemianowany na „Nowy wniosek” i otwiera `LeaveRequestModal` bezpośrednio w zakładce Moje dane (bez przeskoku), z pracownikiem ustawionym na zalogowanego i bez możliwości zmiany
- dodawanie wpisu do tabeli urlopów przeniesione nad tabelę jako „+ Dodaj wpis do tabeli” (tylko ADMIN) — inaczej zniknikęłoby wejście do `LeaveModal`
- `MyLeavesTab` nie przyjmuje już propsa `onNewRequest`

### wytyczne
- `ui-przycisk` `card-new-request-button` — „Nowy wniosek” zawsze otwiera modal wniosku w miejscu; przejścia między zakładkami nie używamy jako reakcji na przycisk akcji

## 2026-08-11 — feat(urlopy): Moje dane jako przeciągalne karty z pełnym saldem lat

### architektura / API
- dodano `DraggableCard` — karta przenoszona myszką za nagłówek, pozycja zapamiętywana w `localStorage` (klucz `leaves-card-pos-<id>`), przycisk „Ułóż karty od nowa” czyści zapis
- `MyLeavesTab` przebudowany na trzy karty: dane osobowe (z akcjami Nowy wniosek / Dodaj wpis), saldo dni na lata, podopieczni; tabela urlopów leży domyślnie pod kartami
- `MyLeavesTab` pobiera `GET /leave-requests/dashboard` — stąd „pozostało mi do wybrania”, „wybrany w tym roku” i rozbicie na lata (bieżący − 4)
- `DependentsSection` zwężona: lista wierszy zamiast kafli, formularz rozwijany dopiero po „+ Dodaj podopiecznego”, bez wybieraka pracownika; raportuje liczbę podopiecznych do karty danych osobowych

### wytyczne
- `ui-karta` `DraggableCard` — pozycje kart są per przeglądarka (localStorage), nie per użytkownik w bazie; czyszczenie cache przywraca układ domyślny
- `ui-zakladka` `MyLeavesTab` — saldo dni pochodzi z ostatniego wniosku użytkownika (pola `remaining*`), a nie z wyliczenia z wymiaru urlopu; do policzenia go realnie brakuje pola `dni_urlopu_na_rok`

## 2026-08-11 — fix(urlopy): zakładka Moje dane zawężona do zalogowanego użytkownika

### architektura / API
- `GET /leaves/employees` — pytający zawsze trafia na listę pracowników, nawet jeśli jego firma nie jest w `LEAVE_COMPANIES` (ADMIN bez firmy mógł nie zobaczyć samego siebie)
- `MyLeavesTab` — siatka wpisów filtrowana do `currentUserId`; usunięty przełącznik „Tylko moje wpisy” oraz kolumny Pracownik i Firma (zbędne przy jednej osobie)
- `MyLeavesTab` — dodany nagłówek tożsamości (imię, nazwisko, email, firma); sekcja Podopieczni bez wybieraka pracownika
- `LeaveModal` — nowy props `defaultUserId`, dzięki czemu „Dodaj wpis” w Moich danych od razu wskazuje zalogowanego

### wytyczne
- `ui-zakladka` `MyLeavesTab` — zakładka „Moje dane” pokazuje wyłącznie dane zalogowanego użytkownika, także adminowi; cudze wpisy należy oglądać w zakładkach wniosków i Dashboard

## 2026-08-11 — feat(urlopy): podopieczni i urlop opiekuńczy

### schema.prisma
- dodano model `Dependent` (tabela `dependents`) — podopieczny użytkownika: `firstName`, `lastName`, `birthDate`, FK `userId` (onDelete Cascade)
- dodano relację `User.dependents` (1:N) — każdy użytkownik może mieć wielu podopiecznych
- dodano pole `LeaveRequest.dependentId` + relację `LeaveRequest.dependent` (onDelete SetNull) — wniosek wskazuje, na kogo brany jest urlop opiekuńczy
- migracja `20260811130000_add_dependents`

### architektura / API
- dodano `DependentsController` + `DependentsService` w `LeavesModule`
- dodano `GET /dependents?userId=`, `POST /dependents`, `PATCH /dependents/:id`, `DELETE /dependents/:id`
- `LeaveRequestsService` waliduje wnioski: rodzaj o kodzie `OPIEKA` wymaga `dependentId`, a wskazany podopieczny musi należeć do wnioskodawcy
- `LeaveRequestModal` — pola podopiecznego pojawiają się tylko dla rodzaju Opieka: przy jednym podopiecznym dane pokazują się od razu, przy wielu najpierw dropdown wyboru
- `DependentsSection` — zarządzanie podopiecznymi w zakładce „Moje dane” (dodaj / edytuj / usuń)

### słownik
- dodano wiersze modelu `Dependent`, serwisu, endpointów i komponentów podopiecznych

### wytyczne
- `schema-pole` `LeaveRequest.dependentId` — wymagane wyłącznie dla rodzaju o kodzie `OPIEKA`; dla pozostałych rodzajów zapisywane jest `null`, także gdy front coś przyśle
- `back-stala` `CARE_LEAVE_CODE` — rozpoznanie urlopu opiekuńczego idzie po `LeaveType.code`, nigdy po nazwie; stała lustrzana w `leavesTheme.js`
- `back-funkcja` `DependentsService.resolveSubject` — cudzych podopiecznych czyta i edytuje tylko ADMIN albo bezpośredni przełożony pracownika

## 2026-08-11 — feat(urlopy): widok zakładkowy (Moje dane / Wnioski / Wnioski podwładnych / Dashboard)

### schema.prisma
- dodano pole `leaveTypeId` w modelu `LeaveRequest` — rodzaj_urlopu, FK do istniejącego słownika `LeaveType` (opcjonalne, onDelete SetNull)
- dodano pole `daysCount` w modelu `LeaveRequest` — dni_urlopu, Float default 1
- dodano relacje `LeaveRequest.leaveType` i `LeaveType.requests`
- migracja `20260811120000_leave_request_type_days`

### architektura / API
- dodano `LeaveRequestsController` + `LeaveRequestsService` w `LeavesModule`
- dodano `GET /leave-requests/mine`, `GET /leave-requests/subordinates`, `GET /leave-requests/dashboard?userId=`, `POST /leave-requests`, `PATCH /leave-requests/:id`, `DELETE /leave-requests/:id`
- `LeavesPage` przebudowany na pasek zakładek w stylu WBS: Moje dane, Wnioski, Wnioski moich podwładnych, Dashboard; zakładka podwładnych ukryta przy scope SELF
- zakładki rodzajów urlopu zeszły poziom niżej — są teraz podzakładkami w `MyLeavesTab`, z przełącznikiem „Tylko moje wpisy”
- `LeaveRequestModal` odwzorowuje formularz źródłowy (Imię Nazwisko, rodzaj_urlopu, data_od, data_do, komentarz, dni_urlopu) + sekcja rozwijana z obecnością w biurze i saldem dni
- `LeavesDashboardTab` — cztery panele: FILTR, szczegóły pracownika, saldo dni do wybrania, wnioski wybranego pracownika

### słownik
- dodano wiersze modułu wniosków (serwis, controller, endpointy) i komponentów zakładek; usunięto martwe wpisy po refaktorze `LeavesPage`

### wytyczne
- `back-endpoint` `PATCH /leave-requests/:id` — `approvedAt` może ustawić wyłącznie bezpośredni przełożony autora albo ADMIN; autor nie zatwierdza własnego wniosku
- `schema-model` `LeaveRequest` — po zatwierdzeniu (`approvedAt`) autor traci prawo edycji i usunięcia; zmiany może wprowadzać już tylko przełożony lub ADMIN
- `back-endpoint` `GET /leave-requests/dashboard` — parametr `userId` dopuszczalny tylko dla ADMIN albo bezpośredniego przełożonego wskazanego pracownika

## 2026-08-11 — feat(urlopy): tabela wniosków urlopowych (LeaveRequest)

### schema.prisma
- dodano model `LeaveRequest` (tabela `leave_requests`) — wniosek urlopowy pracownika
- dodano pola: `dateStart`/`timeStart`, `dateEnd`/`timeEnd`, `officeFrom`/`officeTo` (w biurze od/do), `comment`, `submittedAt` (data złożenia), `approvedAt` (data zatwierdzenia), `createdAt` (timestamp)
- dodano pola salda dni pozostałych do wybrania: `remainingY4` (zaległy sprzed 4 lat), `remainingY3`, `remainingY2`, `remainingY1` (sprzed roku), `remainingCurrentYear` (z tego roku) — typ Float, default 0
- dodano relację `User.leaveRequests` (1:N do `LeaveRequest`, onDelete Cascade)
- migracja `20260811110000_add_leave_requests` + indeksy na `userId`, `dateStart`, `submittedAt`

### słownik
- dodano wiersze modelu `LeaveRequest` w sekcji `### Moduł Urlopy (leaves)`

### wytyczne
- `schema-pole` `LeaveRequest.timeStart` / `timeEnd` — godziny trzymane jako `String` w formacie "HH:mm", osobno od pól datowych; nie łączyć ich z `dateStart`/`dateEnd` w bazie
- `schema-pole` `LeaveRequest.remainingY4`..`remainingCurrentYear` — to migawka salda dni **jeszcze do wybrania** w chwili składania wniosku, nie liczba dni wnioskowanych

## 2026-08-11 — feat(urlopy): moduł Urlopy — słownik rodzajów, wpisy per pracownik, gating po firmie

### schema.prisma
- dodano model `LeaveType` — słownik rodzajów urlopu (`code`, `name`, `color`, `sortOrder`, `isActive`); jeden wiersz = jedna zakładka w widoku Urlopy
- dodano model `Leave` — wpis urlopowy pracownika (`userId`, `leaveTypeId`, `dateFrom`, `dateTo`, `daysCount`, `note`)
- dodano relację `User.leaves` (1:N do `Leave`, onDelete Cascade)
- dodano relację `Leave.leaveType` (N:1 do `LeaveType`, onDelete Restrict)
- pole `User.company` istniało wcześniej — otrzymało anchor `user-company` i jest teraz edytowalne z UI
- migracja `20260811100000_add_leaves` zakłada obie tabele i seeduje 6 rodzajów urlopu: Wypoczynkowy, L4, Bezpłatny, Opieka, Na żądanie, Do wyboru za święto w sobotę

### architektura / API
- dodano `LeavesModule` (`apps/backend/src/leaves/`) zarejestrowany w `AppModule`
- dodano `GET /leaves/access` — zwraca `{ enabled, canEdit, scope, company }`; `enabled` gdy user ma firmę z `LEAVE_COMPANIES` albo rolę ADMIN
- dodano `GET /leaves/types`, `GET /leaves/employees`, `GET /leaves?leaveTypeId=`, `POST /leaves`, `PATCH /leaves/:id`, `DELETE /leaves/:id`
- `JwtStrategy.validate` zwraca dodatkowo `company` w `req.user`
- frontend: nowy widok `/urlopy` (`LeavesPage`) z zakładkami per rodzaj urlopu i edycją inline w AG Grid, modal `LeaveModal` w stylu `EditUserModal`
- sidebar System: przycisk „Urlopy" renderowany tylko gdy `GET /leaves/access` zwróci `enabled: true`
- `UsersPage`: nowa kolumna „Firma" (edycja inline, agSelectCellEditor), `EditUserModal`: pole Firma z podpowiedziami

### słownik
- dodano sekcję `### Moduł Urlopy (leaves)` — modele, endpointy, serwis, widok, modal, kolumna Firma

### wytyczne
- `back-stala` `LEAVE_COMPANIES` — lista firm z modułem Urlopy żyje w `leaves.service.ts` i jest lustrzana w `apps/frontend/src/utils/leaveCompanies.js`; zmiana w jednym miejscu wymaga zmiany w drugim
- `back-endpoint` `GET /leaves` — widoczność danych rozstrzyga wyłącznie backend (`scope`): ADMIN → wszyscy, przełożony → on + bezpośredni podwładni, pracownik → tylko on; frontend nie filtruje
- `schema-model` `Leave` — zapis/edycja/usuwanie wyłącznie dla roli ADMIN (`canEdit`); przełożony i pracownik mają dostęp tylko do odczytu

# CHANGELOG — Ignite ERP

Zmiany strukturalne: schemat bazy, architektura, API. Bugfixy i refaktory nie są tu zapisywane.

---

## 2026-08-10 — feat(dashboard): akceptacja baseline sygnalizowana kolorem przełącznika wersji

### architektura / API
- usunięty chip `ZAAKCEPTOWANE` z headera (`dashboard-order-stage-badge`) — etap zamówienia (`acceptance.orderStage`) nie jest już nigdzie renderowany w headerze
- `ui-stan` `baselineAccepted` — przełącznik wersji (snapshotu) i jego rozwijana lista są zielone (emerald) zamiast niebieskich, gdy zamówienie ma zaakceptowany baseline; szczegóły akceptacji (wersja · kto · kiedy) przeniesione do tooltipa przycisku, żeby nie zginęły razem z chipem

### słownik
- usunięto `dashboard-order-stage-badge` — chip zniknął z headera
- dodano `dashboard-baseline-accepted` — `baselineAccepted` w `DashboardPage.jsx`

---

## 2026-08-10 — fix(materials): kciuk kopiuje produkt Wyceny do Zakupu jako OSOBNY wpis

### architektura / API
- `back-funkcja` `setPurchase` — `PATCH /material-requirements/proposals/:id/set-purchase` wywołane na propozycji `isOffer` nie flaguje już tego samego rekordu, tylko zakłada jego kopię (`materializePurchaseCopy`) i to jej nadaje rolę `isPurchase`. Dotąd jeden `ProductProposal` pełnił obie role, więc split pokazywał po obu stronach TEN SAM wiersz: edycja albo usunięcie produktu po stronie Zakupu kasowała produkt Wyceny
- `back-funkcja` `materializePurchaseCopy` — kopia produktu ofertowego do osobnej propozycji zakupowej. Gdy strona Zakup ma już swój (nieofertowy) rekord, kopia go nadpisuje w miejscu, więc powtórne kliknięcie kciuka nie mnoży propozycji. Cena startowa zakupu = `purchasePriceNetto ?? priceNetto` oferty; z rekordu ofertowego schodzi `isPurchase` i `purchasePriceNetto`. Pola plikowe (`imageUrl`, `dataSheet*`, `compliance*`) NIE są kopiowane — dwa rekordy wskazywałyby jeden plik na dysku
- `back-funkcja` `setOffer` i `selectProposal` — kierunek odwrotny domknięty: propozycja przejmująca rolę „Wycena" oddaje rolę „Zakup" własnej kopii
- `ui-funkcja` `deleteProduct` (`ProductSideCard`) — nowy przycisk „Usuń produkt" na każdej stronie splitu; kasuje wyłącznie propozycję tej strony (stary, współdzielony wpis traci tylko rolę Zakupu przez `clear-purchase`)
- `ui-karta` `BaselineSplitCard` — plakietka `= produkt z wyceny` zamieniona na ostrzegawcze `wspólny wpis z wyceną`; oznacza wyłącznie dane sprzed rozdzielenia ról

### migracje
- `20260810140000_split_shared_offer_purchase_proposal` — rozdziela istniejące propozycje pełniące obie role: kopia zakupowa z ceną `COALESCE(purchasePriceNetto, priceNetto)`, rekord ofertowy traci `isPurchase` i `purchasePriceNetto`

### słownik
- dodano `mat-req-materialize-purchase-copy` — `materializePurchaseCopy` w `material-requirements.service.ts`
- dodano `product-side-card-delete-product` — `deleteProduct` w `WbsMaterialsPanel.jsx`

### wytyczne
- `schema-pole` `ProductProposal.isOffer` / `isPurchase` — jeden rekord = jedna rola. Żadna ścieżka nie może ustawić obu flag na tej samej propozycji; produkt wspólny dla obu stron powstaje przez kopię, nie przez współdzielenie wiersza. Inaczej usunięcie/edycja po jednej stronie splitu niszczy drugą
- `schema-pole` `ProductProposal.purchasePriceNetto` — pole legacy, obsługuje wyłącznie wpisy sprzed rozdzielenia ról; nowe ceny zakupu idą w `priceNetto` propozycji zakupowej

---

## 2026-08-10 — feat(orders): czcionka panelu porównawczego dopasowywana do szerokości

### architektura / API
- `ui-funkcja` `fitTableFont` — czcionka tabeli porównania dobierana pomiarem: start od 16px, zejście proporcją `szerokość panelu / szerokość treści`, dolna granica 9px. Kilka przebiegów, bo zawijanie tekstu nie skaluje się liniowo. Przeliczenie po zmianie danych i przez `ResizeObserver` na kontenerze, więc panel dopasowuje się też przy zmianie rozmiaru okna
- wszystkie rozmiary WEWNĄTRZ tabeli (czcionki pomocnicze, `max-w` kolumn, padding poziomy) przeliczone z px na `em` — inaczej ~200px stałego paddingu z 11 kolumn nie schodziło razem z fontem i tabela nie mieściła się w węższych osadzeniach. Pasek KPI nad tabelą zostaje w px, nie skaluje się

### słownik
- dodano `comparison-fit-font` — `fitTableFont` w `ComparisonPanel.jsx`

### wytyczne
- `ui-funkcja` `comparison-fit-font` — nowe elementy w tabeli porównania wymiaruj w `em`, nie w px; wartość w px nie zmniejszy się razem z czcionką i przywróci poziomy suwak

---

## 2026-08-10 — fix(wbs): usunięcie węzła kasuje kartę materiałową, gdy traci ostatnie powiązanie

### architektura / API
- `back-funkcja` `deleteNode` — karta materiałowa, której po usunięciu węzłów nie zostaje ŻADNE powiązanie WBS, jest teraz usuwana zamiast odczepiana (`wbsNodeId: null`, `quantity: 0`). Odczepiona karta była widmem: panel Materiały kluczuje po `wbsNodeId`, więc znikała z UI i nie dało się jej otworzyć ani skasować, ale nadal liczyła się w porównaniu Wycena↔Zakup. Karta przypisana do kilku węzłów przeżywa usunięcie części z nich — zostaje przepięta na pozostałe, z przeliczonymi `wbsNodeIds` i `wbsNodeAllocations`
- `DELETE /wbs-nodes/:id` zwraca dodatkowo `deletedRequirements` — ile kart poszło razem z węzłami
- kasowanie karty zdejmuje kaskadą jej `ProductProposal`; `QuickQuoteItem.materialRequirementId` ma `SetNull`, więc zamrożone wyceny baseline przeżywają

### słownik
- dodano `delete-node-orphan-cards` — usuwanie osieroconych kart w `deleteNode`

### wytyczne
- `back-funkcja` `deleteNode` — karta materiałowa bez `wbsNodeId` jest nieosiągalna w UI (panel Materiały kluczuje wyłącznie po tym polu), więc „zachowanie" jej przy usuwaniu węzła jest pozorną ochroną — nie zostawiaj takich wierszy

---

## 2026-08-10 — feat(orders): sumy Wycena / Zakup / Δ przeniesione do nagłówków kolumn

### architektura / API
- pasek KPI panelu porównawczego oddał sumy do nagłówka tabeli: Δ trafiła do nagłówka kolumny Δ (zamiast samej litery), a sumy stron nad kolumny „Wartość". W pasku zostały tylko etykieta baseline, licznik `zakupione n/m`, chipy odchyleń i akcje
- z nagłówków grup zniknęły opisy „Wycena (ilość · cena · wartość · dostawca)" / „Zakup (…)" — powielały wiersz podnagłówków; strony rozróżnia teraz kolor podnagłówków (pomarańcz = Wycena, czerwień = Zakup)
- `ui-modal` `materials-comparison-modal` — szerokość `max-w-5xl` → `max-w-[72vw]`, wysokość `85vh` → `92vh`; tabela porównania `max-h-70vh` → `78vh`; czcionka panelu +4px

### słownik
- dodano `comparison-delta-summary` — `deltaSummary` w `ComparisonPanel.jsx`
- dodano `comparison-side-sums` — sumy stron w nagłówkach grup kolumn

### wytyczne
- `ui-kolumna` `comparison-delta-summary`, `comparison-side-sums` — każda suma stoi w nagłówku kolumny (grupy), którą sumuje, i nigdzie indziej; jedno miejsce prawdy, żeby wartość nie rozjechała się z sumowaną kolumną

---

## 2026-08-10 — feat(suppliers): usunięcie dostawcy i powrót pola do pustego

### architektura / API
- `ui-dropdown` `SupplierPicker` — dwie drogi wyczyszczenia wyboru: krzyżyk przy wybranej wartości i pozycja „— bez dostawcy —" na szczycie listy. Obie wołają `onChange(null)`, pole wraca do „Wybierz dostawcę…". Wcześniej kontrakt `onChange(supplier | null)` deklarował null, ale żadna ścieżka UI go nie wywoływała — raz wybranego dostawcy nie dało się zdjąć
- `PATCH /material-requirements/proposals/:proposalId` z `{"supplierId": null}` czyści `ProductProposal.supplierId` (relacja `onDelete: SetNull`) — bez zmian w backendzie, ścieżka działała, brakowało tylko wywołania z UI
- `ui-funkcja` `supplierChange` w `ProductSideCard` nie zakłada już pustej propozycji, gdy czyszczony jest dostawca na pozycji bez produktu

### słownik
- dodano `supplier-picker-clear` — `clearSupplier` w `SupplierPicker.jsx`

### wytyczne
- `ui-dropdown` `SupplierPicker` — po akceptacji baseline zdjęcie dostawcy po stronie Wyceny przechodzi przez `assertProposalOfferEditable` (guard oferty, manager może odblokować); strona Zakupu czyści się bez przeszkód

---

## 2026-08-10 — feat(orders): panel porównawczy to split Wycena↔Zakup, nie dwie kopie tej samej ceny

### architektura / API
- `GET /orders/:nodeId/comparison` — obie strony pochodzą teraz z `ProductProposal`, nie z jednego `MaterialRequirement.budgetedPriceNetto`. Lewa (WYCENA) = propozycja `isOffer` klonu baseline, fallback na `budgetedPriceNetto` wymagania. Prawa (ZAKUP) = propozycja `isPurchase` żywego wiersza; gdy ta sama propozycja pełni obie role, cena zakupu to `purchasePriceNetto`. Wcześniej obie kolumny czytały to samo pole i pokazywały identyczne liczby
- strona Zakupu **nie ma fallbacku** na cenę wyceny — brak produktu `isPurchase` daje `current: null` (UI: „jeszcze nie zakupiony"), a pozycja wypada z sum. Usunięto `kpi.forecastSum` (prognozował zakup ceną wyceny)
- `kpi.deltaSum` = suma kolumny Δ, czyli wyłącznie wiersze mające OBIE wartości; nowe `kpi.purchasedOfferSum` to ich wycena i mianownik `deltaPct`. `coveragePriced` znaczy teraz „ile pozycji ma produkt zakupu"
- wiersz zwraca `baseline.supplier` / `baseline.product` i `current.supplier` / `current.product` — dostawca jest atrybutem propozycji, więc każda strona ma własnego
- odchylenie `KURSOWE` usunięte: `ProductProposal` nie ma waluty ani kursu, więc detekcja była nieosiągalna. `CENOWE` odpala tylko gdy obie strony mają cenę
- `ui-sekcja` `BudgetModesPanel` — żywe wymagania czyta z aktywnej wersji (`versionId` niepuste, fallback na `null`) zamiast wyłącznie `versionId=null`; tryb Wykonanie liczy cenę i wartość z samego wymagania, nie ze strony Zakup porównania

### słownik
- dodano `comparison-build-offer`, `comparison-build-purchase` — budowa stron Wycena/Zakup w `OrdersService.comparison`
- dodano `comparison-side-styles`, `comparison-not-purchased` — kolory stron (Wycena pomarańczowa, Zakup czerwony) i komórka „jeszcze nie zakupiony"
- usunięto `comparison-source-styles` — badge źródła ceny (FO/QQ/MAN) nie dotyczy strony Zakupu

### wytyczne
- `schema-pole` `ProductProposal.purchasePriceNetto` — czytaj cenę zakupu jako `isOffer ? purchasePriceNetto : priceNetto`; jedna propozycja może pełnić obie role splitu i wtedy `priceNetto` należy do WYCENY
- `back-funkcja` `OrdersService.comparison` — strona Zakupu nigdy nie dostaje fallbacku na cenę wyceny; brak zakupu ma zostać widoczny jako brak, nie jako zero-odchylenie

---

## 2026-08-10 — fix(orders): porównanie baseline↔żywe czyta aktywną wersję zamiast legacy baseline

### architektura / API
- `GET /orders/:nodeId/comparison` — „żywe dane" to teraz wiersze AKTYWNEJ wersji (`resolveVersionId`), a nie `versionId=null`. Baseline null to legacy sprzed wersjonowania i niósł nieaktualny zakres (materiały wycofane w kolejnych snapshotach wracały do porównania jako `ZAKRES_PLUS`). Fallback na `null` zostaje, gdy aktywna wersja nie ma własnych wierszy
- parowanie baseline↔żywe po korzeniu klonu `sourceRequirementId ?? id` po obu stronach zamiast jednostronnego `baseline.sourceRequirementId → live.id`. Poprzednia wersja nie parowała nic, gdy `sourceRequirementId` był NULL (dane sprzed wprowadzenia pola) → `baselineSum` wychodził 0 zł
- panel porównawczy przeniesiony z nagłówka zamówienia (DashboardPage) do nagłówka sekcji **Materiały** w `UnifiedWbsPanel`

### słownik
- zmieniono `materials-comparison-kpi`, `materials-show-comparison`, `materials-comparison-chip`, `materials-comparison-modal` — przeniesione z `DashboardPage.jsx` (dawne `dashboard-*`) do `UnifiedWbsPanel.jsx`
- usunięto `dashboard-fetch-comparison-kpi`

### wytyczne
- `back-funkcja` `OrdersService.comparison` — „żywe dane" wymagań materiałowych czytaj przez `resolveVersionId`, nigdy na sztywno `versionId: null`; ten drugi to legacy sprzed wersjonowania
- `schema-pole` `MaterialRequirement.sourceRequirementId` — jest NULL w danych sprzed wprowadzenia pola; każde parowanie klon↔oryginał licz jako `sourceRequirementId ?? id` (korzeń łańcucha), inaczej stare projekty nie sparują się wcale

---

## 2026-08-10 — feat(orders,materials): akceptacja baseline blokuje wartości ofertowe + podgląd produktu w splicie (v2026.08.10.770)

### schema.prisma
- dodano pole `imageUrl` w modelu `MaterialRequirement` — print screen / zdjęcie POZYCJI, wspólne dla obu stron splitu Wycena/Zakup. Osobne od `Material.imageUrl`: katalog jest globalny (jeden zrzut podmieniałby zdjęcie produktu we wszystkich projektach), a obrazek pozycji musi działać zanim wybrany zostanie jakikolwiek produkt katalogowy

### migracje
- `20260810120000_add_image_url_to_material_requirement` — kolumna `imageUrl` na `material_requirements`

### architektura / API
- dodano `back-funkcja` `assertOfferEditable` + `back-funkcja` `pickOfferChanges` (`common/offer-lock.util.ts`) — jedna reguła blokady wartości ofertowych po akceptacji baseline dla całego backendu: brak akceptacji → przechodzi bez śladu, manager/admin → przechodzi z wpisem w `AuditLog`, reszta → 403. Zastępuje lokalny guard F4 obsługujący samo `budgetedPriceNetto`
- `back-endpoint` `PATCH /wbs-nodes/:id/budget` i `PATCH /wbs-nodes/:id` przyjmują `req.user` i przepuszczają przez guard zmiany `unitCost`, `margin`, `discount`, `quantity`, `unitPrice` oraz zerowanie wyceny przy zmianie typu liścia na `group` — blokada obejmuje WSZYSTKIE typy liści (praca, usługa, paliwo, nocleg), nie tylko materiał/sprzęt
- `back-endpoint` `PATCH /material-requirements/:id` — guard rozszerzony z `priceNetto` na `quantity`; `PATCH /material-requirements/proposals/:id`, `.../set-offer`, `.../select`, `PATCH|DELETE /material-requirements/:id/offer` — guard odpala gdy propozycja pełni rolę `isOffer` (strona „Zakup" i `purchasePriceNetto` pozostają wolne)
- `back-funkcja` `uploadImage` zapisuje obrazek na `MaterialRequirement.imageUrl` zamiast `Material.imageUrl`; wcześniej pozycja bez `materialId` dostawała 400 („Brak przypisanego materiału"). Odczyt (`getImageStream`, flatten w `findOne`) czyta własny obrazek pozycji, a gdy go brak — spada na katalogowy
- dodano `back-endpoint` `DELETE /material-requirements/:id/image` — kasuje obrazek pozycji (katalogowy wraca jako fallback)
- `back-funkcja` `cloneVersionData` przenosi `MaterialRequirement.imageUrl` do klonu wersji
- dodano `ui-sekcja` `OfferLockGuard` (`components/shared/OfferLockGuard.jsx`) — module-store blokady + modal: manager odblokowuje edycję na czas sesji, użytkownik bez uprawnień dostaje komunikat. `ui-funkcja` `guardOfferEdit` wołana w lejkach zapisu (`updateNodeField`, `saveBudgetField`, `applyLeafDefaults`, `patchField`/`priceBlur`/`supplierChange` w `ProductSideCard`), `ui-funkcja` `offerLockInputProps` wpinana w pola ofertowe `BudgetTable`, `WBSHybridTable` i `WbsMaterialsPanel`
- `ui-sekcja` `BaselineSplitCard` — nowe pole „Podgląd produktu" obok zwężonego okna „Wymagania techniczne (wspólne)": klik = wybór pliku, najechanie + Ctrl+V = wklejenie zrzutu ze schowka (`ui-sekcja` `RequirementImageBox`), kosz na hoverze usuwa obrazek

### słownik
- dodano `offer-lock-util`, `assert-offer-editable`, `pick-offer-changes`, `offer-locked-wbs-fields`, `offer-lock-user` — backendowa reguła blokady
- dodano `offer-lock-guard`, `guard-offer-edit`, `use-offer-lock`, `set-offer-lock-state`, `offer-lock-input-props`, `request-offer-unlock`, `offer-lock-state`, `offer-lock-request-fn`, `offer-value-fields`, `offer-locked`, `update-node-field-offer-lock`, `budget-table-offer-locked`, `wbs-hybrid-offer-lock`, `wbs-materials-offer-locked`, `product-side-card-lock` — blokada po stronie UI
- dodano `mat-req-image-url`, `mat-req-upload-image`, `mat-req-delete-image`, `mat-req-delete-image-endpoint`, `requirement-image-box` — obrazek pozycji
- dodano `wbs-budget-offer-lock`, `wbs-node-offer-lock`, `proposal-offer-lock`, `assert-proposal-offer-editable` — punkty wpięcia guardu

### wytyczne
- akceptacja baseline blokuje WARTOŚCI, nie STRUKTURĘ — dodawanie i usuwanie liści, nazwy, komentarze, statusy i cała strona „Zakup" zostają edytowalne. Każdy nowy endpoint zapisujący nośnik ceny/ilości ofertowej musi zawołać `assertOfferEditable`, inaczej powstaje obejście blokady
- `ui-funkcja` `guardOfferEdit` — wołaj PRZED optimistic update, nie po; odrzucona zmiana zostawałaby inaczej na ekranie do najbliższego odświeżenia
- `schema-pole` `MaterialRequirement.imageUrl` — obrazek pozycji ma pierwszeństwo nad `Material.imageUrl`; katalogowy zostaje wyłącznie jako fallback odczytu (nie zapisujemy już zrzutów do katalogu globalnego)

## 2026-08-10 — fix(wbs): ilość synchronizowana relacją 1:1, nie tabelą alokacji (v2026.08.10.769)

### architektura / API
- `back-funkcja` `syncMaterialsFromWbsNode` przy braku wiersza w `WbsNodeMaterial` spada na relację `MaterialRequirement.wbsNodeId` i zapisuje tam ilość. Wcześniej kończyła się na `if (allocs.length === 0) return`, więc dla ~81% pozycji ilość z WBS nie docierała do wymagania
- `back-endpoint` `PATCH /material-requirements/:id` z polem `quantity` przy braku alokacji kieruje zapis na powiązany `schema-model` `WbsNode` (`back-funkcja` `writeWbsNodeQuantity`), a wymaganie dostaje odbicie — zamiast zapisu wyłącznie po stronie wymagania
- `back-funkcja` `writeWbsNodeQuantity` przelicza `schema-pole` `WbsNode.totalCost` i `WbsNode.totalPrice` przy każdej zmianie ilości; wcześniej zapis ilości zostawiał totale nieprzeliczone
- `ui-sekcja` `BaselineSplitCard` liczy ilość z węzła WBS (`ui-propsy` `wbsNode.quantity`), czyli z tej samej wartości co kolumna „Ilość" rozwiniętego wiersza; `WBSHybridTable` przekazuje `quantity` w propsie `wbsNode`

### wytyczne
- `schema-pole` `WbsNode.quantity` — jedyne źródło prawdy dla ilości; `MaterialRequirement.quantity` jest jego odbiciem. Każda ścieżka zapisu ilości musi trafiać najpierw na węzeł
- `ui-sekcja` `BaselineSplitCard` jest rozwinięciem wiersza tabeli Materials — każda liczba w splicie musi pochodzić z tego samego nośnika co odpowiadająca jej kolumna wiersza

## 2026-08-10 — feat(materials): dwukierunkowa propagacja ceny jednostkowej + działania matematyczne w splicie (v2026.08.10.768)

### architektura / API
- `back-endpoint` `PATCH /material-requirements/:id` z polem `priceNetto` dodatkowo synchronizuje propozycję `isOffer` (`back-funkcja` `syncOfferProposalPrice`) — cena wpisana w kolumnie „Koszt jedn. oferty" tworzy/aktualizuje nośnik ceny, zamiast zostawiać pustą stronę „Wycena" w `ui-sekcja` `BaselineSplitCard`
- `back-endpoint` `PATCH /wbs-nodes/:id` (pola budżetowe) propaguje `schema-pole` `WbsNode.unitCost` → `schema-pole` `MaterialRequirement.budgetedPriceNetto` → propozycja `isOffer` (`back-funkcja` `syncOfferPriceFromWbsNode`). Do tej pory przepływ był jednokierunkowy i koszt jednostkowy wpisany w budżecie WBS nie wracał do widoku Materials
- `ui-sekcja` `BaselineSplitCard` — pola „Koszt jedn." i „Koszt zakupu" przyjmują wyrażenia matematyczne po `=` (`ui-funkcja` `evalQtyFormula`), z podglądem wyniku; do bazy trafia wyłącznie liczba

### wytyczne
- cena materiału ma trzy nośniki — `ProductProposal(isOffer).priceNetto`, `MaterialRequirement.budgetedPriceNetto`, `WbsNode.unitCost`. Każda nowa ścieżka zapisu ceny musi domykać wszystkie trzy, inaczej rozjazd zamraża się w snapszocie wersji i przechodzi do baseline przy akceptacji
- `schema-pole` `MaterialRequirement.sourceRequirementId` — jedyny klucz parowania baseline↔żywe w `back-funkcja` `comparison`; klon wersja→wersja musi wskazywać na żywy wiersz (`versionId = null`), nie na klon poprzedniej wersji

## 2026-08-09 — fix(materials): BaselineSplitCard — koniec restartu widoku i cofania wartości przy wypełnianiu pól (v2026.08.09.766)

### architektura / API
- `ui-funkcja` `refreshCards` (WbsMaterialsPanel) i `ui-funkcja` `reloadCard` (WBSHybridTable) przyjmują opcję `{ silent: true }` — odświeżają samą kartę, bez `onWbsUpdate` / `onMaterialReqUpdated`. Edycja pola tekstowego propozycji nie zmienia budżetu, a wcześniej każde opuszczone pole ciągnęło pełne przeładowanie drzewa WBS, listy wymagań, `/materials` i `/offers` (19 zapytań na 4 pola → 9)
- `ui-funkcja` `priceBlur` czeka teraz na `onPropagatePrice` przed odświeżeniem; `ui-funkcja` `handlePropagatePrice` czeka na `onNodeFieldSave`. Wcześniej zapisy szły fire-and-forget i odczyt wyprzedzał własny PATCH

### wytyczne
- `ui-funkcja` `onRefresh` w `BaselineSplitCard` / `ProductSideCard` — wołaj z `{ silent: true }` dla pól, które nie zmieniają budżetu (producent, model, nazwa, dostępność, adres WWW, dostawca, wymagania techniczne). Pełne odświeżenie zostaw dla ceny i zmian ról Wycena/Zakup
- każdy `useEffect` synchronizujący lokalny stan pola z danymi z serwera musi mieć bufor „zapis w locie" (`pendingRef`) — bez niego spóźniony odczyt cofa świeżo wpisaną wartość; objaw widoczny tylko przy realnym opóźnieniu sieci, na localhoście nie występuje
- każdy `fetch` odświeżający listę/kartę potrzebuje licznika sekwencji — odpowiedzi wracają w innej kolejności niż wysłane i starsza nadpisuje nowszą

## 2026-08-09 — fix(materials): produkty z etapu ofertowania nie trafiały na stronę „Wycena" splitu (v2026.08.09.765)

### architektura / API
- `back-funkcja` `selectProposal` — wybór produktu na etapie ofertowania ustawia teraz także `isOffer` (i zdejmuje `isOffer` z rodzeństwa). Wcześniej ustawiał wyłącznie `isSelected`, a `BaselineSplitCard` szuka produktu po `isOffer` — przez to po akceptacji baseline lewy panel „Wycena" był pusty mimo wybranego wcześniej produktu, który lądował dopiero na liście „lub wybierz istniejącą propozycję"
- `back-funkcja` `cloneVersionData` — klon `ProductProposal` przenosi teraz `isOffer`, `isPurchase`, `purchasePriceNetto` i `supplierId`. Bez tego snapshot wersji gubił role splitu Wycena/Zakup oraz dostawcę

### migracje
- `20260809150000_backfill_is_offer_from_is_selected` — backfill 57 istniejących propozycji: `isSelected` bez `isOffer` → `isOffer = true` (pomija wymagania mające już jawnie wskazaną propozycję ofertową)
- `20260809151000_dedupe_is_offer_per_requirement` — legacy duplikaty (dwa identyczne rekordy propozycji) dostały po backfillu obie flagę; zostaje najstarsza, reszta traci `isOffer`

### wytyczne
- `schema-pole` `ProductProposal.isOffer` — jedyne źródło prawdy o produkcie strony „Wycena". Każda ścieżka wyboru produktu (`selectProposal`, `setOffer`, tworzenie propozycji z `ProductSideCard`) MUSI ustawić tę flagę, inaczej produkt jest niewidoczny w splicie. `isSelected` zostaje jako flaga legacy/katalogowa
- `back-funkcja` `cloneVersionData` — potwierdzenie istniejącej zasady: każda nowa kolumna `ProductProposal` musi zostać dopisana do klonu, inaczej znika w snapshotach wersji

## 2026-08-09 — feat(materials): pola produktu zawsze widoczne w ProductSideCard, propozycja tworzona niejawnie (v2026.08.09.764)

### architektura / API
- `ProductSideCard` (obie strony splitu Wycena/Zakup) pokazuje teraz zawsze pełny zestaw pól (Producent/Model/Nazwa handlowa/Koszt/Dostępność/Adres WWW/Dostawca), niezależnie od tego czy strona ma już przypisaną propozycję — wcześniej pusty stan pokazywał tylko dostawcę i przyciski AI/ręcznie
- nowa funkcja `ensureProposal` — pierwsza edycja dowolnego pola (albo wybór dostawcy) na stronie bez produktu tworzy propozycję z aktualnie wypełnionych pól i przypisuje ją do roli tej strony (`set-offer`/`set-purchase`); deduplikowana przez `creatingRef` żeby szybkie Tab przez kilka pól nie stworzyło kilku propozycji naraz
- usunięto mini-formularz „Dodaj ręcznie"/„Inny produkt" (zbędny — pola są teraz zawsze edytowalne wprost)

### słownik
- dodano `product-side-card-ensure-proposal`
- usunięto `product-side-card-pick-supplier-only` (scalone z `ensureProposal`/`supplierChange`)

## 2026-08-09 — feat(materials): osobny kciuk kopiujący dostawcę Wycena→Zakup w BaselineSplitCard (v2026.08.09.761)

### architektura / API
- `BaselineSplitCard.copySupplierToPurchase` — nowy przycisk (kciuk) przy polu „Dostawca" strony Wycena, niezależny od kciuka kopiującego cały produkt: kopiuje wyłącznie `supplierId` do propozycji strony Zakup; jeśli Zakup nie ma jeszcze żadnej propozycji, tworzy pustą (jak przy wyborze dostawcy bez produktu) i przypisuje ją do roli Zakup

### słownik
- dodano `baseline-split-copy-supplier-to-purchase`

## 2026-08-09 — feat(materials): wybór potencjalnego dostawcy (oferenta) zanim wybrano produkt w BaselineSplitCard (v2026.08.09.760)

### architektura / API
- `ProductSideCard` (stan „Brak produktu") pozwala teraz wybrać dostawcę zanim jeszcze wybrano/dodano produkt — tworzy pustą propozycję (`productName`/`manufacturer` = '') z ustawionym `supplierId` i przypisuje ją do roli tej strony (`set-offer`/`set-purchase`)
- kciuk „kopiuj Wycena → Zakup" (`copyOfferToPurchase`) przenosi dostawcę automatycznie — operuje na tej samej propozycji (ta sama kolumna `supplierId`), bez dodatkowej logiki

### słownik
- dodano `product-side-card-pick-supplier-only` — handler wyboru dostawcy bez wybranego produktu

## 2026-08-09 — feat(materials): wybór dostawcy produktu po obu stronach BaselineSplitCard (v2026.08.09.759)

### schema.prisma
- dodano pole `supplierId` w modelu `ProductProposal` — FK do `Supplier` (SetNull), niezależny dostawca produktu dla każdej strony splitu Wycena/Zakup
- dodano relację `ProductProposal.supplier` → `Supplier` oraz odwrotną `Supplier.productProposals`

### architektura / API
- `PATCH /material-requirements/proposals/:proposalId` przyjmuje teraz `supplierId` (string | null) w DTO `updateProposal`; zwraca propozycję z dołączoną relacją `supplier`
- `GET /material-requirements/node/:nodeId` i `GET /material-requirements/:id` dołączają teraz `proposals.supplier` (wcześniej `proposals: true` bez relacji)

### słownik
- dodano `product-proposal-supplier-id`, `product-proposal-supplier`, `supplier-product-proposals` — nowe pole/relacje w schema.prisma
- dodano `product-side-card-supplier-change` — handler wyboru dostawcy w `ProductSideCard` (`WbsMaterialsPanel.jsx`)

### wytyczne
- `schema-pole` `ProductProposal.supplierId` — dostawca jest atrybutem propozycji (produktu), nie wymagania; strona Wycena i strona Zakup mogą mieć różnych dostawców nawet gdy to ta sama propozycja (rzadki przypadek — wtedy pole jest współdzielone)
- `ui-funkcja` `supplierChange` w `ProductSideCard` — używa istniejącego `SupplierPicker` (wyszukiwanie po NIP z Białej listy VAT + wolny wpis po nazwie), bez duplikowania logiki wyboru dostawcy

## 2026-08-09 — fix(orders): modal akceptacji baseline liczy pełny koszt WBS zamiast tylko wycenionych materiałów (v2026.08.09.756)

### architektura / API
- `back-funkcja` `OrdersService.acceptPreview` (`GET /orders/:nodeId/accept-preview`) — `budgetSum` liczony teraz z Σ `unitCost×quantity` po wszystkich liściach drzewa WBS wersji (`type != 'group'`), formuła identyczna z `BudgetTable.calcDerived`/`summary.totalCost`. Wcześniej sumował wyłącznie `MaterialRequirement.budgetedPriceNetto×quantity` — pomijał liście `work`/`service`/`lodging`/`fuel` i wymagania bez przypisanej ceny, przez co modal akceptacji pokazywał wielokrotnie zaniżoną liczbę względem zakładki Budżet (np. 102 653 zł vs 415 070 zł realnego kosztu). `pricedCount`/`requirementsCount` (wycenione materiały) zostają bez zmian jako osobna, informacyjna metryka

### wytyczne
- `back-endpoint` `orders-accept-preview` — akceptacja blokuje CAŁY projekt (wszystkie typy liści WBS), więc podgląd budżetu przed akceptacją musi liczyć z pełnego drzewa WBS, nie tylko z tabeli `MaterialRequirement` — przy kolejnych zmianach formuły kosztu w `BudgetTable.calcDerived` aktualizować oba miejsca

---

## 2026-08-09 — feat(wbs): split Wycena↔Zakup w Materiałach + kafle Oferta/Rzeczywiste w Budżecie (v2026.07.20.718)

### schema.prisma
- dodano pole `isOffer Boolean` w modelu `ProductProposal` — flaguje propozycję jako produkt strony „Wycena" (max jedna na wymaganie)
- dodano pole `isPurchase Boolean` w modelu `ProductProposal` — flaguje propozycję jako produkt strony „Zakup" (max jedna na wymaganie)
- dodano pole `purchasePriceNetto Float?` w modelu `ProductProposal` — cena zakupu gdy ta sama propozycja pełni obie role (Δ = purchasePriceNetto − priceNetto)

### architektura / API
- `back-endpoint` `PATCH /material-requirements/proposals/:id/set-offer` — ustawia propozycję jako produkt strony Wycena
- `back-endpoint` `PATCH /material-requirements/proposals/:id/set-purchase` — ustawia propozycję jako produkt strony Zakup (init `purchasePriceNetto` = `priceNetto` gdy ta sama propozycja pełni obie role)
- `back-endpoint` `PATCH /material-requirements/proposals/:id/clear-purchase` — zdejmuje flagę Zakup (offer nietknięty)
- `back-endpoint` `GET /material-requirements/node/:nodeId/budget-sums` — sumy Σ wyceny (`priceNetto` propozycji `isOffer`) i Σ zakupu (`purchasePriceNetto ?? priceNetto` propozycji `isPurchase`), każda × ilość wymagania
- `ui-sekcja` `BaselineSplitCard` (`WbsMaterialsPanel.jsx`) — rozwinięcie wiersza materiału na dwie kolumny: `ProductSideCard` Wycena (propozycja `isOffer`) / Zakup (propozycja `isPurchase`), kciuk kopiujący produkt Wyceny do Zakupu; backend `set-offer`/`set-purchase` pilnuje że dodanie produktu po stronie Zakup nigdy nie ustawia `isOffer` (Wycena nietknięta)
- `ui-tabela` kolumny Materiałów: `Koszt jedn.` → `Koszt jedn. oferty`; po akceptacji baseline dochodzi `Koszt jedn. zakupu` (`purchaseUnitOf`) — wartość tylko dla liści z realnym kosztem zakupu, reszta puste
- `ui-sekcja` kafle KPI `BudgetTable` (Koszt/Przychód/Zysk/Marża): każdy kafel dostał drugi wiersz „Rzeczywiste" obok „Oferta" — Rzeczywisty koszt podmienia koszt liści typ `material`/`equipment` na Σ cen zakupu (`sumZakup` z `budget-sums`), przychód pozostaje ofertowy (cena dla klienta stała); usunięto liczniki wierszy i blok „częściowy" (filtr), Rabat % i zł scalone w jeden kafel

### wytyczne
- `back-endpoint` `mat-req-patch-set-purchase` — dodanie/wybór produktu po stronie Zakup nie może ustawiać `isOffer`; separacja ról pilnowana w serwisie, UI nie powinno dublować blokady zamrażaniem pól (psuje dodawanie produktu gdy liść nie ma jeszcze żadnej propozycji)

---

## 2026-07-20 — feat(quickquote): Faza 7 — tryby zakładki Budżet: baseline / wykonanie / porównanie (v2026.07.20.717)

### architektura / API
- `back-funkcja` `OrdersService.comparison` — `qqSupplier` rozszerzony o `source` pozycji wyceny BASELINE (API/STOCK/MANUAL) — mapowanie na badge MAG w trybie Wykonanie
- dodano `ui-panel` `BudgetModesPanel` (wbs/BudgetModesPanel.jsx) + `ui-sekcja` segmented control w sekcji Budżet (`UnifiedWbsPanel`), **widoczny wyłącznie po akceptacji wersji** (wcześniej zakładka bez zmian): tryby `Budżet (żywy)` (dotychczasowa `BudgetTable` bez zmian — funkcjonalność zachowana) / `Budżet (baseline)` / `Wykonanie` / `Porównanie`
- tryb **Budżet (baseline)**: tabela z drzewa WBS zaakceptowanej wersji (`GET /wbs-nodes/unified/:id?versionId=`) — read-only z kłódką, kolumny i formuła ceny ofertowej 1:1 z `BudgetTable.calcDerived`, sumy kosztów i cen ofertowych
- tryb **Wykonanie**: żywe wymagania z ceną wg hierarchii: `FO` (finalna z oferty, komórka read-only) / `FO✎` (skorygowana ręcznie) / `QQ` (z wyceny — edytowalna) / `MAG` (pozycja STOCK wyceny) / `MAN`; edycja ceny przechodzi przez guard F4 (po akceptacji manager + AuditLog)
- tryb **Porównanie**: wiersze pogrupowane gałęziami baseline WBS (kolejność drzewa, nagłówki gałęzi z sumami OBU kolumn), pary kosztów + Δ + **marża plan → efektywna** (cena ofertowa zamrożona w baseline z `calcDerived` klonu WBS; koszt żywy → erozja marży per wiersz w p.p., czerwień przy erozji); liczby wyłącznie z `GET /orders/:id/comparison`
- eksport Excel trybu Porównanie (`budget-comparison-export`): baseline jako wartości stałe, koszt aktualny / Δ / marża efektywna jako **żywe formuły**, sumy gałęzi jako `SUM(...)`; istniejące walidacje cen eksportów oferty/budżetu nietknięte (eksport porównania analityczny — bez blokady)

### słownik
- dodano sekcję „Moduł tryby Budżetu — baseline / wykonanie / porównanie (Faza 7)" — anchory `budget-modes-*`, `budget-mode-*`, `budget-comparison-*`, `budget-acceptance`

### wytyczne
- `ui-panel` `BudgetModesPanel` — tryb Porównanie i Wykonanie czytają liczby z `orders/comparison` (wiersz po `liveId`); baseline liczony z klonów WBS formułą `calcDerived` — przy zmianie formuły budżetu aktualizować oba miejsca
- `ui-sekcja` segmented control Budżetu — tryb `live` (dotychczasowa tabela) musi pozostać dostępny po akceptacji; baseline read-only NIE zastępuje edycji żywego budżetu

## 2026-07-20 — feat(quickquote): Faza 6 — split ProductCard: baseline (kłódka) vs żywa karta (v2026.07.20.716)

### architektura / API
- `back-funkcja` `OrdersService.comparison` — wiersze rozszerzone o `liveId` (id żywego wymagania; null dla zakres−) — klucz dla widoków per-karta (F6) do znalezienia swojego wiersza bez powtarzania logiki parowania
- `ui-sekcja` split w `MaterialReqExpandPanel` (WBSHybridTable.jsx), aktywny tylko gdy zamówienie ma zaakceptowany baseline: domyślnie **zwinięty pasek** „Wycena X · Final Y · Δ badge" (liczby z `GET /orders/:id/comparison` — te same co w panelu i chipie); po rozwinięciu split 50/50: lewo — `ProductCard` klonu z wersji baseline (`readOnly`, kłódka, dostawca z snapshotu FO lub wyceny BASELINE, odczyt), prawo — żywa karta (istniejący picker produktu + `handlePropagatePrice` → `unitCost` WBS) + panel dostawcy (`SupplierPicker` dark: rejestr / NIP-autofill / wolny wpis)
- przyciski **na linii podziału** (absolute, left:50%, bez osobnej kolumny): kciuk (teal) — kopiuje CAŁĄ pozycję z baseline (produkt + snapshot dostawcy + cena → Δ=0; disabled gdy brak odpowiednika w baseline); strzałka (amber) — kopiuje tylko dane produktu i otwiera panel dostawcy; nadpisanie wypełnionej prawej strony z potwierdzeniem; zmiana ceny po akceptacji przechodzi przez guard F4 (AuditLog automatycznie)
- dostawca żywej karty zapisywany przez merge do JSON `offerPositionSnapshot` (`split-set-live-supplier`) — snapshot pozostaje samowystarczalny, pozostałe pola nietknięte
- tooltippy rozróżniają kciuk „pozycji" (kopiowanie z baseline) od kciuka „snapshotu" (akceptacja wersji, F4)
- zamówienie bez baseline: karta renderuje się jak dotąd (pełna szerokość, bez paska) — zero zmian w dotychczasowym flow

### słownik
- dodano sekcję „Moduł split ProductCard — baseline vs żywa karta (Faza 6)" — anchory `split-*`

### wytyczne
- `ui-funkcja` `handleCopyAll` — kopiuje też `offerId`/`offerPositionIdx`/`offerPositionSnapshot` 1:1; NIE budować snapshotu od nowa (utrata pól walutowych = fałszywe odchylenie KURSOWE)
- pasek i split czytają liczby WYŁĄCZNIE z `orders/comparison` (wiersz po `liveId`) — bez lokalnego liczenia Δ

## 2026-07-20 — feat(quickquote): Faza 5 — endpoint porównawczy baseline↔żywe + widoki agregujące (v2026.07.20.715)

### architektura / API
- dodano `back-endpoint` `GET /orders/:nodeId/comparison` (`OrdersService.comparison`): parowanie żywych `MaterialRequirement` z klonami zaakceptowanej wersji **po `sourceRequirementId`**; cena aktualna wg hierarchii `offerPositionSnapshot` (źródło `FO`) → `budgetedPriceNetto` (`QQ`/`MAN` wg `budgetSource`); dołącza kolumny dostawcy z pozycji wyceny BASELINE i ze snapshotu oferty; `{accepted:false}` gdy brak baseline
- KPI odpowiedzi: `baselineSum`, `currentSum`, **`forecastSum` = Σ(aktualna wartość gdzie wyceniona) + Σ(baseline gdzie sparowane bez ceny aktualnej)** (zakres− poza prognozą), `deltaSum`/`deltaPct`, pokrycie `coveragePriced/coverageTotal`, rozkład odchyleń per wiersz: **CENOWE / ILOSCIOWE / ZAKRES_PLUS / ZAKRES_MINUS / KURSOWE** (kursowe = ta sama cena w walucie oryginalnej, różny kurs NBP)
- dodano `ui-panel` `ComparisonPanel` (components/shared/ComparisonPanel.jsx) — pasek KPI + tabela wierszy (baseline | aktualnie ze źródłem ceny i dostawcą | Δ | badges odchyleń) + eksport Excel: **kolumny Δ i wartości aktualne jako żywe formuły, baseline jako wartości stałe**
- osadzenia (wszystkie z jednego endpointu): rozwinięcie wyceny BASELINE w sekcji „Szybkie wyceny" (`qq-comparison-embed`), chip „Δ +x% · pokrycie n/m" w nagłówku zamówienia (`dashboard-comparison-chip`, kolor wg znaku Δ) → klik otwiera `ui-modal` z pełnym panelem per zamówienie
- powiadomienie PM przy przekroczeniu progu Δ% — ODŁOŻONE (otwarta decyzja nr 3: wartość progu i czy w ogóle na start)

### słownik
- dodano sekcję „Moduł Comparison — porównanie baseline vs żywe (Faza 5)" — anchory `orders-comparison`, `comparison-*`, `qq-comparison-embed`, `dashboard-comparison-*`

### wytyczne
- `back-funkcja` `OrdersService.comparison` — JEDYNE źródło liczb baseline/aktualny/Δ; kolejne widoki (F6 split ProductCard, F7 tryby Budżetu) konsumują ten endpoint zamiast liczyć po swojemu
- odchylenie KURSOWE rozpoznawane tylko gdy pozycja BASELINE wyceny i snapshot FO mają tę samą walutę i cenę oryginalną — przy zmianie logiki walut aktualizować oba końce (freezePrice w QQ i snapshot w assignOfferPosition)

## 2026-07-20 — feat(quickquote): Faza 4 — akceptacja wersji (baseline) i etapy zamówienia (v2026.07.20.713)

### architektura / API
- dodano `back-modul` `OrdersModule` (apps/backend/src/orders/): `GET /orders/:nodeId/acceptance` (stan akceptacji), `GET /orders/:nodeId/accept-preview?versionId=` (suma budżetu wersji + zamrożone wyceny do modala), `POST /orders/:nodeId/accept` i `POST /orders/:nodeId/revoke-accept` — oba tylko `@Roles('ADMIN','MANAGER')` (RolesGuard)
- `back-funkcja` `OrdersService.accept` — JEDNA transakcja: `acceptedVersionId` + `acceptedAt/By` + `orderStage=ZAAKCEPTOWANE` + wskazana `QuickQuote` (tylko LOCKED) → `BASELINE` + wpis `AuditLog` (`ACCEPT`); ACTIVE ≠ BASELINE — kciuk NIE zmienia wersji aktywnej
- `back-funkcja` `OrdersService.revokeAccept` — cofnięcie akceptacji: osobna głośna akcja z OBOWIĄZKOWYM powodem; transakcja: pointer wyczyszczony, `orderStage=WYCENA`, wyceny BASELINE węzła wracają do LOCKED, `AuditLog` (`REVOKE_ACCEPT` z powodem i poprzednim pointerem)
- rozszerzono `back-enum` `AuditAction` o `ACCEPT` i `REVOKE_ACCEPT` (audit.types.ts)
- `back-funkcja` `VersioningService.deleteVersion` — blokada usunięcia wersji wskazywanej przez `ProcessNode.acceptedVersionId` (baseline usuwalny dopiero po cofnięciu akceptacji); analogiczna blokada w `handleDeleteVersion` na froncie
- `back-funkcja` `MaterialRequirementsService.update` — nowy guard (`mat-req-budget-guard`): edycja `budgetedPriceNetto` (pole `priceNetto` z frontu) w zamówieniu po akceptacji wymaga roli ADMIN/MANAGER i zostawia wpis `AuditLog` (old→new); sygnatura `PATCH /material-requirements/:id` przekazuje teraz `req.user` do serwisu
- `ui-przycisk` kciuk (`ThumbsUp`, teal) w dropdownie wersji (DashboardPage, obok Pencil/RotateCcw/X, tylko manager/admin) → `ui-modal` potwierdzenia z sumą budżetu wersji, licznikiem wycenionych wymagań i wyborem zamrożonej wyceny na BASELINE; badge „BASELINE" na wierszu wersji obok „ACTIVE"; chip etapu zamówienia przy dropdownie po akceptacji; cofnięcie akceptacji = osobny przycisk (`Undo2`, amber) z modalem powodu

### słownik
- dodano sekcję „Moduł Orders — akceptacja wersji i etapy zamówienia (Faza 4)" — anchory `orders-*`, `mat-req-budget-guard`, `dashboard-acceptance`, `dashboard-accept-*`, `dashboard-revoke-*`, `dashboard-baseline-badge`, `dashboard-thumbs-up`, `dashboard-order-stage-badge`

### wytyczne
- `schema-pole` `ProcessNode.acceptedVersionId` — zmieniać WYŁĄCZNIE przez `OrdersService.accept/revokeAccept` (transakcja + AuditLog); żadnych bezpośrednich update'ów pointera z innych serwisów
- `back-funkcja` `OrdersService.revokeAccept` — uprawnienie ADMIN+MANAGER (otwarta decyzja nr 4 domknięta domyślnie tak; zawężenie do samego ADMIN = zmiana dekoratora `@Roles` na endpointzie)
- `ui-modal` modal akceptacji — kciuk zawsze przez modal potwierdzenia (suma budżetu + skutki); nie dodawać „szybkiej" akceptacji jednym klikiem

## 2026-07-19 — feat(quickquote): Faza 3 — silnik szybkich wycen (magazyn / API / MANUAL, blokada, wersjonowanie) (v2026.07.19.710)

### architektura / API
- dodano `back-modul` `QuickQuotesModule` (apps/backend/src/quick-quotes/): CRUD wycen + pozycji — `GET/POST /quick-quotes`, `GET/PATCH/DELETE /quick-quotes/:id`, `PATCH /quick-quotes/:id/status`, `POST /quick-quotes/:id/new-version`, `POST/PATCH/DELETE .../items[/:itemId]`, `POST .../items/from-stock`, `POST .../items/query-api`
- przejścia statusów wg `back-stala` `TRANSITIONS` (DRAFT↔VERIFIED→LOCKED→ARCHIVED; EXPIRED→DRAFT); `BASELINE` nadawany wyłącznie w Fazie 4 (akceptacja); mutacje nagłówka/pozycji tylko w `DRAFT` (`requireEditable`); DELETE tylko dla szkiców
- `back-funkcja` `QuickQuotesService.lock` — przejście `LOCKED` w transakcji: (1) re-walidacja pokrycia magazynowego pozycji STOCK z odjęciem rezerwacji innych LOCKED/BASELINE wycen (ochrona przed podwójnym liczeniem między równoległymi szkicami), (2) zapis najtańszej ceny per wymaganie do `budgetedPriceNetto` + `budgetSource=QUICKQUOTE`, (3) stempel `lockedAt/lockedBy`
- `back-funkcja` `addStockItems` — kandydaci z magazynu tylko przy PEŁNYM pokryciu (Σ `MaterialStock.quantity` ≥ zapotrzebowanie, bez splitów), wycena wg `Material.priceNetto` (brak ceny/0 → skip z powodem); idempotentne
- `back-funkcja` `freezePrice` — zamrożenie kursu NBP w momencie capture (wzorzec 1:1 z kanału PDF, `fetchNbpRate`); edycja ceny oryginalnej = nowy capture; bezpośrednia edycja `priceNettoPln` = korekta logistyka (`priceNettoApi` nigdy nie nadpisywane)
- dodano `back-typ` `SupplierGateway` (supplier-gateway.ts) — interfejs adaptera API dostawcy + token DI `SUPPLIER_GATEWAYS` (pusta lista; pierwszy adapter po wyborze dostawcy startowego — otwarta decyzja); `queryApi` zapisuje wyniki wyłącznie do `QuickQuoteItem` (surowa cena w `priceNettoApi`), nigdy do katalogu `Material`
- dodano `ui-sekcja` `QuickQuotesSection` — trzecia sekcja `CollapsibleSection` (akcent amber) „Szybkie wyceny" w `OffersTab`: tabela nagłówków QQ (status badge, licznik pozycji, akcje wg statusu), rozwijana tabela pozycji z inline-edycją ceny PLN (tylko DRAFT), dodawanie MANUAL (dropdown wymagań + `SupplierPicker` dark + waluta z NBP), przycisk „Z magazynu", suma wartości

### słownik
- dodano sekcję „Moduł QuickQuotes — silnik szybkich wycen (Faza 3)" — komplet anchorów `quick-quotes-*`, `supplier-gateway*`, `qq-*`, `offers-tab-quick-quotes-section`

### wytyczne
- `back-funkcja` `QuickQuotesService.lock` — jedyne miejsce zapisu `budgetSource=QUICKQUOTE`; nowe źródła cen budżetowych mają ustawiać własny `budgetSource`, nie nadpisywać QQ po cichu
- `back-typ` `SupplierGateway` — nowe adaptery API dostawców rejestrować w `QuickQuotesModule` pod tokenem `SUPPLIER_GATEWAYS` z `adapterId` = `Supplier.apiAdapter`; wyniki API NIGDY nie trafiają do katalogu `Material`
- `schema-pole` `QuickQuoteItem.qtyAtCapture` — przy pozycjach STOCK to wielkość rezerwacji magazynu liczona w `lock`; nie zmieniać po zamrożeniu

## 2026-07-19 — feat(quickquote): Faza 2 — dostawca w kanale PDF (parser + modal + snapshoty) (v2026.07.19.709)

### architektura / API
- zmieniono kształt odpowiedzi `back-endpoint` `POST /material-requirements/parse-offer`: z tablicy pozycji na obiekt `{supplier, positions}` — `supplier` to wystawca oferty z parsera (`{name, nip, address, offerNumber, offerDate, validUntil}`); zapisane pozycje i strukturalne formaty Excel zwracają `supplier: null`; frontend obsługuje oba kształty
- rozszerzono prompt parsera ofert (`buildOfferParsePrompt`) o obiekt `supplier` z instrukcją: **dostawca = WYSTAWCA oferty, nie adresat** (nabywca/zamawiający); daty wyłącznie ISO YYYY-MM-DD
- dodano `back-funkcja` `extractParsedOffer` — wspólna ekstrakcja odpowiedzi AI (format obiektowy + fallback tablicowy), używana przez ścieżkę PDF i AI-fallback Excel; test jednostkowy w `test/test-extract-parsed-offer.js`
- zmieniono sygnaturę `back-endpoint` `POST /offers` — nowe opcjonalne pola `supplierId`, `offerNumber`, `offerDate`, `validUntil`; `OffersService.create` zapisuje metadane tylko gdy przekazane (approve bez meta nie kasuje wcześniejszego dostawcy); `GET /offers` i `GET /offers/node/:nodeId` dołączają relację `supplier {id, name, nip, vatStatus}`
- `assignOfferPosition` + `autoAssignFromOffer` — do JSON `offerPositionSnapshot` dopisywane `supplier {id, name, nip}` i `offerNumber` (snapshot samowystarczalny — przeżywa usunięcie Offer)
- `ui-sekcja` blok dostawcy w `OfferParsePanel` (DocumentViewer.jsx): match wykrytego wystawcy po NIP z rejestrem (auto-wybór), fallback po nazwie (podpowiedź „Użyj"), przycisk „Utwórz dostawcę z NIP (Biała lista VAT)" jednym klikiem, `SupplierPicker` (wariant dark) + prefill numeru/dat oferty; meta trafia do POST /offers przy „Zatwierdź dane oferty"
- `ui-dropdown` `SupplierPicker` — nowy prop `dark` (zestawy klas `THEMES`) dla ciemnych paneli ofert

### słownik
- dodano sekcję „Moduł kanał PDF — dostawca w ofercie (Faza 2)" — anchory `extract-parsed-offer`, `offer-meta-input`, `offer-supplier-*`, `offer-match-supplier`, `offer-create-supplier-from-nip`, `offers-table-supplier-badge`, `supplier-picker-theme`

### wytyczne
- `offerPositionSnapshot` — snapshot MUSI pozostać samowystarczalny (dostawca, numer oferty, ceny, kurs); nie zastępować odczytem z relacji Offer, bo Offer bywa kasowana
- prompt parsera ofert — przy każdej modyfikacji zachować instrukcję rozróżnienia wystawca/adresat; regresja tu oznacza podpinanie klienta jako dostawcy
- dev Docker nie ma skonfigurowanego `back-env` `AI_MODEL` ani kluczy AI — parsowanie ofert w dev wymaga uzupełnienia `apps/backend/.env` (test promptu z żywym modelem wykonać po konfiguracji)

## 2026-07-19 — feat(quickquote): Faza 1 — rejestr dostawców + moduł NIP (Biała lista VAT) (v2026.07.19.708)

### architektura / API
- dodano `back-modul` `SuppliersModule` (apps/backend/src/suppliers/): CRUD dostawców — `back-endpoint` `GET /suppliers`, `GET /suppliers/:id`, `POST /suppliers`, `PATCH /suppliers/:id`
- `back-funkcja` `SuppliersService.create` — dedup po NIP: wpis z istniejącym NIP podpina istniejącego dostawcę i odświeża jego dane (bez duplikatu); furtka dla dostawcy zagranicznego bez NIP (wolny wpis, wystarczy `name`)
- dodano `back-serwis` `NipLookupService` — klon wzorca `ExchangeRatesService` (NBP): `back-endpoint` `GET /suppliers/nip-lookup/:nip` → Biała lista podatników VAT (wl-api.mf.gov.pl, REST, bez klucza) → `{nip, name, address, regon, vatStatus}`; walidacja sumy kontrolnej NIP przed strzałem; przy create/update z NIP dane z Białej listy nadpisują przekazane + stempel `vatStatus`/`verifiedAt`
- dodano `ui-dropdown` `SupplierPicker` (components/shared/SupplierPicker.jsx) — reużywalny dropdown wyboru dostawcy z wyszukiwaniem + tworzenie przez NIP (prefill z Białej listy, podgląd statusu VAT) lub wolny wpis; do osadzenia w modalu uploadu oferty (F2) i panelu dostawcy ProductCard (F6)

### słownik
- dodano sekcję „Moduł Suppliers — rejestr dostawców + NIP (Faza 1)" — anchory `suppliers-*`, `nip-lookup-*`, `normalize-nip`, `validate-nip-checksum`, `supplier-picker*`

### wytyczne
- `back-serwis` `NipLookupService` — jedyne źródło danych z Białej listy VAT; nowe miejsca potrzebujące danych podatnika używają `lookup()`, nie własnych fetchy
- `back-funkcja` `SuppliersService.create` — NIE tworzyć dostawców bezpośrednio przez `prisma.supplier.create` w innych modułach; zawsze przez `SuppliersService.create` (dedup po NIP musi obowiązywać globalnie — F2 parser też z tego korzysta)

## 2026-07-19 — feat(quickquote): Faza 0 — fundamenty schematu dla szybkich wycen, baseline i kontroli budżetu (v2026.07.19.707)

### schema.prisma
- dodano `schema-model` `Supplier` — rejestr dostawców: `nip String? @unique` (null = zagraniczny/wolny wpis), `apiAdapter` (identyfikator adaptera API, null = dostawca tylko PDF-owy), `vatStatus` + `verifiedAt` (stempel weryfikacji w Białej liście VAT), dane adresowo-kontaktowe, `isActive`
- dodano `schema-model` `QuickQuote` — nagłówek szybkiej wyceny: `nodeId` FK ProcessNode (Cascade), `status` (`DRAFT`/`VERIFIED`/`LOCKED`/`BASELINE`/`ARCHIVED`/`EXPIRED`), `parentId` (wersjonowanie wzorcem `MaterialRequirementsList`), `validUntil`, `lockedAt/lockedBy`, `createdBy`
- dodano `schema-model` `QuickQuoteItem` — pozycja wyceny: `materialRequirementId` FK z **onDelete: SetNull** (baseline przeżywa usunięcie wymagania), zdenormalizowany snapshot (`reqName`, `qtyAtCapture`, `unit`), źródło (`source` `API`/`STOCK`/`MANUAL`, `supplierId`, `externalRef`, `sourceUrl`, `capturedAt`, `queriedBy`), waluty (`priceOriginalNetto`, `currency`, `exchangeRate`, `rateDate`, `priceNettoPln`) oraz `priceNettoApi` (surowa cena źródła, niemutowalna) osobno od efektywnej `priceNettoPln`
- dodano pola `schema-pole` `Offer.supplierId` (FK Supplier, SetNull), `Offer.offerNumber`, `Offer.offerDate`, `Offer.validUntil` — metadane oferty z parsera potwierdzane w modalu
- dodano `schema-pole` `ProcessNode.orderStage` (`WYCENA` default / `ZAAKCEPTOWANE` / `REALIZACJA` / `ROZLICZONE`; znaczące dla `type='order'`) oraz `ProcessNode.acceptedVersionId` + `acceptedAt` + `acceptedBy` — pointer na zaakceptowany `ProjectVersion` (baseline); relacja nazwana `AcceptedVersion`, SetNull
- dodano `schema-pole` `MaterialRequirement.sourceRequirementId` — id żywego oryginału w klonie wersji, klucz parowania baseline↔żywe
- dodano `schema-pole` `MaterialRequirement.budgetSource` (`QUICKQUOTE`/`MANUAL`) — proweniencja `budgetedPriceNetto`

### architektura / API
- `back-funkcja` `cloneVersionData` (versioning.service.ts) — klon wymagań wypełnia `sourceRequirementId`: klon z baseline dostaje `id` oryginału, klon wersji z wersji dziedziczy istniejący pointer (`?? mr.id`); `budgetSource` przenoszony 1:1 (reguła kompletności klonu)

### słownik
- dodano sekcję „Moduł QuickQuote / baseline (Faza 0 — schemat)" — komplet anchorów nowych modeli i pól: `supplier*`, `quick-quote*`, `qq-item-*`, `offer-supplier-id`, `offer-offer-number`, `offer-offer-date`, `offer-valid-until`, `process-node-order-stage`, `process-node-accepted-version-id/-at/-by`, `mat-req-source-requirement-id`, `mat-req-budget-source`

### wytyczne
- `schema-pole` `MaterialRequirement.sourceRequirementId` — NIE nadpisywać po utworzeniu klonu; to jedyny klucz parowania wierszy baseline z żywymi w endpointzie porównawczym (Faza 5)
- `schema-pole` `QuickQuoteItem.priceNettoApi` — niemutowalna surowa cena ze źródła; korekty logistyka wyłącznie w `priceNettoPln`
- `schema-model` `Supplier` — wyniki zapytań API dostawców NIE trafiają do katalogu `Material` (ryzyko duplikatów na `@@unique(manufacturer, model)`) — tylko do `QuickQuoteItem`

---

## 2026-08-08 — Eksport Excel: suma dni pracy w Podsumowaniu + auto-Q&A tylko przy nieodpowiedzianych (v2026.08.08.754)

### architektura / API
- `ui-funkcja` eksport „Analiza projektu do Excel" (`UnifiedWbsPanel`) — w arkuszu „Podsumowanie", sekcja „Budżet projektu", dodano wiersz 11 „Liczba dni pracy" (A11/B11) = suma ilości wszystkich liści typu `work` z jednostką dni (`dni`/`dzień`); sekcja „Podsumowanie per typ" i kolejne przesunięte o wiersz w dół (dynamiczne `addRow`, formuły niezmienione)
- `ui-stan` `qaTreeOpen` (`UnifiedWbsPanel`) — auto-otwarcie `QaTreeView` przy pierwszym wejściu w sesji tylko gdy istnieje pytanie bez odpowiedzi; puste Q&A i w pełni odpowiedziane nie wyskakują

### wytyczne
- `ui-funkcja` eksport Excel „Podsumowanie" — górny blok (wiersze 3–11) ma stałe referencje `B3`–`B10` w formułach; nowe wiersze dodawać POD nimi, a sekcje per-typ/per-osoba trzymać na `addRow`/`rowCount` żeby przesuwały się same

---

## 2026-08-07 — Alarmy cykliczne UserTask (jeden wiersz-reguła, toasty z zegara) (v2026.08.07.752)

### schema.prisma
- dodano pole `recurIntervalMinutes Int?` w modelu `TaskReminder` — interwał serii cyklicznej w minutach; `null` = alarm jednorazowy (dotychczasowe zachowanie)
- dodano pole `recurEnd DateTime?` w modelu `TaskReminder` — koniec okna serii, po tej dacie alarm nie odpala
- dodano pole `lastFiredAt DateTime?` w modelu `TaskReminder` — kursor ostatniego wyświetlonego wystąpienia, zapobiega ponownemu odpaleniu tego samego wystąpienia w obrębie interwału

### architektura / API
- `back-funkcja` `UserTasksService.getDueReminders` — dla alarmów cyklicznych bieżące wystąpienie liczone z zegara (`remindAt` = start, siatka `start + interwał·k`), zwracane raz per interwał; zaznacza `lastFiredAt`. Jednorazowe bez zmian.
- `back-funkcja` `UserTasksService.createReminder` — nowy: tworzy alarm dla zadania; `intervalMinutes` → seria cykliczna (jeden wiersz-reguła), zastępuje poprzednią serię tego zadania
- `back-funkcja` `UserTasksService.handleReminder` — `dismiss` na alarmie cyklicznym ubija całą serię (`sentAt`); `snooze` cykliczny przesuwa tylko `lastFiredAt` (nie rusza startu serii)
- `back-funkcja` `UserTasksService.syncReminderForTask` — auto-sync z `plannedEnd` dotyka wyłącznie alarmów jednorazowych (`recurIntervalMinutes: null`), nie kasuje serii cyklicznych
- dodano `back-endpoint` `POST /my-tasks/:id/reminders`, `GET /my-tasks/:id/reminders`, `DELETE /my-tasks/reminders/:id`
- `ui-modal` `CyclicAlarmEditor` w `MyTasksModal` — ustawianie serii (od/do + interwał 30 min/1 h/2 h/1 dzień), podgląd liczby wystąpień; badge „Cykl" na karcie zadania

### słownik
- dodano `TaskReminder.recurIntervalMinutes`, `TaskReminder.recurEnd`, `TaskReminder.lastFiredAt` — pola serii cyklicznej
- dodano `UserTasksService.createReminder / getRemindersForTask / deleteReminder` oraz 3 endpointy alarmów
- dodano `CyclicAlarmEditor`, `ALARM_INTERVALS` (frontend)

### wytyczne
- `schema-pole` `TaskReminder.recurIntervalMinutes` — dyskryminator: `null` = alarm jednorazowy (auto-sync z `plannedEnd`), ustawione = seria cykliczna. Każda operacja auto-sync MUSI filtrować `recurIntervalMinutes: null`, by nie skasować serii.
- `back-funkcja` `getDueReminders` — cykliczne wystąpienia liczone z zegara, NIE materializowane jako wiersze; jeden `TaskReminder` = cała seria. Rozdzielczość odpalania = interwał pollingu 60 s.

## 2026-08-06 — Sterowanie statusem subtasków (harmonogram) w AllTasksModal (v2026.08.06.751)

### architektura / API
- `ui-modal` `AllTasksModal` — subtaski (harmonogram) mają teraz chip statusu (Nowy/Zaplanowany/W trakcie/Zakończony/Wstrzymany/Anulowany) i akcję odznaczenia: checkbox → `PATCH /subtasks/:id { status:'FINISHED' }` (`all-tasks-subtask-status`), a w filtrze „Wykonane" przycisk „Zaplanuj" → `status:'NEW'`. Wcześniej akcja była tylko dla UserTasków.

### wytyczne
- `schema-pole` `Subtask.status` — „wykonane" subtaska = `FINISHED` (spójne z `CalendarView` które po `FINISHED` rysuje styl zakończonego); UserTask używa `DONE`. Dwa różne pola statusu dla dwóch typów zadań.

---

## 2026-08-06 — Przycisk „Pokaż zadania" w nagłówku Struktury projektu (obok Q&A) + samowystarczalny AllTasksModal (v2026.08.06.750)

### architektura / API
- `ui-modal` `AllTasksModal` — przerobiony na samowystarczalny: pobiera własne dane po `nodeId`/`versionId` (`all-tasks-fetch-open`: `GET /subtasks/node/:id` + `GET /my-tasks`); props uproszczone do `{ nodeId, versionId, onChanged, onClose }`. `onChanged` powiadamia rodzica po done/restore.
- `ui-przycisk` „Pokaż zadania" (`UnifiedWbsPanel`, `unified-all-tasks-open`) — w nagłówku sekcji „Struktura projektu" obok przycisku Q&A; otwiera ten sam modal co „Pełna lista" w zakładce Zadania.

---

## 2026-08-06 — Filtr „Wykonane" w modalu pełnej listy + powrót zadania do statusu zaplanowane (v2026.08.06.749)

### architektura / API
- `back-endpoint` `GET /my-tasks` — dodany opcjonalny query `?status=OPEN|DONE` (`back-serwis` `listForUser(userId, status)`); domyślnie OPEN (bez zmian dla istniejących wywołań), `DONE` → wykonane sortowane po `updatedAt desc`. Zasila filtr „Wykonane".
- `ui-modal` `AllTasksModal` — nowy filtr „Wykonane" (leniwy fetch `?status=DONE`) pokazujący wykonane UserTaski (+ Subtaski `status=FINISHED`) z zielonym badge; przycisk „Zaplanuj" (`all-tasks-restore`) przywraca UserTask do `status:'OPEN'` przez `PATCH /my-tasks/:id` i odświeża kalendarz.

### wytyczne
- `schema-pole` `UserTask.status` — `listForUser` domyślnie filtruje `OPEN`; wykonane pobiera się jawnie `?status=DONE`. Zmiana statusu przez `PATCH /my-tasks/:id { status }` synchronizuje też MS To Do (`completed`/`notStarted`).

---

## 2026-08-06 — Zadania węzłów (UserTask) w kalendarzu zakładki Zadania + modal pełnej listy + dzwonek due (v2026.08.06.748)

### architektura / API
- `ui-funkcja` `CalendarView` (`calendar-render-user-task`) — kalendarz renderuje dwa typy zadań: Subtaski (harmonogram, kolor kategorii, resize) i UserTaski (zadania węzłów, bursztyn, checkbox „zrobione", drag do przełożenia terminu). Nowe propsy: `userTasks`, `onUserTaskDone`, `onUserTaskReschedule`, `onUserTaskClick`.
- `ui-sekcja` `TasksCalendarSection` — nakłada moje UserTaski (`GET /my-tasks`) na kalendarz z togglem zakresu „Ten projekt / Wszystkie moje" (filtr po zbiorze węzłów WBS z `GET /wbs-nodes/unified/:id`). Reschedule → `PATCH /my-tasks/:id { plannedEnd }`, done → `PATCH /my-tasks/:id { status:'DONE' }`.
- `ui-modal` `AllTasksModal` (`all-tasks-modal`) — pełna lista obu typów zadań w formacie „Q&A całe drzewo": grupowanie po gałęzi top-level WBS (UserTaski) + osobna grupa „Harmonogram — podzadania" (Subtaski), sticky nagłówki, szukajka + filtr daty (Przeterminowane/Dziś/Tydzień/Później).
- `ui-panel` `DueTasksBell` (`due-tasks-bell`) — trwały dzwonek wypadających zadań w górnej belce (badge = liczba due z `GET /my-tasks/reminders/due`), dropdown z akcjami done/drzemka 1h; uzupełnia ulotny `TaskReminderToast`.

### wytyczne
- `schema-pole` `UserTask.nodeId` — wskazuje na `WbsNode` (indywidualny węzeł drzewa), NIE na `ProcessNode`; `Subtask.nodeId` wskazuje na `ProcessNode` (order/projekt). Dlatego w kalendarzu/modalu oba typy trzyma się rozdzielnie i UserTaski grupuje po gałęzi WBS, a Subtaski w osobnej grupie projektu.

---

## 2026-08-05 — wbs: statusy liści — dodane „Wykonane"/„Zainstalowane", „Mieszany" tylko jako status zbiorczy (v2026.08.05.746)

### architektura / API
- `ui-stala` `MATERIAL_STATUS_LABELS` / `STRUCTURE_STATUS_META` (`wbsConstants.js`) — dodane statusy `DONE` („Wykonane") i `INSTALLED` („Zainstalowane"); round-trip label↔code działa przez `MATERIAL_STATUS_LABEL_TO_CODE`
- `ui-dropdown` `StatusSelect` (`WBSHybridTable.jsx`) — opcja „Mieszany" (MIXED) usunięta z listy wyboru (filtr `code !== 'MIXED'`); MIXED pozostaje w `STRUCT_STATUS_META` wyłącznie do wyświetlania obliczanego statusu zbiorczego gałęzi
- `ui-modal` `QaModal` (`WBSHybridTable.jsx`) — szerokość zwężona `w-3/4` → `w-[37.5%]`

### wytyczne
- `ui-dropdown` `StatusSelect` — MIXED to status obliczany (agregacja różnych statusów materiałów w gałęzi, `getInheritedMaterialStatus`), nigdy zapisywany na węźle; nie dodawać go z powrotem do wybieralnych opcji

## 2026-07-24 — wbs/budżet: eksport Excel — nagłówki zakładki „Budżet" (Zakres/Podzakres/Pozycja/Narzut) (v2026.07.24.734)

### architektura / API
- eksport Excel (`UnifiedWbsPanel.jsx`, `handleExportBudgetExcel` → `BUDGET_COLUMNS`) — nagłówki kolumn zakładki „Budżet" przemianowane: „Przedmiot"→„Zakres", „Podgałąź"→„Podzakres", „Nazwa"→„Pozycja", „Marża (%)"→„Narzut (%)". Klucze kolumn (`subjectName`/`parentName`/`name`/`margin`) i formuły bez zmian; import mapuje po wybranej kolumnie, nie po tekście nagłówka, więc reimport działa
- kolumna `margin` w zakładce „Budżet" liczy `cena = koszt × (1 + margin/100)` — to narzut od kosztu, stąd nazwa „Narzut" (spójna z `BudgetTable.jsx`); arkusze „Podsumowanie" (per typ / per osoba / marża po rabatach) liczą `Zysk/Przychód` = prawdziwa marża od przychodu i pozostają nazwane „Marża"

### wytyczne
- eksport Excel budżetu — rozróżniaj: kolumna zakładki „Budżet" = `ui-kolumna` narzut od kosztu („Narzut %"); arkusze podsumowań = marża od przychodu (`Zysk/Przychód`, „Marża %"). Nie ujednolicaj nazw między tymi arkuszami

## 2026-07-24 — wbs/strategia: usunięcie globalnej strategii projektu, pola strategii gałęzi/liści rosną z tekstem (v2026.07.24.733)

### architektura / API
- `ui-sekcja` sekcja „Jak to chcemy zrobić" (`UnifiedWbsPanel.jsx`) — usunięty globalny edytor strategii całego projektu (`ui-input` `wbsDescription` + `MarkdownEditor`). Zostają wyłącznie `ui-input` `BranchStrategyField` (strategie gałęzi) oraz strategie liści edytowane w tabeli WBS
- `ui-input` `BranchStrategyField` — textarea auto-resize: `rows=1` + wysokość dopasowana do `scrollHeight` (rośnie z tekstem), `ResizeObserver` przelicza po rozwinięciu sekcji; usunięty `resize-y` i stały `rows=2`
- eksport PDF (`UnifiedWbsPanel.jsx`, `handleExportPDF` → `strategyHtml`) — usunięty blok globalnej strategii („Opis wyceny" + `getStrategyText`); sekcja renderuje się tylko gdy istnieją strategie gałęzi (`branchStrategiesHtml`)
- eksport Excel (`handleExportOfertaWbsExcel` → arkusz „Strategia") — usunięty nagłówek „Opis wyceny" z globalną strategią; arkusz zawiera tylko „Strategie gałęzi"
- usunięte martwe funkcje/stan po globalnej strategii: `ui-funkcja` `getStrategyText`, `saveStrategy`, `handleStrategySave`, stan `wbsDescription`, `strategySaving`, `strategySaved`, refy `strategyLoadedRef`, `strategySaveTimeout`

### słownik
- usunięto `handleStrategySave` — funkcja debounce zapisu globalnej strategii projektu (już nie istnieje)

### wytyczne
- `ui-sekcja` strategia WBS — strategia istnieje wyłącznie na poziomie gałęzi (`schema-pole` `WbsNode.strategy` top-level) i liści (`WbsNode.strategy` potomków); nie ma już strategii całego projektu. Eksporty PDF/Excel czytają tylko `n.strategy` per węzeł

## 2026-07-24 — wbs/oferta: eksport PDF — rysunki Schematu na jednej stronie, nagłówek „Opis Zakresów", pogrubione nazwy liści (v2026.07.24.732)

### architektura / API
- eksport PDF (`schematPdfExport.js`, `SCHEMAT_SECTION_CSS`) — `.sch-page` height 257mm → 235mm, żeby rysunek Schematu mieścił się na jednej stronie (powtarzany nagłówek dokumentu w thead zabierał ~25mm i wypychał obraz na drugą stronę)
- eksport PDF (`UnifiedWbsPanel.jsx`, `handleExportPDF` → `branchStrategiesHtml`) — nagłówek sekcji strategii per gałąź zmieniony z „Strategie gałęzi" na „Opis Zakresów"
- eksport PDF (`branchStrategiesHtml`) — strategia gałęzi odtwarzana z liści (`collectLeafStrategyEntries`), nazwa liścia pogrubiona (`.branch-leaf-name`) tak jak w widoku WBS na stronie, zamiast płaskiego tekstu złożenia

### wytyczne
- `ui-stala` `SCHEMAT_SECTION_CSS` `.sch-page` — wysokość musi uwzględniać powtarzany nagłówek dokumentu (thead), nie tylko marginesy strony; zbyt duża wartość wypycha rysunek na kolejną stronę

## 2026-07-23 — feat(wbs): wartości domyślne liści per zamówienie — nowe zamówienie wyzerowane

### schema.prisma
- dodano model `WbsLeafDefaults` (`nodeId @unique`, `data` JSON) — konfigurowalne wartości domyślne liści budżetowych osobne dla KAŻDEGO zamówienia; brak wpisu = nowe zamówienie = baza wyzerowana

### architektura / API
- nowy moduł `back-modul` `WbsLeafDefaultsModule` z `back-endpoint` `GET /wbs-leaf-defaults/:nodeId` (zwraca zapis lub `{}`) i `PUT /wbs-leaf-defaults/:nodeId` (upsert po nodeId)
- `wartości domyślne liści` przeniesione z globalnego localStorage na backend per zamówienie; `ui-funkcja` `getLeafDefault`/`loadLeafDefaults`/`saveLeafDefaults` + stała `WBS_DEFAULTS_STORAGE_KEY` USUNIĘTE, zastąpione czystymi helperami `mergeLeafDefaults`/`getLeafDefaultFrom` operującymi na obiekcie pobranym z API
- `ui-stala` `SEED_LEAF_DEFAULTS` (fabryczne, fuel 0,70, qty 1) zastąpione `ZERO_LEAF_DEFAULTS` (wszystko 0, jednostka wg typu) — baza nowego zamówienia
- `WBSHybridTable.jsx` — nowy prop `leafDefaults`; zmiana typu liścia czyta `getLeafDefaultFrom(leafDefaults, type)` zamiast globalnego `getLeafDefault(type)`

### słownik
- dodano `zero-leaf-defaults`, `merge-leaf-defaults`, `get-leaf-default-from` (wbsConstants.js); `leaf-defaults-state`, `fetch-leaf-defaults`, `save-leaf-defaults-to-server` (UnifiedWbsPanel.jsx); `wbs-leaf-defaults-model`, `wbs-leaf-defaults-node-id`, `wbs-leaf-defaults-data` (schema.prisma)
- usunięto `wbs-defaults-storage-key`, `seed-leaf-defaults`, `load-leaf-defaults`, `save-leaf-defaults`, `get-leaf-default`

### wytyczne
- `schema-model` `WbsLeafDefaults` — kluczowany po `nodeId` (zamówienie), NIE po `versionId`; wersjonowanie WBS nie klonuje tego wpisu (defaulty wspólne dla wszystkich wersji zamówienia)
- `ui-funkcja` `mergeLeafDefaults` — zawsze scala zapis z bazą `ZERO_LEAF_DEFAULTS`; brak/uszkodzony wpis → sama baza wyzerowana

## 2026-07-23 — feat(wbs): złożenie strategii — nazwa pozycji bold, strategia od nowego wiersza (v2026.07.23.728)

### architektura / API
- `ui-funkcja` `collectBranchStrategyEntries` (WBSHybridTable.jsx) — zbiera wypełnione komórki strategii potomków jako `[{ id, name, strategy }]`; baza renderu (bold nazwa w gridzie) i złożenia utrwalanego na top-level
- `ui-funkcja` `composeBranchStrategy` (WBSHybridTable.jsx) — nowy format utrwalanego złożenia: `nazwa:` a strategia od nowego wiersza, wpisy rozdzielone pustą linią (wcześniej `nazwa: strategia` w jednej linii)
- komórka Strategia top-level w gridzie: renderuje nazwę pozycji `font-bold`, a jej strategię w osobnym wierszu poniżej

### słownik
- dodano `ui-funkcja` `collectBranchStrategyEntries` — WBSHybridTable.jsx, @anchor collect-branch-strategy-entries

## 2026-07-23 — feat(wbs): strategia edytowana na elementach, składana na węźle top-level (v2026.07.23.727)

### architektura / API
- `ui-funkcja` `composeBranchStrategy` (WBSHybridTable.jsx) — składa strategię całej gałęzi z wypełnionych komórek potomków (liście + węzły pośrednie), format `nazwa: strategia` linia na węzeł; węzeł top-level pomija sam siebie
- `ui-funkcja` `saveLeafStrategy` (WBSHybridTable.jsx) — zapis strategii na węźle-elemencie utrwala własną wartość, po czym przelicza złożenie gałęzi i utrwala je na polu `strategy` węzła top-level (depth 0), skąd czytają je eksporty PDF/Excel; puste złożenie nie nadpisuje istniejącej strategii top-level
- kolumna Strategia w gridzie WBS: edytowalna na węzłach `depth>0` (liście / pośrednie), read-only złożenie na `depth===0` (wcześniej odwrotnie — edycja tylko na top-level)

### słownik
- dodano `ui-funkcja` `composeBranchStrategy` — WBSHybridTable.jsx, @anchor compose-branch-strategy
- dodano `ui-funkcja` `saveLeafStrategy` — WBSHybridTable.jsx, @anchor save-leaf-strategy

### wytyczne
- `schema-pole` `WbsNode.strategy` — na węźle top-level jest wartością POCHODNĄ (złożenie z potomków przez `composeBranchStrategy`), nie edytuj jej ręcznie; edycja odbywa się na węzłach `depth>0`

## 2026-07-21 — fix(oferta): szablony wstawiają surowe tokeny {zmienne} zamiast zamrożonych wartości — auto-aktualizacja (v2026.07.21.718)

### architektura / API
- `ui-funkcja` `resolveOfferTokens` (UnifiedWbsPanel.jsx) — zastępuje dawny `resolvedPresets`; „WSTAW SZABLON" wstawia teraz surowy token `{wartość oferty}` / `{tabela wbs1}` itd., a nie wyliczoną wartość. Rozwijanie tokenów następuje wyłącznie w podglądzie edytora i przy eksporcie PDF, więc treść oferty auto-aktualizuje się przy zmianie wyceny
- `ui-propsy` `resolveTokens` (MarkdownEditor.jsx) — opcjonalna funkcja rozwijająca tokeny; używana tylko w `renderHtml` (podgląd), pole edycji zawsze trzyma surowy tekst

### słownik
- dodano `resolve-offer-tokens` — rozwija tokeny {zmienne} oferty na żywe wartości, UnifiedWbsPanel.jsx

### wytyczne
- `ui-funkcja` `resolveOfferTokens` — zmienne oferty (`{wartość oferty}`, `{tabela wbs1}`, `{nazwa projektu}`…) przechowuj w treści ZAWSZE jako surowe tokeny; rozwijaj je dopiero przy renderze (podgląd / PDF), nigdy przy wstawianiu do pola — inaczej wartość się „zamraża" i nie odświeża

## 2026-07-15 — feat(oferty): edycja zapisanych pozycji oferty z autozapisem + modal wyboru zamiast auto-parsowania (v2026.07.15.702)

### architektura / API
- zmieniono sygnaturę `back-endpoint` `POST /material-requirements/parse-offer` — nowy opcjonalny parametr body `force: boolean`; `force=true` pomija zapisane `schema-pole` `ProcessNode.parsedPositions` i wymusza faktyczne ponowne parsowanie (wcześniej przycisk „Parsuj ponownie" zwracał zapisane pozycje i nigdy nie parsował od nowa)
- `back-funkcja` `getDocuments` (documents.service.ts) — odczyt `parsedPositions` najpierw jako czysty JSON (tak zapisuje `approveParsedPositions`), base64 tylko jako fallback dla starych rekordów; wcześniej dekodowanie wyłącznie base64 zawsze kończyło się `null`
- `ui-sekcja` `OfferParsePanel` (DocumentViewer.jsx) — przy wejściu na już sparsowany dokument nie parsuje automatycznie; pokazuje `ui-modal` `OfferParsedChoiceModal` z wyborem: edycja zapisanych pozycji lub ponowne parsowanie. Edycje pól (cena, ilość, producent itd.) zapisanych pozycji zapisują się automatycznie (debounce 800 ms + flush przy zamknięciu podglądu). Pola `quantity`/`priceNetto` konwertowane na liczby, `priceNettoPln` przeliczany przy edycji ceny w walucie obcej

### słownik
- dodano `offer-parsed-choice-modal` — modal wyboru edycja/ponowne parsowanie, DocumentViewer.jsx
- dodano `offer-choice-open` — stan otwarcia modala wyboru, DocumentViewer.jsx
- dodano `offer-autosave-state` — stan autozapisu (idle/saving/saved/error), DocumentViewer.jsx
- dodano `offer-save-positions` — funkcja PATCH pozycji do `/documents/:id/parsed-positions`, DocumentViewer.jsx
- dodano `offer-parse-now` — funkcja parsowania oferty (z parametrem force), DocumentViewer.jsx

### wytyczne
- `schema-pole` `ProcessNode.parsedPositions` — zapisywany ZAWSZE jako czysty JSON string (nie base64); przy odczycie w nowych miejscach parsować bezpośrednio `JSON.parse`
- `ui-sekcja` `OfferParsePanel` — autozapis edycji działa tylko gdy pozycje są już w bazie (`hasStoredRef`); świeżo sparsowane pozycje trafiają do bazy dopiero po „Zatwierdź dane oferty", żeby wymuszone parsowanie nie nadpisywało zapisanych danych przed zatwierdzeniem

## 2026-07-15 — feat(schemat): upload załączników markera outbox-first — wysyłka zawsze przez globalny sync w tle (v2026.07.15.701)

### architektura / API
- `ui-funkcja` `uploadFile` (MarkerDetailsPanel) przeprojektowana na outbox-first: plik ZAWSZE najpierw trafia do IndexedDB (`saveAttachmentDraft` — draft + wpis outbox `ADD_ATTACHMENT`), niezależnie od stanu sieci; bezpośredni POST do API usunięty. Przy dostępnej sieci sync odpalany jest natychmiast (`syncOutbox`), bez czekania na 60-sekundowy interwał. Wysyłka działa w tle na poziomie aplikacji — wyjście z panelu, zwinięcie apki na mobile ani reload strony w trakcie wysyłania nie gubi pliku

### wytyczne
- `ui-funkcja` `uploadFile` (MarkerDetailsPanel) — upload załączników wyłącznie outbox-first; NIE przywracać bezpośredniego POST z komponentu: request żyje tylko tak długo jak strona, a na mobile przełączenie aplikacji w trakcie wysyłania ubija go bez śladu

## 2026-07-15 — fix(schemat): załączniki markera nie giną przy słabym zasięgu — fallback do outboxa + pending z IndexedDB w UI (v2026.07.15.700)

### architektura / API
- upload załącznika markera (`MarkerDetailsPanel.uploadFile`): błąd sieci w ścieżce „online" (fetch rzuca — słaby zasięg, stale probe `isOnline`) nie gubi już pliku — plik spada do kolejki offline (`attachmentDrafts` + outbox `ADD_ATTACHMENT`) przez nową `ui-funkcja` `saveAttachmentDraft`; alert zostaje tylko dla odpowiedzi HTTP !ok (serwer odpowiedział — retry i tak by padł)
- pending załączniki są teraz czytane z IndexedDB przy montowaniu panelu (`ui-funkcja` `loadPendingDrafts` → `ui-stan` `pendingDrafts`) i renderowane w gridzie z badge ⏳ — przetrwają reload strony / ubicie karty przez mobile; usunięcie pending kasuje wpis z outboxa i draft, pobranie idzie z lokalnego blob URL
- `useSyncOutbox`: sync outboxa odpala się cyklicznie co 60 s (`ui-stala` `OUTBOX_RETRY_INTERVAL_MS`), nie tylko przy zmianie token/isOnline — pojedynczy nieudany sync nie zostawia kolejki wiszącej w nieskończoność

### słownik
- dodano `pending-drafts`, `load-pending-drafts`, `save-attachment-draft`, `display-attachments` — obsługa pending załączników w MarkerDetailsPanel.jsx
- dodano `outbox-retry-interval-ms` — interwał retry syncu w useSyncOutbox.js

### wytyczne
- `ui-funkcja` `uploadFile` (MarkerDetailsPanel) — każda nowa ścieżka uploadu plików z terenu MUSI przy błędzie sieci spadać do kolejki offline zamiast alertować i porzucać plik; `isOnline` z `useNetwork` jest optymistyczne (probe co 30 s) i nie gwarantuje, że POST przejdzie
- `ui-stan` `pendingDrafts` — źródłem prawdy o niewysłanych załącznikach jest IndexedDB (outbox + attachmentDrafts), nigdy stan w pamięci ani blob URL-e z eventów — te giną przy reloadzie

## 2026-07-14 — feat(wbs): wspólny widok Q&A całego drzewa (QaTreeView) z kolejką offline (v2026.07.14.699)

### architektura / API
- dodano `ui-sekcja` `QaTreeView` (`apps/frontend/src/components/shared/wbs/QaTreeView.jsx`) — jeden edytowalny widok wszystkich pytań/odpowiedzi całego drzewa WBS, wspólny dla mobile (pełny ekran) i desktopu (modal 3/4); grupowanie po gałęziach top-level, filtry (wszystkie / z pytaniami / bez odpowiedzi, domyślnie mobile: bez odpowiedzi), wyszukiwarka; zapis per węzeł onBlur przez `PATCH /wbs-nodes/:id { qa }`
- dodano typ outbox `WBS_QA` w `syncOutbox.js` — zapis Q&A wykonany offline (lub gdy PATCH padnie) trafia do kolejki Dexie (`db.outbox`) z dedupe latest-wins per węzeł (`enqueueWbsQa` w `outboxRepo.js`) i synchronizuje się automatycznie po odzyskaniu sieci; po syncu event `wbs-qa-synced`
- drzewo Q&A cache'owane w meta KV Dexie (klucz `qaTree:{nodeId}:{versionId}`) — widok otwiera się offline na ostatnio pobranych danych, edycje offline nadpisują cache (write-through)
- nowy kafelek „Q&A drzewa" w `MarkerDetailsPanel` (siatka mobilna i desktopowa) otwiera `QaTreeView`
- desktopowe wejścia w zakładce „Schemat" (`SchematTab.jsx`, v2026.07.14.698): przycisk „Q&A" w pasku narzędzi obok „Eksport PDF" oraz przycisk „Q&A drzewa" w lokalnym panelu szczegółów znacznika (prop `onOpenQaTree` — lokalny panel SchematTab to inny komponent niż współdzielony `MarkerDetailsPanel`)

### słownik
- dodano `qa-tree-view` — komponent widoku, QaTreeView.jsx
- dodano `qa-tree-filter`, `qa-queued-ids`, `persist-node-qa` — stan filtrów, znaczniki kolejki offline i zapis węzła w QaTreeView.jsx
- dodano `qa-tree-open` — stan otwarcia widoku w MarkerDetailsPanel.jsx
- dodano `enqueue-wbs-qa`, `get-pending-by-type` — kolejkowanie Q&A w outboxRepo.js
- dodano `wbs-qa-outbox-type` — obsługa typu WBS_QA w syncOutbox.js
- dodano `schemat-qa-tree-open` — stan otwarcia QaTreeView w SchematTab.jsx

### wytyczne
- `ui-funkcja` `persistNodeQa` — zapisy Q&A z widoków zbiorczych zawsze przez PATCH pojedynczego węzła z fallbackiem do outboxa (`enqueueWbsQa`); nie wysyłać całego drzewa (konflikt z debounce zapisu WBSHybridTable)
- `ui-funkcja` `enqueueWbsQa` — przy kolejkowaniu zapisu tego samego węzła starszy wpis w outboxie musi zostać usunięty (latest-wins), inaczej sync nadpisze nowszą edycję starszą

## 2026-07-13 — Dokumentacja/Pliki finansowe: naprawa podglądu .docx w DocumentViewer (v2026.07.13.698)

### architektura / API
- `back-endpoint` `GET /documents/download/:id/:filename` — nowa trasa (`apps/backend/src/documents/documents.controller.ts`), deleguje do istniejącej `downloadDocument`; `:filename` jest ignorowany serwerowo, służy wyłącznie do dołożenia rozszerzenia pliku (np. `.docx`) na końcu URL

### wytyczne
- `ui-funkcja` `DocumentViewer` (isOffice) — podgląd .docx/.doc/.xlsx/.pptx idzie przez zewnętrzny Microsoft Office Online Viewer (`view.officeapps.live.com/op/embed.aspx?src=...`), który wymaga aby przekazany URL kończył się rozpoznawalnym rozszerzeniem, inaczej zwraca „nie możemy otworzyć tego obiektu"; dlatego `fileUrl` przekazywany do `DocumentViewer` musi być budowany jako `/documents/download/:id/:encodedFileName`, nigdy samo `/documents/download/:id`

## 2026-07-09 — WBS: nagłówek „Oferta" + wstępne zdanie jako zwykły akapit w eksporcie Excel/PDF (v2026.07.09.696)

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` (arkusz „Oferta") — dodano nagłówek H1 „Oferta"; wstępne zdanie „W odpowiedzi na zapytanie..." (wpisywane jako markdown H1 przez snippet „Wstęp") jest teraz demotowane do zwykłego akapitu, bo tę rolę nagłówka przejęła nowa sekcja
- eksport PDF (`UnifiedWbsPanel.jsx`, sekcja oferty) — dodano `section-header` „Oferta"; to samo demotowanie wstępnego zdania z H1 na akapit

## 2026-07-09 — WBS: nagłówek „Opis wyceny" dla strategii ogólnej w eksporcie Excel/PDF (v2026.07.09.695)

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` (arkusz „Strategia") — dodano nagłówek H1 „Opis wyceny" przed tekstem ogólnej strategii (wcześniej sekcja nie miała żadnego nagłówka, tylko „Strategie gałęzi" dla gałęzi)
- eksport PDF (`UnifiedWbsPanel.jsx`, sekcja strategii) — nagłówek zmieniony z „Jak to chcemy zrobić" na „Opis wyceny", spójnie z Excelem

## 2026-07-08 — WBS: kolumna Narzut % w WBSHybridTable (v2026.07.08.689)

### architektura / API
- `ui-kolumna` `narzut` — nowa edytowalna kolumna Narzut % między „Koszt jedn." a „Cena ofert." w `WBSHybridTable` (tylko manager); edytuje pole `margin` liścia/węzła z kosztem, dla `depth=0` i `type=group` pokazuje „—"

### słownik
- dodano `wbs-margin-input` — input Narzut % w WBSHybridTable, edytuje `node.margin`, plik `apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx`

### wytyczne
- `ui-input` `wbs-margin-input` — kolumna Narzut % dostępna tylko dla `isManager`; musi być w `GRID_COLUMN_ORDER` i colgroup pod tym samym warunkiem co `cena_netto`

---

## 2026-07-08 — OneDrive: podgląd plików w apce (nie tylko lista) (v2026.07.08.687)

### architektura / API
- `back-endpoint` `GET /onedrive/content/:nodeId?itemId=&token=` — strumieniuje treść pliku z OneDrive do przeglądarki przez backend; publiczny na poziomie guarda (react-pdf/`<img>` nie wysyłają nagłówka Authorization), JWT weryfikowany ręcznie z query param `token`
- `back-serwis` `OneDriveService.downloadFile` — pobiera pre-autoryzowany `@microsoft.graph.downloadUrl` z Graph i strumieniuje go dalej (omija problem Bearera przy redirectcie `/content`)
- `back-modul` `OneDriveModule` — dodano `JwtModule` (weryfikacja tokenu w kontrolerze)
- `ui-sekcja` `OneDriveFilesSection` — klik w nazwę pliku otwiera `DocumentViewer` w modalu (PDF/obraz/office/tekst renderowane tak samo jak pliki z bazy); wcześniej lista OneDrive miała tylko link „otwórz w OneDrive"

### słownik
- dodano `back-serwis` `downloadFile` (OneDrive) — strumieniowanie treści pliku z OneDrive
- dodano `back-endpoint` `GET /onedrive/content/:nodeId` — endpoint podglądu treści OneDrive
- dodano `ui-stan` `preview` (OneDriveFilesSection) — aktualnie podglądany plik OneDrive

### wytyczne
- `back-endpoint` `onedrive-content-endpoint` — treść plików OneDrive MUSI iść przez backend (strumień), nie przez `@microsoft.graph.downloadUrl` bezpośrednio w przeglądarce — te URL-e nie zwracają nagłówków CORS, więc react-pdf/fetch je zablokuje

---

## 2026-07-07 — Eksport: strategie per gałąź w PDF i Excel (sekcja „Jak to chcemy zrobić")

### architektura / API
- `ui-funkcja` `handleExportPDF` (`UnifiedWbsPanel.jsx`) — sekcja „Jak to chcemy zrobić" renderuje pod globalną strategią blok „Strategie gałęzi": strategia (`strategy`) każdego węzła top-level (`depth === 0`), sortowana wg `sortOrder`
- eksport Excel — arkusz „Strategia" dokleja strategie per gałąź jako markdown (`# Strategie gałęzi` + `## <nazwa>`), obok globalnego tekstu strategii

---

## 2026-07-07 — WBS: strategia per gałąź (kolumna `strategy`, top-level)

### schema.prisma
- dodano pole `strategy String?` w modelu `WbsNode` — strategia realizacji gałęzi; Postgres `text` (bez limitu 256 znaków). Migracja `20260707120000_add_strategy_to_wbs_node`

### architektura / API
- `back-serwis` `WbsNodesService` — `strategy` obsłużone w `buildTree`, `flattenForInsert`, obu ścieżkach `saveTree`, `getUnifiedTree` oraz w liście dozwolonych pól `updateNode` (PATCH `/wbs-nodes/:id`)
- `back-serwis` `versioning.service.ts` — `strategy` kopiowane przy klonowaniu wersji (`wbsNode.create`)
- `ui-kolumna` `strategia` (`WBSHybridTable.jsx`) — nowa kolumna drzewa WBS; edytowalna tylko dla węzłów `depth === 0`, głębsze pokazują `—`
- `ui-funkcja` `BranchStrategyField` (`UnifiedWbsPanel.jsx`) — pole strategii gałęzi w zakładce „Jak to chcemy zrobić", lista pod globalnym edytorem (tylko gałęzie top-level)
- `ui-funkcja` `buildWbsHtmlTable` (`wbsPdfExport.js`) — tabela oferty depth=1 dostaje kolumnę „Strategia" (gdy któraś gałąź ma treść)
- eksport Excel oferty — kolumna „Strategia" w arkuszach „Drzewo WBS" i „WBS1 - Zakresy"

### słownik
- dodano `schema-pole` `WbsNode.strategy` — pole strategii gałęzi
- dodano `ui-funkcja` `BranchStrategyField` — pole strategii gałęzi w zakładce Strategia

### wytyczne
- `schema-pole` `WbsNode.strategy` — edytowalne i eksportowane TYLKO dla węzłów top-level (`depth === 0`); głębsze węzły ignorują to pole. Nowa kolumna z `versionId` → dodana do klonu w `versioning.service.ts`

## 2026-07-07 — WBS/Budżet: przycisk „Domyślne wartości" + auto-wartości nowych liści

### architektura / API
- `ui-stala` `SEED_LEAF_DEFAULTS` (`wbsConstants.js`) — fabryczne wartości domyślne każdego typu liścia (`unit`, `unitCost`, `margin`, `quantity`); baza modalu i nadpisań w localStorage
- `ui-funkcja` `loadLeafDefaults` / `saveLeafDefaults` / `getLeafDefault` (`wbsConstants.js`) — odczyt/zapis konfigurowalnych domyślnych z localStorage (klucz `WBS_DEFAULTS_STORAGE_KEY`), z fallbackiem do seed
- `ui-stala` `LEAF_TYPE_OPTIONS` (`wbsConstants.js`) — lista typów liści (TYPE_OPTIONS bez `group` i pustego), kolejność wierszy modalu
- `ui-funkcja` `applyLeafDefaults` (`UnifiedWbsPanel.jsx`) — po otypowaniu liścia zapisuje `unit` (endpoint drzewa) oraz `unitCost/quantity/margin` jednym PATCH-em `/wbs-nodes/:id/budget`, z optymistyczną aktualizacją drzewa/budżetu
- `ui-modal` `leafDefaultsOpen` (`UnifiedWbsPanel.jsx`) — modal edycji domyślnych wartości, przycisk „Domyślne wartości" obok „Import budżetu z Excel" w nagłówku sekcji Budżet
- `WBSHybridTable.jsx` — nowy prop `onApplyLeafDefaults`; zmiana typu na liść czyta `getLeafDefault(type)` i stosuje wartości domyślne (jednostka kablowa/światłowodowa z `suggestDefaultUnit` ma priorytet). Defaulty tylko dla ŚWIEŻEGO liścia (poprzedni typ pusty) — retype istniejącego liścia nie kasuje cen, zmienia tylko jednostkę
- `back-serwis` `WbsNodesService.flattenForInsert` — ścieżka create nowego węzła przenosi z drzewa również `margin` (jak `unitCost`), by domyślna marża świeżego liścia utrwaliła się od razu „w locie" (unified POST). `quantity` nadal celowo nieprzenoszona

### wytyczne
- `ui-funkcja` `applyLeafDefaults` — pola budżetowe (`unitCost`, `margin`, `quantity`) zapisywać ZAWSZE łącznie przez `/budget`, nie pojedynczo przez endpoint drzewa (drzewo nie przelicza `unitPrice`/`totalPrice`)
- `back-serwis` `flattenForInsert` — nowe pole budżetowe przenoszone z drzewa dla nowych węzłów dodawaj tu ORAZ upewnij się, że ścieżka `update` (istniejące węzły) go NIE nadpisuje (zachowanie edycji)
- domyślne wartości pozycji stosują się przy KAŻDEJ zmianie typu (nowe i istniejące) dla pozycji innych niż materiał/sprzęt (te wyceniane indywidualnie przez wymagania materiałowe); ilość jest zachowywana; edycja w tabeli po zmianie nadal możliwa. Uwaga: „tylko nowe" dotyczy WYŁĄCZNIE braku retroaktywnej propagacji zmiany domyślnej z modalu — nie zmiany typu pozycji
- domyślne wartości liści są globalne per przeglądarka (localStorage), nie per-projekt — świadomy wybór, brak zmiany w schemacie

## 2026-07-07 — dodanie sekcji „Schemat" do eksportu PDF Oferty (przed sekcją Materiały)

### architektura / API
- `ui-funkcja` `buildSchematSectionHtml` (`utils/schematPdfExport.js`, nowy plik) — wydzielona z `SchematTab.jsx`/`exportMarkersToPdf` logika budowy sekcji Schemat (tabela znaczników, Q&A z WBS, strony schematów PDF/obrazów z naniesionymi markerami — render przez `pdfjs` na canvas), teraz reużywalna. `SchematTab.jsx` pozostaje bez zmian (własna kopia logiki, nienaruszona)
- `back-funkcja` `handleExportPDF('oferta')` (`UnifiedWbsPanel.jsx`) — dodano `schematHtml` (renderowane gdy `show('oferta')`), wywołuje `buildSchematSectionHtml` z `pageBreakBefore: true` i `sectionTitle: 'Schemat'` — pozycja w dokumencie: za „Jak to chcemy zrobić", przed sekcją Materiały
- `ui-stala` `SCHEMAT_SECTION_CSS` (`utils/schematPdfExport.js`) — style sekcji (`.sch-table`, `.qa-*`, `.sch-page`) dołączone do `<style>` bloku eksportu Oferty

### wytyczne
- `back-funkcja` `buildSchematSectionHtml` — jeśli w danym node'zie nie ma żadnych schematów/znaczników, zwraca `{ html: '', isEmpty: true }` — sekcja po prostu nie pojawia się w PDF, bez pustej strony

## 2026-07-06 — dodanie arkusza „Strategia" do eksportu Excel „Eksport tabel oferty"

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` (`UnifiedWbsPanel.jsx`) — wydzielono `buildMarkdownSheet(sheetName, text, emptyMessage)`, wspólny parser Markdown→Excel używany teraz przez dwa arkusze tekstowe zamiast jednego
- `ui-funkcja` `buildMarkdownSheet` — nowy drugi arkusz „Strategia" (po „Założenia") z treścią sekcji „Jak to chcemy zrobić" (`getStrategyText()`), analogicznie do arkusza „Założenia” (tekst Oferty)

### wytyczne
- `ui-funkcja` `buildMarkdownSheet` — wysokość wiersza nagłówków H1/H2/H3 liczona dynamicznie z długości tekstu (`wrapHeight`), nie stała — stała wysokość przy długiej linii Markdown (np. tytuł i zdanie w jednej linii, bez podziału Enterem) powodowała wizualne nachodzenie tekstu na kolejne, puste wiersze arkusza

## 2026-07-06 — sekcja „Jak to chcemy zrobić" dołączona do eksportu PDF Oferty (własna strona), zamiast osobnego eksportu

### architektura / API
- `back-funkcja` `handleExportPDF` (`UnifiedWbsPanel.jsx`) — `strategyHtml` renderuje się teraz gdy `show('strategy') || show('oferta')` (wcześniej tylko `show('strategy')`), więc treść „Jak to chcemy zrobić" jest automatycznie dołączana do eksportu PDF Oferty — pozycja w dokumencie: za ofertą, przed materiałami (kolejność już istniała w szablonie HTML)
- `ui-przycisk` — dodano `page-break-before: always` do sekcji strategii gdy renderowana w ramach Oferty (`show('oferta')`), tak żeby zaczynała się od nowej strony — analogicznie do już istniejącego łamania strony przed sekcją Materiały
- `ui-przycisk` — usunięty osobny przycisk „PDF" z nagłówka sekcji „Jak to chcemy zrobić" oraz przycisk PDF w jej wewnętrznym edytorze markdown (`onExportPDF`) — eksport treści strategii dostępny jest teraz wyłącznie przez eksport Oferty

### wytyczne
- `back-funkcja` `handleExportPDF('strategy')` nie ma już wywołań w kodzie — jeśli w przyszłości trzeba przywrócić samodzielny eksport strategii, wystarczy dodać z powrotem przycisk wywołujący `handleExportPDF('strategy')`, logika `show()` już to obsłuży

## 2026-07-06 — usunięcie przycisków eksportu PDF sekcji Budżet/Materiały/WBS Tree (dane poufne)

### architektura / API
- `ui-przycisk` — usunięty pojedynczy przycisk „PDF" z nagłówka sekcji Budżet (`renderSection('budget', ...)`, `UnifiedWbsPanel.jsx`) — eksport z cenami/marżami jest poufny, nie ma trafiać poza firmę. Zostaje eksport Excel + import Excel
- `ui-przycisk` — usunięty pojedynczy przycisk „PDF" z nagłówka sekcji WBS Tree (`renderSection('wbs-hybrid', ...)`) — z tego samego powodu. „Q&A PDF" i „PDF wszystkie sekcje" (bez cen/marż — patrz `projectPdfExport.js`) zostają dostępne z tego nagłówka, warunek ich renderowania rozdzielony od `onExport` sekcji
- `ui-przycisk` — usunięty przycisk „Materiały PDF" z nagłówka sekcji Materiały (`WbsMaterialsPanel.jsx`) wraz z całą funkcją `exportToPdf` i propem `onExportPdfReady` (martwy kod po usunięciu jedynego wywołania) — zostaje eksport Excel
- `back-funkcja` `handleExportPDF('budget')` i `handleExportPDF('wbs')` nie są już wywoływane znikąd — usunięte powiązane gałęzie budowy HTML (`wbsHtml`, `budgetHtml`, `_budgetSummaryHtml`, `buildTreeRows`, `renderQaCell`) jako martwy kod; funkcja działa teraz tylko dla `oferta`/`strategy`/`gantt` (eksporty klienckie, bez cen)

### wytyczne
- `ui-przycisk` — eksport PDF z danymi poufnymi (koszt jednostkowy, marża, cena) ma przycisk WYŁĄCZNIE tam, gdzie dokument jest jawnie oznaczony jako wewnętrzny (np. dawny Budżet/PDF) — nigdy nie dodawaj generycznego przycisku „PDF" do sekcji przez wspólny `renderSection(..., onExport, ...)` bez sprawdzenia czy budowany HTML zawiera kolumny cenowe
- `ui-przycisk` „PDF wszystkie sekcje" i „Q&A PDF" w `renderSection` są renderowane niezależnie od `onExport` (nie od sekcji z jedną, dedykowaną eksportu) — to globalne akcje niepowiązane z poufnością konkretnej sekcji, więc nie powinny znikać razem z usunięciem przycisku PDF danej sekcji

## 2026-07-05 — fix(export-excel): dopasowanie pozycji po Gałąź 1 + Pozycja (z wykrywaniem kolizji) + wspólny układ kolumn tabel „per typ"/„per pozycja"

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` (tabela „Porównanie per pozycja") — kolumna „Pozycja (ścieżka)" (jeden sklejony string) zastąpiona kolumnami „Gałąź 1"…„Gałąź N" (od najwyższej gałęzi WBS) + „Pozycja" (sama nazwa liścia), tylko do wglądu/filtrowania
- **fix:** `computeLeafByPath` robił `chain.slice(1)` zakładając że trzeba obciąć „zbędny root projektu" z listy przodków — ale taki węzeł NIGDY nie jest częścią `items` (projekt to `ProcessNode`, osobna tabela; `WbsNode.parentId=null` oznacza tu NAJWYŻSZĄ GAŁĄŹ, np. „Instalacje elektryczne" — `wbs-nodes.service.ts getUnifiedTree` pyta po `WbsNode.nodeId`, nie po `ProcessNode.id`). Efekt: kolumna „Gałąź 1" wychodziła pusta / cała ścieżka przesunięta o jeden poziom w dół, najwyższa gałąź znikała z eksportu. `slice(1)` usunięty — `parts` to teraz pełny `chain` bez obcinania
- dopasowanie pozycji między snapszotami domyślnie po **Gałąź 1 (główna gałąź) + Pozycja** (`shortKey`), nie po pełnej ścieżce — odporne na zmianę nazw/przenoszenie w poziomach POŚREDNICH (Gałąź 2..N) między snapszotami. Wykrywanie kolizji: jeśli w OBRĘBIE JEDNEGO snapszotu ta sama para Gałąź1+Pozycja odpowiada dwóm różnym pełnym ścieżkom (naprawdę różne, jednocześnie istniejące pozycje w różnych podgrupach) — dla TYCH pozycji fallback do dopasowania po pełnej ścieżce + nowa widoczna kolumna „Uwaga" z ostrzeżeniem i żółte podświetlenie wiersza, żeby użytkownik zweryfikował ręcznie. Rename między snapszotami (różne pełne ścieżki w RÓŻNYCH snapszotach) nie liczy się jako kolizja i merguje się bezpiecznie
- dopasowanie (short key lub pełna ścieżka przy kolizji) idzie przez UKRYTĄ kolumnę hash (prosty 32-bit hash, zawsze krótki), nie przez tekst — nawet pojedynczy poziom hierarchii bywa opisową nazwą > 255 znaków (limit kryterium `SUMIFS`/`COUNTIFS`)
- `computeLeafByPath` — zwraca teraz `{ cost, revenue, parts }` (tablica nazw poziomów bez roota); `parts` używane do budowy czytelnych kolumn Gałąź/Pozycja i do wyliczenia short/full key, nie bezpośrednio do dopasowania w Excelu
- tabele „Porównanie per typ" i „Porównanie per pozycja" mają teraz WSPÓLNY układ kolumn: `nBranchCols` (puste dla „per typ") → Typ/Pozycja → 12 kolumn metryk (Koszt/Przychód/Zysk/Marża% A/B/Δ) — ten sam snapszot (np. Koszt A) jest w tej samej kolumnie w obu tabelach, `nBranchCols` liczone raz przed budową obu tabel

### wytyczne
- Excel `SUMIFS`/`COUNTIFS` ucina/nie dopasowuje kryterium tekstowego dłuższego niż ~255 znaków — dotyczy to KAŻDEGO pojedynczego kryterium, nie tylko sklejonej wieloznakowej ścieżki; pojedynczy poziom hierarchii z opisową nazwą węzła (typowe w realnych projektach WBS) też może przekroczyć limit. Do dopasowania obiektów po zmiennej, potencjalnie długiej nazwie używaj krótkiego hasha (np. prosty 32-bit hash → base36) jako kryterium `SUMIFS`, nigdy surowego tekstu — czytelny tekst zostaw wyłącznie w kolumnach do wglądu/filtrowania
- gdy dwie tabele w tym samym arkuszu porównują te same snapszoty kolumnowo, licz wspólny offset kolumn (np. `nBranchCols`) RAZ, przed budową którejkolwiek z tabel, i użyj go w obu — inaczej metryki tego samego snapszotu wylądują w różnych kolumnach między tabelami
- dopasowywanie obiektów między wersjami po „luźnym" kluczu (np. główna gałąź + nazwa, żeby przetrwać rename poziomów pośrednich) wymaga wykrywania kolizji: sprawdzaj czy klucz jest jednoznaczny W OBRĘBIE JEDNEGO zbioru danych (jednego snapszotu), nie globalnie — globalna kontrola myli rename (bezpieczny) z prawdziwą kolizją (różne obiekty o tej samej nazwie); przy kolizji nie sumuj po cichu, oznacz widocznym ostrzeżeniem i cofnij się do precyzyjnego klucza
- `WbsNode.parentId=null` ≠ „to jest root projektu, obetnij go" — `WbsNode` i `ProcessNode` to osobne tabele, projekt (`ProcessNode`) nigdy nie pojawia się jako wiersz w zapytaniach po `WbsNode.nodeId`; `parentId=null` na `WbsNode` to zwykły najwyższy poziom drzewa WBS, nie sentinel do odfiltrowania
- test budowany na RĘCZNIE podanych fixture'ach (np. gotowe `parts: [...]`) nie wykrywa bugów w funkcji, która te dane WYLICZA (tu: `partsOf`/`chain.slice`) — jeśli logika ma krok transformacji danych wejściowych, dodaj osobny test na SYNTETYCZNYM wejściu w kształcie realnych danych (surowe `items` z `parentId`), nie tylko na już-przetworzonym wyniku

---

## 2026-07-05 — feat(export-excel): tabele „Porównanie per typ" i „Porównanie per pozycja" z wyborem snapszotów w Excelu

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` (arkusz `Porównanie`) — dodano sekcję „Porównanie per typ" pod istniejącą tabelą ogólną: kolumny grupowane per metryka (Koszt A/B/Δ, Przychód A/B/Δ, Zysk A/B/Δ, Marża% A/B/Δ), jeden wiersz na typ (`work`/`service`/`material`/`fuel`/...) + `Razem`; poniżej dodano analogiczną sekcję „Porównanie per pozycja (liście budżetu)" — te same dwa dropdowny Snapshot A/B, ale wiersz na każdy pojedynczy liść budżetu zamiast na typ
- `computeSummaryFromItems` (lokalna funkcja w `handleExportBudgetExcel`) — zwraca teraz dodatkowo `byType` (koszt/przychód zagregowane per typ, per snapszot); `versionSummaries` niesie też `createdAt` snapszotu i `leafByPath` (koszt/przychód per pojedynczy liść budżetu)
- nowa lokalna funkcja `computeLeafByPath` — dopasowuje ten sam liść budżetu między snapszotami po ścieżce nazw (root → ... → liść), bo id-ki liści są nowe w każdym klonie wersji (`versioning.service.ts`)
- wybór dwóch porównywanych snapszotów odbywa się w samym Excelu — dwie listy rozwijane (data validation) „Snapshot A"/„Snapshot B" nad tabelą „Porównanie per typ", współdzielone przez obie tabele; wartości liczone formułami `SUMIFS` względem bloków danych źródłowych (Snapshot × Typ, i osobno Snapshot × Pozycja) dopisanych niżej w tym samym arkuszu; domyślnie Snapshot A = najnowszy (lewe kolumny), Snapshot B = drugi najnowszy (prawe kolumny) — najnowszy zawsze skrajnie z lewej, tak jak w tabeli ogólnej powyżej
- kolumna Δ zawsze liczy nowszy−starszy niezależnie od kolejności wyboru w dropdownach — pomocnicza komórka „Kolejność" (`IF(INDEX/MATCH dat...)`) ustala znak
- nagłówki kolumn A/B obu tabel to formuły `={dropdown}&"_koszt"` itd. — nazwa kolumny podąża za wybranym snapszotem zamiast statycznego „Koszt A"/„Koszt B"
- oba bloki danych źródłowych (Snapshot × Typ, Snapshot × Pozycja) mają teraz `row.hidden = true` — dane zasilają formuły `SUMIFS`, ale nie zaśmiecają widoku; `autoFilter` arkusza (jeden na cały arkusz — limit Excela) trafia na tabelę z największą liczbą wierszy (zwykle „Porównanie per pozycja")
- nad tabelą „Porównanie per typ" dodano wiersz legendy (scalone komórki A:M) — formuła nazywa aktualnie wybrany nowszy/starszy snapszot niezależnie od tego, który jest w dropdownie A/B, np. „Δ = v3 (nowszy) minus v2 (starszy) — dodatnia Δ = wzrost, ujemna = spadek"; dotyczy obu tabel (per typ i per pozycja), bo współdzielą te same dropdowny

### wytyczne
- eksport Excel — gdy tabela ma być sterowana wyborem użytkownika już w pliku (nie w UI aplikacji przed eksportem), użyj wzorca: blok danych źródłowych (surowe wartości per kombinacja kryteriów) + komórki z data validation (lista) + formuły `SUMIFS`/`INDEX`/`MATCH` odwołujące się do wyboru w tych komórkach
- eksport Excel — przy wielu tabelach porównujących snapszoty kolumnowo: najnowszy snapszot zawsze skrajnie z lewej, kolejne w prawo
- dopasowywanie tego samego obiektu (liścia budżetu) między wersjami — nie licz po `id` (nowe przy każdym klonie), tylko po stabilnym kluczu jak ścieżka nazw w hierarchii
- eksport Excel — bloki danych źródłowych (pomocnicze, zasilające formuły `SUMIFS`) ukrywaj wierszami (`row.hidden = true`), nigdy nie usuwaj — usunięcie zepsułoby formuły w tabelach widocznych, które się do nich odwołują
- eksport Excel — Excel dopuszcza tylko jeden `autoFilter` na arkusz; gdy arkusz ma wiele widocznych tabel, filtr dostaje ta z największą liczbą wierszy (priorytet, nie suma) — nie próbuj wymuszać filtra na każdej tabeli przez `autoFilter`, do tego trzeba by Tabel Excela (ListObject), które wymagają statycznego tekstu w nagłówku (nie formuły) — konflikt z żywymi nagłówkami „{snapshot}_metryka"

## 2026-07-03 — refactor(wbs): batch endpoint markerów WBS + usunięcie martwego eksportu PDF w WBSHybridTable

### architektura / API
- dodano `POST /schematics/wbs-node-markers/batch` — przyjmuje `{ wbsNodeIds: string[] }`, zwraca mapę `wbsNodeId → link[]` jednym zapytaniem; zastępuje N pojedynczych `GET /schematics/wbs-node-markers/:id` wywoływanych przez `WBSHybridTable` i `UnifiedWbsPanel` (drzewo 200 węzłów robiło 200 fetchy co 30s)
- usunięto martwy, nigdy nie wywoływany `handleExportPdf` z `WBSHybridTable.jsx` (inline HTML, bez escapowania, niezgodny z zasadą `wbsPdfExport.js`)

### słownik
- dodano `back-funkcja` `getMarkersForWbsNodesBatch` — `schematics.service.ts`, grupuje `wbsMarkerLink` po `wbsNodeId`
- dodano `ui-stan` `matReqsLoaded` — `WBSHybridTable.jsx`, blokuje auto-create karty materiałowej (`MaterialReqExpandPanel`) dopóki pierwszy fetch `material-requirements/node/:id` się nie zakończy (zapobiega ghost-requirements)

### wytyczne
- `MaterialReqExpandPanel` auto-create karty materiałowej — zawsze gate'ować flagą "dane rodzica załadowane", inaczej rozwinięcie panelu przed zakończeniem fetcha tworzy duplikat wymagania

## 2026-07-02 — feat(export-excel): kolumna „Rabat (%)" eksportowana tylko gdy niezerowa

### architektura / API
- `ui-funkcja` `appendBudgetSheet` (arkusz `Budżet` w eksporcie Analiza projektu do Excel) — kolumna `Rabat (%)` (`discount`) pomijana, gdy żadna pozycja nie ma rabatu ≠ 0; formuły `unitOfferPrice`/`offerPrice` warunkowo tracą czynnik `(1 − rabat)`

### wytyczne
- eksport Excel — kolumnę danych bez żadnej wartości ≠ 0 (jak `Rabat (%)`) pomijaj w arkuszu; formuły odwołujące się do tej kolumny muszą warunkowo pomijać jej czynnik

## 2026-07-02 — feat(export-excel): usunięcie metryki „Liczba wierszy" + filtry na wszystkich tabelach

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` (Analiza projektu do Excel) — usunięto metrykę „Liczba wierszy" z arkusza `Porównanie` oraz z bloku podsumowania w arkuszu `Podsumowanie`; skorygowano przesunięte referencje `numFmt` (B4–B11 → B3–B10)
- dodano `autoFilter` na arkuszu `Porównanie` (macierz wskaźników) i `Drzewo WBS` (filtr obejmuje nagłówek + dane, bez wiersza „Razem") — pozostałe arkusze danych (`Budżet`, `Q&A`, `Materiały (agregacja)`, `Materiały`, `Zamówienie (agregacja)`, WBS1–3, `Gałęzie grupujące`) miały filtr już wcześniej

### wytyczne
- eksport Excel — każdy arkusz z pojedynczą tabelą danych ma mieć `autoFilter` na wierszu nagłówka; arkusze z wieloma stosowanymi tabelami (`Podsumowanie`, `Cash flow`) pozostają bez filtra — Excel dopuszcza tylko jeden `autoFilter` na arkusz

## 2026-07-02 — feat(dashboard): kursy EUR/USD z NBP w nagłówku + formuły w kolumnie Koszt jedn. WBS

### architektura / API
- dodano moduł `back-modul` `ExchangeRatesModule` z `back-serwis` `ExchangeRatesService` — pobiera kursy NBP raz dziennie o północy (`@Cron EVERY_DAY_AT_MIDNIGHT`) + przy starcie, cache w pamięci dla EUR i USD
- dodano `back-endpoint` `GET /exchange-rates` — zwraca `{ EUR: {rate,date}, USD: {rate,date} }` do nagłówka Dashboardu
- przeniesiono logikę `back-funkcja` `fetchNbpRate` z `MaterialRequirementsService` do `ExchangeRatesService` (jedno źródło) — import ofert reużywa jej przez wstrzyknięty serwis, bez duplikacji
- `ui-sekcja` nagłówek Dashboardu: obok daty dodano kontener kursów NBP (ten sam rozmiar), prawy blok przycisków przesunięty do prawej krawędzi (`ml-auto`)

### słownik
- dodano `back-serwis` `exchange-rates-service`, `back-funkcja` `fetch-nbp-rate` / `exchange-rates-cron` / `exchange-rates-get`, `back-stala` `exchange-rates-cache`, `back-controller` `exchange-rates-controller`, `back-endpoint` `exchange-rates-endpoint`, `back-modul` `exchange-rates-module`
- dodano `ui-stan` `dashboard-exchange-rates`, `ui-sekcja` `dashboard-exchange-rates-box`

### wytyczne
- `back-funkcja` `fetchNbpRate` — jedyne źródło kursu NBP; każde nowe użycie kursu wstrzykuje `ExchangeRatesService`, nie kopiuje wywołania `api.nbp.pl`

---

## 2026-07-02 — fix(materials): 500 na PATCH z powodu duplikatów producenta + brakujący endpoint obrazu karty katalogowej

### architektura / API
- dodano `back-endpoint` `GET /materials/:id/image` — obraz produktu z katalogu (Material.imageUrl), analogicznie do `mat-req-get-image`
- rozszerzono `back-endpoint` `PATCH /materials/:id` i `POST /materials` o scalanie duplikatów: gdy znormalizowany `manufacturer`+`model` koliduje z unique constraint na istniejącym rekordzie, zamiast 500 scala oba materiały (`MaterialsService.mergeInto`) — przepina `MaterialRequirement.materialId`, `MaterialStock`, `WbsNodeMaterial`, usuwa duplikat

### słownik
- dodano `back-endpoint` `materials-get-image` — GET /materials/:id/image
- dodano `back-funkcja` `materials-get-image-stream` — strumień obrazu materiału z uploads
- dodano `back-funkcja` `materials-resolve-upload-path` — rozwiązanie ścieżki pliku (legacy absolutna vs relatywna)
- dodano `back-funkcja` `materials-merge-into` — scalanie duplikatu materiału w istniejący rekord

### wytyczne
- `back-funkcja` `normalizeManufacturer` — MUSI być używana przy KAŻDYM zapisie `Material.manufacturer` (create/update/import z karty katalogowej/AI). Przed tą poprawką część ścieżek zapisu robiła surowe `.toUpperCase()` całego stringa, co tworzyło w bazie duplikaty tego samego producenta w różnych formatach (np. `SCHNEIDER` / `SCHNEIDER ELECTRIC` / `Schneider`) i łamało cross-filtering w `ProductCard` oraz powodowało 500 na `PATCH /materials/:id` przy kolizji unique constraint `(manufacturer, model)`
- `ui-funkcja` `getFilteredSuggestions` (WbsMaterialsPanel.jsx, ProductCard) — filtruj sugestie TYLKO po polach nadrzędnych w hierarchii manufacturer → model → productName (patrz `AC_UPSTREAM`), nigdy po polach podrzędnych — inaczej nieaktualna wartość w polu "w dół" hierarchii błędnie blokuje sugestie w polu "w górę"
- `ui-funkcja` `handlePatchMaterial`/`handlePatchField` (MaterialDatabaseTab.jsx) — zawsze sprawdzaj `res.ok` po PATCH przed aktualizacją lokalnego stanu; optymistyczny update bez sprawdzenia statusu maskuje realne błędy zapisu

## 2026-07-01 — feat(offers): przypisanie cen ofertowych w ProductCard + parsowanie Excel

### schema.prisma
- dodano pole `schema-pole` `offerId String?` w modelu `MaterialRequirement` — FK do Offer (nullable)
- dodano pole `schema-pole` `offerPositionIdx Int?` w modelu `MaterialRequirement` — indeks pozycji w Offer.positions[]
- dodano pole `schema-pole` `offerPositionSnapshot String?` w modelu `MaterialRequirement` — JSON snapshot {lp, name, priceNetto, unit, wbsPath}

### architektura / API
- dodano `back-endpoint` `PATCH /material-requirements/:id/offer` — przypisuje pozycję oferty do wymagania
- dodano `back-endpoint` `DELETE /material-requirements/:id/offer` — usuwa przypisanie, przywraca ręczną edycję ceny
- dodano `back-endpoint` `POST /offers/:id/auto-assign` — bulk matchowanie po wbsPath i name, przypisuje ceny do MaterialRequirements
- rozszerzono `back-endpoint` `POST /material-requirements/parse-offer` o obsługę plików xlsx/xls: wykrywa arkusz "Materiały" (nasz eksport) lub "Zamówienie (agregacja)", parsuje bezpośrednio bez AI; nieznany format fallback do AI przez CSV

### słownik
- dodano `schema-pole` `offerId` — FK do Offer w MaterialRequirement
- dodano `schema-pole` `offerPositionIdx` — indeks pozycji oferty
- dodano `schema-pole` `offerPositionSnapshot` — snapshot JSON ceny z oferty
- dodano `back-endpoint` `offers-post-auto-assign` — auto-assign po wbsPath
- dodano `back-endpoint` `mat-req-patch-offer` — przypisanie pozycji oferty
- dodano `back-endpoint` `mat-req-delete-offer` — usunięcie przypisania

### wytyczne
- `schema-pole` `offerPositionSnapshot` — jest warstwą nadpisującą `budgetedPriceNetto`; gdy ustawiony, frontend pokazuje cenę z snapshotu (locked); usunięcie przypisania nie zeruje `budgetedPriceNetto`
- `back-endpoint` `auto-assign` — nie nadpisuje już przypisanych pozycji (warunek `offerId: null`); matchuje po `name` (insensitive) w obrębie tego samego `nodeId`

---

## 2026-06-30 — fix(backend): MS To Do sync — TaskReminder, push IGNITE→Graph, fix echo konfliktów (v2026.06.30.630)

### architektura / API
- dodano `back-funkcja` `UserTasksService.syncReminderForTask` — tworzy/aktualizuje/usuwa `TaskReminder` wg `plannedEnd`; brak konkretnej godziny (00:00) → alarm o `SystemNotificationSettings.defaultReminderHour`; wołane z `UserTasksService.create`, `UserTasksService.update` (gdy zmienia się `plannedEnd`) oraz z `TaskSyncService.processDeltaTasks` (obie ścieżki: nowy task z MS i "MS wygrywa" update) — wcześniej `TaskReminder` nie był nigdzie tworzony, więc cały system alertów (cron `dispatchReminders`) był martwy mimo gotowego UI
- dodano `back-funkcja` `UserTasksService.pushNewTaskToGraph` + `UserTasksService.resolveIgniteListId` — nowe zadanie utworzone w IGNITE jest teraz pushowane do MS Graph (find-or-create listy "Ignite" w MS To Do), zapisuje `msToDoId`/`msListId`/`msListName`/`msEtag`/`msLastModified` na utworzonym `UserTask`; best-effort, błędy nie blokują tworzenia zadania lokalnie
- dodano `back-funkcja` `UserTasksService.pushUpdateToGraph` — `UserTasksService.update` pushuje zmiany `title`/`status`/`plannedEnd` do Graph gdy zadanie ma już `msToDoId`+`msListId`
- `UserTasksService.softDelete` — gdy zadanie ma `msToDoId`+`msListId`, oznacza je jako `completed` w MS Graph (symetria z lokalnym soft-delete)
- dodano `back-funkcja` `MsTodoService.createList` — POST `/me/todo/lists`, używane przez find-or-create listy "Ignite"
- naprawiono `back-funkcja` `TaskSyncService.processDeltaTasks` — porównanie konfliktu zmienione z `msLastModified > existing.updatedAt` na `msLastModified > existing.msLastModified`; `updatedAt` jest bumpowane przez Prisma `@updatedAt` przy KAŻDYM `.update()`, w tym przez sam silnik sync, co dawało fałszywe "DB wygrywa" i zbędne pushe do Graph przy każdym resyncu ("echo")

### wytyczne
- `back-funkcja` `UserTasksService.syncReminderForTask` — wołać zawsze po każdej zmianie `plannedEnd` zadania (create/update/sync z MS), inaczej `TaskReminder` rozjeżdża się z faktycznym terminem
- `schema-pole` `UserTask.updatedAt` — NIE używać jako wskaźnika "ostatnia zmiana ze strony MS" w logice konfliktów; do tego służy `UserTask.msLastModified`, bo `updatedAt` bumpuje też sam silnik sync

---

## 2026-06-30 — feat(ui): MS To Do connection panel w NotificationSettingsPage (Etap 10) (v2026.06.30.629)

### architektura / API
- dodano `ui-sekcja` MS To Do connection panel w `NotificationSettingsPage` — status połączenia (connected/email/needsReauth), last sync time + error, przyciski: Połącz, Połącz ponownie (gdy needsReauth), Wymuś sync, Rozłącz
- sekcja pobiera `GET /ms-todo/status` przy montowaniu; Connect → redirect na `GET /onedrive/auth-url`; Disconnect → `DELETE /ms-todo/disconnect`; Resync → `POST /ms-todo/resync`

### wytyczne
- `ui-sekcja` `ms-todo-connection-panel` — po ponownym podłączeniu konta (`handleCallback` w OneDriveService) trzeba wywołać `MsTodoService.clearNeedsReauth(userId)` — zaimplementowane, ale callback jest w `/onedrive/callback` i automatycznie reset

---

## 2026-06-30 — feat(sw): Web Push REMINDER — action buttons snooze, SW delegate do okna (Etap 9) (v2026.06.30.628)

### architektura / API
- rozszerzono `back-funkcja` `PushService.sendToUser` o `extra?: Record<string, any>` — dodatkowe pola w payload JSON (używane dla `type: 'REMINDER'`, `reminderId`)
- `NotificationCronService.dispatchReminders` teraz przesyła `{ type: 'REMINDER', reminderId }` w payloadzie push
- `apps/frontend/src/sw.js` — `push` handler: REMINDER pokazuje 3 action buttons (snooze-10, snooze-30, dismiss); `notificationclick` deleguje akcję do okna przez `postMessage`
- `App.jsx` — listener SW `SNOOZE_REMINDER` / `DISMISS_REMINDER` → PATCH `/my-tasks/reminders/:id` + emit `reminder-handled` CustomEvent
- `DashboardPage` — listener `reminder-handled` usuwa reminder z lokalnego stanu toast

### wytyczne
- `back-serwis` `PushService.sendToUser` — parametr `extra` mergowany bezpośrednio do JSON payload; kolizja kluczy z `title`/`body`/`orderId` jest cichym nadpisaniem — używaj tylko unikalnych kluczy (`type`, `reminderId`)
- SW nie ma dostępu do JWT — akcje snooze/dismiss delegowane przez `postMessage` do okna aplikacji (App.jsx) które ma token w sessionStorage

---

## 2026-06-30 — feat(ui): taskListSlug w NodeInfoTab — auto-slugify + walidacja unikalności (Etap 8) (v2026.06.30.627)

### architektura / API
- dodano `back-endpoint` `GET /process-tree/slug-check?slug=&excludeNodeId=` — sprawdza czy slug jest wolny (excludeNodeId dla edycji własnego sluga)
- rozszerzono `back-dto` `UpdateNodeDto` o `taskListSlug?: string | null`
- rozszerzono `back-funkcja` `getNodeInfo` select o `taskListSlug`
- dodano sekcję "Integracja zadań (MS To Do)" w `NodeInfoTab` — input auto-slugify + debounce 400ms + status wolny/zajęty/sprawdzam

### wytyczne
- `ui-input` `taskListSlug` — wartość zawsze auto-slugified (lowercase, hyphens, strip diacritics); przesyłana jako `null` gdy puste (a nie empty string) przez `|| null` w PATCH body

---

## 2026-06-30 — feat(ui): TaskReminderToast + endpointy alertów (Etap 7) (v2026.06.30.626)

### architektura / API
- dodano `back-endpoint` `GET /my-tasks/reminders/due` — alerty z `remindAt <= now` i `sentAt=null` dla usera
- dodano `back-endpoint` `PATCH /my-tasks/reminders/:id` — action: dismiss (sentAt=now) lub snooze (nowy remindAt, snoozedFrom=stary)
- dodano `ui-modal` `TaskReminderToast` (`apps/frontend/src/components/shared/TaskReminderToast.jsx`) — toast po lewej pod ikoną kalendarza; snooze 10/30/60 min lub dismiss
- dodano `ui-stan` `dashboard-due-reminders` w `DashboardPage` — polling co 60s, usuwanie po dismiss

### wytyczne
- `back-endpoint` `GET /my-tasks/reminders/due` — filtr: `userTask.status=OPEN`, `deletedAt=null`; nie zwraca przypomnień dla usuniętych zadań
- `ui-modal` `TaskReminderToast` — wyświetla tylko pierwsze przypomnienie z listy; reszta sygnalizowana licznikiem (+N); użytkownik rozpatruje po kolei

---

## 2026-06-30 — feat(ui): MyTasksModal — modal zadań osobistych kliknięciem kalendarza (Etap 6) (v2026.06.30.625)

### architektura / API
- dodano `ui-modal` `MyTasksModal` (`apps/frontend/src/components/shared/MyTasksModal.jsx`) — szkło-morfizm, karty zadań OPEN sortowane plannedEnd ASC, oznaczanie jako DONE jednym kliknięciem
- dodano `ui-stan` `dashboard-my-tasks-open` w `DashboardPage` — otwiera modal kliknięciem kontenera kalendarza (lewy górny róg headera)

### wytyczne
- `ui-modal` `MyTasksModal` — backdrop kliknięcie zamyka modal; kliknięcie na kartę zadania nie zamyka
- `ui-modal` `MyTasksModal` — fetch `GET /my-tasks` przy każdym otwarciu modalu; brak cache — zawsze świeże dane

---

## 2026-06-30 — feat(tasks): cron sync + logika sync dwukierunkowa (Etap 4+5) (v2026.06.30.624)

### architektura / API
- dodano `back-modul` `UserTasksModule` (`apps/backend/src/user-tasks/`) — CRUD zadań osobistych + logika sync
- dodano `back-serwis` `UserTasksService` — listForUser (OPEN, sorted plannedEnd ASC), create, update, softDelete, cleanupTrash
- dodano `back-serwis` `TaskSyncService` — syncSingleUser (delta per-lista jako JSON w deltaLink), processDeltaTasks, resolveNodeId (hashtag > slugified listName), pushTaskToGraph (best-effort)
- dodano `back-endpoint` `GET /my-tasks` — lista OPEN zadań usera (sortowane plannedEnd ASC, null na końcu)
- dodano `back-endpoint` `POST /my-tasks` — utwórz zadanie (source=IGNITE)
- dodano `back-endpoint` `PATCH /my-tasks/:id` — edytuj zadanie
- dodano `back-endpoint` `DELETE /my-tasks/:id` — soft delete
- dodano `back-modul` `NotificationCronModule` — 3 cron-joby: `*/5 * * * *` sync MS To Do, co minutę dispatch reminder push, `0 3 * * *` czyść kosz

### wytyczne
- `back-serwis` `TaskSyncService.resolveNodeId` — hashtag `#slug` w tytule zadania wygrywa nad slugified nazwą listy; diacrityki normalizowane przez NFD + strip combining marks
- `back-serwis` `TaskSyncService.pushTaskToGraph` — best-effort (błąd logowany jako `warn`, nie przerywa sync)
- `back-serwis` `MsTodoSyncState.deltaLink` — przechowuje JSON `{ listId: deltaLink }` dla inkrementalnego delta per-lista; nie jest to jeden globalny deltaLink
- `back-serwis` `NotificationCronService.syncRunning` — mutex-flaga blokuje równoległe uruchomienie sync jeśli poprzedni cron jeszcze trwa

---

## 2026-06-30 — feat(ms-todo): MS Graph / To Do service — MsTodoModule, needsReauth, Tasks.ReadWrite scope (v2026.06.30.623)

### schema.prisma
- dodano pole `schema-pole` `UserMsToken.needsReauth Boolean @default(false)` — flaga wymuszająca reauth po dodaniu scope `Tasks.ReadWrite`; istniejące tokeny migracja ustawia na `true`

### architektura / API
- dodano `back-modul` `MsTodoModule` (`apps/backend/src/ms-todo/`) — wrappery Graph API: `fetchLists`, `fetchTasksDelta`, `createTask`, `updateTask`, `deleteTask`; importuje `OneDriveModule` dla `getValidToken`
- dodano `back-endpoint` `GET /ms-todo/status` — { connected, needsReauth, lastSyncAt, lastSyncError }
- dodano `back-endpoint` `GET /ms-todo/lists` — lista list MS To Do (debug / mapowanie slugów)
- dodano `back-endpoint` `DELETE /ms-todo/disconnect` — usuwa UserMsToken + MsTodoSyncState
- dodano `back-endpoint` `POST /ms-todo/resync` — placeholder, właściwa logika w Etap 5
- rozszerzono `back-stala` `SCOPES` w `OneDriveService` o `Tasks.ReadWrite`

### wytyczne
- `back-serwis` `MsTodoService.handleGraphError` — 401/403 z Graph API → `needsReauth=true` + `UnauthorizedException`; nie rzucaj surowego błędu axios na zewnątrz
- `schema-pole` `UserMsToken.needsReauth` — czyszczone przez `clearNeedsReauth(userId)` po pomyślnym OAuth callback; produkcja: wywołaj w `OneDriveService.handleCallback` po upsert tokenu

---

## 2026-06-30 — feat(tasks): schema zadań osobistych — UserTask, TaskReminder, MsTodoSyncState, taskListSlug (v2026.06.30.622)

### schema.prisma
- dodano model `UserTask` — zadanie osobiste usera (sync MS To Do); pola: `userId`, `nodeId?`, `title`, `status` (OPEN/DONE), `plannedStart?`, `plannedEnd?`, `msToDoId?` (unique), `msListId?`, `msListName?`, `msEtag?`, `msLastModified?`, `source` (IGNITE/MS_TODO), `deletedAt?` (soft delete)
- dodano model `TaskReminder` — alarm do zadania: `userTaskId` (FK cascade), `userId`, `remindAt`, `sentAt?`, `snoozedFrom?`
- dodano model `MsTodoSyncState` — stan sync per user: `deltaLink?`, `msTodoSyncStartedAt?`, `lastSyncAt?`, `lastSyncError?`
- dodano pole `schema-pole` `ProcessNode.taskListSlug String? @unique` — slug do auto-pinningu zadań z MS To Do
- dodano relacje `User.userTasks[]`, `User.msTodoSyncState?`

### wytyczne
- `schema-pole` `ProcessNode.taskListSlug` — globalnie unikalne (nullable = wiele NULLi OK); edycja per-węzeł w panelu węzła (Etap 8); auto-pinning: hashtag w tytule zadania `#slug` > nazwa listy MS To Do slugified
- `schema-pole` `UserTask.source` — wartości: `IGNITE` (utworzone w Ignite) lub `MS_TODO` (zaimportowane z Graph)
- `schema-model` `TaskReminder.userId` — denormalizowane pole (brak FK do `users`), tylko do szybkiego query crona bez joinów
- `schema-model` `UserTask.deletedAt` — soft delete; kosz 30 dni czyszczony przez cron (retencja z `SystemNotificationSettings.trashRetentionDays`)

---

## 2026-06-30 — feat(notifications): backend ustawień powiadomień — SystemNotificationSettings + moduł NestJS (v2026.06.30.621)

### schema.prisma
- dodano model `SystemNotificationSettings` — singleton (id="singleton") z polami: `schema-pole` `defaultReminderHour Int`, `snoozePresetsMinutes Json`, `trashRetentionDays Int`, `msTodoSyncIntervalMinutes Int`, `msTodoEnabled Boolean`, `webPushEnabled Boolean`

### architektura / API
- dodano `back-modul` `NotificationSettingsModule` (Global) z `back-serwis` `NotificationSettingsService` i `back-controller` `NotificationSettingsController`
- dodano `back-endpoint` `GET /notification-settings` — zwraca ustawienia + diagnostykę (vapidConfigured, msGraphConfigured, webPushSubscriptions, msConnectedUsers, pendingReminders)
- dodano `back-endpoint` `PATCH /notification-settings` — upsert ustawień
- dodano `back-endpoint` `POST /notification-settings/test-push` — wysyła Web Push do bieżącego admina przez PushService
- podpięto `ui-widok` `NotificationSettingsPage` do realnego API (zastąpiono placeholdery fetchSettings/handleSave/handleTestPush)

### słownik
- dodano `notif-settings-module` — GlobalModule NotificationSettings
- dodano `notif-settings-controller` — kontroler ADMIN GET/PATCH/POST test-push
- dodano `notif-settings-service` — serwis getOrCreate/get/update/getStats
- dodano `system-notification-settings` — model Prisma (singleton)
- dodano `notif-settings-fetch` — fetchSettings w NotificationSettingsPage (teraz GET /notification-settings)
- dodano `notif-settings-handle-save` — handleSave (teraz PATCH /notification-settings)
- dodano `notif-settings-handle-test-push` — handleTestPush (teraz POST /notification-settings/test-push)

### wytyczne
- `schema-model` `SystemNotificationSettings` — singleton id="singleton", wzorzec jak SmtpSettings i Company; `back-serwis` `NotificationSettingsService.getOrCreate()` tworzy wiersz przy pierwszym odczycie

---

## 2026-06-30 — feat(notifications): panel admin powiadomień (Web Push + MS To Do) — szkielet UI

### architektura / API
- dodano `ui-widok` `NotificationSettingsPage` (`/notifications`, admin-only) — globalne ustawienia powiadomień Ignite: status VAPID/Web Push, sync z Microsoft To Do (Samsung Reminder), domyślne ustawienia alarmów (godzina, retencja kosza, snooze presets), info o auto-pinningu po slug węzła. Szkielet UI bez backendu — diagnostyka czyta `GET /push/public-key`, zapis ustawień to placeholder do podłączenia w kolejnej iteracji
- dodano `ui-przycisk` `sidebar-notifications-button` — kafelek "Powiadomienia" w DynamicSidebar pod "Poczta SMTP", widoczny tylko dla admina
- dodano route `/notifications` w `App.jsx`

### słownik
- dodano `sidebar-notifications-button` — kafelek admin w sidebarze pod SMTP
- dodano `notification-settings-page` — panel admin powiadomień
- dodano `notification-settings-form` — stan formularza (defaultReminderHour, snoozePresetsMinutes, trashRetentionDays, msTodoSyncIntervalMinutes, msTodoEnabled, webPushEnabled)
- dodano `notification-settings-diagnostics` — stan read-only (vapidConfigured, webPushSubscriptions, msGraphConfigured, msConnectedUsers, pendingReminders)
- dodano `notification-status-row`, `notification-switch` — helpery UI

### wytyczne
- `ui-widok` `NotificationSettingsPage` — szkielet wyłącznie frontend, zapis ustawień jeszcze nie podłączony do backendu. Po akceptacji UI dorobimy `back-modul` `NotificationSettingsModule` z modelem `SystemNotificationSettings` (singleton, analogicznie do `SmtpSettings`) i endpointami `GET/PATCH /notification-settings` + ewentualnie `POST /notification-settings/test-push`
- `ui-widok` `NotificationSettingsPage` — sluggi węzłów (`ProcessNode.taskListSlug`) świadomie NIE są edytowalne z tego panelu — edycja per-węzeł w Zarządzaniu Drzewem; panel pokazuje tylko zasadę działania (auto-pinning po slugu listy MS To Do oraz `#slug` w tytule)

---

## 2026-06-25 — fix(productcard): availability persists + Wybierz odświeża pola

### schema.prisma
- dodano pole `availabilityString?` w modelu `MaterialRequirement` — dostępność wpisana w ProductCard zapisywana bezpośrednio na wymaganiu (niezależnie od propozycji)

### słownik
- dodano `mat-req-availability` — `MaterialRequirement.availability`, schema.prisma

### wytyczne
- `schema-pole` `MaterialRequirement.availability` — pole transient (czas dostawy), nie jest kopią z `Material`; zapisywane bezpośrednio na wymaganiu (a nie tylko na wybranej propozycji), żeby przetrwać brak zaznaczonej propozycji

---

## 2026-06-16 — feat(mail): konfiguracja SMTP w panelu + eksporty „wyślij mailem / pobierz" z podpowiedziami adresów

### schema.prisma
- dodano `schema-model` `SmtpSettings` (singleton `id="singleton"`, `@@map("smtp_settings")`) — konfiguracja serwera poczty wychodzącej z panelu admina. Pola `schema-pole`: `host`, `port` (Int? @default 587), `secure` (Bool), `username`, `password`, `fromEmail`, `fromName`, `replyTo`, `updatedAt`. Źródło prawdy dla wysyłki maili (fallback do env `SMTP_*`).

### architektura / API
- dodano `back-modul` `SmtpModule` (Global) + `back-serwis` `SmtpService` (transport nodemailer z DB, fallback env) + `back-controller` `SmtpController`:
  - `back-endpoint` `GET /smtp` (ADMIN) — zwraca ustawienia BEZ hasła (`hasPassword: bool`)
  - `back-endpoint` `PATCH /smtp` (ADMIN) — upsert; puste `password` zachowuje istniejące
  - `back-endpoint` `POST /smtp/test` (ADMIN) — wysyłka testowa
- aktywowano `back-modul` `MailModule` (wcześniej nieimportowany — martwy kod); `back-serwis` `MailService` wysyła przez `SmtpService` zamiast env `MailerModule`:
  - `back-endpoint` `POST /mail/send-export` (multipart, multer) — wysyła przesłany plik jako załącznik maila
  - `back-endpoint` `GET /mail/recipients/:nodeId` — zagregowane adresy: owner, uprawnieni (użytkownicy+zespoły), kontakt klienta (`OrderRequirements`), lokalizacja (`Site`), firma (`Company`), aktywny zespół
- dodano `back-modul` `PdfModule` + `back-serwis` `PdfService` (Puppeteer/Chromium) + `back-endpoint` `POST /pdf/render` — HTML→PDF tym samym silnikiem co druk przeglądarki

### zmiana układu eksportu PDF
- wszystkie eksporty (Oferta/Budżet/Wymagania/Pełny projekt/Materiały/Q&A/Excel/dokumenty) przechodzą przez `ui-modal` `ExportChoiceModal` — wybór „Pobierz na urządzenie / Wyślij mailem" + `ui-input` `RecipientInput` z podpowiedziami adresów. Raporty-wydruki HTML renderowane do PDF przez `POST /pdf/render` (identyczny plik dla pobrania i maila); generatory zwracają artefakt (`{blob}`/`{html}`) zamiast pobierać/drukować bezpośrednio.
- infra: Chromium (apk) dodany do `back-skrypt` `Dockerfile`/`Dockerfile.dev` backendu (+ `PUPPETEER_*` env); `mem_limit` backendu 512m→1g.

### wytyczne
- `schema-pole` `SmtpSettings.password` — write-only: `GET /smtp` nigdy nie zwraca hasła (tylko `hasPassword`), a puste pole przy `PATCH` zachowuje dotychczasowe.
- `back-serwis` `SmtpService.buildTransport` — jedyne źródło transportu maili w aplikacji; DB ma priorytet, env to fallback.
- `ui-funkcja` `resolveArtifact` (`exportMail.js`) — normalizuje wynik generatora eksportu: `{html}` renderuje na PDF przez backend (po `inlineImages`), `{blob}` zwraca wprost. Każdy nowy przycisk eksportu ma zwracać artefakt i przechodzić przez `ExportChoiceModal`, nie pobierać/drukować samodzielnie.
- `back-serwis` `PdfService.render` — świeża instancja Chromium na render (sporadyczne eksporty); NIE używać flagi `--single-process` (wywala `page.pdf()` → TargetCloseError). Puppeteer ładowany przez natywny dynamiczny `import()` (ESM-only; Node 18 na prod nie wspiera `require()` ESM → ERR_REQUIRE_ESM). Raporty HTML zależą od backendu (eksport tych raportów nie działa offline).

---

## 2026-06-15 — fix(wbs): jednostka węzła nie resetuje się sama przy edycji ilości / przeładowaniu

### architektura / API
- zmieniono `back-endpoint` `PATCH /wbs-nodes/:id/budget` (`back-serwis` `updateBudgetFields`) — z pełnego replace na **partial merge**: pola nieprzysłane przez callera (`unit`, `unitCost`, `margin`, `discount`, `unitPrice`, `comment`, `phase`, `budgetType`) są czytane z istniejącego wiersza zamiast zerowane/defaultowane. Usunięto `unit: data.unit || 'sztuki'`, które przy zapisie samej ilości resetowało jednostkę na 'sztuki'.

### wytyczne
- `back-serwis` `updateBudgetFields` — endpoint jest teraz odporny na zapisy częściowe: bez pól cenowych (np. sama `quantity`) zachowuje istniejące ceny i tylko przeskalowuje totale; pola cenowe przeliczane 1:1 jak wcześniej tylko gdy przysłane. Nie trzeba już wysyłać kompletu pól.
- `ui-funkcja` `refreshWbsNodes` — nie nadpisuje pola węzła, którego PATCH jest w toku (`pendingFieldSaves` Map<nodeId,Set<field>> rejestrowana w `updateNodeField`); zapobiega cofaniu świeżo wybranej jednostki przez focus/visibilitychange/expand-refresh ścigający się z zapisem.

---

## 2026-06-11 — fix(materials): forward availability/productUrl do propozycji; dedup katalogu z proposals

### architektura / API
- zmieniono `back-endpoint` `GET /materials` — usunięto propozycje z listy sugestii (tylko tabela `materials`); dodano dedup po `manufacturer|model`
- zmieniono `back-endpoint` `PATCH /material-requirements/:id` — gdy brak manufacturer+model: availability, productUrl, seller, priceNetto, dataSheetUrl, complianceUrl forward do wybranej propozycji i powiązanego materiału

---

## 2026-06-11 — fix(materials): Krok 7b — auto-upsert Material+Proposal przy wypełnieniu producent+model w ProductCard

### architektura / API
- zmieniono `back-endpoint` `PATCH /material-requirements/:id` — gdy dto zawiera `manufacturer` i `model`: auto-upsert `Material`, twórz/aktualizuj wybraną `ProductProposal` (isManual=true, isSelected=true), ustaw `materialRequirement.materialId`

### wytyczne
- `back-serwis` `MaterialRequirementsService.update()` — Krok 7b: warunek auto-upsert to `manufacturer && model` OBOJE niepuste; samo manufacturer bez model nie tworzy propozycji
- `ui-funkcja` `onBlur`/`onKeyDown` combo w `ProductCard` — przy Enter i blur wysyłamy WSZYSTKIE aktualnie wypełnione pola katalogowe razem (nie jedno po jednym), żeby backend widział pary manufacturer+model

---

## 2026-06-11 — feat(materials): nowy moduł MaterialsModule + aktualizacja frontendu (Kroki 6–8)

### architektura / API
- dodano `back-modul` `MaterialsModule` (`apps/backend/src/materials/`) — osobny moduł NestJS dla katalogu materiałów, niezależny od `MaterialRequirementsModule`
- dodano `back-endpoint` `GET /materials` — katalog + propozycje ręczne/AI (zastępuje `/material-requirements/all-materials`)
- dodano `back-endpoint` `GET /materials/database` — materiały z kartą katalogową
- dodano `back-endpoint` `POST /materials/from-datasheet` — upsert z karty katalogowej (zastępuje `/material-requirements/save-datasheet-items`)
- dodano endpointy CRUD `/materials`, `/materials/:id/stock`, `/materials/:id/proposals`
- `ui-funkcja` `fetchMaterialDb` (WbsMaterialsPanel) — zmieniono endpoint z `/material-requirements/all-materials` → `/materials` (Krok 7e)
- `ui-zakladka` `MaterialDatabaseTab` — zmieniono endpoint z `/material-requirements/database` → `/materials` i `/material-requirements/save-datasheet-items` → `/materials/from-datasheet` (Krok 8)

---

## 2026-06-11 — refactor(materials): fix TypeScript po migracji — serwisy backendowe (Krok 5)

### architektura / API
- `back-serwis` `MaterialRequirementsService`: przepisano `findAllWithOffers`, `findDatasheetItems`, `findAllDatasheetItems`, `findGlobalDatabase`, `findMaterialUsage`, `findAllMaterials`, `findAllByNode`, `createNewVersion` — usunięto referencje do skasowanych pól katalogowych; zapytania przełączone na tabelę `materials`
- `back-serwis` `VersioningService`: usunięto kopiowanie pól katalogowych przy klonowaniu `MaterialRequirement`; `materialId` zachowywane (FK do `Material`, nie self-ref)
- brak błędów `tsc --noEmit`, backend startuje na porcie 3000

---

## 2026-06-11 — refactor(materials): rozdzielenie material_requirements → materials + material_stock (Kroki 10 + 1-4)

### schema.prisma
- dodano model `schema-model` `Material` (`@@map("materials")`) — baza katalogowa zaakceptowanych produktów; `@@unique([manufacturer, model])` (dwa partial indeksy dla obsługi NULL model)
- dodano model `schema-model` `MaterialStock` (`@@map("material_stock")`) — stan magazynowy produktów; relacja N:1 do Material
- usunięto z `MaterialRequirement` pola katalogowe: `productName`, `manufacturer`, `model`, `stockStatus`, `dataSheetUrl/Name`, `complianceUrl/Name`, `seller`, `offerNumber`, `availability`, `productUrl`, `imageUrl`
- przemianowano `schema-pole` `MaterialRequirement.priceNetto` → `budgetedPriceNetto` — cena zabudżetowana do kalkulacji kosztów WBS (nie jest ceną referencyjną produktu)
- zmieniono `schema-pole` `MaterialRequirement.materialId` — FK ze samoreferencji (`material_requirements.id`) na `materials.id`
- usunięto relację `MaterialRequirement.requirements` (samoreferencja) i `MaterialRequirement.wbsAllocations`
- zmieniono `schema-relacja` `WbsNodeMaterial.material` — FK z `MaterialRequirement` → `Material`
- dodano w `ProcessNode` relacje zwrotne: `materialDataSheets Material[] @relation("MaterialDataSheet")` i `materialCompliances Material[] @relation("MaterialCompliance")`

### architektura / API
- `back-funkcja` `resolveUploadPath()` — helper w MaterialRequirementsService; obsługuje oba formaty ścieżek pliku: absolutna Docker (`/usr/src/app/uploads/...`) i relatywna (`{uuid}.pdf`)
- naprawiono `uploadFile()` i `uploadImage()` — zapisują teraz relatywną nazwę pliku (`fileName`) zamiast absolutnej ścieżki Docker (`filePath`)
- naprawiono `saveDatasheetItems()` — `dataSheetUrl = doc.storagePath` (relatywna) zamiast `path.join(UPLOADS_DIR, storagePath)` (absolutna)
- naprawiono `getDatasheetStream()`, `getComplianceStream()`, `getImageStream()` — używają `resolveUploadPath()` (obsługa legacy absolutnych ścieżek)
- naprawiono `isDatasheetFile()` w `MaterialDatabaseTab.jsx` — primary filter `documentCategory === 'datasheet'`, fallback na nazwę pliku
- SQL migracja dev (`test/migration-materials-refactor.sql`): CREATE TABLE materials/material_stock, INSERT 203 wierszy katalogowych, DROP kolumn katalogowych z material_requirements, RENAME priceNetto→budgetedPriceNetto, przepięcie FK w wbs_node_materials

### słownik
- dodano `Material` — nowy model bazy katalogowej produktów (przeniesiony z material_requirements)
- dodano `MaterialStock` — stan magazynowy na produkt
- dodano `resolveUploadPath` — helper obsługi ścieżek plików (legacy abs + nowa relatywna)
- zmieniono `MaterialRequirement.materialId` — teraz FK do `materials.id` (nie samoreferencja)
- zmieniono `MaterialRequirement.priceNetto` → `budgetedPriceNetto`
- usunięto z MaterialRequirement: `productName`, `manufacturer`, `model`, `stockStatus`, `dataSheetUrl`, `dataSheetName`, `complianceUrl`, `complianceName`, `seller`, `offerNumber`, `availability`, `productUrl`, `imageUrl`
- usunięto relacje: `MaterialRequirement.requirements`, `MaterialRequirement.wbsAllocations`

### wytyczne
- `schema-model` `Material.dataSheetUrl` — pole legacy na czas migracji; docelowo serwować przez `GET /documents/download/:dataSheetDocumentId`; `resolveUploadPath()` obsługuje oba formaty przy streamowaniu
- `schema-pole` `MaterialRequirement.budgetedPriceNetto` — cena zabudżetowana wymagania (niezależna od `Material.priceNetto`); to ją propagować do `WbsNode.unitCost` w logice kosztów WBS
- `schema-relacja` `WbsNodeMaterial.material` → `Material` — przy migracji usunięto 349 wierszy wbs_node_materials bez odpowiednika w materials (wymagania bez przypisanego produktu) i 11 duplikatów

## 2026-06-11 — fix(contacts) + feat(excel): usuwanie kontaktu po wyczyszczeniu, VAT/brutto w WBS3, kwota słownie

### architektura / API
- `ui-funkcja` `selectUserForContact` — naprawiono stale closure: `handleSave` wywoływana z jawnym `overrideContacts` zamiast przez timeout z zamkniętą closurą; `??` zamiast `||` przy phone/company (null z bazy nie nadpisuje już pustego pola)
- `ui-funkcja` `handleContactNameChange` — wyczyszczenie pola "Imię i Nazwisko" usuwa cały kontakt z listy i zapisuje
- zmiana układu eksportu Excel "Eksport tabel oferty" (WBS3 Szczegóły): 5 kolumn → 8; dodano F=VAT 23%, G=Wartość brutto, H=Kwota podatku VAT
- arkusz "Podsumowanie" w eksporcie tabel oferty: nowy wiersz "Kwota słownie (netto)" pod sumą

### słownik
- dodano `kwota-slownie` — helper konwertujący kwotę PLN na tekst słowny po polsku (do milionów, właściwa odmiana)

## 2026-06-09 — Eager versioning: wersja „pierwszy" od startu + migracja baseline→pierwszy

### architektura / API
- `back-serwis` `ProcessTreeService.create` — każde nowe zamówienie (ORDER) rodzi się z realną `ProjectVersion` o etykiecie `pierwszy` (aktywną); startowe węzły WBS i subtaski idą na jej `versionId`, nie na baseline `null`. Wcześniej dane startowe leżały na `versionId=null`, a UI pokazywał fantomową „pierwszy" (fallback `|| 'pierwszy'`) — utworzenie pierwszej wersji wyglądało jak ZMIANA NAZWY istniejącej zamiast dodania drugiej.
- `back-funkcja` `resolveVersionId` (`common/version.util.ts`) — nowy resolver: zapytania bez `versionId` rozwiązują się do AKTYWNEJ wersji węzła (fallback do `null` gdy brak aktywnej). Wpięty w `WbsNodesService` (getTree, getUnifiedTree, getNodeMap, saveTree, createNode), `MaterialRequirementsService` (findAllByNode, extractFromDocuments) i `SubtasksService` (findAllByNode, batchUpsert). Bez tego po migracji wywołania bez `versionId` czytałyby pusty baseline.
- `back-serwis` `VersioningService.createVersion` — klonowanie wydzielone do `cloneVersionData`; przy pierwszej wersji baseline jest materializowany jako „pierwszy" (siatka bezpieczeństwa dla zamówień sprzed eager).
- skrypt `apps/backend/prisma/migrate-baseline-to-first-version.js` — jednorazowa migracja: dla każdego ORDER bez wersji tworzy „pierwszy" i przepisuje `versionId: null → pierwszy` w `WbsNode`, `Subtask`, `BudgetLineItem`, `MaterialRequirement`. `OrderRequirements` POMINIĘTY (rekord globalny cross-version). Idempotentny, tryb `--dry`.

### słownik
- dodano `back-funkcja` `resolveVersionId`, `normalizeVersionId` (`common/version.util.ts`)
- dodano `back-funkcja` `cloneVersionData` (`ai/versioning.service.ts`)

### wytyczne
- `schema-pole` `*.versionId = null` ma TRZY role: (1) baseline treści (`WbsNode`/`Subtask`/`BudgetLineItem`/`MaterialRequirement`) — migrowalny do „pierwszy"; (2) rekord GLOBALNY cross-version w `OrderRequirements` (offerStatus, projectGoal, projectItems, clientContacts) — NIGDY nie migrować ani nie przepisywać; (3) auto-taski baseline chronione guardem w `batchUpsert`. Przepisując baseline pomijaj `OrderRequirements`.
- `back-funkcja` `resolveVersionId` — każdy NOWY czytnik/zapis danych wersjonowanych (WBS/budżet/materiały/subtaski) MUSI rozwiązywać brak `versionId` do aktywnej wersji przez ten util, nie twardo do `null`.

---

## 2026-06-09 — Scalanie duplikatów wymagań w koszyku (drag&drop liść→liść)

### architektura / API
- `ui-funkcja` `handleRequirementMerge` — nowy handler w `UnifiedWbsPanel`: przeciągnięcie nieprzypisanego liścia źródłowego na docelowy w koszyku scala wymagania techniczne (unikalne linie `technicalSpec`) do celu. Cel zachowuje nazwę i ilość, źródłowe `MaterialRequirement` jest usuwane (`DELETE /material-requirements/:id`). Ręczna, kontrolowana alternatywa dla automatycznej deduplikacji AI (która nie wykrywa parafraz tej samej pozycji). W koszyku dodano też rozwijany podgląd `technicalSpec` per chip (UI).

### słownik
- dodano `ui-funkcja` `handleRequirementMerge` — scalanie duplikatów wymagań w koszyku przez drag&drop.

### wytyczne
- `ui-funkcja` `handleRequirementMerge` — scala po liniach `technicalSpec` (split `\n`, dedup unikalnych); cel = chip, na który upuszczono (zachowuje nazwę i ilość), źródło usuwane. Ilości NIE są sumowane — ta sama pozycja opisana w kilku fragmentach nie ma być liczona wielokrotnie.

---

## 2026-06-09 — Fix: wymagania techniczne liścia WBS w ProductCard (powiązanie po tagu `req:`)

### architektura / API
- `ui-tabela` `WBSHybridTable` — mapa `matReqByWbsId` indeksuje wymagania także po `MaterialRequirement.id` (nie tylko po `wbsNodeId`). Węzeł-liść rozwiązuje swoje wymaganie NAJPIERW po tagu `req:<id>` (rzeczywiste powiązanie liść↔wymaganie), a dopiero potem fallback po `wbsNodeId`. Wcześniej `wbsNodeId` wymagania wskazywał gałąź-rodzica (cel dropa), nie liść — więc `ProductCard` liścia nie znajdował wymagania i pokazywał puste „Wymagania techniczne" mimo poprawnie zapisanego `technicalSpec` w bazie.
- Skutek: po „Wyciągnij z dokumentacji" + przeciągnięciu liścia na gałąź rozwinięcie `ProductCard` (sześciokąt w drzewie WBS oraz sekcja `wbsunified/materials`) pokazuje zapisany `technicalSpec`. Diagnoza potwierdzona danymi prod: 250/269 wymagań AI miało `technicalSpec`, a 233/253 (92%) miało `wbsNodeId = NULL`.

### słownik
- dodano `ui-stan` `matReqByWbsId` — mapa node→wymaganie w `WBSHybridTable` (klucz: `wbsNodeId` ORAZ `MaterialRequirement.id`).

### wytyczne
- `ui-tabela` `WBSHybridTable` — powiązanie węzła-liścia WBS z `MaterialRequirement` realizuje tag węzła `req:<id>`, a NIE skalarny `wbsNodeId` (ten wskazuje gałąź-rodzica = cel dropa). Każdy lookup wymagania dla liścia MUSI najpierw sprawdzić tag `req:`, potem dopiero fallback po `wbsNodeId`.

---

## 2026-06-09 — Typy pozycji ekstrakcji pobierane dynamicznie z drzewa WBS

### architektura / API
- `back-funkcja` `getWbsNodeTypes()` — nowa metoda w `MaterialRequirementsService` zwracająca distinct `type` z `wbs_nodes` (single source of truth). `extractFromDocuments` używa tej listy w prompcie AI oraz przy walidacji, zamiast hardcode `DEVICE|MATERIAL|CABLE|SOFTWARE|SERVICE`.
- `back-funkcja` `parseAndValidateItems` — sygnatura rozszerzona o `allowedTypes: string[]`; whitelist typów liczona dynamicznie, fallback `material`.
- `ui-funkcja` `wbsTypeFromAny(type)` — nowy normalizator w `wbsConstants` (legacy enum → typ WBS). Zastąpił hardcode `['MATERIAL','DEVICE']` / `typeMap` / lokalne mapy etykiet w `UnifiedWbsPanel`, `MaterialRequirementsPanel`, `WbsMaterialsPanel`, `WBSHybridTable`, `MaterialDatabaseTab`, `projectPdfExport`. Usunięto `WBS_TYPE_TO_REQ`. `MaterialRequirement.type` przechodzi na taksonomię WBS (`material/equipment/service/...`).
- Migracja danych: `test/migrate-req-types-to-wbs.sql` (~1088 wierszy: `DEVICE→equipment`, `CABLE→material`, `SOFTWARE→service`, reszta lowercase) — uruchamiać RAZEM z deployem nowego frontu.
- Skutek: dodanie nowego typu w WBS (`wbs_nodes.type` / `TYPE_OPTIONS`) automatycznie obejmuje import — bez edycji backendu. Wyekstrahowane pozycje mają odtąd typy WBS (np. `material`, `service`), nie stary enum.

### słownik
- dodano `back-funkcja` `getWbsNodeTypes` — distinct typy z drzewa WBS dla ekstrakcji.
- dodano `ui-funkcja` `wbsTypeFromAny` — normalizator legacy enum → typ WBS (`wbsConstants.js`).

### wytyczne
- `back-funkcja` `getWbsNodeTypes` — lista dozwolonych typów pozycji jest pochodną drzewa WBS (`wbs_nodes.type`); NIE wprowadzać równoległego hardcode typów w backendzie.
- `ui-funkcja` `wbsTypeFromAny` — JEDYNE źródło mapowania legacy→WBS we froncie; MUSI być spójne z backendem i `test/migrate-req-types-to-wbs.sql`. Etykiety PL pozostają w `wbsConstants.TYPE_LABELS`.

---

## 2026-05-25 — Wirtualizacja stron PDF w podglądzie dokumentacji

### architektura / API
- `ui-sekcja` `PdfPageWithHighlights` — wprowadzono lazy rendering pojedynczej strony PDF przez `IntersectionObserver` z buforem `rootMargin: 500px 0px`. Strona renderuje `<Page>` z `react-pdf` dopiero gdy jej wrapper zbliża się do viewportu; do tego momentu zajmuje miejsce w scrollu jako placeholder o proporcjach A4 (`width × 1.414`). Raz wyrenderowana strona pozostaje (`hasRendered=true`) — scroll w górę nie powoduje re-rendera canvasu.
- Skutek: otwarcie dokumentu 93-stronicowego skraca się z ~60s do <2s (pierwsze 2-3 strony widoczne od razu, reszta dorenderowuje się przy scrollu). Naprawia regresję w panelu `DocumentationSidebar` i `DocumentViewer` — obydwa konsumują ten sam komponent strony.

### słownik
- dodano `ui-sekcja` `PdfPageWithHighlights` — komponent strony PDF z warstwą highlightów (`apps/frontend/src/components/shared/PdfPageWithHighlights.jsx`).
- dodano `ui-stan` `hasRendered` — flaga sterująca lazy renderem `<Page>`, ustawiana przez `IntersectionObserver`.
- dodano `ui-stala` `placeholderHeight` — wysokość placeholdera A4 (`width × 1.414`) rezerwującego miejsce w scrollu zanim strona zostanie wyrenderowana.

### wytyczne
- `ui-sekcja` `PdfPageWithHighlights` — wrapper MUSI mieć explicit `width` i rezerwowaną `minHeight` (placeholder), inaczej wszystkie wrapery byłyby wysokości 0, `IntersectionObserver` odpaliłby się dla wszystkich stron jednocześnie i wirtualizacja przestałaby działać. Klasa Tailwinda `w-fit` jest tu zakazana.

---

## 2026-05-25 — Zakładka „Informacje o lokalizacji" w węzłach typ=order (pierwsza)

### architektura / API
- `back-serwis` `SiteService.findOne` — auto-create pustego rekordu `Site` rozszerzony z `type==='site'` na `type==='site' OR type==='order'`. Pozwala węzłom zamówień dzielić ten sam komponent edycyjny co lokalizacje.
- `ui-zakladka` `tab-site-info-order` w `DashboardPage` — nowa zakładka „Informacje o Lokalizacji" dla `activeNode.type === 'order'`, renderowana PRZED zakładką „Informacje o Zamówieniu" (pierwsza w kolejności). Współdzieli komponent `SiteInfoTab` z węzłami `type=site`.
- `setActiveTab('siteInfo')` ustawia nowy state — nie jest dodawany do `tabOrder` (zakładka jest fixed pre-reorderable, analogicznie do `requirements`).

### słownik
- dodano `ui-zakladka` `tab-site-info-order` — `apps/frontend/src/DashboardPage.jsx`, zakładka „Informacje o Lokalizacji" dla węzła `order`.

### wytyczne
- `back-serwis` `SiteService.findOne` — dodając nowy typ węzła który ma używać `Site` jako modelu danych, dodaj go do warunku `node.type === ...`. Inne typy dostają 404.
- `ui-zakladka` `tab-site-info-order` — pozycja „pierwsza" osiągana przez renderowanie buttona PRZED zakładką `requirements` w JSX; nie ma to wpływu na reorderable `tabOrder`.

---

## 2026-05-25 — Sidebar/System: zakładka „Firma" + singleton Company

### schema.prisma
- dodano `schema-model` `Company` (table `companies`) — singleton `id="singleton"`, pola 1:1 z `Site` (`name`, `number`, `additionalDesc`, `addressStreet/City/ZipCode/Country/Latitude/Longitude`, `customData`, `contactEmail/FirstName/LastName/Phone`) bez pól specyficznych dla lokalizacji terenowej (`structureType`, `accessDesc`, `drivingDesc`, `shelterType`, `greenfield`) i bez relacji do `ProcessNode`.

### architektura / API
- `back-endpoint` `GET/PATCH /company` — singleton dla wszystkich userów; GET auto-tworzy pusty wiersz jeśli brak (`CompanyService.get`).
- `back-serwis` `CompanyService` w `apps/backend/src/company/` — `get()` + `update()` operują wyłącznie na rekordzie o id `singleton`.
- `CompanyModule` zarejestrowany w `app.module.ts`.
- `ui-widok` `FirmaPage` (`/firma`) — formularz mirror `SiteInfoTab` (sekcje: Podstawowe Informacje, Adres, Osoba Kontaktowa, współrzędne Lat/Long), bez `nodeId` — pobiera dane z `/company`.
- `ui-przycisk` „Firma" w sekcji System w `DynamicSidebar` — nawigacja do `/firma`.

### słownik
- dodano `schema-model` `Company` + pola (patrz SLOWNIK „Moduł Company").
- dodano `back-stala` `SINGLETON_ID`, `back-funkcja` `CompanyService.get` / `CompanyService.update`, `back-endpoint` `GET/PATCH /company`.
- dodano `ui-widok` `FirmaPage`, `ui-przycisk` `sidebar-firma-button`.

### wytyczne
- `schema-model` `Company` — JEDEN wiersz w bazie. NIE twórz pluralnych endpointów (lista/CRUD); singleton zachowuje semantykę „moja firma → wyliczenia globalne".
- `back-funkcja` `CompanyService.get` — auto-create przy pierwszym GET; front nie obsługuje 404.
- Wyliczenia bazujące na danych firmy podpinaj przez fetch `/company` (np. domyślny adres źródłowy do kalkulacji kilometrów paliwa).

---

## 2026-05-25 — Auto-podzadania w gałęzi „Zarządzanie projektem"

### architektura / API
- `back-serwis` `ProcessTreeService.create` — gałąź `Zarządzanie projektem` tworzona dla każdego nowego zlecenia (ORDER) ma teraz trzy liście zamiast jednego: `Zarządzanie projektem` (`type=work`, `unit=pakiet`), `Wizja lokalna` (`type=work`, `unit=dni`, `quantity=1`), `Paliwo` (`type=fuel`, `unit=kilometry`, `unitCost=0.7`, bez ilości).
- liść `Zarządzanie` przemianowany na `Zarządzanie projektem` (mgmtLeaf) — `sortOrder=0`; `Wizja lokalna` — `sortOrder=1`; `Paliwo` — `sortOrder=2`. Wszystkie trzy są pod tym samym `parentId = mgmtBranch.id` i odzwierciedlone w polu `OrderRequirements.wbsTree` (JSON children).

### wytyczne
- `back-serwis` `ProcessTreeService.create` — domyślny komplet liści gałęzi `Zarządzanie projektem` definiowany jest WYŁĄCZNIE w transakcji `create` (zarówno DB jak i JSON wbsTree). Zmiana zestawu wymaga synchronicznej edycji obu list, inaczej panel struktury rozjedzie się z DB.

---

## 2026-05-25 — WBSHybrid: nowy projekt → auto-gałąź „Gwarancja 24m"

### architektura / API
- `ui-funkcja` `handleAddTopLevel` w `WBSHybridTable.jsx` — każdy nowo dodany przedmiot projektu (top-level w drzewie WBS) dostaje od razu gałąź `Gwarancja 24m` (`type=group`) z dwoma liśćmi: `Wizyta gwarancyjna` (`type=work`, `unit=dni`, `quantity=2`) oraz `Paliwo` (`type=fuel`, `unit=kilometry`, `unitCost=0.7`, bez ilości).
- nowa funkcja pomocnicza `buildDefaultWarrantyBranch` buduje to poddrzewo z `mkNode` — pojedyncze źródło prawdy.

### słownik
- dodano `ui-funkcja` `buildDefaultWarrantyBranch` — buduje domyślną gałąź gwarancyjną dla nowego przedmiotu projektu w WBSHybridTable, plik `apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx`.

### wytyczne
- `ui-tabela` `WBSHybridTable` — każdy nowy przedmiot projektu MUSI mieć preinstalowaną gałąź `Gwarancja 24m` z podgałęziami `Wizyta gwarancyjna` (2 dni) i `Paliwo` (bez ilości). Zmiana defaultów wymaga edycji `buildDefaultWarrantyBranch`.

---

## 2026-05-25 — Drag & drop węzłów w DynamicSidebar (wariant A: into)

### architektura / API
- wykorzystano istniejący `back-endpoint` `PATCH /process-tree/:id/move` (`MoveNodeDto { newParentId }`) do przenoszenia węzłów drzewa z poziomu sidebara — bez zmian backendu
- dodano w `DynamicSidebar` obsługę natywnego HTML5 drag&drop: każdy węzeł (area/field/order/site) można przeciągnąć i upuścić na dowolny inny węzeł → staje się jego dzieckiem
- po udanym move wywoływany jest `onReloadTree` (= `fetchTree` z `MainLayout`) — drzewo się odświeża

### słownik
- dodano `ui-stan` `sidebar-drag-id` — id aktualnie przeciąganego węzła
- dodano `ui-stan` `sidebar-drag-over-id` — id węzła pod kursorem (cel dropu)
- dodano `ui-funkcja` `handle-sidebar-move` — wywołuje PATCH /process-tree/:id/move

### wytyczne
- `ui-sekcja` `DynamicSidebar` — drag&drop dostępny TYLKO dla ADMIN/MANAGER (warunek `canManageTree`); pozostali użytkownicy mają `draggable={false}` i bez handlerów
- `back-endpoint` `PATCH /process-tree/:id/move` — walidacje cyklu (self / descendant via closure table) są po stronie backendu; frontend tylko blokuje drop na samego siebie i pokazuje `alert()` przy błędzie z API
- kolejność rodzeństwa w sidebarze NIE jest sterowana drag&dropem — `ProcessNode` nie ma pola `sortOrder`. D&D zmienia tylko relację parent-child

---

## 2026-05-22 — Eksport budżetu: Podsumowanie per typ + Cash flow per liść kotwiczący

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` arkusz „Podsumowanie" — sekcja „Podsumowanie per typ" agreguje koszty per typ bez rozróżniania jednostek (kolumny: Typ, Koszt, Przychód, Zysk, Marża %); zlikwidowane kolumny Jednostka i Ilość.
- `ui-funkcja` `handleExportBudgetExcel` arkusz „Cash flow" — sekcja A (oś czasu) pivot per właściciel × miesiąc z miesiącami w kolumnach + ew. „Bez harmonogramu". Sekcja B przebudowana: jeden wiersz per liść kotwiczący (zadanie pracy/usługi z datą Gantta) z zagregowanymi kosztami osobowymi i materiałowymi dziedziczącymi datę z tego liścia; rozbite kolumny Koszt osobowy / Koszt materiałowy / Razem; pozycje bez kotwicy doklejone z czerwonym tłem.
- `back-funkcja` `WbsNodesService.flattenForInsert` — przenosi `unitCost` z drzewa do bazy przy TWORZENIU nowego węzła (`create: row`); aktualizacja istniejących węzłów dalej nie rusza pól budżetowych. Pozwala auto-liściowi Paliwo z `ensureFuelLeaf` zachować 0,70 przy pierwszym zapisie.
- Auto-tworzone liście (`Paliwo` z `ensureFuelLeaf`, `Zarządzanie` z `ProcessTreeService.create`) dostają komentarz „utworzony automatycznie" dla łatwej identyfikacji.

### wytyczne
- `appendBudgetSheet` kolumna „Podgałąź" — gdy węzeł nie ma gałęzi pośredniej (siedzi pod przedmiotem), powtarzaj nazwę samego węzła zamiast pustego pola.

---

## 2026-05-22 — Auto-węzły WBS: liść Paliwo + gałąź Zarządzanie projektem

### architektura / API
- `back-serwis` `ProcessTreeService.create` — przy tworzeniu zlecenia (type=ORDER) tworzy dodatkowo gałąź `Zarządzanie projektem` z liściem `Zarządzanie` (typ work, jednostka pakiet, właściciel = użytkownik Michał Ranik), analogicznie do gałęzi `PYTANIA OGÓLNE`
- `ui-funkcja` `ensureFuelLeaf` w `WBSHybridTable` — zmiana typu węzła na `work` automatycznie dodaje pod-liść `Paliwo` (typ fuel, jednostka kilometry, koszt 0,70); pomija gdy liść Paliwo już istnieje

### słownik
- dodano `ensureFuelLeaf` — auto-dodawanie liścia Paliwo do gałęzi typ=praca, plik `WBSHybridTable.jsx`

### wytyczne
- `ui-wiersz` typ=`work` w `WBSHybridTable` — gałąź pracy zawsze ma liść Paliwo; deduplikacja po `type === 'fuel'`

---

## 2026-05-22 — Arkusz Harmonogram (Gantt) w eksporcie oferty

### architektura / API
- wyodrębniono `ui-funkcja` `appendGanttSheet(workbook)` — wspólna logika budowania arkusza „Harmonogram" + „Dni_wolne" z siatką Gantta
- `handleExportGanttExcel` korzysta teraz z `appendGanttSheet` zamiast inline'owego kodu
- `handleExportOfertaWbsExcel` dokłada arkusz „Harmonogram" — eksport oferty zawiera teraz pełny Gantt

### słownik
- dodano `appendGanttSheet` — buduje arkusz Gantta w przekazanym workbooku, współdzielony przez eksport harmonogramu i oferty

---

## 2026-05-22 — Eksport budżetu: układ kolumn arkusza „Budżet"

### architektura / API
- `ui-funkcja` `appendBudgetSheet` — w arkuszu „Budżet" przeniesiono kolumny „Ilość" i „Jednostka" przed „Koszt jednostkowy". Przed „Cena ofertowa" dodano kolumnę „Jednostkowa cena ofertowa" = koszt jednostkowy × narzut × (1 − rabat); brak narzutu ⇒ 0 (spójnie z „Cena ofertowa"). Litery kolumn w formułach Excela (`totalCost`, `unitOfferPrice`, `offerPrice`, `SUBTOTAL`) wyznaczane dynamicznie przez `budgetColLetter` — odporne na zmianę układu kolumn.

---

## 2026-05-22 — Eksport Gantta do Excel: kolumna gałęzi depth=0

### architektura / API
- `ui-funkcja` `handleExportGanttExcel` — w arkuszu „Harmonogram" dodano kolumnę „Gałąź (przedmiot)" (depth=0) jako pierwszą kolumnę (A), przed „Zadanie". Wartość = nazwa najwyższego przodka węzła (bez `parentId`), wyznaczana przez `depth0BranchName`. Pozwala filtrować zadania tej samej gałęzi przez autofiltr. Litery kolumn dat/dni (`COL_START`/`COL_END`/`COL_DAYS`) wyznaczane dynamicznie — formuły NETWORKDAYS/SUBTOTAL odporne na zmianę układu kolumn.

### wytyczne
- `ui-funkcja` `handleExportGanttExcel` — formuły Excela odwołujące się do kolumn bazowych muszą używać liter z `sheet.getColumn(key).letter`, nigdy literałów `B`/`C`/`D` — dodanie kolumny bazowej je przesuwa.

---

## 2026-05-22 — Eksport budżetu: arkusz „Cash flow"

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` — nowy arkusz „Cash flow": płatności rozłożone w czasie wg harmonogramu Gantta. Data płatności pozycji = ostatni dzień zadania + 1 dzień + 30 dni terminu (= +31 dni kalendarzowych). Materiały bez własnego paska Gantta dziedziczą datę zakończenia najbliższego zadania-przodka typu praca/usługa. Arkusz ma trzy sekcje: oś czasu (agregacja miesięczna — koszty materiałowe / osobowe / razem / skumulowane), listę pozycji źródłowych oraz sekcję „Kontrola spójności" (koszt całkowity budżetu rozbity na część rozłożoną w czasie i część poza osią czasu). Źródłem pozycji jest ten sam zbiór wierszy co arkusz „Budżet" (`appendBudgetSheet`) — komplet liści zagwarantowany, gałęzie `group` pomijane. Kwoty = koszt netto (`totalCost`). Pozycje bez powiązanego zadania w harmonogramie trafiają do wiersza „(brak daty w harmonogramie)" i są wyróżnione czerwonym tłem + wierszem ostrzegawczym.
- `ui-funkcja` `getExcelData` (`GanttSection.jsx`) — wiersze danych eksportu Gantta zawierają teraz pole `id` (id węzła WBS), by umożliwić powiązanie zadań z kosztami budżetu.

---

## 2026-05-22 — Eksport budżetu: agregacja per osoba odpowiedzialna

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` — w arkuszu „Podsumowanie" usunięto szczegółową tabelę „Podział liści — materiały i sprzęt wg osób" (blok per osoba z wierszami liści). Zastąpiona zagregowaną tabelą „Podsumowanie per osoba odpowiedzialna": jeden wiersz na właściciela (Koszt / Cena ofertowa / Zysk / Marża %), liczone po wszystkich gałęziach budżetu. Wiersze bez właściciela trafiają do wiersza „(puste)".

---

## 2026-05-22 — Eksport oferty WBS: arkusz „Gałęzie grupujące"

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — nowy arkusz „Gałęzie grupujące": dla każdego węzła `type='group'` suma cen ofertowych całego poddrzewa (kolumny Gałąź grupująca / Ścieżka / Cena ofertowa). Wiersz Razem sumuje tylko gałęzie najwyższego poziomu, by nie liczyć podwójnie gałęzi zagnieżdżonych.

---

## 2026-05-22 — Walidacja cen przed eksportem oferty/budżetu + spójna logika sum

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` oraz `ui-funkcja` `buildWbsHtmlTable` (`wbsPdfExport.js`) — gałęzie grupujące (`type='group'`) wykluczone z sum cen ofertowych przez `localPriceOf` (zwraca 0 dla `group`), spójnie z `appendBudgetSheet`. Usuwa rozbieżność budżet vs oferta (gałąź grupująca z własnym narzutem zawyżała sumę oferty).
- `ui-funkcja` `buildWbsHtmlTable` — formuła ceny ofertowej wyrównana z eksportem Excel: brak narzutu ⇒ cena 0 (wcześniej błędnie zwracała koszt).
- `ui-funkcja` `handleExportPDF` — eksport sekcji `oferta` / `budget` / `all` blokowany, gdy jakakolwiek pozycja liściowa ma zerowy koszt jednostkowy lub zerowy narzut.
- `ui-funkcja` `validateBudgetPricing` — nowa, wspólna walidacja pozycji liściowych (koszt jedn. > 0, narzut > 0); używana przez `appendBudgetSheet` i `handleExportPDF`.

### słownik
- dodano `validate-budget-pricing` — walidacja cen pozycji liściowych przed eksportem, `UnifiedWbsPanel.jsx`

### wytyczne
- `ui-funkcja` `validateBudgetPricing` — każdy eksport zawierający ceny (oferta, budżet — Excel i PDF) musi przez nią przejść; pozycja z ceną 0 lub bez narzutu blokuje eksport.
- `schema-pole` `WbsNode.type='group'` — gałęzie grupujące nigdy nie wnoszą własnej ceny do sum eksportowych; ich wartość to suma dzieci.

---

## 2026-05-22 — Eksport budżetu: arkusz „Drzewo WBS" + odkryty arkusz Dni_wolne

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` — nowy arkusz „Drzewo WBS": pełny zrzut hierarchii WBS (wszystkie węzły, wcięcie wg poziomu) z kolumnami Koszt jednostkowy / Koszt całkowity / Cena ofertowa / Zysk; gałęzie mają koszt i cenę zrolowane z dzieci przez `buildWbsTreeDump`, liście biorą `WbsNode.totalCost`/`totalPrice`.
- `ui-funkcja` `handleExportGanttExcel` — arkusz `Dni_wolne` (lista świąt dla `NETWORKDAYS`) zmieniony z `veryHidden` na widoczny.
- `ui-funkcja` `appendBudgetSheet` — kolumna C „Podgałąź" w arkuszu „Budżet" pokazuje pełną ścieżkę gałęzi pośrednich (przodkowie bez depth=0 i bez samego węzła, złączeni „ › ") zamiast tylko bezpośredniego rodzica.

### słownik
- dodano `build-wbs-tree-dump` — buduje zrzut drzewa WBS z kosztami zrolowanymi na gałęziach, `UnifiedWbsPanel.jsx`

---

## 2026-05-22 — Model dat domkniętych w Gancie (koniec = ostatni dzień zadania)

### architektura / API
- `ui-sekcja` `GanttSection` — daty zadań traktowane jako domknięte: kolumna „Do" w tabeli pokazuje i przyjmuje OSTATNI dzień zadania (wcześniej dzień po). Konwersja przez `inclusiveEnd` przy wyświetlaniu i `+1 dzień` przy zapisie w `applyDateChange`. Wewnętrzny model i baza bez zmian.
- `ui-funkcja` `handleExportGanttExcel` / `getExcelData` — eksport Excel zgodny z modelem domkniętym: „Data do" = ostatni dzień zadania (`task.end − 1`), kolumna D = `NETWORKDAYS(B,C)` / `C-B+1` (obie daty włączne).

### wytyczne
- `schema-pole` `WbsNode.ganttEnd` — w bazie oraz w tablicy `tasks` przekazywanej do biblioteki Gantta pozostaje datą WYKLUCZAJĄCĄ (dzień po ostatnim dniu zadania). Domknięcie („koniec = ostatni dzień") to wyłącznie warstwa prezentacji/edycji — konwertuj `inclusiveEnd` / `+1` na granicy UI, nie zmieniaj modelu wewnętrznego.

---

## 2026-05-22 — Eksport Excel harmonogramu: siatka timeline z kolorowanymi komórkami

### architektura / API
- `ui-funkcja` `handleExportGanttExcel` — eksport arkusza „Harmonogram" dostał po prawej siatkę timeline: kolumny grupowane wg aktualnego widoku Gantta (dzień/tydzień/miesiąc). Komórki kolorowane jak na wykresie — niebieski `#1d4ed8` = dzień roboczy zadania, szary = weekend/święto, zielony/czerwony nagłówek = marker startu/końca projektu. Dodano też kolumnę „Komentarz" (do edycji w pliku); kolumny bazowe zamrożone (`xSplit`).
- `ui-funkcja` `buildExcelTimeline` — nowy helper modułowy w `GanttSection.jsx`: buduje macierz dzień-po-dniu (uwzględnia `branchWorkOnHolidays`) i grupuje dni w kolumny wg `viewMode`; zwracany przez `getExcelData` w polu `timeline`.
- `ui-funkcja` `handleExportGanttExcel` — kolumna D „Dni robocze" jest formułą Excela liczoną z dat (`NETWORKDAYS` / `C-B`); święta trafiają do ukrytego arkusza `Dni_wolne`.

### słownik
- dodano `build-excel-timeline` — helper budujący siatkę timeline do eksportu Excel, `GanttSection.jsx`

### wytyczne
- `ui-funkcja` `getExcelData` — pole `timeline` w zwracanych danych zależy od aktualnego `viewMode` Gantta; eksport Excel odwzorowuje rozdzielczość kolumn z widoku w aplikacji.

---

## 2026-05-21 — Gantt: zamrożony nagłówek i tabela, rozciągalne paski, przyklejony suwak

### architektura / API
- `ui-sekcja` `GanttSection` — tabela zadań zamrożona przy przewijaniu poziomym (timeline `_CZjuD` jest własnym kontenerem przewijania), nagłówek dat zamrożony u góry przy przewijaniu pionowym (sticky-klon nakładany na widok), własny poziomy suwak przyklejony do dołu widoku; wbudowany suwak gantt-task-react (`_2k9Ys`) ukryty.

### wytyczne
- `ui-funkcja` `buildTasksFromTree` — węzeł renderuje się jako pasek (zadanie) gdy jego typ to praca/usługa, NIEZALEŻNIE od tego czy ma dzieci; tylko węzeł innego typu z dziećmi (np. `group`) jest czysto grupującą gałęzią bez paska. Decyduje typ węzła, nie obecność dzieci.
- `ui-funkcja` `buildTasksFromTree` — praca/usługa z jednostką inną niż `dni` startuje jako pasek 1-dniowy, rozciągalny; resize takiego paska zapisuje wyłącznie `schema-pole` `WbsNode.ganttStart`/`ganttEnd` i NIE zmienia `WbsNode.quantity` ani `WbsNode.unit` (blokuje to flaga `_canUpdateDuration = isWorkType && isDayUnit`).
- `ui-funkcja` `nodeDurationDays` — praca z jednostką `dni` i quantity>0 dostaje pasek o długości = quantity dni roboczych; typy pakiet/komplet używają quantity jako dni (min 1).
- `ui-funkcja` `exportPdf` / `ui-funkcja` `getGanttHtml` — nakładki widoku Gantta (`.ignite-gantt-sticky-header`, `.ignite-gantt-hscroll`) muszą być usuwane z klonu DOM przed serializacją, inaczej trafią do eksportu PDF/HTML.

---

## 2026-05-21 — usunięcie martwego eksportu „Eksport oferty" (handleExportOfertaExcel)

### architektura / API
- `ui-funkcja` `handleExportOfertaExcel` — usunięta: funkcja eksportu oferty do Excel (arkusze Oferta + Materiały) była martwym kodem od momentu usunięcia przycisku „Eksport oferty" z sekcji Budżet; zastąpiona przez `handleExportOfertaWbsExcel`.

### słownik
- usunięto `handle-export-oferta-excel` — `ui-funkcja` `handleExportOfertaExcel` w `UnifiedWbsPanel.jsx`

---

## 2026-05-21 — analiza projektu do Excel: tabela liści wg osób w arkuszu Podsumowanie

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` — etykieta przycisku zmieniona z „Eksport budżetu do Excel" na „Analiza projektu do Excel".
- `ui-funkcja` `handleExportBudgetExcel` — arkusz „Podsumowanie" pod tabelą „Podsumowanie per typ" zyskuje sekcję „Podział liści — materiały i sprzęt wg osób": pogrupowane po polu `schema-pole` `WbsNode.owner`, dla każdej osoby osobne bloki Materiały i Sprzęt (liście typu `material`/`equipment` bez podgałęzi) z kolumnami Podgałąź / Nazwa / Ilość / Jednostka / Koszt całościowy / Cena ofertowa / Zysk, wierszem podsumy bloku oraz zbiorczym wierszem „Razem osoba" (koszt, cena ofertowa, zysk = cena − koszt).

---

## 2026-05-21 — kolumna Podgałąź (ścieżka pośrednia) w arkuszu Materiały

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — arkusz „Materiały": kolumna C („Pełna ścieżka WBS" → „Podgałąź") zawiera ścieżkę gałęzi pośrednich bez przedmiotu (depth=0) i bez własnego segmentu wiersza (`segmenty.slice(1,-1)`); umożliwia filtrowanie po dowolnym poziomie gałęzi.

---

## 2026-05-21 — kolumna Typ w arkuszach WBS1/2/3 eksportu oferty

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — arkusze WBS1/WBS2/WBS3 mają nową kolumnę „Typ" (Materiał, Praca, Grupujący…) wyprowadzoną z typu węzła reprezentowanego przez wiersz (d1/d2/d3); kolumna „Cena ofertowa" przesunięta o jedną pozycję, `SUBTOTAL`/`autoFilter` zaktualizowane.

---

## 2026-05-21 — przywrócenie zapisu dat Gantta do bazy

### architektura / API
- `ui-funkcja` `handleGanttDateChange` (UnifiedWbsPanel) — przywrócony zapis `ganttStart`/`ganttEnd` przez `PATCH /wbs-nodes/{id}` przy każdym drag/resize/datepicker; wiring (`onGanttDateChange`) zgubiony przy wcześniejszym merge'u, przez co rozszerzenie paska wracało do poprzedniej wartości. Backend (schema + `wbs-nodes.service`) cały czas obsługiwał te pola.

### słownik
- dodano `ui-funkcja` `handleGanttDateChange` — zapis dat paska Gantta do bazy, `UnifiedWbsPanel.jsx`, `@anchor handle-gantt-date-change`

---

## 2026-05-21 — eksport harmonogramu Gantt do Excel

### architektura / API
- `ui-funkcja` `handleExportGanttExcel` (UnifiedWbsPanel) — eksport harmonogramu do XLSX: arkusz „Harmonogram" z kolumnami Zadanie / Data od / Data do / Dni robocze, wiersz „Razem" z `SUBTOTAL(9,…)`, kolejność wierszy = kolejność tasków.
- `ui-sekcja` `GanttSection` — nowy prop `onExcelDataReady` udostępniający funkcję `getExcelData` (taski + sumaryczna liczba dni roboczych); analogiczny do `onExportReady`/`onGetHtmlReady`.
- sekcja Gantt w panelu unified ma przycisk „Eksport do Excel" obok eksportu PDF.

### słownik
- dodano `ui-funkcja` `handleExportGanttExcel` — eksport harmonogramu Gantt do XLSX, `UnifiedWbsPanel.jsx`, `@anchor handle-export-gantt-excel`

---

## 2026-05-21 — eksport tabel oferty: SUBTOTAL, arkusz Podsumowanie, koszt gałęzi grupującej

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — wiersze „Razem" we wszystkich arkuszach (WBS1/2/3, Budżet, Materiały) używają formuły Excela `SUBTOTAL(9,…)` zamiast statycznej sumy / `SUM`, dla kolumn koszt całościowy i cena ofertowa — suma reaguje na filtrowanie.
- `ui-funkcja` `handleExportOfertaWbsExcel` — usunięto arkusz „Budżet" z tego eksportu (`appendBudgetSheet` służy już tylko do walidacji pozycji); dodano jako pierwszy arkusz „Podsumowanie" agregujący ceny ofertowe wg typu gałęzi (`TYPE_LABELS`).
- `ui-funkcja` `handleExportOfertaWbsExcel` — arkusz „Materiały" sortowany wg kolejności w drzewie WBS (DFS po `sortOrder`) zamiast alfabetycznie; dodano wiersz „Razem"; nagłówek kolumny „Cena ofertowa / ilość" zmieniony na „Cena jedn.".
- `ui-funkcja` `sumChildrenCost` (WBSHybridTable) — koszt gałęzi typu `group` = suma kosztów dzieci (liść = `unitCost × quantity`); w panelu WBS kolumna „Koszt jedn." dla gałęzi grupującej pokazuje tę sumę read-only.
- zmiana układu eksportu oferty PDF — tekst sekcji „Oferta" (`.offer-text`) wyrównany do szerokości (`text-align: justify`) zamiast dziedziczyć wyśrodkowanie z komórki; dane w tabelach pozostają wyśrodkowane.

### słownik
- dodano `ui-funkcja` `sumChildrenCost` — rekurencyjna suma kosztów dzieci węzła WBS, `WBSHybridTable.jsx`, `@anchor sum-children-cost`

### wytyczne
- `schema-pole` `WbsNode.unit` — dla węzłów typu `group` jednostka jest zawsze `pakiet` (ustawiana przy zmianie typu, nieedytowalna w panelu WBS)
- wiersze „Razem" w eksportach Excel — używać `SUBTOTAL(9,zakres)`, nie `SUM`, żeby sumy reagowały na filtry kolumn

---

## 2026-05-21 — PWA: baner aktualizacji zamiast cichego reloadu

### architektura / API
- `back-skrypt` `sw.js` — usunięto natychmiastowe `self.skipWaiting()`; nowy SW czeka, aktywuje się dopiero po wiadomości `SKIP_WAITING` z aplikacji. `activate` robi tylko `clients.claim()` (usunięto broadcast `SW_UPDATED`).
- `ui-funkcja` `showSwUpdateBanner` (main.jsx) — gdy wykryty zostanie czekający SW (`registration.waiting` lub `updatefound`→`installed` przy istniejącym kontrolerze), pokazuje stały baner „Dostępna nowa wersja" z przyciskiem „Odśwież". Klik → `SKIP_WAITING` → `controllerchange` → jednorazowy `location.reload()`.

### wytyczne
- aktualizacje PWA — nigdy cichy auto-reload w trakcie pracy; nowa wersja zawsze przez baner akceptowany przez użytkownika. Eliminuje niespójny cache i utratę kontekstu.

---

## 2026-05-21 — walidacja i filtrowanie eksportów Excel + kolejność gałęzi WBS

### architektura / API
- `ui-funkcja` `handleExportBudgetExcel` — przed eksportem waliduje pozycje liściowe (bez podgałęzi): jeśli któraś ma `unitCost = 0` lub `margin = 0`, eksport jest wstrzymany, a alert wymienia nazwy pozycji do uzupełnienia. Gałęzie zbiorcze pomijane (koszt = suma dzieci).
- arkusze danych eksportów Excel otrzymały `autoFilter` (nagłówek + wiersze danych, bez wiersza „Razem"): Budżet, Q&A (`handleExportBudgetExcel`), Oferta (`handleExportOfertaExcel`), WBS1/WBS2/WBS3 (`handleExportOfertaWbsExcel`).
- `ui-funkcja` `handleExportOfertaWbsExcel` — arkusze WBS1/2/3 sortują gałęzie wg kolejności w panelu WBS (DFS po `sortOrder`) zamiast alfabetycznie; dodano helper `wbsOrderIndex`/`wbsOrd`.
- `ui-funkcja` `appendBudgetSheet` — nowy współdzielony helper budujący arkusz „Budżet" (walidacja + pozycje WBS z kosztami) w przekazanym workbooku; zwraca `{ ok, empty, invalidRows, rows, summary, qaSheetRows }`. Używany przez `handleExportBudgetExcel` (zrefaktoryzowany) oraz `handleExportOfertaWbsExcel` — eksport tabel WBS zawiera teraz arkusz „Budżet" z tą samą walidacją.
- model ceny ofertowej ujednolicony we wszystkich eksportach: `qty × unitCost = totalCost`, `totalCost × (1+narzut%) = cena ofertowa`, rabat naliczany per gałąź (`× (1−rabat%)`); brak narzutu ⇒ cena ofertowa 0. Wiersz „Razem" w arkuszach Budżet i Oferta = suma cen ofertowych pozycji (przed rabatem całościowym).
- globalny rabat budżetu (`budgetDiscountPercent`/`budgetDiscountAmount`) nie jest już wliczany do „Razem". Arkusz Budżet: pole rabatu całościowego w 1. wierszu (`Rabat całościowy` + `Cena ofertowa po rabacie całościowym`), nagłówek tabeli w 2. wierszu, dane od 3.; `autoFilter` od wiersza 2, `frozen ySplit:2`. Arkusz Oferta: rabat całościowy jako wiersze pod „Razem".

### wytyczne
- eksporty Excel — arkusze tabelaryczne zawsze z `autoFilter`; kolejność wierszy/gałęzi musi odpowiadać kolejności w panelu WBS (DFS po `sortOrder`), nie alfabetycznej.
- `ui-funkcja` `appendBudgetSheet` — jedyne źródło budowy arkusza „Budżet"; każdy nowy eksport potrzebujący budżetu woła ten helper, nie duplikuje logiki.
- cena ofertowa — jedyna formuła: `totalCost × (1+narzut%) × (1−rabat%)` per gałąź, brak narzutu ⇒ 0. Rabaty wyłącznie na poziomie gałęzi; globalny rabat budżetu to osobna pozycja, nigdy wliczana w sumę pozycji.

---

## 2026-05-21 — obustronna synchronizacja ceny zakupu WBS ↔ ProductCard ↔ Materials

### architektura / API
- `ui-funkcja` `propagatePriceNetto` (WbsMaterialsPanel) — po zapisie `priceNetto` w `material-requirements` propaguje teraz w drugą stronę do budżetu WBS: dla każdego dotkniętego węzła wywołuje `onWbsNodeUnitCostChange(wbsNodeId, priceNetto)` → `WbsNode.unitCost`. Zachowany Wariant A (dopasowanie po nazwie węzła).
- `ui-propsy` `onWbsNodeUnitCostChange` (WbsMaterialsPanel) — nowy prop, podpięty w UnifiedWbsPanel do `updateNodeField(nid, 'unitCost', price)`; zastąpił nieużywany prop `onWbsNodeCostPatched`.
- `ui-funkcja` `MaterialReqExpandPanel` (WBSHybridTable) — ProductCard otrzymuje realny `onPropagatePrice` → `onNodeFieldSave(node.id, 'unitCost', price)` zamiast wcześniejszego no-opa, który gubił edycję ceny.
- usunięto martwy kod: `handleWbsNodeCostPatched`, `patchNodeInTree` (UnifiedWbsPanel) oraz nieużywany prop `onProductCardPriceChange` przekazywany do WBSHybridTable.

### wytyczne
- `ui-funkcja` `updateNodeField` — jedyna ścieżka zapisu `unitCost`: patchuje `/wbs-nodes/:id/budget`, propaguje `priceNetto` do `material-requirements` i odświeża. Każdy nowy punkt edycji ceny zakupu (WBS, ProductCard, Budget) musi przez nią przechodzić, nie patchować budżetu bezpośrednio.
- `back-endpoint` `PATCH /wbs-nodes/:id/budget` — pełny replace pól budżetowych (brakujące pola → 0/null). Zawsze wysyłać komplet `unitCost/quantity/margin/discount`, nigdy pojedyncze pole.

---

## 2026-05-20 — arkusz Materiały w handleExportOfertaWbsExcel z cenami ofertowymi

### architektura / API
- `ui-funkcja` `handleExportOfertaWbsExcel` — dodano arkusz "Materiały" (pełny eksport szczegółów: Typ, Przedmiot projektu, ścieżka WBS, pozycja, ilość, jednostka, wymagania techniczne, producent/model/nazwa handlowa, status, dostępność, propozycje) obok arkuszy WBS1/WBS2/WBS3.
- dodano kolumny `Cena ofertowa / ilość` = `WbsNode.unitPrice` (cena ofertowa jednostkowa) oraz `Cena ofertowa łącznie` = `WbsNode.totalPrice` — wartości czytane wprost z pól węzła WBS (źródło prawdy, te same co tabela WBS), bez przeliczania.
- arkusz "Materiały": kolumny przestawione (ceny ofertowe po Jednostce), usunięto kolumny propozycji (Prop. *), zmieniono nagłówki "Przedmiot projektu"→"Zakres" i "Pozycja przedmiotu"→"Nazwa", dodano kolumny `www` i `screenshot`.
- kolumna `www` = `selectedProposal.sourceUrl` lub `MaterialRequirement.productUrl` (karta bez propozycji); `screenshot` = osadzony obraz z `GET /material-requirements/proposals/:id/image` (propozycja) lub `GET /material-requirements/:id/image` (karta).

---

## 2026-05-20 — odświeżanie danych przy rozwinięciu sekcji WBS

### architektura / API
- `ui-funkcja` `handleNodeExpand` — callback wywoływany przy rozwinięciu węzła w WBSHybridTable (tylko przy otwieraniu, nie zamykaniu); debounce 200ms; wywołuje `refreshWbsNodes()` → GET unified endpoint → patch `unitCost/unitPrice/totalCost/totalPrice` w wbsTree ze świeżych danych DB
- `back-endpoint` `GET /wbs-nodes/unified/:nodeId` — już istniejący endpoint, teraz wywoływany również przy expand

### słownik
- dodano `ui-funkcja` `handleNodeExpand` — handler przekazywany jako `onNodeExpand` do WBSHybridTable; debounce 200ms chroni przed wielokrotnym requestem przy szybkim rozwijaniu

---

## 2026-05-20 — kolumna Cena netto w WBS dla managera z propagacją do budżetu i materiałów

### architektura / API
- `back-endpoint` `PATCH /wbs-nodes/:id` rozszerzony o pole `unitPrice` w liście dozwolonych pól (zabezpieczenie na przyszłość)
- `ui-input` "Cena netto" w WBS pokazuje i edytuje `WbsNode.unitCost` (ten sam field co "Koszt jedn." w budżecie) — nie `unitPrice`; edycja trafia przez `PATCH /wbs-nodes/:id/budget` z pełnym kontekstem `{unitCost, quantity, margin, discount}` → budżet przelicza `unitPrice`, `totalCost`, `totalPrice` spójnie
- propagacja `unitCost` → `MaterialRequirement.priceNetto` dla węzłów typ=`equipment`/`material` — realizowana w `updateNodeField` w `UnifiedWbsPanel.jsx`
- optymistyczna aktualizacja `wbsData` po edycji WBS obejmuje pola pochodne (`unitPrice`, `totalCost`, `totalPrice`) — BudgetTable wykrywa zmianę `unitCost` w `editableFields` i resetuje `syncVersion` (odświeżenie inputów)

### słownik
- dodano `ui-input` `wbs-unit-cost-input` — input "Cena netto" w WBSHybridTable, widoczny tylko dla `isManager`, edytowalny inline, wywołuje `onNodeFieldSave` z polem `unitCost`

### wytyczne
- `ui-input` `wbs-unit-cost-input` — "Cena netto" w WBS = `WbsNode.unitCost`; taki sam field jak "Koszt jedn." w BudgetTable — obie sekcje powinny zawsze pokazywać tę samą wartość; edycja przez `/budget` endpoint, nie przez tree endpoint

---

## 2026-05-18 — automatyczny sync indeksu zmiennych do Obsidiana

### słownik
- nowa sekcja `### Skrypty narzędziowe (root repo)` w SLOWNIK.md `## ZMIENNE — indeks`
- 2 wpisy: `back-skrypt sync-obsidian.ps1` + `back-skrypt setup-task-scheduler.ps1`

### infrastruktura
- nowy skrypt `sync-obsidian.ps1` — parsuje sekcję `## ZMIENNE — indeks` z SLOWNIK.md i nadpisuje `G:\Mój dysk\obsidian\vibe_codes\Ignite — zmienne projektu.md` (pełne nadpisanie, frontmatter generowany z unikalnych tagów)
- nowy skrypt `setup-task-scheduler.ps1` (ASCII-only, wymaga Admin) — rejestruje task `Ignite - sync Obsidian zmienne` w Windows Task Scheduler, codziennie o 18:00
- log syncu: `%TEMP%\ignite-sync-obsidian.log`

### wytyczne
- skrypt `sync-obsidian.ps1` musi mieć UTF-8 BOM (zawiera polskie znaki w ścieżkach i markerach — `Mój dysk`, em-dash w nazwie pliku Obsidian, marker `## ZMIENNE — indeks`). PS 5.1 bez BOM czyta jako Windows-1252 = mojibake
- `setup-task-scheduler.ps1` ASCII-only — nazwa taska `Ignite - sync Obsidian zmienne` (zwykły dash) zamiast em-dasha, żeby uniknąć mojibake w nazwie zarejestrowanego taska (em-dash w PS 5.1 bez BOM rejestruje się jako `Ignite â— sync ...`)
- ręczne zmiany w `Ignite — zmienne projektu.md` w Obsidianie zostaną NADPISANE przy następnym sync (18:00) — to plik auto-generowany

---

## 2026-05-18 — CLAUDE.md: doprecyzowanie workflow @anchor (5 luk)

### wytyczne
- hook NIE pilnuje sprzątania w SLOWNIK po usunięciu zmiennej — usuwanie ręczne
- rename = usuń stary `// @anchor` z kodu + dodaj nowy + zaktualizuj wiersz w SLOWNIK (nie dublować)
- refactor logiki BEZ zmiany nazwy — nie ruszać SLOWNIK ani anchora (hook się nie odpali)
- mirror `Ignite — zmienne projektu.md` w Obsidianie poza repo — synchronizacja ręczna, hook nie widzi
- propozycja nowego taga → ZANIM dopiszesz, spytaj użytkownika "czy nowy `prefiks-nazwa`, czy istniejący tag z innym znaczeniem"

---

## 2026-05-18 — taksonomia tagów zmiennych + indeks `@anchor`

### słownik
- nowa taksonomia tagów `ui- / back- / schema-` w SLOWNIK.md i CLAUDE.md (zastępuje stary schemat `[w nawiasach]`)
- 39 tagów + 2 nowe wprowadzone przez rozbudowę: `back-controller`, `back-modul`
- nowa sekcja `## TAGI ZMIENNYCH` w SLOWNIK.md z pełną taksonomią
- nowa sekcja `## ZMIENNE — indeks` w SLOWNIK.md — indeks zaindeksowanych zmiennych projektu (tag | nazwa | plik | @anchor)
- zaindeksowany moduł WBS: 87 wpisów (schema 37, backend 11, komponenty 10, handlery `UnifiedWbsPanel` 16, `wbsConstants` 24)

### wytyczne
- konwencja `@anchor <kebab-case-name>` w kodzie nad każdą zaindeksowaną zmienną (`//` w JS/TS, `///` w schema.prisma)
- format anchora: kebab-case, unikalny globalnie, wyprowadzony z nazwy zmiennej (`camelCase` → `kebab-case`, `Model.pole` → `model-pole`)
- pre-commit hook `.githooks/pre-commit` — blokuje commit jeśli w staged plikach `.js/.jsx/.ts/.tsx/.prisma` pojawia się NOWY `@anchor` (znak `+` w diff) bez wpisu w SLOWNIK.md
- instalacja hooka po klonie: `git config core.hooksPath .githooks` (jednorazowo)
- rozbudowa taksonomii: nowy tag w formacie `ui-<nazwa>` / `back-<nazwa>` / `schema-<nazwa>` dopisywany do CLAUDE.md ORAZ SLOWNIK.md w tym samym commicie
- aktualizacja sekcji `## ZMIENNE — indeks` w SLOWNIK.md PRZED każdym commitem zawierającym nową/zmienioną/usuniętą zmienną

---

## 2026-05-17 — eksport PDF oferty: tabele WBS + powtarzający się nagłówek

### eksport PDF
- [sekcja] `UnifiedWbsPanel` — nowe zmienne `{tabela wbs1}`, `{tabela wbs2}`, `{tabela wbs3}` w treści oferty; usunięto `{tabela wbs}` (bez numeru)
- [funkcja] `buildWbsHtmlTable(depth)` — generuje HTML tabeli dla głębokości 1/2/3; wiersz "Razem" w `<tbody>` (nie `<tfoot>`) aby nie powtarzał się przy przełamaniu
- [sekcja] `offerHtmlContent` — treść oferty dzielona po placeholderach `{tabela wbsN}` i zastępowana tabelami HTML
- [strona] HTML eksportu — struktura oparta na zewnętrznej tabeli (`outer-wrap`) z `<thead>` = nagłówek dokumentu; Chrome powtarza `<thead>` automatycznie na każdej stronie
- [strona] `resolvedPresets` — usunięto ekspansję `{tabela wbs*}` z presetów, żeby DB przechowywała placeholder, nie markdown

### wytyczne
- [funkcja] `buildWbsHtmlTable` — wiersz sumy musi być w `<tbody>`, nie `<tfoot>`; `<tfoot>` powtarza się na każdej stronie w Chrome
- [strona] eksport PDF — nagłówek dokumentu powtarzany przez `<thead>` zewnętrznej tabeli, nie przez `position:fixed` (które koliduje z powtórzonym `<thead>` tabel wewnętrznych)

---

## 2026-05-17 — dokumentacja stanu bazowego projektu

### schema.prisma — stan bazowy

- Model `ProcessNode` — drzewo firmy: `type` enum `area|field|order|site`
- Model `ProcessNodeClosure` — tabela domknięcia dla szybkich zapytań przodek/potomek
- Model `WbsNode` — drzewo WBS wewnątrz zlecenia, pola budżetowe: `unitCost`, `quantity`, `totalCost`, `margin`, `discount`, `unitPrice`, `totalPrice`
- Model `WbsNodeMaterial` — alokacja materiału do węzła WBS (many-to-many z `quantity`)
- Model `MaterialRequirement` — wymaganie materiałowe; pole `wbsNodeId` @unique (karta produktowa 1:1 z WbsNode)
- Model `MaterialRequirementsList` — lista wymagań z wersjonowaniem (`parentId` FK do siebie)
- Model `Subtask` — zadania; pola `isAiGenerated`, `isApproved`, `requirementItemId`
- Model `ProjectVersion` — wersje projektu; `isActive: Boolean`
- Model `OrderRequirements` — wymagania ofertowe; `clientProjectManager`, `offerStatus`, `wbsTree`
- Model `Site` — dane lokalizacji 1:1 z ProcessNode; `customData: Json`
- Model `SchematicMarker` — markery na schemacie; typ `POINT|LINE`, pola `x,y,x2?,y2?`
- Model `WbsMarkerLink` / `SubtaskMarkerLink` — powiązania markera z WbsNode i Subtask
- Model `DocumentHighlight` — zaznaczenia w dokumentach PDF; `rects: Json`, `color`
- Model `ProductProposal` — propozycje produktów AI/ręczne; `matchScore`, `isSelected`, `isRejected`
- Model `Comment` — komentarze do zleceń; `type: NOTE|QUESTION|RESOLVED|URGENT`, `mentionedUserIds[]`
- Model `Notification` / `PushSubscription` — powiadomienia push

### wytyczne
- `WbsNode.depth` — nie jest kolumną w bazie, obliczany w runtime przez `buildDepths(null, 0)` w `wbs-nodes.service.ts`
- `WbsNode.phase` — tylko trzy wartości: `PRZED` | `INSTAL` | `PO`
- `WbsNode` depth=0 i depth=1 — auto-expand przy każdym fetch; nie zmieniać bez wyraźnej prośby
- `_isProjectItem` (depth=0) — zablokowana edycja pól `type` i `requirementsQty`
- `WbsNode.status` dla type=`material`/`equipment` — nie edytować ręcznie, dziedziczony z materiałów
- `wbsFallbackRequirements` — wyświetlane gdy brak `MaterialRequirement` w bazie; read-only (`isLocked=true`)
- `onDrop` / `onDragOver` — zawsze ignoruj wiersze z prefiksem `__req__:` jako target drag & drop
- `deploy.sh` — nigdy nie uruchamiaj bez wyraźnego potwierdzenia użytkownika ("Czy deployować na produkcję?")
