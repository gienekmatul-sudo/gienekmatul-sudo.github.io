# jakubmatul.pl – strona Jakub Matul, ekspert kredytowy Szczecin

Kod źródłowy strony przeniesiony z **Hostinger Horizons** (eksport z 30.09.2026) do samodzielnego
projektu **React 18 + Vite 7 + Tailwind CSS 3**. Strona nie zależy już od Horizons – buduje się
lokalnie i wgrywa na dowolny hosting (docelowo **cyber_Folks**, patrz `WDROZENIE-cyberfolks.md`).

## Szybki start

```bash
npm install        # raz, instaluje zależności (Node.js 20+)
npm run dev        # podgląd deweloperski: http://localhost:3000
npm run build      # buduje stronę do katalogu dist/
npm run preview    # podgląd zbudowanej wersji z dist/
```

Na hosting wgrywa się **zawartość katalogu `dist/`** (łącznie z ukrytym plikiem `.htaccess`).

## Struktura

```
jakubmatul-site/
├── index.html              # szkielet HTML: title, meta, canonical, Open Graph, GA4, JSON-LD, skrypt kalendarza Google
├── src/
│   ├── App.jsx             # trasy (react-router): /, /blog/<slug>, /dziekuje
│   ├── pages/              # Home.jsx + 9 wpisów bloga (BlogPost*.jsx) + ThankYou.jsx
│   ├── components/         # sekcje strony głównej (Hero, About, ProcessSteps, TestimonialsSection,
│   │                       #   Services, BankCarousel, Blog, FAQ, Contact, ContactForm, Footer, CookieConsent ...)
│   ├── components/ui/      # komponenty shadcn/Radix (przyciski, akordeon, toast ...)
│   ├── data/blogPosts.js   # lista wpisów bloga (tytuł, data, opis, obraz, slug)
│   ├── lib/                # cookieConsent.js, utils.js, performance.js
│   └── index.css           # Tailwind + zmienne kolorów + import fontów Lato / Playfair Display
├── public/                 # kopiowane 1:1 do dist/
│   ├── .htaccess           # przekierowania SPA, HTTPS, cache – konfiguracja pod cyber_Folks (LiteSpeed/Apache)
│   ├── favicon.png         # firmowa ikona „JM"
│   ├── images/             # WSZYSTKIE obrazy strony jako WebP (generowane skryptem z images-src/) + og-jakub-matul.jpg
│   ├── uslugi/             # statyczne podstrony usług (hub + 4 strony) – zwykły HTML
│   ├── opinie.html         # statyczna strona opinii (6 opinii Google, te same co na stronie głównej)
│   ├── css/strony.css      # wspólny styl statycznych podstron
│   ├── robots.txt, sitemap.xml
│   └── llms.txt            # generowany automatycznie przy buildzie (tools/generate-llms.js)
├── images-src/             # ORYGINAŁY obrazów (png/jpg) – źródło dla optymalizacji, nie trafiają na hosting
├── tools/generate-llms.js  # generator llms.txt (lista stron dla AI)
├── tools/prerender.mjs     # po buildzie zapisuje gotowy HTML strony głównej i wpisów bloga (dla robotów AI bez JS)
├── tools/pack-dist.py      # pakuje dist/ do ZIP-a do wgrania (ścieżki "/", uprawnienia 644/755, prawdziwe daty)
├── tools/optimize-images.mjs # konwersja images-src/ -> public/images/*.webp + og-jakub-matul.jpg (npm run images)
├── tailwind.config.js, postcss.config.js, vite.config.js, components.json, jsconfig.json
└── dist/                   # wynik buildu (nie edytować ręcznie)
```

## Gdzie co edytować

| Chcę zmienić | Plik |
|---|---|
| Teksty sekcji strony głównej | `src/components/<Sekcja>.jsx` (np. `Hero.jsx`, `About.jsx`, `FAQ.jsx`, `Contact.jsx`) |
| Opinie klientów | `src/components/TestimonialsSection.jsx` **i** `public/opinie.html` (ta sama treść w dwóch miejscach) |
| Dane kontaktowe, godziny, stopka | `src/components/Contact.jsx`, `Footer.jsx`, `MobileFooterBar.jsx`, JSON-LD w `index.html`, stopki w `public/uslugi/*.html` i `public/opinie.html` |
| Linki do rezerwacji (Google Calendar) | `src/components/Hero.jsx`, `CTASection.jsx`, `Contact.jsx` oraz przyciski w `public/uslugi/*.html`, `public/opinie.html` |
| Nowy wpis bloga | 1) dodaj wpis w `src/data/blogPosts.js`, 2) utwórz `src/pages/BlogPost<Nazwa>.jsx` (wzoruj się na istniejącym), 3) dodaj trasę w `src/App.jsx`, 4) dopisz URL do `public/sitemap.xml` |
| Obrazy | wrzuć oryginał (png/jpg) do `images-src/`, uruchom `npm run images` (powstaje `public/images/nazwa.webp`) i odwołaj się jako `/images/nazwa.webp`. Rozmiary i jakość dobiera skrypt `tools/optimize-images.mjs` po prefiksie nazwy (`logo-`, `blog-` ...) |
| Loga banków | `src/components/BankCarousel.jsx` + pliki `public/images/logo-*.png` |
| Podstrony usług | `public/uslugi/*.html` (zwykły HTML, styl w `public/css/strony.css`) |
| Landing page pod reklamy Meta | `public/rodzinny-kredyt-mieszkaniowy.html` (adres `/rodzinny-kredyt-mieszkaniowy`, noindex). ID piksela: `META_PIXEL_ID` w skrypcie na dole. **Limity ceny za m² trzeba aktualizować co kwartał** (bgk.pl) |
| Title / description / Open Graph strony głównej | `index.html` (oraz `<Helmet>` w `src/pages/Home.jsx`) |
| Google Analytics | identyfikator `G-KSDRZ89LWG` w `index.html` |
| Formularz „oddzwonię” | endpoint Formspree w `src/components/ContactForm.jsx` |
| Baner cookies | `src/components/CookieConsent.jsx`, `CookieSettings.jsx`, `src/lib/cookieConsent.js` |

Po każdej zmianie: `npm run build` i wgranie `dist/` na hosting.

## Co zmieniono względem eksportu z Horizons

- Usunięto wtyczki edytora Horizons (visual-editor, session-journal, pocketbase-auth, site-pages) i skrypty
  wstrzykiwane do `index.html`, które raportowały błędy do edytora (`window.parent.postMessage`).
- Usunięto nieużywany moduł `src/lib/email.js` (Resend, tryb symulacji) oraz plik `.env.local` z kluczem
  Resend. Formularz kontaktowy używa Formspree i działa bez zmian.
- Usunięto zbędne zależności (`resend`, `esbuild`, `@babel/*`, eslint-owe wtyczki Horizons, `knip`, `concurrently`).
- Wszystkie obrazy (wcześniej ładowane z `horizons-cdn.hostinger.com`, `images.hostinger.com` i Unsplash) są teraz
  lokalnie pod opisowymi nazwami i zoptymalizowane do WebP: 9,7 MB oryginałów → 1,2 MB (portret 1,3 MB → 87 KB,
  okładki bloga 1–2,3 MB → 22–195 KB). Oryginały leżą w `images-src/`, do og:image służy `og-jakub-matul.jpg` (1200×630).
- `index.html`: usunięto `meta generator Hostinger Horizons`, dodano favicon, canonical, Open Graph / Twitter,
  `theme-color`. JSON-LD, GA4 i skrypt kalendarza Google zachowane 1:1.
- Dodano `robots.txt`, `sitemap.xml`, nowy `.htaccess` (HTTPS + bez www, fallback SPA, cache, nagłówki).
- Dołączono statyczne podstrony usług i opinii z wcześniejszego klonu (czerwiec 2026), odświeżone do
  aktualnego wyglądu, podlinkowane z kart usług, sekcji „jak pomagam” i stopki.
- `tools/generate-llms.js`: poprawka, żeby skrypt uruchamiał się także na Windows.

## Integracje (konta oryginalnej strony – bez zmian)

- Google Analytics 4: `G-KSDRZ89LWG`
- Formspree (formularz kontaktowy): `https://formspree.io/f/xdaggnbb` → po wysłaniu przekierowanie na `/dziekuje`
- Google Calendar (rezerwacje): biuro `https://calendar.app.google/tHMy7FNjjfU8JFMG9`, online `https://calendar.app.google/EkyiZWu2Cs7DFNKK8`
- Mapa Google (iframe) w sekcji kontakt, linki do profilu w Google (share.google) w stopce

## Gotowy HTML dla robotów AI (od 25.10.2026)

`npm run build` po zbudowaniu aplikacji uruchamia `tools/prerender.mjs`. Skrypt otwiera stronę główną i każdy
wpis bloga w zainstalowanym Chrome (tryb bez okna, `puppeteer-core`) i zapisuje gotowy HTML:
`dist/index.html` oraz `dist/blog/<slug>.html`. Pusty szkielet aplikacji trafia do `dist/spa.html`.

- Roboty bez JavaScriptu (ChatGPT / OAI-SearchBot, Perplexity, Claude) widzą pełną treść, tytuł, opis,
  adres kanoniczny i dane strukturalne każdej strony.
- Dla ludzi nic się nie zmienia: zapisana treść jest ukryta (`data-prerendered`), dopóki React nie narysuje strony.
- `.htaccess` podaje `/blog/<slug>.html` pod adresem `/blog/<slug>`, pozostałe ścieżki (np. `/dziekuje`) dostają `spa.html`.
- Nowy wpis bloga z trasą w `src/App.jsx` zostanie zapisany automatycznie. Wymagany jest Chrome lub Edge
  na komputerze, na którym robisz build (ścieżkę można wskazać zmienną `CHROME_PATH`).
