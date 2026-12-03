// site/parts/cases.js의 SRC·CASES·BENCH·FINDS·BNAME을 그대로 읽어 data/cases.json으로 내보낸다(사이트와 덱이 같은 사례 근거를 씀)
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../site/parts/cases.js'), 'utf8');
const grab = (name) => { const i = src.indexOf(`const ${name} = `); if (i < 0) throw new Error(name);
  const open = src[i + `const ${name} = `.length], close = open === '{' ? '}' : ']'; let d = 0, j = i + `const ${name} = `.length;
  for (; j < src.length; j++) { if (src[j] === open) d++; else if (src[j] === close && --d === 0) break; }
  return src.slice(i + `const ${name} = `.length, j + 1); };
const SRC = eval('(' + grab('SRC') + ')');
const ctx = new Function('SRC', `return { CASES: ${grab('CASES')}, BENCH: ${grab('BENCH')}, FINDS: ${grab('FINDS')}, BNAME: ${grab('BNAME')}, BRAND: ${grab('BRAND')} };`)(SRC);
const strip = (t) => String(t).replace(/<[^>]+>/g, '');
const out = { note: 'site/parts/cases.js에서 자동 생성. 직접 고치지 말 것.', BNAME: ctx.BNAME, BRAND: ctx.BRAND,
  CASES: Object.fromEntries(Object.entries(ctx.CASES).map(([k, c]) => [k, { ...c, so: c.so.map(strip), facts: c.facts.map(([a, b, s, n, u]) => ({ item: a, text: b, status: s, by: n, url: u })) }])),
  BENCH: ctx.BENCH, FINDS: ctx.FINDS.map(([h, p, ev, us]) => ({ head: h, body: p, cases: ev, apply: us })) };
fs.writeFileSync(path.join(__dirname, '../data/cases.json'), JSON.stringify(out, null, 1));
console.log('cases', Object.keys(out.CASES).length, 'bench', out.BENCH.length, 'finds', out.FINDS.length);
