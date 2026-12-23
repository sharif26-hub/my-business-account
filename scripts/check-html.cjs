const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
let checked = 0;
for (const match of scripts) {
  const source = match[1].trim();
  if (!source) continue;
  new vm.Script(source, { filename: 'index.html:inline-script-' + (++checked) });
}
if (!checked) throw new Error('No inline JavaScript found');
console.log('Validated ' + checked + ' inline JavaScript block(s).');
