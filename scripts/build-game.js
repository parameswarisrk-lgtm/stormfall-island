// Packs game/stormfall-island.html + game/three.min.js into one offline HTML string (game/gameHtml.js).
// Run `npm run build:game` after editing the game file.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'game');
let html = fs.readFileSync(path.join(dir, 'stormfall-island.html'), 'utf8');
const three = fs.readFileSync(path.join(dir, 'three.min.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
const tag = /<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>/;
if (!tag.test(html)) throw new Error('three.js script tag not found in game file');
html = html.replace(tag, () => '<script>' + three + '</script>');
const doc = '<!doctype html><html><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">' +
  '</head><body>' + html + '</body></html>';
fs.writeFileSync(path.join(dir, 'gameHtml.js'), 'export default ' + JSON.stringify(doc) + ';\n');
console.log('Wrote game/gameHtml.js (' + Math.round(doc.length / 1024) + ' KB)');
