/* Run after changing any file: node build-offline.js
   Lists every file with its size and hash in files.json and stamps the version in sw.js, so installed apps update. */
require('./build-search.js');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const skip = /^(\.git|files\.json|sw\.js|build-(offline|search)\.js|docs/|docs$|tools$|tools/|HANDOFF\.md|\.work|README\.md|LICENSE.*|\.nojekyll|\.gitignore)/, core = [], media = [], all = crypto.createHash('sha1');
const walk = d => fs.readdirSync(d).sort().forEach(f => { const p = path.posix.join(d, f); if (skip.test(p)) return; if (fs.statSync(p).isDirectory()) return walk(p);
  const b = fs.readFileSync(p), h = crypto.createHash('sha1').update(b).digest('hex').slice(0, 10); all.update(p + h);
  if (/^[^/]+\.(html|js|css|json)$/.test(p) || p.startsWith('lib/') || /icon-/.test(p)) core.push(p); else media.push([p, b.length, h]); });
walk('.'); const v = all.digest('hex').slice(0, 10);
fs.writeFileSync('files.json', JSON.stringify({version: v, core, media}));
fs.writeFileSync('sw.js', fs.readFileSync('sw.js', 'utf8').replace(/VERSION = '[^']*'/, `VERSION = '${v}'`));
console.log(v, core.length, 'core,', media.length, 'media,', (media.reduce((a, x) => a + x[1], 0) / 1048576).toFixed(1), 'MB');
