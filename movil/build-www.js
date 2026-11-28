/* Copia el juego (carpeta raíz del repositorio) a movil/www y prepara index.html para móvil. */
const fs = require('fs'), path = require('path');
const base = path.resolve(__dirname, '..');
// El juego puede estar junto a movil/ (raíz del repositorio) o dentro de una carpeta «game/».
const root = fs.existsSync(path.join(base, 'juego.html')) ? base
           : fs.existsSync(path.join(base, 'game', 'juego.html')) ? path.join(base, 'game')
           : (() => { throw new Error('No encuentro juego.html ni en la raíz ni en game/'); })();
const out = path.join(__dirname, 'www');
const SKIP = new Set(['movil', '.github', '.git', 'node_modules', 'www', 'Start.bat', 'README.md', 'LICENSE', '.gitignore', 'plantilla personajes.txt']);
const SKIP_EXT = new Set(['.zip', '.7z', '.rar', '.bak', '.db']);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
(function copy(src, dst, top) {
  for (const name of fs.readdirSync(src)) {
    if (top && SKIP.has(name)) continue;
    if (SKIP_EXT.has(path.extname(name).toLowerCase())) continue;
    const s = path.join(src, name), d = path.join(dst, name);
    if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); copy(s, d, false); }
    else fs.copyFileSync(s, d);
  }
})(root, out, true);

fs.copyFileSync(path.join(__dirname, 'mobile.css'), path.join(out, 'mobile.css'));
fs.copyFileSync(path.join(__dirname, 'mobile.js'), path.join(out, 'mobile.js'));

let html = fs.readFileSync(path.join(root, 'juego.html'), 'utf8');
html = html.replace(/<meta name="viewport"[^>]*>/i,
  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />');
html = html.replace('</head>', '  <link rel="stylesheet" href="mobile.css">\n</head>');
html = html.replace('</body>', '  <script src="mobile.js"></script>\n</body>');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('www listo:', out);
