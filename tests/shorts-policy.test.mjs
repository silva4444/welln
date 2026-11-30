import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const server = readFileSync(new URL("../server.mjs", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("CSP permite incorporar o player oficial do YouTube Shorts", () => {
  assert.match(server, /frame-src[^;]*https:\/\/www\.youtube\.com/);
  assert.match(server, /frame-src[^;]*https:\/\/www\.youtube-nocookie\.com/);
  assert.match(server, /Referrer-Policy", "strict-origin-when-cross-origin"/);
});

test("a opção do catálogo é exibida apenas como Shorts", () => {
  assert.match(index, /data-video-length="short">Shorts<\/button>/);
  assert.doesNotMatch(index, /data-video-length="short">YouTube Shorts<\/button>/);
});
