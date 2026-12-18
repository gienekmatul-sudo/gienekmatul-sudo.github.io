/**
 * Automatyczny link Google Meet dla rezerwacji ONLINE
 * Konto: ekspertjakubmatul@gmail.com, projekt Apps Script "Rezerwacje – automatyczny Meet".
 *
 * Co robi: co 5 minut przegląda nadchodzące rezerwacje z harmonogramu
 * „Konsultacja kredytowa — w biurze ... lub online ...”. Jeśli klient w polu
 * „Forma spotkania” wpisał coś w stylu „online / zdalnie / Meet”, skrypt dodaje
 * do wydarzenia link Google Meet i zapisuje je z powiadomieniem gości:
 * klient dostaje od Google zaktualizowane zaproszenie z linkiem.
 * Rezerwacje „w biurze” zostają bez zmian.
 *
 * Uruchomienie: raz wybrać funkcję `instaluj` i kliknąć „Uruchom”
 * (ustawia wyzwalacz co 5 minut). Wymaga usługi zaawansowanej „Google Calendar API” (Calendar).
 */

const CONFIG = {
  // fragment tytułu wydarzeń tworzonych przez harmonogram rezerwacji
  TYTUL: 'Konsultacja kredytowa',
  // etykieta pola z formularza rezerwacji
  POLE: 'Forma spotkania',
  // słowa oznaczające spotkanie online (porównanie bez wielkości liter i polskich znaków)
  ONLINE: ['online', 'on-line', 'on line', 'onlajn', 'zdaln', 'meet', 'internet', 'wideo', 'video', 'kamer', 'teams', 'zoom', 'skype', 'komputer'],
  // słowa oznaczające spotkanie w biurze (gdy występują, link NIE jest dodawany)
  BIURO: ['biur', 'stacjonar', 'osobisc', 'na miejscu', 'monte', 'cassino', 'open house'],
  DNI_DO_PRZODU: 90,
  // adres, na który idzie powiadomienie, gdy odpowiedź klienta jest niejasna
  POWIADOM: 'ekspertjakubmatul@gmail.com',
};

/** Główna funkcja uruchamiana przez wyzwalacz. */
function sprawdzRezerwacje() {
  const teraz = new Date();
  const props = PropertiesService.getScriptProperties();
  const zrobione = JSON.parse(props.getProperty('zrobione') || '{}');

  const wynik = Calendar.Events.list('primary', {
    timeMin: teraz.toISOString(),
    timeMax: new Date(teraz.getTime() + CONFIG.DNI_DO_PRZODU * 864e5).toISOString(),
    updatedMin: new Date(teraz.getTime() - 3 * 864e5).toISOString(),
    singleEvents: true,
    showDeleted: false,
    maxResults: 250,
  });

  (wynik.items || []).forEach(function (ev) {
    if (zrobione[ev.id]) return;
    if (!(ev.summary || '').includes(CONFIG.TYTUL)) return;
    if (ev.hangoutLink || ev.conferenceData) return;
    if (ev.status === 'cancelled') return;

    const odpowiedz = wyciagnijOdpowiedz(ev.description || '');
    if (odpowiedz === null) return; // brak pola – nie ruszamy

    const forma = rozpoznajForme(odpowiedz);
    if (forma === 'biuro') {
      zrobione[ev.id] = 'biuro ' + teraz.toISOString();
      return;
    }
    if (forma === 'niejasne') {
      powiadomONiejasnej(ev, odpowiedz);
      zrobione[ev.id] = 'niejasne ' + teraz.toISOString();
      return;
    }

    Calendar.Events.patch(
      {
        conferenceData: {
          createRequest: {
            requestId: Utilities.getUuid(),
            conferenceSolutionKey: { type: 'hangoutsMeet' },
          },
        },
        location: 'Online – Google Meet (link w zaproszeniu)',
      },
      'primary',
      ev.id,
      { conferenceDataVersion: 1, sendUpdates: 'all' }
    );
    zrobione[ev.id] = 'meet ' + teraz.toISOString();
    console.log('Dodano Meet: ' + ev.summary + ' | ' + (ev.start.dateTime || ev.start.date) + ' | odpowiedź: ' + odpowiedz);
  });

  // porządki: usuń wpisy starsze niż 120 dni
  const granica = teraz.getTime() - 120 * 864e5;
  Object.keys(zrobione).forEach(function (k) {
    const d = Date.parse(String(zrobione[k]).split(' ')[1]);
    if (d && d < granica) delete zrobione[k];
  });
  props.setProperty('zrobione', JSON.stringify(zrobione));
}

/** Wyciąga z opisu wydarzenia odpowiedź z pola „Forma spotkania”. Zwraca null, gdy pola nie ma. */
function wyciagnijOdpowiedz(opis) {
  const tekst = opis
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  const linie = tekst.split('\n').map(function (l) { return l.trim(); }).filter(String);
  for (let i = 0; i < linie.length; i++) {
    if (linie[i].indexOf(CONFIG.POLE) !== -1) {
      // Google zapisuje: "<b>Forma spotkania: w biurze czy online?</b>\n<odpowiedź>"
      // -> odpowiedź po znaku zapytania w tej samej linii albo w następnej linii
      const poEtykiecie = linie[i].slice(linie[i].indexOf(CONFIG.POLE)).replace(/^[^?]*\?/, '').trim();
      return poEtykiecie || linie[i + 1] || '';
    }
  }
  return null;
}

function normalizuj(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
}

/** Zwraca 'online', 'biuro' albo 'niejasne' (brak słów kluczowych lub oba rodzaje naraz). */
function rozpoznajForme(odpowiedz) {
  const t = normalizuj(odpowiedz);
  const online = CONFIG.ONLINE.some(function (w) { return t.indexOf(normalizuj(w)) !== -1; });
  const biuro = CONFIG.BIURO.some(function (w) { return t.indexOf(normalizuj(w)) !== -1; });
  if (online && !biuro) return 'online';
  if (biuro && !online) return 'biuro';
  return 'niejasne';
}

/** Mail do właściciela: rezerwacja z niejasną odpowiedzią o formie spotkania. */
function powiadomONiejasnej(ev, odpowiedz) {
  const start = new Date(ev.start.dateTime || ev.start.date);
  const kiedy = Utilities.formatDate(start, 'Europe/Warsaw', 'dd.MM.yyyy, HH:mm');
  const klient = ((ev.summary || '').match(/\(([^()]*)\)\s*$/) || [])[1] || 'klient';
  const goscie = (ev.attendees || []).filter(function (a) { return !a.self && !a.organizer; })
    .map(function (a) { return a.email; }).join(', ');
  MailApp.sendEmail({
    to: CONFIG.POWIADOM,
    subject: 'Rezerwacja ' + kiedy + ' – ustal formę spotkania (' + klient + ')',
    body: [
      'Nowa rezerwacja konsultacji, ale z odpowiedzi nie wynika, czy w biurze, czy online.',
      '',
      'Termin: ' + kiedy,
      'Klient: ' + klient + (goscie ? ' (' + goscie + ')' : ''),
      'Odpowiedź w formularzu: „' + odpowiedz + '”',
      '',
      'Skontaktuj się z klientem. Jeśli spotkanie ma być online, otwórz wydarzenie w Kalendarzu',
      'i kliknij „Dodaj rozmowę wideo w Google Meet”, potem zapisz i wyślij gościom.',
      '',
      'Wydarzenie: ' + (ev.htmlLink || ''),
      '',
      '— automatyczny skrypt „Rezerwacje – automatyczny Meet”',
    ].join('\n'),
  });
  console.log('Powiadomienie o niejasnej odpowiedzi: ' + kiedy + ' | ' + odpowiedz);
}

/** Test: wysyła przykładowe powiadomienie na CONFIG.POWIADOM (do sprawdzenia, czy mail dochodzi). */
function testPowiadomienia() {
  const jutro = new Date(Date.now() + 864e5);
  powiadomONiejasnej({
    summary: 'Konsultacja kredytowa (TEST – przykładowy klient)',
    start: { dateTime: jutro.toISOString() },
    attendees: [],
    htmlLink: 'https://calendar.google.com/',
  }, 'obojętnie');
}

/** Jednorazowo: ustawia wyzwalacz co 5 minut. */
function instaluj() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'sprawdzRezerwacje') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sprawdzRezerwacje').timeBased().everyMinutes(5).create();
  sprawdzRezerwacje();
  console.log('Wyzwalacz ustawiony: co 5 minut.');
}

/** Diagnostyka: pokazuje tytuły i opisy ostatnich rezerwacji (do sprawdzenia formatu pola). */
function pokazRezerwacje() {
  const teraz = new Date();
  const wynik = Calendar.Events.list('primary', {
    timeMin: new Date(teraz.getTime() - 30 * 864e5).toISOString(),
    timeMax: new Date(teraz.getTime() + CONFIG.DNI_DO_PRZODU * 864e5).toISOString(),
    singleEvents: true,
    maxResults: 250,
    q: CONFIG.TYTUL,
  });
  (wynik.items || []).forEach(function (ev) {
    console.log(JSON.stringify({
      tytul: ev.summary, start: ev.start, meet: ev.hangoutLink || null,
      odpowiedz: wyciagnijOdpowiedz(ev.description || ''),
      opis: (ev.description || '').slice(0, 1500),
    }, null, 1));
  });
  console.log('Znaleziono: ' + (wynik.items || []).length);
}

/** Serwis: czyści pamięć obsłużonych rezerwacji (np. po zmianie reguł) i od razu sprawdza ponownie. */
function wyczyscPamiec() {
  PropertiesService.getScriptProperties().deleteProperty('zrobione');
  sprawdzRezerwacje();
  console.log('Pamięć wyczyszczona, rezerwacje sprawdzone ponownie.');
}
