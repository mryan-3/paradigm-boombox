import assert from "node:assert/strict";
import { test } from "node:test";
import { youtubeMusicSearch } from "./youtube-music";

test("searches YouTube Music for the artist and title", () => {
  assert.equal(
    youtubeMusicSearch({ artist: "Dr. John", title: "Right Place Wrong Time" }),
    "https://music.youtube.com/search?q=Dr.%20John%20Right%20Place%20Wrong%20Time",
  );
});

test("works with a title alone and escapes odd characters", () => {
  assert.equal(youtubeMusicSearch({ artist: null, title: "桃色吐息 & more?" }), "https://music.youtube.com/search?q=%E6%A1%83%E8%89%B2%E5%90%90%E6%81%AF%20%26%20more%3F");
});
