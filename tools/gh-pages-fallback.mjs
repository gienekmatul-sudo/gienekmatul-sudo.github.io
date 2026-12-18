#!/usr/bin/env node
// GitHub Pages nie czyta .htaccess. Zastepstwo regul z .htaccess:
// - /blog/<slug> -> /blog/<slug>.html  GitHub robi to sam (adresy bez .html)
// - trasy aplikacji bez prerenderu     -> kopia pustego szkieletu spa.html
//   (/dziekuje.html -> kod 200, 404.html -> reszta adresow, kod 404)
import fs from 'fs';
import path from 'path';

const DIST = path.join(process.cwd(), 'dist');
const shell = path.join(DIST, 'spa.html');
if (!fs.existsSync(shell)) {
	console.error('gh-pages-fallback: brak dist/spa.html - najpierw npm run build');
	process.exit(1);
}
for (const name of ['404.html', 'dziekuje.html']) {
	fs.copyFileSync(shell, path.join(DIST, name));
	console.log(`gh-pages-fallback: dist/${name}`);
}
