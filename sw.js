/* PulseFit service worker. vite.config.ts fills in the version and file list. */
const CACHE = 'pulsefit-d753c0de1d';
const FILES = ["./","assets/index-BcmpOSVe.js","assets/App-DSyG7VW0.js","assets/Builder-BaVInr53.js","assets/Confetti-DirjC8jk.js","assets/Cook-BF2q6fDt.js","assets/ExercisePage-DOR2Q4pO.js","assets/ExerciseRow-DbtHka-j.js","assets/FoodLog-4P5OIr-X.js","assets/Install-DH9ocrI_.js","assets/MyRecipes-DRYo_MwV.js","assets/MyRecipes-dB0XQdWC.js","assets/PlanPage-TOkeC_1u.js","assets/Player-Cve8vIp0.js","assets/Profile-BVbs1ore.js","assets/Progress-Mjnpy1iF.js","assets/RecipePage-CEHe55ES.js","assets/RecipePage-DjFJfhSB.js","assets/Recipes-DbyGh5ID.js","assets/RoutineEditor-DkYLnjV4.js","assets/StretchPlayer-BaOdq-Kb.js","assets/Stretching-B8kjrCnk.js","assets/Timers-DbVmHl_A.js","assets/Workouts-BQ0ZcJQC.js","assets/Workouts-DScUCigY.js","assets/calendar-plus-BHanjOQP.js","assets/check-DVocdVY0.js","assets/chevron-left-DsSYB7al.js","assets/chevron-right-D5yaNUwK.js","assets/copy-CLUfuHr7.js","assets/de-DiBgVujq.js","assets/exercises-KrB0Jb16.js","assets/format-M7AtY8Im.js","assets/fuse-BLwp12QL.js","assets/hu-Cwcu41iQ.js","assets/pencil-CQ1KqD2M.js","assets/photos-BwKXLzcJ.js","assets/plans-BB9cWI3N.js","assets/react-dom-DKpreRN7.js","assets/recipe-DyTTZgmQ.js","assets/reminder-CycJ5m1d.js","assets/save-DZYjH_-C.js","assets/search-D4yOt0xq.js","assets/shopping-cart-9GVced6M.js","assets/skip-forward-CB7JM87Z.js","assets/stats-DwA9kVYi.js","assets/stretch-CZJTelJQ.js","assets/trash-BncrqdCt.js","assets/useCountdown-bSVY5djb.js","assets/useDrag-7cMSA_6u.js","assets/volume-x-CIiNB2f-.js","assets/wind-Alq0fbvc.js","assets/index-5OnJ7fPi.css","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","data/recipes.json","icons/apple-touch-icon.png","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","manifest.json","robots.txt"];

self.addEventListener('install', (event) => {
  // cache: 'reload' bypasses the HTTP cache so a new version never stores stale files.
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith('pulsefit-') && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

// The page asks us to take over once the user accepts an update.
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const key = request.mode === 'navigate' ? './' : request;
      const hit = await cache.match(key, { ignoreSearch: true, ignoreVary: true });
      return hit ?? fetch(request);
    })(),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow('./'))),
  );
});
