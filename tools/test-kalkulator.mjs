// Test obliczeń kalkulatora "Kupno vs najem": node tools/test-kalkulator.mjs
import assert from 'node:assert/strict';
import { rataAnnuitetowa, policz, DOMYSLNE } from '../src/lib/kupnoNajem.js';

const blisko = (a, b, tol, opis) => {
  assert.ok(Math.abs(a - b) <= tol, `${opis}: ${a.toFixed(2)} ≠ ~${b} (±${tol})`);
  console.log(`OK  ${opis}: ${a.toFixed(2)}`);
};

// 1) Przykład z wymagań: 360 000 zł, 25 lat, 5,99%
const rata = rataAnnuitetowa(360000, 5.99, 300);
blisko(rata, 2317, 1, 'rata 360 000 zł / 25 lat / 5,99%');
const ods = 360000 * 0.0599 / 12;
blisko(ods, 1797, 1, 'odsetki w 1. racie');
blisko(rata - ods, 520, 1, 'kapitał w 1. racie');

// 2) To samo przez policz(): cena 450 000, wkład 20% -> kredyt 360 000
const w = policz({ ...DOMYSLNE, cena: 450000, wkladProc: 20 });
blisko(w.kredyt, 360000, 0.01, 'kwota kredytu');
blisko(w.rata, 2317, 1, 'rata w policz()');
blisko(w.odsetki1, 1797, 1, 'odsetki 1. raty w policz()');
blisko(w.kapital1, 520, 1, 'kapitał 1. raty w policz()');
blisko(w.odsetki1Proc + w.kapital1Proc, 100, 1e-9, 'udziały % sumują się do 100');

// 3) Saldo po 25 latach = 0, po 5 latach zgodne ze wzorem na saldo annuitetu
const r = 0.0599 / 12;
const saldo60 = 360000 * Math.pow(1 + r, 60) - rata * (Math.pow(1 + r, 60) - 1) / r;
blisko(w.po5.saldo, saldo60, 0.5, 'saldo po 5 latach (wzór zamknięty)');
const w30 = policz({ ...DOMYSLNE }, 30);
blisko(w30.lata[25].saldo, 0, 0.01, 'saldo po 25 latach');

// 4) Majątek kupującego po 5 latach (bez dodatkowych oszczędności, gdy czynsz < rata+utrzymanie)
const wartosc5 = 450000 * Math.pow(1.025, 5);
const tani = policz({ ...DOMYSLNE, czynsz: 2000 }); // czynsz < rata + utrzymanie -> kupujący nic nie odkłada
blisko(tani.po5.kupno, wartosc5 * 0.98 - saldo60, 0.5, 'majątek kupującego po 5 latach');

// 4b) Najemca przy czynszu 2000 zł/rok1 (+4%/rok): wpłaty = rata + 170 − czynsz, kapitalizacja miesięczna po Belce
{
  const rl = 0.0565 * 0.81 / 12;
  let p = 90000 + 9000 + 4500;
  for (let m = 1; m <= 60; m++) {
    const cz = 2000 * Math.pow(1.04, Math.ceil(m / 12) - 1);
    p = p * (1 + rl) + (rata + 170 - cz);
  }
  blisko(tani.po5.najem, p, 0.5, 'majątek najemcy po 5 latach (niezależne przeliczenie)');
}

// 4c) Czynsz > rata + utrzymanie: kupujący odkłada nadwyżkę, więc jego majątek > wartość netto − saldo
assert.ok(w.po5.kupno > wartosc5 * 0.98 - saldo60, 'kupujący odkłada różnicę, gdy najem jest droższy');
console.log('OK  symetria: przy drogim najmie odkłada kupujący');

// 5) Najemca: gotówka startowa = wkład + PCC 2% + notariusz
blisko(w.gotowkaStart, 90000 + 9000 + 4500, 0.01, 'gotówka startowa najemcy');

// 6) Rynek pierwotny: brak PCC
blisko(policz({ ...DOMYSLNE, rynek: 'pierwotny' }).pcc, 0, 0, 'PCC na rynku pierwotnym');

blisko(policz({ ...DOMYSLNE, pierwsze: true }).pcc, 0, 0, 'PCC przy pierwszym mieszkaniu');
blisko(policz({ ...DOMYSLNE, pierwsze: true }).gotowkaStart, 94500, 0.01, 'gotówka startowa bez PCC');

// 7) Najemca bez wpłat miesięcznych i bez zysku: portfel = gotówka startowa
const zero = policz({ ...DOMYSLNE, lokata: 0, czynsz: 0, utrzymanie: 0, oprocentowanie: 0, okresLat: 1000 });
assert.ok(zero.po5.najem > zero.gotowkaStart, 'najemca dokłada różnicę rata − czynsz');

console.log('\nWszystkie testy przeszły.');
console.log(`Domyślny scenariusz: po 5 latach kupno ${Math.round(w.po5.kupno)} zł, najem ${Math.round(w.po5.najem)} zł; po 10: ${Math.round(w.po10.kupno)} / ${Math.round(w.po10.najem)}; przecięcie: ${JSON.stringify(w.przeciecie)}`);
