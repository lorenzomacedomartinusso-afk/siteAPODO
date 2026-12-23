// Só para o teste local (npm run dev): endereços sem ".html", como a Vercel faz
// com "cleanUrls" e "trailingSlash" no vercel.json.
const fs = require('fs'), path = require('path');
const exatos = JSON.parse(fs.readFileSync(path.join(__dirname, 'vercel.json'), 'utf8')).redirects
  .reduce((m, r) => m.set(r.source, r.destination), new Map());

module.exports = function (req, res, next) {
  const i = req.url.indexOf('?');
  const p = i < 0 ? req.url : req.url.slice(0, i), q = i < 0 ? '' : req.url.slice(i);
  const vai = para => { res.writeHead(307, { Location: para + q, 'Cache-Control': 'no-store' }); res.end(); };
  if (/\.html$/.test(p)) return vai(p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '') || '/');
  if (p !== '/' && p.endsWith('/')) return vai(p.replace(/\/+$/, '') || '/');
  if (exatos.has(p)) return vai(exatos.get(p));
  if (p === '/home') req.url = '/index.html' + q;
  else if (p !== '/' && !path.extname(p) && fs.existsSync(path.join(__dirname, p + '.html'))) req.url = p + '.html' + q;
  next();
};
