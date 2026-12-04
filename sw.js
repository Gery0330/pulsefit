/* PulseFit service worker. vite.config.ts fills in the version and file list. */
const CACHE = 'pulsefit-2b3b56f01a';
const FILES = ["./","assets/index-DnP8TaKI.js","assets/App-Cyw6i1GH.js","assets/BadgeIcon-_YQLGQOW.js","assets/BodyMap-DG7Ogu_H.js","assets/Builder-CvF2ksJI.js","assets/Confetti-CazsoNN7.js","assets/Cook-BVHqFHfv.js","assets/ExercisePage-DAmxUN07.js","assets/ExerciseRow-CPPGw0mb.js","assets/Figure-BOEiobaz.js","assets/FlexArt-CsspbP_G.js","assets/FlexCard-uSYLEN8L.js","assets/FlexReminder-I7UfpcdZ.js","assets/FoodLog-BEOumAXv.js","assets/Goals-CrAJ7GGN.js","assets/Install-DPu-b_OK.js","assets/MyRecipes-Cxd40Pwv.js","assets/MyRecipes-DnJl-SI-.js","assets/PlanCard-C8vgTr34.js","assets/PlanPage-Oig2j5CV.js","assets/Player-xViTo_s5.js","assets/Profile-CjG_REXq.js","assets/Progress-j3mcEc8y.js","assets/RecipePage-D31mPt37.js","assets/RecipePage-DetbUEDC.js","assets/Recipes-CQbw8m9-.js","assets/RoutineEditor-_tAsgJl5.js","assets/SafetyNotes-Cq0MOCec.js","assets/StretchPlayer-w72F8l2X.js","assets/Stretching-CxvKCIiT.js","assets/Timers-BQ3Y5qGu.js","assets/Workouts-BoL-cHsg.js","assets/Workouts-TbFFLiL2.js","assets/calendar-plus-cAoespMT.js","assets/camera-EAelyuSu.js","assets/chevron-left-D9aKVMaD.js","assets/chevron-right-taqK_MA1.js","assets/copy-CREf5Nip.js","assets/de-BgwBiMIN.js","assets/fuse-BLwp12QL.js","assets/heart-DTCq5R4J.js","assets/hu-M56Ryza2.js","assets/pencil-CpjeMyJ5.js","assets/photos-FkcqDuWl.js","assets/program-vJL1tlZ6.js","assets/react-dom-BDnNNCFF.js","assets/recipe-YjQqIOBa.js","assets/refresh-cw-15DL83UK.js","assets/reminder-1xb4F9LV.js","assets/rotate-ccw-DVIDxwEC.js","assets/save-5_ztWXDR.js","assets/search-DoQK1z_m.js","assets/shopping-cart-AYChjNaG.js","assets/skip-forward-D0aAFz6r.js","assets/sliders-horizontal-BixFt2mH.js","assets/stats-DK-bCKfE.js","assets/target-J_8LPIJw.js","assets/trash-BLAo1pm7.js","assets/useCountdown-Bcuw0VxB.js","assets/useDrag-B2tqI7_V.js","assets/volume-x-Dx6Z7Gpb.js","assets/zap-BI0iJCEd.js","assets/index-BsdLTXo1.css","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","data/recipes.json","icons/apple-touch-icon.png","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","manifest.json","robots.txt"];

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
