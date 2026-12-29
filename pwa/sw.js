const VERSION = "b87358dbd017";
const BASE = "/Dophamine/pwa/";
const SHELL = "dophamine-pwa-" + VERSION;
const IMAGES = "dophamine-pwa-imagenes";
const FILES = ["(tabs)/index.html","(tabs)/more.html","(tabs)/strategy.html","(tabs)/training.html","+not-found.html","_expo/.routes.json","_expo/static/js/web/__common-9de679a835cba98f11edc1b95c13a624.js","_expo/static/js/web/__expo-metro-runtime-8c088df87a31e4e6accd81c554ec290d.js","_expo/static/js/web/_layout-2eaa60f5d1ed03a3b4f48e18e5d5e30a.js","_expo/static/js/web/_layout-9a2579713541dd685652918a402243fa.js","_expo/static/js/web/achievements-64599fe22201d08d0ac624b7f615be87.js","_expo/static/js/web/add-food-01c8a32cf67a827d6f8ca1eb8bccd837.js","_expo/static/js/web/algorithm-737562fe1a7b7745868400276afd5f26.js","_expo/static/js/web/analysis-8c31e358ec7c3b5fd72855120152b56b.js","_expo/static/js/web/calendar-727f24521612243e2169bbb6e2733fe0.js","_expo/static/js/web/catalog-88574224b7ab9873f62029750585bee0.js","_expo/static/js/web/challenges-70693427cd2754a2661c4d3f8f90edf2.js","_expo/static/js/web/cleanup-0f666c7e42cca959f5a6d2c0041e9fee.js","_expo/static/js/web/coach-600fc4f02d9ab240ed6bd0263434be7a.js","_expo/static/js/web/colors-de514900f7dfb4f5b4f08c0c4a44eb44.js","_expo/static/js/web/data-8a72d5ee46773115fffd2ca82b720979.js","_expo/static/js/web/diet-c49da7912a7aa087ffe673748579a9b3.js","_expo/static/js/web/edit-entry-a9a7c0843675b8e9640a52ea9cd5045e.js","_expo/static/js/web/exercise-1cd9223dfa0b33f2375d3768347577f3.js","_expo/static/js/web/gyms-6d1db6e81be9a78881a02692c971c8f7.js","_expo/static/js/web/habits-590cae3083161c3551b5a6ea66b62b82.js","_expo/static/js/web/import-bd75e2831bc09a3c1849233eee0c4dcc.js","_expo/static/js/web/index-0cd2dbda5a1f37f622fb3ee39499debd.js","_expo/static/js/web/index-237f5f02238fcac6e3f349030a54369a.js","_expo/static/js/web/index-946b1511e2fac4c6a18e7f26d692f60c.js","_expo/static/js/web/index-d7eee019de5b03a1353cde0a520d2535.js","_expo/static/js/web/insight-37eda7f8a827ccc76cd4fdd4e03bf2e1.js","_expo/static/js/web/library-2e30bf2817dc7a04dce83400d54f02e2.js","_expo/static/js/web/link-432d2cf29fdc5584c6eea6bc84afc82e.js","_expo/static/js/web/meals-b8a284aedb6804808877129592050c7f.js","_expo/static/js/web/measurements-b6229129a102728093e6db785b04ace2.js","_expo/static/js/web/month-4fc3be5f63f090920d8a9fc07288c450.js","_expo/static/js/web/month-share-9a8d105925c30494cd00e24717ed03de.js","_expo/static/js/web/more-81c7a17c6457202bcafa23f418ace412.js","_expo/static/js/web/my-routine-5ea8342ac607e550574a03839ea73546.js","_expo/static/js/web/nutrients-64863d3e5148c51b9fa896eba874e574.js","_expo/static/js/web/period-95c76916963dd9746065b9792254292f.js","_expo/static/js/web/photos-7fa98c1dd9453aae3669a4676210fc3d.js","_expo/static/js/web/reminders-ccc2389a7f9a97cd137acba968e5a8c1.js","_expo/static/js/web/routine-efef6bccb76be7553a963d874acbc868.js","_expo/static/js/web/session-46f3c8803d8e0a684bc3931245782c5b.js","_expo/static/js/web/strategy-e9d28eac74959042b3324382d10adeea.js","_expo/static/js/web/training-fe66e435f4131c19a15ccad6fa8fdcd6.js","_expo/static/js/web/week-share-5d4238e9d0a33b604158a64f6285a2d8.js","_expo/static/js/web/wellbeing-5f6a19a6aec072d96d934be31cb642f8.js","_expo/static/js/web/workout-edit-6f3827483480b507c99ac3d27ed04084.js","_expo/static/js/web/workout-summary-c0f3d73d3efd8fcea0b6c2433c4656fb.js","_sitemap.html","achievements.html","add-food.html","algorithm.html","analysis.html","assets/assets/images/icon.21a937c12619bbe99204f01a1dfde8ec.png","assets/assets/term/amor.3ea7ae55b8ac957ef008643f6766154b.webp","assets/assets/term/concentrado.712c8924f5c9311c3dbe5ef663fcff28.webp","assets/assets/term/dormido.a75c23d2aaafe1c5860f9794dd8f0195.webp","assets/assets/term/enojado.06b5dea4f4f34bffac78c294fa2ae483.webp","assets/assets/term/error.f761411da42cd4a7b0c436b8decdfef0.webp","assets/assets/term/feliz.53ee2313906215ff3f0f15761b051008.webp","assets/assets/term/guino.8c427cf93193a80071adbe3f86290f20.webp","assets/assets/term/listo.f0358328d8039fd32326928fddf3df71.webp","assets/assets/term/muy-feliz.2b251cea0f3718be5e894531f30ceabb.webp","assets/assets/term/neutral.8a0bd8068355a4fbbb381d713ee8da57.webp","assets/assets/term/orgullo.492203aff950789bd13f458178728ca9.webp","assets/assets/term/pensando.7bf2c56f3ee53835ef40ca0cdb979c6a.webp","assets/assets/term/sorpresa.e4f12e7beb133fbc354d279742504049.webp","assets/assets/term/sospecha.ab20760b1aa99434fe8ef762123e56c0.webp","assets/assets/term/susto.4390a5f7b01e4ef453de29c3b437cb56.webp","assets/assets/term/triste.b90ea8d69db1f4b8c31cdcd987fd6c2b.webp","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/600SemiBold/BricolageGrotesque_600SemiBold.e5b5fc505484ff3ca24da73cba67c660.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/400Regular/InstrumentSans_400Regular.2b81d5b6a0ff6239ab299c80e4fcceb7.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/500Medium/InstrumentSans_500Medium.e0b177a490e51f6ceac9eedac735288c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/600SemiBold/InstrumentSans_600SemiBold.b0c4d14368e931d548bddc090025985c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/700Bold/InstrumentSans_700Bold.7b231148a21889380b11d49e774202ee.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.a0147b5ab9e4946e81879aef45313def.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.3aba5b9b33104e426ed11fe6b5789753.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","calendar.html","catalog.html","challenges.html","cleanup.html","coach.html","colors.html","data.html","diet.html","edit-entry.html","exercise.html","gyms.html","habits.html","import-summary.html","import.html","index.html","insight.html","library.html","link.html","manifest.webmanifest","meals.html","measurements.html","month-share.html","month.html","more.html","my-routine.html","nutrients.html","period.html","photos.html","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","reminders.html","routine.html","session.html","strategy.html","training.html","week-share.html","wellbeing.html","workout-edit.html","workout-summary.html"];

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
