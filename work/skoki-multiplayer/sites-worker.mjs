import { roomAPI } from './worker.mjs';

export function d1Rooms(db) {
  return {
    async read(code) {
      const row = await db.prepare('SELECT state, version FROM rooms WHERE code = ?').bind(code).first();
      return row ? { room: JSON.parse(row.state), version: row.version } : null;
    },
    async write(room, version) {
      const state = JSON.stringify(room);
      const query = version === null
        ? db.prepare('INSERT OR IGNORE INTO rooms (code, state, version) VALUES (?, ?, 1)').bind(room.code, state)
        : db.prepare('UPDATE rooms SET state = ?, version = version + 1 WHERE code = ? AND version = ?').bind(state, room.code, version);
      const result = await query.run();
      if (!result.success) throw new Error('D1 room write failed');
      return result.meta.changes === 1;
    }
  };
}

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === '/') {
      return new Response('SKOKI 2027 · serwer pokoi', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return roomAPI(d1Rooms(env.DB), { origins: ['https://danielwolf91.github.io'], replays: true })(request);
  }
};
