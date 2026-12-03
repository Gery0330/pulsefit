/* PulseFit service worker. vite.config.ts fills in the version and file list. */
const CACHE = 'pulsefit-cb6aa1430f';
const FILES = ["./","assets/index-m4aWWAE-.js","assets/App-XWI2KMV7.js","assets/BodyMap-BDPz3VZu.js","assets/Builder-kYVSgEIt.js","assets/Confetti-R3jCEmYq.js","assets/Cook-D84XnaEC.js","assets/ExercisePage-uRl83_hL.js","assets/ExerciseRow-DDa-31n5.js","assets/FoodLog-D-mdh-wB.js","assets/Install-CC8JdyrX.js","assets/MyRecipes-CDG3dGN7.js","assets/MyRecipes-Qu7bgBUg.js","assets/PlanCard-Dl4QaGp3.js","assets/PlanPage-D3dNiUcn.js","assets/Player-CR80ycw2.js","assets/Profile-CHeSVWgi.js","assets/Progress-CjmXwS40.js","assets/RecipePage-BvXUXLnY.js","assets/RecipePage-CQSD9JEt.js","assets/Recipes-DKCgArVQ.js","assets/RoutineEditor-BmSNnBIU.js","assets/StretchPlayer-sF9iwcMp.js","assets/Stretching-Dz8Q_fJW.js","assets/Timers-DtWE-ZJ_.js","assets/Workouts-DkOJD3U9.js","assets/Workouts-keJYeTt5.js","assets/calendar-plus-3igoDcJ4.js","assets/chevron-left-By7ae05w.js","assets/chevron-right-BPwUroLw.js","assets/copy-CAeFHiwx.js","assets/de-BASwwv0U.js","assets/exercises-zb6XqLnk.js","assets/format-DKTYFrCy.js","assets/fuse-BLwp12QL.js","assets/hu-BA_pzggO.js","assets/pencil-iXjU4SwB.js","assets/photos-B23aicDA.js","assets/program-rPgO2Z7q.js","assets/react-dom-BgIIhrRo.js","assets/recipe-C5xjSaIu.js","assets/reminder-BO6fE7Cn.js","assets/rotate-ccw-8jEY95dv.js","assets/save-DOtnWVul.js","assets/search-OHh2UP69.js","assets/shopping-cart-CNxS4_jA.js","assets/skip-forward-BYuqQpZE.js","assets/sliders-horizontal-CdOMhkBx.js","assets/stats-CSSYRgt_.js","assets/stretch-q-Bwuzer.js","assets/trash-BZQN_A9C.js","assets/useCountdown-Ccdoj0UF.js","assets/useDrag-C_MC3bhM.js","assets/volume-x-CLN6SjSO.js","assets/wind-eTW225NP.js","assets/index-BKPYe882.css","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","data/recipes.json","icons/apple-touch-icon.png","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","manifest.json","robots.txt"];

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
