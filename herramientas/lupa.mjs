// Lupa de arte: captura cada escena por recortes ampliados y revisa que lo apoyado toque su superficie.
//   node herramientas/lupa.mjs                  -> revisa y captura todas las escenas
//   node herramientas/lupa.mjs p12b             -> solo las que contienen "p12b"
//   node herramientas/lupa.mjs p12b 160,520,560,440  -> un recorte x,y,ancho,alto (lienzo 2000x1000)
// Las capturas quedan fuera del repo, en %TEMP%/lupa-libro (o en $LUPA_OUT).
//
// Para que un objeto quede vigilado, en la escena:
//   superficie:  <path data-superficie="mesa" .../>      (el tablero, no las patas)
//   objeto:      <g data-apoya="mesa">...</g>            (taza, plato, canasta)
// La base del objeto (centro y ambos lados) debe caer dentro de la superficie.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL_LIBRO = new URL('../libro.html', import.meta.url).href;
const filtro = process.argv[2] || '';
const recorte = process.argv[3] && process.argv[3].split(',').map(Number);
const out = process.env.LUPA_OUT || join(tmpdir(), 'lupa-libro');
mkdirSync(out, { recursive: true });

const perfil = mkdtempSync(join(tmpdir(), 'prof-'));
const port = 9300 + Math.floor(Math.random() * 500);
const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${perfil}`, '--no-first-run', '--window-size=2000,1000', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 150 && !ws; i++) {
  try { const pg = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl); } catch {}
  if (!ws) await sleep(200);
}
if (!ws) { ch.kill(); throw new Error('Chrome no respondió'); }
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async expression => {
  const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};

let fallos = 0;
try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 2000, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: URL_LIBRO });
  await sleep(4000);
  const ids = (await ev('Object.keys(window.ESCENAS || {})')).filter(s => s.includes(filtro));
  if (!ids.length) throw new Error('Ninguna escena coincide con "' + filtro + '"');
  await ev(`(() => { const d = document.createElement('div'); d.id = 'lupa'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff'; document.body.append(d);
    const s = document.createElement('style'); s.textContent = '#lupa>svg{width:2000px;height:1000px;display:block}#lupa *{animation:none!important}'; document.head.append(s); })()`);
  for (const esc of ids) {
    const r = await ev(`(async () => {
      const l = document.getElementById('lupa'); l.innerHTML = ESCENAS[${JSON.stringify(esc)}];
      await new Promise(r => setTimeout(r, 500));
      const malos = []; let n = 0;
      for (const o of l.querySelectorAll('[data-apoya]')) {
        n++;
        const nom = o.dataset.nombre || o.dataset.apoya, s = l.querySelector('[data-superficie="' + o.dataset.apoya + '"]');
        if (!s) { malos.push(nom + ': no existe la superficie "' + o.dataset.apoya + '"'); continue; }
        const b = o.getBBox(), m = s.getScreenCTM().inverse().multiply(o.getScreenCTM());
        for (const [k, lado] of [[.3, 'izquierda'], [.5, 'centro'], [.7, 'derecha']]) {
          const p = new DOMPoint(b.x + b.width * k, b.y + b.height - 1).matrixTransform(m);
          if (!s.isPointInFill(p)) malos.push(nom + ': la base (' + lado + ', ' + Math.round(p.x) + ',' + Math.round(p.y) + ') queda fuera de "' + o.dataset.apoya + '"');
        }
      }
      return { n, malos };
    })()`);
    fallos += r.malos.length;
    console.log(`${r.malos.length ? 'FALLA' : r.n ? 'OK   ' : '-    '} ${esc}  (${r.n} objetos vigilados)`);
    r.malos.forEach(m => console.log('        ' + m));
    const zonas = recorte ? [recorte] : [0, 1, 2, 3].map(i => [(i % 2) * 1000, i < 2 ? 0 : 500, 1000, 500]);
    for (const [i, [x, y, width, height]] of zonas.entries()) {
      const { result } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { x, y, width, height, scale: recorte ? 2 : 1.4 } });
      writeFileSync(join(out, `${esc}${recorte ? '-recorte' : '-' + (i + 1)}.jpg`), Buffer.from(result.data, 'base64'));
    }
  }
  console.log('Capturas en ' + out);
} finally {
  // En Windows ch.kill() solo mata el lanzador: hay que pedirle a Chrome que se cierre.
  await Promise.race([send('Browser.close'), sleep(3000)]);
  ws.close(); ch.kill(); await sleep(1000);
  try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch { console.log('No se pudo borrar ' + perfil); }
}
process.exit(fallos ? 1 : 0);
