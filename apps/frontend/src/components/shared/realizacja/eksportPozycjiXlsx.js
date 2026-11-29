// Prosty eksport pozycji WBS z Realizacji: jedna pozycja = jeden wiersz podsumowania, pod nim
// jej wpisy zakupu / wykonania (`LeafActual`) z kwotą i komentarzem. Kwota realizacji pozycji
// jest ŻYWĄ formułą SUM po wierszach jej zakupów, kwota zakupu = ilość × koszt jedn.
// (zasada eksportów Excel) — po poprawce liczby w arkuszu wszystko przelicza się samo.
import ExcelJS from 'exceljs';
import { TYPE_META, ENTRY_STATUS, ENTRY_STATUS_META, entryStatusOf, planUnitOf } from '../wbs/realizationShared';
import { excelMoneyFmt } from '../../../utils/currency';

const R2 = (x) => Math.round((Number(x) || 0) * 100) / 100;
const TLO_POZYCJI = 'FFF2F2F2';
const CZERWONY = 'FFC00000';

// @anchor eksport-pozycji-xlsx — `liscie` = pozycje w kolejności WBS, `rowOf`/`actualsOf` z `useRealizationData`,
// `galazOf(l)` = ścieżka gałęzi pozycji. Wpisy prognozowane (FORECAST) pomijane: niosą tylko termin
// dostawy, ich kwota nie jest kosztem. Pozycja „poza baseline" (`_outOfBaseline`) ma plan 0.
export async function eksportPozycjiXlsx({ liscie, rowOf, actualsOf, galazOf, orderName = '', zakres = '' }) {
    const wb = new ExcelJS.Workbook();
    // Wyniki 0 ExcelJS zapisuje bez wartości — Excel ma przeliczyć formuły przy otwarciu.
    wb.calcProperties.fullCalcOnLoad = true;
    const ws = wb.addWorksheet('Pozycje WBS', {
        views: [{ state: 'frozen', ySplit: 1 }],
        properties: { outlineProperties: { summaryBelow: false } },
    });
    ws.columns = [
        { header: 'Wiersz', key: 'rodzaj', width: 9 },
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
        { header: 'Kwota realizacji', key: 'real', width: 16 },
        { header: 'Δ realizacja − plan', key: 'delta', width: 17 },
        { header: 'Komentarz realizacji', key: 'komentarz', width: 60 },
    ];
    const L = (k) => ws.getColumn(k).letter;
    const FMT = excelMoneyFmt();
    const naglowek = ws.getRow(1);
    naglowek.font = { bold: true };
    naglowek.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9D9D9' } };
    naglowek.alignment = { vertical: 'middle', wrapText: true };

    let sPlan = { b: 0, p: 0 }, sReal = { b: 0, p: 0 };
    for (const l of liscie) {
        const { r, planValue, card } = rowOf(l);
        const poza = !!l._outOfBaseline;
        const unit = l.unit || 'szt';
        const planUnit = planUnitOf(l, card);
        const zakupy = actualsOf(l).filter(e => entryStatusOf(e) !== ENTRY_STATUS.FORECAST)
            .sort((a, b) => new Date(a.entryDate || 0) - new Date(b.entryDate || 0));
        const real = R2(zakupy.reduce((s, e) => s + (Number(e.qty) || 0) * (Number(e.unitCost) || 0), 0));
        const plan = R2(planValue);
        if (poza) { sPlan.p += plan; sReal.p += real; } else { sPlan.b += plan; sReal.b += real; }

        const nr = ws.rowCount + 1;
        const od = nr + 1, doW = nr + zakupy.length;
        const pozycja = ws.addRow({
            rodzaj: 'Pozycja',
            galaz: galazOf(l),
            nazwa: l.name || '',
            typ: TYPE_META[l.type]?.label || l.type || '',
            zrodlo: poza ? 'poza baseline' : 'baseline',
            ilosc: Number(l.quantity) || 0,
            jedn: unit,
            cena: planUnit != null ? Number(planUnit) : null,
            plan: planUnit != null ? { formula: `${L('ilosc')}${nr}*${L('cena')}${nr}`, result: plan } : 0,
            real: zakupy.length ? { formula: `SUM(${L('real')}${od}:${L('real')}${doW})`, result: real } : 0,
            delta: { formula: `${L('real')}${nr}-${L('plan')}${nr}`, result: R2(real - plan) },
            komentarz: zakupy.length ? '' : (r.entries.length ? 'tylko wpisy prognozowane' : 'brak zakupów'),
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
                galaz: galazOf(l),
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
                real: { formula: `${L('ilosc')}${n}*${L('cena')}${n}`, result: R2((Number(e.qty) || 0) * (Number(e.unitCost) || 0)) },
                komentarz: e.comment || '',
            });
            w.outlineLevel = 1;
            w.font = { color: { argb: 'FF404040' } };
            if (st === ENTRY_STATUS.UNPLANNED) w.getCell('status').font = { color: { argb: CZERWONY } };
        }
    }

    // Podsumowanie: SUMIFS po wierszach „Pozycja" (zakupy siedzą już w kwocie pozycji) z podziałem na źródło.
    const ostatni = ws.rowCount;
    ws.addRow({});
    const zakresK = (k) => `${L(k)}$2:${L(k)}$${ostatni}`;
    const suma = (etykieta, zrodlo, wPlan, wReal) => {
        const war = `${zakresK('rodzaj')},"Pozycja"${zrodlo ? `,${zakresK('zrodlo')},"${zrodlo}"` : ''}`;
        const n = ws.rowCount + 1;
        const row = ws.addRow({
            nazwa: etykieta,
            plan: { formula: `SUMIFS(${zakresK('plan')},${war})`, result: R2(wPlan) },
            real: { formula: `SUMIFS(${zakresK('real')},${war})`, result: R2(wReal) },
            delta: { formula: `${L('real')}${n}-${L('plan')}${n}`, result: R2(wReal - wPlan) },
        });
        row.font = { bold: true };
        return row;
    };
    suma('Razem pozycje z baseline', 'baseline', sPlan.b, sReal.b);
    suma('Razem pozycje poza baseline', 'poza baseline', sPlan.p, sReal.p);
    const razem = suma('Razem', null, sPlan.b + sPlan.p, sReal.b + sReal.p);
    razem.getCell('nazwa').border = { top: { style: 'thin' } };

    ['cena', 'plan', 'real', 'delta'].forEach(k => { ws.getColumn(k).numFmt = FMT; });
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

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const plik = [orderName || 'zamowienie', zakres].filter(Boolean).join(' - ').replace(/[\\/:*?"<>|]+/g, '_');
    a.download = `${plik}_pozycje WBS z zakupami.xlsx`;
    a.click();
    URL.revokeObjectURL(a.href);
}
