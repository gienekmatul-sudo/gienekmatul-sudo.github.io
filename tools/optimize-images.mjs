#!/usr/bin/env node
// Optymalizacja obrazow: images-src/*.{png,jpg} -> public/images/*.webp
// Uruchomienie: npm run images   (wymaga devDependency "sharp")
//
// Zasady doboru rozmiaru (szerokosc max) i jakosci:
//   logo-*              400 px, q88  (loga bankow w karuzeli)
//   opinia-google-*     800 px, q85  (zrzuty opinii)
//   jakub-matul-portret 900 px, q85  (hero: wyswietlany do 400 px szer., zapas na Retina)
//   waly-chrobrego-*   1920 px, q75  (tlo hero na calej szerokosci)
//   blog-*             1600 px, q76  (okladki wpisow)
//   pozostale          1600 px, q80
// Dodatkowo generuje public/images/og-jakub-matul.jpg (1200x630) do og:image,
// bo czesc komunikatorow nie pokazuje podgladow w WebP.

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'images-src');
const OUT = path.join(ROOT, 'public', 'images');
const BRAND_GREEN = '#2D6A4F';

const RULES = [
	{ test: /^logo-/i, maxWidth: 400, quality: 88 },
	{ test: /^opinia-google-/i, maxWidth: 800, quality: 85 },
	{ test: /^jakub-matul-portret/i, maxWidth: 900, quality: 85 },
	{ test: /^waly-chrobrego/i, maxWidth: 1920, quality: 75 },
	{ test: /^blog-/i, maxWidth: 1600, quality: 76 },
	{ test: /./, maxWidth: 1600, quality: 80 },
];

function kb(n) {
	return (n / 1024).toFixed(0) + ' KB';
}

async function convertAll() {
	if (!fs.existsSync(SRC)) {
		console.error(`Brak katalogu ${SRC} - wrzuc tam oryginalne obrazy (png/jpg).`);
		process.exit(1);
	}
	fs.mkdirSync(OUT, { recursive: true });

	const files = fs.readdirSync(SRC).filter(f => /\.(png|jpe?g)$/i.test(f)).sort();
	let before = 0;
	let after = 0;
	const rows = [];

	for (const file of files) {
		const input = path.join(SRC, file);
		const base = file.replace(/\.(png|jpe?g)$/i, '');
		const output = path.join(OUT, base + '.webp');
		const rule = RULES.find(r => r.test.test(base));
		const meta = await sharp(input).metadata();

		await sharp(input)
			.rotate() // respektuje EXIF orientation
			.resize({ width: rule.maxWidth, withoutEnlargement: true })
			.webp({ quality: rule.quality, effort: 6, alphaQuality: 90 })
			.toFile(output);

		const outMeta = await sharp(output).metadata();
		const inSize = fs.statSync(input).size;
		const outSize = fs.statSync(output).size;
		before += inSize;
		after += outSize;
		rows.push(
			`${base.padEnd(58)} ${String(meta.width + 'x' + meta.height).padStart(9)} -> ${String(outMeta.width + 'x' + outMeta.height).padStart(9)}  ${kb(inSize).padStart(8)} -> ${kb(outSize).padStart(7)}  (${Math.round((1 - outSize / inSize) * 100)}%)`
		);
	}

	console.log(rows.join('\n'));
	console.log('-'.repeat(110));
	console.log(`RAZEM: ${files.length} plikow, ${kb(before)} -> ${kb(after)} (oszczednosc ${Math.round((1 - after / before) * 100)}%)`);
}

async function makeOgImage() {
	const portrait = fs.readdirSync(SRC).find(f => /^jakub-matul-portret\.(png|jpe?g)$/i.test(f));
	if (!portrait) {
		console.warn('Brak images-src/jakub-matul-portret.* - pomijam og-jakub-matul.jpg');
		return;
	}
	const W = 1200;
	const H = 630;
	const person = await sharp(path.join(SRC, portrait))
		.resize({ height: H, fit: 'inside', withoutEnlargement: true })
		.toBuffer();
	const out = path.join(OUT, 'og-jakub-matul.jpg');
	await sharp({ create: { width: W, height: H, channels: 3, background: BRAND_GREEN } })
		.composite([{ input: person, gravity: 'centre' }])
		.jpeg({ quality: 85, mozjpeg: true })
		.toFile(out);
	console.log(`og:image -> ${path.relative(ROOT, out)} (${kb(fs.statSync(out).size)}, ${W}x${H})`);
}

await convertAll();
await makeOgImage();
