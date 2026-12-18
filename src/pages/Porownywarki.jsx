import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NARZEDZIA, NARZEDZIA_PATH } from '@/data/narzedzia';

const SITE = 'https://jakubmatul.pl';
const URL = `${SITE}${NARZEDZIA_PATH}`;
const TITLE = 'Porównywarki i kalkulatory kredytowe | Jakub Matul, ekspert kredytowy Szczecin';
const DESCRIPTION = 'Porównywarka kredytów hipotecznych, kalkulator Rodzinnego Kredytu Mieszkaniowego i inne narzędzia. Policz sam, a wynik omów bezpłatnie z ekspertem kredytowym w Szczecinie.';

const dostepne = NARZEDZIA.filter((n) => n.to);

const schema = [
	{
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: TITLE,
		description: DESCRIPTION,
		url: URL,
		inLanguage: 'pl-PL',
		hasPart: dostepne.map((n) => ({ '@type': 'WebPage', name: n.name, url: `${SITE}${n.to}` })),
	},
	{
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${SITE}/` },
			{ '@type': 'ListItem', position: 2, name: 'Porównywarki', item: URL },
		],
	},
];

const Porownywarki = () => (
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
			{schema.map((s, i) => <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>)}
		</Helmet>

		<main className="bg-[#FBFAF7] pt-24 pb-28 md:pb-20 text-graphite">
			<div className="max-w-6xl mx-auto px-5 sm:px-8">
				<nav aria-label="Ścieżka nawigacji" className="text-[13px] text-graphite/55 pt-4">
					<Link to="/" className="hover:text-primary underline-offset-4 hover:underline">Strona główna</Link>
					<span className="mx-2">/</span>
					<span>Porównywarki</span>
				</nav>

				<header className="mt-6 md:mt-10 max-w-3xl">
					<h1 className="font-sans font-bold tracking-tight text-[34px] leading-[1.1] md:text-[52px]">Porównywarki i kalkulatory</h1>
					<p className="mt-4 text-lg md:text-xl text-graphite/75 leading-relaxed">
						Policz sam, zanim pójdziesz do banku. Każde narzędzie działa bez logowania, a wynik możesz potem
						omówić ze mną na bezpłatnej konsultacji.
					</p>
				</header>

				<ul className="mt-10 md:mt-14 border-t-2 border-graphite">
					{NARZEDZIA.map((n, i) => {
						const nr = String(i + 1).padStart(2, '0');
						const inner = (
							<div className="flex items-start gap-4 md:gap-6 py-6">
								<span className="font-bold text-sm text-graphite/40 tabular-nums pt-1.5">{nr}</span>
								<div className="flex-1">
									<h2 className="font-sans font-bold text-xl md:text-2xl leading-tight">
										{n.name}
										{!n.to && <span className="ml-3 align-middle text-xs font-bold uppercase tracking-wider text-graphite/45 border border-graphite/25 px-2 py-0.5">wkrótce</span>}
									</h2>
									<p className="mt-1.5 text-graphite/70 leading-relaxed max-w-2xl">{n.desc}</p>
								</div>
								{n.to && <ArrowRight className="w-6 h-6 mt-1 text-primary shrink-0 transition-transform group-hover:translate-x-1" />}
							</div>
						);
						return (
							<li key={n.name} className="border-b border-graphite/15">
								{n.to ? <Link to={n.to} className="block group hover:bg-white transition-colors -mx-3 px-3">{inner}</Link> : <div className="opacity-70">{inner}</div>}
							</li>
						);
					})}
				</ul>
			</div>
		</main>
	</>
);

export default Porownywarki;
