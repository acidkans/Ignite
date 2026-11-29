// Prosty eksport pozycji WBS z Realizacji: jedna pozycja = jeden wiersz podsumowania, pod nim
// jej wpisy zakupu / wykonania (`LeafActual`) z kwotą i komentarzem. Kwota pozycji jest ŻYWĄ
// formułą SUM po wierszach pod nią, kwota zakupu = ilość × koszt jedn. (zasada eksportów Excel)
// — po poprawce liczby w arkuszu wszystko przelicza się samo. Trzy arkusze:
//   „Podsumowanie"          — gałęzie główne: plan, realizacja na dzień i różnica (SUMIFS z arkusza wyniku),
//   „Wynik na dzień DD.MM"  — tylko koszty poniesione (zakupy planowe i pozaplanowe),
//   „Wyniki prognozowane"   — to samo plus wiersz „Prognoza" pozycji, czyli koszt całkowity.
import ExcelJS from 'exceljs';
import { TYPE_META, ENTRY_STATUS, ENTRY_STATUS_META, entryStatusOf, planUnitOf, offerPriceOf } from '../wbs/realizationShared';
import { excelMoneyFmt } from '../../../utils/currency';

const R2 = (x) => Math.round((Number(x) || 0) * 100) / 100;
const TLO_POZYCJI = 'FFF2F2F2';
const CZERWONY = 'FFC00000';
const BURSZTYN = 'FF9C5700';
const wartoscWpisu = (e) => (Number(e.qty) || 0) * (Number(e.unitCost) || 0);

// @anchor eksport-pozycji-xlsx — `liscie` = pozycje w kolejności WBS, `rowOf`/`actualsOf` z `useRealizationData`,
// `galazOf(l)` = ścieżka gałęzi pozycji. Pozycja „poza baseline" (`_outOfBaseline`) ma plan 0.
// `glownaOf(l)` = { klucz, nazwa, wprost } gałęzi głównej pozycji (`realizacja-eksport-glowna-galaz`).
export async function eksportPozycjiXlsx({ liscie, rowOf, actualsOf, galazOf, glownaOf = null, orderName = '', zakres = '' }) {
    const wb = new ExcelJS.Workbook();
    // Wyniki 0 ExcelJS zapisuje bez wartości — Excel ma przeliczyć formuły przy otwarciu.
    wb.calcProperties.fullCalcOnLoad = true;
    const dzis = new Date();
    const ddmm = `${String(dzis.getDate()).padStart(2, '0')}.${String(dzis.getMonth() + 1).padStart(2, '0')}`;
    // Kolejność zakładek = kolejność `addWorksheet`: podsumowanie otwiera plik, ale liczy się z arkusza wyniku.
    const ps = wb.addWorksheet('Podsumowanie', { views: [{ state: 'frozen', ySplit: 1 }] });
    const wsWynik = dodajArkusz(wb, `Wynik na dzień ${ddmm}`, { liscie, rowOf, actualsOf, galazOf, zPrognoza: false });
    dodajArkusz(wb, 'Wyniki prognozowane', { liscie, rowOf, actualsOf, galazOf, zPrognoza: true });
    wypelnijPodsumowanie(ps, wsWynik, {
        liscie, rowOf, actualsOf, ddmm, zakres,
        glownaOf: glownaOf || ((l) => ({ klucz: galazOf(l), nazwa: galazOf(l), wprost: true })),
    });

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    // Nazwa pliku krótka: zamówienie + najwyżej 30 znaków gałęzi zoomu (pełne nazwy gałęzi bywają
    // zdaniami, a Chrome przycina długą nazwę do limitu ścieżki Windows i gubi przyrostek).
    const skroc = (t, max) => {
        const s = String(t || '').replace(/…/g, '').trim();
        if (s.length <= max) return s;
        const cut = s.slice(0, max);
        const sp = cut.lastIndexOf(' ');
        return (sp > max * 0.5 ? cut.slice(0, sp) : cut).replace(/[\s,;:.-]+$/, '');
    };
    const plik = [skroc(orderName || 'zamowienie', 40), skroc(zakres, 30)].filter(Boolean).join('_')
        .replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ');
    a.download = `${plik}_zakupy.xlsx`;
    a.click();
    URL.revokeObjectURL(a.href);
}

// @anchor eksport-pozycji-podsumowanie — arkusz „Podsumowanie": wiersz = gałąź główna (pierwsza pod zoomem),
// plan i realizacja na dzień jako SUMIFS po wierszach „Pozycja" arkusza wyniku — gałąź = dokładnie jej ścieżka
// albo ścieżka + „ › *" (podgałęzie); różnica = realizacja − plan. Pozycje leżące wprost w zoomie mają własny wiersz.
function wypelnijPodsumowanie(ps, wsWynik, { liscie, rowOf, actualsOf, glownaOf, ddmm, zakres }) {
    ps.columns = [
        { header: 'Gałąź główna', key: 'galaz', width: 48 },
        { header: 'Pozycje', key: 'ile', width: 10 },
        // @anchor eksport-pozycji-fakturowanie — planowane fakturowanie = cena ofertowa pozycji (`offerPriceOf`):
        // tyle wystawimy klientowi; pozycja spoza baseline nie była w ofercie, więc ma 0.
        { header: 'Planowane fakturowanie', key: 'faktura', width: 20 },
        { header: 'Plan kosztów', key: 'plan', width: 18 },
        { header: `Realizacja na dzień ${ddmm}`, key: 'real', width: 22 },
        { header: 'Różnica (realizacja − plan kosztów)', key: 'delta', width: 24 },
    ];
    const naglowek = ps.getRow(1);
    naglowek.font = { bold: true };
    naglowek.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9D9D9' } };
    naglowek.alignment = { vertical: 'middle', wrapText: true };

    // Gałęzie w kolejności WBS (pierwsze wystąpienie pozycji), liczby policzone też w JS — jako wynik formuł.
    const grupy = new Map();
    for (const l of liscie) {
        const g = glownaOf(l);
        const k = `${g.wprost ? 1 : 0}|${g.klucz}`;
        if (!grupy.has(k)) grupy.set(k, { ...g, ile: 0, faktura: 0, plan: 0, real: 0 });
        const x = grupy.get(k);
        x.ile += 1;
        x.faktura += R2(offerPriceOf(l));
        x.plan += R2(rowOf(l).planValue);
        x.real += R2(actualsOf(l).filter(e => entryStatusOf(e) !== ENTRY_STATUS.FORECAST).reduce((s, e) => s + wartoscWpisu(e), 0));
    }

    const arkusz = `'${wsWynik.name.replace(/'/g, "''")}'`;
    const kol = (k) => { const c = wsWynik.getColumn(k).letter; return `${arkusz}!$${c}:$${c}`; };
    // Kryterium SUMIFS: „=" wymusza równość (nazwa nie zostanie wzięta za operator), ~ zdejmuje znaczenie * ? ~.
    const kryt = (t) => `"=${String(t).replace(/[~*?]/g, '~$&').replace(/"/g, '""')}"`;
    const L = (k) => ps.getColumn(k).letter;
    const pierwszy = 2;
    for (const g of grupy.values()) {
        const n = ps.rowCount + 1;
        const war = (wzor) => `${kol('rodzaj')},"Pozycja",${kol('galaz')},${wzor}`;
        const suma = (k) => (g.wprost
            ? `SUMIFS(${kol(k)},${war(kryt(g.klucz))})`
            : `SUMIFS(${kol(k)},${war(kryt(g.klucz))})+SUMIFS(${kol(k)},${war(kryt(`${g.klucz} › `).replace(/"$/, '*"'))})`);
        const licz = g.wprost
            ? `COUNTIFS(${war(kryt(g.klucz))})`
            : `COUNTIFS(${war(kryt(g.klucz))})+COUNTIFS(${war(kryt(`${g.klucz} › `).replace(/"$/, '*"'))})`;
        ps.addRow({
            galaz: g.wprost ? (zakres ? `${zakres} — pozycje bez podgałęzi` : (g.klucz || 'Pozycje bez gałęzi')) : g.nazwa,
            ile: { formula: licz, result: g.ile },
            faktura: { formula: suma('faktura'), result: R2(g.faktura) },
            plan: { formula: suma('plan'), result: R2(g.plan) },
            real: { formula: suma('real'), result: R2(g.real) },
            delta: { formula: `${L('real')}${n}-${L('plan')}${n}`, result: R2(g.real - g.plan) },
        });
    }
    const ostatni = ps.rowCount;
    const sumy = [...grupy.values()].reduce((s, g) => ({ ile: s.ile + g.ile, faktura: s.faktura + g.faktura, plan: s.plan + g.plan, real: s.real + g.real }), { ile: 0, faktura: 0, plan: 0, real: 0 });
    const n = ostatni + 1;
    const razem = ps.addRow({
        galaz: 'Razem',
        ile: { formula: `SUM(${L('ile')}${pierwszy}:${L('ile')}${ostatni})`, result: sumy.ile },
        faktura: { formula: `SUM(${L('faktura')}${pierwszy}:${L('faktura')}${ostatni})`, result: R2(sumy.faktura) },
        plan: { formula: `SUM(${L('plan')}${pierwszy}:${L('plan')}${ostatni})`, result: R2(sumy.plan) },
        real: { formula: `SUM(${L('real')}${pierwszy}:${L('real')}${ostatni})`, result: R2(sumy.real) },
        delta: { formula: `${L('real')}${n}-${L('plan')}${n}`, result: R2(sumy.real - sumy.plan) },
    });
    razem.font = { bold: true };
    razem.eachCell({ includeEmpty: true }, c => { c.border = { top: { style: 'thin' } }; });
    ps.addRow({});
    const opisy = [
        'Planowane fakturowanie = cena ofertowa pozycji (pozycje spoza baseline nie były w ofercie — 0).',
        `Realizacja = zakupy poniesione (planowe i pozaplanowe) bez prognozy, liczone formułami z arkusza „${wsWynik.name}”. Różnica > 0 = przekroczenie planu kosztów.`,
    ].map(t => ps.addRow({ galaz: t }));
    for (const opis of opisy) opis.getCell('galaz').font = { italic: true, size: 9, color: { argb: 'FF666666' } };

    ['faktura', 'plan', 'real', 'delta'].forEach(k => { ps.getColumn(k).numFmt = excelMoneyFmt(); });
    ps.getColumn('galaz').alignment = { wrapText: true, vertical: 'top' };
    for (const opis of opisy) opis.getCell('galaz').alignment = { wrapText: false };
    ps.addConditionalFormatting({
        ref: `${L('delta')}${pierwszy}:${L('delta')}${n}`,
        rules: [
            { type: 'cellIs', operator: 'greaterThan', formulae: ['0.005'], style: { font: { color: { argb: CZERWONY } } } },
            { type: 'cellIs', operator: 'lessThan', formulae: ['-0.005'], style: { font: { color: { argb: 'FF00863D' } } } },
        ],
    });
}

// @anchor eksport-pozycji-arkusz — jeden arkusz eksportu. `zPrognoza`: pod zakupami pozycji wiersz „Prognoza"
// = MAX(0, plan − zakupy planowe), ta sama reguła co `realization-by-status` (pozycja zamknięta nie ma prognozy);
// niesie terminy, dostawców i komentarze wpisów prognozowanych. Kwota pozycji = SUM zakupów + prognozy.
function dodajArkusz(wb, nazwa, { liscie, rowOf, actualsOf, galazOf, zPrognoza }) {
    const ws = wb.addWorksheet(nazwa, {
        views: [{ state: 'frozen', ySplit: 1 }],
        properties: { outlineProperties: { summaryBelow: false } },
    });
    ws.columns = [
        { header: 'Wiersz', key: 'rodzaj', width: 10 },
        { header: 'Gałąź', key: 'galaz', width: 30 },
        { header: 'Pozycja / zakup', key: 'nazwa', width: 46 },
        { header: 'Typ', key: 'typ', width: 12 },
        { header: 'Źródło pozycji', key: 'zrodlo', width: 14 },
        { header: 'Status wpisu', key: 'status', width: 13 },
        { header: 'Data', key: 'data', width: 11 },
        { header: 'Dostawca', key: 'dostawca', width: 26 },
        { header: 'Dokument', key: 'dokument', width: 16 },
        { header: 'Produkt / zakres', key: 'produkt', width: 28 },
        { header: 'Ilość', key: 'ilosc', width: 10 },
        { header: 'Jedn.', key: 'jedn', width: 7 },
        { header: 'Koszt jedn.', key: 'cena', width: 14 },
        { header: 'Kwota planowana', key: 'plan', width: 16 },
        { header: zPrognoza ? 'Kwota z prognozą' : 'Kwota realizacji', key: 'real', width: 16 },
        { header: zPrognoza ? 'Δ z prognozą − plan' : 'Δ realizacja − plan', key: 'delta', width: 17 },
        { header: 'Planowane fakturowanie', key: 'faktura', width: 18 },
        { header: 'Komentarz realizacji', key: 'komentarz', width: 60 },
    ];
    const L = (k) => ws.getColumn(k).letter;
    const naglowek = ws.getRow(1);
    naglowek.font = { bold: true };
    naglowek.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9D9D9' } };
    naglowek.alignment = { vertical: 'middle', wrapText: true };

    const sPlan = { b: 0, p: 0 }, sReal = { b: 0, p: 0 }, sFakt = { b: 0, p: 0 };
    let sZakupy = 0, sPrognoza = 0;
    for (const l of liscie) {
        const { r, planValue, card } = rowOf(l);
        const poza = !!l._outOfBaseline;
        const unit = l.unit || 'szt';
        const planUnit = planUnitOf(l, card);
        const poDacie = (a, b) => new Date(a.entryDate || 0) - new Date(b.entryDate || 0);
        const wpisy = actualsOf(l);
        const zakupy = wpisy.filter(e => entryStatusOf(e) !== ENTRY_STATUS.FORECAST).sort(poDacie);
        const prognozowane = wpisy.filter(e => entryStatusOf(e) === ENTRY_STATUS.FORECAST).sort(poDacie);
        const prognoza = zPrognoza ? (r.byStatus?.FORECAST || 0) : 0;
        const wierszPrognozy = zPrognoza && !l.realizationClosed && (prognoza > 0 || prognozowane.length > 0);
        const poniesione = R2(zakupy.reduce((s, e) => s + wartoscWpisu(e), 0));
        const real = R2(poniesione + prognoza);
        const plan = R2(planValue);
        const faktura = R2(offerPriceOf(l));
        if (poza) { sPlan.p += plan; sReal.p += real; sFakt.p += faktura; } else { sPlan.b += plan; sReal.b += real; sFakt.b += faktura; }
        sZakupy += poniesione; sPrognoza += prognoza;

        const nr = ws.rowCount + 1;
        const pod = zakupy.length + (wierszPrognozy ? 1 : 0);
        const od = nr + 1, doW = nr + pod;
        const komentarzPozycji = pod ? '' : (zPrognoza && l.realizationClosed ? 'pozycja zamknięta, brak zakupów'
            : r.entries.length ? 'tylko wpisy prognozowane' : 'brak zakupów');
        const pozycja = ws.addRow({
            rodzaj: 'Pozycja',
            galaz: galazOf(l) || null, // pusta komórka (nie "") — kryterium "=" w Podsumowaniu łapie tylko puste
            nazwa: l.name || '',
            typ: TYPE_META[l.type]?.label || l.type || '',
            zrodlo: poza ? 'poza baseline' : 'baseline',
            ilosc: Number(l.quantity) || 0,
            jedn: unit,
            cena: planUnit != null ? Number(planUnit) : null,
            plan: planUnit != null ? { formula: `${L('ilosc')}${nr}*${L('cena')}${nr}`, result: plan } : 0,
            real: pod ? { formula: `SUM(${L('real')}${od}:${L('real')}${doW})`, result: real } : 0,
            delta: { formula: `${L('real')}${nr}-${L('plan')}${nr}`, result: R2(real - plan) },
            faktura,
            komentarz: komentarzPozycji,
        });
        pozycja.font = { bold: true };
        pozycja.eachCell({ includeEmpty: true }, c => { c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: TLO_POZYCJI } }; });
        if (poza) pozycja.getCell('zrodlo').font = { bold: true, color: { argb: CZERWONY } };

        for (const e of zakupy) {
            const n = ws.rowCount + 1;
            const st = entryStatusOf(e);
            const produkt = [e.manufacturer, e.model].filter(Boolean).join(' ') || e.scope || '';
            const w = ws.addRow({
                rodzaj: 'Zakup',
                galaz: galazOf(l) || null,
                nazwa: `   ↳ ${l.name || ''}`,
                typ: TYPE_META[l.type]?.label || l.type || '',
                status: ENTRY_STATUS_META[st]?.label || st,
                data: e.entryDate ? new Date(e.entryDate) : null,
                dostawca: e.supplier?.name || '',
                dokument: e.docNumber || '',
                produkt,
                ilosc: Number(e.qty) || 0,
                jedn: unit,
                cena: Number(e.unitCost) || 0,
                real: { formula: `${L('ilosc')}${n}*${L('cena')}${n}`, result: R2(wartoscWpisu(e)) },
                komentarz: e.comment || '',
            });
            w.outlineLevel = 1;
            w.font = { color: { argb: 'FF404040' } };
            if (st === ENTRY_STATUS.UNPLANNED) w.getCell('status').font = { color: { argb: CZERWONY } };
        }

        if (wierszPrognozy) {
            // Prognoza = plan − zakupy planowe (nie mniej niż 0) jako formuła na wierszach powyżej.
            const ostZakup = nr + zakupy.length;
            const planowe = zakupy.length
                ? `-SUMIFS(${L('real')}${od}:${L('real')}${ostZakup},${L('status')}${od}:${L('status')}${ostZakup},"${ENTRY_STATUS_META.PLANNED.label}")`
                : '';
            const unikalne = (xs) => [...new Set(xs.filter(Boolean))].join(', ');
            const w = ws.addRow({
                rodzaj: 'Prognoza',
                galaz: galazOf(l) || null,
                nazwa: `   ↳ ${l.name || ''} — prognoza`,
                typ: TYPE_META[l.type]?.label || l.type || '',
                status: ENTRY_STATUS_META.FORECAST.label,
                data: prognozowane[0]?.entryDate ? new Date(prognozowane[0].entryDate) : null,
                dostawca: unikalne(prognozowane.map(e => e.supplier?.name)),
                dokument: unikalne(prognozowane.map(e => e.docNumber)),
                produkt: unikalne(prognozowane.map(e => [e.manufacturer, e.model].filter(Boolean).join(' ') || e.scope)),
                real: { formula: `MAX(0,${L('plan')}${nr}${planowe})`, result: R2(prognoza) },
                komentarz: prognozowane.map(e => {
                    const d = e.entryDate ? new Date(e.entryDate) : null;
                    const kiedy = d ? `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}` : '';
                    return [kiedy, e.comment].filter(Boolean).join(': ');
                }).filter(Boolean).join('\n'),
            });
            w.outlineLevel = 1;
            w.font = { italic: true, color: { argb: BURSZTYN } };
        }
    }

    // Podsumowanie: SUMIFS po wierszach „Pozycja" (zakupy i prognoza siedzą już w kwocie pozycji)
    // z podziałem na źródło; w arkuszu z prognozą dodatkowo rozbicie na poniesione i prognozę.
    const ostatni = ws.rowCount;
    ws.addRow({});
    const zakresK = (k) => `${L(k)}$2:${L(k)}$${ostatni}`;
    const suma = (etykieta, zrodlo, wPlan, wReal, wFakt) => {
        const war = `${zakresK('rodzaj')},"Pozycja"${zrodlo ? `,${zakresK('zrodlo')},"${zrodlo}"` : ''}`;
        const n = ws.rowCount + 1;
        const row = ws.addRow({
            nazwa: etykieta,
            plan: { formula: `SUMIFS(${zakresK('plan')},${war})`, result: R2(wPlan) },
            real: { formula: `SUMIFS(${zakresK('real')},${war})`, result: R2(wReal) },
            delta: { formula: `${L('real')}${n}-${L('plan')}${n}`, result: R2(wReal - wPlan) },
            faktura: { formula: `SUMIFS(${zakresK('faktura')},${war})`, result: R2(wFakt) },
        });
        row.font = { bold: true };
        return row;
    };
    suma('Razem pozycje z baseline', 'baseline', sPlan.b, sReal.b, sFakt.b);
    suma('Razem pozycje poza baseline', 'poza baseline', sPlan.p, sReal.p, sFakt.p);
    const razem = suma('Razem', null, sPlan.b + sPlan.p, sReal.b + sReal.p, sFakt.b + sFakt.p);
    razem.getCell('nazwa').border = { top: { style: 'thin' } };
    if (zPrognoza) {
        for (const [etykieta, rodzaj, wynik] of [['w tym poniesione (zakupy)', 'Zakup', sZakupy], ['w tym prognoza', 'Prognoza', sPrognoza]]) {
            const row = ws.addRow({
                nazwa: etykieta,
                real: { formula: `SUMIFS(${zakresK('real')},${zakresK('rodzaj')},"${rodzaj}")`, result: R2(wynik) },
            });
            row.font = { italic: true, ...(rodzaj === 'Prognoza' ? { color: { argb: BURSZTYN } } : {}) };
        }
    }

    ['cena', 'plan', 'real', 'delta', 'faktura'].forEach(k => { ws.getColumn(k).numFmt = excelMoneyFmt(); });
    ws.getColumn('data').numFmt = 'yyyy-mm-dd';
    ws.getColumn('komentarz').alignment = { wrapText: true, vertical: 'top' };
    ws.getColumn('nazwa').alignment = { wrapText: true, vertical: 'top' };
    ws.addConditionalFormatting({
        ref: `${L('delta')}2:${L('delta')}${ws.rowCount}`,
        rules: [
            { type: 'cellIs', operator: 'greaterThan', formulae: ['0.005'], style: { font: { color: { argb: CZERWONY } } } },
            { type: 'cellIs', operator: 'lessThan', formulae: ['-0.005'], style: { font: { color: { argb: 'FF00863D' } } } },
        ],
    });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: ostatni, column: ws.columnCount } };
    return ws;
}
