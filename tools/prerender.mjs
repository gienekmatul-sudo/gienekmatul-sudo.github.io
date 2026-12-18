#!/usr/bin/env node
// Prerender: zapisuje gotowy HTML strony glownej i wpisow bloga, zeby roboty bez JavaScriptu
// (ChatGPT/OAI-SearchBot, Perplexity, Claude, Bing w czesci przypadkow) widzialy pelna tresc.
//
// Jak dziala (uruchamiane automatycznie w `npm run build`, po `vite build`):
// 1. dist/index.html (pusty szkielet aplikacji) kopiujemy do dist/spa.html - tym plikiem serwer
//    obsluguje pozostale adresy (np. /dziekuje).
// 2. Lokalny serwer podaje dist/, a Chrome w trybie bez okna (puppeteer-core, zainstalowany Chrome)
//    otwiera kazda trase, przewija strone i zapisuje gotowy DOM razem z <head> (title, opis,
//    canonical, Open Graph, JSON-LD z react-helmet).
// 3. Wynik: "/" -> dist/index.html, "/blog/<slug>" -> dist/blog/<slug>.html.
//    .htaccess podaje /blog/<slug>.html pod adresem /blog/<slug> (bez zmiany adresu).
//
// Dla przegladarek z JS tresc w #root jest ukryta (data-prerendered + klasa "js" na <html>),
// az React narysuje strone (App.jsx zdejmuje atrybut) - wyglad i zachowanie strony bez zmian.

import fs from 'fs';
import http from 'http';
import path from 'path';
import puppeteer from 'puppeteer-core';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://jakubmatul.pl';

const CHROME_CANDIDATES = [
	process.env.CHROME_PATH,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const MIME = {
	'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
	'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
	'.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain',
};

// Trasy do prerenderu: "/" + statyczne sciezki /blog/... z App.jsx
function getRoutes() {
	const app = fs.readFileSync(path.join(ROOT, 'src', 'App.jsx'), 'utf8');
	const paths = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(m => m[1]);
	return paths.filter(p => p === '/' || p.startsWith('/kalkulator-') || p.startsWith('/porownywarka-') || (p.startsWith('/blog/') && !p.includes(':')));
}

function outFile(route) {
	return route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.replace(/^\//, '') + '.html');
}

function startServer(shell) {
	const server = http.createServer((req, res) => {
		const urlPath = decodeURIComponent(req.url.split('?')[0]);
		const file = path.join(DIST, urlPath);
		if (urlPath !== '/' && file.startsWith(DIST) && fs.existsSync(file) && fs.statSync(file).isFile()) {
			res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
			fs.createReadStream(file).pipe(res);
		} else {
			// kazda trasa aplikacji (w tym "/") dostaje pusty szkielet - React renderuje strone
			res.writeHead(200, { 'Content-Type': MIME['.html'] });
			res.end(shell);
		}
	});
	return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const HEAD_ADDON = [
	'<script>document.documentElement.className+=" js"</script>',
	'<style>html.js #root[data-prerendered]{visibility:hidden}</style>',
].join('');

async function main() {
	const executablePath = CHROME_CANDIDATES.find(p => fs.existsSync(p));
	if (!executablePath) {
		console.error('prerender: nie znaleziono Chrome/Edge - pomijam (ustaw CHROME_PATH). Strona zadziala, ale bez gotowego HTML.');
		return;
	}

	const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
	if (shell.includes('data-prerendered')) throw new Error('dist/index.html jest juz prerenderowany - uruchom najpierw vite build');
	fs.writeFileSync(path.join(DIST, 'spa.html'), shell);

	const server = await startServer(shell);
	const base = `http://127.0.0.1:${server.address().port}`;
	const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
	const routes = getRoutes();
	let ok = 0;

	try {
		for (const route of routes) {
			const page = await browser.newPage();
			await page.setViewport({ width: 1280, height: 900 });
			// bez banera cookies i bez zewnetrznych skryptow (GA, kalendarz, fonty) w trakcie prerenderu
			await page.evaluateOnNewDocument(() => {
				try { localStorage.setItem('cookieConsent', JSON.stringify({ necessary: true, prerender: true })); } catch (e) { /* ignore */ }
			});
			await page.setRequestInterception(true);
			page.on('request', req => (req.url().startsWith(base) ? req.continue() : req.abort()));

			await page.goto(base + route, { waitUntil: 'networkidle0', timeout: 60000 });
			// przewin cala strone: doladuj leniwe sekcje i odpal animacje "przy wejsciu w widok"
			await page.evaluate(async () => {
				for (let y = 0; y < document.body.scrollHeight; y += 500) {
					window.scrollTo(0, y);
					await new Promise(r => setTimeout(r, 120));
				}
				window.scrollTo(0, 0);
			});
			await page.waitForNetworkIdle({ idleTime: 500, timeout: 30000 }).catch(() => {});
			await new Promise(r => setTimeout(r, 800));

			const result = await page.evaluate(() => {
				const root = document.getElementById('root');
				const text = root.innerText.replace(/\s+/g, ' ').trim();
				root.setAttribute('data-prerendered', 'true');
				// usun elementy dodane wylacznie w trakcie prerenderu
				document.querySelectorAll('link[href^="http://127.0.0.1"]').forEach(e => e.remove());
				// skrypty widżetów dodawane przez komponenty (np. Lendi) - komponent wstawi je sam po renderze
				document.querySelectorAll('script[src*="embed.lendi.pl"]').forEach(e => e.remove());
				return { html: '<!doctype html>\n' + document.documentElement.outerHTML, title: document.title, textLength: text.length, h1: document.querySelector('h1')?.textContent.trim() || '' };
			});
			await page.close();

			if (result.textLength < 500 || !result.h1) {
				throw new Error(`prerender ${route}: za malo tresci (${result.textLength} znakow, h1="${result.h1}")`);
			}
			let html = result.html.split(base).join(SITE).replace('</title>', '</title>' + HEAD_ADDON);
			const file = outFile(route);
			fs.mkdirSync(path.dirname(file), { recursive: true });
			fs.writeFileSync(file, html);
			ok++;
			console.log(`prerender ${route} -> ${path.relative(ROOT, file)} (${result.textLength} znakow tekstu) | ${result.title}`);
		}
	} finally {
		await browser.close();
		server.close();
	}
	console.log(`prerender: ${ok}/${routes.length} stron`);
}

main().catch(err => {
	console.error(err);
	process.exit(1);
});
