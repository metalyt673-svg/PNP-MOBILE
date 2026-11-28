/* Copia el juego (carpeta raíz del repositorio) a movil/www y prepara index.html para móvil. */
const fs = require('fs'), path = require('path');
const base = path.resolve(__dirname, '..');
// El juego puede estar junto a movil/ (raíz del repositorio) o dentro de una carpeta «game/».
// Acepta juego.html o index.html (por si lo renombras para GitHub Pages).
const GAME_FILES = ['juego.html', 'index.html'];
const find = dir => GAME_FILES.find(f => fs.existsSync(path.join(dir, f)));
const root = find(base) ? base
           : find(path.join(base, 'game')) ? path.join(base, 'game')
           : (() => { throw new Error('No encuentro juego.html ni index.html en la raíz ni en game/'); })();
const gameFile = find(root);
const out = path.join(__dirname, 'www');
// Lo que no hace falta en el móvil (incluye los archivos de la versión de PC / Electron, y dist con el .exe).
const SKIP = new Set(['movil', '.github', '.git', 'node_modules', 'www', 'dist', 'Start.bat', 'README.md', 'LICENSE', '.gitignore', 'plantilla personajes.txt',
                      'main.js', 'preload.js', 'package.json', 'package-lock.json', 'crear-exe.bat', 'probar-juego.bat']);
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

let html = fs.readFileSync(path.join(root, gameFile), 'utf8');
html = html.replace(/<meta name="viewport"[^>]*>/i,
  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />');
html = html.replace('</head>', '  <link rel="stylesheet" href="mobile.css">\n</head>');
html = html.replace('</body>', '  <script src="mobile.js"></script>\n</body>');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('www listo:', out);
