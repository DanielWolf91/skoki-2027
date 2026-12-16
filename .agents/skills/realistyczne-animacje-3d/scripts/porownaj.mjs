import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const vector = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
const distanceMm = (p, q) => 1000 * Math.hypot(...p.map((x, i) => x - q[i]));
const keys = obj => Object.keys(obj).sort();

function describe({ frames, events = [] }) {
  assert(Array.isArray(frames) && frames.length >= 2, 'Potrzeba co najmniej dwóch próbek');
  const markers = keys(frames[0].points);
  assert(markers.length, 'Brak punktów');
  const contacts = new Map();
  let last = -Infinity;
  for (const { t, points, targets = {} } of frames) {
    assert(Number.isFinite(t) && t > last, 'Czas próbek musi rosnąć');
    last = t;
    assert.deepEqual(keys(points), markers, 'Zmieniono zestaw punktów');
    for (const name of markers) assert(vector(points[name]), 'Błędny punkt ' + name);
    for (const [name, target] of Object.entries(targets)) {
      assert(markers.includes(name) && vector(target), 'Błędny cel ' + name);
      const entry = contacts.get(name) ?? { samples: 0, maxMm: -1 };
      entry.samples++;
      const error = distanceMm(points[name], target);
      if (error > entry.maxMm) Object.assign(entry, { maxMm: error, t });
      contacts.set(name, entry);
    }
  }
  assert(Array.isArray(events), 'Oczekiwano listy zdarzeń');
  last = frames[0].t;
  for (const { t, name } of events) {
    assert(typeof name === 'string' && name.trim() && Number.isFinite(t) && t >= last &&
      t <= frames.at(-1).t, 'Nieprawidłowe zdarzenie lub kolejność');
    last = t;
  }
  return { markers, contacts: Object.fromEntries(contacts), events };
}

export function compare(a, b) {
  const x = describe(a), y = describe(b);
  assert.deepEqual(x.markers, y.markers, 'Różne punkty obu przebiegów');
  const peak = new Map();
  let i = 0, j = 0, matched = 0, contactMismatches = 0;
  while (i < a.frames.length && j < b.frames.length) {
    const p = a.frames[i], q = b.frames[j];
    if (p.t < q.t - 1e-6) { i++; continue; }
    if (q.t < p.t - 1e-6) { j++; continue; }
    matched++;
    for (const name of x.markers) {
      const error = distanceMm(p.points[name], q.points[name]);
      if (error > (peak.get(name)?.maxMm ?? -1)) peak.set(name, { maxMm: error, t: p.t });
      if (Object.hasOwn(p.targets ?? {}, name) !== Object.hasOwn(q.targets ?? {}, name))
        contactMismatches++;
    }
    i++; j++;
  }
  assert(matched >= 2, 'Za mało wspólnych chwil. Próbkuj według czasu symulacji.');
  const names = events => events.map(e => e.name);
  const sameEvents = JSON.stringify(names(x.events)) === JSON.stringify(names(y.events));
  return {
    frames: [a.frames.length, b.frames.length], matched,
    pointDifferences: Object.fromEntries(peak),
    targetErrors: [x.contacts, y.contacts], contactMismatches,
    events: sameEvents ? x.events.map((e, k) =>
      ({ name: e.name, deltaMs: (y.events[k].t - e.t) * 1000 })) :
      { mismatch: [names(x.events), names(y.events)] }
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  assert(process.argv.length === 4, 'node porownaj.mjs a.json b.json');
  const read = path => JSON.parse(readFileSync(path, 'utf8'));
  console.log(JSON.stringify(compare(read(process.argv[2]), read(process.argv[3])), null, 2));
}
