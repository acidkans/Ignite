# Słownik zmiennych projektu Ignite ERP

Dokument do komunikacji między Andrzejem a Claude.
Używaj nazwy z kolumny **Skrót** — Claude będzie wiedział dokładnie co zmienić.

---

## EKSPORTY PDF

| Skrót | Co robi (potocznie) | Funkcja | Plik | Wiersz |
|---|---|---|---|---|
| EKSPORT_OFERTA_PDF | Drukuje ofertę: tabele WBS 1/2/3 + „Jak to chcemy zrobić" (własna strona) + Schemat — znaczniki/Q&A/strony schematów (własna strona) + materiały (własna strona) | `handleExportPDF('oferta')` | `components/shared/wbs/UnifiedWbsPanel.jsx` | 1032 |
| EKSPORT_PROJEKT | Drukuje cały projekt: wymagania + WBS + materiały + Gantt (bez cen/budżetu — bezpieczny dla klienta) | `exportProjectPdf` | `utils/projectPdfExport.js` | 121 |
| EKSPORT_WYMAGANIA | Drukuje zakładkę "Informacje o zamówieniu" | `exportRequirementsPdf` | `utils/requirementsPdfExport.js` | 21 |
| EKSPORT_QA | Generuje PDF z polami do ręcznego wpisania odpowiedzi | `exportQaFormPdf` | `components/shared/wbs/exportQaFormPdf.js` | 68 |
| IMPORT_QA | Wczytuje odpowiedzi z wypełnionego PDF z powrotem do systemu | `importQaFormPdf` | `components/shared/wbs/importQaFormPdf.js` | 3 |

> Usunięto 2026-07-06: `EKSPORT_WBS_PDF` (`handleExportPDF('wbs')`) i `EKSPORT_BUDZET_PDF` (`handleExportPDF('budget')`) — przyciski PDF sekcji Budżet i WBS Tree usunięte (dane poufne: koszty/marże nie mają trafiać poza firmę), oraz `EKSPORT_MATERIALY_PDF` (`exportToPdf` w `WbsMaterialsPanel.jsx`) — funkcja usunięta jako martwy kod po usunięciu przycisku. Zob. CHANGELOG.md 2026-07-06.
>
> Usunięto 2026-07-06: `EKSPORT_STRATEGIA_PDF` (`handleExportPDF('strategy')`) jako osobny przycisk — treść „Jak to chcemy zrobić" dołączona do `EKSPORT_OFERTA_PDF` (za ofertą, przed materiałami, własna strona). Zob. CHANGELOG.md 2026-07-06.

---

## EKSPORTY EXCEL

| Skrót | Co robi (potocznie) | Funkcja | Plik | Wiersz |
|---|---|---|---|---|
| EKSPORT_OFERTA_EXCEL | Eksportuje WBS 1/2/3 oferty do .xlsx (3 zakładki) | `handleExportWbsExcel` | `components/shared/wbs/UnifiedWbsPanel.jsx` | — |
| EKSPORT_MATERIALY_EXCEL | Eksportuje listę materiałów do .xlsx | `exportToExcel` | `components/shared/wbs/WbsMaterialsPanel.jsx` | 1370 |

---

## BAZA PDF (wspólna infrastruktura)

| Skrót | Co robi (potocznie) | Funkcja | Plik | Wiersz |
|---|---|---|---|---|
| BAZA_PDF | Buduje pełny dokument HTML z nagłówkiem powtarzanym na każdej stronie | `buildPdfDocument` | `utils/wbsPdfExport.js` | 84 |
| BAZA_CSS | Wspólne style dla wszystkich PDF | `PDF_BASE_CSS` | `utils/wbsPdfExport.js` | 5 |
| OTWORZ_PDF | Otwiera okno przeglądarki i wywołuje drukowanie | `openPdfBlob` | `utils/wbsPdfExport.js` | 71 |
| POBIERZ_LOGO | Pobiera logo firmy jako base64 | `fetchLogoDataUrl` | `utils/wbsPdfExport.js` | 121 |
| BUDUJ_TABELE_WBS | Buduje HTML tabeli WBS na wybranym poziomie zagłębienia | `buildWbsHtmlTable` | `utils/wbsPdfExport.js` | 142 |
| BUDUJ_SEKCJA_SCHEMAT | Buduje HTML sekcji Schemat (tabela znaczników + Q&A z WBS + strony schematów z naniesionymi markerami) — współdzielone przez `EKSPORT_OFERTA_PDF` i eksport PDF w `SchematTab.jsx` | `buildSchematSectionHtml` | `utils/schematPdfExport.js` | 110 |

---

## PANELE UI

| Skrót | Co robi (potocznie) | Komponent | Plik | Wiersz |
|---|---|---|---|---|
| PANEL_WBS | Główny panel: tabele WBS, budżet, Q&A, Gantt, oferta | `UnifiedWbsPanel` | `components/shared/wbs/UnifiedWbsPanel.jsx` | 72 |
| PANEL_MATERIALY | Panel wymagań materiałowych z kartami produktów | `WbsMaterialsPanel` | `components/shared/wbs/WbsMaterialsPanel.jsx` | 1054 |
| PANEL_WYMAGANIA | Zakładka "Informacje o zamówieniu" z terminami i kontaktami | `RequirementsTab` | `components/shared/RequirementsTab.jsx` | 71 |
| PANEL_INFO_WEZLA | Informacje o wybranym węźle drzewa | `NodeInfoTab` | `components/shared/NodeInfoTab.jsx` | 5 |
| PANEL_OFERTY | Zakładka z listą ofert | `OffersTab` | `components/shared/OffersTab.jsx` | 148 |
| HARMONOGRAM | Harmonogram robót (Planowanie + Realizacja) | `Harmonogram` | `components/shared/harmonogram/Harmonogram.jsx` | — |
| DRZEWO | Lewy panel z hierarchią węzłów projektu | `DynamicSidebar` | `components/Layout/DynamicSidebar.jsx` | 17 |
| LOGOWANIE | Strona logowania i rejestracji | `LoginPage` | `LoginPage.jsx` | 5 |

---

## KONFIGURACJA

| Skrót | Co robi (potocznie) | Gdzie | Wiersz |
|---|---|---|---|
| WERSJA | Numer wersji widoczny na stronie logowania | `LoginPage.jsx` → linia z `v2026.XX.XX.NNN` | 209 |
| STALE | Wspólne etykiety: statusy, jednostki, waluty | `wbsConstants.js` | — |

---

## SERWER I DEPLOY

| Skrót | Co robi |
|---|---|
| DEPLOY | Wgrywa nową wersję na erp.gigatel.org |
| PUSH | Wysyła commit do GitHub |
| COMMIT | Zapisuje zmiany w historii Git |
| PRODUKCJA | Serwer live: https://erp.gigatel.org |
| DEV | Lokalne środowisko: port 5174 |

---

## KOSZTY — płatne usługi zewnętrzne

Wszystko, za co ERP generuje rachunek. Stan na 2026-09-24 (sprawdzone na produkcji).

### Google Cloud — Gemini API (płatne za użycie, bez opłaty stałej)

Konto rozliczeniowe `016C15-F2AB19-B8D97E` („Moje konto rozliczeniowe 1”), projekt **Default Gemini Project** (`gen-lang-client-0856627276`), Tier 2 · Postpay. Klucz **…hqWU „ERP”** = `GEMINI_API_KEY` na produkcji. Klucz **…5woE „Default Gemini API Key”** — nieużywany przez ERP. Projekt **ERP Gigatel** — koszt 0. Rachunek za 08.2026: 11,41 zł netto.

Modele na produkcji: `AI_MODEL=gemini-2.5-flash`, `EMBEDDING_MODEL=gemini-embedding-001`.

| Skrót | Co płaci | Model | Wyzwalacz | Kod |
|---|---|---|---|---|
| AI_SZUKAJ_PRODUKTU | Wyszukiwanie produktów z groundingiem Google Search (tokeny + grounding) | AI_MODEL | Użytkownik: „Szukaj produktów” w wymaganiach materiałowych | `material-requirements.service.ts` → `searchProducts()` → `vector.service.ts` `generateRawGrounded()` |
| AI_ZGODNOSC | Ocena zgodności propozycji z wymaganiami | AI_MODEL | Użytkownik | `material-requirements.service.ts` → `evaluateCompliance()` → `callAiForJson()` |
| AI_WYMAGANIA_Z_DOK | Ekstrakcja wymagań materiałowych z dokumentów | AI_MODEL | Użytkownik | `material-requirements.service.ts` → `extractFromDocuments()` |
| AI_KARTA_KATALOGOWA | Parsowanie karty katalogowej | AI_MODEL | Użytkownik | `material-requirements.service.ts` → `parseDatasheetDocument()` |
| AI_OFERTA_DOSTAWCY | Parsowanie oferty dostawcy (PDF / Excel) | AI_MODEL | Użytkownik | `material-requirements.service.ts` → `parseOfferDocument()`, `parseExcelOffer()` |
| AI_CZAT | Czat AI (odpowiedź) + embedding pytania | AI_MODEL + EMBEDDING | Użytkownik: `AIChatSidebar` → `POST /ai/chat` | `ai.controller.ts` → `hybridSearch()` + `askGemini()` |
| AI_SYNC_CZATU | Embeddingi ~400 rekordów bazy (węzły, sprzęt, zadania, budżet, wymagania) do Qdrant | EMBEDDING | 1× dziennie przy pierwszym pytaniu do czatu (`ensureDailyDbSync`) lub ręcznie `POST /ai/sync-db` | `vector.service.ts` → `syncDatabaseToVector()` |
| AI_INDEKS_DOK | Embeddingi chunków wgranego dokumentu | EMBEDDING | Wgranie / reindeks dokumentu; `reindexAll()` przy nowej kolekcji Qdrant | `documents.service.ts` → `processDocument()`, `reindexDocument()` |
| AI_ESTYMACJA | Estymacja, analiza planu, propozycja WBS | AI_MODEL + EMBEDDING | Użytkownik | `ai.service.ts` → `estimateProject()`, `analyzePlan()`, `proposeWbs()` |
| AI_AUTO_WBS | Auto-generowanie WBS z OPZ/SWZ | AI_MODEL | Użytkownik: `POST /ai/workflow/auto-generate` | `ai.service.ts` → `runAutoDeployWorkflow()` |
| AI_OFERTA_VS_BUDZET | Porównanie tekstu oferty i strategii z pozycjami budżetu oraz pozycji budżetu między sobą (drzewo WBS + przedmiot projektu), liczone w tle na serwerze | AI_MODEL | Użytkownik: „Analiza AI vs budżet” w zakładce Oferta → `POST /ai/offer-budget-check` | `ai.service.ts` → `startOfferBudgetCheck()` → `runOfferBudgetJob()` → `checkOfferVsBudget()` |

Zasady:
- Żaden proces w tle nie woła Gemini cyklicznie — do 2026-09-24 robił to cron `sync-db-to-vector` co godzinę (~3600 wywołań/dzień), zastąpiony przez `ensureDailyDbSync`. Nie dodawaj cronów wołających Gemini bez sprawdzenia kosztu.
- Zmiana `AI_MODEL` dotyczy wszystkich funkcji naraz. `gemini-2.5-flash-lite` jest kilka razy tańszy, ale wyraźnie słabszy w groundingu i ekstrakcji.
- Kod obsługuje też OpenAI / Groq / HuggingFace (`OPENAI_API_KEY`, `GROQ_API_KEY`, `HUGGING_FACE_API_KEY`), ale na produkcji te klucze NIE są ustawione — koszt 0.

### Hetzner Cloud — serwer produkcyjny (opłata stała miesięczna)

| Skrót | Co | Szczegóły |
|---|---|---|
| SERWER_HETZNER | VPS `ServerGigatel` (instance-id 116294569) | 159.69.212.91, Norymberga `nbg1-dc3`, 4 vCPU / 8 GB RAM / dysk ~150 GB (zajęte ~50%). Cenę i typ planu sprawdź w konsoli Hetzner |
| SERWER_WSPOLDZIELONY | Na tym samym serwerze stoją też inne aplikacje | ERP (`erp-*`), `kpricer-*`, `task-tracker-*`, `dev-tracker`, `airtel_web`, `traefik` — koszt serwera dzielą wszystkie |
| BACKUP_BAZY | Kopia bazy `erp_db` codziennie o 2:30 (`backup-db.sh`, 30 dziennych + 12 miesięcznych) | Trzymana lokalnie w `/srv/apps/erp/backups` na tym samym dysku — bez kopii poza serwerem, brak płatnego Storage Box / Backup Hetzner |

Bez opłat (self-hosted na serwerze Hetzner): Qdrant (`erp-vector-db`), `erp-parser-service` (parser PDF, bez zewnętrznego AI), PostgreSQL. Bez osobnej opłaty: Microsoft Graph (`MS_*`, w ramach licencji M365), Google Calendar API (konto serwisowe, darmowe — na produkcji jeszcze nieskonfigurowane).

---

## DANE

| Skrót | Co to |
|---|---|
| WEZEL | Jeden element drzewa WBS |
| WBS1 / WBS2 / WBS3 | Tabele oferty na poziomie 1 / 2 / 3 zagłębienia |
| QA | Para pytanie + odpowiedź przypisana do węzła |
| KARTA_PRODUKTU | Szczegóły materiału: producent, model, zdjęcie, spec |
| OFERTA | Sekcja z tabelami WBS i tekstem ofertowym |

---

## ZASADY KOMUNIKACJI

- Przed zmianą Claude powie co planuje, jaką funkcję/komponent dotknie i w którym wierszu
- Nie robi zmian w więcej niż 1–2 plikach bez zgody
- Po commicie zawsze pyta o merge/push/deploy
- "Zmiany są w pliku" ≠ "działa" — zawsze powie co sprawdzić

---

## TAGI ZMIENNYCH

Każda zmienna w sekcji `## ZMIENNE — indeks` ma tag opisujący typ. Trzy prefiksy:
- `ui-` — frontend (komponenty, stan, elementy UI)
- `back-` — backend (NestJS, endpointy, serwisy, infra serwera)
- `schema-` — `schema.prisma` (modele, pola, relacje, enumy DB)

### Frontend (`ui-`)

| Tag | Co opisuje |
|-----|-----------|
| `ui-input` | pole tekstowe / liczba / data / textarea |
| `ui-przycisk` | button, link-button |
| `ui-tabela` | tabela danych, AG Grid, lista wierszy |
| `ui-widok` | cała strona / route |
| `ui-sekcja` | logiczny blok w widoku |
| `ui-panel` | boczny / kontekstowy panel |
| `ui-zakladka` | tab w komponencie zakładkowym |
| `ui-modal` | okno dialogowe, popup |
| `ui-formularz` | grupa inputów z submitem |
| `ui-dropdown` | select, autocomplete, menu rozwijane |
| `ui-karta` | card UI |
| `ui-lista` | `<ul>`/`<ol>` bez tabeli |
| `ui-ikona` | klikalna ikona |
| `ui-kolumna` | kolumna AG Grid (colDef) |
| `ui-wiersz` | typ wiersza |
| `ui-stan` | useState / useRef |
| `ui-propsy` | props komponentu React |
| `ui-hook` | custom React hook |
| `ui-stala` | const modułowa frontend |
| `ui-funkcja` | helper / handler frontend |
| `ui-typ` | interface / type TS (frontend) |

### Backend (`back-`)

| Tag | Co opisuje |
|-----|-----------|
| `back-endpoint` | route NestJS |
| `back-controller` | klasa kontrolera NestJS |
| `back-modul` | klasa modułu NestJS |
| `back-serwis` | klasa serwisowa NestJS |
| `back-guard` | guard / dekorator autoryzacji |
| `back-dto` | DTO request/response |
| `back-typ` | interface / type TS (backend) |
| `back-funkcja` | helper / util backend |
| `back-stala` | const modułowa backend |
| `back-enum` | enum TypeScript (backend) |
| `back-env` | zmienna środowiskowa |
| `back-skrypt` | skrypt shell |
| `back-kontener` | serwis Docker |

### Baza (`schema-`)

| Tag | Co opisuje |
|-----|-----------|
| `schema-model` | model Prisma |
| `schema-pole` | pole modelu |
| `schema-relacja` | relacja między modelami |
| `schema-enum` | enum w schema.prisma |
| `schema-json` | struktura JSON w polu tekstowym DB |

### Rozbudowa

Jeśli zmienna nie pasuje do żadnego taga — zaproponuj nowy w formacie `ui-<nazwa>` / `back-<nazwa>` / `schema-<nazwa>` (małymi literami, po polsku, jedno słowo) i dopisz do odpowiedniej tabeli w tym samym commicie. Synchronizuj z CLAUDE.md.

---

## ZMIENNE — indeks

Indeks wszystkich zaindeksowanych zmiennych projektu. Aktualizowany przed każdym commitem (wymusza to `.githooks/pre-commit`).

Format wiersza: `| tag | nazwa | plik | @anchor <kebab-case-name> |`
Anchor w kodzie: `// @anchor <nazwa>` (lub `/// @anchor` w schema.prisma).

### Moduł Realizacja — nowy UI (MVP)

Plan: `docs/REALIZACJA-MVP-PLAN.md`. Kokpit + Macierz w zakładce „Realizacja”, drzewo gałęzi w lewym panelu aplikacji.

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-pole | WbsNode.shortName | apps/backend/prisma/schema.prisma | @anchor wbs-node-short-name |
| back-endpoint | POST /orders/:nodeId/start-realization | apps/backend/src/orders/orders.controller.ts | @anchor orders-start-realization-endpoint |
| back-endpoint | POST /orders/:nodeId/stop-realization | apps/backend/src/orders/orders.controller.ts | @anchor orders-stop-realization-endpoint |
| back-funkcja | startRealization | apps/backend/src/orders/orders.service.ts | @anchor orders-start-realization |
| back-funkcja | stopRealization | apps/backend/src/orders/orders.service.ts | @anchor orders-stop-realization |
| ui-funkcja | setBranchNav (z kontekstu) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-set-branch-nav |
| ui-stan | realizationStarted | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-realization-started |
| ui-stan | stageBusy | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-stage-busy |
| ui-stan | stopRealizationOpen | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-stop-realization-open |
| ui-funkcja | changeRealizationStage | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-change-realization-stage |
| ui-przycisk | Uruchom realizację (nagłówek) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-start-realization-button |
| ui-przycisk | chip REALIZACJA + cofnięcie | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-realization-chip |
| ui-zakladka | realizacja (TAB_META) | apps/frontend/src/DashboardPage.jsx | @anchor tab-realizacja |
| ui-stan | tabsPinned / tabsOpen (pasek zakładek chowany do listwy, wysuwany po najechaniu; pinezka przypina) | apps/frontend/src/DashboardPage.jsx | @anchor tabs-bar-autohide |
| ui-stan | tabsBarRef (strefa wysuwania paska zakładek szersza niż uchwyt, liczona z pozycji kursora) | apps/frontend/src/DashboardPage.jsx | @anchor tabs-bar-hot-zone |
| ui-stan | systemOpen (menu System w sidebarze zwijane, wybór w localStorage) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-system-open |
| ui-sekcja | OrderMailDomainsPanel (tabela: domena poczty każdego zamówienia) | apps/frontend/src/components/shared/OrderMailDomainsPanel.jsx | @anchor order-mail-domains-panel |
| ui-funkcja | assign (zapis domeny zamówienia z wiersza tabeli) | apps/frontend/src/components/shared/OrderMailDomainsPanel.jsx | @anchor order-mail-domains-assign |
| back-endpoint | GET /mail-domains/orders | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor get-mail-domain-orders |
| back-endpoint | PATCH /mail-domains/orders/:orderId | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor patch-mail-domain-order |
| back-funkcja | MailboxesService.listOrderDomains | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-list-order-domains |
| back-funkcja | MailboxesService.setOrderDomain | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-set-order-domain |
| ui-funkcja | appZoom (skalowanie aplikacji do szerokości okna, nakładki na współrzędne) | apps/frontend/src/utils/appZoom.js | @anchor app-zoom |
| ui-stala | ZOOM_STOPS (progi: szerokość okna → skala) | apps/frontend/src/utils/appZoom.js | @anchor app-zoom-stops |
| ui-funkcja | zoomForWidth | apps/frontend/src/utils/appZoom.js | @anchor app-zoom-for-width |
| ui-funkcja | appZoomViewportUnits (wtyczka PostCSS: vh/vw dzielone przez skalę) | apps/frontend/postcss.config.js | @anchor app-zoom-viewport-units |
| ui-modal | krok „Baseline zapisany” w modalu akceptacji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-accept-done-step |
| ui-modal | Cofnąć uruchomienie realizacji? | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-stop-realization-modal |
| ui-stan | branchNav | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor main-layout-branch-nav |
| ui-panel | SidebarBranchTree | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree |
| ui-zakladka | RealizacjaPanel | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-panel |
| ui-funkcja | drogaPozycji | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-droga |
| ui-funkcja | osEtykieta | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-os-etykieta |
| ui-stan | shortOverrides | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-short-overrides |
| ui-funkcja | zapiszShort | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zapisz-short |
| ui-stala | navGalezie | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-branch-nav |
| ui-stala | navPozycje | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-nav-pozycje |
| ui-stan | podglad | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-podglad |
| ui-funkcja | wierszPozycji | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-pozycja |
| ui-ikona | ◆ zagrożone milestone'y gałęzi w drzewie | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-ms |
| ui-input | SidebarBranchToggles | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-toggles |
| ui-funkcja | navZIndeksu — dane drzewa gałęzi (gałęzie + pozycje) wspólne dla Planowania i Realizacji | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor nav-z-indeksu |
| ui-stala | LENS — soczewka drzewa: `plan` (koszt planu, zieleń) albo `real` (sygnały, fuksja) | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-lens |
| ui-ikona | koszt planu gałęzi w drzewie (soczewka Planowania) | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-koszt |
| ui-stan | zwiniete — drzewo w sidebarze domyślnie rozwinięte do pozycji, strzałka zwija gałąź | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-rozwiniete |
| ui-stan | branchNav — drzewo nie jest czyszczone przy zmianie zakładki; nowa zakładka nadpisuje je po wczytaniu danych | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor branch-nav-bez-czyszczenia |
| ui-stala | navGalezie / navPozycje Planowania — drzewo z wersji roboczej z kosztem gałęzi | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor planowanie-branch-nav |
| ui-hook | useDrzewoPlanu — drzewo gałęzi w soczewce planu (koszt, wspólny wybór gałęzi), Planowanie + pozostałe zakładki | apps/frontend/src/components/Layout/DrzewoPlanu.jsx | @anchor use-drzewo-planu |
| ui-panel | DrzewoPlanu — publikator drzewa dla zakładek zamówienia bez własnego drzewa | apps/frontend/src/components/Layout/DrzewoPlanu.jsx | @anchor drzewo-planu |
| ui-sekcja | drzewo gałęzi na każdej zakładce zamówienia (montaż `DrzewoPlanu`) | apps/frontend/src/DashboardPage.jsx | @anchor drzewo-planu-zakladki |
| ui-hook | Planowanie nie zwija lewego panelu (drzewo gałęzi), zwija tylko panel AI | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor planowanie-lewy-panel |
| ui-stala | focusWidok — zawężenie Planowania do gałęzi (przodkowie + poddrzewo), tylko filtr wyświetlania | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor planowanie-focus-widok |
| ui-lista | ścieżka wybranej gałęzi nad sekcjami Planowania (całe zamówienie › … › gałąź, ✕) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor planowanie-sciezka-galezi |
| ui-propsy | widokGalezi — Struktura pokazuje tylko gałąź i jej przodków | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-widok-galezi |
| ui-propsy | widokIds — Budżet: wiersze gałęzi, kafel „Gałąź” obok całego zamówienia | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-table-widok-galezi |
| ui-propsy | widokIds — Materiały: lista gałęzi, eksport z całego zamówienia | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-widok-galezi |
| ui-propsy | widokIds — Harmonogram w Planowaniu: wiersze gałęzi, reguły milestone na całym drzewie | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-widok |
| ui-stan | tylkoSygnaly | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-tylko-sygnaly |
| ui-stala | fraza / zakresId / trafione — wyszukiwarka nagłówka w Realizacji, szuka w całym zamówieniu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-szukaj |
| ui-karta | pill „szukasz … w całym zamówieniu · N poz.” w nagłówku Realizacji | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-szukaj-pill |
| ui-stala | zakupyApi | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zakupy-api |
| ui-sekcja | szuflada zakupów pozycji | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-szuflada-zakupow |
| ui-sekcja | dopisek „w tym … z zakupów planowych ponad plan” pod Pozaplanowo w karcie Wykonanie/Zakupy | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ponad-plan |
| ui-dropdown | CommentTypeDropdown (typ komentarza: Komentarz/Pytanie/Rozwiązane/Pilne) | apps/frontend/src/components/shared/CommentsSlideOver.jsx | @anchor comment-type-dropdown |
| ui-hook | useSzerokosciKolumn | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-szerokosci-kolumn |
| ui-stala | boczne karty Kokpitu do krawędzi (margines -24px wątku i blokerów, środek bez zmian) | apps/frontend/src/components/shared/realizacja/realizacja.css | @anchor realizacja-kolumny-do-krawedzi |
| ui-sekcja | DwieKolumny | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-dwie-kolumny |
| ui-stala | style Q&A w wątku: naprzemienne akapity P/O | apps/frontend/src/components/shared/realizacja/realizacja.css | @anchor realizacja-qa-akapity |
| ui-funkcja | Kokpit — przychód i zysk | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit-wynik |
| ui-funkcja | eksportujPozycje | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-eksport-pozycji |
| ui-przycisk | Excel (nagłówek Realizacji) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-eksport-przycisk |
| ui-funkcja | eksportPozycjiXlsx | apps/frontend/src/components/shared/realizacja/eksportPozycjiXlsx.js | @anchor eksport-pozycji-xlsx |
| ui-funkcja | dodajArkusz (eksport pozycji) | apps/frontend/src/components/shared/realizacja/eksportPozycjiXlsx.js | @anchor eksport-pozycji-arkusz |
| ui-funkcja | wypelnijPodsumowanie (eksport pozycji) | apps/frontend/src/components/shared/realizacja/eksportPozycjiXlsx.js | @anchor eksport-pozycji-podsumowanie |
| ui-kolumna | Planowane fakturowanie (eksport pozycji) | apps/frontend/src/components/shared/realizacja/eksportPozycjiXlsx.js | @anchor eksport-pozycji-fakturowanie |
| ui-funkcja | glownaOf (gałąź główna w eksporcie) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-eksport-glowna-galaz |
| ui-input | PoleCzatu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-pole-czatu |
| ui-sekcja | DrogaPasek | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-droga-pasek |
| ui-sekcja | SygnalyCell | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-sygnaly-cell |
| ui-sekcja | Wpis | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis |
| ui-sekcja | FiltryWatku | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-filtry-watku |
| ui-tabela | Macierz | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-macierz |
| ui-input | filtr tekstowy Macierzy (bezOgonkow) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-macierz-filtr |
| ui-dropdown | filtr statusu Macierzy (Zakup / Roboty) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-macierz-filtr-statusu |
| ui-kolumna | Fakt. plan. (Macierz) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-macierz-fakturowanie |
| ui-sekcja | RozwinietaPozycja | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-rozwinieta-pozycja |
| ui-dropdown | OsWybor | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-os-wybor |
| ui-sekcja | Kokpit | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit |
| ui-funkcja | krotkaNazwa | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor krotka-nazwa |
| ui-funkcja | nazwaWyswietlana | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor nazwa-wyswietlana |
| ui-stala | WATEK_RODZAJE | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor watek-rodzaje |
| ui-funkcja | zbudujWatek | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor zbuduj-watek |
| ui-funkcja | sygnalyWezlow | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor sygnaly-wezlow |
| ui-funkcja | sumaSygnalow | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor suma-sygnalow |
| ui-funkcja | sygnalyWezlow — sygnały `ms` (zagrożony milestone) i `kms` (kolizja z milestone'em) | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor sygnaly-wezlow-ms |
| ui-funkcja | kiedyTekst | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor kiedy-tekst |
| ui-hook | useWatekRealizacji | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor use-watek-realizacji |
| ui-funkcja | wyslij | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor watek-wyslij |
| ui-funkcja | odswiezQa (ciche odświeżenie Q&A węzłów) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-odswiez-qa |
| ui-funkcja | odpowiedziQa (odpowiedzi czatu pod pytaniem Q&A) | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor watek-odpowiedzi-qa |
| ui-sekcja | odpowiedzi czatu pod wpisem Q&A | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-qa-odpowiedzi-czat |
| ui-hook | auto-odświeżanie wątku (push, powrót do karty, co 60 s) | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor watek-auto-odswiez |
| ui-hook | useBranchFocus — wybrana gałąź zamówienia wspólna dla Planowania i Realizacji (klucz `wbsRootOf`) | apps/frontend/src/hooks/useBranchFocus.js | @anchor use-branch-focus |
| ui-funkcja | idGaleziPoKluczu — klucz gałęzi → id węzła w bieżącej wersji | apps/frontend/src/hooks/useBranchFocus.js | @anchor id-galezi-po-kluczu |
| back-funkcja | push odpowiedzi Q&A — pytanie (`qaQuestion`) w treści powiadomienia | apps/backend/src/comments/comments.controller.ts | @anchor comment-push-qa-question |
| schema-pole | Notification.wbsRootId — klucz węzła WBS czatu/maila gałęzi (cel kliknięcia w Realizacji) | apps/backend/prisma/schema.prisma | @anchor notification-wbs-root-id |
| back-funkcja | wbsRootId powiadomienia z czatu gałęzi (powiadomienie + push `tab: 'realizacja'`) | apps/backend/src/comments/comments.controller.ts | @anchor comment-push-wbs-root |
| ui-funkcja | celRealizacji — węzeł do otwarcia w Kokpicie po kliknięciu powiadomienia (ważny 30 s) | apps/frontend/src/components/shared/realizacja/celRealizacji.js | @anchor cel-realizacji |
| ui-funkcja | ustawCelRealizacji | apps/frontend/src/components/shared/realizacja/celRealizacji.js | @anchor ustaw-cel-realizacji |
| ui-hook | useCelRealizacji | apps/frontend/src/components/shared/realizacja/celRealizacji.js | @anchor use-cel-realizacji |
| ui-funkcja | watekZPowiadomienia — filtr wątku z tytułu powiadomienia (chat / qa / mail) | apps/frontend/src/components/shared/realizacja/celRealizacji.js | @anchor watek-z-powiadomienia |
| ui-stan | watekStart — filtr wątku pozycji/milestone'a z powiadomienia | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-watek-start |
| ui-funkcja | otwarcie Kokpitu na węźle z powiadomienia | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-cel-powiadomienia |
| ui-funkcja | klik w powiadomienie z czatu gałęzi → Realizacja / Kokpit | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor notification-to-kokpit |
| ui-funkcja | zakładka z powiadomienia dla bieżącego zamówienia | apps/frontend/src/DashboardPage.jsx | @anchor notification-same-order-tab |
| ui-funkcja | zamknijBloker | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor watek-zamknij-bloker |
| schema-model | Constraint | apps/backend/prisma/schema.prisma | @anchor constraint |
| schema-pole | Constraint.processNodeId | apps/backend/prisma/schema.prisma | @anchor constraint-process-node-id |
| schema-pole | Constraint.wbsRootId | apps/backend/prisma/schema.prisma | @anchor constraint-wbs-root-id |
| schema-pole | Constraint.kind | apps/backend/prisma/schema.prisma | @anchor constraint-kind |
| schema-pole | Constraint.title | apps/backend/prisma/schema.prisma | @anchor constraint-title |
| schema-pole | Constraint.note | apps/backend/prisma/schema.prisma | @anchor constraint-note |
| schema-pole | Constraint.ownerId | apps/backend/prisma/schema.prisma | @anchor constraint-owner-id |
| schema-pole | Constraint.dueAt | apps/backend/prisma/schema.prisma | @anchor constraint-due-at |
| schema-pole | Constraint.impactDays | apps/backend/prisma/schema.prisma | @anchor constraint-impact-days |
| schema-pole | Constraint.status | apps/backend/prisma/schema.prisma | @anchor constraint-status |
| schema-pole | Constraint.sourceType | apps/backend/prisma/schema.prisma | @anchor constraint-source-type |
| schema-pole | Constraint.sourceId | apps/backend/prisma/schema.prisma | @anchor constraint-source-id |
| schema-pole | Constraint.createdById | apps/backend/prisma/schema.prisma | @anchor constraint-created-by-id |
| schema-pole | Constraint.closedAt | apps/backend/prisma/schema.prisma | @anchor constraint-closed-at |
| schema-relacja | Constraint.owner | apps/backend/prisma/schema.prisma | @anchor constraint-owner |
| schema-relacja | User.ownedConstraints | apps/backend/prisma/schema.prisma | @anchor user-owned-constraints |
| schema-relacja | ProcessNode.constraints | apps/backend/prisma/schema.prisma | @anchor process-node-constraints |
| back-modul | ConstraintsModule | apps/backend/src/constraints/constraints.module.ts | @anchor constraints-module |
| back-controller | ConstraintsController | apps/backend/src/constraints/constraints.controller.ts | @anchor constraints-controller |
| back-endpoint | GET /constraints/order/:nodeId | apps/backend/src/constraints/constraints.controller.ts | @anchor constraints-list-endpoint |
| back-endpoint | POST /constraints/order/:nodeId | apps/backend/src/constraints/constraints.controller.ts | @anchor constraints-create-endpoint |
| back-endpoint | PATCH /constraints/:id | apps/backend/src/constraints/constraints.controller.ts | @anchor constraints-update-endpoint |
| back-endpoint | DELETE /constraints/:id | apps/backend/src/constraints/constraints.controller.ts | @anchor constraints-remove-endpoint |
| back-serwis | ConstraintsService | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-service |
| back-typ | ConstraintsUser | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-user |
| back-dto | ConstraintInput | apps/backend/src/constraints/constraints.service.ts | @anchor constraint-input |
| back-stala | CONSTRAINT_KINDS | apps/backend/src/constraints/constraints.service.ts | @anchor constraint-kinds |
| back-funkcja | listByOrder | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-list |
| back-funkcja | create | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-create |
| back-funkcja | update | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-update |
| back-funkcja | remove | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-remove |
| ui-stala | ownerUsers (zwrot hooka) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-owner-users |
| ui-stala | WIDOKI | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-widoki |
| ui-przycisk | segment „Pozycja” + „‹ widok” (szczegóły pozycji widoczne w przełączniku widoków, powrót do widoku) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-segment-pozycja |
| ui-funkcja | akcje (zamknij / otworz / zPytania) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-akcje-blokera |
| ui-funkcja | gotowosc | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-gotowosc |
| ui-sekcja | GotowoscChipy | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-gotowosc-chipy |
| ui-formularz | BlokerForm | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-bloker-form |
| ui-funkcja | kolejnoscDecyzji (sortowanie blokerów i Q&A w wątku) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kolejnosc-blokerow |
| ui-funkcja | etapWpisu (niewyjaśnione / informacyjne / zamknięte — grupa wpisu wątku) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-etap-wpisu |
| ui-funkcja | kolejnoscWatku (każdy filtr wątku: niewyjaśnione na górze) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kolejnosc-watku |
| ui-sekcja | WatekKarta — karta wątku z filtrami rodzajów i formularzem nowego wpisu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-watek-karta |
| ui-formularz | NowyWpis — formularz nowego wpisu rodzaju z filtra | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-nowy-wpis |
| ui-formularz | NowePytanie — nowe pytanie Q&A z wątku | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-nowe-pytanie |
| ui-funkcja | dodajQa | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-dodaj-qa |
| ui-funkcja | usunQa | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-usun-qa |
| ui-ikona | Wpis — kosz pytania bez odpowiedzi | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-usun-qa |
| ui-stan | sygnalZakupu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-sygnal-zakupu |
| ui-propsy | PurchaseDrawer.addSignal | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor purchase-drawer-add-signal |
| ui-stan | minPx / przewin (minimalna szerokość tabeli wpisów z czcionek nagłówka i tabeli; przewijanie, gdy karta za wąska) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor purchase-drawer-przewin |
| ui-sekcja | Harmonogram (wspólny widok robót Planowanie + Realizacja, wygląd Lookahead; zakres 14 dni / miesiąc / całość) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram |
| ui-funkcja | dniRobocze (łączna liczba dni pracy od..ost włącznie wg ustawienia gałęzi { sob, nd }) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-dni-robocze |
| ui-funkcja | przesunPasek (nowe daty paska po przeciągnięciu: move zachowuje dni robocze, l/r zmienia krawędź) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-przesun |
| ui-stan | przesun (przesunięcie okna: tygodnie w 14 dniach, miesiące w zakresie Miesiąc) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-przesun-okna |
| ui-stan | pracaWolne (gałęzie pracujące w dni wolne: { [galazId]: { sob, nd } }, stan sesji) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-praca-w-wolne |
| ui-stala | RODZAJE_WOLNYCH (przełączniki „sob.” / „nd.” w nagłówku gałęzi) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-rodzaje-wolnych |
| ui-funkcja | opisDni (dni pozycji osobno: „17 d. + 3 sob. + 1 nd.”, długi opis w podpowiedzi) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-opis-dni |
| ui-funkcja | wolneGalezi (ile różnych sobót i niedziel/świąt pracuje gałąź) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-wolne-galezi |
| ui-stala | harmonogram-pw-css (przełączniki i znaczniki pracy w sobotę / niedzielę-święto) | apps/frontend/src/components/shared/harmonogram/harmonogram.css | @anchor harmonogram-pw-css |
| ui-stan | szerOsi (dostępna szerokość osi — dzień rozciąga się do pełnej szerokości) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-szerokosc |
| ui-funkcja | okno osi (start, ileDni, dzienPx dla zakresu) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-okno |
| ui-stan | drag (ciągnięty pasek: tryb move/l/r, delta dni) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-drag |
| ui-funkcja | getExcelData (dane arkusza „Harmonogram” — kształt jak dawny Gantt + rob/sob/nd/pw) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-excel-data |
| ui-funkcja | getHtml (statyczny HTML harmonogramu do PDF) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-html |
| ui-sekcja | HarmonogramPlanowanie (sekcja Harmonogram w Planowaniu, zastępuje GanttSection) | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie |
| ui-stan | projectStart / projectEnd + pola (start/koniec projektu, markery na osi) | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-start |
| ui-stan | overrides (zapisane daty pasków: baza + zmiany sesji) | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-overrides |
| ui-funkcja | zmienStart (zmiana Startu przesuwa zapisane paski, zapis z opóźnieniem) | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-przesun-start |
| ui-funkcja | opisPaskaRobot (kolor i podpis paska wg osi wykonania) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-opis-paska |
| ui-funkcja | ganttDatesByNode (daty pasków harmonogramu: zapisane albo domyślne; do = ostatni dzień) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor gantt-daty-wezlow |
| ui-funkcja | planOd / planDo (daty robót pozycji w danych realizacji, z `ganttDatesByNode`) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-plan-od-do |
| ui-funkcja | savePlanDates (zapis `ganttStart/ganttEnd` z Harmonogramu w Realizacji) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-save-plan-dates |
| ui-funkcja | savePlanDatesBatch (zbiorczy zapis dat w Realizacji, cofa przy błędzie) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-save-plan-dates-batch |
| ui-sekcja | Tablica | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-tablica |
| ui-stala | TABLICA_KOLUMNY | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-tablica-kolumny |
| ui-stala | RODZAJE_BLOKERA | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor rodzaje-blokera |
| ui-funkcja | dniOkna | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor dni-okna |
| ui-funkcja | indeksDnia | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor indeks-dnia |
| ui-funkcja | gotowoscPozycji | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor gotowosc-pozycji |
| ui-funkcja | dodajBloker | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor watek-dodaj-bloker |
| ui-funkcja | zmienBloker | apps/frontend/src/components/shared/realizacja/useWatekRealizacji.js | @anchor watek-zmien-bloker |
| ui-stala | BUFOR_DOSTAWY_DNI | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor bufor-dostawy-dni |
| ui-funkcja | wykryjKolizje | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor wykryj-kolizje |
| ui-stala | kolizje | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kolizje |
| ui-karta | KolizjeDostaw | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kolizje-dostaw |
| ui-karta | NajblizszeMilestony (plan · baseline · prognoza · poślizg) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-najblizsze-milestony |
| ui-karta | KolizjeMilestone (pozycje przed końcem milestone'a + „Ustaw bloker”) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kolizje-milestone |
| ui-stan | msBaseline (daty baseline milestone'ów) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ms-baseline |
| ui-stan | msAnaliza.info[].nowy — milestone dodany po akceptacji (Kokpit: „nowy”, bez poślizgu) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ms-nowy |
| ui-stala | msAnaliza (prognoza z impactDays, poślizg, kolizje, zagrożone) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ms-analiza |
| ui-funkcja | akcje.zKolizjiMs (bloker TECH z kolizji z milestone'em, sourceType MILESTONE) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-bloker-kolizji-ms |
| ui-funkcja | cień prognozy milestone'a na Harmonogramie (+N dni z blokerów) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-cien-prognozy |

### Moduł MarkerDetailsPanel

#### Frontend (`apps/frontend/src/components/shared/MarkerDetailsPanel.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | extraQuestions | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor extra-questions |
| ui-stan | qaRefreshTick | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor qa-refresh-tick |
| ui-funkcja | handleAddExtraQuestion | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor handle-add-extra-question |
| ui-funkcja | handleExtraQuestionChange | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor handle-extra-question-change |
| ui-funkcja | handleSaveExtraQuestion | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor handle-save-extra-question |
| ui-stan | qaTreeOpen | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor qa-tree-open |
| ui-stan | pendingDrafts | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor pending-drafts |
| ui-funkcja | loadPendingDrafts | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor load-pending-drafts |
| ui-funkcja | saveAttachmentDraft | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor save-attachment-draft |
| ui-stala | displayAttachments | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor display-attachments |
| ui-stan | orphanDrafts | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor orphan-drafts |
| ui-funkcja | loadOrphanDrafts | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor load-orphan-drafts |
| ui-funkcja | reassignOrphansHere | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor reassign-orphans-to-marker |
| ui-sekcja | OrphanRecoveryEl | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor orphan-recovery-section |
| ui-modal | ConfirmDeleteModal | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor confirm-delete-modal |
| ui-stan | confirmState | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor marker-confirm-state |
| ui-stan | orphanPanelOpen | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor orphan-panel-open |
| ui-stala | WBS_HIDDEN_MARKER_TYPES | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor wbs-hidden-marker-types |
| ui-funkcja | flattenWbsNodes | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor flatten-wbs-nodes |
| ui-stan | expandedWbs | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor expanded-wbs |
| ui-funkcja | toggleWbsExpand | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor toggle-wbs-expand |
| ui-stala | visibleWbsNodes | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor visible-wbs-nodes |
| ui-funkcja | renderWbsRows | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor render-wbs-rows |
| ui-stala | WBS_HIDDEN_MARKER_TYPES | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-wbs-hidden-marker-types |
| ui-funkcja | flattenWbsNodes | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-flatten-wbs-nodes |
| ui-stan | expandedWbs | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-expanded-wbs |
| ui-funkcja | toggleWbsExpand | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-toggle-wbs-expand |
| ui-stala | visibleWbsNodes | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-visible-wbs-nodes |
| ui-widok | OrphanAttachmentsPanel | apps/frontend/src/components/shared/OrphanAttachmentsPanel.jsx | @anchor orphan-attachments-panel |
| ui-funkcja | loadOrphans | apps/frontend/src/components/shared/OrphanAttachmentsPanel.jsx | @anchor load-orphans-panel |
| ui-funkcja | assign | apps/frontend/src/components/shared/OrphanAttachmentsPanel.jsx | @anchor assign-orphan-to-marker |
| ui-stan | selectedOrphanId | apps/frontend/src/components/shared/OrphanAttachmentsPanel.jsx | @anchor orphan-selected-id |
| ui-funkcja | onMarkerRowClick | apps/frontend/src/components/shared/OrphanAttachmentsPanel.jsx | @anchor orphan-row-tap-assign |
| ui-stan | orphanCount | apps/frontend/src/components/Mobile/MobileDashboard.jsx | @anchor mobile-orphan-count |
| ui-stan | orphanCount (MobileHome) | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor home-orphan-count |
| ui-karta | kafelek niewysłanych zdjęć | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-tile-orphans |
| back-funkcja | getAllMarkersFlat | apps/backend/src/schematics/schematics.service.ts | @anchor all-markers-flat |
| ui-stala | OUTBOX_RETRY_INTERVAL_MS | apps/frontend/src/hooks/useSyncOutbox.js | @anchor outbox-retry-interval-ms |
| ui-stala | markerIdMap | apps/frontend/src/services/db.js | @anchor marker-id-map |
| ui-stala | userTasks (Dexie v5) | apps/frontend/src/services/db.js | @anchor dexie-user-tasks |
| ui-funkcja | rememberMarkerId | apps/frontend/src/services/db.js | @anchor remember-marker-id |
| ui-funkcja | resolveMarkerId | apps/frontend/src/services/db.js | @anchor resolve-marker-id |
| ui-funkcja | getOrphanedAttachments | apps/frontend/src/services/repos/outboxRepo.js | @anchor get-orphaned-attachments |
| ui-funkcja | markOrphaned | apps/frontend/src/services/repos/outboxRepo.js | @anchor mark-outbox-orphaned |
| ui-funkcja | reassignOrphanedAttachment | apps/frontend/src/services/repos/outboxRepo.js | @anchor reassign-orphaned-attachment |
| ui-stala | KEEP | apps/frontend/src/services/sync/syncOutbox.js | @anchor outbox-keep |
| ui-stala | WARN_AFTER_RETRIES | apps/frontend/src/services/repos/outboxRepo.js | @anchor warn-after-retries |
| ui-stala | MAX_RETRIES | apps/frontend/src/services/repos/outboxRepo.js | @anchor max-outbox-retries |
| ui-funkcja | bumpRetry | apps/frontend/src/services/repos/outboxRepo.js | @anchor bump-outbox-retry |
| ui-funkcja | getStuckAttachments | apps/frontend/src/services/repos/outboxRepo.js | @anchor get-stuck-attachments |
| ui-funkcja | resetRetries | apps/frontend/src/services/repos/outboxRepo.js | @anchor reset-outbox-retries |
| ui-sekcja | SyncWarningBanner | apps/frontend/src/components/shared/SyncWarningBanner.jsx | @anchor sync-warning-banner |
| ui-funkcja | retryNow | apps/frontend/src/components/shared/SyncWarningBanner.jsx | @anchor sync-warning-retry-now |
| ui-stala | MAX_ATTACHMENT_BYTES | apps/frontend/src/config.js | @anchor max-attachment-bytes |
| ui-funkcja | formatBytes | apps/frontend/src/config.js | @anchor format-bytes |
| ui-funkcja | markBlocked | apps/frontend/src/services/repos/outboxRepo.js | @anchor mark-outbox-blocked |
| ui-funkcja | getBlockedAttachments | apps/frontend/src/services/repos/outboxRepo.js | @anchor get-blocked-attachments |
| ui-stan | blocked | apps/frontend/src/components/shared/SyncWarningBanner.jsx | @anchor sync-warning-blocked |
| ui-funkcja | dropBlocked | apps/frontend/src/components/shared/SyncWarningBanner.jsx | @anchor sync-warning-drop-blocked |
| ui-stan | uploadError | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor marker-upload-error |
| ui-sekcja | UploadErrorEl | apps/frontend/src/components/shared/MarkerDetailsPanel.jsx | @anchor upload-error-el |
| back-stala | UPLOAD_DIR | apps/backend/src/schematics/upload.storage.ts | @anchor schematics-upload-dir |
| back-stala | MAX_UPLOAD_BYTES | apps/backend/src/schematics/upload.storage.ts | @anchor max-upload-bytes |
| back-stala | schematicsUploadOptions | apps/backend/src/schematics/upload.storage.ts | @anchor schematics-upload-options |

### Moduł QaTreeView (wspólny widok Q&A drzewa)

#### Frontend (`apps/frontend/src/components/shared/wbs/QaTreeView.jsx` + sync offline)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | QaTreeView | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor qa-tree-view |
| ui-stan | qaFilter | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor qa-tree-filter |
| ui-stan | queuedIds | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor qa-queued-ids |
| ui-funkcja | persistNodeQa | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor persist-node-qa |
| ui-stan | mailQuestions | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor qa-tree-mail-questions |
| ui-funkcja | openMail | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor open-qa-tree-mail |
| ui-funkcja | applyMailSent | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor apply-qa-tree-mail-sent |
| ui-stan | mailReplies | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor qa-tree-mail-replies |
| ui-funkcja | answerFromMail | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor answer-qa-tree-from-mail |
| ui-input | GrowingTextarea | apps/frontend/src/components/shared/wbs/QaTreeView.jsx | @anchor growing-textarea |
| ui-funkcja | enqueueWbsQa | apps/frontend/src/services/repos/outboxRepo.js | @anchor enqueue-wbs-qa |
| ui-funkcja | getPendingByType | apps/frontend/src/services/repos/outboxRepo.js | @anchor get-pending-by-type |
| ui-stala | WBS_QA | apps/frontend/src/services/sync/syncOutbox.js | @anchor wbs-qa-outbox-type |
| ui-stala | USER_TASK_STATUS | apps/frontend/src/services/sync/syncOutbox.js | @anchor outbox-user-task-status |
| ui-stan | qaTreeOpen (SchematTab) | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-qa-tree-open |
| ui-stan | qaTreeOpen (UnifiedWbsPanel) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor wbs-qa-tree-open |
| ui-stan | qaHighlightReplyIds | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor qa-highlight-reply-ids |
| ui-funkcja | resolveOfferTokens | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor resolve-offer-tokens |

### Moduł WBS

#### Schema (Prisma — `apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | WbsNode | apps/backend/prisma/schema.prisma | @anchor wbs-node |
| schema-model | WbsNodeMaterial | apps/backend/prisma/schema.prisma | @anchor wbs-node-material |
| schema-model | WbsLeafDefaults | apps/backend/prisma/schema.prisma | @anchor wbs-leaf-defaults-model |
| schema-pole | WbsLeafDefaults.nodeId | apps/backend/prisma/schema.prisma | @anchor wbs-leaf-defaults-node-id |
| schema-pole | WbsLeafDefaults.data | apps/backend/prisma/schema.prisma | @anchor wbs-leaf-defaults-data |
| schema-pole | WbsNode.id | apps/backend/prisma/schema.prisma | @anchor wbs-node-id |
| schema-pole | WbsNode.parentId | apps/backend/prisma/schema.prisma | @anchor wbs-node-parent-id |
| schema-pole | WbsNode.nodeId | apps/backend/prisma/schema.prisma | @anchor wbs-node-node-id |
| schema-pole | WbsNode.versionId | apps/backend/prisma/schema.prisma | @anchor wbs-node-version-id |
| schema-pole | WbsNode.name | apps/backend/prisma/schema.prisma | @anchor wbs-node-name |
| schema-pole | WbsNode.type | apps/backend/prisma/schema.prisma | @anchor wbs-node-type |
| schema-pole | WbsNode.status | apps/backend/prisma/schema.prisma | @anchor wbs-node-status |
| schema-pole | WbsNode.owner | apps/backend/prisma/schema.prisma | @anchor wbs-node-owner |
| schema-pole | WbsNode.resources | apps/backend/prisma/schema.prisma | @anchor wbs-node-resources |
| schema-pole | WbsNode.cost | apps/backend/prisma/schema.prisma | @anchor wbs-node-cost |
| schema-pole | WbsNode.tags | apps/backend/prisma/schema.prisma | @anchor wbs-node-tags |
| schema-pole | WbsNode.qa | apps/backend/prisma/schema.prisma | @anchor wbs-node-qa |
| schema-pole | WbsNode.sortOrder | apps/backend/prisma/schema.prisma | @anchor wbs-node-sort-order |
| schema-pole | WbsNode.budgetType | apps/backend/prisma/schema.prisma | @anchor wbs-node-budget-type |
| schema-pole | WbsNode.unit | apps/backend/prisma/schema.prisma | @anchor wbs-node-unit |
| schema-pole | WbsNode.unitCost | apps/backend/prisma/schema.prisma | @anchor wbs-node-unit-cost |
| schema-pole | WbsNode.quantity | apps/backend/prisma/schema.prisma | @anchor wbs-node-quantity |
| schema-pole | WbsNode.totalCost | apps/backend/prisma/schema.prisma | @anchor wbs-node-total-cost |
| schema-pole | WbsNode.margin | apps/backend/prisma/schema.prisma | @anchor wbs-node-margin |
| schema-pole | WbsNode.discount | apps/backend/prisma/schema.prisma | @anchor wbs-node-discount |
| schema-pole | WbsNode.unitPrice | apps/backend/prisma/schema.prisma | @anchor wbs-node-unit-price |
| schema-pole | WbsNode.totalPrice | apps/backend/prisma/schema.prisma | @anchor wbs-node-total-price |
| schema-pole | WbsNode.comment | apps/backend/prisma/schema.prisma | @anchor wbs-node-comment |
| schema-pole | WbsNode.strategy | apps/backend/prisma/schema.prisma | @anchor wbs-node-strategy |
| ui-funkcja | BranchStrategyField | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor branch-strategy-field |
| schema-pole | WbsNode.phase | apps/backend/prisma/schema.prisma | @anchor wbs-node-phase |
| schema-pole | WbsNode.ganttStart | apps/backend/prisma/schema.prisma | @anchor wbs-node-gantt-start |
| schema-pole | WbsNode.ganttEnd | apps/backend/prisma/schema.prisma | @anchor wbs-node-gantt-end |
| schema-relacja | WbsNode.parent | apps/backend/prisma/schema.prisma | @anchor wbs-node-parent |
| schema-relacja | WbsNode.children | apps/backend/prisma/schema.prisma | @anchor wbs-node-children |
| schema-relacja | WbsNode.node | apps/backend/prisma/schema.prisma | @anchor wbs-node-node |
| schema-relacja | WbsNode.version | apps/backend/prisma/schema.prisma | @anchor wbs-node-version |
| schema-relacja | WbsNode.materialAllocations | apps/backend/prisma/schema.prisma | @anchor wbs-node-material-allocations |
| schema-relacja | WbsNode.materialCard | apps/backend/prisma/schema.prisma | @anchor wbs-node-material-card |
| schema-relacja | WbsNode.userTasks | apps/backend/prisma/schema.prisma | @anchor wbs-node-user-tasks |
| schema-pole | WbsNodeMaterial.wbsNodeId | apps/backend/prisma/schema.prisma | @anchor wbs-node-material-wbs-node-id |
| schema-pole | WbsNodeMaterial.materialId | apps/backend/prisma/schema.prisma | @anchor wbs-node-material-material-id |
| schema-pole | WbsNodeMaterial.quantity | apps/backend/prisma/schema.prisma | @anchor wbs-node-material-quantity |

#### Backend (`apps/backend/src/wbs-nodes/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-controller | WbsNodesController | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-controller |
| back-modul | WbsNodesModule | apps/backend/src/wbs-nodes/wbs-nodes.module.ts | @anchor wbs-nodes-module |
| back-serwis | WbsNodesService | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-service |
| back-serwis | ExtraOrderNotifierService | apps/backend/src/notifications/extra-order-notifier.service.ts | @anchor notify-extra-order |
| back-stala | EXTRA_ORDER_STATUS | apps/backend/src/notifications/extra-order-notifier.service.ts | @anchor extra-order-status |
| back-stala | EXTRA_ORDER_NOTIFICATION_TYPE | apps/backend/src/notifications/extra-order-notifier.service.ts | @anchor extra-order-notification-type |
| back-funkcja | resolveOrderNodeId | apps/backend/src/notifications/extra-order-notifier.service.ts | @anchor extra-order-resolve-order-node |
| back-funkcja | logisticiansForOrder | apps/backend/src/notifications/extra-order-notifier.service.ts | @anchor extra-order-logisticians |
| back-funkcja | statusBefore (karta) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-extra-order-hook |
| back-funkcja | statusBefore (węzeł) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-extra-order-hook |
| back-typ | QaPair | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor qa-pair |
| back-typ | WbsTreeItem | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-tree-item |
| back-endpoint | GET /wbs-nodes/unified/:nodeId | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-unified-get |
| back-endpoint | POST /wbs-nodes/unified/:nodeId | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-unified-post |
| back-endpoint | POST /ai/offer-budget-check | apps/backend/src/ai/ai.controller.ts | @anchor offer-budget-check-endpoint |
| back-endpoint | GET /ai/offer-budget-check/latest | apps/backend/src/ai/ai.controller.ts | @anchor offer-budget-check-latest-endpoint |
| back-funkcja | AiService.startOfferBudgetCheck | apps/backend/src/ai/ai.service.ts | @anchor start-offer-budget-check |
| back-funkcja | AiService.getLatestOfferBudgetCheck | apps/backend/src/ai/ai.service.ts | @anchor get-latest-offer-budget-check |
| back-funkcja | AiService.runOfferBudgetJob | apps/backend/src/ai/ai.service.ts | @anchor run-offer-budget-job |
| back-funkcja | AiService.findUnitCostMismatches | apps/backend/src/ai/ai.service.ts | @anchor find-unit-cost-mismatches |
| back-funkcja | offerAiReportFilename | apps/backend/src/ai/offer-ai-report.ts | @anchor offer-ai-report-filename |
| back-funkcja | buildOfferAiReportHtml | apps/backend/src/ai/offer-ai-report.ts | @anchor build-offer-ai-report-html |
| back-stala | OFFER_AI_SEVERITY | apps/backend/src/ai/offer-ai-report.ts | @anchor offer-ai-severity-labels |
| back-stala | OFFER_AI_CATEGORY | apps/backend/src/ai/offer-ai-report.ts | @anchor offer-ai-category-labels |
| schema-model | OfferAiAnalysis | apps/backend/prisma/schema.prisma | @anchor offer-ai-analysis |
| schema-pole | OfferAiAnalysis.status | apps/backend/prisma/schema.prisma | @anchor offer-ai-analysis-status |
| schema-pole | OfferAiAnalysis.result | apps/backend/prisma/schema.prisma | @anchor offer-ai-analysis-result |
| schema-pole | OfferAiAnalysis.documentId | apps/backend/prisma/schema.prisma | @anchor offer-ai-analysis-document-id |
| back-funkcja | AiService.checkOfferVsBudget | apps/backend/src/ai/ai.service.ts | @anchor check-offer-vs-budget |
| ui-modal | OfferAiCheckModal | apps/frontend/src/components/shared/wbs/OfferAiCheckModal.jsx | @anchor offer-ai-check-modal |
| ui-stala | OFFER_AI_SEVERITY / OFFER_AI_CATEGORY | apps/frontend/src/components/shared/wbs/OfferAiCheckModal.jsx | @anchor offer-ai-check-labels |
| ui-stan | offerAiState / offerAiOpen | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor offer-ai-check |
| ui-funkcja | loadOfferAiState | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor load-offer-ai-state |
| ui-modal | OfferAiToast | apps/frontend/src/components/shared/OfferAiToast.jsx | @anchor offer-ai-toast |
| ui-modal | OfferAiToast (montaż w MainLayout) | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor offer-ai-toast-mount |
| ui-funkcja | buildOfferAiPayload | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor build-offer-ai-payload |
| ui-funkcja | runOfferAiCheck | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor run-offer-ai-check |
| ui-funkcja | appendOfferAiCheckSheet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor append-offer-ai-check-sheet |
| ui-przycisk | Analiza AI vs budżet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor offer-ai-check-button |
| ui-hook | DocumentationSidebar — nasłuch `documents-changed` | apps/frontend/src/components/Documentation/DocumentationSidebar.jsx | @anchor docs-sidebar-documents-changed |
| back-endpoint | POST /wbs-nodes | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-create |
| back-endpoint | PATCH /wbs-nodes/:id | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-update |
| back-endpoint | PATCH /wbs-nodes/gantt-dates/batch (zbiorczy zapis dat Harmonogramu) | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-gantt-dates-batch |
| back-endpoint | GET /wbs-nodes/milestones/baseline/:nodeId (daty baseline milestone'ów) | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-milestones-baseline |
| back-funkcja | getMilestonesBaseline (zaakceptowana wersja + stan „przed” z AuditLog po akceptacji) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-milestones-baseline-service |
| back-funkcja | updateGanttDatesBatch (transakcja + jeden wpis AuditLog `WbsNode.ganttDates`) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-gantt-dates-batch-service |
| back-endpoint | POST /wbs-nodes/milestone (szybkie dodanie milestone'a pod gałęzią) | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-create-milestone |
| ui-funkcja | dodajMilestoneApi — wywołanie POST /wbs-nodes/milestone (dzień, beforeId, wersja zakładki) | apps/frontend/src/components/shared/wbs/milestoneApi.js | @anchor dodaj-milestone-api |
| ui-funkcja | dataIsoLokalna — YYYY-MM-DD w czasie lokalnym (pole daty) | apps/frontend/src/components/shared/wbs/milestoneApi.js | @anchor data-iso-lokalna |
| ui-funkcja | miejsceMilestona — beforeId nowego milestone'a z dat widocznych na Harmonogramie | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor miejsce-milestona |
| ui-funkcja | domyslnaDataMs — domyślna data milestone'a z drzewa (koniec zapisanych dat gałęzi) | apps/frontend/src/components/Layout/DrzewoPlanu.jsx | @anchor drzewo-planu-data-ms |
| ui-funkcja | navZIndeksu — milestone'y jako wiersze ◆ drzewa w kolejności gałęzi | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor nav-z-indeksu-milestony |
| ui-formularz | „+◆” przy gałęzi w drzewie: nazwa + data, Enter/Esc | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-nowy-ms |
| ui-stala | widoczne — filtr drzewa gałęzi frazą `nav.fraza` (trafienia + droga do nich, rozwinięte) | apps/frontend/src/components/Layout/SidebarBranchTree.jsx | @anchor sidebar-branch-tree-szukaj |
| ui-funkcja | dodajMsRef — milestone w Planowaniu: czeka na zapis Struktury, POST, przeładowanie drzewa | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor planowanie-dodaj-ms |
| ui-propsy | onDodajMs / galazWprostId — klik w dzień wiersza gałęzi Harmonogramu = nowy milestone | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-dodaj-ms |
| ui-formularz | okienko nazwy nowego milestone'a przy klikniętym dniu | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-okno-nowego-ms |
| ui-stala | style okienka nowego milestone'a (.hg-nowy-ms) | apps/frontend/src/components/shared/harmonogram/harmonogram.css | @anchor harmonogram-nowy-ms-css |
| ui-propsy | onDodajMilestone — Harmonogram Planowania liczy beforeId i dodaje milestone | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-dodaj-ms |
| ui-propsy | processNodeId / zakresIds / onOtworzZadanie — przycisk „Harmonogram zadań”, zakres węzłów widoku, własny formularz zadania | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-zadania-propsy |
| ui-stan | trybZadan — „Harmonogram zadań”: wiersze = zadania (UserTask) zamówienia zamiast pozycji WBS, zapamiętany w sesji | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-tryb-zadan |
| ui-funkcja | lewaZadania / prawaZadania — wiersz zadania: tytuł, Od–Do, status, odpowiedzialny; pasek albo znacznik terminu | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-wiersz-zadania |
| ui-funkcja | noweZadanie — nowe zadanie z Harmonogramu: klik w dzień wiersza gałęzi albo „+ Zadanie” (węzeł podpowiedziany, Od = dzień) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-nowe-zadanie |
| ui-funkcja | zapiszZadanie — puszczenie przeciąganego paska zadania: podgląd od razu, PATCH dat, błąd/brak prawa cofa | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-zapisz-zadanie |
| ui-funkcja | prawaZadania (drag) — przeciąganie paska zadania i krawędzi Od / Do, znacznik terminu tylko przesuwa | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-drag-zadania |
| ui-funkcja | zadanieZHarmonogramu — formularz zadania z Harmonogramu w Realizacji (edycja albo nowe z datą, węzeł niezablokowany) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zadanie-z-harmonogramu |
| ui-stala | harmonogram-zadania-css (kolory pasków wg statusu zadania, znacznik terminu, po terminie) | apps/frontend/src/components/shared/harmonogram/harmonogram.css | @anchor harmonogram-zadania-css |
| ui-hook | useZadaniaHarmonogramu — zadania zamówienia (GET /my-tasks/project/:id?status=ALL), odświeżane po user-tasks-changed | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor use-zadania-harmonogramu |
| ui-funkcja | zadanieNaOs — zadanie → wiersz osi (Od..Do po dniach, jedna data = `_termin`) | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor zadanie-na-os |
| ui-funkcja | grupujZadania — zadania w gałęziach Harmonogramu wg `wbsPath`, zawężenie do zakresu, licznik bez dat | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor grupuj-zadania |
| ui-funkcja | mojeId — id zalogowanego z tokenu | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor moje-id-zadan |
| ui-funkcja | mozePrzesunac — daty zadania zmienia odpowiedzialny albo zlecający | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor moze-przesunac-zadanie |
| ui-funkcja | przesunZadanie — nowe plannedStart/plannedEnd po przeciągnięciu o N dni (godziny zostają) | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor przesun-zadanie |
| ui-funkcja | zapiszDatyZadania — PATCH /my-tasks/:id z datami; count 0 = brak prawa edycji | apps/frontend/src/components/shared/harmonogram/harmonogramZadania.js | @anchor zapisz-daty-zadania |
| ui-propsy | nodeId — zamówienie dla przycisku „Harmonogram zadań” w Planowaniu | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-node-id |
| ui-funkcja | dodajMs — milestone w Realizacji (wersja baseline, beforeId z planu, fetchAll) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-dodaj-ms |
| ui-przycisk | „+◆” w wierszu gałęzi Struktury (Nowy milestone z datą końca robót) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-dodaj-ms |
| back-funkcja | createMilestone — węzeł z datą, miejsce w kolejności wg daty, transakcja + AuditLog `WbsNode.milestone` | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-create-milestone-service |
| back-funkcja | getMilestonesBaseline — milestone dodany po akceptacji: `nowy`, bez dat baselinu | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-milestones-baseline-nowy |
| back-endpoint | PATCH /wbs-nodes/:id/budget | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-update-budget |
| back-endpoint | DELETE /wbs-nodes/:id | apps/backend/src/wbs-nodes/wbs-nodes.controller.ts | @anchor wbs-nodes-delete |

#### Backend — wersjonowanie (`common/`, `ai/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | normalizeManufacturer | apps/backend/src/common/normalize.util.ts | @anchor normalize-manufacturer |
| back-funkcja | normalizeWbsName | apps/backend/src/common/normalize.util.ts | @anchor normalize-wbs-name |
| back-funkcja | normalizeNameIn | apps/backend/src/prisma/prisma.service.ts | @anchor normalize-wbs-name-data |
| back-funkcja | PrismaService.$use (normalizacja nazw WBS) | apps/backend/src/prisma/prisma.service.ts | @anchor prisma-wbs-name-middleware |
| back-funkcja | flattenForInsert (totale nowego węzła) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-flatten-insert-totals |
| back-funkcja | updateNode (totale po zmianie ilości) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-quantity-totals |
| back-funkcja | normalizeVersionId | apps/backend/src/common/version.util.ts | @anchor normalize-version-id |
| back-funkcja | resolveVersionId | apps/backend/src/common/version.util.ts | @anchor resolve-version-id |
| back-funkcja | cloneVersionData | apps/backend/src/ai/versioning.service.ts | @anchor clone-version-data |
| back-funkcja | VersioningService.moveTasksToVersion | apps/backend/src/ai/versioning.service.ts | @anchor move-tasks-to-version |

#### Frontend — komponenty (`apps/frontend/src/components/shared/wbs/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | UnifiedWbsPanel | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor unified-wbs-panel |
| ui-sekcja | nagłówek sekcji (rozwinięta = stonowana zieleń) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor section-head |
| ui-sekcja | WbsMaterialsPanel | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-panel |
| ui-sekcja | MaterialRequirementsPanel | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor material-requirements-panel |
| ui-funkcja | nodeDurationMonths | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor node-duration-months |
| ui-funkcja | addCalendarMonths | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor add-calendar-months |
| ui-funkcja | isValidGanttDate | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor is-valid-gantt-date |
| ui-sekcja | TasksCalendarSection | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-section |
| ui-sekcja | ProjectItemsPanel | apps/frontend/src/components/shared/wbs/ProjectItemsPanel.jsx | @anchor project-items-panel |
| ui-tabela | BudgetTable | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-table |
| ui-funkcja | real (podsumowanie rzeczywiste) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-real-summary |
| ui-funkcja | purchaseUnitOf | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor purchase-unit-of |
| ui-sekcja | budget-oz-sums (fetch Oferta/Zakup do kafli KPI) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-table-oz-sums |
| ui-sekcja | budget-kpi-tiles (siatka kafli KPI Budżetu) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-kpi-tiles |
| ui-stan | showReal (wiersz „Rzeczywiste" tylko po akceptacji baseline) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-show-real |
| ui-funkcja | filteredSums (podsumowanie wierszy po filtrach) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-filtered-sums |
| ui-stan | hasActiveFilter (czy jakikolwiek filtr kolumnowy aktywny) | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-has-active-filter |
| ui-sekcja | stopka „Wartość zafiltrowana" tabeli Budżet | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-filtered-footer |
| ui-input | AutoResizeTextarea | apps/frontend/src/components/shared/wbs/AutoResizeTextarea.jsx | @anchor auto-resize-textarea |
| ui-funkcja | composeProposalName | apps/frontend/src/components/shared/wbs/proposalName.js | @anchor compose-proposal-name |
| ui-funkcja | addManual (galaz bez nazwy handlowej) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor manual-proposal-name-fallback |
| ui-stan | manualError | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor manual-proposal-error |
| ui-input | WbsNameAutocomplete (pole Nazwa z podpowiedzią jak w Excelu) | apps/frontend/src/components/shared/wbs/WbsNameAutocomplete.jsx | @anchor wbs-name-autocomplete |
| ui-funkcja | buildNameSuggestionPool | apps/frontend/src/components/shared/wbs/wbsNameSuggest.js | @anchor build-name-suggestion-pool |
| ui-funkcja | findNameSuggestion | apps/frontend/src/components/shared/wbs/wbsNameSuggest.js | @anchor find-name-suggestion |
| ui-funkcja | pickTwinDefaults | apps/frontend/src/components/shared/wbs/wbsNameSuggest.js | @anchor pick-twin-defaults |
| ui-funkcja | applyTwinDefaults | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor apply-twin-defaults |
| ui-stan | twinFlash (podświetlenie pól przepisanych z bliźniaka) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor twin-flash |
| ui-funkcja | twinFlashClass | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor twin-flash-class |
| ui-funkcja | normalizeNameKey | apps/frontend/src/components/shared/wbs/wbsNameSuggest.js | @anchor normalize-name-key |
| ui-stala | MIN_PREFIX (próg długości prefiksu dla podpowiedzi nazwy) | apps/frontend/src/components/shared/wbs/wbsNameSuggest.js | @anchor wbs-name-min-prefix |
| ui-stan | nameSuggestionPool | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor name-suggestion-pool |
| ui-modal | ImageLightbox | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor image-lightbox |
| ui-stan | lightboxOpen | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor requirement-image-lightbox-open |
| ui-kolumna | comment (Komentarz w Materiałach) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-material-row-comment |
| ui-sekcja | OrderMaterialsView | apps/frontend/src/components/shared/LogistykaMaterialListsTab.jsx | @anchor logistyka-order-materials-view |
| back-endpoint | PATCH /material-requirements/proposals/:id/set-offer | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-set-offer |
| back-endpoint | PATCH /material-requirements/proposals/:id/set-purchase | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-set-purchase |
| back-endpoint | PATCH /material-requirements/proposals/:id/clear-purchase | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-clear-purchase |
| back-endpoint | GET /material-requirements/node/:nodeId/budget-sums | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-budget-sums |
| back-funkcja | setOffer | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-set-offer |
| back-funkcja | setPurchase | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-set-purchase |
| back-funkcja | materializePurchaseCopy | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-materialize-purchase-copy |
| back-funkcja | clearPurchase | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-clear-purchase |
| back-funkcja | budgetSums | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-budget-sums |
| schema-pole | ProductProposal.isOffer | apps/backend/prisma/schema.prisma | @anchor product-proposal-is-offer |
| schema-pole | ProductProposal.isPurchase | apps/backend/prisma/schema.prisma | @anchor product-proposal-is-purchase |
| schema-pole | ProductProposal.purchasePriceNetto | apps/backend/prisma/schema.prisma | @anchor product-proposal-purchase-price-netto |
| ui-dropdown | FilterDropdown (wielowybór kolumny słownikowej — Budżet i Realizacja) | apps/frontend/src/components/shared/wbs/FilterDropdown.jsx | @anchor filter-dropdown |
| ui-tabela | WBSHybridTable | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-table |
| ui-stala | kolor kręgosłupa szuflady gałęzi | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-branch-spine |
| ui-stala | CSS szuflady rozwiniętej gałęzi | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-drawer-css |
| ui-stala | CSS ramki rozwiniętego liścia materiałowego | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-leaf-open-css |
| ui-funkcja | hasOpenBranchBelow | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor has-open-branch-below |
| ui-funkcja | sumChildrenCost | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor sum-children-cost |
| ui-funkcja | sumChildrenOfferPrice | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor sum-children-offer-price |
| ui-kolumna | wbs-offer-price-cell | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-offer-price-cell |
| ui-input | wbs-margin-input | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-margin-input |
| ui-funkcja | findDepth | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor find-depth |
| ui-funkcja | buildFuelLeaf | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor build-fuel-leaf |
| ui-funkcja | ensureFuelLeaf | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor ensure-fuel-leaf |
| ui-funkcja | subtreeHasFuel | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor subtree-has-fuel |
| ui-stala | PRICED_LEAF_TYPES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor priced-leaf-types |
| ui-stala | ZERO_ORDER_DEFAULTS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor zero-order-defaults |
| ui-funkcja | orderDefaultsFrom | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor order-defaults-from |
| ui-funkcja | leafDefaultsMissing | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor leaf-defaults-missing |
| ui-stan | leafDefaultsForced | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor leaf-defaults-forced |
| ui-stan | leafDefaultsDraftMissing | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor leaf-defaults-draft-missing |
| ui-input | leaf-defaults-distance-row | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor leaf-defaults-distance-row |
| ui-input | wbs-unit-cost-input | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-unit-price-input |
| ui-funkcja | zmiana typu na milestone (czyści jednostkę i cenę) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-type-milestone |
| ui-input | daty milestone'a od/do (kolumny Ilość/Jednostka → ganttStart/ganttEnd) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-milestone-dates |
| ui-stan | matReqByWbsId | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mat-req-by-wbs-id |
| ui-stan | matReqByName | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mat-req-by-name |
| ui-stan | matReqsLoaded | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mat-reqs-loaded |
| ui-stan | reloadSeq | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mat-req-reload-seq |
| ui-stan | fetchMatSeq | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor fetch-mat-seq |
| ui-stan | refreshCardsSeq | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor refresh-cards-seq |
| ui-stan | tableWrapperRef | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor grid-nav-table-ref |
| ui-stan | navRowOrder | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor grid-nav-row-order |
| ui-stala | GRID_COLUMN_ORDER | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor grid-nav-column-order |
| ui-funkcja | handleGridKeyDown | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor handle-grid-key-down |
| ui-sekcja | QaBranchView | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor qa-branch-view |
| ui-sekcja | WbsTasksDrawer | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-tasks-drawer |
| ui-stan | nodeDrawerTab | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor node-drawer-tab |
| ui-funkcja | toggleDrawerTab | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor toggle-drawer-tab |
| ui-hook | zamykanie szuflad klikiem poza (useEffect) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-outside-click-close |
| ui-funkcja | toggleMaterialCard | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor toggle-material-card |
| ui-stala | DRAWER_STATUS_COLOR / drawerStatusKey / qaSummary | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor drawer-status-color |
| ui-stan | taskSummary | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-task-summary |
| ui-funkcja | loadTaskSummary | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor load-task-summary |
| ui-stan | chatSummary | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-summary |
| ui-funkcja | loadChatSummary | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor load-chat-summary |
| ui-stan | branchChatUnread | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor branch-chat-unread |
| ui-ikona | ikona czatu gałęzi (MessageCircle) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-icon |
| ui-zakladka | WbsChatDrawer | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-drawer |
| ui-stala | CHAT_IMAGE_MAX_BYTES (front) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor chat-image-max-bytes-front |
| ui-stala | chatImageCache | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor chat-image-cache |
| ui-funkcja | ChatImage | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor chat-image |
| ui-funkcja | uploadImages | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor upload-chat-images |
| ui-funkcja | groupChatThreads | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor group-chat-threads |
| ui-stan | replyTo (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-reply-to |
| ui-stan | unreadThreads (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-unread-threads |
| ui-lista | lista wątków czatu (gałąź główna) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-thread-list |
| ui-dropdown | „Nowy wątek w…” (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-new-thread-picker |
| ui-stala | wysokość szuflady czatu (50vh) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-drawer-height |
| ui-stan | threadStatuses (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-thread-statuses |
| ui-stan | showArchived (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-show-archived |
| ui-funkcja | setThreadStatus (WbsChatDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor set-thread-status |
| ui-sekcja | nagłówek wątku czatu (status + zamknij/otwórz) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-thread-header |
| ui-stala | DRAWER.chatBar | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor drawer-chat-bar |
| schema-pole | Comment.wbsNodeId | apps/backend/prisma/schema.prisma | @anchor comment-wbs-node-id |
| schema-pole | Comment.qaId | apps/backend/prisma/schema.prisma | @anchor comment-qa-id |
| schema-pole | Comment.images | apps/backend/prisma/schema.prisma | @anchor comment-images |
| schema-model | WbsChatThread | apps/backend/prisma/schema.prisma | @anchor wbs-chat-thread |
| schema-pole | WbsChatThread.status | apps/backend/prisma/schema.prisma | @anchor wbs-chat-thread-status |
| back-funkcja | markReadByWbsNode | apps/backend/src/comments/comments.service.ts | @anchor mark-read-by-wbs-node |
| back-funkcja | getWbsChatSummary | apps/backend/src/comments/comments.service.ts | @anchor get-wbs-chat-summary |
| back-endpoint | GET /comments/order/:orderId/wbs-summary | apps/backend/src/comments/comments.controller.ts | @anchor get-wbs-chat-summary-endpoint |
| back-funkcja | getMyWbsChatThreads | apps/backend/src/comments/comments.service.ts | @anchor get-my-wbs-chat-threads |
| back-endpoint | GET /comments/my-threads | apps/backend/src/comments/comments.controller.ts | @anchor get-my-wbs-chat-threads-endpoint |
| back-funkcja | getMyChatOrders | apps/backend/src/comments/comments.service.ts | @anchor get-my-chat-orders |
| back-endpoint | GET /comments/my-orders | apps/backend/src/comments/comments.controller.ts | @anchor get-my-chat-orders-endpoint |
| back-funkcja | getChatNodes | apps/backend/src/comments/comments.service.ts | @anchor get-chat-nodes |
| back-endpoint | GET /comments/order/:orderId/chat-nodes | apps/backend/src/comments/comments.controller.ts | @anchor get-chat-nodes-endpoint |
| back-funkcja | getMyChatNodes | apps/backend/src/comments/comments.service.ts | @anchor get-my-chat-nodes |
| back-endpoint | GET /comments/my-chat-nodes | apps/backend/src/comments/comments.controller.ts | @anchor get-my-chat-nodes-endpoint |
| back-stala | CHAT_IMAGE_DIR | apps/backend/src/comments/chat-image.storage.ts | @anchor chat-image-dir |
| back-stala | CHAT_IMAGE_MAX_BYTES | apps/backend/src/comments/chat-image.storage.ts | @anchor chat-image-max-bytes |
| back-stala | CHAT_IMAGE_NAME_RE | apps/backend/src/comments/chat-image.storage.ts | @anchor chat-image-name-re |
| back-stala | chatImageUploadOptions | apps/backend/src/comments/chat-image.storage.ts | @anchor chat-image-upload-options |
| back-endpoint | POST /comments/order/:orderId/images | apps/backend/src/comments/comments.controller.ts | @anchor upload-chat-image-endpoint |
| back-endpoint | GET /comments/images/:fileName | apps/backend/src/comments/comments.controller.ts | @anchor get-chat-image-endpoint |
| back-funkcja | getBranchNodeNames | apps/backend/src/comments/comments.service.ts | @anchor get-branch-node-names |
| back-funkcja | getWbsChatThreads | apps/backend/src/comments/comments.service.ts | @anchor get-wbs-chat-threads |
| back-funkcja | setWbsChatThreadStatus | apps/backend/src/comments/comments.service.ts | @anchor set-wbs-chat-thread-status |
| back-endpoint | GET /comments/order/:orderId/threads | apps/backend/src/comments/comments.controller.ts | @anchor get-wbs-chat-threads-endpoint |
| back-endpoint | PATCH /comments/order/:orderId/threads/:wbsNodeId | apps/backend/src/comments/comments.controller.ts | @anchor set-wbs-chat-thread-status-endpoint |
| ui-funkcja | normalizeLowerText | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor normalize-lower-text |
| ui-stan | alarmTaskId (WbsTasksDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-task-alarm-task-id |
| ui-stan | modal (WbsTasksDrawer) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-task-modal |
| ui-stala | wbs-drawer-focus (WBS_BRANCH_CSS) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-drawer-focus-css |
| ui-funkcja | openMyTasksOnLoad (App.handleLogin) | apps/frontend/src/App.jsx | @anchor open-my-tasks-after-login |
| back-funkcja | createReminder — termin = koniec serii | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-cyclic-end-as-deadline |
| ui-funkcja | user-tasks-changed (window.fetch wrapper) | apps/frontend/src/App.jsx | @anchor user-tasks-changed-event |
| ui-funkcja | alarmEndForDeadline | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor alarm-end-for-deadline |
| ui-funkcja | buildStrategyTasksQaPdfArtifact | apps/frontend/src/utils/strategyTasksQaPdfExport.js | @anchor build-strategy-tasks-qa-pdf-artifact |
| ui-input | Nowe pytanie (QaCell) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor qa-new-question |
| ui-funkcja | isUserTaskOnDay | apps/frontend/src/components/Mobile/MobileDashboard.jsx | @anchor mobile-user-task-on-day |
| ui-funkcja | handleStatusChange (MobileDashboard) | apps/frontend/src/components/Mobile/MobileDashboard.jsx | @anchor mobile-task-status-change |
| ui-hook | useCachedUserTasks | apps/frontend/src/hooks/useCachedUserTasks.js | @anchor use-cached-user-tasks |
| ui-funkcja | replaceMyUserTasks | apps/frontend/src/services/repos/userTasksRepo.js | @anchor replace-my-user-tasks |
| ui-funkcja | getAllUserTasks | apps/frontend/src/services/repos/userTasksRepo.js | @anchor get-all-user-tasks |
| ui-stala | EXTRA_CSS (eksport strategia/zadania/Q&A) | apps/frontend/src/utils/strategyTasksQaPdfExport.js | @anchor strategy-tasks-qa-pdf-css |
| ui-funkcja | fetchProjectTasks | apps/frontend/src/utils/strategyTasksQaPdfExport.js | @anchor fetch-project-tasks-all |
| ui-funkcja | strategyTasksQaPdfExport (moduł) | apps/frontend/src/utils/strategyTasksQaPdfExport.js | @anchor strategy-tasks-qa-pdf-export |
| ui-przycisk | Strategia + zadania + Q&A | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor strategy-tasks-qa-pdf-button |
| ui-stan | projectTasks | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-project-tasks |
| ui-funkcja | fetchProjectTasks | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-fetch-project-tasks |
| ui-sekcja | pasek akcji pod nazwą węzła WBS | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-node-action-bar |
| ui-funkcja | collectBranchQa | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor collect-branch-qa |
| ui-funkcja | collectBranchNames | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor collect-branch-names |
| ui-funkcja | collectBranchStrategyEntries | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor collect-branch-strategy-entries |
| ui-funkcja | composeBranchStrategy | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor compose-branch-strategy |
| ui-funkcja | saveLeafStrategy | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor save-leaf-strategy |
| ui-funkcja | recomposeBranchStrategyAfterDelete | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor recompose-branch-strategy-after-delete |
| ui-stala | canFullscreen | apps/frontend/src/components/shared/SchematTab.jsx | @anchor schemat-can-fullscreen |
| ui-stan | isLandscape (SchematicViewer) | apps/frontend/src/components/shared/SchematicViewer.jsx | @anchor schemat-is-landscape |
| ui-funkcja | goToAdjacentSchematic | apps/frontend/src/components/shared/SchematicViewer.jsx | @anchor schemat-go-to-adjacent |
| ui-przycisk | przewijanie plikow schematu (prev/next) | apps/frontend/src/components/shared/SchematicViewer.jsx | @anchor schemat-file-nav-buttons |
| ui-funkcja | handleNodeExpand | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-node-expand-refresh |
| ui-widok | CalendarView | apps/frontend/src/components/shared/wbs/CalendarView.jsx | @anchor calendar-view |
| ui-karta | ProductCard | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card |
| ui-propsy | ProductCard.offerLocked | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card-offer-lock |
| ui-modal | OfferPartsModal (cena z kilku pozycji / całej oferty) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor offer-parts-modal |
| ui-funkcja | saveOfferParts | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor save-offer-parts |
| ui-input | pole „Kod EAN" w karcie produktu | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card-ean |
| schema-pole | MaterialRequirement.ean (kod EAN pozycji) | apps/backend/prisma/schema.prisma | @anchor mat-req-ean |
| schema-pole | Material.ean (kod EAN produktu katalogowego) | apps/backend/prisma/schema.prisma | @anchor material-ean |
| back-funkcja | odczyt EAN — kod pozycji przed katalogowym | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-ean-read |
| back-funkcja | zapis EAN — pozycja + katalog | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-ean-write |
| back-funkcja | oferent z auto-wybranej propozycji na kartę | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-pick-supplier-up |
| ui-funkcja | odmowa backendu zatrzymuje wybór propozycji | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-select-rejected |
| ui-karta | ProductCard w rozwinięciu wiersza Materiałów | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-product-card |
| ui-stala | GROUP_SPINE (kręgosłup rozwiniętej pozycji) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-group-spine |
| ui-stala | CARD_SURFACE (płaszczyzna karty produktu) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-card-surface |
| ui-stan | imageHover (ProductCard) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-image-hover |
| ui-stala | TOTAL_COLS | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-total-cols |
| ui-wiersz | domknięcie grupy rozwiniętej pozycji | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-group-cap |
| ui-sekcja | PurchasesBar (pasek „Zakupy / wykonanie") | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor purchases-bar |
| ui-stan | purchasesOpen (zwinięcie sekcji wpisów, localStorage) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-purchases-open |
| ui-funkcja | togglePurchases | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-toggle-purchases |
| ui-funkcja | entriesLabel | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor pl-entries-label |

#### Frontend — handlery `UnifiedWbsPanel.jsx`

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-funkcja | handleWbsExtract | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-wbs-extract |
| ui-funkcja | handleBudgetImportFileChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-budget-import-file-change |
| ui-funkcja | handleSaveHybridWBS | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-save-hybrid-wbs |
| ui-funkcja | handlePasteCloned | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-paste-cloned |
| ui-funkcja | handleRequirementAssignToWbs | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-requirement-assign-to-wbs |
| ui-funkcja | handleRequirementMerge | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-requirement-merge |
| ui-funkcja | handleExportPDF | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-export-pdf |
| ui-funkcja | validateBudgetPricing | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor validate-budget-pricing |
| ui-funkcja | guardPricingBeforeExport | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor guard-pricing-before-export |
| ui-funkcja | askPricingGap | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor ask-pricing-gap |
| ui-stan | exportNoPricesRef | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor export-no-prices |
| ui-stan | budgetCostsOnly | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor budget-costs-only |
| ui-stan | pricingGapPrompt | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor pricing-gap-prompt |
| ui-modal | modal braków w wycenie (eksport bez cen) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor pricing-gap-modal |
| ui-funkcja | validateMaterialConsistency | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor validate-material-consistency |
| ui-funkcja | guardMaterialConsistencyBeforeExport | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor guard-material-consistency-before-export |
| ui-funkcja | askMaterialConflict | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor ask-material-conflict |
| ui-stan | materialConflictPrompt | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor material-conflict-prompt |
| ui-modal | modal rozjazdu jednostek/typów materiałów | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor material-conflict-modal |
| ui-stan | materialUnifyChoices | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor material-unify-choices |
| ui-stan | materialUnifying | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor material-unifying |
| ui-funkcja | handleUnifyMaterialConflicts | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-unify-material-conflicts |
| ui-funkcja | startGuardedExcelExport | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor start-guarded-excel-export |
| ui-stan | queuedExport | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor queued-export |
| ui-stala | MONEY_HEADER_RE | apps/frontend/src/utils/exportWithoutPrices.js | @anchor money-header-re |
| ui-stala | NO_PRICES_NOTE | apps/frontend/src/utils/exportWithoutPrices.js | @anchor no-prices-note |
| ui-funkcja | noPricesFilename | apps/frontend/src/utils/exportWithoutPrices.js | @anchor no-prices-filename |
| ui-funkcja | stripPricesFromWorkbook | apps/frontend/src/utils/exportWithoutPrices.js | @anchor strip-prices-from-workbook |
| ui-funkcja | stripRevenueFromWorkbook | apps/frontend/src/utils/exportWithoutPrices.js | @anchor strip-revenue-from-workbook |
| ui-stala | REVENUE_HEADER_RE | apps/frontend/src/utils/exportWithoutPrices.js | @anchor revenue-header-re |
| ui-funkcja | costsOnlyFilename | apps/frontend/src/utils/exportWithoutPrices.js | @anchor costs-only-filename |
| ui-funkcja | stripPricesFromHtml | apps/frontend/src/utils/exportWithoutPrices.js | @anchor strip-prices-from-html |
| ui-funkcja | noPricesBannerHtml | apps/frontend/src/utils/exportWithoutPrices.js | @anchor no-prices-banner-html |
| ui-funkcja | handleExportBudgetExcel | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-export-budget-excel |
| ui-funkcja | buildWbsTreeDump | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor build-wbs-tree-dump |
| ui-funkcja | appendStrategySheet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor append-strategy-sheet |
| ui-funkcja | appendSchematicsSheet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor append-schematics-sheet |
| ui-funkcja | renderSchematicPages | apps/frontend/src/utils/schematPdfExport.js | @anchor render-schematic-pages |
| ui-funkcja | loadSchematicsForExcel | apps/frontend/src/utils/schematPdfExport.js | @anchor load-schematics-for-excel |
| ui-funkcja | handleExportOfertaWbsExcel | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-export-oferta-wbs-excel |
| ui-funkcja | buildMarkdownSheet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor build-markdown-sheet |
| ui-funkcja | kwotaSlownie | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor kwota-slownie |
| ui-funkcja | handleExportGanttExcel | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-export-gantt-excel |
| ui-funkcja | appendGanttSheet | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor append-gantt-sheet |
| ui-funkcja | buildExcelTimeline | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor build-excel-timeline |
| ui-funkcja | dataLokalnaIso (RRRR-MM-DD w czasie lokalnym) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor data-lokalna-iso |
| ui-funkcja | zakresDniDoGantt (od..ost → ganttStart/ganttEnd, koniec wyłączny) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor zakres-dni-do-gantt |
| ui-funkcja | isMilestoneType (milestone bez importu z wbsConstants — moduł czysty, testowalny w Node) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor is-milestone-type |
| ui-funkcja | przesunMilestone (przesunięcie rombu/okna: okno kalendarzowo, 1-dniowy romb na dzień roboczy) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-przesun-milestone |
| ui-funkcja | rysujMs (romb milestone'a na terminie + okno planOd..planDo, przeciąganie) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-rysuj-milestone |
| ui-funkcja | podpisyMs (podpisy rombów w wierszu gałęzi: łączenie bliskich „nazwa +N”, znaczniki ‹ ◆ / ◆ › spoza okna) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-podpisy-milestonow |
| ui-stala | ROW_H_MS (wysokość wiersza milestone'a, 52 px) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-wys-ms |
| ui-propsy | grupy[].milestony (milestone'y gałęzi rysowane w wierszu gałęzi) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-milestony-galezi |
| ui-stala | msById / nazwyWezlow / milestonyPoddrzewa (milestone'y zamówienia w Realizacji) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-milestony |
| ui-sekcja | MilestonyChipy (milestone'y w wierszu gałęzi Macierzy) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-milestony-chipy |
| ui-sekcja | SzczegolyMilestone (wątek · termin, status, Q&A · blokery) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-szczegoly-milestone |
| ui-stala | grupyHarmonogramu (milestone'y jako własne wiersze Harmonogramu w Realizacji) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-grupy-harmonogramu |
| ui-stala | grupyHarmonogramu — grupa pozycji wprost pod zoomem dostaje gałąź zoomu (nagłówek z bez sob. / bez nd.) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-harmonogram-galaz-zoomu |
| ui-stan | duzyEkran (≥1600 px — Kokpit dokleja harmonogram pod spodem) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-duzy-ekran |
| ui-sekcja | harmonogram pod Kokpitem (duże ekrany, węzeł z fokusa) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit-harmonogram |
| ui-input | pole czatu gałęzi w wątku Kokpitu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit-czat |
| ui-przycisk | „+ Bloker” gałęzi pod wątkiem Kokpitu | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit-bloker |
| ui-stala | kontekst otwierania formularza zadania z wpisów wątku Realizacji | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zadanie-ctx |
| ui-stan | otwarty formularz zadania (TaskModal) w Realizacji | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zadanie-modal |
| ui-funkcja | wpisAktywny — który wpis wątku liczy się w chipach filtrów | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-aktywny |
| ui-funkcja | statusWpisu — status wpisu wątku w nagłówku | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-status-wpisu |
| ui-sekcja | nagłówek wpisu wątku: rodzaj · osoba · status · WBS · termin · kiedy | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-naglowek |
| ui-stala | .rodz — rodzaj wpisu wątku pełną nazwą (`WATEK_RODZAJE.nazwa`), kapitaliki, kolor `k-*` | apps/frontend/src/components/shared/realizacja/realizacja.css | @anchor realizacja-wpis-rodzaj |
| ui-funkcja | zadanie blokera przypięte do wpisu blokera w wątku | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor watek-zadanie-blokera |
| schema-pole | UserTask.constraintId — zadanie blokera | apps/backend/prisma/schema.prisma | @anchor user-task-constraint-id |
| schema-relacja | Constraint.task — zadanie blokera | apps/backend/prisma/schema.prisma | @anchor constraint-task |
| back-funkcja | syncConstraintFromTask — stan zadania na bloker | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-sync-constraint |
| back-funkcja | updateForConstraint — zmiana blokera na zadanie | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-update-for-constraint |
| back-funkcja | deleteForConstraint — usunięcie zadania blokera | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-delete-for-constraint |
| back-funkcja | utworzZadanie — zadanie dla nowego blokera | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-create-task |
| back-funkcja | przeniesienie zmian blokera na zadanie | apps/backend/src/constraints/constraints.service.ts | @anchor constraints-update-task |
| ui-stan | qaOverrides (pary Q&A zapisane z Kokpitu w tej sesji) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-qa-overrides |
| ui-stala | pytaniaZamowienia (wszystkie pytania Q&A zamówienia) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-qa-zamowienia |
| ui-funkcja | qaWyslane (znacznik wysyłki na parach Q&A) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-qa-wyslane |
| ui-sekcja | WyslijQaMailem (pasek filtra Q&A w wątku Kokpitu: wysyłka pytań zamówienia mailem) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wyslij-qa |
| ui-propsy | noPreselect (QaMailModal bez zaznaczonych pytań) | apps/frontend/src/components/shared/wbs/QaMailModal.jsx | @anchor qa-mail-no-preselect |
| ui-funkcja | zapiszQa (edycja pary Q&A z wątku Kokpitu, PATCH /wbs-nodes/:id { qa }) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-zapisz-qa |
| ui-stala | edycjaWatku (handlery edycji wpisu w Kokpicie) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-edycja-watku |
| ui-sekcja | WpisEdycja (rozwinięty wpis wątku: Q&A, bloker, odpowiedź w czacie) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-edycja |
| ui-propsy | onPrzestaw (Harmonogram: przeciąganie wiersza za nazwę zmienia kolejność w WBS) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-przestaw |
| ui-stala | harmonogram-przestaw-css (kursor i linia wstawienia przy przeciąganiu) | apps/frontend/src/components/shared/harmonogram/harmonogram.css | @anchor harmonogram-przestaw-css |
| ui-funkcja | zapiszKolejnosc (nowe sortOrder rodzeństwa, PATCH /wbs-nodes/:id, ciche przeładowanie) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-zapisz-kolejnosc |
| ui-funkcja | handleHarmonogramPrzestaw (Planowanie: przeciągnięcie wiersza Harmonogramu zmienia kolejność w drzewie WBS) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-harmonogram-przestaw |
| ui-funkcja | splaszczDrzewo (drzewo → płaska lista z parentId) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor splaszcz-drzewo |
| ui-funkcja | zaleznyOdMilestone ({ id: msId } — rodzeństwo za milestone'em z poddrzewami, łańcuch) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor zalezny-od-milestone |
| ui-funkcja | zalezniMilestone (zależni przechodnio) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor zalezni-milestone |
| ui-funkcja | pierwszyDozwolonyDzien (dzień pracy gałęzi po końcu milestone'a) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor pierwszy-dozwolony-dzien |
| ui-funkcja | rodzajDnia ('rob' / 'sob' / 'nd'; święto = nd) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor rodzaj-dnia |
| ui-funkcja | normPw (ustawienie gałęzi { sob, nd }; true = dawne „pracuje w dni wolne”) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor praca-w-wolne |
| ui-funkcja | czyWolnyDla (dzień wolny dla gałęzi z ustawieniem pw) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor czy-wolny-dla |
| ui-funkcja | liczDniPracy ({ rob, sob, nd, razem } w zakresie od..ost) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor licz-dni-pracy |
| ui-funkcja | roznicaDniRoboczych (przesunięcie w dniach roboczych ze znakiem) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor roznica-dni-roboczych |
| ui-funkcja | przesunORobocze (dzień ± n dni roboczych) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor przesun-o-robocze |
| ui-funkcja | przesunZaleznych (wariant „zachowaj odstęp”) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor przesun-zaleznych |
| ui-funkcja | prognozyMilestonow (prognoza końca milestone'ów z blokerów, poślizg przenoszony łańcuchem A → B) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor prognozy-milestonow |
| ui-funkcja | prognozaZaleznego (gdzie najwcześniej wypadnie pozycja kolidująca z milestone'em) | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor prognoza-zaleznego |
| ui-funkcja | buildTasksFromTree — reguła „nie wcześniej niż” w domyślnych datach | apps/frontend/src/components/shared/harmonogram/harmonogramCzas.js | @anchor build-tasks-ms-regula |
| ui-propsy | msZaleznosc / msWezly / savePlanDatesBatch (reguły milestone'ów) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-ms-propsy |
| ui-funkcja | minOdOf (pierwszy dozwolony start pozycji) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-min-od |
| ui-funkcja | kolizjaMsOf (kolizja z milestone'em liczona od jego prognozy; tylko ostrzeżenie) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-kolizja-ms |
| ui-funkcja | cień kolizji (przerywany pasek: gdzie pozycja najwcześniej wypadnie) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-cien-kolizji |
| ui-stala | harmonogram-cien-kolizji-css (wygląd cienia kolizji i próbki w legendzie) | apps/frontend/src/components/shared/harmonogram/harmonogram.css | @anchor harmonogram-cien-kolizji-css |
| ui-stala | msWezlyHarm (msWezly z prognozą milestone'ów dla Harmonogramu w Realizacji) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ms-wezly-prognoza |
| ui-funkcja | zapisz (dociąganie do milestone'a, przesuwanie zależnych, komunikat hg-info) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-zapisz |
| ui-stan | podgladZal (podgląd na żywo przesuwanych zależnych) | apps/frontend/src/components/shared/harmonogram/Harmonogram.jsx | @anchor harmonogram-podglad-zaleznych |
| ui-stala | msZaleznosc / msWezly w Planowaniu | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-ms |
| ui-funkcja | savePlanDatesBatch w Planowaniu (cofa podgląd przy błędzie) | apps/frontend/src/components/shared/harmonogram/HarmonogramPlanowanie.jsx | @anchor harmonogram-planowanie-batch |
| ui-funkcja | handleGanttDatesBatch (PATCH gantt-dates/batch z guardem snapshotu) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-gantt-dates-batch |
| ui-stala | msZaleznosc / msWezly w Realizacji (całe zamówienie) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-ms-reguly |
| ui-stala | NIERUCHOME_EXEC (IN_PROGRESS, DONE, HANDED_OVER, INVOICED) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-nieruchome-exec |
| ui-funkcja | handleGanttDateChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-gantt-date-change |
| ui-funkcja | handleMaterialNodeCreated | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-material-node-created |
| ui-funkcja | handleHybridNodesDeleted | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-hybrid-nodes-deleted |
| ui-funkcja | handleMaterialStatusChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-material-status-change |
| ui-funkcja | handleGanttDurationChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-gantt-duration-change |
| ui-funkcja | handleHybridRequirementsQtyChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-hybrid-requirements-qty-change |
| ui-funkcja | handleHybridNodeStatusChange | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor handle-hybrid-node-status-change |
| ui-funkcja | applyLeafDefaults | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor apply-leaf-defaults |
| ui-stan | leafDefaultsOpen | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor leaf-defaults-modal-state |
| ui-stan | leafDefaults | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor leaf-defaults-state |
| ui-funkcja | fetchLeafDefaults | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor fetch-leaf-defaults |
| ui-funkcja | applyFuelDefaults | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor apply-fuel-defaults |
| ui-funkcja | saveLeafDefaultsToServer | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor save-leaf-defaults-to-server |

#### Frontend — stałe i utilsy (`wbsConstants.js`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stala | TASK_CATEGORIES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor task-categories |
| ui-stala | MODULES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor modules |
| ui-stala | darkTheme | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor dark-theme |
| ui-stala | TYPE_LABELS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor type-labels |
| ui-stala | TYPE_OPTIONS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor type-options |
| ui-stala | NON_COST_NODE_TYPES (typy węzłów bez kosztu/ceny: group, od M1 milestone) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor non-cost-node-types |
| ui-funkcja | isCostNode (czy węzeł/typ niesie koszt i cenę — zamiast rozsianych `=== 'group'`) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor is-cost-node |
| ui-stala | MILESTONE_TYPE (typ węzła „kamień milowy”: niekosztowy, bez dzieci, pod gałęzią) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor milestone-type |
| ui-funkcja | isMilestoneNode (czy węzeł/typ jest milestone'em) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor is-milestone-node |
| ui-funkcja | wbsTypeFromAny | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor wbs-type-from-any |
| ui-stala | BUDGET_TYPE_LABELS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor budget-type-labels |
| ui-stala | UNIT_OPTIONS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor unit-options |
| ui-stala | MATERIAL_STATUS_LABELS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor material-status-labels |
| ui-stala | STRUCTURE_STATUS_META | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor structure-status-meta |
| ui-stala | EXTRA_ORDER | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor status-extra-order |
| ui-stala | WORK_STATUS_LEAF_TYPES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor work-status-leaf-types |
| ui-stala | WORK_STATUS_LABELS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor work-status-labels |
| ui-stala | WORK_STATUS_META | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor work-status-meta |
| ui-stala | WORK_STATUS_LABEL_TO_CODE | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor work-status-label-to-code |
| ui-stala | DEFAULT_STATUS_NEW | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-status-new |
| ui-stala | NEW | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor status-new |
| ui-stan | pendingSectionRef | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor pending-section-ref |
| ui-stan | pendingWbsSection | apps/frontend/src/DashboardPage.jsx | @anchor pending-wbs-section |
| ui-stan | initialSection | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor wbs-initial-section |
| ui-funkcja | pushNavigateListener | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor push-navigate-listener |
| ui-funkcja | pushColdStartNavigate | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor push-cold-start-navigate |
| ui-funkcja | activeToken | apps/frontend/src/App.jsx | @anchor active-token |
| ui-stala | WORK_STRUCT_STATUS_META | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor work-struct-status-meta |
| ui-stala | MATERIAL_STATUS_LABEL_TO_CODE | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor material-status-label-to-code |
| ui-stala | STRUCTURE_COMMON_CELL_CLASS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor structure-common-cell-class |
| ui-stala | DRAWER (wygląd szuflady rozwiniętego wiersza) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor expand-drawer |
| ui-stala | DRAWER wariant „jedna karta” (card / cardHead / cardTitle / cardCell) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor drawer-card |
| ui-funkcja | defaultUnitForType | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-unit-for-type |
| ui-funkcja | sanitizeQtyInput | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor sanitize-qty-input |
| ui-funkcja | evalQtyFormula | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor eval-qty-formula |
| ui-funkcja | parsePriceInput | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor parse-price-input |
| ui-funkcja | fmtPLN | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor fmt-pln |
| ui-funkcja | fmtQty | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor fmt-qty |
| ui-funkcja | fmtPct | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor fmt-pct |
| ui-funkcja | fmtPLNFull | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor fmt-pln-full |
| ui-funkcja | fmtPctFull | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor fmt-pct-full |
| ui-funkcja | normKey | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor norm-key |
| ui-funkcja | makeMaterialLookupKey | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor make-material-lookup-key |
| ui-funkcja | parseLocaleNumber | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor parse-locale-number |
| ui-funkcja | normalizeStatusCode | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor normalize-status-code |
| ui-funkcja | usesWorkStatuses | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor uses-work-statuses |
| ui-funkcja | defaultStatusForType | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-status-for-type |
| ui-funkcja | statusMetaForType | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor status-meta-for-type |
| ui-funkcja | resolveStatusCode | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor resolve-status-code |
| ui-funkcja | statusLabelForType | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor status-label-for-type |
| ui-funkcja | statusOptionsForType | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor status-options-for-type |
| ui-funkcja | structStatusMetaFor | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor struct-status-meta-for |
| ui-funkcja | mkNode | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mk-node |
| ui-funkcja | rowStatusLabel | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-row-status-label |
| ui-funkcja | getStatusLabel | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor unified-get-status-label |
| ui-funkcja | isLeafNode | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor is-leaf-node |
| ui-funkcja | buildHierarchy | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor build-hierarchy |
| ui-funkcja | flattenHierarchy | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor flatten-hierarchy |
| ui-stala | LEAF_TYPE_OPTIONS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor leaf-type-options |
| ui-stala | ZERO_LEAF_DEFAULTS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor zero-leaf-defaults |
| ui-funkcja | mergeLeafDefaults | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor merge-leaf-defaults |
| ui-funkcja | getLeafDefaultFrom | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor get-leaf-default-from |
| ui-stala | PURCHASE_STATUS_META | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor purchase-status-meta |
| ui-stala | EXEC_STATUS_META | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor exec-status-meta |
| ui-stala | PURCHASE_LEAF_TYPES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor purchase-leaf-types |
| ui-stala | EXEC_LEAF_TYPES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor exec-leaf-types |
| ui-funkcja | hasPurchaseAxis | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor has-purchase-axis |
| ui-funkcja | hasExecAxis | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor has-exec-axis |
| ui-funkcja | usesMontageLabels | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor uses-montage-labels |
| ui-funkcja | execStatusLabel | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor exec-status-label |
| ui-funkcja | isRealizationOpen | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor realization-open-status |
| ui-stala | DEFAULT_PURCHASE_STATUS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-purchase-status |
| ui-stala | DEFAULT_EXEC_STATUS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-exec-status |
| ui-kolumna | Status zakupu (Realizacja) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-purchase-col |
| ui-wiersz | płaska lista pozycji bez nagłówków gałęzi | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-flat-rows |
| ui-kolumna | Status wykonania (Realizacja) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-exec-col |
| ui-funkcja | saveAxis | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-save-axis |
| ui-funkcja | purchaseStatusLabel / execStatusLabelOf | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-axis-labels |
| ui-stan | wyborStatusu | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-wybor-statusu |
| ui-funkcja | patchStatusWezla | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-patch-status |
| ui-funkcja | poOdbiorzeUstawStatusy | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-po-odbiorze-statusy |
| ui-funkcja | zastosujWyborStatusu | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-zastosuj-wybor |
| ui-modal | wybór statusu po odbiorze | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-modal-wybor-statusu |
| schema-pole | WbsNode.purchaseStatus | apps/backend/prisma/schema.prisma | @anchor wbs-node-purchase-status |
| schema-pole | WbsNode.execStatus | apps/backend/prisma/schema.prisma | @anchor wbs-node-exec-status |
| ui-stala | PLAN_STATUS_META | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor plan-status-meta |
| ui-stala | PLAN_STATUS_CODES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor plan-status-codes |
| ui-funkcja | planStatusFromAny | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor plan-status-from-any |
| ui-funkcja | planStatusLabel | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor plan-status-label |
| ui-funkcja | isRejectedPlanNode | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor is-rejected-plan-node |
| ui-funkcja | stripRejectedNodes (zakres pieniędzy) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor strip-rejected-nodes |
| ui-funkcja | groupQtyFactor (ilość pakietu jako mnożnik, pusta/0 ⇒ 1) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor group-qty-factor |
| ui-funkcja | buildGroupMultiplierMap (id → iloczyn ilości pakietów nad węzłem) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor build-group-multiplier-map |
| ui-funkcja | applyGroupMultipliers (ilości i wartości poddrzewa × pakiety; `_ownQuantity`, `_groupMult`) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor apply-group-multipliers |
| ui-funkcja | nodeCostOf | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor node-cost-of |
| ui-funkcja | nodeOfferOf | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor node-offer-of |
| ui-stan | budgetScopeData | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor budget-scope-data |
| ui-stala | PLAN_STRUCT_STATUS_META | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor plan-struct-status-meta |
| ui-funkcja | getInheritedMaterialStatus (status planu pozycji) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor wbs-plan-status-of |
| ui-kolumna | komórka Strategia gałęzi (scroll) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-strategy-cell-scroll |
| ui-funkcja | nodeHasOwnStatus | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor node-has-own-status |
| ui-funkcja | nodeCanHaveOwner | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor node-can-have-owner |
| ui-stala | LOGISTICIAN_ROLE_RE | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor logistician-role-re |
| ui-funkcja | contactOwnerLabel | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor contact-owner-label |
| ui-funkcja | userOwnerLabel (etykieta konta w liście osób odpowiedzialnych) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor user-owner-label |
| ui-funkcja | buildOwnerOptions (wspólna lista wyboru osoby odpowiedzialnej) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor build-owner-options |
| ui-funkcja | defaultLogisticianOwner | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor default-logistician-owner |
| ui-stan | projectContacts (kontakty zamówienia w WBS) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor project-contacts |
| ui-funkcja | collectOwnStatusCodes | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor collect-own-status-codes |
| ui-funkcja | aggregateBranchStatus | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor aggregate-branch-status |
| ui-funkcja | summarizeStatusCodes | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor summarize-status-codes |
| ui-funkcja | buildAggregatedStatusMap | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor build-aggregated-status-map |
| ui-stala | AXIS_STATUS_META (słowniki trzech osi) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor axis-status-meta |
| ui-stala | AXIS_STATUS_ORDER (porządek osi realizacji) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor axis-status-order |
| ui-funkcja | axisGateOf (bramka etapu realizacji) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor axis-gate-of |
| ui-funkcja | axisStatusCodeOf (kod liścia dla osi) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor axis-status-code-of |
| ui-funkcja | suggestAxisStatus (podpowiedź z wpisów realizacji) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor suggest-axis-status |
| ui-funkcja | handedOverFromProtocol („Odebrane" z rejestru protokołów) | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor handed-over-from-protocol |
| ui-sekcja | AggregatedStatusBadge (plakietka statusu gałęzi) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor aggregated-status-badge |
| ui-stan | aggregatedStatusByNodeId | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor wbs-branch-status-map |

### Moduł Logistyka — Baza materiałów (`apps/frontend/src/components/shared/MaterialDatabaseTab.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-zakladka | MaterialDatabaseTab | apps/frontend/src/components/shared/MaterialDatabaseTab.jsx | @anchor material-database-tab (brak — komponent domyślny) |
| ui-input | InlineCell | apps/frontend/src/components/shared/MaterialDatabaseTab.jsx | @anchor material-database-inline-cell |
| ui-stan | editingCell | apps/frontend/src/components/shared/MaterialDatabaseTab.jsx | @anchor material-database-editing-cell |
| ui-funkcja | handlePatchField | apps/frontend/src/components/shared/MaterialDatabaseTab.jsx | @anchor material-database-patch-field |
| ui-hook | mat-req-panel-global-update-listener | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor mat-req-panel-global-update-listener |
| ui-hook | wbs-materials-panel-global-update-listener | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-panel-global-update-listener |
| ui-stan | comboRefs | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card-combo-refs |
| ui-hook | useBeforeUnload | apps/frontend/src/hooks/useBeforeUnload.js | @anchor use-before-unload |
| ui-stala | TOUCH_QUERY | apps/frontend/src/hooks/useDevice.js | @anchor device-touch-query |
| ui-hook | efekt tożsamości dev-trackera | apps/frontend/src/App.jsx | @anchor app-dev-tracker-identity |
| ui-funkcja | przenoszenie węzła palcem (Pointer Events) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-pointer-drag |
| ui-stan | isTouch (WBSHybridTable) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-is-touch |
| ui-stan | isTouch (WbsMaterialsPanel) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-is-touch |

### Skrypty narzędziowe (root repo)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-skrypt | sync-obsidian.ps1 | sync-obsidian.ps1 | @anchor sync-obsidian-script |
| back-skrypt | setup-task-scheduler.ps1 | setup-task-scheduler.ps1 | @anchor setup-task-scheduler-script |
| back-skrypt | backup-db.sh | backup-db.sh | @anchor backup-db-script |
| back-skrypt | restore-db.sh | restore-db.sh | @anchor restore-db-script |
| back-skrypt | pull-backup.ps1 | pull-backup.ps1 | @anchor pull-backup-script |

### Moduł Material Requirements

#### Schema (Prisma — `apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | Material | apps/backend/prisma/schema.prisma | @anchor material |
| schema-pole | Material.id | apps/backend/prisma/schema.prisma | @anchor material-id |
| schema-pole | Material.manufacturer | apps/backend/prisma/schema.prisma | @anchor material-manufacturer |
| schema-pole | Material.model | apps/backend/prisma/schema.prisma | @anchor material-model |
| schema-pole | Material.productName | apps/backend/prisma/schema.prisma | @anchor material-product-name |
| schema-pole | Material.type | apps/backend/prisma/schema.prisma | @anchor material-type |
| schema-pole | Material.dataSheetUrl | apps/backend/prisma/schema.prisma | @anchor material-data-sheet-url |
| schema-pole | Material.dataSheetName | apps/backend/prisma/schema.prisma | @anchor material-data-sheet-name |
| schema-pole | Material.complianceUrl | apps/backend/prisma/schema.prisma | @anchor material-compliance-url |
| schema-pole | Material.complianceName | apps/backend/prisma/schema.prisma | @anchor material-compliance-name |
| schema-pole | Material.imageUrl | apps/backend/prisma/schema.prisma | @anchor material-image-url |
| schema-pole | Material.priceNetto | apps/backend/prisma/schema.prisma | @anchor material-price-netto |
| schema-pole | Material.productUrl | apps/backend/prisma/schema.prisma | @anchor material-product-url |
| schema-pole | Material.seller | apps/backend/prisma/schema.prisma | @anchor material-seller |
| schema-pole | Material.dataSheetDocumentId | apps/backend/prisma/schema.prisma | @anchor material-data-sheet-document-id |
| schema-pole | Material.complianceDocumentId | apps/backend/prisma/schema.prisma | @anchor material-compliance-document-id |
| schema-relacja | Material.dataSheetDocument | apps/backend/prisma/schema.prisma | @anchor material-data-sheet-document |
| schema-relacja | Material.complianceDocument | apps/backend/prisma/schema.prisma | @anchor material-compliance-document |
| schema-relacja | Material.requirements | apps/backend/prisma/schema.prisma | @anchor material-requirements |
| schema-relacja | Material.wbsAllocations | apps/backend/prisma/schema.prisma | @anchor material-wbs-allocations |
| schema-relacja | Material.stock | apps/backend/prisma/schema.prisma | @anchor material-stock |
| schema-model | MaterialStock | apps/backend/prisma/schema.prisma | @anchor material-stock |
| schema-pole | MaterialStock.id | apps/backend/prisma/schema.prisma | @anchor material-stock-id |
| schema-pole | MaterialStock.materialId | apps/backend/prisma/schema.prisma | @anchor material-stock-material-id |
| schema-pole | MaterialStock.quantity | apps/backend/prisma/schema.prisma | @anchor material-stock-quantity |
| schema-pole | MaterialStock.location | apps/backend/prisma/schema.prisma | @anchor material-stock-location |
| schema-relacja | MaterialStock.material | apps/backend/prisma/schema.prisma | @anchor material-stock-material |
| schema-model | MaterialRequirementsList | apps/backend/prisma/schema.prisma | @anchor material-requirements-list |
| schema-pole | MaterialRequirementsList.id | apps/backend/prisma/schema.prisma | @anchor mat-list-id |
| schema-pole | MaterialRequirementsList.nodeId | apps/backend/prisma/schema.prisma | @anchor mat-list-node-id |
| schema-pole | MaterialRequirementsList.name | apps/backend/prisma/schema.prisma | @anchor mat-list-name |
| schema-pole | MaterialRequirementsList.version | apps/backend/prisma/schema.prisma | @anchor mat-list-version |
| schema-pole | MaterialRequirementsList.isLocked | apps/backend/prisma/schema.prisma | @anchor mat-list-is-locked |
| schema-pole | MaterialRequirementsList.lockedBy | apps/backend/prisma/schema.prisma | @anchor mat-list-locked-by |
| schema-pole | MaterialRequirementsList.lockedAt | apps/backend/prisma/schema.prisma | @anchor mat-list-locked-at |
| schema-pole | MaterialRequirementsList.createdBy | apps/backend/prisma/schema.prisma | @anchor mat-list-created-by |
| schema-pole | MaterialRequirementsList.parentId | apps/backend/prisma/schema.prisma | @anchor mat-list-parent-id |
| schema-relacja | MaterialRequirementsList.node | apps/backend/prisma/schema.prisma | @anchor mat-list-node |
| schema-relacja | MaterialRequirementsList.parent | apps/backend/prisma/schema.prisma | @anchor mat-list-parent |
| schema-relacja | MaterialRequirementsList.children | apps/backend/prisma/schema.prisma | @anchor mat-list-children |
| schema-relacja | MaterialRequirementsList.requirements | apps/backend/prisma/schema.prisma | @anchor mat-list-requirements |
| schema-model | MaterialRequirement | apps/backend/prisma/schema.prisma | @anchor material-requirement |
| schema-pole | MaterialRequirement.id | apps/backend/prisma/schema.prisma | @anchor mat-req-id |
| schema-pole | MaterialRequirement.nodeId | apps/backend/prisma/schema.prisma | @anchor mat-req-node-id |
| schema-pole | MaterialRequirement.versionId | apps/backend/prisma/schema.prisma | @anchor mat-req-version-id |
| schema-pole | MaterialRequirement.listId | apps/backend/prisma/schema.prisma | @anchor mat-req-list-id |
| schema-pole | MaterialRequirement.name | apps/backend/prisma/schema.prisma | @anchor mat-req-name |
| schema-pole | MaterialRequirement.materialId | apps/backend/prisma/schema.prisma | @anchor mat-req-material-id |
| schema-pole | MaterialRequirement.type | apps/backend/prisma/schema.prisma | @anchor mat-req-type |
| schema-pole | MaterialRequirement.quantity | apps/backend/prisma/schema.prisma | @anchor mat-req-quantity |
| schema-pole | MaterialRequirement.unit | apps/backend/prisma/schema.prisma | @anchor mat-req-unit |
| schema-pole | MaterialRequirement.technicalSpec | apps/backend/prisma/schema.prisma | @anchor mat-req-technical-spec |
| schema-pole | MaterialRequirement.sourceDocument | apps/backend/prisma/schema.prisma | @anchor mat-req-source-document |
| schema-pole | MaterialRequirement.wbsNodeId | apps/backend/prisma/schema.prisma | @anchor mat-req-wbs-node-id |
| schema-pole | MaterialRequirement.wbsNodeIds | apps/backend/prisma/schema.prisma | @anchor mat-req-wbs-node-ids |
| schema-pole | MaterialRequirement.wbsNodeAllocations | apps/backend/prisma/schema.prisma | @anchor mat-req-wbs-node-allocations |
| schema-pole | MaterialRequirement.isAiAssigned | apps/backend/prisma/schema.prisma | @anchor mat-req-is-ai-assigned |
| schema-pole | MaterialRequirement.aiConfidence | apps/backend/prisma/schema.prisma | @anchor mat-req-ai-confidence |
| schema-pole | MaterialRequirement.complianceData | apps/backend/prisma/schema.prisma | @anchor mat-req-compliance-data |
| schema-pole | MaterialRequirement.availability | apps/backend/prisma/schema.prisma | @anchor mat-req-availability |
| schema-pole | MaterialRequirement.supplierId (oferent produktu pozycji) | apps/backend/prisma/schema.prisma | @anchor mat-req-supplier-id |
| schema-relacja | MaterialRequirement.supplier | apps/backend/prisma/schema.prisma | @anchor mat-req-supplier |
| schema-relacja | Supplier.materialRequirements | apps/backend/prisma/schema.prisma | @anchor supplier-material-requirements |
| schema-pole | MaterialRequirement.budgetedPriceNetto | apps/backend/prisma/schema.prisma | @anchor mat-req-budgeted-price-netto |
| schema-pole | MaterialRequirement.offerId | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-id |
| schema-pole | MaterialRequirement.offerPositionIdx | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-position-idx |
| schema-pole | MaterialRequirement.offerPositionSnapshot | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-position-snapshot |
| schema-pole | MaterialRequirement.status | apps/backend/prisma/schema.prisma | @anchor mat-req-status |
| schema-relacja | MaterialRequirement.material | apps/backend/prisma/schema.prisma | @anchor mat-req-material |
| schema-relacja | MaterialRequirement.node | apps/backend/prisma/schema.prisma | @anchor mat-req-node |
| schema-relacja | MaterialRequirement.version | apps/backend/prisma/schema.prisma | @anchor mat-req-version |
| schema-relacja | MaterialRequirement.list | apps/backend/prisma/schema.prisma | @anchor mat-req-list |
| schema-pole | MaterialRequirement.assignedUserTaskId | apps/backend/prisma/schema.prisma | @anchor mat-req-assigned-user-task-id |
| schema-relacja | MaterialRequirement.assignedUserTask | apps/backend/prisma/schema.prisma | @anchor mat-req-assigned-user-task |
| schema-relacja | MaterialRequirement.wbsNode | apps/backend/prisma/schema.prisma | @anchor mat-req-wbs-node |
| schema-relacja | MaterialRequirement.proposals | apps/backend/prisma/schema.prisma | @anchor mat-req-proposals |
| schema-model | ProductProposal | apps/backend/prisma/schema.prisma | @anchor product-proposal |
| schema-pole | ProductProposal.id | apps/backend/prisma/schema.prisma | @anchor product-proposal-id |
| schema-pole | ProductProposal.materialRequirementId | apps/backend/prisma/schema.prisma | @anchor product-proposal-material-requirement-id |
| schema-pole | ProductProposal.productName | apps/backend/prisma/schema.prisma | @anchor product-proposal-product-name |
| schema-pole | ProductProposal.manufacturer | apps/backend/prisma/schema.prisma | @anchor product-proposal-manufacturer |
| schema-pole | ProductProposal.model | apps/backend/prisma/schema.prisma | @anchor product-proposal-model |
| schema-pole | ProductProposal.sourceUrl | apps/backend/prisma/schema.prisma | @anchor product-proposal-source-url |
| schema-pole | ProductProposal.priceNetto | apps/backend/prisma/schema.prisma | @anchor product-proposal-price-netto |
| schema-pole | ProductProposal.seller | apps/backend/prisma/schema.prisma | @anchor product-proposal-seller |
| schema-pole | ProductProposal.offerNumber | apps/backend/prisma/schema.prisma | @anchor product-proposal-offer-number |
| schema-pole | ProductProposal.availability | apps/backend/prisma/schema.prisma | @anchor product-proposal-availability |
| schema-pole | ProductProposal.imageUrl | apps/backend/prisma/schema.prisma | @anchor product-proposal-image-url |
| schema-pole | ProductProposal.isManual | apps/backend/prisma/schema.prisma | @anchor product-proposal-is-manual |
| schema-pole | ProductProposal.dataSheetUrl | apps/backend/prisma/schema.prisma | @anchor product-proposal-data-sheet-url |
| schema-pole | ProductProposal.dataSheetName | apps/backend/prisma/schema.prisma | @anchor product-proposal-data-sheet-name |
| schema-pole | ProductProposal.complianceUrl | apps/backend/prisma/schema.prisma | @anchor product-proposal-compliance-url |
| schema-pole | ProductProposal.complianceName | apps/backend/prisma/schema.prisma | @anchor product-proposal-compliance-name |
| schema-pole | ProductProposal.matchScore | apps/backend/prisma/schema.prisma | @anchor product-proposal-match-score |
| schema-pole | ProductProposal.isSelected | apps/backend/prisma/schema.prisma | @anchor product-proposal-is-selected |
| schema-pole | ProductProposal.isRejected | apps/backend/prisma/schema.prisma | @anchor product-proposal-is-rejected |
| schema-relacja | ProductProposal.materialRequirement | apps/backend/prisma/schema.prisma | @anchor product-proposal-material-requirement |
| schema-pole | ProductProposal.supplierId | apps/backend/prisma/schema.prisma | @anchor product-proposal-supplier-id |
| schema-relacja | ProductProposal.supplier | apps/backend/prisma/schema.prisma | @anchor product-proposal-supplier |
| schema-relacja | Supplier.productProposals | apps/backend/prisma/schema.prisma | @anchor supplier-product-proposals |
| back-funkcja | syncOfferProposalPrice | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-sync-offer-proposal-price |
| back-funkcja | wybór propozycji przy edycji karty (existingProp) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-existing-proposal-pick |
| back-funkcja | składanie nazwy handlowej nowej propozycji z karty (proposalName) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-proposal-name-fallback |
| back-funkcja | zejście oferenta z karty na propozycję | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-supplier-sync |
| back-funkcja | deduplikacja wyników „Szukaj AI" (dedupKey) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-search-dedup |
| back-funkcja | syncOfferPriceFromWbsNode | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-sync-offer-price-from-node |
| back-funkcja | syncMaterialsFromWbsNode | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-sync-qty-direct-link |
| back-funkcja | nodeShareFromDto | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-node-share-from-dto |
| back-funkcja | writeWbsNodeQuantity | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-write-wbs-node-quantity |
| back-funkcja | groupQtyFactor (ilość pakietu jako mnożnik) | apps/backend/src/common/group-qty.util.ts | @anchor group-qty-factor-back |
| back-funkcja | groupMultiplierMap (id → iloczyn ilości pakietów nad węzłem) | apps/backend/src/common/group-qty.util.ts | @anchor group-multiplier-map-back |
| back-funkcja | updateNode — przeliczenie kart po zmianie ilości/typu pakietu | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-group-qty-resync |
| back-funkcja | resyncGroupSubtree | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor resync-group-subtree |
| back-funkcja | groupMultForScopeOf | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor group-mult-for-scope-of |
| back-funkcja | update (gałąź quantity bez alokacji) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-qty-to-wbs |
| back-funkcja | update (gałąź katalogowa — cena) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-catalog-price-guard |
| ui-funkcja | syncMaterialRequirementsFromWbsQuantity | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor sync-material-requirements-from-wbs-quantity |

#### Backend (`apps/backend/src/material-requirements/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-controller | MaterialRequirementsController | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor material-requirements-controller |
| back-modul | MaterialRequirementsModule | apps/backend/src/material-requirements/material-requirements.module.ts | @anchor material-requirements-module |
| back-serwis | MaterialRequirementsService | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor material-requirements-service |
| back-funkcja | getWbsNodeTypes | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor get-wbs-node-types |
| back-funkcja | getMarkersForWbsNodesBatch | apps/backend/src/schematics/schematics.service.ts | @anchor get-markers-for-wbs-nodes-batch |
| back-endpoint | GET /material-requirements/database | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-database |
| back-endpoint | GET /material-requirements/all-materials | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-all-materials |
| back-endpoint | GET /material-requirements/usage | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-usage |
| back-endpoint | GET /material-requirements/datasheets | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-all-datasheets |
| back-endpoint | GET /material-requirements/datasheets/:nodeId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-datasheets-by-node |
| back-endpoint | GET /material-requirements/with-offers | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-with-offers |
| back-endpoint | GET /material-requirements/node/:nodeId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-by-node |
| back-endpoint | GET /material-requirements/lists/node/:nodeId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-lists |
| back-endpoint | POST /material-requirements/lists/node/:nodeId/default | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-default-list |
| back-endpoint | POST /material-requirements/lists | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-list |
| back-endpoint | PATCH /material-requirements/lists/:listId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-list |
| back-endpoint | DELETE /material-requirements/lists/:listId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-list |
| back-endpoint | POST /material-requirements/lists/:listId/lock | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-lock-list |
| back-endpoint | POST /material-requirements/lists/:listId/new-version | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-new-version |
| back-endpoint | DELETE /material-requirements/node/:nodeId/all | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-by-node |
| back-endpoint | POST /material-requirements/clear-assignments | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-clear-assignments |
| back-endpoint | POST /material-requirements/clone-for-wbs | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-clone-for-wbs |
| back-funkcja | cloneProposalsForRequirement | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-clone-proposals |
| back-funkcja | retagWbsNodeToRequirement | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-retag-wbs-node |
| ui-funkcja | deepCloneNodeWithMappings | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor deep-clone-node-with-mappings |
| ui-funkcja | isTagDroppedOnClone | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor clone-dropped-tags |
| back-endpoint | GET /material-requirements/:id | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-get-one |
| back-endpoint | POST /material-requirements/ | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-create |
| back-endpoint | PATCH /material-requirements/:id | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-update |
| back-endpoint | DELETE /material-requirements/:id | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-one |
| back-endpoint | PATCH /material-requirements/:id/offer | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-offer |
| back-endpoint | DELETE /material-requirements/:id/offer | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-offer |
| back-endpoint | PUT /material-requirements/:id/offer-parts | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-put-offer-parts |
| back-funkcja | setOfferParts | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor set-offer-parts |
| back-funkcja | buildOfferPartSnapshot | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor build-offer-part-snapshot |
| back-endpoint | POST /offers/:id/auto-assign | apps/backend/src/offers/offers.controller.ts | @anchor offers-post-auto-assign |
| back-endpoint | PATCH /offers/:id/positions | apps/backend/src/offers/offers.controller.ts | @anchor offers-patch-positions |
| back-endpoint | POST /material-requirements/extract/:nodeId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-extract |
| back-endpoint | POST /material-requirements/:id/evaluate-compliance | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-evaluate-compliance |
| back-endpoint | POST /material-requirements/:id/search-products | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-search-products |
| back-endpoint | POST /material-requirements/:id/proposals | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-post-add-proposal |
| back-endpoint | PATCH /material-requirements/proposals/:proposalId/select | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-select-proposal |
| back-endpoint | PATCH /material-requirements/proposals/:proposalId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-patch-update-proposal |
| back-endpoint | DELETE /material-requirements/proposals/:proposalId | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-proposal |

#### Backend (`apps/backend/src/materials/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-controller | MaterialsController | apps/backend/src/materials/materials.controller.ts | @anchor materials-controller |
| back-modul | MaterialsModule | apps/backend/src/materials/materials.module.ts | @anchor materials-module |
| back-serwis | MaterialsService | apps/backend/src/materials/materials.service.ts | @anchor materials-service |
| back-funkcja | MaterialsService.findAll | apps/backend/src/materials/materials.service.ts | @anchor materials-find-all |
| back-funkcja | MaterialsService.findDatabase | apps/backend/src/materials/materials.service.ts | @anchor materials-find-database |
| back-funkcja | MaterialsService.findOne | apps/backend/src/materials/materials.service.ts | @anchor materials-find-one |
| back-funkcja | MaterialsService.create | apps/backend/src/materials/materials.service.ts | @anchor materials-create |
| back-funkcja | MaterialsService.update | apps/backend/src/materials/materials.service.ts | @anchor materials-update |
| back-funkcja | MaterialsService.remove | apps/backend/src/materials/materials.service.ts | @anchor materials-remove |
| back-funkcja | MaterialsService.findStock | apps/backend/src/materials/materials.service.ts | @anchor materials-find-stock |
| back-funkcja | MaterialsService.updateStock | apps/backend/src/materials/materials.service.ts | @anchor materials-update-stock |
| back-funkcja | MaterialsService.findProposalHistory | apps/backend/src/materials/materials.service.ts | @anchor materials-find-proposal-history |
| back-funkcja | MaterialsService.createFromDatasheet | apps/backend/src/materials/materials.service.ts | @anchor materials-from-datasheet |
| back-funkcja | MaterialsService.getImageStream | apps/backend/src/materials/materials.service.ts | @anchor materials-get-image-stream |
| back-funkcja | MaterialsService.mergeInto | apps/backend/src/materials/materials.service.ts | @anchor materials-merge-into |
| back-endpoint | GET /materials | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-all |
| back-endpoint | GET /materials/database | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-database |
| back-endpoint | GET /materials/:id | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-one |
| back-endpoint | GET /materials/:id/image | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-image |
| back-endpoint | POST /materials | apps/backend/src/materials/materials.controller.ts | @anchor materials-post-create |
| back-endpoint | PATCH /materials/:id | apps/backend/src/materials/materials.controller.ts | @anchor materials-patch-update |
| back-endpoint | DELETE /materials/:id | apps/backend/src/materials/materials.controller.ts | @anchor materials-delete-one |
| back-endpoint | GET /materials/:id/stock | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-stock |
| back-endpoint | PATCH /materials/:id/stock | apps/backend/src/materials/materials.controller.ts | @anchor materials-patch-stock |
| back-endpoint | GET /materials/:id/proposals | apps/backend/src/materials/materials.controller.ts | @anchor materials-get-proposals |
| back-endpoint | POST /materials/from-datasheet | apps/backend/src/materials/materials.controller.ts | @anchor materials-post-from-datasheet |

#### Frontend (`apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | MaterialRequirementsPanel | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor material-requirements-panel |
| ui-sekcja | ExpandedDetail | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor expanded-detail |
| ui-sekcja | ProposalsSection | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor proposals-section |
| ui-stan | expandedId | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor expanded-id |
| ui-stan | fields (ExpandedDetail) | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor expanded-detail-fields |
| ui-stan | newProp | apps/frontend/src/components/shared/wbs/MaterialRequirementsPanel.jsx | @anchor new-prop |

> `ui-stan` `newProp.sourceUrl` — pole „Adres www" w formularzu ręcznego dodania propozycji; zapisywane przez `POST /material-requirements/:id/proposals` (`@anchor mat-req-post-add-proposal`). Mapuje na `schema-pole` `ProductProposal.sourceUrl` (`@anchor product-proposal-source-url`).

### Moduł Mobile (`apps/frontend/src/components/Mobile/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | mobileView | apps/frontend/src/App.jsx | @anchor mobile-view-state |
| ui-widok | MobileHome | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home |
| ui-przycisk | mobile-home-tile-tasks | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-tile-tasks |
| ui-przycisk | mobile-home-tile-tree | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-tile-tree |
| ui-przycisk | mobile-home-tile-chat | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-tile-chat |
| ui-przycisk | mobile-home-logout | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-logout |
| ui-przycisk | mobile-tasks-back | apps/frontend/src/components/Mobile/MobileDashboard.jsx | @anchor mobile-tasks-back |
| ui-stan | chatUnread (MobileHome) | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor home-chat-unread |
| ui-widok | MobileChat | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat |
| ui-sekcja | MobileChatConversation | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-conversation |
| ui-funkcja | MobileChatImage | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-image |
| ui-sekcja | MobileChatNewThread | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-new-thread |
| ui-input | mobile-chat-photo-source | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-photo-source |
| ui-input | mobile-chat-node-filter | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-node-filter |
| ui-input | mobile-chat-global-node-filter | apps/frontend/src/components/Mobile/MobileChat.jsx | @anchor mobile-chat-global-node-filter |
| ui-widok | MobileOrdersTree | apps/frontend/src/components/Mobile/MobileOrdersTree.jsx | @anchor mobile-orders-tree |
| ui-sekcja | TreeNode | apps/frontend/src/components/Mobile/MobileOrdersTree.jsx | @anchor mobile-tree-node |
| ui-panel | mobile-tree-schematic-panel | apps/frontend/src/components/Mobile/MobileOrdersTree.jsx | @anchor mobile-tree-schematic-panel |
| ui-stan | mobileTreeTab | apps/frontend/src/components/Mobile/MobileOrdersTree.jsx | @anchor mobile-tree-tab |
| ui-przycisk | mobile-tree-panel-back | apps/frontend/src/components/Mobile/MobileOrdersTree.jsx | @anchor mobile-tree-panel-back |
| ui-lista | MobileDocumentsList | apps/frontend/src/components/Mobile/MobileDocumentsList.jsx | @anchor mobile-documents-list |
| ui-funkcja | replaceSchematicsForNode | apps/frontend/src/services/repos/schematicsRepo.js | @anchor replace-schematics-for-node |

### Moduł Layout — DynamicSidebar (`apps/frontend/src/components/Layout/DynamicSidebar.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | dragId | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-drag-id |
| ui-stan | dragOverId | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-drag-over-id |
| ui-stan | dragOverPos | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-drag-over-pos |
| schema-pole | ProcessNode.sortOrder | apps/backend/prisma/schema.prisma | @anchor process-node-sort-order |
| back-stala | CHILD_ORDER | apps/backend/src/process-tree/process-tree.service.ts | @anchor child-order |
| back-funkcja | move (zmiana kolejności rodzeństwa) | apps/backend/src/process-tree/process-tree.service.ts | @anchor move-node-reorder |
| back-dto | MoveNodeDto.targetId | apps/backend/src/process-tree/dto/process-tree.dto.ts | @anchor move-node-dto-target-id |
| back-dto | MoveNodeDto.position | apps/backend/src/process-tree/dto/process-tree.dto.ts | @anchor move-node-dto-position |
| ui-przycisk | Moje konto (belka System) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-my-account-button |
| ui-funkcja | handleSidebarMove | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor handle-sidebar-move |
| ui-przycisk | sidebar-firma-button | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-firma-button |

### Moduł Company — „Moja firma" (singleton)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | Company | apps/backend/prisma/schema.prisma | @anchor company-id |
| schema-pole | Company.name | apps/backend/prisma/schema.prisma | @anchor company-name |
| schema-pole | Company.number | apps/backend/prisma/schema.prisma | @anchor company-number |
| schema-pole | Company.additionalDesc | apps/backend/prisma/schema.prisma | @anchor company-additional-desc |
| schema-pole | Company.addressStreet | apps/backend/prisma/schema.prisma | @anchor company-address-street |
| schema-pole | Company.addressCity | apps/backend/prisma/schema.prisma | @anchor company-address-city |
| schema-pole | Company.addressZipCode | apps/backend/prisma/schema.prisma | @anchor company-address-zip-code |
| schema-pole | Company.addressCountry | apps/backend/prisma/schema.prisma | @anchor company-address-country |
| schema-pole | Company.addressLatitude | apps/backend/prisma/schema.prisma | @anchor company-address-latitude |
| schema-pole | Company.addressLongitude | apps/backend/prisma/schema.prisma | @anchor company-address-longitude |
| schema-pole | Company.customData | apps/backend/prisma/schema.prisma | @anchor company-custom-data |
| schema-pole | Company.contactEmail | apps/backend/prisma/schema.prisma | @anchor company-contact-email |
| schema-pole | Company.contactFirstName | apps/backend/prisma/schema.prisma | @anchor company-contact-first-name |
| schema-pole | Company.contactLastName | apps/backend/prisma/schema.prisma | @anchor company-contact-last-name |
| schema-pole | Company.contactPhone | apps/backend/prisma/schema.prisma | @anchor company-contact-phone |
| back-stala | SINGLETON_ID | apps/backend/src/company/company.service.ts | @anchor company-singleton-id |
| back-funkcja | CompanyService.get | apps/backend/src/company/company.service.ts | @anchor company-service-get |
| back-funkcja | CompanyService.update | apps/backend/src/company/company.service.ts | @anchor company-service-update |
| back-endpoint | GET/PATCH /company | apps/backend/src/company/company.controller.ts | @anchor back-endpoint-company |
| ui-widok | FirmaPage | apps/frontend/src/FirmaPage.jsx | @anchor firma-page |
| ui-zakladka | tab-site-info-order | apps/frontend/src/DashboardPage.jsx | @anchor tab-site-info-order |
| ui-funkcja | handleFinancialOfferApprove | apps/frontend/src/DashboardPage.jsx | @anchor handle-financial-offer-approve |

### Moduł Dokumentacja — podgląd PDF z highlightami

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | PdfPageWithHighlights | apps/frontend/src/components/shared/PdfPageWithHighlights.jsx | @anchor pdf-page-with-highlights |
| ui-stan | hasRendered | apps/frontend/src/components/shared/PdfPageWithHighlights.jsx | @anchor pdf-page-has-rendered |
| ui-stala | placeholderHeight | apps/frontend/src/components/shared/PdfPageWithHighlights.jsx | @anchor pdf-page-placeholder-height |

### Wersja aplikacji

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stala | APP_VERSION | apps/frontend/src/version.js | @anchor app-version |
| schema-model | SmtpSettings | apps/backend/prisma/schema.prisma | @anchor smtp-settings-id |
| schema-pole | SmtpSettings.host | apps/backend/prisma/schema.prisma | @anchor smtp-settings-host |
| schema-pole | SmtpSettings.port | apps/backend/prisma/schema.prisma | @anchor smtp-settings-port |
| schema-pole | SmtpSettings.secure | apps/backend/prisma/schema.prisma | @anchor smtp-settings-secure |
| schema-pole | SmtpSettings.username | apps/backend/prisma/schema.prisma | @anchor smtp-settings-username |
| schema-pole | SmtpSettings.password | apps/backend/prisma/schema.prisma | @anchor smtp-settings-password |
| schema-pole | SmtpSettings.fromEmail | apps/backend/prisma/schema.prisma | @anchor smtp-settings-from-email |
| schema-pole | SmtpSettings.fromName | apps/backend/prisma/schema.prisma | @anchor smtp-settings-from-name |
| schema-pole | SmtpSettings.replyTo | apps/backend/prisma/schema.prisma | @anchor smtp-settings-reply-to |
| schema-pole | SmtpSettings.updatedAt | apps/backend/prisma/schema.prisma | @anchor smtp-settings-updated-at |
| back-stala | SINGLETON_ID (smtp) | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-singleton-id |
| back-stala | SMTP_PROFILES | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-profiles |
| back-funkcja | resolveSmtpProfile | apps/backend/src/smtp/smtp.service.ts | @anchor resolve-smtp-profile |
| back-funkcja | SmtpService.getRaw | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-service-get-raw |
| back-funkcja | SmtpService.get | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-service-get |
| back-funkcja | SmtpService.update | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-service-update |
| back-funkcja | SmtpService.buildTransport | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-build-transport |
| back-funkcja | SmtpService.sendMail | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-send-mail |
| back-funkcja | SmtpService.sendTest | apps/backend/src/smtp/smtp.service.ts | @anchor smtp-send-test |
| back-controller | SmtpController | apps/backend/src/smtp/smtp.controller.ts | @anchor smtp-controller |
| back-modul | SmtpModule | apps/backend/src/smtp/smtp.module.ts | @anchor smtp-module |
| back-funkcja | PdfService.render | apps/backend/src/pdf/pdf.service.ts | @anchor pdf-render |
| back-controller | PdfController | apps/backend/src/pdf/pdf.controller.ts | @anchor pdf-controller |
| back-modul | PdfModule | apps/backend/src/pdf/pdf.module.ts | @anchor pdf-module |
| back-funkcja | MailService.sendUserConfirmation | apps/backend/src/mail/mail.service.ts | @anchor mail-send-user-confirmation |
| back-funkcja | MailService.sendExport | apps/backend/src/mail/mail.service.ts | @anchor mail-send-export |
| back-funkcja | MailService.exportSender | apps/backend/src/mail/mail.service.ts | @anchor mail-export-sender |
| back-funkcja | sendExport — zakres odbiorców `scope: 'team'` | apps/backend/src/mail/mail.service.ts | @anchor mail-send-export-team-scope |
| back-funkcja | MailService.getRecipients | apps/backend/src/mail/mail.service.ts | @anchor mail-get-recipients |
| back-controller | MailController | apps/backend/src/mail/mail.controller.ts | @anchor mail-controller |
| back-endpoint | GET /mail/export-sender/:nodeId | apps/backend/src/mail/mail.controller.ts | @anchor get-mail-export-sender |
| back-modul | MailModule | apps/backend/src/mail/mail.module.ts | @anchor mail-module |
| ui-funkcja | exportMail (moduł) | apps/frontend/src/utils/exportMail.js | @anchor export-mail-util |
| ui-funkcja | fetchExportSender | apps/frontend/src/utils/exportMail.js | @anchor fetch-export-sender |
| ui-funkcja | downloadBlob | apps/frontend/src/utils/exportMail.js | @anchor download-blob |
| ui-funkcja | renderHtmlToPdf | apps/frontend/src/utils/exportMail.js | @anchor render-html-to-pdf |
| ui-funkcja | resolveArtifact | apps/frontend/src/utils/exportMail.js | @anchor resolve-artifact |
| ui-funkcja | inlineImages | apps/frontend/src/utils/exportMail.js | @anchor inline-images |
| ui-funkcja | fetchRecipients | apps/frontend/src/utils/exportMail.js | @anchor fetch-recipients |
| ui-funkcja | sendExport | apps/frontend/src/utils/exportMail.js | @anchor send-export |
| ui-input | RecipientInput | apps/frontend/src/components/shared/RecipientInput.jsx | @anchor recipient-input |
| ui-modal | ExportChoiceModal | apps/frontend/src/components/shared/ExportChoiceModal.jsx | @anchor export-choice-modal |
| ui-stan | cc (DW w mailu) | apps/frontend/src/components/shared/ExportChoiceModal.jsx | @anchor export-choice-cc |
| ui-stan | senderInfo (nadawca maila) | apps/frontend/src/components/shared/ExportChoiceModal.jsx | @anchor export-choice-sender |
| ui-sekcja | archiwizacja maila na OneDrive | apps/frontend/src/components/shared/ExportChoiceModal.jsx | @anchor export-choice-mail-na-od |
| ui-widok | SmtpSettingsPage | apps/frontend/src/SmtpSettingsPage.jsx | @anchor smtp-settings-page |
| ui-sekcja | SmtpSettingsPanel | apps/frontend/src/components/shared/SmtpSettingsPanel.jsx | @anchor smtp-settings-panel |
| ui-zakladka | Urlopy SMTP (meta) | apps/frontend/src/LeavesPage.jsx | @anchor leaves-smtp-tab-meta |
| ui-zakladka | Urlopy SMTP | apps/frontend/src/LeavesPage.jsx | @anchor leaves-smtp-tab |
| ui-stan | isAdmin (sidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-is-admin |
| ui-przycisk | Poczta SMTP (sidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-smtp-button |
| ui-przycisk | Powiadomienia (sidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-notifications-button |
| ui-widok | NotificationSettingsPage | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notification-settings-page |
| ui-stan | formularz ustawień powiadomień | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notification-settings-form |
| ui-stan | diagnostyka powiadomień | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notification-settings-diagnostics |
| ui-funkcja | StatusRow (panel powiadomień) | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notification-status-row |
| ui-funkcja | Switch (panel powiadomień) | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notification-switch |
| ui-stan | pendingExport (WBS) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor pending-export |
| ui-stan | pendingExport (Requirements) | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-pending-export |
| ui-funkcja | pobierzFirmePoNip | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-nip-lookup |
| ui-funkcja | statusNip | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-nip-status |
| ui-stan | pendingExport (DocumentViewer) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor document-viewer-pending-export |
| ui-stan | pendingExport (DocSidebar) | apps/frontend/src/components/Documentation/DocumentationSidebar.jsx | @anchor doc-sidebar-pending-export |
| ui-funkcja | buildDownloadArtifact | apps/frontend/src/utils/downloadPdfWithHighlights.js | @anchor build-download-artifact |
| ui-stan | docxHtml (DocumentViewer) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor document-viewer-docx-html |
| ui-stan | xlsxSheets (DocumentViewer) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor document-viewer-xlsx-sheets |

### Moduł Oferty — panel pozycji z oferty (DocumentViewer)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-modal | OfferParsedChoiceModal | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-parsed-choice-modal |
| ui-stan | choiceOpen (OfferParsePanel) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-choice-open |
| ui-stan | autoSave (OfferParsePanel) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-autosave-state |
| ui-funkcja | savePositions (OfferParsePanel) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-save-positions |
| ui-funkcja | parseNow (OfferParsePanel) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-parse-now |

### MS To Do connection panel (Etap 10)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | MsAccountPanel | apps/frontend/src/components/shared/MsAccountPanel.jsx | @anchor ms-account-panel |
| ui-stan | confirmDisconnect (MsAccountPanel) | apps/frontend/src/components/shared/MsAccountPanel.jsx | @anchor ms-account-confirm-disconnect |
| ui-modal | MyAccountModal | apps/frontend/src/components/shared/MyAccountModal.jsx | @anchor my-account-modal |
| ui-stan | myAccount (MainLayout) | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor my-account-open |

### Service Worker REMINDER push (Etap 9)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | PushService.sendToUser | apps/backend/src/push/push.service.ts | @anchor push-send-to-user |
| ui-funkcja | sw push handler | apps/frontend/src/sw.js | @anchor sw-push-handler |
| ui-funkcja | sw notificationclick | apps/frontend/src/sw.js | @anchor sw-notification-click |
| ui-funkcja | App.jsx SW message handler | apps/frontend/src/App.jsx | @anchor app-sw-message-handler |

### taskListSlug UI + slug-check (Etap 8)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-funkcja | slugify | apps/frontend/src/components/shared/NodeInfoTab.jsx | @anchor node-info-slugify |
| ui-stan | slugStatus | apps/frontend/src/components/shared/NodeInfoTab.jsx | @anchor node-info-slug-status |
| ui-funkcja | handleSlugChange | apps/frontend/src/components/shared/NodeInfoTab.jsx | @anchor node-info-slug-change |
| back-endpoint | GET /process-tree/slug-check | apps/backend/src/process-tree/process-tree.controller.ts | @anchor process-tree-slug-check-endpoint |
| back-funkcja | ProcessTreeService.checkSlugAvailable | apps/backend/src/process-tree/process-tree.service.ts | @anchor process-tree-slug-check |
| back-dto | UpdateNodeDto.taskListSlug | apps/backend/src/process-tree/dto/process-tree.dto.ts | @anchor update-node-dto-task-list-slug |

### TaskReminderToast + alerty (Etap 7)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-modal | TaskReminderToast | apps/frontend/src/components/shared/TaskReminderToast.jsx | @anchor task-reminder-toast |
| ui-funkcja | TaskReminderToast.handleAction | apps/frontend/src/components/shared/TaskReminderToast.jsx | @anchor task-reminder-toast-action |
| ui-stan | dashboard-due-reminders | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-due-reminders |
| back-endpoint | GET /my-tasks/reminders/due | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-reminders-due-endpoint |
| back-endpoint | PATCH /my-tasks/reminders/:id | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-reminder-handle-endpoint |
| back-funkcja | UserTasksService.getDueReminders | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-due-reminders |
| back-funkcja | UserTasksService.handleReminder | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-handle-reminder |
| back-funkcja | UserTasksService.createReminder | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-create-reminder |
| back-funkcja | UserTasksService.getRemindersForTask | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-list-reminders |
| back-funkcja | UserTasksService.deleteReminder | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-delete-reminder |
| back-endpoint | DELETE /my-tasks/reminders/:id | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-reminder-delete-endpoint |
| back-endpoint | GET /my-tasks/:id/reminders | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-reminders-list-endpoint |
| back-endpoint | POST /my-tasks/:id/reminders | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-reminder-create-endpoint |
| ui-stala | ALARM_INTERVALS | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-alarm-interval-options |
| ui-modal | CyclicAlarmEditor | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-cyclic-alarm-editor |
| ui-funkcja | handleStartChange (CyclicAlarmEditor) | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor alarm-handle-start-change |
| ui-stan | cenaZPrognozy (PurchaseDrawer) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor purchase-drawer-forecast-prefill |

### MyTasksModal — frontend (Etap 6)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-modal | MyTasksModal | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-modal-component |
| ui-funkcja | formatDeadline | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-modal |
| ui-karta | TaskCard | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-task-card |
| ui-funkcja | MyTasksModal.handleDone | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-mark-done |
| ui-stan | TaskCard.editingTitle | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-title-edit |
| ui-funkcja | MyTasksModal.handleRename | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-rename |
| ui-stan | dashboard-my-tasks-open | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-my-tasks-open |

### Moduł UserTasks + NotificationCron (Etap 4+5)

#### Backend (`apps/backend/src/user-tasks/`, `apps/backend/src/notification-cron/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | UserTasksModule | apps/backend/src/user-tasks/user-tasks.module.ts | @anchor user-tasks-module |
| back-serwis | UserTasksService | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-service |
| back-controller | UserTasksController | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-controller |
| back-serwis | TaskSyncService | apps/backend/src/user-tasks/task-sync.service.ts | @anchor task-sync-service |
| back-funkcja | TaskSyncService.syncSingleUser | apps/backend/src/user-tasks/task-sync.service.ts | @anchor task-sync-single-user |
| back-funkcja | TaskSyncService.processDeltaTasks | apps/backend/src/user-tasks/task-sync.service.ts | @anchor task-sync-process-delta |
| back-funkcja | TaskSyncService.resolveNodeId | apps/backend/src/user-tasks/task-sync.service.ts | @anchor task-sync-resolve-node-id |
| back-funkcja | TaskSyncService.pushTaskToGraph | apps/backend/src/user-tasks/task-sync.service.ts | @anchor task-sync-push-to-graph |
| back-funkcja | UserTasksService.listForUser | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-list |
| back-funkcja | UserTasksService.create | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-create |
| back-funkcja | UserTasksService.listForWbsNode | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-list-for-wbs-node |
| back-funkcja | UserTasksService.wbsSummaryForProcessNode | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-wbs-summary |
| back-funkcja | UserTasksService.listForProject | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-list-for-project |
| back-funkcja | UserTasksService.wbsPaths | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-wbs-paths |
| ui-funkcja | grupowanie po gałęziach (AllTasksModal) | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-branch-groups |
| back-funkcja | UserTasksService.projectTeam | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-project-team |
| back-funkcja | UserTasksService.resolveAssignee | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-resolve-assignee |
| back-funkcja | UserTasksService.findEditable | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-find-editable |
| back-funkcja | UserTasksService.update | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-update |
| back-funkcja | UserTasksService.softDelete | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-soft-delete |
| back-funkcja | UserTasksService.cleanupTrash | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-trash-cleanup |
| back-funkcja | UserTasksService.syncReminderForTask | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-sync-reminder |
| back-funkcja | UserTasksService.pushNewTaskToGraph | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-push-new-to-graph |
| back-funkcja | UserTasksService.pushUpdateToGraph | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-push-update-to-graph |
| back-funkcja | UserTasksService.syncCalendarEvent | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-sync-calendar-event |
| back-funkcja | UserTasksService.deleteCalendarEvent | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-delete-calendar-event |
| back-funkcja | toTodoDue | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor to-todo-due |
| back-funkcja | withWarsawDay | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor with-warsaw-day |
| back-funkcja | toTodoBody | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor to-todo-body |
| back-stala | TASK_STATUSES | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor task-statuses |
| back-funkcja | taskStart | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor task-start |
| back-funkcja | reminderOccurrence | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor reminder-occurrence |
| back-funkcja | toTodoReminder | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor to-todo-reminder |
| back-stala | OPEN_TASK_STATUSES | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor open-task-statuses |
| back-stala | CLOSED_TASK_STATUSES | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor closed-task-statuses |
| back-funkcja | normalizeTaskStatus | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor normalize-task-status |
| back-funkcja | toTodoStatus | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor to-todo-status |
| back-funkcja | statusFilter | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor status-filter |
| back-stala | TASK_VISIBILITY_TYPES | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor task-visibility-types |
| back-typ | TaskViewer | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor task-viewer |
| back-funkcja | visibilityWhere | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor visibility-where |
| back-funkcja | scheduleData | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor schedule-data |
| back-funkcja | UserTasksService.activateMigratedTask | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-activate-migrated-task |
| back-funkcja | fromTodoStatus | apps/backend/src/user-tasks/task-sync.service.ts | @anchor from-todo-status |
| back-funkcja | UserTasksService.listTemplates | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-templates |
| back-funkcja | UserTasksService.saveTemplate | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-save-template |
| back-endpoint | GET /my-tasks/templates | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-templates-endpoint |
| back-endpoint | POST /my-tasks/templates | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-save-template-endpoint |
| back-serwis | MsCalendarService | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-service |
| back-typ | MsCalendarEventInput | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-event-input |
| back-funkcja | toWarsawLocal | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor to-warsaw-local |
| back-funkcja | MsCalendarService.payload | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-payload |
| back-funkcja | MsCalendarService.createEvent | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-create-event |
| back-funkcja | MsCalendarService.updateEvent | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-update-event |
| back-funkcja | MsCalendarService.deleteEvent | apps/backend/src/ms-todo/ms-calendar.service.ts | @anchor ms-calendar-delete-event |
| back-stala | REFRESH_SCOPES | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-refresh-scopes |
| back-funkcja | UserTasksService.resolveIgniteListId | apps/backend/src/user-tasks/user-tasks.service.ts | @anchor user-tasks-resolve-ignite-list-id |
| back-endpoint | GET /my-tasks | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-get-endpoint |
| back-endpoint | POST /my-tasks | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-create-endpoint |
| back-endpoint | GET /my-tasks/by-wbs-node/:wbsNodeId | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-by-wbs-node-endpoint |
| back-endpoint | GET /my-tasks/wbs-summary/:processNodeId | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-wbs-summary-endpoint |
| back-endpoint | GET /my-tasks/project/:processNodeId | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-project-endpoint |
| back-endpoint | GET /my-tasks/project-team/:processNodeId | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-project-team-endpoint |
| schema-pole | Team.orderNodeId | apps/backend/prisma/schema.prisma | @anchor team-order-node-id |
| schema-relacja | Team.orderNode | apps/backend/prisma/schema.prisma | @anchor team-order-node |
| schema-relacja | ProcessNode.orderTeam | apps/backend/prisma/schema.prisma | @anchor process-node-order-team |
| back-dto | UpdateOrderTeamDto | apps/backend/src/process-tree/dto/process-tree.dto.ts | @anchor update-order-team-dto |
| back-funkcja | canSee — gałąź zamówienia | apps/backend/src/process-tree/process-tree.service.ts | @anchor can-see-order |
| back-funkcja | getFolderPassthrough | apps/backend/src/process-tree/process-tree.service.ts | @anchor tree-folder-passthrough |
| back-funkcja | uniqueTeamName | apps/backend/src/process-tree/process-tree.service.ts | @anchor unique-team-name |
| back-funkcja | createOrderTeam | apps/backend/src/process-tree/process-tree.service.ts | @anchor create-order-team |
| back-funkcja | ensureOrderTeam | apps/backend/src/process-tree/process-tree.service.ts | @anchor ensure-order-team |
| back-funkcja | getOrderTeam | apps/backend/src/process-tree/process-tree.service.ts | @anchor get-order-team |
| back-funkcja | setOrderTeam | apps/backend/src/process-tree/process-tree.service.ts | @anchor set-order-team |
| back-endpoint | GET /process-tree/:id/team | apps/backend/src/process-tree/process-tree.controller.ts | @anchor order-team-get-endpoint |
| back-endpoint | PUT /process-tree/:id/team | apps/backend/src/process-tree/process-tree.controller.ts | @anchor order-team-set-endpoint |
| ui-stan | orderTeamMembers | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor wbs-order-team-members |
| ui-stala | DRAWER.accent.task | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor drawer-accent-task |
| ui-stan | colWidths (localStorage wbs-hybrid-col-widths) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-col-widths-storage |
| ui-funkcja | --wbs-view-w (ResizeObserver szerokości obszaru tabeli) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-view-width |
| ui-stan | hiddenCols (localStorage wbs-hybrid-hidden-cols) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hidden-cols |
| ui-stala | DATA_COLUMNS | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-data-columns |
| ui-kolumna | Koszt całk. (ilość × koszt jedn.) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-total-cost-cell |
| ui-dropdown | menu Pokaż / ukryj kolumny | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-cols-menu |
| ui-funkcja | widok startowy DURR → Planowanie → Zadania | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor default-start-view |
| ui-funkcja | startColResize | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor start-col-resize |
| ui-dropdown | TaskTimePicker | apps/frontend/src/components/shared/wbs/TaskTimePicker.jsx | @anchor task-time-picker |
| ui-modal | TaskModal | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal |
| ui-funkcja | people (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-people |
| ui-funkcja | initialWhen (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-initial-when |
| ui-stan | startDate / startTime (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-start |
| ui-stan | endDate / endTime (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-end |
| ui-dropdown | WbsNodeTreePicker | apps/frontend/src/components/shared/wbs/WbsNodeTreePicker.jsx | @anchor wbs-node-tree-picker |
| ui-stan | expanded (WbsNodeTreePicker) | apps/frontend/src/components/shared/wbs/WbsNodeTreePicker.jsx | @anchor wbs-node-tree-expanded |
| ui-stala | TASK_VISIBILITY_OPTIONS | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-visibility-options |
| ui-stan | description (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-description |
| ui-stan | wbsNodeId (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-wbs-node-id |
| ui-stan | saveAsTemplate (TaskModal) | apps/frontend/src/components/shared/wbs/TaskModal.jsx | @anchor task-modal-save-as-template |
| ui-stala | TASK_STATUS_CODES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor task-status-codes |
| ui-stala | CLOSED_TASK_STATUS_CODES | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor closed-task-status-codes |
| ui-funkcja | isTaskClosed | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor is-task-closed |
| ui-stala | DEFAULT_TASK_TIME | apps/frontend/src/components/shared/wbs/TaskTimePicker.jsx | @anchor default-task-time |
| ui-funkcja | snapTaskTime | apps/frontend/src/components/shared/wbs/TaskTimePicker.jsx | @anchor snap-task-time |
| ui-stala | TASK_DURATION_OPTIONS | apps/frontend/src/components/shared/wbs/wbsConstants.js | @anchor task-duration-options |
| ui-stan | editUserTask | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-edit-user-task |
| ui-stan | newTaskDate | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-new-task-date |
| ui-modal | OrderTeamModal | apps/frontend/src/components/shared/OrderTeamModal.jsx | @anchor order-team-modal |
| ui-modal | NewContactModal | apps/frontend/src/components/shared/NewContactModal.jsx | @anchor new-contact-modal |
| ui-widok | WorkwearPage | apps/frontend/src/WorkwearPage.jsx | @anchor workwear-page |
| ui-funkcja | buildWorkwearExcel | apps/frontend/src/utils/workwearExcel.js | @anchor build-workwear-excel |
| ui-stan | exportOpen (WorkwearPage) | apps/frontend/src/WorkwearPage.jsx | @anchor workwear-export-open |
| ui-modal | NewWorkwearItemModal | apps/frontend/src/WorkwearPage.jsx | @anchor new-workwear-item-modal |
| ui-widok | mobileView 'workwear' | apps/frontend/src/App.jsx | @anchor mobile-view-workwear |
| ui-widok | mobileView 'users-menu' | apps/frontend/src/App.jsx | @anchor mobile-view-users-menu |
| ui-widok | mobileView 'users-list' | apps/frontend/src/App.jsx | @anchor mobile-view-users-list |
| ui-przycisk | kafel Użytkownicy (MobileHome, ADMIN) | apps/frontend/src/components/Mobile/MobileHome.jsx | @anchor mobile-home-tile-users |
| ui-widok | MobileUsersMenu | apps/frontend/src/components/Mobile/MobileUsersMenu.jsx | @anchor mobile-users-menu |
| ui-sekcja | MobileSubpage | apps/frontend/src/components/Mobile/MobileUsersMenu.jsx | @anchor mobile-subpage |
| ui-stan | compact (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-page-compact |
| ui-lista | lista kart użytkowników (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-mobile-list |
| ui-lista | karty pracowników (WorkwearPage) | apps/frontend/src/WorkwearPage.jsx | @anchor workwear-mobile-cards |
| ui-stan | addItemOpen (WorkwearPage) | apps/frontend/src/WorkwearPage.jsx | @anchor workwear-add-item-open |
| back-funkcja | WorkwearService.addItem | apps/backend/src/workwear/workwear.service.ts | @anchor workwear-add-item |
| back-endpoint | POST /workwear/items | apps/backend/src/workwear/workwear.controller.ts | @anchor workwear-add-item-endpoint |
| schema-model | WorkwearItem | apps/backend/prisma/schema.prisma | @anchor workwear-item |
| schema-pole | WorkwearItem.name | apps/backend/prisma/schema.prisma | @anchor workwear-item-name |
| ui-widok | route /ubrania-robocze | apps/frontend/src/App.jsx | @anchor route-ubrania-robocze |
| ui-przycisk | Ubrania robocze (menu Użytkownicy) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-ubrania-robocze-button |
| back-modul | WorkwearModule | apps/backend/src/workwear/workwear.module.ts | @anchor workwear-module |
| back-controller | WorkwearController | apps/backend/src/workwear/workwear.controller.ts | @anchor workwear-controller |
| back-serwis | WorkwearService | apps/backend/src/workwear/workwear.service.ts | @anchor workwear-service |
| back-stala | WORKWEAR_ITEMS | apps/backend/src/workwear/workwear.service.ts | @anchor workwear-items |
| back-stala | WORKWEAR_SCALES | apps/backend/src/workwear/workwear.service.ts | @anchor workwear-scales |
| back-endpoint | GET /workwear/overview | apps/backend/src/workwear/workwear.controller.ts | @anchor workwear-overview-endpoint |
| back-endpoint | PUT /workwear/users/:userId/items/:item | apps/backend/src/workwear/workwear.controller.ts | @anchor workwear-size-endpoint |
| schema-model | UserWorkwear | apps/backend/prisma/schema.prisma | @anchor user-workwear |
| schema-pole | UserWorkwear.item | apps/backend/prisma/schema.prisma | @anchor user-workwear-item |
| schema-pole | UserWorkwear.sizeScale | apps/backend/prisma/schema.prisma | @anchor user-workwear-size-scale |
| schema-pole | UserWorkwear.size | apps/backend/prisma/schema.prisma | @anchor user-workwear-size |
| schema-relacja | User.workwear | apps/backend/prisma/schema.prisma | @anchor user-workwear-entries |
| ui-stan | contactModalOpen (RequirementsTab) | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-contact-modal-open |
| ui-stan | teamStep (AddNodeModal) | apps/frontend/src/components/shared/AddNodeModal.jsx | @anchor add-node-team-step |
| ui-funkcja | createNode (AddNodeModal) | apps/frontend/src/components/shared/AddNodeModal.jsx | @anchor add-node-create |
| ui-stan | orderTeam (RequirementsTab) | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-order-team |
| ui-funkcja | removeFromTeam | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-remove-from-team |
| ui-funkcja | renderContactTeamStatus | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor contact-team-status |
| ui-funkcja | suggestUsers | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor suggest-users |
| ui-funkcja | handlePmNameChange | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor handle-pm-name-change |
| ui-funkcja | selectUserForPm | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor select-user-for-pm |
| ui-funkcja | renderUserSuggest | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor render-user-suggest |
| ui-sekcja | pasek zespołu zamówienia w Kontaktach | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor order-team-bar |
| back-endpoint | PATCH /my-tasks/:id | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-update-endpoint |
| back-endpoint | DELETE /my-tasks/:id | apps/backend/src/user-tasks/user-tasks.controller.ts | @anchor user-tasks-delete-endpoint |
| back-modul | NotificationCronModule | apps/backend/src/notification-cron/notification-cron.module.ts | @anchor notification-cron-module |
| back-serwis | NotificationCronService | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor notification-cron-service |
| back-funkcja | NotificationCronService.syncMsTodo | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor notification-cron-ms-todo-sync |
| back-funkcja | NotificationCronService.dispatchReminders | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor notification-cron-reminder-dispatch |
| back-funkcja | NotificationCronService.cleanupTrash | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor notification-cron-trash-cleanup |
| back-funkcja | NotificationCronService.checkAttachmentSilence | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor notification-cron-attachment-silence |
| back-stala | ATTACHMENT_SILENCE_DAYS | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor attachment-silence-days |
| back-stala | ATTACHMENT_BASELINE_DAYS | apps/backend/src/notification-cron/notification-cron.service.ts | @anchor attachment-baseline-days |

### Moduł MsTodo — MS Graph / To Do service

#### Backend (`apps/backend/src/ms-todo/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | MsTodoModule | apps/backend/src/ms-todo/ms-todo.module.ts | @anchor ms-todo-module |
| back-serwis | MsTodoService | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-service |
| back-controller | MsTodoController | apps/backend/src/ms-todo/ms-todo.controller.ts | @anchor ms-todo-controller |
| back-funkcja | MsTodoService.getValidAccessToken | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-get-valid-token |
| back-funkcja | MsTodoService.fetchLists | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-fetch-lists |
| back-funkcja | MsTodoService.fetchTasksDelta | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-fetch-tasks-delta |
| back-funkcja | MsTodoService.createTask | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-create-task |
| back-funkcja | MsTodoService.createList | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-create-list |
| back-funkcja | MsTodoService.updateTask | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-update-task |
| back-funkcja | MsTodoService.deleteTask | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-delete-task |
| back-funkcja | MsTodoService.getStatus | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-get-status |
| back-funkcja | MsTodoService.disconnect | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-disconnect |
| back-funkcja | MsTodoService.bootstrapSync | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-bootstrap-sync |
| back-funkcja | MsTodoService.updateSyncState | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-update-sync-state |
| back-funkcja | MsTodoService.handleGraphError | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-handle-graph-error |
| back-endpoint | GET /ms-todo/status | apps/backend/src/ms-todo/ms-todo.controller.ts | @anchor ms-todo-get-status-endpoint |
| back-endpoint | GET /ms-todo/lists | apps/backend/src/ms-todo/ms-todo.controller.ts | @anchor ms-todo-get-lists-endpoint |
| back-endpoint | DELETE /ms-todo/disconnect | apps/backend/src/ms-todo/ms-todo.controller.ts | @anchor ms-todo-disconnect-endpoint |
| back-endpoint | POST /ms-todo/resync | apps/backend/src/ms-todo/ms-todo.controller.ts | @anchor ms-todo-resync-endpoint |
| schema-pole | UserMsToken.needsReauth | apps/backend/prisma/schema.prisma | @anchor user-ms-token-needs-reauth |
| back-funkcja | MsTodoService.markNeedsReauth | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-mark-needs-reauth |
| back-funkcja | MsTodoService.clearNeedsReauth | apps/backend/src/ms-todo/ms-todo.service.ts | @anchor ms-todo-clear-reauth |

### Moduł UserTask — zadania osobiste

#### Schema (Prisma — `apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | UserTask | apps/backend/prisma/schema.prisma | @anchor user-task |
| schema-pole | UserTask.id | apps/backend/prisma/schema.prisma | @anchor user-task-id |
| schema-pole | UserTask.userId | apps/backend/prisma/schema.prisma | @anchor user-task-user-id |
| schema-pole | UserTask.nodeId | apps/backend/prisma/schema.prisma | @anchor user-task-node-id |
| schema-pole | UserTask.wbsNodeId | apps/backend/prisma/schema.prisma | @anchor user-task-wbs-node-id |
| schema-pole | UserTask.createdById | apps/backend/prisma/schema.prisma | @anchor user-task-created-by-id |
| schema-pole | UserTask.title | apps/backend/prisma/schema.prisma | @anchor user-task-title |
| schema-pole | UserTask.status | apps/backend/prisma/schema.prisma | @anchor user-task-status |
| schema-pole | UserTask.plannedStart | apps/backend/prisma/schema.prisma | @anchor user-task-planned-start |
| schema-pole | UserTask.plannedEnd | apps/backend/prisma/schema.prisma | @anchor user-task-planned-end |
| schema-pole | UserTask.durationMinutes | apps/backend/prisma/schema.prisma | @anchor user-task-duration-minutes |
| schema-pole | UserTask.msEventId | apps/backend/prisma/schema.prisma | @anchor user-task-ms-event-id |
| schema-pole | UserTask.msToDoId | apps/backend/prisma/schema.prisma | @anchor user-task-ms-todo-id |
| schema-pole | UserTask.msListName | apps/backend/prisma/schema.prisma | @anchor user-task-ms-list-name |
| schema-pole | UserTask.msEtag | apps/backend/prisma/schema.prisma | @anchor user-task-ms-etag |
| schema-pole | UserTask.source | apps/backend/prisma/schema.prisma | @anchor user-task-source |
| schema-pole | UserTask.deletedAt | apps/backend/prisma/schema.prisma | @anchor user-task-deleted-at |
| schema-relacja | UserTask.user | apps/backend/prisma/schema.prisma | @anchor user-task-user |
| schema-relacja | UserTask.node | apps/backend/prisma/schema.prisma | @anchor user-task-node |
| schema-relacja | UserTask.wbsNode | apps/backend/prisma/schema.prisma | @anchor user-task-wbs-node |
| schema-relacja | UserTask.createdBy | apps/backend/prisma/schema.prisma | @anchor user-task-created-by |
| schema-relacja | User.createdUserTasks | apps/backend/prisma/schema.prisma | @anchor user-created-user-tasks |
| schema-relacja | UserTask.reminders | apps/backend/prisma/schema.prisma | @anchor user-task-reminders |
| schema-pole | UserTask.visibilityType | apps/backend/prisma/schema.prisma | @anchor user-task-visibility-type |
| schema-pole | UserTask.category | apps/backend/prisma/schema.prisma | @anchor user-task-category |
| schema-pole | UserTask.phase | apps/backend/prisma/schema.prisma | @anchor user-task-phase |
| schema-pole | UserTask.requirementItemId | apps/backend/prisma/schema.prisma | @anchor user-task-requirement-item-id |
| schema-pole | UserTask.isAiGenerated | apps/backend/prisma/schema.prisma | @anchor user-task-is-ai-generated |
| schema-pole | UserTask.isApproved | apps/backend/prisma/schema.prisma | @anchor user-task-is-approved |
| schema-pole | UserTask.legacySubtaskId | apps/backend/prisma/schema.prisma | @anchor user-task-legacy-subtask-id |
| schema-relacja | UserTask.budgetItems | apps/backend/prisma/schema.prisma | @anchor user-task-budget-items |
| schema-relacja | UserTask.schematicDocuments | apps/backend/prisma/schema.prisma | @anchor user-task-schematic-documents |
| schema-relacja | UserTask.schematicMarkers | apps/backend/prisma/schema.prisma | @anchor user-task-schematic-markers |
| schema-relacja | UserTask.markerLinks | apps/backend/prisma/schema.prisma | @anchor user-task-marker-links |
| schema-relacja | UserTask.materialRequirements | apps/backend/prisma/schema.prisma | @anchor user-task-material-requirements |
| schema-model | UserTaskMarkerLink | apps/backend/prisma/schema.prisma | @anchor user-task-marker-link |
| schema-pole | UserTaskMarkerLink.userTaskId | apps/backend/prisma/schema.prisma | @anchor user-task-marker-link-user-task-id |
| schema-pole | UserTaskMarkerLink.markerId | apps/backend/prisma/schema.prisma | @anchor user-task-marker-link-marker-id |
| schema-pole | BudgetLineItem.userTaskId | apps/backend/prisma/schema.prisma | @anchor budget-line-item-user-task-id |
| schema-relacja | BudgetLineItem.userTask | apps/backend/prisma/schema.prisma | @anchor budget-line-item-user-task |
| schema-pole | SchematicDocument.userTaskId | apps/backend/prisma/schema.prisma | @anchor schematic-document-user-task-id |
| schema-relacja | SchematicDocument.userTask | apps/backend/prisma/schema.prisma | @anchor schematic-document-user-task |
| schema-pole | SchematicMarker.userTaskId | apps/backend/prisma/schema.prisma | @anchor schematic-marker-user-task-id |
| schema-relacja | SchematicMarker.userTask | apps/backend/prisma/schema.prisma | @anchor schematic-marker-user-task |
| schema-relacja | SchematicMarker.userTaskLinks | apps/backend/prisma/schema.prisma | @anchor schematic-marker-user-task-links |
| schema-model | TaskReminder | apps/backend/prisma/schema.prisma | @anchor task-reminder |
| schema-pole | TaskReminder.userTaskId | apps/backend/prisma/schema.prisma | @anchor task-reminder-user-task-id |
| schema-pole | TaskReminder.userId | apps/backend/prisma/schema.prisma | @anchor task-reminder-user-id |
| schema-pole | TaskReminder.remindAt | apps/backend/prisma/schema.prisma | @anchor task-reminder-remind-at |
| schema-pole | TaskReminder.sentAt | apps/backend/prisma/schema.prisma | @anchor task-reminder-sent-at |
| schema-pole | TaskReminder.snoozedFrom | apps/backend/prisma/schema.prisma | @anchor task-reminder-snoozed-from |
| schema-pole | TaskReminder.recurIntervalMinutes | apps/backend/prisma/schema.prisma | @anchor task-reminder-recur-interval-minutes |
| schema-pole | TaskReminder.recurEnd | apps/backend/prisma/schema.prisma | @anchor task-reminder-recur-end |
| schema-pole | TaskReminder.lastFiredAt | apps/backend/prisma/schema.prisma | @anchor task-reminder-last-fired-at |
| schema-pole | TaskReminder.lastPushedAt | apps/backend/prisma/schema.prisma | @anchor task-reminder-last-pushed-at |
| schema-model | MsTodoSyncState | apps/backend/prisma/schema.prisma | @anchor ms-todo-sync-state |
| schema-pole | MsTodoSyncState.deltaLink | apps/backend/prisma/schema.prisma | @anchor ms-todo-sync-state-delta-link |
| schema-pole | MsTodoSyncState.lastSyncAt | apps/backend/prisma/schema.prisma | @anchor ms-todo-sync-state-last-sync-at |
| schema-pole | ProcessNode.taskListSlug | apps/backend/prisma/schema.prisma | @anchor process-node-task-list-slug |

### Moduł NotificationSettings

#### Schema (Prisma — `apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | SystemNotificationSettings | apps/backend/prisma/schema.prisma | @anchor notif-settings-id |
| schema-pole | SystemNotificationSettings.defaultReminderHour | apps/backend/prisma/schema.prisma | @anchor notif-settings-default-reminder-hour |
| schema-json | SystemNotificationSettings.snoozePresetsMinutes | apps/backend/prisma/schema.prisma | @anchor notif-settings-snooze-presets |
| schema-pole | SystemNotificationSettings.trashRetentionDays | apps/backend/prisma/schema.prisma | @anchor notif-settings-trash-retention-days |
| schema-pole | SystemNotificationSettings.msTodoSyncIntervalMinutes | apps/backend/prisma/schema.prisma | @anchor notif-settings-ms-todo-sync-interval |
| schema-pole | SystemNotificationSettings.msTodoEnabled | apps/backend/prisma/schema.prisma | @anchor notif-settings-ms-todo-enabled |
| schema-pole | SystemNotificationSettings.webPushEnabled | apps/backend/prisma/schema.prisma | @anchor notif-settings-web-push-enabled |
| schema-pole | SystemNotificationSettings.updatedAt | apps/backend/prisma/schema.prisma | @anchor notif-settings-updated-at |

#### Backend (`apps/backend/src/notification-settings/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | NotificationSettingsModule | apps/backend/src/notification-settings/notification-settings.module.ts | @anchor notif-settings-module |
| back-serwis | NotificationSettingsService | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-service |
| back-stala | SINGLETON_ID (notif) | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-singleton-id |
| back-funkcja | NotificationSettingsService.getOrCreate | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-service-get-or-create |
| back-funkcja | NotificationSettingsService.get | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-service-get |
| back-funkcja | NotificationSettingsService.update | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-service-update |
| back-funkcja | NotificationSettingsService.getStats | apps/backend/src/notification-settings/notification-settings.service.ts | @anchor notif-settings-service-get-stats |
| back-controller | NotificationSettingsController | apps/backend/src/notification-settings/notification-settings.controller.ts | @anchor notif-settings-controller |
| back-endpoint | GET /notification-settings | apps/backend/src/notification-settings/notification-settings.controller.ts | @anchor notif-settings-controller |
| back-endpoint | PATCH /notification-settings | apps/backend/src/notification-settings/notification-settings.controller.ts | @anchor notif-settings-controller |
| back-endpoint | POST /notification-settings/test-push | apps/backend/src/notification-settings/notification-settings.controller.ts | @anchor notif-settings-controller |

#### Frontend (`apps/frontend/src/NotificationSettingsPage.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-funkcja | fetchSettings | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notif-settings-fetch |
| ui-funkcja | handleSave | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notif-settings-handle-save |
| ui-funkcja | handleTestPush | apps/frontend/src/NotificationSettingsPage.jsx | @anchor notif-settings-handle-test-push |

### Moduł ExchangeRates (kursy NBP)

#### Backend (`apps/backend/src/exchange-rates/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-serwis | ExchangeRatesService | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rates-service |
| back-stala | cache | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rates-cache |
| back-funkcja | refresh (cron) | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rates-cron |
| back-funkcja | getRates | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rates-get |
| back-funkcja | fetchNbpRate | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor fetch-nbp-rate |
| schema-pole | ProcessNode.currency (waluta zamówienia PLN | EUR) | apps/backend/prisma/schema.prisma | @anchor process-node-currency |
| schema-pole | LeafActual.currency (waluta faktury zakupu, NULL = waluta zamówienia) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-currency |
| schema-pole | LeafActual.unitCostOriginal (koszt jedn. w walucie faktury) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-unit-cost-original |
| schema-pole | LeafActual.exchangeRate (kurs waluta faktury → waluta zamówienia) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-exchange-rate |
| schema-pole | LeafActual.rateDate (data tabeli NBP; NULL = kurs ręczny) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-rate-date |
| back-stala | dated (cache kursów NBP per waluta i dzień) | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rates-dated-cache |
| back-funkcja | fetchNbpRateBefore (kurs NBP z dnia roboczego przed datą) | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor fetch-nbp-rate-before |
| back-funkcja | getCrossRate (kurs krzyżowy przez PLN na dzień zdarzenia) | apps/backend/src/exchange-rates/exchange-rates.service.ts | @anchor exchange-rate-cross |
| back-endpoint | GET /exchange-rates/cross?from&to&date | apps/backend/src/exchange-rates/exchange-rates.controller.ts | @anchor exchange-rates-cross-endpoint |
| back-typ | LeafActualInput.currency / unitCostOriginal / exchangeRate | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-input-currency |
| back-funkcja | currencyFields (przeliczenie wpisu zakupu na walutę zamówienia) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-currency-fields |
| back-stala | ORDER_CURRENCIES (PLN, EUR) | apps/backend/src/process-tree/process-tree.service.ts | @anchor order-currencies |
| back-funkcja | getOrderCurrency | apps/backend/src/process-tree/process-tree.service.ts | @anchor order-currency-get |
| back-funkcja | setOrderCurrency (znacznik, bez przeliczania kwot) | apps/backend/src/process-tree/process-tree.service.ts | @anchor order-currency-set |
| back-endpoint | GET /process-tree/:id/currency | apps/backend/src/process-tree/process-tree.controller.ts | @anchor order-currency-get-endpoint |
| back-endpoint | PATCH /process-tree/:id/currency | apps/backend/src/process-tree/process-tree.controller.ts | @anchor order-currency-set-endpoint |
| ui-stala | ORDER_CURRENCIES / PURCHASE_CURRENCIES | apps/frontend/src/utils/currency.js | @anchor order-currencies-ui |
| ui-stala | CURRENCY_SYMBOLS | apps/frontend/src/utils/currency.js | @anchor currency-symbols |
| ui-stan | state (waluta aktywnego zamówienia, store modułowy) | apps/frontend/src/utils/currency.js | @anchor order-currency-store |
| ui-funkcja | currencyCode | apps/frontend/src/utils/currency.js | @anchor currency-code |
| ui-funkcja | currencySymbol | apps/frontend/src/utils/currency.js | @anchor currency-symbol |
| ui-funkcja | fmtMoney | apps/frontend/src/utils/currency.js | @anchor fmt-money |
| ui-funkcja | excelMoneyFmt | apps/frontend/src/utils/currency.js | @anchor excel-money-fmt |
| ui-stan | plnRates (bieżące kursy NBP do cen ofert) | apps/frontend/src/utils/currency.js | @anchor pln-rates |
| ui-funkcja | toOrderCurrency | apps/frontend/src/utils/currency.js | @anchor to-order-currency |
| ui-funkcja | loadOrderCurrency | apps/frontend/src/utils/currency.js | @anchor load-order-currency |
| ui-funkcja | saveOrderCurrency | apps/frontend/src/utils/currency.js | @anchor save-order-currency |
| ui-hook | useOrderCurrency | apps/frontend/src/utils/currency.js | @anchor use-order-currency |
| ui-funkcja | fetchCrossRate | apps/frontend/src/utils/currency.js | @anchor fetch-cross-rate |
| ui-dropdown | CurrencyPill (fistaszek waluty zakupu) | apps/frontend/src/components/shared/wbs/CurrencyPill.jsx | @anchor currency-pill |
| ui-hook | useRatePreview | apps/frontend/src/components/shared/wbs/CurrencyPill.jsx | @anchor use-rate-preview |
| ui-sekcja | ConvertedNote (przeliczenie i kurs pod kwotą obcą) | apps/frontend/src/components/shared/wbs/CurrencyPill.jsx | @anchor converted-note |
| ui-funkcja | loadOrderCurrency w Dashboardzie (aktywne zamówienie) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-load-order-currency |
| ui-przycisk | Waluta zamówienia PLN / EUR (Informacje o zamówieniu) | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor requirements-order-currency |
| ui-stan | draft.currency (waluta faktury w formularzu zakupu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-currency |
| ui-wiersz | CurrencyNoteRow (przeliczenie waluty w wierszu pod wpisem zakupu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-currency-note-row |
| back-controller | ExchangeRatesController | apps/backend/src/exchange-rates/exchange-rates.controller.ts | @anchor exchange-rates-controller |
| back-endpoint | GET /exchange-rates | apps/backend/src/exchange-rates/exchange-rates.controller.ts | @anchor exchange-rates-endpoint |
| back-modul | ExchangeRatesModule | apps/backend/src/exchange-rates/exchange-rates.module.ts | @anchor exchange-rates-module |

#### Frontend (`apps/frontend/src/DashboardPage.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | exchangeRates | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-exchange-rates |
| ui-sekcja | kontener kursów NBP | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-exchange-rates-box |
| back-serwis | downloadFile (OneDrive) | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-download-file |
| back-endpoint | GET /onedrive/content/:nodeId | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-content-endpoint |
| ui-stan | preview (OneDriveFilesSection) | apps/frontend/src/components/shared/OneDriveFilesSection.jsx | @anchor onedrive-files-preview |
| ui-funkcja | fileIcon (PropertyPreview) | apps/frontend/src/components/shared/PropertyPreview.jsx | @anchor property-preview-file-icon |

### Moduł QuickQuote / baseline (Faza 0 — schemat)

#### Schema (Prisma — `apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | Supplier | apps/backend/prisma/schema.prisma | @anchor supplier |
| schema-pole | Supplier.id | apps/backend/prisma/schema.prisma | @anchor supplier-id |
| schema-pole | Supplier.name | apps/backend/prisma/schema.prisma | @anchor supplier-name |
| schema-pole | Supplier.nip | apps/backend/prisma/schema.prisma | @anchor supplier-nip |
| schema-pole | Supplier.address | apps/backend/prisma/schema.prisma | @anchor supplier-address |
| schema-pole | Supplier.contactPerson | apps/backend/prisma/schema.prisma | @anchor supplier-contact-person |
| schema-pole | Supplier.contactEmail | apps/backend/prisma/schema.prisma | @anchor supplier-contact-email |
| schema-pole | Supplier.contactPhone | apps/backend/prisma/schema.prisma | @anchor supplier-contact-phone |
| schema-pole | Supplier.apiAdapter | apps/backend/prisma/schema.prisma | @anchor supplier-api-adapter |
| schema-pole | Supplier.isActive | apps/backend/prisma/schema.prisma | @anchor supplier-is-active |
| schema-pole | Supplier.vatStatus | apps/backend/prisma/schema.prisma | @anchor supplier-vat-status |
| schema-pole | Supplier.verifiedAt | apps/backend/prisma/schema.prisma | @anchor supplier-verified-at |
| schema-relacja | Supplier.offers | apps/backend/prisma/schema.prisma | @anchor supplier-offers |
| schema-relacja | Supplier.quickQuoteItems | apps/backend/prisma/schema.prisma | @anchor supplier-quick-quote-items |
| schema-model | QuickQuote | apps/backend/prisma/schema.prisma | @anchor quick-quote |
| schema-pole | QuickQuote.id | apps/backend/prisma/schema.prisma | @anchor quick-quote-id |
| schema-pole | QuickQuote.nodeId | apps/backend/prisma/schema.prisma | @anchor quick-quote-node-id |
| schema-pole | QuickQuote.name | apps/backend/prisma/schema.prisma | @anchor quick-quote-name |
| schema-pole | QuickQuote.status | apps/backend/prisma/schema.prisma | @anchor quick-quote-status |
| schema-pole | QuickQuote.parentId | apps/backend/prisma/schema.prisma | @anchor quick-quote-parent-id |
| schema-pole | QuickQuote.validUntil | apps/backend/prisma/schema.prisma | @anchor quick-quote-valid-until |
| schema-pole | QuickQuote.lockedAt | apps/backend/prisma/schema.prisma | @anchor quick-quote-locked-at |
| schema-pole | QuickQuote.lockedBy | apps/backend/prisma/schema.prisma | @anchor quick-quote-locked-by |
| schema-pole | QuickQuote.createdBy | apps/backend/prisma/schema.prisma | @anchor quick-quote-created-by |
| schema-relacja | QuickQuote.node | apps/backend/prisma/schema.prisma | @anchor quick-quote-node |
| schema-relacja | QuickQuote.parent | apps/backend/prisma/schema.prisma | @anchor quick-quote-parent |
| schema-relacja | QuickQuote.children | apps/backend/prisma/schema.prisma | @anchor quick-quote-children |
| schema-relacja | QuickQuote.items | apps/backend/prisma/schema.prisma | @anchor quick-quote-items |
| schema-model | QuickQuoteItem | apps/backend/prisma/schema.prisma | @anchor quick-quote-item |
| schema-pole | QuickQuoteItem.id | apps/backend/prisma/schema.prisma | @anchor qq-item-id |
| schema-pole | QuickQuoteItem.quickQuoteId | apps/backend/prisma/schema.prisma | @anchor qq-item-quick-quote-id |
| schema-pole | QuickQuoteItem.materialRequirementId | apps/backend/prisma/schema.prisma | @anchor qq-item-material-requirement-id |
| schema-pole | QuickQuoteItem.reqName | apps/backend/prisma/schema.prisma | @anchor qq-item-req-name |
| schema-pole | QuickQuoteItem.qtyAtCapture | apps/backend/prisma/schema.prisma | @anchor qq-item-qty-at-capture |
| schema-pole | QuickQuoteItem.unit | apps/backend/prisma/schema.prisma | @anchor qq-item-unit |
| schema-pole | QuickQuoteItem.source | apps/backend/prisma/schema.prisma | @anchor qq-item-source |
| schema-pole | QuickQuoteItem.supplierId | apps/backend/prisma/schema.prisma | @anchor qq-item-supplier-id |
| schema-pole | QuickQuoteItem.externalRef | apps/backend/prisma/schema.prisma | @anchor qq-item-external-ref |
| schema-pole | QuickQuoteItem.sourceUrl | apps/backend/prisma/schema.prisma | @anchor qq-item-source-url |
| schema-pole | QuickQuoteItem.capturedAt | apps/backend/prisma/schema.prisma | @anchor qq-item-captured-at |
| schema-pole | QuickQuoteItem.queriedBy | apps/backend/prisma/schema.prisma | @anchor qq-item-queried-by |
| schema-pole | QuickQuoteItem.priceOriginalNetto | apps/backend/prisma/schema.prisma | @anchor qq-item-price-original-netto |
| schema-pole | QuickQuoteItem.currency | apps/backend/prisma/schema.prisma | @anchor qq-item-currency |
| schema-pole | QuickQuoteItem.exchangeRate | apps/backend/prisma/schema.prisma | @anchor qq-item-exchange-rate |
| schema-pole | QuickQuoteItem.rateDate | apps/backend/prisma/schema.prisma | @anchor qq-item-rate-date |
| schema-pole | QuickQuoteItem.priceNettoPln | apps/backend/prisma/schema.prisma | @anchor qq-item-price-netto-pln |
| schema-pole | QuickQuoteItem.priceNettoApi | apps/backend/prisma/schema.prisma | @anchor qq-item-price-netto-api |
| schema-relacja | QuickQuoteItem.quickQuote | apps/backend/prisma/schema.prisma | @anchor qq-item-quick-quote |
| schema-relacja | QuickQuoteItem.materialRequirement | apps/backend/prisma/schema.prisma | @anchor qq-item-material-requirement |
| schema-relacja | QuickQuoteItem.supplier | apps/backend/prisma/schema.prisma | @anchor qq-item-supplier |
| schema-pole | Offer.supplierId | apps/backend/prisma/schema.prisma | @anchor offer-supplier-id |
| schema-pole | Offer.offerNumber | apps/backend/prisma/schema.prisma | @anchor offer-offer-number |
| schema-pole | Offer.offerDate | apps/backend/prisma/schema.prisma | @anchor offer-offer-date |
| schema-pole | Offer.validUntil | apps/backend/prisma/schema.prisma | @anchor offer-valid-until |
| schema-relacja | Offer.supplier | apps/backend/prisma/schema.prisma | @anchor offer-supplier |
| schema-pole | ProcessNode.orderStage | apps/backend/prisma/schema.prisma | @anchor process-node-order-stage |
| schema-pole | ProcessNode.acceptedVersionId | apps/backend/prisma/schema.prisma | @anchor process-node-accepted-version-id |
| schema-pole | ProcessNode.acceptedAt | apps/backend/prisma/schema.prisma | @anchor process-node-accepted-at |
| schema-pole | ProcessNode.acceptedBy | apps/backend/prisma/schema.prisma | @anchor process-node-accepted-by |
| schema-relacja | ProcessNode.acceptedVersion | apps/backend/prisma/schema.prisma | @anchor process-node-accepted-version |
| schema-relacja | ProcessNode.quickQuotes | apps/backend/prisma/schema.prisma | @anchor process-node-quick-quotes |
| schema-relacja | ProjectVersion.acceptedForNodes | apps/backend/prisma/schema.prisma | @anchor project-version-accepted-for-nodes |
| schema-pole | MaterialRequirement.sourceRequirementId | apps/backend/prisma/schema.prisma | @anchor mat-req-source-requirement-id |
| schema-pole | MaterialRequirement.budgetSource | apps/backend/prisma/schema.prisma | @anchor mat-req-budget-source |
| schema-relacja | MaterialRequirement.quickQuoteItems | apps/backend/prisma/schema.prisma | @anchor mat-req-quick-quote-items |
| schema-relacja | MaterialRequirement.offerParts | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-parts |
| schema-model | MaterialRequirementOfferPart (pozycja ofertowana w częściach) | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part |
| schema-pole | MaterialRequirementOfferPart.id | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-id |
| schema-pole | MaterialRequirementOfferPart.materialRequirementId | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-material-requirement-id |
| schema-pole | MaterialRequirementOfferPart.offerId | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-offer-id |
| schema-pole | MaterialRequirementOfferPart.positionIdx (NULL = cała oferta) | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-position-idx |
| schema-pole | MaterialRequirementOfferPart.qty | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-qty |
| schema-json | MaterialRequirementOfferPart.snapshot | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-snapshot |
| schema-pole | MaterialRequirementOfferPart.sortOrder | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-sort-order |
| schema-relacja | MaterialRequirementOfferPart.materialRequirement | apps/backend/prisma/schema.prisma | @anchor mat-req-offer-part-material-requirement |

### Moduł Suppliers — rejestr dostawców + NIP (Faza 1)

#### Backend (`apps/backend/src/suppliers/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | SuppliersModule | apps/backend/src/suppliers/suppliers.module.ts | @anchor suppliers-module |
| back-serwis | SuppliersService | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-service |
| back-typ | SupplierUpsertInput | apps/backend/src/suppliers/suppliers.service.ts | @anchor supplier-upsert-input |
| back-funkcja | SuppliersService.findAll | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-find-all |
| back-funkcja | SuppliersService.findOne | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-find-one |
| back-funkcja | SuppliersService.create | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-create |
| back-funkcja | SuppliersService.update | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-update |
| back-funkcja | SuppliersService.resolveWriteData | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-resolve-write-data |
| back-serwis | NipLookupService | apps/backend/src/suppliers/nip-lookup.service.ts | @anchor nip-lookup-service |
| back-typ | NipLookupResult | apps/backend/src/suppliers/nip-lookup.service.ts | @anchor nip-lookup-result |
| back-funkcja | NipLookupService.normalizeNip | apps/backend/src/suppliers/nip-lookup.service.ts | @anchor normalize-nip |
| back-funkcja | NipLookupService.validateNipChecksum | apps/backend/src/suppliers/nip-lookup.service.ts | @anchor validate-nip-checksum |
| back-funkcja | NipLookupService.lookup | apps/backend/src/suppliers/nip-lookup.service.ts | @anchor nip-lookup-fetch |
| back-controller | SuppliersController | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-controller |
| back-endpoint | GET /suppliers | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-get-endpoint |
| back-endpoint | GET /suppliers/nip-lookup/:nip | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-nip-lookup-endpoint |
| back-endpoint | GET /suppliers/:id | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-get-one-endpoint |
| back-endpoint | POST /suppliers | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-post-endpoint |
| back-endpoint | PATCH /suppliers/:id | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-patch-endpoint |

#### Frontend (`apps/frontend/src/components/shared/SupplierPicker.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-dropdown | SupplierPicker | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker |
| ui-stan | query | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-query |
| ui-stan | createMode | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-create-mode |
| ui-stan | nipInput | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-nip-input |
| ui-stan | freeName | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-free-name |
| ui-stan | nipPreview | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-nip-preview |
| ui-funkcja | fetchSuppliers | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-fetch |
| ui-funkcja | handleNipLookup | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-nip-lookup |
| ui-funkcja | handleCreate | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-create |
| ui-funkcja | clearSupplier | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-clear |
| ui-funkcja | handleAutoCreate (dostawca spoza listy dopisywany bez NIP: Enter / Tab / klik obok) | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-auto-create |
| ui-propsy | SupplierPicker.textClass | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-text-class |
| ui-propsy | SupplierPicker.size (md / sm / xs) | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-size |
| ui-propsy | SupplierPicker.placeholder | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-placeholder |

### Moduł kanał PDF — dostawca w ofercie (Faza 2)

#### Backend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | MaterialRequirementsService.extractParsedOffer | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor extract-parsed-offer |
| back-funkcja | OffersService.create (meta oferty) | apps/backend/src/offers/offers.service.ts | @anchor offer-meta-input |

#### Frontend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | supplierMeta | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-supplier-meta |
| ui-stan | supplier (OfferParsePanel) | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-supplier-selected |
| ui-stan | supplierNotice | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-supplier-notice |
| ui-stan | offerMeta | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-meta |
| ui-funkcja | matchSupplier | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-match-supplier |
| ui-funkcja | createSupplierFromNip | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-create-supplier-from-nip |
| ui-sekcja | blok dostawcy w OfferParsePanel | apps/frontend/src/components/shared/DocumentViewer.jsx | @anchor offer-supplier-block |
| ui-sekcja | badge dostawcy w OffersTable | apps/frontend/src/components/shared/OffersTab.jsx | @anchor offers-table-supplier-badge |
| ui-stala | THEMES (SupplierPicker) | apps/frontend/src/components/shared/SupplierPicker.jsx | @anchor supplier-picker-theme |

### Moduł QuickQuotes — silnik szybkich wycen (Faza 3)

#### Backend (`apps/backend/src/quick-quotes/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | QuickQuotesModule | apps/backend/src/quick-quotes/quick-quotes.module.ts | @anchor quick-quotes-module |
| back-serwis | QuickQuotesService | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-service |
| back-typ | QuickQuoteItemInput | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quote-item-input |
| back-stala | TRANSITIONS | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quote-transitions |
| back-funkcja | QuickQuotesService.list | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-list |
| back-funkcja | QuickQuotesService.get | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-get |
| back-funkcja | QuickQuotesService.create | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-create |
| back-funkcja | QuickQuotesService.update | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-update |
| back-funkcja | QuickQuotesService.remove | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-delete |
| back-funkcja | QuickQuotesService.changeStatus | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-change-status |
| back-funkcja | QuickQuotesService.lock | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-lock |
| back-funkcja | QuickQuotesService.createNewVersion | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-new-version |
| back-funkcja | QuickQuotesService.addItem | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-add-item |
| back-funkcja | QuickQuotesService.updateItem | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-update-item |
| back-funkcja | QuickQuotesService.removeItem | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-remove-item |
| back-funkcja | QuickQuotesService.addStockItems | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-add-stock-items |
| back-funkcja | QuickQuotesService.queryApi | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-query-api |
| back-funkcja | QuickQuotesService.requireEditable | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-require-editable |
| back-funkcja | QuickQuotesService.freezePrice | apps/backend/src/quick-quotes/quick-quotes.service.ts | @anchor quick-quotes-freeze-price |
| back-typ | SupplierGatewayQuery | apps/backend/src/quick-quotes/supplier-gateway.ts | @anchor supplier-gateway-query |
| back-typ | SupplierGatewayResult | apps/backend/src/quick-quotes/supplier-gateway.ts | @anchor supplier-gateway-result |
| back-typ | SupplierGateway (interfejs) | apps/backend/src/quick-quotes/supplier-gateway.ts | @anchor supplier-gateway |
| back-stala | SUPPLIER_GATEWAYS | apps/backend/src/quick-quotes/supplier-gateway.ts | @anchor supplier-gateways-token |
| back-controller | QuickQuotesController | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-controller |
| back-endpoint | GET /quick-quotes | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-get-endpoint |
| back-endpoint | GET /quick-quotes/:id | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-get-one-endpoint |
| back-endpoint | POST /quick-quotes | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-post-endpoint |
| back-endpoint | PATCH /quick-quotes/:id | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-patch-endpoint |
| back-endpoint | DELETE /quick-quotes/:id | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-delete-endpoint |
| back-endpoint | PATCH /quick-quotes/:id/status | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-status-endpoint |
| back-endpoint | POST /quick-quotes/:id/new-version | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-new-version-endpoint |
| back-endpoint | POST /quick-quotes/:id/items | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-post-item-endpoint |
| back-endpoint | PATCH /quick-quotes/:id/items/:itemId | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-patch-item-endpoint |
| back-endpoint | DELETE /quick-quotes/:id/items/:itemId | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-delete-item-endpoint |
| back-endpoint | POST /quick-quotes/:id/items/from-stock | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-stock-endpoint |
| back-endpoint | POST /quick-quotes/:id/items/query-api | apps/backend/src/quick-quotes/quick-quotes.controller.ts | @anchor quick-quotes-query-api-endpoint |

#### Frontend (`apps/frontend/src/components/shared/QuickQuotesSection.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | QuickQuotesSection | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor quick-quotes-section |
| ui-stala | STATUS_STYLES | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-status-styles |
| ui-stala | SOURCE_STYLES | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-source-styles |
| ui-stan | expandedId | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-expanded-id |
| ui-stan | detail | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-detail |
| ui-stan | requirements | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-requirements |
| ui-stan | newItem | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-new-item |
| ui-funkcja | fetchList | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-fetch-list |
| ui-funkcja | fetchDetail | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-fetch-detail |
| ui-funkcja | handleCreate | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-create |
| ui-funkcja | changeStatus | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-change-status |
| ui-funkcja | handleNewVersion | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-new-version |
| ui-funkcja | handleFromStock | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-from-stock |
| ui-funkcja | handleAddItem | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-add-item |
| ui-funkcja | handlePriceEdit | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-update-item-price |
| ui-sekcja | sekcja Szybkie wyceny w OffersTab | apps/frontend/src/components/shared/OffersTab.jsx | @anchor offers-tab-quick-quotes-section |

### Moduł Orders — akceptacja wersji i etapy zamówienia (Faza 4)

#### Backend (`apps/backend/src/orders/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | OrdersModule | apps/backend/src/orders/orders.module.ts | @anchor orders-module |
| back-serwis | OrdersService | apps/backend/src/orders/orders.service.ts | @anchor orders-service |
| back-funkcja | OrdersService.getAcceptance | apps/backend/src/orders/orders.service.ts | @anchor orders-get-acceptance |
| back-funkcja | OrdersService.acceptPreview | apps/backend/src/orders/orders.service.ts | @anchor orders-accept-preview |
| back-funkcja | OrdersService.accept | apps/backend/src/orders/orders.service.ts | @anchor orders-accept |
| back-funkcja | OrdersService.revokeAccept | apps/backend/src/orders/orders.service.ts | @anchor orders-revoke-accept |
| back-funkcja | OrdersService.statusesToRestore | apps/backend/src/orders/orders.service.ts | @anchor orders-statuses-to-restore |
| back-funkcja | OrdersService.snapshotLabelFor | apps/backend/src/orders/orders.service.ts | @anchor orders-snapshot-label |
| back-funkcja | VersioningService.createFrozenCopy | apps/backend/src/ai/versioning.service.ts | @anchor create-frozen-copy |
| back-controller | OrdersController | apps/backend/src/orders/orders.controller.ts | @anchor orders-controller |
| back-endpoint | GET /orders/:nodeId/acceptance | apps/backend/src/orders/orders.controller.ts | @anchor orders-acceptance-endpoint |
| back-endpoint | GET /orders/:nodeId/accept-preview | apps/backend/src/orders/orders.controller.ts | @anchor orders-accept-preview-endpoint |
| back-endpoint | POST /orders/:nodeId/accept | apps/backend/src/orders/orders.controller.ts | @anchor orders-accept-endpoint |
| back-endpoint | POST /orders/:nodeId/revoke-accept | apps/backend/src/orders/orders.controller.ts | @anchor orders-revoke-accept-endpoint |
| back-funkcja | guard edycji budżetu po akceptacji | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-budget-guard |

#### Frontend (`apps/frontend/src/DashboardPage.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | acceptance | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-acceptance |
| ui-stan | acceptModal | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-accept-modal |
| ui-stan | revokeModal | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-revoke-modal |
| ui-funkcja | fetchAcceptance | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-fetch-acceptance |
| ui-funkcja | openAcceptModal | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-open-accept-modal |
| ui-funkcja | confirmAccept | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-confirm-accept |
| ui-funkcja | confirmRevoke | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-confirm-revoke |
| ui-sekcja | badge BASELINE na wierszu wersji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-baseline-badge |
| ui-przycisk | kciuk akceptacji wersji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-thumbs-up |
| ui-przycisk | cofnięcie akceptacji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-revoke-button |
| ui-stan | baselineAccepted | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-baseline-accepted |
| ui-modal | modal akceptacji wersji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-accept-version-modal |
| ui-modal | modal cofnięcia akceptacji | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-revoke-accept-modal |

### Moduł Comparison — porównanie baseline vs żywe (Faza 5)

#### Backend (`apps/backend/src/orders/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | OrdersService.comparison | apps/backend/src/orders/orders.service.ts | @anchor orders-comparison |
| back-endpoint | GET /orders/:nodeId/comparison | apps/backend/src/orders/orders.controller.ts | @anchor orders-comparison-endpoint |

#### Frontend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-panel | ComparisonPanel | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-panel |
| ui-stala | DEV_STYLES | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-dev-styles |
| ui-stala | OFFER_CLS / PURCHASE_CLS | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-side-styles |
| ui-wiersz | strona Zakupu bez produktu isPurchase | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-not-purchased |
| ui-kolumna | podsumowanie Δ w nagłówku kolumny | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-delta-summary |
| ui-kolumna | sumy stron Wycena/Zakup w nagłówkach grup | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-side-sums |
| ui-funkcja | fitTableFont | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-fit-font |
| back-funkcja | usuwanie kart bez powiązania WBS w deleteNode | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor delete-node-orphan-cards |
| back-funkcja | buildOffer (strona Wycena) | apps/backend/src/orders/orders.service.ts | @anchor comparison-build-offer |
| back-funkcja | buildPurchase (strona Zakup) | apps/backend/src/orders/orders.service.ts | @anchor comparison-build-purchase |
| ui-funkcja | fetchComparison | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-fetch |
| ui-funkcja | exportExcel (comparison) | apps/frontend/src/components/shared/ComparisonPanel.jsx | @anchor comparison-export-excel |
| ui-sekcja | osadzenie panelu w wycenie BASELINE | apps/frontend/src/components/shared/QuickQuotesSection.jsx | @anchor qq-comparison-embed |
| ui-stan | comparisonKpi | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor materials-comparison-kpi |
| ui-stan | showComparison | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor materials-show-comparison |
| ui-przycisk | chip Δ/pokrycie w nagłówku sekcji Materiały | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor materials-comparison-chip |
| ui-modal | modal panelu porównawczego | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor materials-comparison-modal |

### Moduł Realizacja — etapowe wpisy zakupu i wykonania na liściu WBS

#### Backend (`apps/backend/prisma/schema.prisma`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | LeafActual | apps/backend/prisma/schema.prisma | @anchor leaf-actual |
| schema-pole | LeafActual.id | apps/backend/prisma/schema.prisma | @anchor leaf-actual-id |
| schema-pole | LeafActual.wbsRootId | apps/backend/prisma/schema.prisma | @anchor leaf-actual-wbs-root-id |
| schema-pole | LeafActual.nodeId | apps/backend/prisma/schema.prisma | @anchor leaf-actual-node-id |
| schema-pole | LeafActual.entryDate | apps/backend/prisma/schema.prisma | @anchor leaf-actual-entry-date |
| schema-pole | LeafActual.qty | apps/backend/prisma/schema.prisma | @anchor leaf-actual-qty |
| schema-pole | LeafActual.unitCost | apps/backend/prisma/schema.prisma | @anchor leaf-actual-unit-cost |
| schema-pole | LeafActual.comment | apps/backend/prisma/schema.prisma | @anchor leaf-actual-comment |
| schema-pole | LeafActual.docNumber | apps/backend/prisma/schema.prisma | @anchor leaf-actual-doc-number |
| schema-pole | LeafActual.manufacturer | apps/backend/prisma/schema.prisma | @anchor leaf-actual-manufacturer |
| schema-pole | LeafActual.model | apps/backend/prisma/schema.prisma | @anchor leaf-actual-model |
| schema-pole | LeafActual.ean (kod EAN kupionego egzemplarza) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-ean |
| schema-pole | LeafActual.scope (zakres — liście bez karty) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-scope |
| schema-pole | LeafActual.status (planowy / pozaplanowy / prognozowany) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-status |
| schema-enum | LeafActualStatus (PLANNED / UNPLANNED / FORECAST) | apps/backend/prisma/schema.prisma | @anchor leaf-actual-status-enum |
| back-stala | ENTRY_SELECT (kształt wpisu realizacji w odpowiedziach) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-entry-select |
| back-dto | LeafActualInput.status | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-input-status |
| back-stala | LEAF_ACTUAL_STATUSES (dozwolone statusy wpisu, walidacja) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-statuses |
| back-funkcja | leafName / leafType na wpisie (najnowszy klon korzenia) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-leaf-label |
| back-dto | createdAt w pozycji drzewa unified | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-unified-created-at |
| schema-pole | LeafActual.supplierId | apps/backend/prisma/schema.prisma | @anchor leaf-actual-supplier-id |
| schema-pole | LeafActual.authorId | apps/backend/prisma/schema.prisma | @anchor leaf-actual-author-id |
| schema-relacja | LeafActual.node | apps/backend/prisma/schema.prisma | @anchor leaf-actual-node |
| schema-relacja | LeafActual.supplier | apps/backend/prisma/schema.prisma | @anchor leaf-actual-supplier |
| schema-relacja | LeafActual.author | apps/backend/prisma/schema.prisma | @anchor leaf-actual-author |
| schema-pole | WbsNode.sourceWbsNodeId | apps/backend/prisma/schema.prisma | @anchor wbs-node-source-wbs-node-id |
| schema-pole | WbsNode.realizationClosed | apps/backend/prisma/schema.prisma | @anchor wbs-node-realization-closed |
| schema-relacja | ProcessNode.leafActuals | apps/backend/prisma/schema.prisma | @anchor process-node-leaf-actuals |
| schema-relacja | Supplier.leafActuals | apps/backend/prisma/schema.prisma | @anchor supplier-leaf-actuals |
| schema-relacja | User.leafActuals | apps/backend/prisma/schema.prisma | @anchor user-leaf-actuals |

#### Backend (`apps/backend/src/leaf-actuals/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-serwis | LeafActualsService | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-service |
| back-typ | ActualsUser | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-user |
| back-dto | LeafActualInput | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-input |
| back-dto | LeafActualInput.ean | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-input-ean |
| back-dto | LeafActualInput.scope | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actual-input-scope |
| back-stala | OPEN_LEAF_TYPES (typy widoczne dla każdej roli) | apps/backend/src/common/leaf-types.util.ts | @anchor open-leaf-types |
| back-funkcja | isOpenLeafType | apps/backend/src/common/leaf-types.util.ts | @anchor is-open-leaf-type |
| back-stala | LEGACY_REQ_TYPE_MAP (backend) | apps/backend/src/common/leaf-types.util.ts | @anchor legacy-req-type-map |
| back-funkcja | normalizeLeafType | apps/backend/src/common/leaf-types.util.ts | @anchor normalize-leaf-type |
| back-stala | DEFAULT_CATALOG_TYPE | apps/backend/src/common/leaf-types.util.ts | @anchor default-catalog-type |
| back-funkcja | isCostLeafType | apps/backend/src/common/leaf-types.util.ts | @anchor is-cost-leaf-type |
| back-stala | NON_COST_NODE_TYPES (lustro frontu) | apps/backend/src/common/leaf-types.util.ts | @anchor non-cost-node-types-back |
| back-funkcja | isCostNode (czy typ węzła niesie koszt i cenę) | apps/backend/src/common/leaf-types.util.ts | @anchor is-cost-node-back |
| back-stala | MILESTONE_TYPE (lustro frontu) | apps/backend/src/common/leaf-types.util.ts | @anchor milestone-type-back |
| back-funkcja | isMilestoneType | apps/backend/src/common/leaf-types.util.ts | @anchor is-milestone-type-back |
| back-stala | MILESTONE_ERR_CHILD / _HAS_KIDS / _ROOT (komunikaty 400 kształtu milestone'a) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor milestone-shape-errors |
| back-funkcja | assertMilestoneTree (zapis drzewa: milestone bez dzieci i nie na najwyższym poziomie) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor assert-milestone-tree |
| back-funkcja | createNode — blokada dziecka pod milestone'em i milestone'a bez rodzica | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-create-milestone-guard |
| back-funkcja | updateNode — typ milestone tylko bez dzieci i z rodzicem; parentId nie pod milestone | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-update-milestone-guard |
| back-funkcja | nodeHasOwnStatus (backend) | apps/backend/src/common/leaf-types.util.ts | @anchor backend-node-has-own-status |
| back-funkcja | guard zapisu statusu gałęzi | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-branch-status-guard |
| back-stala | PURCHASE_LEAF_TYPES (backend) | apps/backend/src/common/leaf-types.util.ts | @anchor purchase-leaf-types-backend |
| back-funkcja | isPurchaseLeafType | apps/backend/src/common/leaf-types.util.ts | @anchor is-purchase-leaf-type |
| back-stala | LOGISTICIAN_ROLE_RE (backend) | apps/backend/src/common/default-logistician.util.ts | @anchor logistician-role-re-backend |
| back-funkcja | contactOwnerLabel (backend) | apps/backend/src/common/default-logistician.util.ts | @anchor contact-owner-label-backend |
| back-funkcja | defaultLogisticianOwner (backend) | apps/backend/src/common/default-logistician.util.ts | @anchor default-logistician-owner-backend |
| back-funkcja | defaultOwnerForPurchase | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor default-owner-for-purchase |
| back-funkcja | guard zapisu właściciela na gałęzi | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-owner-leaf-guard |
| back-funkcja | domyślny logistyk na pozycji zakupowej | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-owner-default-logistician |
| back-stala | PLAN_STATUS_CODES (backend) | apps/backend/src/common/plan-status.util.ts | @anchor plan-status-codes-backend |
| back-stala | MATERIAL_STATUS_LABELS (backend) | apps/backend/src/common/plan-status.util.ts | @anchor material-status-labels-backend |
| back-stala | WORK_STATUS_LABELS (backend) | apps/backend/src/common/plan-status.util.ts | @anchor work-status-labels-backend |
| back-funkcja | normalizeStatusCode (backend) | apps/backend/src/common/plan-status.util.ts | @anchor normalize-status-code-backend |
| back-funkcja | planStatusFromAny (backend) | apps/backend/src/common/plan-status.util.ts | @anchor plan-status-from-any-backend |
| back-funkcja | isRejectedPlan (zakres baseline) | apps/backend/src/common/plan-status.util.ts | @anchor is-rejected-plan |
| back-funkcja | rejectedNodeIds (odrzucone + poddrzewa) | apps/backend/src/common/plan-status.util.ts | @anchor rejected-node-ids |
| back-funkcja | isManagerRoles | apps/backend/src/common/leaf-types.util.ts | @anchor is-manager-roles |
| back-funkcja | filtr roli w dzienniku wpisów | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-role-filter |
| back-funkcja | filtr roli w porównaniu wycena↔zakup | apps/backend/src/orders/orders.service.ts | @anchor comparison-role-filter |
| back-stala | ALL_LEAF_TYPES (komplet typów liści) | apps/backend/src/common/leaf-types.util.ts | @anchor all-leaf-types |
| back-stala | CLOSED_LEAF_TYPES (typy tylko dla managera) | apps/backend/src/common/leaf-types.util.ts | @anchor closed-leaf-types |
| back-funkcja | isClosedLeafType | apps/backend/src/common/leaf-types.util.ts | @anchor is-closed-leaf-type |
| back-funkcja | seesClosedLeaves (rola widzi koszty własne) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-sees-closed-leaves |
| back-funkcja | visibleForCaller (filtr drzewa WBS po roli) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-visible-for-caller |
| back-funkcja | stripMoney (zerowanie kwot węzła) | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-strip-money |
| back-funkcja | ochrona ukrytych liści przy zapisie drzewa | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-save-tree-hidden-guard |
| back-funkcja | zapis drzewa nie nadpisuje strategii istniejących węzłów | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-nodes-save-tree-keeps-strategy |
| back-funkcja | rootOfWbsNode | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-root-of |
| back-funkcja | listByOrder | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-list |
| back-funkcja | create (wpis realizacji) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-create |
| back-funkcja | update (wpis realizacji) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-update |
| back-funkcja | remove (wpis realizacji) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-remove |
| back-funkcja | setClosed (rozliczenie pozycji) | apps/backend/src/leaf-actuals/leaf-actuals.service.ts | @anchor leaf-actuals-close |
| back-controller | LeafActualsController | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-controller |
| back-endpoint | GET /leaf-actuals/order/:nodeId | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-list-endpoint |
| back-endpoint | POST /leaf-actuals | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-create-endpoint |
| back-endpoint | PATCH /leaf-actuals/:id | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-update-endpoint |
| back-endpoint | DELETE /leaf-actuals/:id | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-remove-endpoint |
| back-endpoint | PATCH /leaf-actuals/close/:wbsNodeId | apps/backend/src/leaf-actuals/leaf-actuals.controller.ts | @anchor leaf-actuals-close-endpoint |
| back-modul | LeafActualsModule | apps/backend/src/leaf-actuals/leaf-actuals.module.ts | @anchor leaf-actuals-module |

#### Frontend (`apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stala | TYPE_META (typy liści panelu) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor wbs-materials-type-meta |
| ui-stala | LEAF_TYPES | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor wbs-materials-leaf-types |
| ui-stala | REAL_STATE (kolory stanu realizacji) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-state-styles |
| ui-funkcja | wbsRootOf | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor wbs-root-of |
| ui-funkcja | realizationOf | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-of |
| ui-stan | actuals (wpisy realizacji zamówienia) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-actuals |
| ui-kolumna | Zakup / wykonanie (licznik + pasek) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-realization-col |
| ui-funkcja | resync pól wiersza propozycji | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-row-sync |
| ui-funkcja | zakres odświeżenia po edycji propozycji (silent vs pełne) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-patch-refresh |
| ui-dropdown | ProposalSupplierPicker (oferent produktu w wierszu propozycji) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-supplier-picker |
| ui-stala | PROPOSAL_SUPPLIER_AFTER (miejsce kolumny oferenta) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-supplier-after |
| ui-stala | PROPOSAL_FIELDS.num (pole liczbowe propozycji) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor proposal-field-num |
| ui-stala | NUM_KEYS (pola liczbowe wpisu realizacji) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor realization-entry-num-keys |
| ui-dropdown | Oferent produktu w karcie pozycji | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card-supplier |
| ui-wiersz | RealizationEntryRow | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor realization-entry-row |
| ui-wiersz | osadzenie wierszy wpisów w tabeli | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor realization-entry-rows |
| ui-funkcja | fetchActuals | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor fetch-actuals |
| ui-funkcja | deleteActual | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor delete-actual |
| ui-funkcja | toggleRealizationClosed | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor toggle-realization-closed |
| ui-kolumna | kolumny realizacji w eksporcie Excel | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-export-realization |
| ui-stala | ROW_INPUT (pola wierszy zakupowych) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor realization-row-input |
| ui-stala | ROW_FONT (jeden rozmiar czcionki okien wpisu zakupu) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor realization-row-font |
| ui-funkcja | updateActual (edycja wpisu w miejscu) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor update-actual |

### Moduł Realizacja — zakładka „Tabela realizacji"

#### Wspólne (`apps/frontend/src/components/shared/wbs/realizationShared.js`)

| Tag | Nazwa | Ścieżka | Anchor |
|-----|-------|---------|--------|
| ui-stala | OPEN_LEAF_TYPES (typy widoczne dla każdej roli) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-open-types |
| ui-funkcja | authHeaders | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-auth-headers |
| ui-funkcja | flattenWbsNodes | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-flatten-wbs-nodes |
| ui-funkcja | getParentPath | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-get-parent-path |
| ui-funkcja | leafNodesOf (liście kosztowe po typie) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-leaf-nodes-of |
| ui-funkcja | buildCardMap (dopasowanie liść↔wymaganie) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-resolve-card |
| ui-funkcja | planUnitOf (koszt jedn. planu — unitCost przed kartą) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-plan-unit-of |

#### Zakładka (`apps/frontend/src/components/shared/RealizationTab.jsx`)

| Tag | Nazwa | Ścieżka | Anchor |
|-----|-------|---------|--------|
| ui-zakladka | RealizationTab | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-tab |
| ui-zakladka | kolory zakładek wg etapu (po akceptacji baseline) | apps/frontend/src/DashboardPage.jsx | @anchor tab-stage-colors |
| ui-stala | COL_DEFS (kolumny tabeli realizacji) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-col-defs |
| ui-kolumna | Koszt całkowity (wycena / zakup / Δ) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-total-col |
| ui-kolumna | Produkt / zakres | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-product-col |
| ui-funkcja | eksportRealizacjiXlsx (widok + podsumowanie, wspólny dla obu zakładek) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-excel |
| ui-funkcja | exportExcel (stan „eksportuję…" i komunikat o błędzie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-excel-call |
| ui-funkcja | arkusz „Zakupy" w eksporcie Excel (wpisy zakupu + wymaganie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-purchases |
| ui-kolumna | Koszt jednostkowy zaplanowany vs cena zakupu (arkusz Zakupy) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-purchase-vs-offer |
| ui-stala | ROZL_XLS (etykiety Rozliczenia w Excelu: zaplanowany / poza planem) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-settlement-labels |
| ui-stala | CZERWONE_TLO / CZERWONY_TEKST (zakup poza ofertą w Excelu) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-red |
| ui-stala | BURSZTYN_TLO / BURSZTYN_TEKST (wpis prognozowany w Excelu) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-amber |
| ui-stala | KOLOR_WYNIKU (kolory czcionek wyniku w Excelu jak w aplikacji) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-result-colors |
| ui-funkcja | liczTotals: koszty wg statusów, przychód, poniesione | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-totals-status |
| ui-kolumna | Koszt planowy / pozaplanowy / prognozowany / Przychód z oferty (arkusz Realizacja) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-cost-by-status |
| ui-sekcja | Wynik zamówienia (arkusz Podsumowanie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-result |
| ui-tabela | Porównanie wyników: planowany / bieżący / zysk nadzwyczajny (Podsumowanie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-result-compare |
| ui-funkcja | zdania Analizy z kosztami poniesionymi i prognozowanymi | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-analysis-status |
| ui-kolumna | Zakup (arkusz Zakupy — model z wpisu, przed Producentem) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-purchase-col |
| ui-kolumna | Rozliczenie (arkusz Zakupy) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-settlement-col |
| ui-kolumna | Wartość zaplanowana pozycji w pierwszym wierszu (arkusz Zakupy) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-offer-value |
| ui-funkcja | formatowanie warunkowe wierszy poza ofertą (arkusz Zakupy) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-red-rows |
| ui-tabela | arkusz Analiza zakupów (SUMIFS pozycja → rozliczenie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-purchase-analysis |
| ui-kolumna | trzy osie statusu w arkuszu „Realizacja" | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-status-cols |
| ui-input | zakres wpisu (liście bez karty) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-scope |
| ui-kolumna | Status (WbsNode.status, edytowalny) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-status-col |
| ui-funkcja | statusLabel (etykieta statusu liścia) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-status-label |
| ui-stala | STATUS_OPTIONS (kody do wyboru, bez MIXED) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-status-options |
| ui-funkcja | saveStatus (PATCH węzła + karty materiałowej) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-save-status |
| ui-funkcja | patchCard — status idzie też na WbsNode | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-patch-card-status-sync |
| ui-funkcja | wybór wymagania do sync statusu (tag → wbsNodeId) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-status-req-link |
| ui-kolumna | Komentarz (WbsNode.comment) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-comment-col |
| ui-stan | commentVal (bufor komentarza wiersza) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-row-comment |
| ui-funkcja | saveComment (PATCH + rozgłoszenie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-save-comment |
| ui-funkcja | focusNextInRow (Enter → następne okno) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-enter-next-field |
| ui-funkcja | selectAllOnFocus (focus zaznacza całą treść pola) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-select-all-on-focus |
| ui-funkcja | setClosed (znacznik „rozliczone" na pozycji) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-set-closed |
| ui-funkcja | deleteActual — ostatni wpis zdejmuje „rozliczone" | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-reopen-on-empty |
| ui-funkcja | reguła kolumny „Δ ilość" (test) | test/test-realization-close-delete.mjs | @anchor realization-delta-qty-rule |
| ui-funkcja | appendEntryComment (dziennik w komentarzu pozycji) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-append-entry-comment |
| ui-hook | listener wbs-comment-changed | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-comment-listener |
| ui-stan | formSeed (produkt do formularza wpisu) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-form-seed |
| ui-funkcja | offerProductOf (produkt z wyceny) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-offer-product |
| ui-funkcja | openEntryForm (pytanie „ten sam produkt?") | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-open-entry-form |
| ui-stan | productConfirm (pytanie o produkt czeka na odpowiedź) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-product-confirm |
| ui-stan | formSeedKey (licznik remountu formularza wpisu) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-form-seed-key |
| ui-funkcja | lab (nagłówek nad polem formularza wpisu) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-field-label |
| ui-kolumna | producent wpisu w kolumnie „Nazwa" | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-line-manufacturer |
| ui-funkcja | resolveProductConfirm (odpowiedź TAK/NIE na pytanie o produkt) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-resolve-product-confirm |
| ui-modal | ProductConfirmModal („ten sam produkt?" z TAK/NIE) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor product-confirm-modal |
| ui-input | koszt jedn. wpisu — bez podpowiedzi ceny | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-form-no-price |
| ui-stala | entryNoun / newEntryLabel / ADD_ENTRY_LABEL (zakup vs wykonanie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-noun |
| ui-wiersz | RealizationRow | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-row |
| ui-przycisk | „+" dopisania wpisu (lewa strona wiersza) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-add-button |
| ui-przycisk | StatusHint (podpowiedź statusu do zatwierdzenia) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-status-hint |
| ui-stan | hints (podpowiedzi osi dla wiersza) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-row-hints |
| ui-stan | execSelectCode (kod pokazywany w selekcie osi wykonania) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-exec-select-code |
| ui-sekcja | AxisGateBadge (plakietka etapu za bramką) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-gate-badge |
| ui-stan | purchaseGate / execGate (bramki wiersza) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-row-gates |
| ui-stan | odbiorByRoot (rejestr odbiorów zamówienia) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-odbior-status |
| ui-funkcja | fetchOdbior (odczyt rejestru odbiorów) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-fetch-odbior |
| ui-wiersz | osadzenie wierszy wpisów w tabeli realizacji | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-tab-entry-rows |
| ui-wiersz | stopka „Razem" (podsumowanie kosztów całkowitych) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-totals-row |
| ui-wiersz | pusty wynik filtra wewnątrz tabeli (nagłówek filtrów zostaje) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-empty-filter-row |
| ui-wiersz | RealizationEntryLine (wpis w dzienniku) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-line |
| ui-formularz | RealizationEntryForm (przycisk „Nowy zakup") | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-form |
| ui-funkcja | submit formularza wpisu (zapis zamyka formularz) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-form-submit |
| ui-stan | brakujace (puste pola wymagane przy zapisie) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-form-missing |
| ui-funkcja | waliduj (cena, producent, model / zakres) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-entry-form-validate |
| ui-stala | BRAK_ETYKIETY (nazwy pól w komunikacie „Uzupełnij lub popraw: …") | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-missing-labels |
| ui-funkcja | porownajGalezie (sortowanie wierszy eksportu realizacji gałęziami) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-branch-sort |
| ui-kolumna | Gałąź / Podgałąź N (ścieżka pozycji w osobnych kolumnach eksportu realizacji; formuły przez kol(arkusz, klucz)) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-branch-cols |
| ui-kolumna | Koszt planowany (Analiza zakupów — pełny koszt pozycji z baseline + suma całego baseline) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-planned-cost |
| ui-funkcja | plan i Δ raz na pozycję w arkuszu Zakupy (pierwszy wiersz pozycji) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-export-plan-per-position |
| ui-funkcja | shortCompanyName (nazwa firmy bez formy prawnej — tylko wyświetlanie) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor short-company-name |
| ui-stala | BRAK_ETYKIETY_NEW (nazwy brakujących pól formularza wpisu w Realizacja_new) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-missing-labels |
| ui-stala | NUMERIC_ENTRY_FIELDS (pola wpisu niosące liczbę: qty, unitCost) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-entry-numeric-fields |
| ui-funkcja | resolveEntryNumber (działanie „=4,3*220" → 946 przed zapisem) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-entry-formula |
| ui-stala | FORMULA_HINT (dymek „można wpisać działanie") | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-formula-hint |
| ui-funkcja | growsWithText (pole tekstowe wpisu rośnie z treścią) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor realization-entry-growing-fields |
| ui-kolumna | dostawcy pozycji — lista, nie skrót „+N" | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-row-suppliers |
| ui-wiersz | dolna krawędź karty rozwiniętej pozycji | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-drawer-cap |
| ui-stala | CARD_VARS (kolory krawędzi karty rozwinięcia) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-card-drawer |
| ui-stala | .rt-card-open / .rt-card-side / .rt-card-end (krawędzie karty rozwinięcia) | apps/frontend/src/index.css | @anchor realization-card-drawer-css |
| ui-stala | DROPDOWN_FILTER_COLS / TEXT_FILTER_COLS (rodzaj filtra kolumny) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-filter-cols |
| ui-funkcja | hasColFilter (czy filtr kolumny cokolwiek zawęża) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-has-col-filter |
| ui-stan | filterOptions (wartości do wielowyboru) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-filter-options |
| ui-funkcja | zastosowanie filtrów kolumnowych (wielowybór OR, frazy po `;`) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-col-filter-apply |
| ui-kolumna | zawijanie nagłówków tabeli realizacji | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-header-wrap |
| ui-kolumna | koszt całkowity wyceny — pomarańcz strony wyceny | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-total-plan-color |
| ui-panel | RealizationExpandPanel (wymagania techniczne + podgląd + dziennik) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-expand-panel |
| ui-stan | visibleTypes (filtr typów po roli) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-visible-types |
| ui-stan | visibleTypes (filtr typów po roli — panel Materiały) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-visible-types |
| ui-stan | techPendingRef (niepotwierdzony PATCH wymagań) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-techspec-pending |
| ui-funkcja | fetchActuals | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-fetch-actuals |
| ui-funkcja | refreshCard | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-refresh-card |
| ui-stan | rows (liście + realizacja po filtrach) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-rows |
| ui-funkcja | liczTotals (sumy widocznych wierszy — nagłówek i eksport) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-totals |
| ui-funkcja | liczAnalize (odchylenia i prognoza per rodzaj kosztów) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-analysis |
| ui-stala | PROG_MIN_UDZIAL (próg wiarygodności prognozy) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-forecast-min-share |

#### Zakładka „Realizacja_new" (`apps/frontend/src/components/shared/RealizationNewTab.jsx`)

Prototyp nowego układu Realizacji (trzy panele) na żywych danych, wyłącznie do odczytu.
Widoczny tylko dla adresów z `REALIZATION_NEW_PREVIEW_EMAILS`.

| Tag | Nazwa | Ścieżka | Anchor |
|-----|-------|---------|--------|
| ui-funkcja | cardOwnedByNode (czy karta należy do liścia) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-card-tag-owned |
| ui-zakladka | RealizationNewTab | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-tab |
| ui-stala | realizationVersionId (baseline → aktywny snapszot) | apps/frontend/src/DashboardPage.jsx | @anchor realization-baseline-version |
| ui-propsy | planLabel (podpis źródła planu w nagłówku) | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-plan-label |
| ui-zakladka | zakładka „Realizacja_new" w TAB_META (bez gate’a — widzi ją każdy, kto widzi zamówienie) | apps/frontend/src/DashboardPage.jsx | @anchor tab-realization-new |
| ui-stala | SYNTHETIC_ROOT (syntetyczny korzeń drzewa gałęzi) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-synthetic-root |
| ui-stala | REALIZATION_NEW_COLS (14 kolumn tabeli pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-cols |
| ui-stala | STAGE_META (cztery etapy osi realizacji, rampa porządkowa) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-stages |
| ui-funkcja | planValueOf (wartość pozycji po stronie wyceny) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-plan-value |
| ui-stala | ROZLICZENIE (w ofercie / poza ofertą) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-settlement |
| ui-stala | POWOD_POZA_OFERTA (powód „poza ofertą”) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-settlement-reason |
| ui-funkcja | rozliczenieOf (kategoria rozliczenia wpisu) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-settlement-of |
| ui-funkcja | markOutOfBaseline (pozycja dodana po akceptacji) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-out-of-baseline |
| ui-stala | POZA_BASELINE_META (plakietka „Poza ofertą” w Statusie oferty) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-out-of-baseline-meta |
| ui-funkcja | buildBranchIndex (branchId — najbliższa gałąź w górę) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-branch-index |
| ui-funkcja | milestones w buildBranchIndex (milestone'y z branchId, nie gałęzie) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-branch-milestones |
| ui-funkcja | axisStageOf (stan pozycji na osi) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-axis-stage |
| ui-stala | rozkład osi w kwotach wyceny (pustyRozklad / zaokraglijRozklad) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-stage-dist |
| ui-funkcja | axisDisplay (etykieta osi: bramka albo status) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-axis-display |
| ui-funkcja | rowOf (komplet liczb jednej pozycji) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-row-of |
| ui-panel | BranchTree (panel 1 — gałęzie zamówienia) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-branch-tree |
| ui-kolumna | kolumny kwotowe drzewa gałęzi (wycena / zakup — ADMIN, MANAGER, LOGISTYK) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-branch-money |
| ui-stala | visibleTypes (typy liści wg roli — poza managerem tylko materiał i sprzęt) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-visible-types |
| ui-stala | canSeeMoney (kto widzi analizę kwotową i kwoty w drzewie — ADMIN, MANAGER, LOGISTYK) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-can-see-money |
| ui-tabela | PositionsTable (panel 2 — pozycje i zakupy) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-positions-table |
| ui-funkcja | Cell (komórka wiersza pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-cell |
| ui-sekcja | PurchaseDrawer (szuflada zakupów, kolumny LeafActual) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-purchase-drawer |
| ui-stala | BASE / COLS szuflady zakupów — szerokości w em (0 = elastyczna), min. szerokość tabeli | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-drawer-cols |
| ui-panel | LeafCard (panel 3 — karta pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-leaf-card |
| ui-funkcja | CardField (wiersz „etykieta : wartość" karty pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-card-field |
| ui-funkcja | CardLink (adres produktu / propozycji bez protokołu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-card-link |
| ui-karta | ProposalLine (propozycja produktu w karcie pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-proposal-line |
| ui-karta | PurchaseLine (wpis LeafActual w sekcji „Zakupy" karty pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-purchase-line |
| ui-funkcja | SectionTitle (nagłówek sekcji karty pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-section-title |
| ui-sekcja | sekcja „Zakupy" / „Wykonanie" w karcie pozycji | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-card-purchases |
| ui-sekcja | Analiza (kafle, mierniki, rozbicie na zakresy) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-analiza |
| ui-stala | ZAMKNIECIE_CUTS (przekroje osi wykonania „to już za nami") | apps/frontend/src/components/shared/wbs/realizationBilans.js | @anchor realization-zamkniete-cuts |
| ui-funkcja | wRealizacjiTest (pozycje, przy których praca trwa) | apps/frontend/src/components/shared/wbs/realizationBilans.js | @anchor realization-w-realizacji |
| ui-funkcja | stanZamkniecia (zamówienie zamknięte = wszystkie pozycje odebrane protokołem / zafakturowane) | apps/frontend/src/components/shared/wbs/realizationBilans.js | @anchor zamowienie-zamkniete |
| ui-stan | stanZamowienia (plakietka „Zamówienie zamknięte” w Realizacja_new) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-order-closed |
| ui-funkcja | liczBilansWykonania (podział zamówienia wg statusu wykonania) | apps/frontend/src/components/shared/wbs/realizationBilans.js | @anchor realization-bilans-wykonania |
| ui-tabela | BilansZamkniete (bilans kwotowy pozycji domkniętych) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-bilans-zamkniete |
| ui-funkcja | fetchActuals (przeładowanie samych wpisów po zapisie) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-fetch-actuals |
| ui-funkcja | fetchCards (przeładowanie samych kart produktowych) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-fetch-cards |
| ui-funkcja | saveOwner (WbsNode.owner z tabeli pozycji) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-save-owner |
| ui-stan | ownerUsers / ownerContacts (źródła listy osób odpowiedzialnych) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-owner-options |
| ui-dropdown | OwnerCell (osoba odpowiedzialna edytowalna w tabeli pozycji) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-owner-cell |
| ui-funkcja | saveComment (WbsNode.comment + wbs-comment-changed) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-save-comment |
| ui-funkcja | saveAxis (osie realizacji, cofnięcie zakupu cofa wykonanie) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-save-axis |
| ui-funkcja | addActual (nowy wpis LeafActual) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-add-actual |
| ui-funkcja | setClosed (znacznik „rozliczone" na pozycji) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor realization-new-set-closed |
| ui-hook | useRealizationData (dane i zapisy realizacji zamówienia — wspólne dla zakładki Realizacja i szuflady w WBS) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor use-realization-data |
| ui-hook | useRealizationFilters (filtry kolumn tabeli pozycji realizacji) | apps/frontend/src/components/shared/wbs/useRealizationData.js | @anchor use-realization-filters |
| ui-panel | WbsRealizationDrawer (szuflada „Realizacja” w wierszu WBS — tabela pozycji + zakupy) | apps/frontend/src/components/shared/wbs/WbsRealizationDrawer.jsx | @anchor wbs-realization-drawer |
| ui-ikona | PickaxeIcon (kilof — realizacja, ścieżki z lucide) | apps/frontend/src/components/shared/wbs/WbsRealizationDrawer.jsx | @anchor pickaxe-icon |
| ui-przycisk | kilof w wierszu WBS (otwiera szufladę realizacji) | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-realization-icon |
| ui-stan | realizationForWbs (wersja planu realizacji + role podane do Struktury projektu) | apps/frontend/src/DashboardPage.jsx | @anchor realization-for-wbs |
| ui-dropdown | AxisSelect (oś realizacji jako select, bramka jako plakietka) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-axis-select |
| ui-input | CommentCell (komentarz pozycji edytowalny w miejscu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-comment-cell |
| ui-funkcja | entryField (jedno pole wpisu LeafActual) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-field |
| ui-stan | exportRows (wiersze widoczne — dla eksportu i protokołu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-export-rows |
| ui-stan | kpiOpen (kafle i mierniki analizy — zwinięte za przyciskiem) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-kpi-open |
| ui-panel | KARTA_KEY / KARTA_DOK_MIN + kartaWidoczna (karta pozycji: kolumna, szuflada, szyna) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-card-mode |
| ui-stala | COL_PRIO_LIMIT / visibleCols / colPctOf (ukrywanie kolumn wg szerokości tabeli) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-col-prio |
| ui-stala | FIELD_FONT / ENTRY_INPUT_LG / FIELD_H (pola zakładki na tokenach skali) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-field-font |
| ui-stala | .rn-fluid (płynna skala typografii Realizacja_new: --rn-base, --rn-2xl…--rn-md, --rn-field-h) | apps/frontend/src/index.css | @anchor realization-fluid-scale |
| ui-stala | NEW_DROPDOWN_FILTER_COLS / NEW_TEXT_FILTER_COLS + filterValuesOf, filterTextOf | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-col-filters |
| ui-wiersz | wiersz filtrów w nagłówku tabeli pozycji | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-filter-row |
| ui-stala | BRAK_WLASCICIELA (etykieta pozycji bez osoby odpowiedzialnej) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-brak-wlasciciela |
| ui-stan | leafBranchPath (ścieżka gałęzi wybranej pozycji — podświetlenie lewego panelu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-leaf-branch-path |
| ui-funkcja | stopka PositionsTable (sumy tylko z widocznych wierszy i wpisów) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-footer-visible |
| ui-stan | expanded szuflad zakupów (start zwinięty; reset przy zmianie gałęzi głównej) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-drawers-per-main |
| ui-funkcja | mainBranchOf (gałąź główna danej gałęzi) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor main-branch-of |
| ui-funkcja | selectBranch (wybór gałęzi; zwija szuflady przy innej gałęzi głównej) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor select-branch |
| ui-wiersz | EntryRow (zapisany wpis, edycja w miejscu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-row |
| ui-stan | podział wpisów wg statusu (pozaplanowe) w szufladzie | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-surplus-split |
| ui-przycisk | StatusPicker (status wpisu: planowy / pozaplanowy / prognozowany) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-status-picker |
| ui-funkcja | analiza: przychód z oferty i koszty wg statusów | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-result |
| ui-sekcja | WynikZamowienia (przychód, koszty wg statusów, wynik) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-result-panel |
| ui-stala | ENTRY_STATUS / ENTRY_STATUS_META / entryStatusOf (status wpisu) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor leaf-entry-status |
| ui-funkcja | offerPriceOf (cena ofertowa pozycji) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor offer-price-of |
| ui-funkcja | realizationOf.byStatus (koszt pozycji wg statusów) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-by-status |
| ui-funkcja | podzialPlanowych (wpisy „planowy” zajmują plan z wyceny od najwcześniejszego, nadwyżka = pozaplanowo; realizationOf.ponadPlan / .podzial) | apps/frontend/src/components/shared/wbs/realizationShared.js | @anchor realization-planned-split |
| ui-propsy | EntryRow.podzial (pod statusem wpisu: „planowo X · pozaplanowo Y”, gdy wpis planowy wychodzi ponad plan) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor entry-row-ponad-plan |
| ui-stan | orphanEntries (wpisy poza baseline do eksportu) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-orphan-entries |
| ui-funkcja | DeltaLine (Δ w kolumnie Koszt całkowity) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-delta-line |
| ui-funkcja | offerStatusMetaOf (status oferty z „Poza baseline”) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-offer-status-meta |
| ui-modal | EntryForm (modal nowego wpisu zakupu/wykonania, otwierany z nagłówka szuflady) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-form |
| ui-funkcja | ostrzeżenie o niezapisanym wpisie przy Esc lub kliku w tło modala EntryForm | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-form-unsaved |
| ui-modal | UnsavedEntryModal (Zapisz / Wróć / Odrzuć niezapisany wpis szuflady) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-unsaved-entry-modal |
| ui-funkcja | searchTermsOf (fraza wyszukiwarki nagłówka → słowa) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-search-terms |
| ui-funkcja | numSearchText (kwota w kilku zapisach do wyszukiwania) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-search-number |
| ui-funkcja | entryMatchesSearch (wpis LeafActual pasuje do frazy) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-entry-matches |
| ui-funkcja | leafMatchesSearch (pozycja pasuje do frazy sama) | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-leaf-matches |
| ui-funkcja | visibleLeaves — filtr wyszukiwarki nagłówka w Realizacja_new | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-search-filter |
| ui-stan | wszystkie / zawezone — zawężenie wpisów szuflady do pasujących | apps/frontend/src/components/shared/RealizationNewTab.jsx | @anchor realization-new-drawer-search |
| ui-stala | ENTRY_INPUT (wygląd pola wpisu, wspólny dla obu zakładek) | apps/frontend/src/components/shared/wbs/entryFields.js | @anchor entry-input-class |

### Moduł tryby Budżetu — baseline / wykonanie / porównanie (Faza 7)

#### Frontend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-panel | BudgetModesPanel | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-modes-panel |
| ui-stala | SOURCE_STYLES (tryby budżetu) | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-mode-source-styles |
| ui-funkcja | fetchAll (tryby budżetu) | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-modes-fetch |
| ui-funkcja | sourceOf | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-mode-source |
| ui-funkcja | savePrice (Wykonanie) | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-mode-price-edit |
| ui-funkcja | exportComparison | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-comparison-export |
| ui-sekcja | FragmentGroup (gałąź z sumami) | apps/frontend/src/components/shared/wbs/BudgetModesPanel.jsx | @anchor budget-comparison-group |
| ui-stan | budgetAcceptance | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor budget-acceptance |
| ui-stan | budgetMode | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor budget-mode |
| ui-sekcja | segmented control trybów Budżetu | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor budget-mode-switch |

### Moduł OfferLock (blokada wartości ofertowych po akceptacji baseline)

#### Backend (`apps/backend/src/common/offer-lock.util.ts` + wpięcia)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | offerLockUtil (moduł reguły blokady) | apps/backend/src/common/offer-lock.util.ts | @anchor offer-lock-util |
| back-funkcja | assertOfferEditable | apps/backend/src/common/offer-lock.util.ts | @anchor assert-offer-editable |
| back-funkcja | pickOfferChanges | apps/backend/src/common/offer-lock.util.ts | @anchor pick-offer-changes |
| back-stala | OFFER_LOCKED_WBS_FIELDS | apps/backend/src/common/offer-lock.util.ts | @anchor offer-locked-wbs-fields |
| back-typ | OfferLockUser | apps/backend/src/common/offer-lock.util.ts | @anchor offer-lock-user |
| back-funkcja | guard budżetu WBS | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-budget-offer-lock |
| back-funkcja | guard pól węzła WBS | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor wbs-node-offer-lock |
| back-funkcja | assertProposalOfferEditable | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor assert-proposal-offer-editable |
| back-funkcja | guard propozycji isOffer | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor proposal-offer-lock |

#### Frontend (`apps/frontend/src/components/shared/OfferLockGuard.jsx` + wpięcia)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-sekcja | OfferLockGuard | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor offer-lock-guard |
| ui-stan | offerLockState | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor offer-lock-state |
| ui-funkcja | offerLockRequestFn | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor offer-lock-request-fn |
| ui-funkcja | setOfferLockState | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor set-offer-lock-state |
| ui-hook | useOfferLock | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor use-offer-lock |
| ui-funkcja | guardOfferEdit | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor guard-offer-edit |
| ui-funkcja | requestOfferUnlock | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor request-offer-unlock |
| ui-funkcja | offerLockInputProps | apps/frontend/src/components/shared/OfferLockGuard.jsx | @anchor offer-lock-input-props |
| ui-stala | OFFER_VALUE_FIELDS | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor offer-value-fields |
| ui-stan | offerLocked (UnifiedWbsPanel) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor offer-locked |
| ui-funkcja | guard w updateNodeField | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor update-node-field-offer-lock |
| ui-stan | manualCostEditSeq | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor manual-cost-edit-seq |
| ui-funkcja | rememberFocusValue | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor remember-focus-value |
| ui-funkcja | changedSinceFocus | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor changed-since-focus |
| ui-funkcja | formuła Szac. wartość netto (agregacja Materiałów) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor materials-agg-value-formula |
| ui-propsy | BudgetTable.offerLocked | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-table-offer-locked |
| ui-propsy | BudgetTable.costsOnly | apps/frontend/src/components/shared/wbs/BudgetTable.jsx | @anchor budget-table-costs-only |
| ui-propsy | WBSHybridTable.offerLocked | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-hybrid-offer-lock |
| ui-propsy | WbsMaterialsPanel.offerLocked | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor wbs-materials-offer-locked |

### Moduł obrazek pozycji (podgląd produktu pozycji)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-pole | MaterialRequirement.imageUrl | apps/backend/prisma/schema.prisma | @anchor mat-req-image-url |
| back-funkcja | uploadImage (pozycja) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-upload-image |
| back-funkcja | deleteImage (pozycja) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-delete-image |
| back-endpoint | DELETE /material-requirements/:id/image | apps/backend/src/material-requirements/material-requirements.controller.ts | @anchor mat-req-delete-image-endpoint |
| ui-sekcja | RequirementImageBox | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor requirement-image-box |
| ui-propsy | RequirementImageBox.boxClass (rozmiar kafla podaje wołający) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor requirement-image-box-size |
| ui-propsy | RequirementImageBox.readOnly (kafel tylko do oglądania) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor requirement-image-box-read-only |
| ui-stan | imageHover (RequirementImageBox) | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor requirement-image-hover |
| ui-ikona | kosz i lupka na kaflu zdjęcia w karcie produktu | apps/frontend/src/components/shared/wbs/WbsMaterialsPanel.jsx | @anchor product-card-image-actions |

### Moduł SnapshotEditGuard (blokada edycji nieaktywnego snapszota)

#### Frontend (`apps/frontend/src/components/shared/SnapshotEditGuard.jsx` + wpięcie w DashboardPage)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-stan | snapshotGuardState | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor snapshot-guard-state |
| ui-funkcja | snapshotGuardConfirmFn | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor snapshot-guard-confirm-fn |
| ui-funkcja | setSnapshotGuardState | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor set-snapshot-guard-state |
| ui-funkcja | guardSnapshotEdit | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor guard-snapshot-edit |
| ui-funkcja | isEditableTarget | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor is-editable-target |
| ui-sekcja | SnapshotEditGuard | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor snapshot-edit-guard |
| ui-funkcja | requestConfirm (SnapshotEditGuard) | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor snapshot-guard-request-confirm |
| ui-funkcja | resolve (SnapshotEditGuard) | apps/frontend/src/components/shared/SnapshotEditGuard.jsx | @anchor snapshot-guard-resolve |
| ui-stan | isInactiveSnapshot | apps/frontend/src/DashboardPage.jsx | @anchor is-inactive-snapshot |
| ui-stan | contentRef (DashboardPage) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-content-ref |
| ui-funkcja | getUserTasksForDate | apps/frontend/src/components/shared/wbs/CalendarView.jsx | @anchor calendar-user-tasks-for-date |
| ui-funkcja | renderUserTask | apps/frontend/src/components/shared/wbs/CalendarView.jsx | @anchor calendar-render-user-task |
| ui-stala | TASK_TILE_STYLE | apps/frontend/src/components/shared/wbs/CalendarView.jsx | @anchor task-tile-style |
| back-endpoint | GET /schematics/user-task/:userTaskId | apps/backend/src/schematics/schematics.controller.ts | @anchor schematics-by-user-task-endpoint |
| back-endpoint | GET /schematics/user-task/:userTaskId/markers | apps/backend/src/schematics/schematics.controller.ts | @anchor markers-by-user-task-endpoint |
| ui-stan | userTasks (TasksCalendarSection) | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-user-tasks |
| ui-stan | taskScope | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-scope |
| ui-stan | allTasksOpen | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-all-modal |
| ui-funkcja | fetchUserTasks | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-fetch-user-tasks |
| ui-funkcja | markUserTaskDone | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-user-task-done |
| ui-funkcja | rescheduleUserTask | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-user-task-reschedule |
| ui-sekcja | toolbar zadań (zakres/legenda/pełna lista) | apps/frontend/src/components/shared/wbs/TasksCalendarSection.jsx | @anchor tasks-calendar-toolbar |
| ui-modal | AllTasksModal | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-modal |
| ui-funkcja | fetchOpen (AllTasksModal) | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-fetch-open |
| ui-funkcja | fetch wykonanych (AllTasksModal) | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-fetch-done |
| ui-stan | AllTasksModal.editKey | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-title-edit |
| ui-funkcja | AllTasksModal.renameRow | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-rename |
| ui-stan | allTasksOpen (UnifiedWbsPanel) | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor unified-all-tasks-open |
| ui-funkcja | handleRestore (AllTasksModal) | apps/frontend/src/components/shared/wbs/AllTasksModal.jsx | @anchor all-tasks-restore |
| ui-panel | DueTasksBell | apps/frontend/src/components/shared/DueTasksBell.jsx | @anchor due-tasks-bell |
| ui-funkcja | markDone (DueTasksBell) | apps/frontend/src/components/shared/DueTasksBell.jsx | @anchor due-tasks-bell-done |
| ui-funkcja | snooze (DueTasksBell) | apps/frontend/src/components/shared/DueTasksBell.jsx | @anchor due-tasks-bell-snooze |

### Moduł Urlopy (leaves)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-model | LeaveType | apps/backend/prisma/schema.prisma | @anchor leave-type |
| schema-pole | LeaveType.id | apps/backend/prisma/schema.prisma | @anchor leave-type-id |
| schema-pole | LeaveType.code | apps/backend/prisma/schema.prisma | @anchor leave-type-code |
| schema-pole | LeaveType.name | apps/backend/prisma/schema.prisma | @anchor leave-type-name |
| schema-pole | LeaveType.color | apps/backend/prisma/schema.prisma | @anchor leave-type-color |
| schema-pole | LeaveType.sortOrder | apps/backend/prisma/schema.prisma | @anchor leave-type-sort-order |
| schema-pole | LeaveType.isActive | apps/backend/prisma/schema.prisma | @anchor leave-type-is-active |
| schema-relacja | LeaveType.leaves | apps/backend/prisma/schema.prisma | @anchor leave-type-leaves |
| schema-model | Leave | apps/backend/prisma/schema.prisma | @anchor leave |
| schema-pole | Leave.id | apps/backend/prisma/schema.prisma | @anchor leave-id |
| schema-pole | Leave.userId | apps/backend/prisma/schema.prisma | @anchor leave-user-id |
| schema-pole | Leave.leaveTypeId | apps/backend/prisma/schema.prisma | @anchor leave-leave-type-id |
| schema-pole | Leave.dateFrom | apps/backend/prisma/schema.prisma | @anchor leave-date-from |
| schema-pole | Leave.dateTo | apps/backend/prisma/schema.prisma | @anchor leave-date-to |
| schema-pole | Leave.daysCount | apps/backend/prisma/schema.prisma | @anchor leave-days-count |
| schema-pole | Leave.note | apps/backend/prisma/schema.prisma | @anchor leave-note |
| schema-relacja | Leave.user | apps/backend/prisma/schema.prisma | @anchor leave-user |
| schema-relacja | Leave.leaveType | apps/backend/prisma/schema.prisma | @anchor leave-leave-type |
| schema-pole | User.company | apps/backend/prisma/schema.prisma | @anchor user-company |
| schema-relacja | User.leaves | apps/backend/prisma/schema.prisma | @anchor user-leaves |
| schema-model | LeaveRequest | apps/backend/prisma/schema.prisma | @anchor leave-request |
| schema-pole | LeaveRequest.id | apps/backend/prisma/schema.prisma | @anchor leave-request-id |
| schema-pole | LeaveRequest.userId | apps/backend/prisma/schema.prisma | @anchor leave-request-user-id |
| schema-pole | LeaveRequest.dateStart | apps/backend/prisma/schema.prisma | @anchor leave-request-date-start |
| schema-pole | LeaveRequest.timeStart | apps/backend/prisma/schema.prisma | @anchor leave-request-time-start |
| schema-pole | LeaveRequest.dateEnd | apps/backend/prisma/schema.prisma | @anchor leave-request-date-end |
| schema-pole | LeaveRequest.timeEnd | apps/backend/prisma/schema.prisma | @anchor leave-request-time-end |
| schema-pole | LeaveRequest.officeFrom | apps/backend/prisma/schema.prisma | @anchor leave-request-office-from |
| schema-pole | LeaveRequest.officeTo | apps/backend/prisma/schema.prisma | @anchor leave-request-office-to |
| schema-pole | LeaveRequest.comment | apps/backend/prisma/schema.prisma | @anchor leave-request-comment |
| schema-pole | LeaveRequest.submittedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-submitted-at |
| schema-pole | LeaveRequest.approvedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-approved-at |
| schema-pole | LeaveRequest.remainingY4 | apps/backend/prisma/schema.prisma | @anchor leave-request-remaining-y4 |
| schema-pole | LeaveRequest.remainingY3 | apps/backend/prisma/schema.prisma | @anchor leave-request-remaining-y3 |
| schema-pole | LeaveRequest.remainingY2 | apps/backend/prisma/schema.prisma | @anchor leave-request-remaining-y2 |
| schema-pole | LeaveRequest.remainingY1 | apps/backend/prisma/schema.prisma | @anchor leave-request-remaining-y1 |
| schema-pole | LeaveRequest.remainingCurrentYear | apps/backend/prisma/schema.prisma | @anchor leave-request-remaining-current |
| schema-relacja | LeaveRequest.user | apps/backend/prisma/schema.prisma | @anchor leave-request-user |
| schema-relacja | User.leaveRequests | apps/backend/prisma/schema.prisma | @anchor user-leave-requests |
| back-modul | LeavesModule | apps/backend/src/leaves/leaves.module.ts | @anchor leaves-module |
| back-serwis | LeavesService | apps/backend/src/leaves/leaves.service.ts | @anchor leaves-service |
| back-controller | LeavesController | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-controller |
| back-stala | LEAVE_COMPANIES | apps/backend/src/leaves/leaves.service.ts | @anchor leave-companies |
| back-typ | LeaveAccess | apps/backend/src/leaves/leaves.service.ts | @anchor leave-access-dto |
| back-dto | CreateLeaveDto | apps/backend/src/leaves/leaves.service.ts | @anchor create-leave-dto |
| back-dto | UpdateLeaveDto | apps/backend/src/leaves/leaves.service.ts | @anchor update-leave-dto |
| back-funkcja | LeavesService.resolveAccess | apps/backend/src/leaves/leaves.service.ts | @anchor resolve-leave-access |
| back-funkcja | LeavesService.assertEnabled | apps/backend/src/leaves/leaves.service.ts | @anchor assert-leave-enabled |
| back-funkcja | LeavesService.visibleUserIds | apps/backend/src/leaves/leaves.service.ts | @anchor visible-user-ids |
| back-funkcja | LeavesService.listTypes | apps/backend/src/leaves/leaves.service.ts | @anchor list-leave-types |
| back-funkcja | LeavesService.list | apps/backend/src/leaves/leaves.service.ts | @anchor list-leaves |
| back-funkcja | LeavesService.listEmployees | apps/backend/src/leaves/leaves.service.ts | @anchor list-leave-employees |
| back-funkcja | LeavesService.create | apps/backend/src/leaves/leaves.service.ts | @anchor create-leave |
| back-funkcja | LeavesService.update | apps/backend/src/leaves/leaves.service.ts | @anchor update-leave |
| back-funkcja | LeavesService.remove | apps/backend/src/leaves/leaves.service.ts | @anchor remove-leave |
| back-funkcja | LeavesService.workingDaysBetween | apps/backend/src/leaves/leaves.service.ts | @anchor working-days-between |
| back-endpoint | GET /leaves/access | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-access-endpoint |
| back-endpoint | GET /leaves/types | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-types-endpoint |
| back-endpoint | GET /leaves/employees | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-employees-endpoint |
| back-endpoint | GET /leaves | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-list-endpoint |
| back-endpoint | POST /leaves | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-create-endpoint |
| back-endpoint | PATCH /leaves/:id | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-update-endpoint |
| back-endpoint | DELETE /leaves/:id | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-delete-endpoint |
| schema-pole | LeaveRequest.leaveTypeId | apps/backend/prisma/schema.prisma | @anchor leave-request-leave-type-id |
| schema-pole | LeaveRequest.daysCount | apps/backend/prisma/schema.prisma | @anchor leave-request-days-count |
| schema-relacja | LeaveRequest.leaveType | apps/backend/prisma/schema.prisma | @anchor leave-request-leave-type |
| schema-relacja | LeaveType.requests | apps/backend/prisma/schema.prisma | @anchor leave-type-requests |
| back-serwis | LeaveRequestsService | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-requests-service |
| back-controller | LeaveRequestsController | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-controller |
| back-dto | CreateLeaveRequestDto | apps/backend/src/leaves/leave-requests.service.ts | @anchor create-leave-request-dto |
| back-dto | UpdateLeaveRequestDto | apps/backend/src/leaves/leave-requests.service.ts | @anchor update-leave-request-dto |
| back-funkcja | LeaveRequestsService.workingDaysBetween | apps/backend/src/leaves/leave-requests.service.ts | @anchor working-days-between-requests |
| back-funkcja | LeaveRequestsService.warsawDayKey | apps/backend/src/leaves/leave-requests.service.ts | @anchor warsaw-day-key |
| back-funkcja | LeaveRequestsService.assertRequestFieldsValid | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-request-fields-valid |
| ui-funkcja | workingDays (modal wniosku) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor working-days-between-front |
| ui-stan | daysTouched | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor days-touched |
| ui-funkcja | auto przeliczanie dni | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor auto-days-count |
| ui-input | dni urlopu (wniosek) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-days-field |
| ui-stan | showApplicant | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor leave-requests-show-applicant |
| back-funkcja | LeaveRequestsService.listOwn | apps/backend/src/leaves/leave-requests.service.ts | @anchor list-own-leave-requests |
| back-funkcja | LeaveRequestsService.listSubordinates | apps/backend/src/leaves/leave-requests.service.ts | @anchor list-subordinate-leave-requests |
| back-funkcja | LeaveRequestsService.create | apps/backend/src/leaves/leave-requests.service.ts | @anchor create-leave-request |
| back-funkcja | LeaveRequestsService.update | apps/backend/src/leaves/leave-requests.service.ts | @anchor update-leave-request |
| back-funkcja | LeaveRequestsService.remove | apps/backend/src/leaves/leave-requests.service.ts | @anchor remove-leave-request |
| back-funkcja | LeaveRequestsService.dashboard | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-dashboard-summary |
| back-funkcja | LeaveRequestsService.isSupervisorOf | apps/backend/src/leaves/leave-requests.service.ts | @anchor is-supervisor-of |
| back-endpoint | GET /leave-requests/mine | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-mine-endpoint |
| back-endpoint | GET /leave-requests/subordinates | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-subordinates-endpoint |
| back-endpoint | GET /leave-requests/dashboard | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-dashboard-endpoint |
| back-endpoint | POST /leave-requests | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-create-endpoint |
| back-endpoint | PATCH /leave-requests/:id | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-update-endpoint |
| back-endpoint | DELETE /leave-requests/:id | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-delete-endpoint |
| ui-stala | LEAVE_TABS | apps/frontend/src/LeavesPage.jsx | @anchor leaves-tab-meta |
| ui-sekcja | pasek zakladek Urlopy | apps/frontend/src/LeavesPage.jsx | @anchor leaves-tab-selector |
| ui-przycisk | Nowy wniosek (karta dane osobowe) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-new-request-button |
| ui-sekcja | sekcja podopiecznych wewnatrz karty danych osobowych | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-personal-dependents-section |
| ui-stan | modalRequest (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-request-modal-state |
| ui-modal | wniosek w Moich danych | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-request-modal |
| ui-karta | karta „Przeglad urlopowy" — cztery sekcje w jednym module | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-overview |
| ui-sekcja | podpanel sekcji wewnatrz karty Przeglad urlopowy | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-section |
| ui-karta | karta dane osobowe | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-personal-data |
| ui-karta | karta saldo dni | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-balance |
| ui-karta | karta wykorzystane dni | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-usage |
| ui-stan | usageRows (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-usage-rows |
| ui-funkcja | loadUsage (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor load-my-usage |
| ui-karta | karta urlopy z lat poprzednich | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-history |
| ui-stan | historyYear (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-year |
| ui-stan | historyItems (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-items |
| ui-stan | historyYears (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-years |
| ui-kolumna | kolumny tabeli historii urlopow | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-col-defs |
| ui-dropdown | filtr lat w karcie historii | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-filter |
| ui-funkcja | fetchLeaveUsage | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor fetch-leave-usage |
| ui-funkcja | warsawYear | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor warsaw-year |
| schema-pole | Leave.leaveRequestId | apps/backend/prisma/schema.prisma | @anchor leave-leave-request-id |
| schema-relacja | Leave.leaveRequest | apps/backend/prisma/schema.prisma | @anchor leave-leave-request |
| schema-relacja | LeaveRequest.leave | apps/backend/prisma/schema.prisma | @anchor leave-request-leave |
| back-funkcja | synchronizacja wpisu z wnioskiem | apps/backend/src/leaves/leave-requests.service.ts | @anchor sync-leave-from-request |
| schema-model | HolidayDayOff | apps/backend/prisma/schema.prisma | @anchor holiday-day-off |
| schema-pole | HolidayDayOff.id | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-id |
| schema-pole | HolidayDayOff.year | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-year |
| schema-pole | HolidayDayOff.name | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-name |
| schema-pole | HolidayDayOff.approvedAt | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-approved-at |
| schema-pole | HolidayDayOff.approvedById | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-approved-by-id |
| schema-pole | HolidayDayOff.date | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-date |
| schema-pole | HolidayDayOff.approved | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-approved |
| schema-relacja | HolidayDayOff.approvedBy | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-approved-by |
| schema-relacja | User.approvedHolidayDaysOff | apps/backend/prisma/schema.prisma | @anchor user-holiday-days-off |
| back-serwis | HolidaysService | apps/backend/src/leaves/holidays.service.ts | @anchor holidays-service |
| back-stala | POLISH_FIXED_HOLIDAYS | apps/backend/src/leaves/holidays.service.ts | @anchor polish-fixed-holidays |
| back-funkcja | proposalsForYear | apps/backend/src/leaves/holidays.service.ts | @anchor saturday-holidays-for-year |
| back-funkcja | HolidaysService.fixedHolidaysForYear | apps/backend/src/leaves/holidays.service.ts | @anchor fixed-holidays-for-year |
| back-funkcja | lista dni wolnych za swieta | apps/backend/src/leaves/holidays.service.ts | @anchor list-holiday-days-off |
| back-funkcja | zatwierdzanie dni wolnych | apps/backend/src/leaves/holidays.service.ts | @anchor approve-holiday-days-off |
| back-funkcja | liczba zatwierdzonych dni wolnych | apps/backend/src/leaves/holidays.service.ts | @anchor approved-holiday-days-count |
| back-dto | SaturdayHolidayProposal | apps/backend/src/leaves/holidays.service.ts | @anchor saturday-holiday-proposal |
| back-endpoint | GET /leaves/holidays | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-holidays-get-endpoint |
| back-endpoint | PUT /leaves/holidays | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-holidays-put-endpoint |
| schema-pole | LeaveType.maxDaysPerYear | apps/backend/prisma/schema.prisma | @anchor leave-type-max-days-per-year |
| back-skrypt | seed uzytkownikow — blokada | apps/backend/prisma/seed-users-from-json.js | @anchor seed-users-guard |
| back-funkcja | limit ustawowy dni w roku | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-statutory-limit |
| back-funkcja | zuzycie dni wg rodzaju urlopu | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-type-usage |
| back-endpoint | GET /leave-requests/type-usage | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-type-usage-endpoint |
| ui-stan | typeUsage (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-modal-type-usage |
| ui-funkcja | pobranie zuzycia dni (wniosek) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor fetch-type-usage |
| ui-stan | selectedUsage (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor selected-type-usage |
| ui-sekcja | pasek wybrano/zostalo we wniosku | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-type-usage-info |
| ui-typ | maxDaysPerYear (leaveUsage) | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor leave-usage-max-days |
| ui-kolumna | limit w karcie wykorzystanych dni | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-usage-limit |
| back-stala | SATURDAY_HOLIDAY_CODE | apps/backend/src/leaves/leave-requests.service.ts | @anchor saturday-holiday-leave-code |
| back-funkcja | limit wnioskow za swieto w sobote | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-saturday-holiday-days |
| ui-karta | karta dni wolne za swieta | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor card-holidays |
| ui-tabela | tabela dni wolnych za swieta | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-holidays-table |
| ui-stan | holidays (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-holidays-state |
| ui-funkcja | loadHolidays (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor fetch-my-holidays |
| ui-panel | HolidayAdminPanel | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-panel |
| ui-funkcja | pobranie dni wolnych (admin) | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-load |
| ui-funkcja | zatwierdzenie / cofniecie dnia | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-toggle |
| ui-funkcja | dodanie wlasnego dnia | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-add-custom |
| ui-funkcja | usuniecie wlasnego dnia | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-remove-custom |
| ui-lista | lista dni wolnych (admin) | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-list |
| ui-formularz | wlasny dzien wolny | apps/frontend/src/components/shared/leaves/HolidayAdminPanel.jsx | @anchor holiday-admin-custom-form |
| back-funkcja | dodanie wlasnego dnia wolnego | apps/backend/src/leaves/holidays.service.ts | @anchor add-custom-holiday-day-off |
| back-funkcja | usuniecie wlasnego dnia wolnego | apps/backend/src/leaves/holidays.service.ts | @anchor remove-custom-holiday-day-off |
| ui-stan | isAdmin (DynamicSidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-is-admin |
| ui-przycisk | menu Uzytkownicy (sidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-users-button |
| ui-funkcja | tokenRoles | apps/frontend/src/App.jsx | @anchor token-roles |
| ui-sekcja | AdminRoute | apps/frontend/src/App.jsx | @anchor admin-route |
| back-endpoint | GET /users (lista) | apps/backend/src/users/users.controller.ts | @anchor users-list-endpoint |
| back-endpoint | PATCH /company | apps/backend/src/company/company.controller.ts | @anchor company-update-endpoint |
| back-endpoint | POST /leaves/holidays/custom | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-holidays-custom-post-endpoint |
| back-endpoint | DELETE /leaves/holidays/custom | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-holidays-custom-delete-endpoint |
| ui-typ | currentYearDays (leaveUsage) | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor leave-usage-current-year-days |
| ui-typ | items (leaveUsage) | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor leave-usage-items |
| ui-stala | GOV_LEAVES_URL | apps/frontend/src/LeavesPage.jsx | @anchor leaves-gov-url |
| ui-ikona | link gov.pl urlopy (naglowek) | apps/frontend/src/LeavesPage.jsx | @anchor link-gov-leaves |
| ui-zakladka | Kalendarz (Urlopy) | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor leaves-calendar-tab |
| ui-stala | meta zakladki Kalendarz | apps/frontend/src/LeavesPage.jsx | @anchor leaves-calendar-tab-meta |
| ui-stala | GOOGLE_CALENDAR_CID | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor leaves-google-calendar-cid |
| ui-stala | GOOGLE_CALENDAR_URL | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor leaves-google-calendar-url |
| ui-stala | GOOGLE_CALENDAR_EMBED_URL | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor leaves-google-calendar-embed-url |
| ui-ikona | link kalendarz Google | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor link-google-calendar |
| ui-sekcja | osadzony kalendarz Google | apps/frontend/src/components/shared/leaves/LeavesCalendarTab.jsx | @anchor google-calendar-embed |
| ui-funkcja | findFreeSpot | apps/frontend/src/components/shared/leaves/cardsLayout.js | @anchor find-free-spot |
| ui-funkcja | fetchSummary (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor fetch-my-summary |
| ui-zakladka | MyLeavesTab (Moje dane) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-tab |
| ui-stan | me / meOnly (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-self |
| ui-zakladka | podzakladki rodzajow urlopu | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor leaves-type-subtabs |
| ui-zakladka | LeaveRequestsTab (Wnioski / podwladnych) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor leave-requests-tab |
| ui-funkcja | fetchRequests (LeaveRequestsTab) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor fetch-leave-requests |
| ui-funkcja | setDecision (LeaveRequestsTab) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor decide-leave-request-front |
| schema-model | Dependent | apps/backend/prisma/schema.prisma | @anchor dependent |
| schema-pole | Dependent.id | apps/backend/prisma/schema.prisma | @anchor dependent-id |
| schema-pole | Dependent.userId | apps/backend/prisma/schema.prisma | @anchor dependent-user-id |
| schema-pole | Dependent.firstName | apps/backend/prisma/schema.prisma | @anchor dependent-first-name |
| schema-pole | Dependent.lastName | apps/backend/prisma/schema.prisma | @anchor dependent-last-name |
| schema-pole | Dependent.birthDate | apps/backend/prisma/schema.prisma | @anchor dependent-birth-date |
| schema-relacja | Dependent.user | apps/backend/prisma/schema.prisma | @anchor dependent-user |
| schema-relacja | Dependent.requests | apps/backend/prisma/schema.prisma | @anchor dependent-requests |
| schema-relacja | User.dependents | apps/backend/prisma/schema.prisma | @anchor user-dependents |
| schema-pole | LeaveRequest.dependentId | apps/backend/prisma/schema.prisma | @anchor leave-request-dependent-id |
| schema-relacja | LeaveRequest.dependent | apps/backend/prisma/schema.prisma | @anchor leave-request-dependent |
| back-serwis | DependentsService | apps/backend/src/leaves/dependents.service.ts | @anchor dependents-service |
| back-controller | DependentsController | apps/backend/src/leaves/dependents.controller.ts | @anchor dependents-controller |
| back-dto | CreateDependentDto | apps/backend/src/leaves/dependents.service.ts | @anchor create-dependent-dto |
| back-dto | UpdateDependentDto | apps/backend/src/leaves/dependents.service.ts | @anchor update-dependent-dto |
| back-funkcja | DependentsService.list | apps/backend/src/leaves/dependents.service.ts | @anchor list-dependents |
| back-funkcja | DependentsService.create | apps/backend/src/leaves/dependents.service.ts | @anchor create-dependent |
| back-funkcja | DependentsService.update | apps/backend/src/leaves/dependents.service.ts | @anchor update-dependent |
| back-funkcja | DependentsService.remove | apps/backend/src/leaves/dependents.service.ts | @anchor remove-dependent |
| back-funkcja | DependentsService.resolveSubject | apps/backend/src/leaves/dependents.service.ts | @anchor resolve-dependent-subject |
| back-funkcja | LeaveRequestsService.assertDependentValid | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-dependent-valid |
| back-stala | CARE_LEAVE_CODE | apps/backend/src/leaves/leave-requests.service.ts | @anchor care-leave-code |
| back-endpoint | GET /dependents | apps/backend/src/leaves/dependents.controller.ts | @anchor dependents-list-endpoint |
| back-endpoint | POST /dependents | apps/backend/src/leaves/dependents.controller.ts | @anchor dependents-create-endpoint |
| back-endpoint | PATCH /dependents/:id | apps/backend/src/leaves/dependents.controller.ts | @anchor dependents-update-endpoint |
| back-endpoint | DELETE /dependents/:id | apps/backend/src/leaves/dependents.controller.ts | @anchor dependents-delete-endpoint |
| ui-sekcja | DependentsSection | apps/frontend/src/components/shared/leaves/DependentsSection.jsx | @anchor dependents-section |
| ui-funkcja | fetchDependents (sekcja) | apps/frontend/src/components/shared/leaves/DependentsSection.jsx | @anchor fetch-dependents-section |
| ui-funkcja | handleSave (DependentsSection) | apps/frontend/src/components/shared/leaves/DependentsSection.jsx | @anchor save-dependent |
| ui-formularz | formularz podopiecznego | apps/frontend/src/components/shared/leaves/DependentsSection.jsx | @anchor dependent-draft-form |
| ui-sekcja | pola podopiecznego we wniosku | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-dependent-section |
| ui-stan | isCareLeave | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor is-care-leave |
| ui-funkcja | fetchDependents (modal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor fetch-dependents |
| ui-stala | CARE_LEAVE_CODE (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor care-leave-code-front |
| ui-modal | LeaveRequestModal | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-modal |
| ui-zakladka | LeavesDashboardTab | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor leaves-dashboard-tab |
| ui-funkcja | fetchDashboard | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor fetch-leaves-dashboard |
| ui-panel | panel FILTR (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-filter-panel |
| ui-panel | panel szczegoly pracownika | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-employee-panel |
| ui-panel | panel saldo dni | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-balance-panel |
| ui-panel | panel wnioski pracownika | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-requests-panel |
| ui-stala | leavesGridTheme | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leaves-grid-theme |
| ui-stala | leavesDefaultColDef | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leaves-default-col-def |
| ui-funkcja | formatDateTime | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor format-leave-datetime |
| ui-widok | LeavesPage | apps/frontend/src/LeavesPage.jsx | @anchor leaves-page |
| ui-modal | LeaveModal | apps/frontend/src/components/shared/LeaveModal.jsx | @anchor leave-modal |
| ui-funkcja | fetchMeta (LeavesPage) | apps/frontend/src/LeavesPage.jsx | @anchor fetch-leaves-meta |
| ui-stala | LEAVE_COMPANIES (front) | apps/frontend/src/utils/leaveCompanies.js | @anchor leave-companies-front |
| ui-przycisk | Urlopy (sidebar) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-urlopy-button |
| ui-stan | leavesEnabled (MainLayout) | apps/frontend/src/components/Layout/MainLayout.jsx | @anchor layout-leaves-enabled |
| ui-kolumna | Firma (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-company-column |
| ui-stan | companyOptions (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor company-options |
| schema-pole | LeaveRequest.holidayDayOffId | apps/backend/prisma/schema.prisma | @anchor leave-request-holiday-day-off-id |
| schema-relacja | LeaveRequest.holidayDayOff | apps/backend/prisma/schema.prisma | @anchor leave-request-holiday-day-off |
| schema-relacja | HolidayDayOff.requests | apps/backend/prisma/schema.prisma | @anchor holiday-day-off-requests |
| back-funkcja | assertHolidayDayOffValid | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-holiday-day-off-valid |
| back-funkcja | holidayDaysForRequest | apps/backend/src/leaves/leave-requests.service.ts | @anchor list-holiday-days-for-request |
| back-funkcja | listApprovedForUser | apps/backend/src/leaves/holidays.service.ts | @anchor list-approved-holiday-days |
| back-endpoint | GET /leave-requests/holiday-days | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-holiday-days-endpoint |
| ui-stala | SATURDAY_HOLIDAY_CODE (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor saturday-holiday-code-front |
| ui-stan | isSaturdayHolidayLeave | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor is-saturday-holiday-leave |
| ui-stan | holidayDays (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor holiday-days-state |
| back-serwis | LeaveDecisionTokenService | apps/backend/src/leaves/leave-decision-token.service.ts | @anchor leave-decision-token-service |
| back-typ | LeaveDecisionTokenPayload | apps/backend/src/leaves/leave-decision-token.service.ts | @anchor leave-decision-token-payload |
| back-stala | LEAVE_DECISION_TOKEN_TTL_DAYS | apps/backend/src/leaves/leave-decision-token.service.ts | @anchor leave-decision-token-ttl-days |
| back-funkcja | issue (token decyzji) | apps/backend/src/leaves/leave-decision-token.service.ts | @anchor issue-leave-decision-token |
| back-funkcja | verify (token decyzji) | apps/backend/src/leaves/leave-decision-token.service.ts | @anchor verify-leave-decision-token |
| back-controller | LeaveDecisionLinkController | apps/backend/src/leaves/leave-decision-link.controller.ts | @anchor leave-decision-link-controller |
| back-endpoint | GET /leave-requests/decision-link | apps/backend/src/leaves/leave-decision-link.controller.ts | @anchor leave-decision-link-endpoint |
| back-funkcja | esc (strona decyzji) | apps/backend/src/leaves/leave-decision-link.controller.ts | @anchor escape-decision-page-html |
| back-funkcja | decideByToken | apps/backend/src/leaves/leave-requests.service.ts | @anchor decide-by-token |
| back-funkcja | kontrola tozsamosci decydenta | apps/backend/src/leaves/leave-requests.service.ts | @anchor decision-token-identity-check |
| back-funkcja | decisionUrl (linki w mailu) | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-decision-link-urls |
| back-stala | przyciski decyzji w mailu | apps/backend/src/mail/mail.service.ts | @anchor mail-leave-decision-buttons |
| ui-kolumna | Komentarz (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-history-comment-column |
| ui-stala | note (leaveUsage items) | apps/frontend/src/components/shared/leaves/leaveUsage.js | @anchor leave-usage-item-note |
| ui-funkcja | nextWorkingDayStr | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor next-working-day |
| ui-stan | holidayDaysError | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor holiday-days-error |
| ui-hook | fetchHolidayDays | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor fetch-holiday-days |
| ui-dropdown | Za które święto (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-holiday-field |
| ui-kolumna | Za święto (LeaveRequestsTab) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor leave-requests-holiday-column |
| schema-pole | LeaveType.allowsHourly | apps/backend/prisma/schema.prisma | @anchor leave-type-allows-hourly |
| back-stala | HOURLY_LEAVE_CODES | apps/backend/src/leaves/leave-requests.service.ts | @anchor hourly-leave-codes |
| back-funkcja | assertHoursValid | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-hours-valid |
| ui-stan | allowsHourly (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor allows-hourly |
| ui-stala | HOUR_OPTIONS (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor hour-options |
| ui-funkcja | setDayPart (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor set-day-part |
| ui-hook | normalizacja godzin przy zmianie rodzaju | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor normalize-times-on-type-change |
| ui-input | Data od / Data do (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-fields |
| ui-input | Data do — pole z bezpiecznikiem (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-end-input |
| ui-input | Data od — pole z bezpiecznikiem (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-start-input |
| ui-sekcja | notka o dniu wolnym pod „Data od" | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-start-notice |
| ui-sekcja | notka o dniu wolnym pod „Data do" | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-end-notice |
| ui-stan | dayNotices | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor day-notices |
| ui-sekcja | DayOffNotice | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor day-off-notice |
| ui-stala | POLISH_FIXED_HOLIDAYS (frontend) | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor polish-fixed-holidays-frontend |
| ui-funkcja | easterSunday (frontend) | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor easter-sunday-frontend |
| ui-funkcja | fixedHolidaysForYear (frontend) | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor fixed-holidays-for-year-frontend |
| ui-funkcja | holidayNames | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor polish-holiday-names-frontend |
| ui-funkcja | nonWorkingDayReason | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor non-working-day-reason |
| ui-funkcja | nextWorkingDayFrom | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor next-working-day-from |
| ui-funkcja | previousWorkingDayFrom | apps/frontend/src/components/shared/leaves/polishHolidays.js | @anchor previous-working-day-from |
| ui-sekcja | notka o automatycznej zmianie daty „do" | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-date-end-adjusted-note |
| ui-stan | endAutoAdjusted | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor end-auto-adjusted |
| back-funkcja | assertCommentValid | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-comment-valid |
| back-stala | LEAVE_TYPES_REQUIRING_COMMENT | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-types-requiring-comment |
| back-stala | LEAVE_COMMENT_MIN_LENGTH | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-comment-min-length |
| back-stala | CARE_LEAVE_COMMENT_HINT | apps/backend/src/leaves/leave-requests.service.ts | @anchor care-leave-comment-hint |
| ui-stala | LEAVE_TYPES_REQUIRING_COMMENT (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leave-types-requiring-comment-front |
| ui-stala | LEAVE_COMMENT_MIN_LENGTH (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leave-comment-min-length-front |
| ui-stala | CARE_LEAVE_COMMENT_HINT (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor care-leave-comment-hint-front |
| ui-stan | commentRequired (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor comment-required |
| ui-stan | submitBlock (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor submit-block |
| ui-stan | commentBlock (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor comment-block |
| ui-input | Uzasadnienie / Komentarz (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-comment-field |
| ui-kolumna | Staż pracy (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-work-experience-column |
| ui-kolumna | Wymiar urlopu (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-leave-entitlement-column |
| ui-funkcja | calculateLeaveEntitlement (front) | apps/frontend/src/utils/leaveCompanies.js | @anchor leave-entitlement-front |
| back-funkcja | calculateLeaveEntitlement | apps/backend/src/leaves/leaves.service.ts | @anchor calculate-leave-entitlement |
| back-stala | LEAVE_ENTITLEMENT_THRESHOLD_YEARS | apps/backend/src/leaves/leaves.service.ts | @anchor leave-entitlement-threshold-years |
| back-stala | LEAVE_ENTITLEMENT_DAYS_BELOW | apps/backend/src/leaves/leaves.service.ts | @anchor leave-entitlement-days-below |
| back-stala | LEAVE_ENTITLEMENT_DAYS_ABOVE | apps/backend/src/leaves/leaves.service.ts | @anchor leave-entitlement-days-above |
| back-funkcja | findAll (UsersService) | apps/backend/src/users/users.service.ts | @anchor users-find-all |
| back-funkcja | normalizacja stażu w update | apps/backend/src/users/users.service.ts | @anchor user-update-work-experience |
| schema-pole | User.workExperienceYears | apps/backend/prisma/schema.prisma | @anchor user-work-experience-years |
| ui-input | Firma (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor edit-user-company-field |
| back-stala | LEAVE_VIEW_ALL_ROLES | apps/backend/src/leaves/leaves.service.ts | @anchor leave-view-all-roles |
| back-typ | LeaveAccess.canViewAll | apps/backend/src/leaves/leaves.service.ts | @anchor leave-access-can-view-all |
| back-funkcja | calculateWorkExperienceMonths | apps/backend/src/leaves/leaves.service.ts | @anchor calculate-work-experience-months |
| back-funkcja | calculateWorkExperienceYears | apps/backend/src/leaves/leaves.service.ts | @anchor calculate-work-experience-years |
| back-funkcja | normalizacja rozpoczęcia pracy w update | apps/backend/src/users/users.service.ts | @anchor user-update-work-start-date |
| back-skrypt | ensure-roles.js | apps/backend/prisma/ensure-roles.js | @anchor ensure-roles-script |
| schema-pole | User.workStartYear | apps/backend/prisma/schema.prisma | @anchor user-work-start-year |
| schema-pole | User.workStartMonth | apps/backend/prisma/schema.prisma | @anchor user-work-start-month |
| ui-funkcja | calculateWorkExperienceMonths (front) | apps/frontend/src/utils/leaveCompanies.js | @anchor calculate-work-experience-months-front |
| ui-funkcja | calculateWorkExperienceYears (front) | apps/frontend/src/utils/leaveCompanies.js | @anchor calculate-work-experience-years-front |
| ui-funkcja | formatWorkExperience (front) | apps/frontend/src/utils/leaveCompanies.js | @anchor format-work-experience-front |
| ui-stala | ROLE_OPTIONS (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor edit-user-role-options |
| ui-stala | MONTH_OPTIONS (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor month-options |
| ui-input | Rozpoczęcie pracy (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor edit-user-work-start-field |
| ui-stan | experienceYears / entitlementDays (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor edit-user-experience-preview |
| ui-kolumna | Rozpoczęcie pracy (UsersPage) | apps/frontend/src/UsersPage.jsx | @anchor users-work-start-column |
| ui-stan | canPick (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-can-pick-employee |
| ui-dropdown | Przełożony (EditUserModal) | apps/frontend/src/components/shared/EditUserModal.jsx | @anchor supervisor-options |
| schema-enum | LeaveRequestStatus | apps/backend/prisma/schema.prisma | @anchor leave-request-status |
| schema-pole | LeaveRequest.status | apps/backend/prisma/schema.prisma | @anchor leave-request-status-field |
| schema-pole | LeaveRequest.rejectedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-rejected-at |
| schema-pole | LeaveRequest.decisionComment | apps/backend/prisma/schema.prisma | @anchor leave-request-decision-comment |
| schema-pole | LeaveRequest.decidedById | apps/backend/prisma/schema.prisma | @anchor leave-request-decided-by-id |
| schema-relacja | LeaveRequest.decidedBy | apps/backend/prisma/schema.prisma | @anchor leave-request-decided-by |
| schema-relacja | LeaveRequest.deductions | apps/backend/prisma/schema.prisma | @anchor leave-request-deductions |
| schema-pole | LeaveType.consumesBalance | apps/backend/prisma/schema.prisma | @anchor leave-type-consumes-balance |
| schema-model | LeaveBalance | apps/backend/prisma/schema.prisma | @anchor leave-balance |
| schema-pole | LeaveBalance.id | apps/backend/prisma/schema.prisma | @anchor leave-balance-id |
| schema-pole | LeaveBalance.userId | apps/backend/prisma/schema.prisma | @anchor leave-balance-user-id |
| schema-pole | LeaveBalance.year | apps/backend/prisma/schema.prisma | @anchor leave-balance-year |
| schema-pole | LeaveBalance.entitlementDays | apps/backend/prisma/schema.prisma | @anchor leave-balance-entitlement-days |
| schema-pole | LeaveBalance.usedDays | apps/backend/prisma/schema.prisma | @anchor leave-balance-used-days |
| schema-relacja | LeaveBalance.user | apps/backend/prisma/schema.prisma | @anchor leave-balance-user |
| schema-model | LeaveDeduction | apps/backend/prisma/schema.prisma | @anchor leave-deduction |
| schema-pole | LeaveDeduction.id | apps/backend/prisma/schema.prisma | @anchor leave-deduction-id |
| schema-pole | LeaveDeduction.leaveRequestId | apps/backend/prisma/schema.prisma | @anchor leave-deduction-request-id |
| schema-pole | LeaveDeduction.year | apps/backend/prisma/schema.prisma | @anchor leave-deduction-year |
| schema-pole | LeaveDeduction.days | apps/backend/prisma/schema.prisma | @anchor leave-deduction-days |
| schema-relacja | LeaveDeduction.leaveRequest | apps/backend/prisma/schema.prisma | @anchor leave-deduction-request |
| schema-relacja | User.leaveBalances | apps/backend/prisma/schema.prisma | @anchor user-leave-balances |
| schema-relacja | User.leaveDecisions | apps/backend/prisma/schema.prisma | @anchor user-leave-decisions |
| back-serwis | LeaveBalancesService | apps/backend/src/leaves/leave-balances.service.ts | @anchor leave-balances-service |
| back-controller | LeaveBalancesController | apps/backend/src/leaves/leave-balances.controller.ts | @anchor leave-balances-controller |
| back-stala | LEAVE_BALANCE_YEARS_BACK | apps/backend/src/leaves/leave-balances.service.ts | @anchor leave-balance-years-back |
| back-typ | LeaveBalanceYear | apps/backend/src/leaves/leave-balances.service.ts | @anchor leave-balance-year-dto |
| back-dto | SetEntitlementDto | apps/backend/src/leaves/leave-balances.service.ts | @anchor set-entitlement-dto |
| back-dto | DecideLeaveRequestDto | apps/backend/src/leaves/leave-requests.service.ts | @anchor decide-leave-request-dto |
| back-funkcja | LeaveBalancesService.window | apps/backend/src/leaves/leave-balances.service.ts | @anchor leave-balance-window |
| back-funkcja | LeaveBalancesService.getBalance | apps/backend/src/leaves/leave-balances.service.ts | @anchor get-leave-balance |
| back-funkcja | LeaveBalancesService.read | apps/backend/src/leaves/leave-balances.service.ts | @anchor read-leave-balance |
| back-funkcja | LeaveBalancesService.setEntitlement | apps/backend/src/leaves/leave-balances.service.ts | @anchor set-leave-entitlement |
| back-funkcja | LeaveBalancesService.assertDaysAvailable | apps/backend/src/leaves/leave-balances.service.ts | @anchor assert-days-available |
| back-funkcja | LeaveBalancesService.defaultEntitlementDays | apps/backend/src/leaves/leave-balances.service.ts | @anchor default-entitlement-days |
| back-funkcja | LeaveBalancesService.fallbackYear | apps/backend/src/leaves/leave-balances.service.ts | @anchor entitlement-fallback-year |
| back-funkcja | LeaveBalancesService.applyDeductions | apps/backend/src/leaves/leave-balances.service.ts | @anchor apply-leave-deductions |
| back-funkcja | LeaveBalancesService.revertDeductions | apps/backend/src/leaves/leave-balances.service.ts | @anchor revert-leave-deductions |
| back-funkcja | LeaveBalancesService.isSupervisorOf | apps/backend/src/leaves/leave-balances.service.ts | @anchor balance-is-supervisor-of |
| back-funkcja | LeaveRequestsService.decide | apps/backend/src/leaves/leave-requests.service.ts | @anchor decide-leave-request |
| back-funkcja | LeaveRequestsService.balanceSnapshot | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-request-balance-snapshot |
| back-funkcja | LeaveRequestsService.consumesBalance | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-type-consumes-balance-check |
| back-funkcja | LeaveRequestsService.notifySupervisor | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-supervisor-leave-request |
| back-funkcja | MailService.sendLeaveRequest | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-request |
| back-funkcja | MailService.sendLeaveDecision | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-decision |
| back-funkcja | formatLeaveDate | apps/backend/src/mail/mail.service.ts | @anchor format-leave-mail-date |
| back-typ | OverlappingAbsence | apps/backend/src/mail/mail.service.ts | @anchor overlapping-absence |
| back-funkcja | formatLeaveDay | apps/backend/src/mail/mail.service.ts | @anchor format-leave-mail-day |
| back-funkcja | overlappingBlock | apps/backend/src/mail/mail.service.ts | @anchor mail-overlapping-absences-block |
| back-typ | sendLeaveRequest.overlapping | apps/backend/src/mail/mail.service.ts | @anchor mail-leave-request-overlapping |
| back-funkcja | MailService.sendLeaveApprovalBroadcast | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-approval-broadcast |
| back-funkcja | MailService.sendLeaveRequestDeleted | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-request-deleted |
| back-funkcja | MailService.sendLeaveRequestWithdrawn | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-request-withdrawn |
| back-stala | LEAVE_BROADCAST_TRIGGER_ROLES | apps/backend/src/leaves/leaves.service.ts | @anchor leave-broadcast-trigger-roles |
| back-stala | LEAVE_MANAGER_ROLES | apps/backend/src/leaves/leaves.service.ts | @anchor leave-manager-roles |
| back-funkcja | LeaveRequestsService.findOverlappingAbsences | apps/backend/src/leaves/leave-requests.service.ts | @anchor find-overlapping-absences |
| back-funkcja | LeaveRequestsService.assertNoSelfOverlap | apps/backend/src/leaves/leave-requests.service.ts | @anchor assert-no-self-overlap |
| back-funkcja | LeaveRequestsService.syncGoogleCalendar | apps/backend/src/leaves/leave-requests.service.ts | @anchor sync-google-calendar-leave |
| back-funkcja | LeaveRequestsService.notifyManagers | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-managers-leave-approved |
| back-funkcja | LeaveRequestsService.notifyApplicantDeleted | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-applicant-request-deleted |
| back-funkcja | LeaveRequestsService.notifySupervisorWithdrawn | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-supervisor-request-withdrawn |
| back-funkcja | LeaveRequestsService.requestWithdrawal | apps/backend/src/leaves/leave-requests.service.ts | @anchor request-leave-withdrawal |
| back-funkcja | LeaveRequestsService.decideWithdrawal | apps/backend/src/leaves/leave-requests.service.ts | @anchor decide-leave-withdrawal |
| back-funkcja | LeaveRequestsService.withdrawByToken | apps/backend/src/leaves/leave-requests.service.ts | @anchor withdraw-by-token |
| back-funkcja | LeaveRequestsService.notifySupervisorWithdrawalRequest | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-supervisor-withdrawal-request |
| back-funkcja | LeaveRequestsService.notifyApplicantWithdrawalDecision | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-applicant-withdrawal-decision |
| back-funkcja | linki wycofania w mailu | apps/backend/src/leaves/leave-requests.service.ts | @anchor leave-withdrawal-link-urls |
| back-dto | RequestWithdrawalDto | apps/backend/src/leaves/leave-requests.service.ts | @anchor request-withdrawal-dto |
| back-dto | DecideWithdrawalDto | apps/backend/src/leaves/leave-requests.service.ts | @anchor decide-withdrawal-dto |
| back-funkcja | MailService.sendLeaveWithdrawalRequest | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-withdrawal-request |
| back-funkcja | MailService.sendLeaveWithdrawalDecision | apps/backend/src/mail/mail.service.ts | @anchor mail-send-leave-withdrawal-decision |
| back-endpoint | POST /leave-requests/:id/withdrawal | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-withdrawal-request-endpoint |
| back-endpoint | PATCH /leave-requests/:id/withdrawal | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-withdrawal-decision-endpoint |
| back-endpoint | GET /leave-requests/withdrawal-link | apps/backend/src/leaves/leave-decision-link.controller.ts | @anchor leave-withdrawal-link-endpoint |
| back-funkcja | renderResult (strona wyniku z maila) | apps/backend/src/leaves/leave-decision-link.controller.ts | @anchor render-decision-result-page |
| schema-pole | LeaveRequest.withdrawalRequestedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-withdrawal-requested-at |
| schema-pole | LeaveRequest.withdrawalDecidedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-withdrawal-decided-at |
| schema-pole | LeaveRequest.withdrawalDecidedById | apps/backend/prisma/schema.prisma | @anchor leave-request-withdrawal-decided-by-id |
| schema-relacja | LeaveRequest.withdrawalDecidedBy | apps/backend/prisma/schema.prisma | @anchor leave-request-withdrawal-decided-by |
| schema-relacja | User.leaveWithdrawalDecisions | apps/backend/prisma/schema.prisma | @anchor user-leave-withdrawal-decisions |
| ui-modal | LeaveWithdrawalModal | apps/frontend/src/components/shared/leaves/LeaveWithdrawalModal.jsx | @anchor leave-withdrawal-modal |
| ui-stan | reason (LeaveWithdrawalModal) | apps/frontend/src/components/shared/leaves/LeaveWithdrawalModal.jsx | @anchor withdrawal-reason-state |
| ui-input | Powod wycofania | apps/frontend/src/components/shared/leaves/LeaveWithdrawalModal.jsx | @anchor withdrawal-reason-field |
| ui-stan | withdrawal (LeaveRequestsTab) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor withdrawal-modal-state |
| ui-funkcja | requestWithdrawal (front) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor request-withdrawal-front |
| ui-funkcja | decideWithdrawal (front) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor decide-withdrawal-front |
| ui-funkcja | isWithdrawalPending | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor withdrawal-pending-front |
| back-serwis | GoogleCalendarService | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-service |
| back-modul | GoogleCalendarModule | apps/backend/src/google-calendar/google-calendar.module.ts | @anchor google-calendar-module |
| back-stala | DEFAULT_CALENDAR_ID | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-default-id |
| back-typ | GoogleLeaveEventParams | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-event-params |
| back-funkcja | toCalendarDate | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor to-calendar-date |
| back-funkcja | addDays | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor add-days |
| back-funkcja | GoogleCalendarService.isEnabled | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-is-enabled |
| back-funkcja | GoogleCalendarService.accessToken | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-access-token |
| back-funkcja | GoogleCalendarService.eventBody | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-event-body |
| back-funkcja | GoogleCalendarService.syncLeaveEvents | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-sync-leave-events |
| back-funkcja | GoogleCalendarService.findEventIds | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-find-event-ids |
| back-funkcja | GoogleCalendarService.deleteEvent | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-delete-event |
| back-funkcja | GoogleCalendarService.deleteLeaveEvents | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-delete-leave-events |
| back-stala | IGNITE_EVENT_SOURCE | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-source-marker |
| back-typ | LeaveEventSegment | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-event-segment |
| back-typ | GoogleSyncResult | apps/backend/src/google-calendar/google-calendar.service.ts | @anchor google-calendar-sync-result |
| schema-pole | LeaveRequest.googleEventIds | apps/backend/prisma/schema.prisma | @anchor leave-request-google-event-ids |
| schema-pole | LeaveRequest.googleSyncedAt | apps/backend/prisma/schema.prisma | @anchor leave-request-google-synced-at |
| schema-pole | LeaveRequest.googleSyncError | apps/backend/prisma/schema.prisma | @anchor leave-request-google-sync-error |
| schema-pole | User.calendarInitials | apps/backend/prisma/schema.prisma | @anchor user-calendar-initials |
| schema-pole | LeaveType.calendarLabel | apps/backend/prisma/schema.prisma | @anchor leave-type-calendar-label |
| back-stala | CALENDAR_LABELS | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-labels |
| back-stala | CALENDAR_SURNAME_LETTERS | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-initials-length |
| back-funkcja | buildCalendarInitials | apps/backend/src/leaves/leave-requests.service.ts | @anchor build-calendar-initials |
| back-funkcja | LeaveRequestsService.calendarSummary | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-event-summary |
| back-funkcja | LeaveRequestsService.calendarDescription | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-event-description |
| back-funkcja | LeaveRequestsService.calendarSegments | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-event-segments |
| back-funkcja | LeaveRequestsService.resyncGoogleCalendar | apps/backend/src/leaves/leave-requests.service.ts | @anchor resync-google-calendar |
| back-funkcja | HolidaysService.easterSunday | apps/backend/src/leaves/holidays.service.ts | @anchor easter-sunday |
| back-funkcja | HolidaysService.holidayKeys | apps/backend/src/leaves/holidays.service.ts | @anchor polish-holiday-keys |
| back-funkcja | HolidaysService.holidayKeysForYears | apps/backend/src/leaves/holidays.service.ts | @anchor holiday-keys-for-years |
| back-endpoint | POST /leave-requests/calendar/resync | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-calendar-resync-endpoint |
| back-typ | CalendarResyncResult | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-resync-result |
| back-funkcja | LeaveRequestsService.calendarSyncStatus | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-sync-status |
| back-funkcja | LeaveRequestsService.setCalendarSync | apps/backend/src/leaves/leave-requests.service.ts | @anchor set-calendar-sync |
| back-funkcja | LeaveRequestsService.isCalendarSyncEnabled | apps/backend/src/leaves/leave-requests.service.ts | @anchor calendar-sync-is-enabled |
| back-funkcja | LeaveRequestsService.reconcileCalendar | apps/backend/src/leaves/leave-requests.service.ts | @anchor reconcile-calendar |
| back-serwis | LeaveCalendarCronService | apps/backend/src/leaves/leave-calendar-cron.service.ts | @anchor leave-calendar-cron-service |
| back-funkcja | LeaveCalendarCronService.run | apps/backend/src/leaves/leave-calendar-cron.service.ts | @anchor leave-calendar-cron-run |
| back-stala | CRON_MONTHS_BACK | apps/backend/src/leaves/leave-calendar-cron.service.ts | @anchor leave-calendar-cron-months-back |
| schema-model | LeaveCalendarSettings | apps/backend/prisma/schema.prisma | @anchor leave-calendar-settings |
| schema-pole | LeaveCalendarSettings.id | apps/backend/prisma/schema.prisma | @anchor leave-calendar-settings-id |
| schema-pole | LeaveCalendarSettings.syncEnabled | apps/backend/prisma/schema.prisma | @anchor leave-calendar-sync-enabled |
| schema-pole | LeaveCalendarSettings.lastRunAt | apps/backend/prisma/schema.prisma | @anchor leave-calendar-last-run-at |
| schema-pole | LeaveCalendarSettings.lastRunSummary | apps/backend/prisma/schema.prisma | @anchor leave-calendar-last-run-summary |
| schema-pole | LeaveCalendarSettings.updatedById | apps/backend/prisma/schema.prisma | @anchor leave-calendar-updated-by-id |
| back-endpoint | GET /leave-requests/calendar/sync | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-calendar-sync-status-endpoint |
| back-endpoint | PATCH /leave-requests/calendar/sync | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-calendar-sync-toggle-endpoint |
| ui-panel | CalendarSyncPanel | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor calendar-sync-panel |
| ui-sekcja | RolloutStep | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor rollout-step |
| ui-sekcja | lista braków przed włączeniem synchronizacji | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor calendar-rollout-checklist |
| ui-funkcja | formatSyncDate | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor format-sync-date |
| ui-funkcja | fetchStatus (CalendarSyncPanel) | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor fetch-calendar-sync-status |
| ui-funkcja | toggleSync | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor toggle-calendar-sync |
| ui-funkcja | runNow | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor run-calendar-sync-now |
| ui-przycisk | Włącz/Wyłącz synchronizację | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor calendar-sync-toggle-button |
| ui-przycisk | Synchronizuj teraz | apps/frontend/src/components/shared/leaves/CalendarSyncPanel.jsx | @anchor calendar-sync-run-now-button |
| ui-karta | karta admina w Dashboardzie — kalendarz i swieta jedna pod druga | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-admin-card |
| ui-sekcja | karta z przyciskiem raportu rozkladu urlopow | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-monthly-breakdown-card |
| ui-stan | otwarcie modala rozkladu urlopow na miesiace | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-monthly-modal-state |
| ui-modal | modal rozkladu urlopow na miesiace (raport DAK) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-monthly-breakdown-modal |
| ui-modal | okno raportu rozkladu urlopow na miesiace | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor leave-monthly-breakdown-modal |
| ui-funkcja | domyslny miesiac raportu (poprzedni) po stronie UI | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor previous-month-key-ui |
| ui-funkcja | pobranie rozkladu urlopow z backendu | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor load-monthly-breakdown |
| ui-sekcja | naglowek modala rozkladu urlopow | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor monthly-modal-header |
| ui-sekcja | filtr miesiecy w modalu rozkladu urlopow | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor monthly-modal-filter |
| ui-tabela | tabela rozkladu urlopow na miesiace | apps/frontend/src/components/shared/leaves/LeaveMonthlyBreakdownModal.jsx | @anchor monthly-modal-table |
| ui-funkcja | etykieta miesiaca po polsku w eksporcie | apps/frontend/src/utils/leaveMonthlyExcel.js | @anchor month-label-pl |
| ui-funkcja | budowa arkusza Excel z rozkladem urlopow | apps/frontend/src/utils/leaveMonthlyExcel.js | @anchor build-leave-monthly-workbook |
| ui-wiersz | wiersz RAZEM z zywymi formulami SUM w arkuszu | apps/frontend/src/utils/leaveMonthlyExcel.js | @anchor leave-monthly-total-row |
| ui-funkcja | pobranie arkusza rozkladu urlopow | apps/frontend/src/utils/leaveMonthlyExcel.js | @anchor download-leave-monthly-excel |
| back-dto | wiersz raportu rozkladu urlopow | apps/backend/src/leaves/leaves.service.ts | @anchor monthly-breakdown-row-dto |
| back-dto | wynik raportu rozkladu urlopow | apps/backend/src/leaves/leaves.service.ts | @anchor monthly-breakdown-result-dto |
| back-funkcja | klucz miesiaca YYYY-MM z daty UTC | apps/backend/src/leaves/leaves.service.ts | @anchor month-key |
| back-funkcja | domyslny miesiac raportu (poprzedni) | apps/backend/src/leaves/leaves.service.ts | @anchor previous-month-key |
| back-funkcja | lista miesiecy okna raportu | apps/backend/src/leaves/leaves.service.ts | @anchor month-range |
| back-funkcja | rozbicie dni urlopu na miesiace | apps/backend/src/leaves/leaves.service.ts | @anchor split-days-into-months |
| back-funkcja | raport rozkladu urlopow na miesiace | apps/backend/src/leaves/leaves.service.ts | @anchor monthly-breakdown |
| back-endpoint | GET /leaves/monthly-breakdown | apps/backend/src/leaves/leaves.controller.ts | @anchor leaves-monthly-breakdown-endpoint |
| ui-sekcja | panel synchronizacji kalendarza w Dashboardzie | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-calendar-sync-panel |
| ui-wiersz | naglowek kolumn w panelu salda dni w Dashboardzie | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-balance-head |
| ui-stan | odblokowanie recznej edycji puli za rok biezacy | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-manual-entitlement |
| ui-stala | rok biezacy okna salda w Dashboardzie | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-current-balance-year |
| ui-funkcja | przeliczenie puli roku biezacego ze stazu | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-recalculate-entitlement |
| ui-sekcja | przyciski przelicz ze stazu / edytuj recznie | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-entitlement-actions |
| back-dto | DTO przeliczenia puli ze stazu | apps/backend/src/leaves/leave-balances.service.ts | @anchor recalculate-entitlement-dto |
| back-funkcja | podstawienie puli roku biezacego z wyliczonego stazu | apps/backend/src/leaves/leave-balances.service.ts | @anchor recalculate-entitlement-from-experience |
| back-endpoint | POST /leave-balances/entitlement/recalculate | apps/backend/src/leaves/leave-balances.controller.ts | @anchor leave-balances-recalculate-endpoint |
| ui-sekcja | panel zarzadzania dniami wolnymi za swieta (admin) w Dashboardzie | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-holidays-admin-panel |
| ui-stan | isAdmin (LeavesDashboardTab) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-is-admin |
| back-funkcja | LeaveRequestsService.notifyApplicant | apps/backend/src/leaves/leave-requests.service.ts | @anchor notify-applicant-leave-decision |
| back-endpoint | GET /leave-balances | apps/backend/src/leaves/leave-balances.controller.ts | @anchor leave-balances-read-endpoint |
| back-endpoint | PUT /leave-balances/entitlement | apps/backend/src/leaves/leave-balances.controller.ts | @anchor leave-balances-entitlement-endpoint |
| back-endpoint | PATCH /leave-requests/:id/decision | apps/backend/src/leaves/leave-requests.controller.ts | @anchor leave-requests-decision-endpoint |
| ui-stala | LEAVE_REQUEST_STATUSES | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leave-request-statuses |
| ui-funkcja | statusMeta | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor leave-request-status-meta |
| ui-kolumna | Status (wnioski) | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor leave-requests-status-column |
| ui-stan | balance (LeaveRequestModal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-modal-balance |
| ui-hook | fetchLeaveBalance | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor fetch-leave-balance |
| ui-stan | consumesBalance (modal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor selected-type-consumes-balance |
| ui-stan | balanceBlock | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-balance-block |
| ui-sekcja | banner dostępnych dni | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-balance-banner |
| ui-sekcja | siatka lat salda (modal) | apps/frontend/src/components/shared/leaves/LeaveRequestModal.jsx | @anchor leave-request-balance-grid |
| ui-funkcja | warsawDayKey (front) | apps/frontend/src/components/shared/leaves/leavesTheme.js | @anchor warsaw-day-key-front |
| ui-sekcja | DpPortal (kalendarz urlopów) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor leaves-datepicker-portal |
| ui-input | data w filtrze Dashboardu | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor leaves-filter-date-field |
| ui-funkcja | filteredRequests (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-filter-requests |
| ui-stan | balanceYears (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-balance-years |
| ui-stan | canDecide (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-can-decide |
| ui-funkcja | setDecision (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-decide-request |
| ui-funkcja | saveEntitlement | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-save-entitlement |
| ui-kolumna | akcje wniosku (Dashboard) | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor dashboard-request-actions |
| ui-stan | balanceRows (MyLeavesTab) | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-balance-years |

| ui-funkcja | normalizeKey | apps/frontend/src/utils/usersExcel.js | @anchor normalize-key |
| ui-stala | USER_ROLE_LABELS | apps/frontend/src/utils/usersExcel.js | @anchor user-role-labels |
| ui-stala | USER_ROLE_BY_LABEL | apps/frontend/src/utils/usersExcel.js | @anchor user-role-by-label |
| ui-stala | USERS_EXCEL_COLUMNS | apps/frontend/src/utils/usersExcel.js | @anchor users-excel-columns |
| ui-stala | HEADER_TO_KEY | apps/frontend/src/utils/usersExcel.js | @anchor users-excel-header-map |
| ui-funkcja | exportUsersWorkbook | apps/frontend/src/utils/usersExcel.js | @anchor export-users-workbook |
| ui-funkcja | parseUsersWorkbook | apps/frontend/src/utils/usersExcel.js | @anchor parse-users-workbook |
| ui-modal | ImportUsersModal | apps/frontend/src/components/shared/ImportUsersModal.jsx | @anchor import-users-modal |
| ui-funkcja | runImport (ImportUsersModal) | apps/frontend/src/components/shared/ImportUsersModal.jsx | @anchor run-users-import |
| ui-stan | isImportUsersModalOpen | apps/frontend/src/UsersPage.jsx | @anchor users-import-modal-state |
| ui-stan | userQuery | apps/frontend/src/UsersPage.jsx | @anchor teams-user-query |
| ui-input | userQuery (pole filtra Zespoły) | apps/frontend/src/UsersPage.jsx | @anchor teams-user-query-input |
| ui-stan | cardOrder | apps/frontend/src/UsersPage.jsx | @anchor teams-card-order |
| ui-funkcja | handleExportUsers | apps/frontend/src/UsersPage.jsx | @anchor handle-export-users |
| ui-przycisk | Eksport tabeli użytkowników | apps/frontend/src/UsersPage.jsx | @anchor users-export-button |
| ui-przycisk | Import użytkowników | apps/frontend/src/UsersPage.jsx | @anchor users-import-button |
| ui-hook | useAutoRefresh | apps/frontend/src/hooks/useAutoRefresh.js | @anchor use-auto-refresh |
| ui-stala | AUTO_REFRESH_MS | apps/frontend/src/hooks/useAutoRefresh.js | @anchor auto-refresh-interval-ms |
| ui-funkcja | autoodświeżanie listy użytkowników | apps/frontend/src/UsersPage.jsx | @anchor users-auto-refresh |
| ui-funkcja | autoodświeżanie metadanych Urlopów | apps/frontend/src/LeavesPage.jsx | @anchor leaves-meta-auto-refresh |
| ui-sekcja | nota o autoodświeżaniu | apps/frontend/src/LeavesPage.jsx | @anchor leaves-auto-refresh-note |
| ui-funkcja | autoodświeżanie wniosków | apps/frontend/src/components/shared/leaves/LeaveRequestsTab.jsx | @anchor leave-requests-auto-refresh |
| ui-funkcja | autoodświeżanie dashboardu | apps/frontend/src/components/shared/leaves/LeavesDashboardTab.jsx | @anchor leaves-dashboard-auto-refresh |
| ui-funkcja | autoodświeżanie „Moje dane” | apps/frontend/src/components/shared/leaves/MyLeavesTab.jsx | @anchor my-leaves-auto-refresh |

### Moduł Protokół odbioru robót (acceptance protocols)

Odwzorowanie formularza Airtela „protokół odbioru technicznego.docx" zasilane liśćmi WBS zamówienia.
Jeden kształt danych, dwa wyjścia: PDF (front → `/pdf/render`) i DOCX (backend, biblioteka `docx`).

#### Backend (`apps/backend/src/acceptance-protocols/`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-modul | AcceptanceProtocolsModule | apps/backend/src/acceptance-protocols/acceptance-protocols.module.ts | @anchor acceptance-protocols-module |
| back-controller | AcceptanceProtocolsController | apps/backend/src/acceptance-protocols/acceptance-protocols.controller.ts | @anchor acceptance-protocols-controller |
| back-serwis | AcceptanceProtocolsService | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-service |
| back-funkcja | findByRole | apps/backend/src/users/users.service.ts | @anchor users-find-by-role |
| back-dto | acceptance-protocol.dto (moduł) | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-dto |
| back-typ | OdbiorWynik (wynik odbioru) | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-result |
| back-dto | ProtokolStronaDto | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-party-dto |
| back-dto | ProtokolWartoscDto | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-value-row-dto |
| back-dto | ProtokolOdbioruDto | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-payload-dto |
| back-dto | daty podpisu (Airtel / Podwykonawca / Inspektor) | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-signature-dates |
| back-funkcja | buildDocx | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-build-docx |
| back-funkcja | dataUrlToBuffer | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-data-url-to-buffer |
| back-funkcja | wierszEtykiety | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-label-row |
| back-funkcja | tabelaWartosci | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-value-table |
| back-funkcja | wierszeStron | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-parties-rows |
| back-funkcja | wierszWynikuOdbioru | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-result-row |
| back-funkcja | tabelaPodpisow | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-signature |
| back-stala | rozmiar skanu podpisu (80% kolumny) | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocol-signature-size |
| back-funkcja | ensureSubfolder | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-ensure-subfolder |
| back-serwis | getSharedToken | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-shared-token |
| back-funkcja | tokenFromRecord | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-token-from-record |
| back-funkcja | sharedTokenRecord | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-shared-token-record |
| back-funkcja | assertCanDisconnect | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-assert-can-disconnect |
| back-stala | ONEDRIVE_MANAGER_EMAILS | apps/backend/src/onedrive/onedrive-manager.guard.ts | @anchor onedrive-manager-emails |
| back-funkcja | canManageOneDrive | apps/backend/src/onedrive/onedrive-manager.guard.ts | @anchor can-manage-onedrive |
| back-guard | OneDriveManagerGuard | apps/backend/src/onedrive/onedrive-manager.guard.ts | @anchor onedrive-manager-guard |
| back-funkcja | listNodeItems | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-list-node-items |
| back-funkcja | assertInNodeFolder | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-assert-in-node-folder |
| back-endpoint | GET /onedrive/items/:nodeId | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-node-items-endpoint |
| ui-modal | OneDriveBrowserModal | apps/frontend/src/components/shared/OneDriveBrowserModal.jsx | @anchor onedrive-browser-modal |
| ui-stan | stack | apps/frontend/src/components/shared/OneDriveBrowserModal.jsx | @anchor onedrive-browser-stack |
| ui-stan | showOneDriveBrowser | apps/frontend/src/DashboardPage.jsx | @anchor show-onedrive-browser |
| ui-stan | oneDriveCanManage | apps/frontend/src/DashboardPage.jsx | @anchor onedrive-can-manage |
| back-funkcja | ensureCategoryFolder | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-ensure-category-folder |
| back-env | MS_SHARED_ACCOUNT_EMAIL | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-shared-token |
| back-stala | UPLOADS_ROOT | apps/backend/src/common/uploads.util.ts | @anchor uploads-root |
| back-env | UPLOADS_ROOT | apps/backend/src/common/uploads.util.ts | @anchor uploads-root |
| back-funkcja | uploadPath | apps/backend/src/common/uploads.util.ts | @anchor uploads-path |
| back-stala | LEGACY_UPLOADS_ROOTS | apps/backend/src/common/uploads.util.ts | @anchor legacy-uploads-roots |
| back-funkcja | assertUploadRef | apps/backend/src/common/uploads.util.ts | @anchor assert-upload-ref |
| back-funkcja | pickPatchFields | apps/backend/src/common/pick-patch-fields.util.ts | @anchor pick-patch-fields |
| back-stala | IS_PUBLIC_KEY | apps/backend/src/auth/decorators/public.decorator.ts | @anchor is-public-key |
| back-guard | Public | apps/backend/src/auth/decorators/public.decorator.ts | @anchor public-decorator |
| back-guard | JwtAuthGuard | apps/backend/src/auth/guards/jwt-auth.guard.ts | @anchor jwt-auth-guard |
| back-guard | APP_GUARD JwtAuthGuard | apps/backend/src/app.module.ts | @anchor global-jwt-guard |
| back-endpoint | POST /auth/login | apps/backend/src/auth/auth.controller.ts | @anchor auth-login-endpoint |
| back-funkcja | SchematicsService.getFile | apps/backend/src/schematics/schematics.service.ts | @anchor schematics-get-file |
| back-stala | MAT_REQ_PATCH_FIELDS | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-patch-fields |
| back-stala | PROPOSAL_PATCH_FIELDS | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor proposal-patch-fields |
| back-funkcja | MaterialRequirementsService.update (allowlista pól) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor mat-req-patch-allowlist |
| back-funkcja | MaterialRequirementsService.updateProposal (allowlista pól) | apps/backend/src/material-requirements/material-requirements.service.ts | @anchor proposal-patch-allowlist |
| ui-widok | LoginPage | apps/frontend/src/LoginPage.jsx | @anchor login-page |
| back-stala | ORDER_ROOT_FOLDERS | apps/backend/src/onedrive/order-folders.ts | @anchor order-root-folders |
| back-typ | OrderFolderDef | apps/backend/src/onedrive/order-folders.ts | @anchor order-folder-def |
| back-stala | ORDER_FOLDERS | apps/backend/src/onedrive/order-folders.ts | @anchor order-folders |
| back-funkcja | orderFolderPath | apps/backend/src/onedrive/order-folders.ts | @anchor order-folder-path |
| back-stala | ORDER_ROOT_TARGETS | apps/backend/src/onedrive/order-folders.ts | @anchor order-root-targets |
| back-funkcja | orderFolderTarget | apps/backend/src/onedrive/order-folders.ts | @anchor order-folder-target |
| back-stala | NO_ONEDRIVE_FOLDER | apps/backend/src/onedrive/order-folders.ts | @anchor no-onedrive-folder |
| back-funkcja | processFile (próba zapisana przed przetwarzaniem) | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-attempt-before-processing |
| back-stala | LOCAL_PDF_FALLBACK_MAX_BYTES (limit lokalnego pdf2json) | apps/backend/src/documents/documents.service.ts | @anchor local-pdf-fallback-limit |
| back-typ | OrderFoldersResult | apps/backend/src/onedrive/onedrive.service.ts | @anchor order-folders-result |
| back-funkcja | ensureOrderFolders | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-ensure-order-folders |
| back-funkcja | listChildFolders | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-list-child-folders |
| back-funkcja | createChildFolder | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-create-child-folder |
| back-endpoint | GET /onedrive/folders | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-folders-endpoint |
| back-endpoint | POST /onedrive/structure/:nodeId | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-structure-endpoint |
| schema-pole | ProcessNode.oneDriveFolderIds | apps/backend/prisma/schema.prisma | @anchor process-node-one-drive-folder-ids |
| ui-stan | oneDriveStructure | apps/frontend/src/DashboardPage.jsx | @anchor onedrive-structure-state |
| ui-funkcja | createOneDriveStructure | apps/frontend/src/DashboardPage.jsx | @anchor create-onedrive-structure |
| schema-model | DriveFile | apps/backend/prisma/schema.prisma | @anchor drive-file |
| schema-pole | DriveFile.nodeId | apps/backend/prisma/schema.prisma | @anchor drive-file-node-id |
| schema-pole | DriveFile.driveItemId | apps/backend/prisma/schema.prisma | @anchor drive-file-drive-item-id |
| schema-pole | DriveFile.parentItemId | apps/backend/prisma/schema.prisma | @anchor drive-file-parent-item-id |
| schema-pole | DriveFile.folderKey | apps/backend/prisma/schema.prisma | @anchor drive-file-folder-key |
| schema-pole | DriveFile.cTag | apps/backend/prisma/schema.prisma | @anchor drive-file-c-tag |
| schema-pole | DriveFile.documentId | apps/backend/prisma/schema.prisma | @anchor drive-file-document-id |
| schema-pole | DriveFile.status | apps/backend/prisma/schema.prisma | @anchor drive-file-status |
| schema-pole | DriveFile.ignored | apps/backend/prisma/schema.prisma | @anchor drive-file-ignored |
| schema-relacja | ProcessNode.driveFiles | apps/backend/prisma/schema.prisma | @anchor process-node-drive-files |
| schema-pole | ProcessNode.oneDriveDeltaLink | apps/backend/prisma/schema.prisma | @anchor process-node-one-drive-delta-link |
| schema-pole | ProcessNode.oneDriveSyncedAt | apps/backend/prisma/schema.prisma | @anchor process-node-one-drive-synced-at |
| schema-pole | ProcessNode.oneDriveSyncError | apps/backend/prisma/schema.prisma | @anchor process-node-one-drive-sync-error |
| back-serwis | OneDriveSyncService | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-service |
| back-typ | OneDriveSyncResult | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-result |
| back-funkcja | syncNode | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-node |
| back-funkcja | syncBlockedReason | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-blocked-reason |
| back-stala | ARCHIVE_AREA_NAME | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-archive-area |
| back-stala | MAX_DOWNLOAD_BYTES | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-max-download-bytes |
| back-funkcja | adoptLazyFolders | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-adopt-lazy-folders |
| back-funkcja | resolveFolderKeys | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-resolve-folder-keys |
| back-funkcja | markDeleted | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-mark-deleted |
| back-funkcja | processQueue | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-process-queue |
| back-funkcja | processFile | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-process-file |
| back-funkcja | getStatus (OneDriveSyncService) | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-sync-status |
| back-endpoint | POST /onedrive/sync/:nodeId | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-sync-endpoint |
| back-endpoint | GET /onedrive/sync/:nodeId/status | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-sync-status-endpoint |
| back-stala | FINANCIAL_TAB_CATEGORIES | apps/backend/src/onedrive/order-folders.ts | @anchor financial-tab-categories |
| back-stala | STANDARD_TAB_CATEGORIES | apps/backend/src/onedrive/order-folders.ts | @anchor standard-tab-categories |
| back-funkcja | createDocumentNode | apps/backend/src/documents/documents.service.ts | @anchor create-document-node |
| back-funkcja | indexDocumentBuffer | apps/backend/src/documents/documents.service.ts | @anchor index-document-buffer |
| back-funkcja | clearDocumentIndex | apps/backend/src/documents/documents.service.ts | @anchor clear-document-index |
| ui-sekcja | OneDriveSyncBar | apps/frontend/src/components/shared/OneDriveSyncBar.jsx | @anchor onedrive-sync-bar |
| ui-funkcja | runSync (OneDriveSyncBar) | apps/frontend/src/components/shared/OneDriveSyncBar.jsx | @anchor onedrive-sync-run |
| ui-funkcja | refreshFiles (PropertyPreview) | apps/frontend/src/components/shared/PropertyPreview.jsx | @anchor property-preview-refresh-files |
| back-funkcja | putContent | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-put-content |
| back-funkcja | ensureOrderFolder | apps/backend/src/onedrive/onedrive.service.ts | @anchor onedrive-ensure-order-folder |
| back-funkcja | pushDocument | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-push-document |
| back-funkcja | autoSyncAll | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-auto-sync |
| back-env | ONEDRIVE_AUTO_SYNC | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-auto-sync |
| back-funkcja | cleanupDeleted | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-cleanup-deleted |
| back-funkcja | fetchDelta | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-fetch-delta |
| back-stala | OUTSIDE_KEY | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-outside-key |
| back-funkcja | applyDeltaItems | apps/backend/src/onedrive/onedrive-sync.service.ts | @anchor onedrive-apply-delta-items |
| schema-model | OneDriveSettings | apps/backend/prisma/schema.prisma | @anchor onedrive-settings |
| schema-pole | OneDriveSettings.sharedOffersFolderId | apps/backend/prisma/schema.prisma | @anchor onedrive-settings-shared-offers-folder-id |
| schema-pole | Supplier.oneDriveFolderId | apps/backend/prisma/schema.prisma | @anchor supplier-one-drive-folder-id |
| schema-pole | DriveFile.scope | apps/backend/prisma/schema.prisma | @anchor drive-file-scope |
| schema-pole | DriveFile.supplierId | apps/backend/prisma/schema.prisma | @anchor drive-file-supplier-id |
| schema-pole | DriveFile.orderNodeId | apps/backend/prisma/schema.prisma | @anchor drive-file-order-node-id |
| schema-pole | DriveFile.hash | apps/backend/prisma/schema.prisma | @anchor drive-file-hash |
| back-serwis | OneDriveSharedOffersService | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-service |
| back-funkcja | normalizeFolderName | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor normalize-folder-name |
| back-funkcja | setFolder (wspólny katalog ofert) | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-set-folder |
| back-funkcja | syncShared | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-sync |
| back-funkcja | resolveShared | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-resolve |
| back-funkcja | match (wspólny katalog ofert) | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-match |
| back-funkcja | getStatus (wspólny katalog ofert) | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-status |
| back-funkcja | orderCandidates | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-orders |
| back-funkcja | autoSync (wspólny katalog ofert) | apps/backend/src/onedrive/onedrive-shared-offers.service.ts | @anchor onedrive-shared-offers-auto-sync |
| back-endpoint | GET /onedrive/shared-offers | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-shared-offers-endpoint |
| back-endpoint | PUT /onedrive/shared-offers | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-shared-offers-set-endpoint |
| back-endpoint | POST /onedrive/shared-offers/sync | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-shared-offers-sync-endpoint |
| back-endpoint | GET /onedrive/shared-offers/orders | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-shared-offers-orders-endpoint |
| back-endpoint | POST /onedrive/shared-offers/match | apps/backend/src/onedrive/onedrive.controller.ts | @anchor onedrive-shared-offers-match-endpoint |
| ui-modal | OneDriveFolderPicker | apps/frontend/src/components/shared/OneDriveFolderPicker.jsx | @anchor onedrive-folder-picker |
| ui-sekcja | SharedOffersOneDrive | apps/frontend/src/components/shared/SharedOffersOneDrive.jsx | @anchor shared-offers-onedrive |
| ui-funkcja | runSync (SharedOffersOneDrive) | apps/frontend/src/components/shared/SharedOffersOneDrive.jsx | @anchor shared-offers-sync-run |
| ui-funkcja | match (SharedOffersOneDrive) | apps/frontend/src/components/shared/SharedOffersOneDrive.jsx | @anchor shared-offers-match |
| ui-stan | docsKey (OffersTab) | apps/frontend/src/components/shared/OffersTab.jsx | @anchor offers-tab-docs-key |
| ui-funkcja | synchronizacja przy wejściu (OneDriveSyncBar) | apps/frontend/src/components/shared/OneDriveSyncBar.jsx | @anchor onedrive-sync-on-open |
| back-funkcja | onDocumentUploaded / uploadListeners | apps/backend/src/documents/documents.service.ts | @anchor document-uploaded-listeners |
| back-typ | DocumentUploadedEvent | apps/backend/src/documents/documents.service.ts | @anchor document-uploaded-event |
| back-stala | UPLOAD_CATEGORY_FOLDER | apps/backend/src/onedrive/order-folders.ts | @anchor upload-category-folder |
| ui-funkcja | loadOneDriveFolders | apps/frontend/src/utils/oneDriveFolders.js | @anchor load-onedrive-folders |
| ui-hook | useOneDriveFolders | apps/frontend/src/utils/oneDriveFolders.js | @anchor use-onedrive-folders |
| ui-funkcja | resolveOneDriveFolder | apps/frontend/src/utils/oneDriveFolders.js | @anchor resolve-onedrive-folder |

#### Frontend (`apps/frontend/src/utils/protokolOdbioruExport.js`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-funkcja | protokolOdbioruExport (moduł) | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-odbioru-export |
| ui-funkcja | fmtZlProtokol | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-fmt-zl |
| ui-funkcja | fmtDataProtokol | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-fmt-data |
| ui-funkcja | branchOfLeaf | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-branch-of |
| ui-funkcja | buildBranchIndex | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-branch-index |
| ui-funkcja | buildBranchOwners | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-branch-owners |
| ui-funkcja | ownersOfSelection | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-selected-owners |
| ui-funkcja | buildSekcjeIWartosci | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-build-sections |
| ui-funkcja | normalizujNip | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-norm-nip |
| ui-funkcja | firmaWlasciciela | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-firma-wlasciciela |
| ui-funkcja | osobaWlasciciela | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-osoba-wlasciciela |
| ui-funkcja | stronaZamawiajacego | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-strona-zamawiajacego |
| ui-funkcja | stronaWykonawcy | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-strona-wykonawcy |
| ui-funkcja | strona (komórka strony w PDF) | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-strony |
| ui-funkcja | domyslnyNumer | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-default-number |
| ui-funkcja | protokolFilename | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-filename |
| ui-funkcja | fetchDataUrl | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-fetch-data-url |
| ui-stala | PROTOKOL_CSS | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-css |
| ui-funkcja | lab (komórka etykiety) | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-lab-cell |
| ui-funkcja | buildProtokolBodyHtml | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-build-body-html |
| ui-funkcja | buildProtokolHtml | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-build-html |
| ui-funkcja | openProtokolPdf | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-open-pdf |
| ui-funkcja | makeProtokolDocx | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-make-docx |
| ui-funkcja | makeProtokolPdf | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-make-pdf |

#### Frontend (`apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx`)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-modal | ProtokolOdbioruModal | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-odbioru-modal |
| ui-stala | PAMIETANE (pola pamiętane w przeglądarce) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-remembered-fields |
| ui-stan | grupy (liście pogrupowane po gałęzi) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-modal-groups |
| ui-funkcja | autonumeracja protokołu | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-auto-number |
| ui-funkcja | autowykrywanie rodzaju odbioru | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-auto-odbior |
| ui-stan | wynik (wynik odbioru) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-wynik-odbioru |
| ui-stan | pelnaWartosc (kwota = 100% oferty) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pelna-wartosc |
| ui-funkcja | podpowiadanie przedstawiciela podwykonawcy | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-auto-podwykonawca |
| ui-formularz | pola podpisów (osoba + data na uczestnika) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-signature-fields |
| ui-stan | protokolOtwarty | apps/frontend/src/components/shared/RealizationTab.jsx | @anchor realization-protokol-open |


#### Rejestr odbiorów — `schema.prisma`

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| schema-pole | OrderRequirements.clientProjectManagerNip | apps/backend/prisma/schema.prisma | @anchor order-requirements-pm-nip |
| schema-model | AcceptanceProtocolRecord | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record |
| schema-pole | AcceptanceProtocolRecord.id | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-id |
| schema-pole | AcceptanceProtocolRecord.nodeId | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-node-id |
| schema-pole | AcceptanceProtocolRecord.numer | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-numer |
| schema-pole | AcceptanceProtocolRecord.data | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-data |
| schema-pole | AcceptanceProtocolRecord.odbior | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-odbior |
| schema-pole | AcceptanceProtocolRecord.authorId | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-author-id |
| schema-relacja | AcceptanceProtocolRecord.node | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-node |
| schema-relacja | AcceptanceProtocolRecord.author | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-author |
| schema-relacja | AcceptanceProtocolRecord.items | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-record-items |
| schema-model | AcceptanceProtocolItem | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item |
| schema-pole | AcceptanceProtocolItem.id | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-id |
| schema-pole | AcceptanceProtocolItem.protocolId | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-protocol-id |
| schema-pole | AcceptanceProtocolItem.wbsRootId | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-wbs-root-id |
| schema-pole | AcceptanceProtocolItem.nazwa | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-nazwa |
| schema-pole | AcceptanceProtocolItem.wartosc | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-wartosc |
| schema-pole | AcceptanceProtocolItem.pelny | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-pelny |
| schema-relacja | AcceptanceProtocolItem.protocol | apps/backend/prisma/schema.prisma | @anchor acceptance-protocol-item-protocol |
| schema-relacja | ProcessNode.acceptanceProtocols | apps/backend/prisma/schema.prisma | @anchor process-node-acceptance-protocols |

#### Rejestr odbiorów — backend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-dto | ZapisProtokoluDto | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-record-dto |
| back-dto | StatusOdbioruDto | apps/backend/src/acceptance-protocols/acceptance-protocol.dto.ts | @anchor acceptance-protocol-status-dto |
| back-funkcja | getStatus | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-status |
| back-funkcja | record | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-record |
| back-funkcja | list | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-list |
| back-funkcja | remove | apps/backend/src/acceptance-protocols/acceptance-protocols.service.ts | @anchor acceptance-protocols-remove |
| back-endpoint | GET /acceptance-protocols/:nodeId/status | apps/backend/src/acceptance-protocols/acceptance-protocols.controller.ts | @anchor acceptance-protocols-status-endpoint |
| back-endpoint | POST /acceptance-protocols/:nodeId/record | apps/backend/src/acceptance-protocols/acceptance-protocols.controller.ts | @anchor acceptance-protocols-record-endpoint |
| back-endpoint | GET /acceptance-protocols/:nodeId | apps/backend/src/acceptance-protocols/acceptance-protocols.controller.ts | @anchor acceptance-protocols-list-endpoint |
| back-endpoint | DELETE /acceptance-protocols/:nodeId/:protocolId | apps/backend/src/acceptance-protocols/acceptance-protocols.controller.ts | @anchor acceptance-protocols-remove-endpoint |

#### Rejestr odbiorów — frontend

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| ui-funkcja | fetchStatusOdbioru | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-fetch-status |
| ui-funkcja | protokolRootOf | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-wbs-root-of |
| ui-funkcja | pozostaloDoOdbioru | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-pozostalo |
| ui-funkcja | zapiszOdbior | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-zapisz-odbior |
| ui-funkcja | fetchProtokoly | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-fetch-protokoly |
| ui-funkcja | usunProtokol | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-usun |
| ui-funkcja | pozycjaZamknieta | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-zamknieta |
| ui-funkcja | budujRoznice | apps/frontend/src/utils/protokolOdbioruExport.js | @anchor protokol-buduj-roznice |
| ui-funkcja | uploadToOneDrive | apps/frontend/src/utils/exportMail.js | @anchor upload-to-onedrive |
| ui-stan | statusOdbioru | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-status-odbioru |
| ui-stan | kwotyReczne | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwoty-reczne |
| ui-stan | odblokowaneKwoty | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwota-odblokowana |
| ui-stan | domknieciaCzesciowe | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-domkniecie-czesciowe |
| ui-funkcja | pozostaloOf | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pozostalo-of |
| ui-funkcja | domknieteOf | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-domkniete-of |
| ui-funkcja | kwotaOdbioru | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwota-odbioru |
| ui-funkcja | pelnyOf | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pelny-of |
| ui-funkcja | pelnaKwotaOf | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pelna-kwota-of |
| ui-funkcja | kwotaZablokowanaOf | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwota-zablokowana-of |
| ui-funkcja | roznice (wobec oferty) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-adnotacja-roznic |
| ui-funkcja | adnotacjaRoznic | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-tekst-roznic |
| ui-stan | adnotacjaReczna | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-adnotacja-reczna |
| ui-funkcja | adnotacjaFinalna | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-adnotacja-finalna |
| ui-funkcja | poEksporcie | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-po-eksporcie |
| ui-stan | wystawione (lista protokołów) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-wystawione |
| ui-funkcja | odswiezRejestr | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-odswiez-rejestr |
| ui-funkcja | naOneDrive | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-na-onedrive |
| ui-funkcja | wycofaj | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-wycofaj |
| ui-sekcja | lista wystawionych protokołów | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-lista-wystawionych |
| ui-funkcja | resetFormularza | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-reset-formularza |
| ui-funkcja | podsumowanie (bilans odbiorów) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-podsumowanie |
| ui-sekcja | pasek podsumowania kwotowego | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pasek-podsumowania |
| ui-modal | potwierdzenie wycofania protokołu | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-wycofaj-potwierdzenie |
| ui-wiersz | pozycja domknięta (przekreślona) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pozycja-domknieta |
| ui-funkcja | nadwyzkaOdbioru | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-nadwyzka |
| ui-input | kwota odbioru pozycji | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwota-input |
| ui-input | kwota zablokowana zamknięciem pozycji | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kwota-zablokowana |
| ui-przycisk | blokada kwoty (Odblokuj / Zablokuj pozycję) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-blokada-kwoty |
| ui-przycisk | domknij mimo niższej kwoty | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-domknij-nizsza |
| ui-wiersz | różnica kwoty wobec oferty | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-roznica-kwoty |
| ui-sekcja | DpPortal (portal kalendarza protokołu) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-dp-portal |
| ui-funkcja | parsujDate | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-parsuj-date |
| ui-input | PoleDaty (kalendarz dd.mm.rrrr) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pole-daty |
| ui-funkcja | emailWlasciciela | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-email-wlasciciela |
| ui-stan | profil (zalogowany do podpisu maila) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-profil |
| ui-stan | kontakty (książka adresowa zamówienia) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-kontakty |
| ui-funkcja | pobranie profilu i kontaktów do maila | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-pobierz-mail-dane |
| ui-funkcja | domyslniOdbiorcy | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-mail-domyslni |
| ui-stan | dakOdbiorcy (DW: dział DAK) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-dak-odbiorcy |
| ui-stan | firmaNasza / kontaktyZamowienia / dostawcy | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-strony-danych |
| ui-stala | DAK_SPOLKA (spółka DAK-a do DW) | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-dak-spolka |
| ui-funkcja | domyslnaTresc | apps/frontend/src/components/shared/wbs/ProtokolOdbioruModal.jsx | @anchor protokol-mail-tresc |

### Moduł AI — synchronizacja bazy do Qdrant (czat)

| Tag | Nazwa | Plik | Anchor |
|-----|-------|------|--------|
| back-funkcja | ensureDailyDbSync | apps/backend/src/ai/vector.service.ts | @anchor ensure-daily-db-sync |
| schema-pole | Supplier.shortCode | apps/backend/prisma/schema.prisma | @anchor supplier-short-code |
| schema-pole | Supplier.logoPath | apps/backend/prisma/schema.prisma | @anchor supplier-logo-path |
| schema-pole | WbsNode.showInScope | apps/backend/prisma/schema.prisma | @anchor wbs-node-show-in-scope |
| schema-relacja | ProcessNode.scopeDocument | apps/backend/prisma/schema.prisma | @anchor process-node-scope-document |
| schema-model | ScopeDocument | apps/backend/prisma/schema.prisma | @anchor scope-document |
| schema-pole | ScopeDocument.nodeId | apps/backend/prisma/schema.prisma | @anchor scope-document-node-id |
| schema-pole | ScopeDocument.versionId | apps/backend/prisma/schema.prisma | @anchor scope-document-version-id |
| schema-pole | ScopeDocument.offerNumber | apps/backend/prisma/schema.prisma | @anchor scope-document-offer-number |
| schema-pole | ScopeDocument.revision | apps/backend/prisma/schema.prisma | @anchor scope-document-revision |
| schema-pole | ScopeDocument.validityDays | apps/backend/prisma/schema.prisma | @anchor scope-document-validity-days |
| schema-pole | ScopeDocument.warrantyMonths | apps/backend/prisma/schema.prisma | @anchor scope-document-warranty-months |
| schema-pole | ScopeDocument.workDuration | apps/backend/prisma/schema.prisma | @anchor scope-document-work-duration |
| schema-json | ScopeDocument.layout | apps/backend/prisma/schema.prisma | @anchor scope-document-layout |
| schema-pole | ScopeDocument.layoutConfirmed | apps/backend/prisma/schema.prisma | @anchor scope-document-layout-confirmed |
| schema-json | ScopeDocument.sections | apps/backend/prisma/schema.prisma | @anchor scope-document-sections |
| schema-pole | ScopeDocument.documentId | apps/backend/prisma/schema.prisma | @anchor scope-document-document-id |
| schema-model | OfferNumberCounter | apps/backend/prisma/schema.prisma | @anchor offer-number-counter |
| schema-pole | OfferNumberCounter.year | apps/backend/prisma/schema.prisma | @anchor offer-number-counter-year |
| schema-pole | OfferNumberCounter.lastNumber | apps/backend/prisma/schema.prisma | @anchor offer-number-counter-last-number |
| back-funkcja | scopeMdToHtml | apps/backend/src/scope-documents/scope-document-pdf.ts | @anchor scope-md-to-html |
| back-typ | ScopeDocumentModel | apps/backend/src/scope-documents/scope-document-pdf.ts | @anchor scope-document-model-type |
| back-funkcja | buildScopeDocumentHtml | apps/backend/src/scope-documents/scope-document-pdf.ts | @anchor build-scope-document-html |
| back-typ | ScopeLayout | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor scope-layout-type |
| back-funkcja | deriveShortCode | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor derive-short-code |
| back-serwis | ScopeDocumentsService | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor scope-documents-service |
| back-funkcja | defaultWorkDuration | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor scope-default-work-duration |
| back-funkcja | buildModel | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor build-scope-model |
| back-funkcja | ScopeDocumentsService.get | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor get-scope-document |
| back-funkcja | ScopeDocumentsService.update | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor update-scope-document |
| back-funkcja | detectLayout | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor detect-scope-layout |
| back-funkcja | generateSections | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor generate-scope-sections |
| back-funkcja | suggestScopeItems | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor suggest-scope-items |
| back-funkcja | assignOfferNumber | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor assign-offer-number |
| back-funkcja | renderHtml | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor render-scope-html |
| back-funkcja | savePdf | apps/backend/src/scope-documents/scope-documents.service.ts | @anchor save-scope-pdf |
| back-controller | ScopeDocumentsController | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-controller |
| back-endpoint | GET /scope-documents/:nodeId | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-get-endpoint |
| back-endpoint | PATCH /scope-documents/:nodeId | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-patch-endpoint |
| back-endpoint | POST /scope-documents/:nodeId/detect-layout | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-detect-layout-endpoint |
| back-endpoint | POST /scope-documents/:nodeId/generate | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-generate-endpoint |
| back-endpoint | POST /scope-documents/:nodeId/suggest-items | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-suggest-items-endpoint |
| back-endpoint | GET /scope-documents/:nodeId/preview | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-preview-endpoint |
| back-endpoint | POST /scope-documents/:nodeId/pdf | apps/backend/src/scope-documents/scope-documents.controller.ts | @anchor scope-documents-pdf-endpoint |
| back-modul | ScopeDocumentsModule | apps/backend/src/scope-documents/scope-documents.module.ts | @anchor scope-documents-module |
| back-funkcja | SuppliersService.setLogo | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-set-logo |
| back-funkcja | SuppliersService.logoFile | apps/backend/src/suppliers/suppliers.service.ts | @anchor suppliers-logo-file |
| back-endpoint | POST /suppliers/:id/logo | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-logo-upload-endpoint |
| back-endpoint | GET /suppliers/:id/logo | apps/backend/src/suppliers/suppliers.controller.ts | @anchor suppliers-logo-get-endpoint |
| ui-funkcja | scopeApi | apps/frontend/src/components/shared/wbs/ScopeDocumentModal.jsx | @anchor scope-api |
| ui-modal | ScopeDocumentModal | apps/frontend/src/components/shared/wbs/ScopeDocumentModal.jsx | @anchor scope-document-modal |
| ui-stan | scopeDocOpen | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor scope-document-open |
| ui-przycisk | Opis zakresu prac | apps/frontend/src/components/shared/wbs/UnifiedWbsPanel.jsx | @anchor scope-document-button |
| ui-funkcja | copyCommentToStrategy / copyStrategyToComment | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor copy-comment-strategy |
| ui-stan | pdfAccess | apps/frontend/src/components/shared/wbs/ScopeDocumentModal.jsx | @anchor scope-pdf-access |
| ui-modal | PdfAccessModal | apps/frontend/src/components/shared/wbs/ScopeDocumentModal.jsx | @anchor scope-pdf-access-modal |
| ui-funkcja | addMonthsIso() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor add-months-iso |
| back-funkcja | addMonthsUtc() | apps/backend/src/trainings/trainings.service.ts | @anchor add-months-utc |
| ui-modal | AssignTrainingModal | apps/frontend/src/components/shared/trainings/AssignTrainingModal.jsx | @anchor assign-training-modal |
| back-stala | EXEC_LEAF_TYPES_BACKEND | apps/backend/src/common/order-closure.util.ts | @anchor exec-leaf-types-backend |
| ui-funkcja | exportTrainingsExcel() | apps/frontend/src/utils/trainingsExcel.js | @anchor export-trainings-excel |
| ui-funkcja | load() | apps/frontend/src/TrainingsPage.jsx | @anchor fetch-trainings-overview |
| ui-funkcja | fuzzyMatch() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor fuzzy-match |
| ui-funkcja | fuzzyOrders() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor fuzzy-orders |
| ui-funkcja | Highlight | apps/frontend/src/components/shared/trainings/TrainingsUi.jsx | @anchor highlight-hits |
| ui-funkcja | brakujace() | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor missing-trainings-for-order |
| ui-widok | mobileView 'trainings' | apps/frontend/src/App.jsx | @anchor mobile-view-trainings |
| ui-widok | mobileView 'chat' | apps/frontend/src/App.jsx | @anchor mobile-view-chat |
| schema-pole | SystemNotificationSettings.trainingAlertHour | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alert-hour |
| schema-pole | SystemNotificationSettings.trainingAlertIncludeMissing | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alert-include-missing |
| schema-pole | SystemNotificationSettings.trainingAlertMode | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alert-mode |
| schema-pole | SystemNotificationSettings.trainingAlertStages | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alert-stages |
| schema-pole | SystemNotificationSettings.trainingAlertWarnDays | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alert-warn-days |
| schema-pole | SystemNotificationSettings.trainingAlertsEnabled | apps/backend/prisma/schema.prisma | @anchor notif-settings-training-alerts-enabled |
| ui-karta | OrderChip | apps/frontend/src/components/shared/trainings/TrainingsUi.jsx | @anchor order-chip |
| back-stala | CLOSED_EXEC_CODES / NEUTRAL_EXEC_CODES | apps/backend/src/common/order-closure.util.ts | @anchor order-closure-codes |
| back-funkcja | orderClosureState() | apps/backend/src/common/order-closure.util.ts | @anchor order-closure-state |
| ui-stala | ORDER_STAGE_LABEL | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor order-stage-labels |
| ui-dropdown | OrdersMultiSelect | apps/frontend/src/components/shared/trainings/OrdersMultiSelect.jsx | @anchor orders-multi-select |
| back-funkcja | parseIsoDay() | apps/backend/src/trainings/trainings.service.ts | @anchor parse-iso-day |
| schema-relacja | ProcessNode.requiredTrainings | apps/backend/prisma/schema.prisma | @anchor process-node-required-trainings |
| ui-widok | Route /szkolenia | apps/frontend/src/App.jsx | @anchor route-szkolenia |
| ui-przycisk | Szkolenia (pozycja szuflady Użytkownicy) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-szkolenia-button |
| ui-panel | szuflada Użytkownicy (Lista użytkowników + Szkolenia) | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-users-drawer |
| ui-stan | usersDrawerOpen | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-users-drawer-open |
| ui-input | filter — pole „Szukaj...” w lewym panelu, przypięte do góry (sticky), Esc/✕ czyści | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-filtr |
| ui-funkcja | filtrWbs — filtr panelu szuka też w gałęziach i pozycjach WBS aktywnego zamówienia | apps/frontend/src/components/Layout/DynamicSidebar.jsx | @anchor sidebar-filtr-liscie |
| back-funkcja | bucketOf() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-bucket |
| back-funkcja | computeAlerts() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-compute |
| back-typ | TrainingAlertItem | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-item |
| schema-model | TrainingAlertLog | apps/backend/prisma/schema.prisma | @anchor training-alert-log |
| schema-pole | TrainingAlertLog.key | apps/backend/prisma/schema.prisma | @anchor training-alert-log-key |
| back-funkcja | buildMail() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-mail |
| back-stala | TRAINING_ALERT_MODES | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-modes |
| back-funkcja | preview() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-preview |
| back-funkcja | recipients() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-recipients |
| schema-model | TrainingAlertRun | apps/backend/prisma/schema.prisma | @anchor training-alert-run |
| schema-pole | TrainingAlertRun.error | apps/backend/prisma/schema.prisma | @anchor training-alert-run-error |
| schema-pole | TrainingAlertRun.items | apps/backend/prisma/schema.prisma | @anchor training-alert-run-items |
| schema-pole | TrainingAlertRun.ranAt | apps/backend/prisma/schema.prisma | @anchor training-alert-run-ran-at |
| schema-pole | TrainingAlertRun.recipients | apps/backend/prisma/schema.prisma | @anchor training-alert-run-recipients |
| back-funkcja | run() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-run-send |
| schema-pole | TrainingAlertRun.status | apps/backend/prisma/schema.prisma | @anchor training-alert-run-status |
| back-funkcja | runs() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-runs |
| back-funkcja | sendTest() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-send-test |
| back-funkcja | getSettings() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-settings-get |
| back-funkcja | updateSettings() | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-settings-update |
| back-stala | TRAINING_ALERT_STAGES | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alert-stages-all |
| back-env | TRAINING_ALERTS_CRON | apps/backend/src/trainings/training-alerts-cron.service.ts | @anchor training-alerts-cron-env |
| back-funkcja | TrainingAlertsCronService.tick() | apps/backend/src/trainings/training-alerts-cron.service.ts | @anchor training-alerts-cron-run |
| back-serwis | TrainingAlertsCronService | apps/backend/src/trainings/training-alerts-cron.service.ts | @anchor training-alerts-cron-service |
| back-serwis | TrainingAlertsService | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-alerts-service |
| ui-zakladka | TrainingAlertsTab | apps/frontend/src/components/shared/trainings/TrainingAlertsTab.jsx | @anchor training-alerts-tab |
| ui-stan | podglad — czyj mail w podglądzie: 'admin' albo id pracownika | apps/frontend/src/components/shared/trainings/TrainingAlertsTab.jsx | @anchor training-alerts-preview-target |
| back-typ | TrainingUserMail — osobisty mail pracownika o jego zaświadczeniach | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-user-mail |
| back-funkcja | buildUserMails() — jeden mail na pracownika z wygasającymi/wygasłymi zaświadczeniami | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-user-mails |
| back-stala | TRAINING_NOTIFICATION_TYPE — `TRAINING_EXPIRY`, typ powiadomienia w dzwonku | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-notification-type |
| back-funkcja | peopleOf() — osoby zamówienia = aktywni członkowie zespołu zamówienia | apps/backend/src/trainings/training-alerts.service.ts | @anchor training-order-people |
| ui-funkcja | trainingStatus() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor training-status |
| ui-stala | STATUS_STYLE | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor training-status-style |
| schema-model | TrainingType | apps/backend/prisma/schema.prisma | @anchor training-type |
| schema-pole | TrainingType.code | apps/backend/prisma/schema.prisma | @anchor training-type-code |
| schema-pole | TrainingType.description | apps/backend/prisma/schema.prisma | @anchor training-type-description |
| back-dto | TrainingTypeDto | apps/backend/src/trainings/trainings.service.ts | @anchor training-type-dto |
| ui-modal | TrainingTypeModal | apps/frontend/src/components/shared/trainings/TrainingTypeModal.jsx | @anchor training-type-modal |
| schema-pole | TrainingType.name | apps/backend/prisma/schema.prisma | @anchor training-type-name |
| schema-model | TrainingTypeOrder | apps/backend/prisma/schema.prisma | @anchor training-type-order |
| schema-relacja | TrainingType.orders | apps/backend/prisma/schema.prisma | @anchor training-type-orders |
| schema-relacja | TrainingType.userTrainings | apps/backend/prisma/schema.prisma | @anchor training-type-user-trainings |
| schema-pole | TrainingType.validityMonths | apps/backend/prisma/schema.prisma | @anchor training-type-validity-months |
| ui-zakladka | TrainingTypesTab | apps/frontend/src/components/shared/trainings/TrainingTypesTab.jsx | @anchor training-types-tab |
| back-endpoint | GET/PATCH /trainings/alerts/settings, GET alerts/preview, GET alerts/runs, POST alerts/send-test, POST alerts/run | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-alerts-endpoints |
| ui-funkcja | trainingsApi() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor trainings-api |
| ui-modal | Confirm | apps/frontend/src/components/shared/trainings/TrainingsUi.jsx | @anchor trainings-confirm |
| back-controller | TrainingsController | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-controller |
| back-funkcja | createType() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-create-type |
| back-funkcja | deleteType() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-delete-type |
| back-funkcja | deleteUserTraining() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-delete-user-training |
| ui-stala | XL_KOLOR | apps/frontend/src/utils/trainingsExcel.js | @anchor trainings-excel-colors |
| ui-stan | ostatnioZamkniety | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-last-closed-select |
| ui-zakladka | TrainingsMatrixTab | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-matrix-tab |
| ui-tabela | TrainingsTableView | apps/frontend/src/components/shared/trainings/TrainingsTableView.jsx | @anchor trainings-table-view |
| ui-modal | TrainingCellEditor (popover edycji inline szkolenia pracownika) | apps/frontend/src/components/shared/trainings/TrainingCellEditor.jsx | @anchor training-cell-editor |
| ui-stan | edycja | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-cell-edit |
| ui-funkcja | otworzEdycje() | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor open-training-cell-edit |
| ui-funkcja | trainingsOrderUrl() / orderIdsFromUrl() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor trainings-order-url |
| ui-funkcja | isAdminToken() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor trainings-is-admin |
| ui-przycisk | Szkolenia (link z Informacji o zamówieniu) | apps/frontend/src/components/shared/RequirementsTab.jsx | @anchor order-trainings-link |
| back-dto | users[].teamOrderIds (GET /trainings/overview) | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-team-order-ids |
| ui-sekcja | plakietka „zespół zamówienia” w macierzy Szkoleń | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-team-badge |
| ui-stan | widok | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-view-mode |
| ui-stan | zamIds | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-order-filter |
| ui-modal | Modal | apps/frontend/src/components/shared/trainings/TrainingsUi.jsx | @anchor trainings-modal |
| back-modul | TrainingsModule | apps/backend/src/trainings/trainings.module.ts | @anchor trainings-module |
| back-funkcja | orderClosureMap() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-order-closure-map |
| back-funkcja | overview() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-overview |
| back-endpoint | GET /trainings/overview | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-overview-endpoint |
| ui-widok | TrainingsPage | apps/frontend/src/TrainingsPage.jsx | @anchor trainings-page |
| ui-stan | backOrderId (zamówienie, z którego otwarto Szkolenia) | apps/frontend/src/TrainingsPage.jsx | @anchor trainings-back-order-id |
| ui-przycisk | Wróć do zamówienia (powrót do drzewa) | apps/frontend/src/TrainingsPage.jsx | @anchor trainings-back-to-tree |
| ui-hook | useFindInTab (wyszukiwarka nagłówka jako „znajdź na stronie”) | apps/frontend/src/hooks/useFindInTab.js | @anchor use-find-in-tab |
| ui-stan | findInTab (Informacje o zamówieniu / lokalizacji — tryb „znajdź na stronie”) | apps/frontend/src/DashboardPage.jsx | @anchor find-in-tab-mode |
| ui-stala | ::highlight(tab-find) / [data-tab-find] (podświetlenie trafień) | apps/frontend/src/index.css | @anchor tab-find-highlight |
| ui-stan | tasksCalendarOpen (kalendarz zadań z nagłówka) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-tasks-calendar-open |
| ui-modal | Kalendarz zadań (TasksCalendarSection po kliknięciu w datę) | apps/frontend/src/DashboardPage.jsx | @anchor dashboard-tasks-calendar-modal |
| ui-funkcja | formatTaskDates (Od–Do zadania na liście Moje zadania) | apps/frontend/src/components/shared/MyTasksModal.jsx | @anchor my-tasks-date-range |
| back-serwis | TrainingsService | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-service |
| ui-stala | TRAINING_TABS | apps/frontend/src/TrainingsPage.jsx | @anchor trainings-tab-meta |
| ui-sekcja | pasek zakładek Szkoleń | apps/frontend/src/TrainingsPage.jsx | @anchor trainings-tab-selector |
| ui-funkcja | todayIso() | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor trainings-today |
| back-endpoint | POST/PATCH/DELETE /trainings/types | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-types-endpoints |
| ui-stala | BTN / BTN_PRIMARY / INPUT / LABEL | apps/frontend/src/components/shared/trainings/TrainingsUi.jsx | @anchor trainings-ui-classes |
| back-funkcja | updateType() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-update-type |
| back-funkcja | upsertUserTraining() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-upsert-user-training |
| back-endpoint | PUT /trainings/user-trainings, DELETE /trainings/user-trainings/:id | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-user-trainings-endpoints |
| ui-funkcja | visibleRows() | apps/frontend/src/components/shared/trainings/TrainingsMatrixTab.jsx | @anchor trainings-visible-rows |
| ui-stala | WARN_DAYS | apps/frontend/src/components/shared/trainings/trainingsShared.js | @anchor trainings-warn-days |
| schema-model | UserTraining | apps/backend/prisma/schema.prisma | @anchor user-training |
| schema-pole | UserTraining.certificateNo | apps/backend/prisma/schema.prisma | @anchor user-training-certificate-no |
| schema-pole | UserTraining.completedAt | apps/backend/prisma/schema.prisma | @anchor user-training-completed-at |
| back-dto | UserTrainingDto | apps/backend/src/trainings/trainings.service.ts | @anchor user-training-dto |
| schema-pole | UserTraining.validUntil | apps/backend/prisma/schema.prisma | @anchor user-training-valid-until |
| schema-relacja | User.trainings | apps/backend/prisma/schema.prisma | @anchor user-trainings |
| back-funkcja | warsawNow() | apps/backend/src/trainings/training-alerts.service.ts | @anchor warsaw-today |
| ui-funkcja | CheckList (lista z wyszukiwaniem fuzzy i checkboxami) | apps/frontend/src/components/shared/trainings/AssignTrainingModal.jsx | @anchor assign-check-list |
| back-dto | BulkUserTrainingDto | apps/backend/src/trainings/trainings.service.ts | @anchor bulk-user-training-dto |
| back-endpoint | PUT /trainings/user-trainings/bulk | apps/backend/src/trainings/trainings.controller.ts | @anchor trainings-bulk-endpoint |
| back-funkcja | bulkUpsertUserTrainings() | apps/backend/src/trainings/trainings.service.ts | @anchor trainings-bulk-user-trainings |
| schema-model | MailDomain | apps/backend/prisma/schema.prisma | @anchor mail-domain |
| schema-pole | MailDomain.id | apps/backend/prisma/schema.prisma | @anchor mail-domain-id |
| schema-pole | MailDomain.domain | apps/backend/prisma/schema.prisma | @anchor mail-domain-domain |
| schema-pole | MailDomain.label | apps/backend/prisma/schema.prisma | @anchor mail-domain-label |
| schema-pole | MailDomain.smtpHost | apps/backend/prisma/schema.prisma | @anchor mail-domain-smtp-host |
| schema-pole | MailDomain.smtpPort | apps/backend/prisma/schema.prisma | @anchor mail-domain-smtp-port |
| schema-pole | MailDomain.smtpSecure | apps/backend/prisma/schema.prisma | @anchor mail-domain-smtp-secure |
| schema-pole | MailDomain.imapHost | apps/backend/prisma/schema.prisma | @anchor mail-domain-imap-host |
| schema-pole | MailDomain.imapPort | apps/backend/prisma/schema.prisma | @anchor mail-domain-imap-port |
| schema-pole | MailDomain.imapSecure | apps/backend/prisma/schema.prisma | @anchor mail-domain-imap-secure |
| schema-pole | MailDomain.isActive | apps/backend/prisma/schema.prisma | @anchor mail-domain-is-active |
| schema-relacja | MailDomain.mailboxes | apps/backend/prisma/schema.prisma | @anchor mail-domain-mailboxes |
| schema-relacja | MailDomain.orderRequirements | apps/backend/prisma/schema.prisma | @anchor mail-domain-order-requirements |
| schema-model | UserMailbox | apps/backend/prisma/schema.prisma | @anchor user-mailbox |
| schema-pole | UserMailbox.id | apps/backend/prisma/schema.prisma | @anchor user-mailbox-id |
| schema-pole | UserMailbox.userId | apps/backend/prisma/schema.prisma | @anchor user-mailbox-user-id |
| schema-pole | UserMailbox.domainId | apps/backend/prisma/schema.prisma | @anchor user-mailbox-domain-id |
| schema-pole | UserMailbox.email | apps/backend/prisma/schema.prisma | @anchor user-mailbox-email |
| schema-pole | UserMailbox.displayName | apps/backend/prisma/schema.prisma | @anchor user-mailbox-display-name |
| schema-pole | UserMailbox.username | apps/backend/prisma/schema.prisma | @anchor user-mailbox-username |
| schema-pole | UserMailbox.password | apps/backend/prisma/schema.prisma | @anchor user-mailbox-password |
| schema-pole | UserMailbox.signatureHtml | apps/backend/prisma/schema.prisma | @anchor user-mailbox-signature-html |
| schema-pole | UserMailbox.sentFolder | apps/backend/prisma/schema.prisma | @anchor user-mailbox-sent-folder |
| schema-pole | UserMailbox.verifiedAt | apps/backend/prisma/schema.prisma | @anchor user-mailbox-verified-at |
| schema-pole | UserMailbox.lastError | apps/backend/prisma/schema.prisma | @anchor user-mailbox-last-error |
| schema-pole | UserMailbox.imapLastUid | apps/backend/prisma/schema.prisma | @anchor user-mailbox-imap-last-uid |
| schema-pole | UserMailbox.imapUidValidity | apps/backend/prisma/schema.prisma | @anchor user-mailbox-imap-uid-validity |
| schema-relacja | User.mailboxes | apps/backend/prisma/schema.prisma | @anchor user-mailboxes |
| schema-pole | OrderRequirements.mailDomainId | apps/backend/prisma/schema.prisma | @anchor order-requirements-mail-domain-id |
| schema-relacja | OrderRequirements.mailDomain | apps/backend/prisma/schema.prisma | @anchor order-requirements-mail-domain |
| back-stala | secretKey | apps/backend/src/common/secret-crypto.util.ts | @anchor secret-crypto-key |
| back-funkcja | encryptSecret | apps/backend/src/common/secret-crypto.util.ts | @anchor encrypt-secret |
| back-funkcja | decryptSecret | apps/backend/src/common/secret-crypto.util.ts | @anchor decrypt-secret |
| back-funkcja | normalizeMailDomain | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor normalize-mail-domain |
| back-funkcja | cleanMailSignature | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor clean-mail-signature |
| back-serwis | MailboxesService | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-service |
| back-funkcja | MailboxesService.listDomains | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-list-domains |
| back-funkcja | MailboxesService.createDomain | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-create-domain |
| back-funkcja | MailboxesService.updateDomain | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-update-domain |
| back-funkcja | MailboxesService.deleteDomain | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-delete-domain |
| back-funkcja | MailboxesService.listMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-list-mine |
| back-funkcja | MailboxesService.createMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-create-mine |
| back-funkcja | MailboxesService.updateMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-update-mine |
| back-funkcja | MailboxesService.deleteMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-delete-mine |
| back-funkcja | MailboxesService.testMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-test-mine |
| back-funkcja | MailboxesService.sendTestMine | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-send-test-mine |
| back-controller | MailDomainsController | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor mail-domains-controller |
| back-endpoint | GET /mail-domains | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor get-mail-domains |
| back-endpoint | POST /mail-domains | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor post-mail-domains |
| back-endpoint | PATCH /mail-domains/:id | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor patch-mail-domain |
| back-endpoint | DELETE /mail-domains/:id | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor delete-mail-domain |
| back-controller | MailboxesController | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor mailboxes-controller |
| back-endpoint | GET /mailboxes/me | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor get-my-mailboxes |
| back-endpoint | POST /mailboxes/me | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor post-my-mailbox |
| back-endpoint | PATCH /mailboxes/me/:id | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor patch-my-mailbox |
| back-endpoint | DELETE /mailboxes/me/:id | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor delete-my-mailbox |
| back-endpoint | POST /mailboxes/me/:id/test | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor post-my-mailbox-test |
| back-endpoint | POST /mailboxes/me/:id/send-test | apps/backend/src/mailboxes/mailboxes.controller.ts | @anchor post-my-mailbox-send-test |
| back-modul | MailboxesModule | apps/backend/src/mailboxes/mailboxes.module.ts | @anchor mailboxes-module |
| ui-sekcja | MailDomainsPanel | apps/frontend/src/components/shared/MailDomainsPanel.jsx | @anchor mail-domains-panel |
| ui-funkcja | MailDomainsPanel.save | apps/frontend/src/components/shared/MailDomainsPanel.jsx | @anchor mail-domains-save |
| ui-panel | MyMailboxesPanel | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor my-mailboxes-panel |
| ui-funkcja | MyMailboxesPanel.test | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor my-mailboxes-test |
| ui-funkcja | MyMailboxesPanel.sendTest | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor my-mailboxes-send-test |
| ui-funkcja | MyMailboxesPanel.save | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor my-mailboxes-save |
| ui-funkcja | imageFileToDataUrl | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor image-file-to-data-url |
| ui-sekcja | SignatureEditor | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor signature-editor |
| ui-funkcja | SignatureEditor.setWidth | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor signature-set-image-width |
| ui-funkcja | cleanPastedHtml | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor clean-pasted-html |
| ui-przycisk | SignatureEditor „Zbij odstępy” (compactParagraphs) | apps/frontend/src/components/shared/MyMailboxesPanel.jsx | @anchor signature-compact-paragraphs |
| schema-model | QaMail | apps/backend/prisma/schema.prisma | @anchor qa-mail |
| schema-pole | QaMail.key | apps/backend/prisma/schema.prisma | @anchor qa-mail-key |
| schema-pole | QaMail.messageId | apps/backend/prisma/schema.prisma | @anchor qa-mail-message-id |
| schema-pole | QaMail.sentById | apps/backend/prisma/schema.prisma | @anchor qa-mail-sent-by-id |
| schema-pole | QaMail.toEmails | apps/backend/prisma/schema.prisma | @anchor qa-mail-to-emails |
| schema-json | QaMail.items | apps/backend/prisma/schema.prisma | @anchor qa-mail-items |
| schema-pole | QaMail.sentCopyError | apps/backend/prisma/schema.prisma | @anchor qa-mail-sent-copy-error |
| schema-relacja | QaMail.replies | apps/backend/prisma/schema.prisma | @anchor qa-mail-replies |
| schema-model | QaMailReply | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply |
| schema-pole | QaMailReply.processNodeId | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-process-node-id |
| schema-pole | QaMailReply.messageId | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-message-id |
| schema-pole | QaMailReply.matchedBy | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-matched-by |
| schema-pole | QaMailReply.text | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-text |
| schema-json | QaMailReply.proposals | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-proposals |
| schema-pole | QaMailReply.aiError | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-ai-error |
| schema-pole | QaMailReply.status | apps/backend/prisma/schema.prisma | @anchor qa-mail-reply-status |
| schema-relacja | ProcessNode.qaMails | apps/backend/prisma/schema.prisma | @anchor process-node-qa-mails |
| schema-relacja | UserMailbox.qaMails | apps/backend/prisma/schema.prisma | @anchor user-mailbox-qa-mails |
| back-funkcja | MailboxesService.senderFor | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-sender-for |
| back-funkcja | MailboxesService.orderInfo | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-order-info |
| back-funkcja | MailboxesService.orderSender | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-order-sender |
| back-funkcja | MailboxesService.sendFromMailbox | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-send-from-mailbox |
| back-funkcja | MailboxesService.senderName | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-sender-name |
| back-funkcja | MailboxesService.smtpTransport | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-smtp-transport |
| back-funkcja | MailboxesService.appendToSent | apps/backend/src/mailboxes/mailboxes.service.ts | @anchor mailboxes-append-to-sent |
| back-modul | QaMailModule | apps/backend/src/qa-mail/qa-mail.module.ts | @anchor qa-mail-module |
| back-serwis | QaMailService | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor qa-mail-service |
| back-stala | QA_MAIL_TEXTS | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor qa-mail-texts |
| back-funkcja | QaMailService.context | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor qa-mail-context |
| back-funkcja | QaMailService.send | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor qa-mail-send |
| back-funkcja | normalizeMailList | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor normalize-mail-list |
| back-funkcja | newQaMailKey | apps/backend/src/qa-mail/qa-mail.service.ts | @anchor new-qa-mail-key |
| back-controller | QaMailController | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor qa-mail-controller |
| back-endpoint | GET /qa-mail/order/:processNodeId | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor get-qa-mail-context |
| back-endpoint | POST /qa-mail/send | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor post-qa-mail-send |
| back-endpoint | GET /qa-mail/replies/:processNodeId | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor get-qa-mail-replies |
| back-endpoint | POST /qa-mail/replies/check | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor post-qa-mail-replies-check |
| back-endpoint | POST /qa-mail/replies/:id/analyze | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor post-qa-mail-reply-analyze |
| back-endpoint | POST /qa-mail/replies/:id/resolve | apps/backend/src/qa-mail/qa-mail.controller.ts | @anchor post-qa-mail-reply-resolve |
| back-stala | KEY_RE | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-reply-key-re |
| back-serwis | QaMailRepliesService | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-service |
| back-funkcja | QaMailRepliesService.pollActive | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-poll-active |
| back-funkcja | QaMailRepliesService.checkOrder | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-check-order |
| back-funkcja | QaMailRepliesService.pollMailbox | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-poll-mailbox |
| back-funkcja | QaMailRepliesService.analyze | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-analyze |
| back-funkcja | QaMailRepliesService.autoApply | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-auto-apply |
| back-funkcja | QaMailRepliesService.recomposeBranchFor | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-recompose-branch |
| back-funkcja | QaMailRepliesService.list | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-list |
| back-funkcja | QaMailRepliesService.resolve | apps/backend/src/qa-mail/qa-mail-replies.service.ts | @anchor qa-mail-replies-resolve |
| back-serwis | QaMailRepliesCronService | apps/backend/src/qa-mail/qa-mail-replies-cron.service.ts | @anchor qa-mail-replies-cron-service |
| back-funkcja | QaMailRepliesCronService.tick | apps/backend/src/qa-mail/qa-mail-replies-cron.service.ts | @anchor qa-mail-replies-cron-run |
| schema-model | WatekMail | apps/backend/prisma/schema.prisma | @anchor watek-mail |
| schema-pole | WatekMail.key | apps/backend/prisma/schema.prisma | @anchor watek-mail-key |
| schema-pole | WatekMail.messageId | apps/backend/prisma/schema.prisma | @anchor watek-mail-message-id |
| schema-pole | WatekMail.wbsNodeId | apps/backend/prisma/schema.prisma | @anchor watek-mail-wbs-node-id |
| schema-pole | WatekMail.toEmails | apps/backend/prisma/schema.prisma | @anchor watek-mail-to-emails |
| schema-pole | WatekMail.body | apps/backend/prisma/schema.prisma | @anchor watek-mail-body |
| schema-pole | WatekMail.commentId | apps/backend/prisma/schema.prisma | @anchor watek-mail-comment-id |
| schema-pole | WatekMail.inReplyTo | apps/backend/prisma/schema.prisma | @anchor watek-mail-in-reply-to |
| schema-model | WatekMailReply | apps/backend/prisma/schema.prisma | @anchor watek-mail-reply |
| schema-pole | WatekMailReply.messageId | apps/backend/prisma/schema.prisma | @anchor watek-mail-reply-message-id |
| schema-pole | WatekMailReply.text | apps/backend/prisma/schema.prisma | @anchor watek-mail-reply-text |
| schema-pole | WatekMailReply.commentId | apps/backend/prisma/schema.prisma | @anchor watek-mail-reply-comment-id |
| schema-relacja | ProcessNode.watekMails | apps/backend/prisma/schema.prisma | @anchor process-node-watek-mails |
| schema-relacja | UserMailbox.watekMails | apps/backend/prisma/schema.prisma | @anchor user-mailbox-watek-mails |
| schema-pole | UserMailbox.watekImapLastUid | apps/backend/prisma/schema.prisma | @anchor user-mailbox-watek-imap-last-uid |
| schema-pole | UserMailbox.watekImapUidValidity | apps/backend/prisma/schema.prisma | @anchor user-mailbox-watek-imap-uid-validity |
| back-modul | WatekMailModule | apps/backend/src/watek-mail/watek-mail.module.ts | @anchor watek-mail-module |
| back-controller | WatekMailController | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor watek-mail-controller |
| back-endpoint | GET /watek-mail/order/:processNodeId/context | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor get-watek-mail-context |
| back-endpoint | GET /watek-mail/order/:processNodeId | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor get-watek-mail-list |
| back-endpoint | POST /watek-mail/send | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor post-watek-mail-send |
| back-endpoint | POST /watek-mail/check | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor post-watek-mail-check |
| back-serwis | WatekMailService | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-service |
| back-stala | WATEK_KEY_RE | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-key-re |
| back-funkcja | tematBezKlucza | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor temat-bez-klucza |
| back-funkcja | WatekMailService.context | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-context |
| back-funkcja | WatekMailService.list | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-list |
| back-funkcja | WatekMailService.send | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-send |
| back-serwis | WatekMailRepliesService | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-service |
| back-funkcja | bezCytatu | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-bez-cytatu |
| back-funkcja | WatekMailRepliesService.pollActive | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-poll-active |
| back-funkcja | WatekMailRepliesService.checkOrder | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-check-order |
| back-funkcja | WatekMailRepliesService.pollMailbox | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-poll-mailbox |
| back-funkcja | WatekMailRepliesService.store | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-store |
| back-funkcja | WatekMailRepliesService.powiadom | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-powiadom |
| back-serwis | WatekMailRepliesCronService | apps/backend/src/watek-mail/watek-mail-replies-cron.service.ts | @anchor watek-mail-replies-cron-service |
| back-funkcja | WatekMailRepliesCronService.tick | apps/backend/src/watek-mail/watek-mail-replies-cron.service.ts | @anchor watek-mail-replies-cron-run |
| schema-pole | WatekMail.attachments | apps/backend/prisma/schema.prisma | @anchor watek-mail-attachments |
| schema-pole | WatekMailReply.attachments | apps/backend/prisma/schema.prisma | @anchor watek-mail-reply-attachments |
| back-stala | ZAL_DIR | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-dir |
| back-stala | ZAL_MAX_BYTES | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-max-bytes |
| back-stala | ZAL_NAME_RE | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-name-re |
| back-stala | ZAKAZANE_RE | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-zakazane |
| back-funkcja | rozszerzenie | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-rozszerzenie |
| back-stala | zalUploadOptions | apps/backend/src/watek-mail/zalaczniki.storage.ts | @anchor watek-mail-zal-upload-options |
| back-endpoint | POST /watek-mail/order/:processNodeId/zalaczniki | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor post-watek-mail-zalacznik |
| back-endpoint | GET /watek-mail/zalaczniki/:fileName | apps/backend/src/watek-mail/watek-mail.controller.ts | @anchor get-watek-mail-zalacznik |
| back-funkcja | WatekMailService.send — załączniki (obrazki CID w treści) | apps/backend/src/watek-mail/watek-mail.service.ts | @anchor watek-mail-send-zalaczniki |
| back-funkcja | WatekMailRepliesService.zapiszZalaczniki | apps/backend/src/watek-mail/watek-mail-replies.service.ts | @anchor watek-mail-replies-zalaczniki |
| ui-sekcja | ZalacznikiMaila / Miniatura | apps/frontend/src/components/shared/realizacja/MailWatku.jsx | @anchor zalaczniki-maila |
| ui-stan | zal / wgrywam (załączniki formularza maila) | apps/frontend/src/components/shared/realizacja/MailWatku.jsx | @anchor mail-form-zalaczniki |
| ui-stala | MailCtx | apps/frontend/src/components/shared/realizacja/MailWatku.jsx | @anchor mail-ctx |
| ui-formularz | MailForm | apps/frontend/src/components/shared/realizacja/MailWatku.jsx | @anchor mail-form |
| ui-przycisk | NowyMail | apps/frontend/src/components/shared/realizacja/MailWatku.jsx | @anchor nowy-mail |
| ui-stan | mailCtx | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-mail-ctx |
| ui-sekcja | NowyMail (Kokpit) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-kokpit-mail |
| ui-wiersz | Wpis — rodzaj mail | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-mail |
| ui-funkcja | rozmowy mailowe w zbudujWatek (pierwszy mail → odpowiedzi → kolejne maile) | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor watek-mail-rozmowy |
| ui-funkcja | bezPodpisu (front) | apps/frontend/src/components/shared/realizacja/realizacjaShared.js | @anchor watek-bez-podpisu |
| back-funkcja | bezPodpisu | apps/backend/src/common/mail-podpis.util.ts | @anchor mail-bez-podpisu |
| back-funkcja | czyLogoStopki | apps/backend/src/common/mail-podpis.util.ts | @anchor czy-logo-stopki |
| ui-sekcja | RozmowaMaila / WiadomoscMaila | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-rozmowa-maila |
| ui-funkcja | TekstZLinkami | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor tekst-z-linkami |
| ui-funkcja | dataPelna | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-data-pelna |
| ui-funkcja | ukladWpisu — temat / szczegóły / treść wpisu wątku | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-uklad-wpisu |
| ui-sekcja | blok wpisu wątku (temat → szczegóły → treść) | apps/frontend/src/components/shared/realizacja/RealizacjaPanel.jsx | @anchor realizacja-wpis-blok |
| ui-modal | QaMailModal | apps/frontend/src/components/shared/wbs/QaMailModal.jsx | @anchor qa-mail-modal |
| ui-stala | MAIL_TEXTS | apps/frontend/src/components/shared/wbs/QaMailModal.jsx | @anchor qa-mail-lang-texts |
| ui-stan | lang | apps/frontend/src/components/shared/wbs/QaMailModal.jsx | @anchor qa-mail-lang |
| ui-stan | qaMailNode | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor qa-mail-node |
| ui-stan | mailReplies / mailRepliesOpen / loadMailReplies | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor mail-replies |
| ui-funkcja | answerQuestionsFromMail | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor answer-questions-from-mail |
| ui-karta | ReplyCard | apps/frontend/src/components/shared/wbs/QaMailRepliesModal.jsx | @anchor qa-mail-reply-card |
| ui-modal | QaMailRepliesModal | apps/frontend/src/components/shared/wbs/QaMailRepliesModal.jsx | @anchor qa-mail-replies-modal |
| ui-modal | QaMailAutoNotice | apps/frontend/src/components/shared/wbs/QaMailAutoNotice.jsx | @anchor qa-mail-auto-notice |
| ui-funkcja | collectMailQuestions | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor collect-mail-questions |
| ui-funkcja | applyQaMailSent | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor apply-qa-mail-sent |
| ui-stala | STRATEGY_TOKEN_RE | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor strategy-token-re |
| ui-funkcja | newQaId | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor new-qa-id |
| ui-funkcja | ensureQaIds | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor ensure-qa-ids |
| ui-funkcja | strategyHasTokens | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor strategy-has-tokens |
| ui-funkcja | strategyTokenIds | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor strategy-token-ids |
| ui-funkcja | buildQaIndex | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor build-qa-index |
| ui-funkcja | resolveStrategyText | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor resolve-strategy-text |
| ui-funkcja | pendingStrategyQuestions | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor pending-strategy-questions |
| ui-funkcja | splitStrategyTokens | apps/frontend/src/components/shared/wbs/strategyQuestions.js | @anchor split-strategy-tokens |
| ui-sekcja | StrategyTokens | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor strategy-tokens |
| ui-sekcja | LeafStrategyCell | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor leaf-strategy-cell |
| ui-przycisk | strategy-add-question-button | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor strategy-add-question-button |
| ui-stan | answering | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-answering |
| ui-funkcja | recomposeRootFor | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor recompose-root-strategy-for-qa |
| ui-funkcja | handleQaChange | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor handle-qa-change |
| ui-funkcja | addStrategyQuestion | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor add-strategy-question |
| ui-funkcja | answerQuestionFromChat | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor answer-question-from-chat |
| ui-stan | askMode | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-ask-mode |
| ui-przycisk | wbs-chat-ask-button | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor wbs-chat-ask-button |
| ui-funkcja | askQuestionFromChat | apps/frontend/src/components/shared/wbs/WBSHybridTable.jsx | @anchor ask-question-from-chat |
| back-funkcja | cleanQaPair | apps/backend/src/wbs-nodes/wbs-nodes.service.ts | @anchor clean-qa-pair |
| back-funkcja | buildQaIndexFromRows | apps/backend/src/common/strategy-tokens.util.ts | @anchor build-qa-index-from-rows |
| back-funkcja | resolveStrategyTokens | apps/backend/src/common/strategy-tokens.util.ts | @anchor resolve-strategy-tokens |

<!-- Następne moduły do dodania:
- offers (apps/backend/src/offers/)
- order-requirements (apps/backend/src/order-requirements/)
- process-tree (apps/backend/src/process-tree/)
- frontend pages (LoginPage, Dashboard, itd.)
- frontend tabs (RequirementsTab, OffersTab, NodeInfoTab)
- utils/wbsPdfExport.js (buildPdfDocument, openPdfBlob, fetchLogoDataUrl, buildWbsHtmlTable, PDF_BASE_CSS)
- utils/projectPdfExport.js (exportProjectPdf)
- utils/requirementsPdfExport.js (exportRequirementsPdf)
-->
