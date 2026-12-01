import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const server = readFileSync(new URL("../server.mjs", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../components/account-about.css", import.meta.url), "utf8");

test("Sobre nós apresenta BioTech University como parceira e incorpora o site oficial", () => {
  const landing = index.slice(index.indexOf('<section class="about-landing"'), index.indexOf('<section class="login-screen'));
  assert.match(landing, /class="about-landing-partner"/);
  assert.match(landing, /<h2 id="aboutPartnerTitle">BioTech University<\/h2>/);
  assert.match(landing, /href="https:\/\/biotech-university\.web\.app\//);
  assert.match(landing, /src="https:\/\/biotech-university\.web\.app\//);
  assert.match(landing, /target="_blank" rel="noopener noreferrer"/);
  assert.match(css, /\.about-landing-partner-preview iframe/);
});

test("política CSP permite o site parceiro dentro do Sobre nós", () => {
  assert.match(server, /frame-src[^;]*https:\/\/biotech-university\.web\.app/);
});
