"use strict";

const CACHE_NAME = "coda-estudos-v14-9-2-shorts-only-original-layout";
const CORE_FILES = [
  "./index.html",
  "./vr-preview.html",
  "./style.css?v=14.9.1",
  "./components/account-about.css?v=1.0.1",
  "./components/social-v3.css?v=10.9.1",
  "./public-api.js?v=10.5.1",
  "./platform.js?v=10.2.1",
  "./admin.js?v=10.5.0.5",
  "./lesson-content.js?v=10.2.1",
  "./styles/redesign.css?v=11.3.0",
  "./styles/polish.css?v=14.6.0",
  "./styles/visual-refresh.css?v=14.7.2",
  "./styles/legacy.css",
  "./styles/base.css",
  "./styles/responsive.css",
  "./styles/mobile.css?v=10.9.4",
  "./themes/light.css?v=10.5.0.7",
  "./themes/dark.css",
  "./components/login.css?v=10.5.0.7",
  "./components/orbitals.css",
  "./components/cards.css",
  "./components/three-d-programmer.css?v=10.5.0.3",
  "./components/circuit-simulator.css?v=10.9.3",
  "./pages/student.css",
  "./pages/teacher.css",
  "./pages/admin.css?v=10.5.0.4",
  "./components/esp32-webgl.css?v=14.4.1",
  "./dados.json",
  "./banco.json",
  "./manifest.json",
  "./script.js?v=14.9.1",
  "./components/esp32-reference.css?v=14.3.0",
  "./js/utils.js?v=14.0.0",
  "./js/state.js?v=14.6.0",
  "./js/analytics.js?v=14.0.0",
  "./js/workspace-sync.js?v=14.6.0",
  "./js/render/courses.js?v=14.0.0",
  "./js/render/dashboard.js?v=14.0.0",
  "./js/login.js?v=14.0.0",
  "./js/pdf-reports.js?v=14.0.0",
  "./js/lessons.js?v=14.0.0",
  "./js/laboratory.js?v=14.0.0",
  "./js/esp32.js?v=14.0.0",
  "./js/esp32-circuit-logic.js?v=14.0.0",
  "./js/esp32-ar-lab-core.js?v=14.0.0",
  "./js/vendor/three-r128.min.js?v=14.0.0",
  "./js/esp32-model.js?v=14.0.0",
  "./js/esp32-software.js?v=14.0.0",
  "./js/esp32-3d.js?v=14.4.0",
  "./js/circuit-3d.js?v=14.6.12",
  "./js/lesson-videos.js?v=14.9.0",
  "./js/esp32-ar.js?v=14.6.14",
  "./js/esp32-ar-lab.js?v=14.4.0",
  "./js/esp32-firmware.js?v=14.3.0",
  "./js/tutor.js?v=14.0.0",
  "./js/institution.js?v=14.0.0",
  "./js/core.js?v=14.9.1",
  "./js/esp32-runtime.js?v=14.0.0",
  "./js/device-mode.js?v=12.2.0",
  "./js/device-mode.js?v=12.3.0",
  "./js/utils.js?v=10.5.0",
  "./platform.js?v=10.5.0",
  "./js/social-network-v3.js?v=10.9.1",
  "./lesson-content.js?v=10.5.0",
  "./js/redesign.js?v=11.2.0",
  "./js/lesson-tabs.js?v=14.6.0"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith("/api/")) return;
  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(async () => (await caches.match(event.request)) || (event.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))
  );
});
