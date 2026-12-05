/* PulseFit service worker. vite.config.ts fills in the version and file list. */
const CACHE = 'pulsefit-d5345ac31e';
const FILES = ["./","assets/index-CxcUqfAh.js","assets/App-DJ8PGru5.js","assets/BadgeIcon-DlX2doQz.js","assets/BodyMap-DpIKh7WY.js","assets/Builder-CIGd-_VA.js","assets/Confetti-eNZ2I8K8.js","assets/Cook-COHnwK6w.js","assets/Dance-D4liC1UR.js","assets/ExercisePage-DeuGNpPF.js","assets/Figure-DRaRsymZ.js","assets/FlexArt-BwccIziG.js","assets/FlexReminder-BkOZirX2.js","assets/FoodLog-BooKlQ_m.js","assets/Goals-D7_HnFA7.js","assets/Install-BL_Lj11r.js","assets/MyRecipes-CkOmRIId.js","assets/MyRecipes-Q7VLpLvC.js","assets/PlanCard-CVVY17WT.js","assets/PlanPage-D45KJObX.js","assets/Player-BZXDVpHH.js","assets/Profile-BOhN8Lwp.js","assets/Progress-BrbFkyBG.js","assets/RecipePage-C1r21GIz.js","assets/RecipePage-R9C4_Gyp.js","assets/Recipes-8f3QIGTz.js","assets/RoutineEditor-C18E9BeK.js","assets/StretchPlayer-DWf1V89R.js","assets/Stretching-DXGaieh9.js","assets/Timers-RPIl7FyJ.js","assets/Workouts-CuHWTuW0.js","assets/Workouts-D3JgSbbm.js","assets/calendar-plus-BtCyB0vS.js","assets/camera-ClGTREg9.js","assets/check-CUgiEa_s.js","assets/chevron-down-v-NmwknV.js","assets/chevron-left-CoViOncc.js","assets/chevron-right-DO5raNgW.js","assets/copy-D6tO8NLM.js","assets/de-Btzgh1Fy.js","assets/es-CSMiqEsr.js","assets/flag-g5Pdwtf8.js","assets/fr-DYgE-coi.js","assets/fuse-BLwp12QL.js","assets/hu-B1voRuio.js","assets/it-D2qjeM9A.js","assets/ja-D0ow3qeL.js","assets/ko-CjU14HnD.js","assets/myworkout-DWZKE_1N.js","assets/photos-D6wWm43J.js","assets/pl-DItSV4uX.js","assets/pt-DshGDezU.js","assets/react-dom-D_E_sFXr.js","assets/recipe-B8rPc4_u.js","assets/refresh-cw-3i6uKzoU.js","assets/reminder-CewZGzyN.js","assets/rotate-ccw-Co2OLVK1.js","assets/ru-Czv7aVue.js","assets/save-aCsi0l9y.js","assets/shopping-cart-CR3D1wui.js","assets/skip-forward-BTGr7-z1.js","assets/stats-BRMqBy3S.js","assets/target-DjqPwdDe.js","assets/timer-BIAaWQ38.js","assets/tr-B6gHRigx.js","assets/trash-XABihN-g.js","assets/useCountdown-4uHEvBAs.js","assets/useDrag-CUfjmlmg.js","assets/volume-x-Kw_bJo8Z.js","assets/zap-Dw9ll6yQ.js","assets/zh-BV0jTwOK.js","assets/br-Cu5YU29T.svg","assets/es-d5m8M5h8.svg","assets/index-COO_opgZ.css","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","data/recipes.json","icons/apple-touch-icon.png","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","manifest.json","robots.txt"];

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
