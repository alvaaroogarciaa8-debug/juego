const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { WebSocketServer } = require('ws');


const html = fs.readFileSync(path.join(__dirname, 'index.html'));
const SECRET = process.env.SECRET || 'cambia-esto-en-render';
const FILE = process.env.DATA_FILE || path.join(__dirname, 'users.json');
const P = new Map(), S = new Map();
let users = {}, pool, nid = 1, map = 0, ready = false;
process.on('unhandledRejection', e => console.error('unhandledRejection:', e && e.message));
process.on('uncaughtException', e => console.error('uncaughtException:', e && e.message));
const dirty = new Set();


/* ---------- utilidades de cuenta ---------- */
const lvl = x => Math.floor(Math.sqrt(x / 150)) + 1;
const day = o => new Date(Date.now() + (o || 0) * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const sig = n => crypto.createHmac('sha256', SECRET).update(n).digest('hex').slice(0, 32);
const token = n => n + '.' + sig(n);
const verify = t => {
  if (!t || typeof t !== 'string') return null;
  const i = t.lastIndexOf('.'), n = t.slice(0, i);
  return i > 0 && sig(n) === t.slice(i + 1) && users[n] ? users[n] : null;
};
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString('hex');
const pub = u => ({ name: u.name, xp: u.xp, k: u.k, d: u.d, hs: u.hs, streak: u.streak, best: u.best });
function daily(u) { // racha diaria: bonus de 100 XP x día del ciclo (1..7)
  const t = day(); if (u.last === t) return 0;
  u.streak = u.last === day(-1) ? u.streak + 1 : 1;
  u.best = Math.max(u.best, u.streak); u.last = t;
  const b = ((u.streak - 1) % 7 + 1) * 100; u.xp += b; dirty.add(u.name); return b;
}


/* ---------- persistencia: Postgres si hay DATABASE_URL, si no un JSON ---------- */
async function init() {
  if (process.env.DATABASE_URL) {
    const { Pool } = require('pg');
    const p = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 8000, ssl: process.env.PGSSL === 'off' ? false : { rejectUnauthorized: false } });
    p.on('error', e => console.error('pg (conexión inactiva cerrada):', e.message));
    try {
      await p.query('create table if not exists users(name text primary key, data jsonb)');
      const rows = (await p.query('select name, data from users')).rows;
      rows.forEach(r => users[r.name] = r.data);
      pool = p; console.log('Postgres OK:', rows.length, 'usuarios');
    } catch (e) { p.end().catch(() => {}); throw e; }
  } else {
    try { users = JSON.parse(fs.readFileSync(FILE)); } catch {}
    console.log('Sin DATABASE_URL: usando archivo (se borra al redesplegar en el plan gratis)');
  }
}
async function boot() {
  try { await init(); ready = true; console.log('Almacenamiento listo'); }
  catch (e) { console.error('ERROR de base de datos (reintento en 10 s):', e.message); setTimeout(boot, 10000); }
}
async function flush() {
  if (!ready || !dirty.size) return;
  const ns = [...dirty]; dirty.clear();
  try {
    if (pool) for (const n of ns) await pool.query('insert into users(name,data) values($1,$2) on conflict(name) do update set data=$2', [n, users[n]]);
    else fs.writeFileSync(FILE, JSON.stringify(users));
  } catch (e) { console.error(e.message); ns.forEach(n => dirty.add(n)); }
}
setInterval(flush, 5000);
process.on('SIGTERM', async () => { await flush(); process.exit(0); });


/* ---------- HTTP ---------- */
const body = q => new Promise(r => {
  let s = '';
  q.on('data', c => { s += c; if (s.length > 2000) q.destroy(); });
  q.on('end', () => { try { r(JSON.parse(s)); } catch { r({}); } });
});
const send = (s, o) => { s.writeHead(200, { 'Content-Type': 'application/json' }); s.end(JSON.stringify(o)); };


async function handle(q, s) {
  if (q.url === '/health') { s.writeHead(200); return s.end('ok'); }
  if (q.url.startsWith('/api/') && q.url !== '/api/top' && !ready) return send(s, { e: 'Servidor arrancando o sin base de datos, reintenta en unos segundos' });
  if (q.url === '/api/top')
    return send(s, { t: Object.values(users).sort((a, b) => b.xp - a.xp).slice(0, 10).map(u => ({ name: u.name, xp: u.xp })), o: S.size });
  if (q.method === 'POST' && q.url === '/api/me') {
    const u = verify((await body(q)).token);
    if (!u) return send(s, { e: 'Sesión caducada' });
    const bonus = daily(u); return send(s, { p: pub(u), bonus });
  }
  if (q.method === 'POST' && q.url === '/api/auth') {
    const b = await body(q), n = String(b.name || '').trim(), pw = String(b.pass || '');
    if (!/^\w{3,12}$/.test(n)) return send(s, { e: 'Usuario: 3-12 letras, números o _' });
    if (pw.length < 4) return send(s, { e: 'Contraseña: mínimo 4 caracteres' });
    const key = Object.keys(users).find(k => k.toLowerCase() === n.toLowerCase());
    let u;
    if (b.mode === 'register') {
      if (key) return send(s, { e: 'Ese usuario ya existe' });
      const salt = crypto.randomBytes(8).toString('hex');
      u = users[n] = { name: n, salt, hash: hash(pw, salt), xp: 0, k: 0, d: 0, hs: 0, streak: 0, best: 0, last: '' };
    } else {
      u = key && users[key];
      if (!u || hash(pw, u.salt) !== u.hash) return send(s, { e: 'Usuario o contraseña incorrectos' });
    }
    const bonus = daily(u); dirty.add(u.name);
    return send(s, { token: token(u.name), p: pub(u), bonus });
  }
  s.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  s.end(html);
}
const srv = http.createServer((q, s) => { handle(q, s).catch(() => { s.writeHead(500); s.end(); }); });


/* ---------- Juego (WebSocket) ---------- */
const wss = new WebSocketServer({ server: srv });
const all = o => { const m = JSON.stringify(o); for (const w of S.values()) if (w.readyState === 1) w.send(m); };
const to = (id, o) => { const w = S.get(id); if (w && w.readyState === 1) w.send(JSON.stringify(o)); };


wss.on('connection', (ws, req) => {
  const u = verify(new URL(req.url, 'http://x').searchParams.get('tk'));
  const id = nid++;
  const p = { id, name: u ? u.name : 'inv' + id, lv: u ? lvl(u.xp) : 1, x: 0, y: 0, z: 0, ry: 0, hp: 100, w: 0, k: 0, d: 0, u };
  P.set(id, p); S.set(id, ws);
  ws.send(JSON.stringify({ t: 'hi', id, m: map }));
  ws.on('message', raw => {
    let d; try { d = JSON.parse(raw); } catch { return; }
    if (d.t === 's') {
      p.x = +d.x || 0; p.y = +d.y || 0; p.z = +d.z || 0; p.ry = +d.ry || 0; p.w = d.w | 0;
      if (!u && d.n) { let n = String(d.n).slice(0, 12); if (users[n]) n += '*'; p.name = n; }
    } else if (d.t === 'h') {
      const v = P.get(d.id), dm = Math.min(+d.dmg || 0, 200);
      if (!v || v === p || v.hp <= 0 || p.hp <= 0 || dm <= 0) return;
      v.hp = Math.max(0, v.hp - dm);
      to(v.id, { t: 'dm' });
      if (v.hp === 0) {
        p.k++; v.d++;
        const hs = !!d.hs, w = p.w | 0;
        all({ t: 'k', a: p.name, v: v.name, vid: v.id, w, hs });
        if (u) {
          const b4 = lvl(u.xp), add = 100 + (hs ? 50 : 0) + (w === 4 ? 50 : 0);
          u.xp += add; u.k++; if (hs) u.hs++; dirty.add(u.name); p.lv = lvl(u.xp);
          ws.send(JSON.stringify({ t: 'xp', p: pub(u), add, why: hs ? 'HEADSHOT' : w === 4 ? 'CUCHILLO' : 'BAJA', up: p.lv > b4 }));
        }
        if (v.u) { v.u.d++; dirty.add(v.u.name); }
        setTimeout(() => { if (!P.has(v.id)) return; v.hp = 100; to(v.id, { t: 'r' }); }, 3000);
      }
    }
  });
  ws.on('close', () => { P.delete(id); S.delete(id); });
});


setInterval(() => all({ t: 'u', p: [...P.values()].map(({ id, name, lv, x, y, z, ry, hp, w, k, d }) => ({ id, name, lv, x, y, z, ry, hp, w, k, d })) }), 50);
setInterval(() => { map = (map + 1) % 2; for (const p of P.values()) p.hp = 100; all({ t: 'm', m: map }); }, 300000);


srv.listen(process.env.PORT || 3000, '0.0.0.0', () => { console.log('BLOCKSTRIKE escuchando'); boot(); });
