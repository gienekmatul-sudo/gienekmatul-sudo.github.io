import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { BOOKING_OFFICE_URL } from '@/lib/booking';

const SITE = 'https://jakubmatul.pl';
const PATH = '/porownywarka-kredytow-hipotecznych';
const URL = `${SITE}${PATH}`;
const TITLE = 'Porównywarka kredytów hipotecznych – aktualne oferty banków | Jakub Matul';
const DESCRIPTION = 'Porównaj aktualne oferty kredytów hipotecznych z wielu banków: rata, oprocentowanie, RRSO i całkowity koszt. Wynik omówisz bezpłatnie z ekspertem kredytowym w Szczecinie.';

const PHONE = '573 255 069';
const PHONE_LINK = 'tel:+48573255069';

const WIDGET_SRC = 'https://embed.lendi.pl/widget.js';
const WIDGET_QUERY = '&primaryColor=%230A68EB&secondaryColor=%23172C57&dark=false&agentId=25804&utm_owner=25804&utm_fp_source_id=1691&utm_fp_partner_id=1933';

// Skrypt dostawcy ładujemy raz. Sam wyszukuje kontenery .lendi-widget
// (także dodane później - ma MutationObserver), więc działa po przejściu
// na tę podstronę bez przeładowania. Nie ładuje się w trakcie prerenderu.
function useLendiScript() {
	useEffect(() => {
		if (document.querySelector(`script[src="${WIDGET_SRC}"]`)) return;
		const s = document.createElement('script');
		s.src = WIDGET_SRC;
		s.async = true;
		document.body.appendChild(s);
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
			{ '@type': 'ListItem', position: 2, name: 'Porównywarka kredytów hipotecznych', item: URL },
		],
	},
];

const PorownywarkaKredytow = () => {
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
				<div className="max-w-3xl mx-auto px-4 sm:px-6">
					<nav className="text-sm text-graphite/55 mb-6" aria-label="Okruszki">
						<Link to="/" className="hover:text-primary">Strona główna</Link>
						<span className="mx-2">/</span>
						<span>Porównywarka kredytów</span>
					</nav>

					<h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
						Porównywarka kredytów hipotecznych
					</h1>
					<p className="mt-4 text-lg leading-relaxed text-graphite/80">
						Wpisz kwotę kredytu, wartość nieruchomości i okres spłaty, a zobaczysz aktualne oferty banków
						obok siebie: wysokość raty, oprocentowanie, RRSO i całkowity koszt kredytu. Porównanie jest
						bezpłatne i nie wymaga logowania.
					</p>
					<p className="mt-3 leading-relaxed text-graphite/80">
						Wyniki są orientacyjne. Ostateczna oferta zależy od Twojej zdolności kredytowej, wkładu własnego,
						formy zatrudnienia i polityki banku w dniu złożenia wniosku. Jeśli chcesz, przejdę z Tobą przez
						wyniki, sprawdzę zdolność w kilku bankach i pomogę wybrać ofertę, która naprawdę wychodzi najtaniej
						w Twojej sytuacji.
					</p>
				</div>

				<div className="max-w-5xl mx-auto px-2 sm:px-6 mt-8">
					<div
						className="lendi-widget"
						data-query={WIDGET_QUERY}
						data-widget-name="LightComparerWidget"
						data-height="2350"
					/>
				</div>

				<div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10 border-t-2 border-graphite pt-6">
					<h2 className="font-serif text-2xl font-bold">Chcesz omówić wynik?</h2>
					<p className="mt-3 leading-relaxed text-graphite/80">
						Konsultacja jest bezpłatna – w biurze w Szczecinie (ul. Monte Cassino 6/12) albo online.
						Zadzwoń pod{' '}
						<a href={PHONE_LINK} className="font-semibold text-primary hover:underline">{PHONE}</a>{' '}
						lub{' '}
						<a href={BOOKING_OFFICE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
							wybierz termin spotkania
						</a>.
					</p>
					<p className="mt-3 text-sm text-graphite/60">
						Zobacz też:{' '}
						<Link to="/kalkulator-kupno-czy-najem" className="text-primary hover:underline">kalkulator „kupno czy najem”</Link>{' '}
						i{' '}
						<Link to="/blog/kredyt-hipoteczny-szczecin" className="text-primary hover:underline">poradnik o kredycie hipotecznym</Link>.
					</p>
				</div>
			</main>
		</>
	);
};

export default PorownywarkaKredytow;
