const CACHE_NAME = "eduquiz-hubt-v1";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./quiz.js",
  "./questions.js",
  "./manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
