// Doodle Duel API: global high score table (D1). Everything else is served from ./public.
const ROUNDS = 6, MAX_PTS = 1000, MIN_PTS = 50, TOP = 10;
const BAD = /(fuck|shit|cunt|nigg|fag|bitch|dick|cock|pussy|rape|nazi|hitler|whore|slut|twat|wank)/i;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function hashIp(ip) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('dd-salt:' + ip));
  return [...new Uint8Array(buf)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}

const top = async (db, n) =>
  (await db.prepare('SELECT name, score, created_at AS at FROM scores ORDER BY score DESC, created_at ASC LIMIT ?').bind(n).all()).results;

async function submit(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
  const name = String(body.name || '').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  const score = Number(body.score);
  const rounds = Array.isArray(body.rounds) ? body.rounds : null;
  if (!name) return json({ error: 'Enter a name' }, 400);
  if (BAD.test(name.replace(/[\s._-]/g, ''))) return json({ error: 'Pick a different name' }, 400);
  if (!Number.isInteger(score) || score < 0 || score > ROUNDS * MAX_PTS) return json({ error: 'Invalid score' }, 400);
  // Sanity check: score must equal the sum of six plausible round scores.
  if (!rounds || rounds.length !== ROUNDS) return json({ error: 'Invalid rounds' }, 400);
  let sum = 0;
  for (const p of rounds) {
    if (!Number.isInteger(p) || (p !== 0 && (p < MIN_PTS || p > MAX_PTS))) return json({ error: 'Invalid rounds' }, 400);
    sum += p;
  }
  if (sum !== score) return json({ error: 'Invalid score' }, 400);

  const ip = await hashIp(request.headers.get('cf-connecting-ip') || 'unknown');
  const now = Date.now();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM scores WHERE ip = ? AND created_at > ?').bind(ip, now - 60000).first();
  if (recent && recent.n >= 3) return json({ error: 'Too many scores, try again in a minute' }, 429);

  const ins = await env.DB.prepare('INSERT INTO scores (name, score, created_at, ip) VALUES (?, ?, ?, ?)').bind(name, score, now, ip).run();
  const id = ins.meta.last_row_id;
  const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM scores WHERE score > ? OR (score = ? AND created_at < ?)').bind(score, score, now).first();
  return json({ ok: true, id, rank: (r ? r.n : 0) + 1, at: now, top: await top(env.DB, TOP) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/scores') {
      try {
        if (request.method === 'GET') {
          const n = Math.min(TOP, Math.max(1, parseInt(url.searchParams.get('n')) || TOP));
          return json({ top: await top(env.DB, n) });
        }
        if (request.method === 'POST') return await submit(request, env);
        return json({ error: 'Method not allowed' }, 405);
      } catch (e) {
        return json({ error: 'Server error' }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
