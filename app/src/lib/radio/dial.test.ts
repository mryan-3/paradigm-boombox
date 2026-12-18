import assert from "node:assert/strict";
import { test } from "node:test";
import { DIAL_HIGH, DIAL_LOW, dialFor, layoutDial, neighbours, signalAt, snapNeedle, stationAt, stepStation } from "./dial";
import { GENRES, STATIONS } from "./stations";

test("every station lands on the dial, at least 0.2 apart", () => {
  for (const genre of GENRES) {
    const dial = dialFor(genre);
    assert.equal(dial.length, STATIONS.filter((s) => s.genre === genre).length);
    for (const [i, s] of dial.entries()) {
      assert.ok(s.mhz > DIAL_LOW && s.mhz < DIAL_HIGH, `${s.name} at ${s.mhz}`);
      if (i > 0) assert.ok(s.mhz - dial[i - 1].mhz >= 0.2 - 1e-9, `${s.name} crowds ${dial[i - 1].name}`);
    }
  }
});

test("real FM stations keep their frequency", () => {
  const blues = dialFor("blues");
  assert.equal(blues.find((s) => s.name === "WWOZ")?.mhz, 90.7);
  assert.equal(blues.find((s) => s.name === "WXPN")?.mhz, 88.5);
});

test("online-only stations get the same spot every time", () => {
  const country = STATIONS.filter((s) => s.genre === "country");
  assert.deepEqual(layoutDial(country).map((s) => s.mhz), layoutDial([...country]).map((s) => s.mhz));
});

test("between stations is static, and letting go nearby snaps on", () => {
  const blues = dialFor("blues");
  assert.equal(stationAt(blues, 90.7)?.name, "WWOZ");
  assert.equal(stationAt(blues, 92.6), null);
  assert.equal(snapNeedle(blues, 96.2), 96.5);
  assert.equal(snapNeedle(blues, 97.3), 97.3);
});

test("next and previous wrap around the dial", () => {
  const blues = dialFor("blues");
  const last = blues[blues.length - 1];
  assert.equal(stepStation(blues, last.mhz, 1).mhz, blues[0].mhz);
  assert.equal(stepStation(blues, blues[0].mhz, -1).mhz, last.mhz);
  assert.equal(stepStation(blues, 92.6, 1).mhz, 96.5);
});

test("the static card names the stations either side", () => {
  const { below, above } = neighbours(dialFor("blues"), 92.6);
  assert.equal(below?.city, "Chicago");
  assert.equal(above?.city, "Baton Rouge");
});

test("the signal fades out as the needle moves off a station", () => {
  const blues = dialFor("blues");
  assert.deepEqual(signalAt(blues, 105.3), { station: blues.find((s) => s.name === "KSLO"), strength: 1 });
  const near = signalAt(blues, 105.5);
  assert.equal(near.station?.name, "KSLO");
  assert.ok(near.strength > 0.3 && near.strength < 0.7, `got ${near.strength}`);
  assert.deepEqual(signalAt(blues, 100), { station: null, strength: 0 });
});
