import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare } from '../scripts/porownaj.mjs';

function run(fps) {
  const frames = Array.from({ length: fps + 1 }, (_, i) => {
    const t = i / fps;
    return { t, points: { foot: [t, 0, 0], hip: [t, 1, 0] },
      targets: t < .75 ? { foot: [t, 0, 0] } : {} };
  });
  return { frames, events: [{ name: 'release', t: .75 }] };
}

test('Ruchoma podpora i próbki 30/60', () => {
  const r = compare(run(30), run(60));
  assert.equal(r.matched, 31);
  assert.equal(r.targetErrors[1].foot.maxMm, 0);
  assert.equal(r.pointDifferences.hip.maxMm, 0);
  assert.equal(r.contactMismatches, 0);
});
test('Błąd 12 mm, utrata kontaktu i opóźnienie zdarzenia', () => {
  const b = run(60);
  b.frames[30].points.foot[2] = .012;
  delete b.frames[32].targets;
  b.events[0].t += .025;
  const r = compare(run(30), b);
  assert.deepEqual(r.pointDifferences.foot, { maxMm: 12, t: .5 });
  assert.equal(r.targetErrors[1].foot.maxMm, 12);
  assert.equal(r.contactMismatches, 1);
  assert(Math.abs(r.events[0].deltaMs - 25) < 1e-9);
});
test('Brak zdarzenia, błędny zegar i nieporównywalne przebiegi', () => {
  const b = run(60);
  b.events = [];
  assert.deepEqual(compare(run(30), b).events.mismatch, [['release'], []]);
  b.frames[1].t = 0;
  assert.throws(() => compare(run(30), b), /rosnąć/);
  const c = run(30);
  c.frames.forEach(f => f.t += .01);
  assert.throws(() => compare(run(30), c), /wspólnych/);
});
