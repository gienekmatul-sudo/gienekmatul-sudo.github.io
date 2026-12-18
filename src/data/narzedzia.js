// Porównywarki i kalkulatory na stronie. Z tej listy korzysta menu (rozwijane
// "Porównywarki") i strona zbiorcza /porownywarki. Nowe narzędzie: dopisz je tutaj.
// Pozycja bez "to" pokazuje się na stronie zbiorczej jako "wkrótce", a w menu wcale.
export const NARZEDZIA = [
	{
		name: 'Porównywarka kredytów hipotecznych',
		menu: 'Oferty kredytów hipotecznych',
		to: '/porownywarka-kredytow-hipotecznych',
		desc: 'Aktualne oferty banków obok siebie: rata, oprocentowanie, RRSO i całkowity koszt kredytu.',
	},
	{
		name: 'Kalkulator Rodzinnego Kredytu Mieszkaniowego',
		menu: 'Rodzinny Kredyt Mieszkaniowy',
		to: '/kalkulator-rodzinnego-kredytu-mieszkaniowego',
		desc: 'Sprawdź, czy mieszkanie mieści się w programie, i zobacz oferty z gwarancją BGK zamiast wkładu własnego.',
	},
	{
		name: 'Kalkulator zdolności kredytowej',
		menu: 'Zdolność kredytowa',
		to: '/kalkulator-zdolnosci-kredytowej',
		desc: 'Ile pożyczy Ci bank przy Twoich dochodach i zobowiązaniach.',
	},
	{
		name: 'Kalkulator: kupić czy wynajmować?',
		menu: 'Kupno czy najem',
		to: '/kalkulator-kupno-czy-najem',
		desc: 'Porównanie dwóch dróg na Twoich liczbach: kredyt na mieszkanie albo najem i odkładanie pieniędzy.',
	},
];

export const NARZEDZIA_PATH = '/porownywarki';
