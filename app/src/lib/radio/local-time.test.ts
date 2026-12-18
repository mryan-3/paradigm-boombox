import assert from "node:assert/strict";
import { test } from "node:test";
import { localMoment, partOfDay } from "./local-time";

test("reads the clock in the station's city", () => {
  const friday = new Date("2026-12-19T03:42:00Z");
  assert.deepEqual(localMoment("America/Chicago", friday), { part: "night", text: "9:42 on a Friday night" });
  assert.deepEqual(localMoment("Asia/Tokyo", friday), { part: "afternoon", text: "12:42 on a Saturday afternoon" });
});

test("splits the day into four skies", () => {
  assert.deepEqual([4, 5, 11, 12, 17, 21].map(partOfDay), ["night", "morning", "morning", "afternoon", "evening", "night"]);
});
