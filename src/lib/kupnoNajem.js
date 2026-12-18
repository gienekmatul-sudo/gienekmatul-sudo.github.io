// Kalkulator "Kupno vs najem" – czyste obliczenia (bez Reacta), testowane w tools/test-kalkulator.mjs.
//
// Model (miesięczny):
// - Kredyt annuitetowy: rata stała, odsetki = saldo × r/12, kapitał = rata − odsetki.
// - Kupujący: majątek = wartość mieszkania × (1 − koszt wyjścia) − saldo kredytu
//   (+ ewentualne własne oszczędności, gdy najem byłby droższy niż kupno – patrz niżej).
// - Najemca: na start inwestuje wkład własny + PCC + notariusza; co miesiąc dokłada
//   (rata + koszty utrzymania − czynsz najmu). Zysk z inwestycji pomniejszony o podatek Belki.
// - Jeśli w danym miesiącu czynsz najmu jest wyższy niż rata + koszty utrzymania,
//   różnicę odkłada kupujący (na tych samych warunkach) – porównanie jest symetryczne.
// - Czynsz najmu rośnie raz w roku; wartość mieszkania rośnie płynnie (procent składany).

export const DOMYSLNE = {
  miasto: 'Szczecin',
  cena: 450000,
  wkladProc: 20,
  oprocentowanie: 5.99,
  okresLat: 25,
  czynsz: 2600,
  wzrostCzynszu: 4,
  wzrostCen: 2.5,
  lokata: 5.65,
  belka: 19,
  rynek: 'wtorny', // 'wtorny' -> PCC 2%, 'pierwotny' -> 0%
  pcc: 2,
  notariusz: 4500,
  utrzymanie: 170,
  kosztWyjscia: 2,
  horyzont: 5,
  pierwsze: false, // pierwsze mieszkanie: zwolnienie z PCC na rynku wtórnym
  rkm: false, // rodzinny kredyt mieszkaniowy (gwarancja BGK brakującego wkładu)
};

export const MIASTA = ['Szczecin', 'Warszawa', 'Kraków', 'Wrocław', 'Gdańsk', 'Poznań', 'Inne'];

const num = (v, d = 0) => {
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.').replace(/\s/g, ''));
  return Number.isFinite(n) ? n : d;
};

/** Rata annuitetowa. */
export function rataAnnuitetowa(kwota, oprocRoczneProc, miesiace) {
  if (kwota <= 0 || miesiace <= 0) return 0;
  const r = oprocRoczneProc / 100 / 12;
  if (r === 0) return kwota / miesiace;
  return (kwota * r) / (1 - Math.pow(1 + r, -miesiace));
}

/** Główne obliczenie. Zwraca rok po roku majątek obu stron (do maxLat) + podsumowania. */
export function policz(we, maxLat = 30) {
  const cena = Math.max(0, num(we.cena));
  const wkladProc = Math.min(100, Math.max(0, num(we.wkladProc)));
  const oproc = Math.max(0, num(we.oprocentowanie));
  const okresMies = Math.max(1, Math.round(num(we.okresLat, 25) * 12));
  const czynsz0 = Math.max(0, num(we.czynsz));
  const wzrostCzynszu = num(we.wzrostCzynszu) / 100;
  const wzrostCen = num(we.wzrostCen) / 100;
  const lokataNetto = (num(we.lokata) / 100) * (1 - num(we.belka, 19) / 100);
  const rLok = lokataNetto / 12;
  const pccProc = we.rynek === 'pierwotny' || we.pierwsze ? 0 : num(we.pcc, 2);
  const notariusz = Math.max(0, num(we.notariusz));
  const utrzymanie = Math.max(0, num(we.utrzymanie));
  const kosztWyjscia = num(we.kosztWyjscia) / 100;

  const wklad = (cena * wkladProc) / 100;
  // Rodzinny kredyt mieszkaniowy: BGK gwarantuje brakującą część wkładu do 20% ceny, maks. 100 000 zł.
  // Gwarancja nie zmienia raty ani kosztów w tym modelu – pokazujemy ją informacyjnie.
  const gwarancjaBGK = we.rkm ? Math.min(Math.max(0, cena * 0.2 - wklad), 100000) : 0;
  const brakWkladu = Math.max(0, cena * 0.2 - wklad - gwarancjaBGK);
  const kredyt = cena - wklad;
  const pcc = (cena * pccProc) / 100;
  const gotowkaStart = wklad + pcc + notariusz;

  const rata = rataAnnuitetowa(kredyt, oproc, okresMies);
  const odsetki1 = kredyt * (oproc / 100 / 12);
  const kapital1 = rata - odsetki1;

  let saldo = kredyt;
  let portfelNajemcy = gotowkaStart;
  let portfelKupujacego = 0;
  const lata = [];

  const majatekKupujacego = (m) => cena * Math.pow(1 + wzrostCen, m / 12) * (1 - kosztWyjscia) - saldo + portfelKupujacego;

  lata.push({ rok: 0, kupno: majatekKupujacego(0), najem: portfelNajemcy, saldo, czynsz: czynsz0 });

  for (let m = 1; m <= maxLat * 12; m++) {
    const rok = Math.ceil(m / 12); // 1..maxLat
    const czynsz = czynsz0 * Math.pow(1 + wzrostCzynszu, rok - 1);

    // kredyt
    let rataTeraz = 0;
    if (m <= okresMies && saldo > 0) {
      const ods = saldo * (oproc / 100 / 12);
      rataTeraz = Math.min(rata, saldo + ods);
      saldo = Math.max(0, saldo - (rataTeraz - ods));
    }

    // inwestycje (oprocentowanie od stanu z początku miesiąca, potem wpłata)
    portfelNajemcy *= 1 + rLok;
    portfelKupujacego *= 1 + rLok;
    const roznica = rataTeraz + utrzymanie - czynsz;
    if (roznica >= 0) portfelNajemcy += roznica;
    else portfelKupujacego += -roznica;

    if (m % 12 === 0) {
      lata.push({ rok, kupno: majatekKupujacego(m), najem: portfelNajemcy, saldo, czynsz });
    }
  }

  // rok przecięcia: pierwszy rok, w którym zmienia się zwycięzca (od stanu na starcie)
  let przeciecie = null;
  for (let i = 1; i < lata.length; i++) {
    const prev = Math.sign(lata[i - 1].kupno - lata[i - 1].najem);
    const cur = Math.sign(lata[i].kupno - lata[i].najem);
    if (prev !== 0 && cur !== 0 && prev !== cur) {
      przeciecie = { rok: lata[i].rok, kupnoWygrywaOd: cur > 0 };
      break;
    }
  }

  return {
    wklad, kredyt, pcc, notariusz, gotowkaStart, gwarancjaBGK, brakWkladu,
    rata, odsetki1, kapital1,
    odsetki1Proc: rata ? (odsetki1 / rata) * 100 : 0,
    kapital1Proc: rata ? (kapital1 / rata) * 100 : 0,
    lata,
    po5: lata[5], po10: lata[10],
    przeciecie,
    maxLat,
  };
}
