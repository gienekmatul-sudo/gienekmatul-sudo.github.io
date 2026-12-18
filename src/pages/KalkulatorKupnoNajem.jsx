import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceDot } from 'recharts';
import { Slider } from '@/components/ui/slider';
import { policz, DOMYSLNE, MIASTA } from '@/lib/kupnoNajem';

const SITE = 'https://jakubmatul.pl';
const PATH = '/kalkulator-kupno-czy-najem';
const URL = `${SITE}${PATH}`;
const TITLE = 'Kalkulator: kupno czy najem mieszkania? | Jakub Matul';
const DESCRIPTION = 'Sprawdź, czy bardziej opłaca się kupić mieszkanie na kredyt, czy wynajmować i odkładać różnicę. Majątek po 5 i 10 latach, rata, odsetki i wykres. Bez logowania.';

const PHONE = '573 255 069';
const PHONE_LINK = 'tel:+48573255069';
const WHATSAPP = 'https://wa.me/48573255069';

const GREEN = '#2D6A4F';
const GRAPHITE = '#333533';

const nf0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nf1 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 2 });
// twarda spacja jako separator tysięcy, także dla liczb 4-cyfrowych (czytelniej w tabelach)
const grp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const zl = (v) => `${grp(String(Math.round(Math.abs(v))))} zł`;
const zlSigned = (v) => `${v < 0 ? '−' : ''}${zl(v)}`;
const tys = (v) => `${nf0.format(Math.round(v / 1000))} tys.`;
const pct = (v) => `${nf1.format(v)}%`;

const startowe = () => Object.fromEntries(Object.entries(DOMYSLNE).map(([k, v]) => [k, typeof v === 'number' ? String(v) : v]));

/* ---------- pole w stylu rubryki: podpis po lewej, wartość po prawej ---------- */
function Rubryka({ id, label, note, unit, value, onChange, step = 'any', thousands = false }) {
  const [focus, setFocus] = useState(false);
  const shown = !focus && thousands && value !== '' && !Number.isNaN(Number(value)) ? grp(String(value)) : value;
  return (
    <div className="py-3 border-b border-graphite/15">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] text-graphite">{label}</label>
        <div className="flex items-baseline gap-1.5 shrink-0">
          <input
            id={id}
            type={thousands && !focus ? 'text' : 'number'}
            inputMode="decimal"
            step={step}
            min="0"
            value={shown}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            onChange={(e) => onChange(e.target.value.replace(/\s| /g, ''))}
            className="w-28 bg-transparent text-right text-[17px] font-semibold tabular-nums text-graphite border-0 border-b border-transparent hover:border-graphite/30 focus:border-primary focus:outline-none px-0 py-0.5 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          {unit && <span className="text-sm text-graphite/55 w-16">{unit}</span>}
        </div>
      </div>
      {note && <p className="mt-1 text-[13px] text-graphite/55 leading-snug">{note}</p>}
    </div>
  );
}

function Wybor({ id, label, value, onChange, options }) {
  return (
    <div className="py-3 border-b border-graphite/15 flex items-baseline justify-between gap-4">
      <label htmlFor={id} className="text-[15px] text-graphite">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-right text-[17px] font-semibold text-graphite border-0 border-b border-transparent hover:border-graphite/30 focus:border-primary focus:outline-none pr-1 cursor-pointer">
        {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );
}

function Rozdzial({ nr, title, children }) {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="flex items-baseline gap-3 border-b-2 border-graphite pb-2">
        <span className="font-sans font-bold text-sm text-graphite/40 tabular-nums">{nr}</span>
        <span className="font-sans font-bold text-xl text-graphite">{title}</span>
      </h3>
      {children}
    </section>
  );
}

/* podpis przy końcu linii wykresu zamiast legendy */
const EndLabel = (name, color, last) => ({ x, y, index, value }) =>
  index === last ? (
    <text x={x + 8} y={y} dy={4} fill={color} fontSize={13} fontWeight={600}>
      {name} {tys(value)}
    </text>
  ) : null;

function TooltipWykresu({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const k = payload.find((p) => p.dataKey === 'kupno')?.value ?? 0;
  const n = payload.find((p) => p.dataKey === 'najem')?.value ?? 0;
  return (
    <div className="bg-white border border-graphite/20 px-3 py-2 text-[13px] tabular-nums shadow-sm">
      <div className="font-semibold mb-1">{label === 0 ? 'Na start' : `Po ${label} ${label === 1 ? 'roku' : 'latach'}`}</div>
      <div className="flex justify-between gap-6"><span style={{ color: GREEN }}>Kupno</span><span>{zlSigned(k)}</span></div>
      <div className="flex justify-between gap-6"><span>Najem</span><span>{zlSigned(n)}</span></div>
    </div>
  );
}

const KalkulatorKupnoNajem = () => {
  const [we, setWe] = useState(startowe);
  const set = (k) => (v) => setWe((s) => ({ ...s, [k]: v }));
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const w = useMemo(() => policz(we, 30), [we]);
  const horyzont = String(we.horyzont) === '10' ? 10 : 5;
  const stan = horyzont === 10 ? w.po10 : w.po5;
  const roznica = stan.kupno - stan.najem;
  const kupnoLepsze = roznica >= 0;
  const dane = w.lata.slice(0, horyzont + 1).map((r) => ({ rok: r.rok, kupno: Math.round(r.kupno), najem: Math.round(r.najem) }));
  const wzrostCen = Number(String(we.wzrostCen).replace(',', '.')) || 0;
  const przeciecieWidoczne = w.przeciecie && w.przeciecie.rok <= horyzont ? dane[w.przeciecie.rok] : null;

  const dopowiedzenie = w.przeciecie
    ? w.przeciecie.kupnoWygrywaOd
      ? `Na starcie prowadzi najem, bo kupujący wydaje wkład, podatek i notariusza. Kupno wyprzedza najem w ${w.przeciecie.rok}. roku.`
      : `Najem wyprzedza kupno w ${w.przeciecie.rok}. roku.`
    : kupnoLepsze
      ? 'Przy tych założeniach kupno prowadzi od pierwszego roku.'
      : `Przy tych założeniach kupno nie dogania najmu nawet po ${w.maxLat} latach.`;

  const waTekst = encodeURIComponent(
    `Dzień dobry, policzyłem w kalkulatorze „kupno czy najem” (${we.miasto}): mieszkanie ${zl(Number(we.cena) || 0)}, wkład ${we.wkladProc}%, najem ${zl(Number(we.czynsz) || 0)} miesięcznie. Chciałbym policzyć to na moich liczbach.`
  );

  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Kalkulator kupno czy najem mieszkania', url: URL,
      applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'pl-PL',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' },
      provider: { '@type': 'FinancialService', '@id': `${SITE}/#business`, name: 'Jakub Matul - ekspert kredytowy' },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Kalkulator kupno czy najem', item: URL },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE}/images/og-jakub-matul.jpg`} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        {schema.map((s, i) => <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>)}
      </Helmet>

      <main className="bg-[#FBFAF7] pt-24 pb-28 md:pb-20 text-graphite">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <nav aria-label="Ścieżka nawigacji" className="text-[13px] text-graphite/55 pt-4">
            <Link to="/" className="hover:text-primary underline-offset-4 hover:underline">Strona główna</Link>
            <span className="mx-2">/</span>
            <span>Kalkulator</span>
          </nav>

          <header className="mt-6 md:mt-10 max-w-3xl">
            <h1 className="font-sans font-bold tracking-tight text-[34px] leading-[1.1] md:text-[52px] text-graphite">Kupić czy wynajmować?</h1>
            <p className="mt-4 text-lg md:text-xl text-graphite/75 leading-relaxed">
              Klienci pytają mnie o to co tydzień. Wpisz swoje liczby, a kalkulator porówna dwie drogi: kredyt na mieszkanie
              albo najem i odkładanie pieniędzy, które poszłyby na wkład i ratę.
            </p>
          </header>

          {/* pasek wyniku na telefonie */}
          <a href="#wynik" className="lg:hidden sticky top-[80px] z-30 mt-6 -mx-5 px-5 py-2.5 flex items-baseline justify-between bg-graphite text-white text-sm tabular-nums">
            <span>Po {horyzont} latach</span>
            <span><span className="text-white/60">{kupnoLepsze ? 'kupno' : 'najem'} lepsze o </span><b>{zl(roznica)}</b></span>
          </a>

          <div className="mt-8 md:mt-12 grid lg:grid-cols-[400px_minmax(0,1fr)] gap-x-16 gap-y-12 items-start">
            {/* ---------------- ZAŁOŻENIA ---------------- */}
            <div>
              <Rozdzial nr="01" title="Mieszkanie">
                <Wybor id="miasto" label="Miasto" value={we.miasto} onChange={set('miasto')} options={MIASTA} />
                <Rubryka id="cena" label="Cena" unit="zł" step="1000" thousands value={we.cena} onChange={set('cena')} />
                <Wybor id="rynek" label="Rynek" value={we.rynek} onChange={set('rynek')}
                  options={[{ value: 'wtorny', label: 'wtórny' }, { value: 'pierwotny', label: 'pierwotny' }]} />
                {we.rynek !== 'pierwotny' && (
                  <label className="flex items-start gap-3 py-3 border-b border-graphite/15 cursor-pointer select-none">
                    <input type="checkbox" checked={!!we.pierwsze} onChange={(e) => set('pierwsze')(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary" />
                    <span className="text-[15px]">
                      Pierwsze mieszkanie, bez podatku PCC
                      <span className="block mt-0.5 text-[13px] text-graphite/55 leading-snug">
                        {we.pierwsze
                          ? 'Kupujący pierwsze mieszkanie jest zwolniony z 2% PCC. Warunki zwolnienia sprawdzam przed podpisaniem umowy.'
                          : `Bez zwolnienia PCC to ${zl(w.pcc)}.`}
                      </span>
                    </span>
                  </label>
                )}
              </Rozdzial>

              <Rozdzial nr="02" title="Kredyt">
                <Rubryka id="wklad" label="Wkład własny" unit="%" step="1" value={we.wkladProc} onChange={set('wkladProc')}
                  note={`${zl(w.wklad)} gotówki, kredyt ${zl(w.kredyt)}`} />
                <label className="flex items-start gap-3 py-3 border-b border-graphite/15 cursor-pointer select-none">
                  <input type="checkbox" checked={!!we.rkm}
                    onChange={(e) => setWe((s) => ({ ...s, rkm: e.target.checked, wkladProc: e.target.checked ? '0' : String(DOMYSLNE.wkladProc) }))}
                    className="mt-1 h-4 w-4 accent-primary" />
                  <span className="text-[15px]">
                    Kredyt z rodzinnym kredytem mieszkaniowym
                    {we.rkm && (
                      <span className="block mt-1 text-[13px] text-graphite/60 leading-snug">
                        Gwarancja BGK pokrywa {zl(w.gwarancjaBGK)} brakującego wkładu (do 20% ceny, najwyżej 100&nbsp;000&nbsp;zł).
                        {w.brakWkladu > 0 && <> Do 20% zostaje {zl(w.brakWkladu)}.</>}{' '}
                        Program ma limity cen, więc sprawdzam to przy każdym kliencie.{' '}
                        <Link to="/blog/programy-wsparcia-mieszkaniowe-2026-szczecin" className="text-primary underline underline-offset-2">Więcej o programie</Link>
                      </span>
                    )}
                  </span>
                </label>
                <Rubryka id="oproc" label="Oprocentowanie" unit="%" step="0.01" value={we.oprocentowanie} onChange={set('oprocentowanie')} />
                <Rubryka id="okres" label="Okres spłaty" unit="lat" step="1" value={we.okresLat} onChange={set('okresLat')} />
              </Rozdzial>

              <Rozdzial nr="03" title="Najem">
                <Rubryka id="czynsz" label="Czynsz najmu" unit="zł/mies." step="50" thousands value={we.czynsz} onChange={set('czynsz')}
                  note="Tylko część dla właściciela. Czynsz administracyjny i media płaci się w obu wariantach." />
                <Rubryka id="wzrostCzynszu" label="Podwyżka czynszu" unit="% rocznie" step="0.5" value={we.wzrostCzynszu} onChange={set('wzrostCzynszu')} />
              </Rozdzial>

              <Rozdzial nr="04" title="Ceny mieszkań">
                <div className="py-4 border-b border-graphite/15">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px]">Wzrost cen rocznie</span>
                    <span className="text-[17px] font-semibold tabular-nums">{pct(wzrostCen)}</span>
                  </div>
                  <Slider min={-5} max={10} step={0.5} value={[wzrostCen]} onValueChange={([v]) => set('wzrostCen')(String(v))}
                    aria-label="Wzrost cen mieszkań rocznie" className="mt-4" />
                  <div className="mt-3 flex gap-4 text-[13px]">
                    {[0, 2.5, 5].map((v) => (
                      <button key={v} type="button" onClick={() => set('wzrostCen')(String(v))}
                        className={`underline-offset-4 ${wzrostCen === v ? 'text-graphite font-semibold underline' : 'text-graphite/55 hover:text-graphite hover:underline'}`}>
                        {v === 0 ? 'ceny stoją (0%)' : pct(v)}
                      </button>
                    ))}
                  </div>
                </div>
              </Rozdzial>

              <details className="mt-8 group">
                <summary className="cursor-pointer list-none flex items-baseline justify-between border-b-2 border-graphite pb-2">
                  <span className="flex items-baseline gap-3">
                    <span className="font-sans font-bold text-sm text-graphite/40 tabular-nums">05</span>
                    <span className="font-sans font-bold text-xl">Pozostałe założenia</span>
                  </span>
                  <span className="text-[13px] text-graphite/55 group-open:hidden">pokaż</span>
                  <span className="text-[13px] text-graphite/55 hidden group-open:inline">ukryj</span>
                </summary>
                <Rubryka id="lokata" label="Lokata lub obligacje" unit="% brutto" step="0.05" value={we.lokata} onChange={set('lokata')}
                  note="Na tym procencie pracują oszczędności osoby, która wynajmuje." />
                <Rubryka id="belka" label="Podatek Belki" unit="%" step="1" value={we.belka} onChange={set('belka')} />
                {we.rynek !== 'pierwotny' && !we.pierwsze && (
                  <Rubryka id="pcc" label="Podatek PCC" unit="%" step="0.5" value={we.pcc} onChange={set('pcc')} note={zl(w.pcc)} />
                )}
                <Rubryka id="notariusz" label="Notariusz i opłaty" unit="zł" step="100" thousands value={we.notariusz} onChange={set('notariusz')} />
                <Rubryka id="utrzymanie" label="Utrzymanie mieszkania" unit="zł/mies." step="10" value={we.utrzymanie} onChange={set('utrzymanie')}
                  note="Ponad czynsz administracyjny: drobne remonty, ubezpieczenie, podatek od nieruchomości." />
                <Rubryka id="wyjscie" label="Koszt sprzedaży" unit="%" step="0.5" value={we.kosztWyjscia} onChange={set('kosztWyjscia')}
                  note="Pośrednik i opłaty, gdybyś chciał sprzedać mieszkanie." />
                <button type="button" onClick={() => setWe(startowe())} className="mt-4 text-[13px] text-graphite/55 underline underline-offset-4 hover:text-graphite">
                  Wróć do wartości domyślnych
                </button>
              </details>
            </div>

            {/* ---------------- WYNIK ---------------- */}
            <div id="wynik" className="lg:sticky lg:top-28 scroll-mt-28">
              <div className="flex items-baseline justify-between border-b-2 border-graphite pb-2">
                <h2 className="font-sans font-bold text-xl">Wynik</h2>
                <div className="text-[13px] tabular-nums" role="group" aria-label="Horyzont">
                  <span className="text-graphite/55">horyzont</span>
                  {[5, 10].map((h) => (
                    <button key={h} type="button" onClick={() => set('horyzont')(String(h))} aria-pressed={horyzont === h}
                      className={`ml-3 underline-offset-4 ${horyzont === h ? 'font-semibold underline' : 'text-graphite/55 hover:underline'}`}>
                      {h} lat
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-6 font-sans text-[28px] md:text-[40px] leading-[1.2] tracking-tight" aria-live="polite">
                Po {horyzont} latach {kupnoLepsze ? 'kupno' : 'najem'} wychodzi lepiej o{' '}
                <span className={kupnoLepsze ? 'text-primary' : 'text-graphite'} style={{ boxShadow: `inset 0 -0.18em 0 ${kupnoLepsze ? '#B7E4C7' : '#e7e5e4'}` }}>
                  {zl(roznica)}
                </span>.
              </p>
              <p className="mt-3 text-graphite/70 leading-relaxed max-w-xl">
                Kupujący ma wtedy {zlSigned(stan.kupno)} majątku (mieszkanie po sprzedaży minus kredyt do spłaty),
                a wynajmujący {zlSigned(stan.najem)} oszczędności. {dopowiedzenie}
              </p>

              <div className="mt-8 h-64 md:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dane} margin={{ top: 24, right: 110, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="#e7e5e4" />
                    <XAxis dataKey="rok" tickLine={false} axisLine={{ stroke: '#a8a29e' }} tick={{ fontSize: 12, fill: '#78716c' }}
                      tickFormatter={(v) => (v === 0 ? 'start' : `${v}. rok`)} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#78716c' }} width={58} tickFormatter={tys} />
                    <Tooltip content={<TooltipWykresu />} cursor={{ stroke: '#a8a29e', strokeDasharray: '2 3' }} />
                    <Line dataKey="najem" name="Najem" stroke={GRAPHITE} strokeWidth={2} strokeDasharray="5 4" dot={false} isAnimationActive={false}
                      label={EndLabel('Najem', GRAPHITE, dane.length - 1)} />
                    <Line dataKey="kupno" name="Kupno" stroke={GREEN} strokeWidth={2.5} dot={false} isAnimationActive={false}
                      label={EndLabel('Kupno', GREEN, dane.length - 1)} />
                    {przeciecieWidoczne && (
                      <ReferenceDot x={przeciecieWidoczne.rok} y={przeciecieWidoczne.kupno} r={4} fill="#FBFAF7" stroke={GREEN} strokeWidth={2}
                        label={{ value: 'tu kupno wyprzedza najem', position: 'top', fontSize: 12, fill: '#57534e', offset: 10 }} />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <table className="mt-8 w-full text-[15px] tabular-nums">
                <thead>
                  <tr className="text-[13px] text-graphite/55 border-b border-graphite/30">
                    <th className="text-left font-normal py-2">Majątek netto</th>
                    <th className="text-right font-normal py-2">po 5 latach</th>
                    <th className="text-right font-normal py-2">po 10 latach</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-graphite/15"><td className="py-2.5">Kupno</td><td className="text-right">{zlSigned(w.po5.kupno)}</td><td className="text-right">{zlSigned(w.po10.kupno)}</td></tr>
                  <tr className="border-b border-graphite/15"><td className="py-2.5">Najem</td><td className="text-right">{zlSigned(w.po5.najem)}</td><td className="text-right">{zlSigned(w.po10.najem)}</td></tr>
                  <tr className="border-b border-graphite/15 font-semibold"><td className="py-2.5">Różnica</td><td className="text-right">{zlSigned(w.po5.kupno - w.po5.najem)}</td><td className="text-right">{zlSigned(w.po10.kupno - w.po10.najem)}</td></tr>
                  <tr className="text-graphite/60"><td className="py-2.5">Zostaje kredytu</td><td className="text-right">{zl(w.po5.saldo)}</td><td className="text-right">{zl(w.po10.saldo)}</td></tr>
                </tbody>
              </table>

              {/* rata */}
              <div className="mt-10 grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="text-[13px] text-graphite/55">Rata miesięczna</div>
                  <div className="mt-1 font-sans font-bold text-[32px] tabular-nums">{nf2.format(w.rata)}&nbsp;zł</div>
                  <div className="text-[13px] text-graphite/55">raty równe, kredyt {zl(w.kredyt)}</div>
                </div>
                <div>
                  <div className="text-[13px] text-graphite/55">Z pierwszej raty idzie</div>
                  <div className="mt-3 flex h-2 w-full bg-[#e7e5e4]" aria-hidden="true">
                    <div style={{ width: `${w.odsetki1Proc}%`, background: GRAPHITE }} />
                    <div style={{ width: `${w.kapital1Proc}%`, background: GREEN }} />
                  </div>
                  <div className="mt-2 text-[14px] leading-relaxed tabular-nums">
                    <div><b>{zl(w.odsetki1)}</b> na odsetki ({pct(Math.round(w.odsetki1Proc * 10) / 10)})</div>
                    <div className="text-primary"><b>{zl(w.kapital1)}</b> na spłatę mieszkania ({pct(Math.round(w.kapital1Proc * 10) / 10)})</div>
                  </div>
                </div>
              </div>
              <p className="mt-6 text-[14px] text-graphite/60 leading-relaxed">
                Na start kupujący wydaje {zl(w.gotowkaStart)}: wkład {zl(w.wklad)}{w.pcc > 0 ? `, PCC ${zl(w.pcc)}` : ''} i notariusz {zl(w.notariusz)}.
                W wariancie najmu te pieniądze od pierwszego dnia leżą na lokacie.
              </p>

              {/* kontakt */}
              <div className="mt-12 border-t-2 border-graphite pt-6 flex gap-5">
                <img src="/images/jakub-matul-portret.webp" alt="Jakub Matul" width="72" height="72" loading="lazy"
                  className="w-16 h-16 md:w-[72px] md:h-[72px] object-cover object-top shrink-0" />
                <div>
                  <h2 className="font-sans font-bold text-2xl leading-tight">Policz to na moich liczbach</h2>
                  <p className="mt-2 text-graphite/75 leading-relaxed">
                    Kalkulator pokazuje kierunek. Ile realnie pożyczy Ci bank i na jaki procent, zależy od Twojej zdolności
                    i ofert z danego miesiąca. To sprawdzam na bezpłatnej konsultacji.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
                    <a href={PHONE_LINK} className="font-semibold bg-primary text-white px-4 py-2.5 hover:bg-primary-dark">Zadzwoń: {PHONE}</a>
                    <a href={`${WHATSAPP}?text=${waTekst}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Napisz na WhatsApp</a>
                    <Link to="/#contact" className="font-semibold text-primary underline underline-offset-4">Formularz kontaktowy</Link>
                  </div>
                  <p className="mt-3 text-[13px] text-graphite/55">Jakub Matul, ekspert kredytowy, Szczecin</p>
                </div>
              </div>

              <p className="mt-8 text-[13px] text-graphite/55">
                Obliczenia poglądowe, nie stanowią oferty ani doradztwa. Wynik zależy od założeń.
              </p>
            </div>
          </div>

          {/* jak liczy */}
          <section className="mt-20 max-w-3xl border-t border-graphite/20 pt-10">
            <h2 className="font-sans font-bold text-2xl md:text-3xl">Jak to jest liczone</h2>
            <div className="mt-5 space-y-4 text-graphite/80 leading-relaxed text-[16px]">
              <p>
                <b>Kupno.</b> Bierzesz kredyt w ratach równych na cenę mieszkania minus wkład. Po kilku latach liczę, ile jest warte mieszkanie
                przy założonym wzroście cen, odejmuję koszt sprzedaży i kredyt, który został do spłaty. To jest majątek kupującego.
              </p>
              <p>
                <b>Najem.</b> Wkład, PCC i notariusz zostają w kieszeni i od razu idą na lokatę albo obligacje. Co miesiąc dokładasz do tego różnicę
                między kosztem własnego mieszkania (rata plus utrzymanie) a czynszem najmu. Czynsz rośnie raz w roku, od odsetek odliczam podatek Belki.
              </p>
              <p>
                Bywa, że najem kosztuje więcej niż rata. Wtedy różnicę odkłada kupujący, na tych samych warunkach. Inaczej porównanie byłoby nieuczciwe wobec kupna.
              </p>
              <p className="text-[14px] text-graphite/60">
                Czego tu nie ma: prowizji i ubezpieczeń wymaganych przez bank, zmian oprocentowania w trakcie spłaty, podatku od sprzedaży mieszkania
                przed upływem 5 lat. Te rzeczy liczę już indywidualnie.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default KalkulatorKupnoNajem;
