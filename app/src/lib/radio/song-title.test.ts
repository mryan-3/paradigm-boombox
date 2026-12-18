import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanStreamTitle, splitSong } from "./song-title";

const read = (raw: string, station = "") => splitSong(cleanStreamTitle(raw), station);

test("splits artist and title", () => {
  assert.deepEqual(read("Merle Haggard - Mama Tried "), { artist: "Merle Haggard", title: "Mama Tried" });
  assert.deepEqual(read("EPO · Vitamin E-P-O (1983)"), { artist: null, title: "EPO · Vitamin E-P-O (1983)" });
});

test("cleans what stations add around the song", () => {
  assert.deepEqual(read(" - Miedjia - Wari Fatchai (Clip Officiel)"), { artist: "Miedjia", title: "Wari Fatchai" });
  assert.deepEqual(read("Rick Hofmeister - Sound Doctrine\u0001"), { artist: "Rick Hofmeister", title: "Sound Doctrine" });
  assert.deepEqual(read("Gospel 108: Darrel Walls & PJ Morton - Able", "Gospel 108"), { artist: "Darrel Walls & PJ Morton", title: "Able" });
});

test("drops station announcements instead of showing them as songs", () => {
  assert.equal(read("The Home of Zydeco - KSLO", "KSLO"), null);
  assert.equal(read("Shonan Beach FM - offline", "Shonan Beach FM"), null);
  assert.equal(read("RADIO AMOR 690 AM - LIVE", "Radio Amor 690 AM"), null);
  assert.equal(read("COSMO - Afrobeats", "COSMO Afrobeat"), null);
  assert.equal(read("advert break"), null);
});

test("keeps songs that only share part of a word with the station", () => {
  assert.deepEqual(read("Tatsuro Yamashita - Someone", "City Pop One"), { artist: "Tatsuro Yamashita", title: "Someone" });
  assert.deepEqual(read("AC/DC - Highway to Hell", "181.FM Highway 181"), { artist: "AC/DC", title: "Highway to Hell" });
});
