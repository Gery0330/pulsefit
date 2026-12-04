/* PulseFit service worker. vite.config.ts fills in the version and file list. */
const CACHE = 'pulsefit-92daab63d7';
const FILES = ["./","assets/index-E1vad0qW.js","assets/App-Bcjf7WyW.js","assets/BadgeIcon-UOMhpODd.js","assets/BodyMap-CMdpEcsx.js","assets/Builder-D2QqVn1f.js","assets/Confetti-BHX5-9CW.js","assets/Cook-CoG3uZGT.js","assets/Dance-9ouwUadC.js","assets/ExercisePage-nHGKSRGS.js","assets/Figure-C6ko7DKb.js","assets/FlexArt-CNV306Pn.js","assets/FlexReminder-CWJANN86.js","assets/FoodLog-CciVM1Bc.js","assets/Goals-ajQS0X_N.js","assets/Install-CzSrDkLL.js","assets/MyRecipes-B70C9P0s.js","assets/MyRecipes-Ddg1dVD1.js","assets/PlanCard-DyCVrFZ3.js","assets/PlanPage-C4Cgxeef.js","assets/Player-BLuseFTm.js","assets/Profile-DKnrQLAr.js","assets/Progress-Dn4-J9Mb.js","assets/RecipePage-D32UOvvn.js","assets/RecipePage-NN7sQf_o.js","assets/Recipes-Dw_zFgG8.js","assets/RoutineEditor-BtEBcblF.js","assets/StretchPlayer-C7JgcmJe.js","assets/Stretching-CZBNy_xj.js","assets/Timers-CBSxoL04.js","assets/Workouts-BpMG7OMm.js","assets/Workouts-DP7Pfds4.js","assets/calendar-plus-BBX-F-Q9.js","assets/camera-C_GYEAMV.js","assets/chevron-left-DYh6ULV4.js","assets/chevron-right-B7BuvJ1y.js","assets/copy-DLB0COs3.js","assets/de-fzLDWXgD.js","assets/flag-BoQDhIU1.js","assets/fuse-BLwp12QL.js","assets/hu-BilAdEz2.js","assets/myworkout-BYQfOxAL.js","assets/photos-Cwe16eH5.js","assets/react-dom-B9mthxEC.js","assets/recipe-C81UDwLC.js","assets/refresh-cw-CywNy5wT.js","assets/reminder-CCqLQSGj.js","assets/rotate-ccw-8OfNvFXZ.js","assets/save-D-sEOxrG.js","assets/shopping-cart-B8TbIIx_.js","assets/skip-forward-PaR_mNP6.js","assets/stats-1pF8WJ9k.js","assets/target-D_7RymAm.js","assets/timer-BqDcRm0K.js","assets/trash-BzgXws1i.js","assets/useCountdown-CiwxuAMp.js","assets/useDrag-CLWOoat1.js","assets/volume-x-VCsnFh_P.js","assets/zap-BpQK3VQd.js","assets/index-efsj_yhb.css","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","data/recipes.json","icons/apple-touch-icon.png","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","manifest.json","robots.txt"];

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
