const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');


const html = fs.readFileSync(path.join(__dirname, 'index.html'));
const srv = http.createServer((q, s) => {
  if (q.url === '/health') { s.writeHead(200); return s.end('ok'); }
  s.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  s.end(html);
});


const wss = new WebSocketServer({ server: srv });
const P = new Map(), S = new Map();
let nid = 1, map = 0;
const all = o => { const m = JSON.stringify(o); for (const w of S.values()) if (w.readyState === 1) w.send(m); };


wss.on('connection', ws => {
  const id = nid++;
  const p = { id, name: 'Jugador' + id, x: 0, y: 0, z: 0, ry: 0, hp: 100, w: 0, k: 0, d: 0 };
  P.set(id, p); S.set(id, ws);
  ws.send(JSON.stringify({ t: 'hi', id, m: map }));
  ws.on('message', raw => {
    let d; try { d = JSON.parse(raw); } catch { return; }
    if (d.t === 's') {
      p.x = +d.x || 0; p.y = +d.y || 0; p.z = +d.z || 0; p.ry = +d.ry || 0; p.w = d.w | 0;
      if (d.n) p.name = String(d.n).slice(0, 12);
    } else if (d.t === 'h') {
      const v = P.get(d.id), dm = Math.min(+d.dmg || 0, 200);
      if (!v || v === p || v.hp <= 0 || p.hp <= 0 || dm <= 0) return;
      v.hp = Math.max(0, v.hp - dm);
      if (v.hp === 0) {
        p.k++; v.d++;
        all({ t: 'k', a: p.name, v: v.name, vid: v.id });
        setTimeout(() => {
          if (!P.has(v.id)) return;
          v.hp = 100;
          const w = S.get(v.id);
          if (w && w.readyState === 1) w.send('{"t":"r"}');
        }, 3000);
      }
    }
  });
  ws.on('close', () => { P.delete(id); S.delete(id); });
});


setInterval(() => all({ t: 'u', p: [...P.values()] }), 50);
// Rotación de mapa cada 5 minutos
setInterval(() => { map = (map + 1) % 2; for (const p of P.values()) p.hp = 100; all({ t: 'm', m: map }); }, 300000);


srv.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('BLOCKSTRIKE listo'));