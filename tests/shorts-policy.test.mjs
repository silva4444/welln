import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const server = readFileSync(new URL("../server.mjs", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const core = readFileSync(new URL("../js/core.js", import.meta.url), "utf8");
const style = readFileSync(new URL("../style.css", import.meta.url), "utf8");

test("CSP permite incorporar o player oficial do YouTube Shorts", () => {
  assert.match(server, /frame-src[^;]*https:\/\/www\.youtube\.com/);
  assert.match(server, /frame-src[^;]*https:\/\/www\.youtube-nocookie\.com/);
  assert.match(server, /Referrer-Policy", "strict-origin-when-cross-origin"/);
});

test("a opção do catálogo é exibida apenas como Shorts", () => {
  const section = index.slice(index.indexOf('<section class="view" id="videos">'), index.indexOf('<section class="view" id="laboratorio">'));
  assert.match(section, /data-video-length="short">Vídeos curtos<\/button>/);
  assert.doesNotMatch(section, /data-video-length="full"/);
  assert.doesNotMatch(section, /videoaulas completas/i);
  const catalog = core.slice(core.indexOf("function visibleVideos(){"), core.indexOf("function renderVideoFilters()"));
  assert.match(catalog, /Array\.isArray\(shorts\)/);
  assert.doesNotMatch(catalog, /videoCatalog/);
  assert.doesNotMatch(style, /player-frame\.is-short/);
});
