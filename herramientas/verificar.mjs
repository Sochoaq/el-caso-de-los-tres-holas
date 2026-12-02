import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL = 'file:///C:/Users/DELL/Cuento_Aniversario/libro.html';
const reducedArg = process.argv[2] === 'reduced';
const prof = mkdtempSync(join(process.env.SCRATCH || tmpdir(), 'prof-'));
const port = 9300 + Math.floor(Math.random() * 500);
const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', '--window-size=1400,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 150; i++) {
  try { const r = await fetch(`http://127.0.0.1:${port}/json/list`); const j = await r.json(); const pg = j.find(t => t.type === 'page'); if (pg) { ws = new WebSocket(pg.webSocketDebuggerUrl); break; } } catch {}
  await sleep(200);
}
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.addEventListener('message', ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
  if (m.method === 'Runtime.consoleAPICalled') logs.push(`console.${m.params.type}: ` + m.params.args.map(a => a.value ?? a.description ?? '').join(' '));
  if (m.method === 'Runtime.exceptionThrown') logs.push('EXCEPTION: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Log.entryAdded') logs.push(`log.${m.params.entry.level}: ${m.params.entry.text} ${m.params.entry.url || ''}`);
  if (m.method === 'Network.loadingFailed') logs.push(`NETFAIL: ${m.params.errorText} ${reqs[m.params.requestId] || ''}`);
  if (m.method === 'Network.requestWillBeSent') reqs[m.params.requestId] = m.params.request.url;
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) logs.push(`HTTP ${m.params.response.status} ${m.params.response.url}`);
});
const reqs = {};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable'); await send('Page.enable');
if (reducedArg) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.navigate', { url: URL });
await sleep(4000);
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result.result?.value ?? r.result; };
const checks = await ev(`(async () => {
  const out = {};
  out.P_TEAMO = P_TEAMO; out.P_TOTAL = P_TOTAL; out.V_TEAMO = V_TEAMO; out.nViews = BOOK.length;
  out.comas = COMAS.map(c => c.p + ':' + c.palabra);
  out.mode = mode; out.maxPos = maxPos;
  out.printSheets = document.querySelectorAll('#print .psheet').length;
  out.folios = [...document.querySelectorAll('#print .sheet[data-page]')].map(s => s.dataset.page + '=' + ((s.querySelector('.folio span:not(.memb)')||{}).textContent||'-')).filter(x => { const [a,b]=x.split('='); return b!=='-' && a!==b; });
  out.index = INDEX_ITEMS.filter(i => i.badge).map(i => i.badge + ' ' + i.title);
  out.actos = ACTOS.map(a => a.join('|'));
  // ids duplicados en todo el documento (incluye #print)
  const cnt = {}; document.querySelectorAll('[id]').forEach(e => cnt[e.id] = (cnt[e.id]||0)+1);
  out.dupIds = Object.entries(cnt).filter(([k,v]) => v > 1).slice(0, 30);
  out.nDup = Object.entries(cnt).filter(([k,v]) => v > 1).length;
  // carta
  const cl = [...document.querySelectorAll('#print .carta .clave')].map(s => s.textContent).join('');
  out.carta = cl; out.cartaN = cl.length;
  out.comasFrase = COMAS_FRASE;
  out.comasOk = COMAS.map(c => c.palabra).join(' ') === COMAS_FRASE;
  out.dedTitle = document.querySelector('#dedt').textContent;
  out.indexded = document.querySelector('#indexded').textContent.trim();
  out.missingScenes = BOOK.filter(b => !(window.ESCENAS||{})[b.img]).map(b => b.img);
  out.temps = document.querySelectorAll('#print .is-temp').length;
  // navegar a cada vista y anotar dedBtn
  const dedViews = [];
  for (let v = 0; v < BOOK.length; v++){ pos = posOfView(v); layout(); await new Promise(r => setTimeout(r, 15)); if (!dedBtn.hidden) dedViews.push(v + ':' + BOOK[v].img); }
  out.dedBtnVisibleOn = dedViews;
  out.label = document.querySelector('#label').textContent;
  // overflow de texto en hojas impresas
  out.overflow = [...document.querySelectorAll('#print .layer')].filter(l => l.scrollHeight > l.clientHeight + 2).map(l => l.closest('.sheet').dataset.page);
  out.reduced = reduced.matches;
  return out;
})()`);
console.log(JSON.stringify(checks, null, 1));
const extra = await ev(`(async () => { const r = {}; for (const v of [V_TEAMO-3,V_TEAMO-2,V_TEAMO-1,V_TEAMO]){ pos = posOfView(v); layout(); r[v + ':' + BOOK[v].img] = dedBtn.hidden ? 'oculto' : 'VISIBLE'; } 
  pos = posOfView(VIEW_BY_ID['p10c-la-carta'].index); layout(); await new Promise(r=>setTimeout(r,300));
  const c = document.querySelector('#book .carta'); if (c){ revelar(c); await new Promise(r=>setTimeout(r,5000)); r.cartaRevelada = c.classList.contains('revelada') + ' ' + c.querySelector('.carta-aviso').textContent; }
  r.comasInDom = document.querySelectorAll('#print .coma-miel').length;
  return r; })()`);
console.log(JSON.stringify(extra, null, 1));
console.log('--- LOGS ---'); logs.filter(l=>!l.includes('/ilustraciones/')).forEach(l => console.log(l)); console.log('404 ilustraciones:', logs.filter(l=>l.startsWith('NETFAIL')&&l.includes('/ilustraciones/')).length);
if (!reducedArg) {
  await send('Page.navigate', { url: URL + '?imprenta' });
  await sleep(3000);
  const imp = await ev('({ imprentaSheets: document.querySelectorAll("#print .psheet").length })');
  console.log(JSON.stringify(imp));
  if (imp.imprentaSheets !== 52 || imp.imprentaSheets % 4 !== 0) {
    console.error('ERROR: imprenta sheets =', imp.imprentaSheets);
    process.exit(1);
  }
}
ws.close(); ch.kill();
process.exit(0);
