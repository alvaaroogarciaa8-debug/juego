const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { WebSocketServer } = require('ws');


const html = fs.readFileSync(path.join(__dirname, 'index.html'));
const SECRET = process.env.SECRET || 'cambia-esto-en-render';
const FILE = process.env.DATA_FILE || path.join(__dirname, 'users.json');
const P = new Map(), S = new Map();
let users = {}, pool, nid = 1, map = 0;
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
    pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.PGSSL === 'off' ? false : { rejectUnauthorized: false } });
    await pool.query('create table if not exists users(name text primary key, data jsonb)');
    (await pool.query('select name, data from users')).rows.forEach(r => users[r.name] =