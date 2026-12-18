import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { BOOKING_OFFICE_URL } from '@/lib/booking';

const SITE = 'https://jakubmatul.pl';
const PATH = '/kalkulator-zdolnosci-kredytowej';
const URL = `${SITE}${PATH}`;
const TITLE = 'Kalkulator zdolności kredytowej – ile pożyczy Ci bank | Jakub Matul';
const DESCRIPTION = 'Sprawdź, ile pożyczy Ci bank przy Twoich dochodach i zobowiązaniach, i zobacz pasujące oferty kredytów hipotecznych. Wynik omówisz bezpłatnie z ekspertem kredytowym w Szczecinie.';

const PHONE = '573 255 069';
const PHONE_LINK = 'tel:+48573255069';
const WHATSAPP = 'https://wa.me/48573255069';

const WIDGET_SRC = 'https://embed.lendi.pl/widget.js';
const WIDGET_QUERY = '&primaryColor=%232D6A4F&secondaryColor=%23333533&dark=false&agentId=25804&description=W%20razie%20pyta%C5%84%20lub%20w%C4%85tpliwo%C5%9Bci%20zach%C4%99cam%20do%20skorzystania%20z%20bezp%C5%82atnej%20konsultacji%20w%20moim%20%E2%98%95%20biurze%20lub%20%F0%9F%91%A8%E2%80%8D%F0%9F%92%BB%20online.&mode=0&utm_owner=25804&utm_fp_source_id=1691&utm_fp_partner_id=1933';

// Skrypt dostawcy przy starcie jednorazowo wyszukuje kontenery .lendi-widget
// i wstawia w nie iframe (potem nie obserwuje już strony). Dlatego wstawiamy
// go od nowa przy każdym wejściu na podstronę, PO narysowaniu kontenera przez
// Reacta. tools/prerender.mjs usuwa ten skrypt z gotowego HTML - inaczej
// uruchomiłby się na kopii z prerenderu, którą React zaraz podmienia.
function useLendiScript() {
	useEffect(() => {
		document.querySelectorAll(`script[src="${WIDGET_SRC}"]`).forEach((el) => el.remove());
		const s = document.createElement('script');
		s.src = WIDGET_SRC;
		s.async = true;
		document.body.appendChild(s);
		return () => s.remove();
	}, []);
}

const schema = [
	{
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: TITLE,
		description: DESCRIPTION,
		url: URL,
		inLanguage: 'pl-PL',
		isPartOf: { '@type': 'WebSite', name: 'Jakub Matul – ekspert kredytowy Szczecin', url: SITE },
	},
	{
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${SITE}/` },
			{ '@type': 'ListItem', position: 2, name: 'Porównywarki', item: `${SITE}/porownywarki` },
			{ '@type': 'ListItem', position: 3, name: 'Kalkulator zdolności kredytowej', item: URL },
		],
	},
];

const KalkulatorZdolnosci = () => {
	useLendiScript();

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
						<Link to="/porownywarki" className="hover:text-primary underline-offset-4 hover:underline">Porównywarki</Link>
						<span className="mx-2">/</span>
						<span>Zdolność kredytowa</span>
					</nav>

					<header className="mt-6 md:mt-10 max-w-3xl">
						<h1 className="font-sans font-bold tracking-tight text-[34px] leading-[1.1] md:text-[52px] text-graphite">Kalkulator zdolności kredytowej</h1>
						<p className="mt-4 text-lg md:text-xl text-graphite/75 leading-relaxed">
							Wpisz dochody, liczbę osób w gospodarstwie i obecne raty. Kalkulator oszacuje, ile mogą Ci pożyczyć
							banki, i pokaże oferty kredytów hipotecznych dla tej kwoty. Bez logowania.
						</p>
					</header>

					<section className="mt-10 md:mt-14">
						<h2 className="flex items-baseline gap-3 border-b-2 border-graphite pb-2">
							<span className="font-sans font-bold text-sm text-graphite/40 tabular-nums">01</span>
							<span className="font-sans font-bold text-xl text-graphite">Kalkulator i oferty</span>
						</h2>
						<div className="mt-6 -mx-5 sm:mx-0 bg-white sm:border sm:border-graphite/15">
							<div
								className="lendi-widget"
								data-query={WIDGET_QUERY}
								data-widget-name="CreditWorthinessOffersWidget"
								data-height="1900"
							/>
						</div>
						<p className="mt-4 text-[13px] text-graphite/55 max-w-3xl">
							Wyniki są orientacyjne i nie stanowią oferty. Ostateczne warunki zależą od Twojej zdolności kredytowej,
							wkładu własnego, formy zatrudnienia i polityki banku w dniu złożenia wniosku.
						</p>
					</section>

					<section className="mt-14 max-w-3xl">
						<h2 className="flex items-baseline gap-3 border-b-2 border-graphite pb-2">
							<span className="font-sans font-bold text-sm text-graphite/40 tabular-nums">02</span>
							<span className="font-sans font-bold text-xl text-graphite">Co dalej z wynikiem</span>
						</h2>
						<div className="mt-6 flex gap-5">
							<img src="/images/jakub-matul-portret.webp" alt="Jakub Matul" width="72" height="72" loading="lazy"
								className="w-16 h-16 md:w-[72px] md:h-[72px] object-cover object-top shrink-0" />
							<div>
								<p className="font-sans font-bold text-2xl leading-tight">Każdy bank liczy zdolność inaczej</p>
								<p className="mt-2 text-graphite/75 leading-relaxed">
									Kalkulator przyjmuje typowe założenia. Banki inaczej traktują umowę o pracę, B2B, premie czy dochody
									z zagranicy, a różnica potrafi sięgać kilkuset tysięcy złotych. Sprawdzę, który bank pożyczy Ci najwięcej i na jakich warunkach.
									Konsultacja jest bezpłatna: w biurze w Szczecinie (ul. Monte Cassino 6/12) albo online.
								</p>
								<div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
									<a href={PHONE_LINK} className="font-semibold bg-primary text-white px-4 py-2.5 hover:bg-primary-dark">Zadzwoń: {PHONE}</a>
									<a href={BOOKING_OFFICE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Wybierz termin spotkania</a>
									<a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Napisz na WhatsApp</a>
								</div>
								<p className="mt-3 text-[13px] text-graphite/55">Jakub Matul, ekspert kredytowy, Szczecin</p>
							</div>
						</div>
						<p className="mt-10 text-[15px] text-graphite/70">
							Zobacz też:{' '}
							<Link to="/blog/zdolnosc-kredytowa-kompletny-poradnik-2025" className="text-primary underline underline-offset-4">poradnik o zdolności kredytowej</Link>,{' '}
							<Link to="/porownywarka-kredytow-hipotecznych" className="text-primary underline underline-offset-4">porównywarka kredytów hipotecznych</Link>{' '}
							i{' '}
							<Link to="/kalkulator-kupno-czy-najem" className="text-primary underline underline-offset-4">kalkulator „kupno czy najem”</Link>.
						</p>
					</section>
				</div>
			</main>
		</>
	);
};

export default KalkulatorZdolnosci;
