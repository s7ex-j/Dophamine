const VERSION = "ebc5f94d6287";
const BASE = "/Dophamine/pwa/";
const SHELL = "dophamine-pwa-" + VERSION;
const IMAGES = "dophamine-pwa-imagenes";
const FILES = ["(tabs)/index.html","(tabs)/more.html","(tabs)/strategy.html","(tabs)/training.html","+not-found.html","_expo/.routes.json","_expo/static/js/web/__common-4c184e4a2cc467cc42e6e7d7b4fa6332.js","_expo/static/js/web/__expo-metro-runtime-8c088df87a31e4e6accd81c554ec290d.js","_expo/static/js/web/_layout-07aa1c3ba353711aec850d92ecf140cb.js","_expo/static/js/web/_layout-32a6f294c851d8835d0e53b0f179a982.js","_expo/static/js/web/achievements-0d1b0e777394e67a116cef06649b0068.js","_expo/static/js/web/add-food-8d2cf69b510cb03102d1958fc6403dce.js","_expo/static/js/web/algorithm-6a5785decd455f7c817312168d0bf2c0.js","_expo/static/js/web/analysis-27426b97821da4838f0dd5c79d897f8e.js","_expo/static/js/web/calendar-f0d91c6fac4ffd17735625e0b246f95b.js","_expo/static/js/web/catalog-d9690b0749172cbe8488dab4f97a5f6a.js","_expo/static/js/web/challenges-debcecd3337dddd928ad1fe0ad5893e1.js","_expo/static/js/web/cleanup-e37b76d1b4d517cb91994d515d6278db.js","_expo/static/js/web/coach-348d64d0bfb09a56cde95e10e0785e07.js","_expo/static/js/web/colors-a8d249a30e6e13488d2bca9b966a0edb.js","_expo/static/js/web/data-439f1886c8f9bfc28742be0dc1f6146d.js","_expo/static/js/web/diet-fd6bde2e3f7a519f6b48ec8f338121d0.js","_expo/static/js/web/edit-entry-67d42cfa153e5666585d148a955e924b.js","_expo/static/js/web/exercise-2b1c62714a000f1dcc24d0823c81eb89.js","_expo/static/js/web/gyms-0c0ed71e6baf7c9163a9966dd3f032a6.js","_expo/static/js/web/habits-1a65f9559d357cb24414ef04efa08c5a.js","_expo/static/js/web/import-4a54f082880bf88ffb73b4396e55718f.js","_expo/static/js/web/index-07915cdbc940b6673eb2b82a85a5c240.js","_expo/static/js/web/index-237f5f02238fcac6e3f349030a54369a.js","_expo/static/js/web/index-8dd9daa62c805ba64872c682174a837e.js","_expo/static/js/web/insight-42942b90c676316b8a85df2e9103d574.js","_expo/static/js/web/library-e24ab16ad0a818f92b4a9cc7c826fc4f.js","_expo/static/js/web/link-65065d2368eaffe001c4e0f40a53ac19.js","_expo/static/js/web/meals-873911d031162766f322dd712d8789be.js","_expo/static/js/web/measurements-402ed572827433c824edf299c259d914.js","_expo/static/js/web/month-78a24018b11e4431c47c67b1bcda9854.js","_expo/static/js/web/month-share-cd0163f66ce8b504fee00012c6a0ee32.js","_expo/static/js/web/more-1d6f04e96deaca7626dff2bb6aaf8f9d.js","_expo/static/js/web/my-routine-f5ba2a3a31e4bb7de3c6661e32032fad.js","_expo/static/js/web/nutrients-86cb22187a0a9c2f4e1fc6b61cf74b60.js","_expo/static/js/web/period-962c87fab78a23d8d05ef20da3758a29.js","_expo/static/js/web/photos-1051ac5ec5271407efcc12dbf186fee2.js","_expo/static/js/web/reminders-ebb3ff75fd396f58fad0965634898174.js","_expo/static/js/web/routine-3945d72d94436c40c29292930bce93a4.js","_expo/static/js/web/session-cdeb917ad8289a3a5edecf6956db2223.js","_expo/static/js/web/strategy-f097af801c71ff49e8fe35f917c11ff7.js","_expo/static/js/web/training-e3305026793c2d4152a5111f38760cae.js","_expo/static/js/web/week-share-cee1f21d7d85b1b71151b3bb0d6face4.js","_expo/static/js/web/wellbeing-15b22096307df875ca43ef04ac2cfa45.js","_expo/static/js/web/workout-edit-df60e11e711c14bff3968971097980f4.js","_expo/static/js/web/workout-summary-3cdecaf8c8679a3a938c22d43f73d78c.js","_sitemap.html","achievements.html","add-food.html","algorithm.html","analysis.html","assets/assets/images/icon.21a937c12619bbe99204f01a1dfde8ec.png","assets/assets/term/amor.3ea7ae55b8ac957ef008643f6766154b.webp","assets/assets/term/concentrado.712c8924f5c9311c3dbe5ef663fcff28.webp","assets/assets/term/dormido.a75c23d2aaafe1c5860f9794dd8f0195.webp","assets/assets/term/enojado.06b5dea4f4f34bffac78c294fa2ae483.webp","assets/assets/term/error.f761411da42cd4a7b0c436b8decdfef0.webp","assets/assets/term/feliz.53ee2313906215ff3f0f15761b051008.webp","assets/assets/term/guino.8c427cf93193a80071adbe3f86290f20.webp","assets/assets/term/listo.f0358328d8039fd32326928fddf3df71.webp","assets/assets/term/muy-feliz.2b251cea0f3718be5e894531f30ceabb.webp","assets/assets/term/neutral.8a0bd8068355a4fbbb381d713ee8da57.webp","assets/assets/term/orgullo.492203aff950789bd13f458178728ca9.webp","assets/assets/term/pensando.7bf2c56f3ee53835ef40ca0cdb979c6a.webp","assets/assets/term/sorpresa.e4f12e7beb133fbc354d279742504049.webp","assets/assets/term/sospecha.ab20760b1aa99434fe8ef762123e56c0.webp","assets/assets/term/susto.4390a5f7b01e4ef453de29c3b437cb56.webp","assets/assets/term/triste.b90ea8d69db1f4b8c31cdcd987fd6c2b.webp","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/600SemiBold/BricolageGrotesque_600SemiBold.e5b5fc505484ff3ca24da73cba67c660.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/400Regular/InstrumentSans_400Regular.2b81d5b6a0ff6239ab299c80e4fcceb7.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/500Medium/InstrumentSans_500Medium.e0b177a490e51f6ceac9eedac735288c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/600SemiBold/InstrumentSans_600SemiBold.b0c4d14368e931d548bddc090025985c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/700Bold/InstrumentSans_700Bold.7b231148a21889380b11d49e774202ee.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.a0147b5ab9e4946e81879aef45313def.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.3aba5b9b33104e426ed11fe6b5789753.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","calendar.html","catalog.html","challenges.html","cleanup.html","coach.html","colors.html","data.html","diet.html","edit-entry.html","exercise.html","gyms.html","habits.html","import-summary.html","import.html","index.html","insight.html","library.html","link.html","manifest.webmanifest","meals.html","measurements.html","month-share.html","month.html","more.html","my-routine.html","nutrients.html","period.html","photos.html","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","reminders.html","routine.html","session.html","strategy.html","training.html","week-share.html","wellbeing.html","workout-edit.html","workout-summary.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL).then((cache) =>
      cache.addAll(FILES.map((name) => new Request(BASE + encodeURI(name), { cache: "reload" }))),
    ),
  );
});

// La versión nueva entra cuando la anterior se cierra: nunca se mezclan archivos de dos versiones.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith("dophamine-pwa-") && name !== SHELL && name !== IMAGES)
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const PAGES = new Set(FILES.filter((name) => name.endsWith(".html")));
const pageFor = (path) => {
  const route = decodeURIComponent(path).replace(/\/+$/, "");
  if (!route) return "index.html";
  if (PAGES.has(route)) return route;
  if (PAGES.has(route + ".html")) return route + ".html";
  return PAGES.has(route + "/index.html") ? route + "/index.html" : "index.html";
};

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Solo lo propio: la búsqueda en Open Food Facts, si está encendida, va directo a la red.
  if (event.request.method !== "GET" || url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  const path = url.pathname.slice(BASE.length);
  if (event.request.mode === "navigate") {
    event.respondWith(
      caches
        .open(SHELL)
        .then((cache) => cache.match(BASE + encodeURI(pageFor(path))))
        .then((hit) => hit || fetch(event.request)),
    );
    return;
  }
  if (path.includes("assets/exercises/")) {
    event.respondWith(
      caches.open(IMAGES).then(async (cache) => {
        const hit = await cache.match(event.request, { ignoreSearch: true });
        if (hit) return hit;
        const response = await fetch(event.request);
        if (response.ok) event.waitUntil(cache.put(event.request, response.clone()));
        return response;
      }),
    );
    return;
  }
  event.respondWith(
    caches
      .open(SHELL)
      .then((cache) => cache.match(event.request, { ignoreSearch: true }))
      .then((hit) => hit || fetch(event.request)),
  );
});
