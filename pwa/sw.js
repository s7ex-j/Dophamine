const VERSION = "ebe3ab48ce76";
const BASE = "/Dophamine/pwa/";
const SHELL = "dophamine-pwa-" + VERSION;
const IMAGES = "dophamine-pwa-imagenes";
const FILES = ["(tabs)/index.html","(tabs)/more.html","(tabs)/strategy.html","(tabs)/training.html","+not-found.html","_expo/.routes.json","_expo/static/js/web/__common-1331c02657aca0739026ad8098c6ddb0.js","_expo/static/js/web/__expo-metro-runtime-8c088df87a31e4e6accd81c554ec290d.js","_expo/static/js/web/_layout-32a6f294c851d8835d0e53b0f179a982.js","_expo/static/js/web/_layout-6dbb4560fe0d7963bc187228a6bc04c7.js","_expo/static/js/web/achievements-0d876db9021793ebb8e65a36d51dde67.js","_expo/static/js/web/add-food-644ff255281253facc332791e310bb8b.js","_expo/static/js/web/algorithm-9fa07394e4c833b98a4bb8536b664635.js","_expo/static/js/web/analysis-5eb6ed3489e482411c9f2cb7c30637a2.js","_expo/static/js/web/calendar-eb72a51a7e4ad2e59dd879ed9e7097cf.js","_expo/static/js/web/catalog-6bd75afa755a235851e4552f7434fcb6.js","_expo/static/js/web/challenges-f0ea84137a2a898f0d78ee5bcbd37ab7.js","_expo/static/js/web/cleanup-857e81dabce423278529541048c401b3.js","_expo/static/js/web/coach-4fa8a7c21e4744ce58d59afe49574930.js","_expo/static/js/web/colors-39d5b092b52e22f5f7f0f81813c4380c.js","_expo/static/js/web/data-dd7a7e4bf663342e9fbff47f3c0a253a.js","_expo/static/js/web/diet-ef0a0a636aeb72a08d816ecefa068ccd.js","_expo/static/js/web/edit-entry-753097690968ce39e32e86a749b1cca6.js","_expo/static/js/web/exercise-08d0efe718ed0d22d2a29ab2ec9cf68e.js","_expo/static/js/web/gyms-72e187f90d620a80960fd146e14437e9.js","_expo/static/js/web/habits-d80071829180bc3b76d2201958d76435.js","_expo/static/js/web/import-e88c27201ef5ab6a05c956c2c04d56f9.js","_expo/static/js/web/index-237f5f02238fcac6e3f349030a54369a.js","_expo/static/js/web/index-52b6fb11fc8b152894ebda3c4937c9ab.js","_expo/static/js/web/index-8a3720d81c9d4fb72b1774a4ca13b9db.js","_expo/static/js/web/insight-533ba50e4b5148b03792e95c7f5915cb.js","_expo/static/js/web/library-1ffd06ee920c375d9f47793d251b1f76.js","_expo/static/js/web/link-bc020f53405235b2e90e0a6f8b8c069e.js","_expo/static/js/web/meals-a64523104d5b42834ce3a893f40ef25b.js","_expo/static/js/web/measurements-c3077758d505a8aa9d911dd01713a2ac.js","_expo/static/js/web/month-3b44460e01a2a6704a01d3fc7136d170.js","_expo/static/js/web/month-share-3207b66d644bc5bc6c9b2f541ad84eee.js","_expo/static/js/web/more-d70bb5266f009a5fc20ac391df6def64.js","_expo/static/js/web/my-routine-b707568dc675ca13a411b9de257f36b7.js","_expo/static/js/web/nutrients-6c89846232516b0c4f7dd4a71dd8b662.js","_expo/static/js/web/period-c4e0d0b04efa97ba0026207899b52be4.js","_expo/static/js/web/photos-7aea2b8d0ad9b92108d971fbc3221dd4.js","_expo/static/js/web/reminders-fd5549175d928e0d03559b0b0232214d.js","_expo/static/js/web/routine-316f9f46e8cbe4b733d2868b411cdd1f.js","_expo/static/js/web/session-6bdbfeb9f9f3296ba04d0fbef2690704.js","_expo/static/js/web/strategy-91cfcf74555cbb2c6a6e3ceb6d0a4480.js","_expo/static/js/web/training-1a81adff988f842687a7c61c7acd95c7.js","_expo/static/js/web/week-share-8b645f234c3a2fb6931cad1f17688e23.js","_expo/static/js/web/wellbeing-2c5ac0b5feeed12e6bd9802348201dfb.js","_expo/static/js/web/workout-edit-3e07482d1b51134c2d25b28ebea60a2c.js","_expo/static/js/web/workout-summary-bcecc93e04dbfc3d6fb233be82dead46.js","_sitemap.html","achievements.html","add-food.html","algorithm.html","analysis.html","assets/assets/images/icon.21a937c12619bbe99204f01a1dfde8ec.png","assets/assets/term/amor.3ea7ae55b8ac957ef008643f6766154b.webp","assets/assets/term/concentrado.712c8924f5c9311c3dbe5ef663fcff28.webp","assets/assets/term/dormido.a75c23d2aaafe1c5860f9794dd8f0195.webp","assets/assets/term/enojado.06b5dea4f4f34bffac78c294fa2ae483.webp","assets/assets/term/error.f761411da42cd4a7b0c436b8decdfef0.webp","assets/assets/term/feliz.53ee2313906215ff3f0f15761b051008.webp","assets/assets/term/guino.8c427cf93193a80071adbe3f86290f20.webp","assets/assets/term/listo.f0358328d8039fd32326928fddf3df71.webp","assets/assets/term/muy-feliz.2b251cea0f3718be5e894531f30ceabb.webp","assets/assets/term/neutral.8a0bd8068355a4fbbb381d713ee8da57.webp","assets/assets/term/orgullo.492203aff950789bd13f458178728ca9.webp","assets/assets/term/pensando.7bf2c56f3ee53835ef40ca0cdb979c6a.webp","assets/assets/term/sorpresa.e4f12e7beb133fbc354d279742504049.webp","assets/assets/term/sospecha.ab20760b1aa99434fe8ef762123e56c0.webp","assets/assets/term/susto.4390a5f7b01e4ef453de29c3b437cb56.webp","assets/assets/term/triste.b90ea8d69db1f4b8c31cdcd987fd6c2b.webp","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/600SemiBold/BricolageGrotesque_600SemiBold.e5b5fc505484ff3ca24da73cba67c660.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/400Regular/InstrumentSans_400Regular.2b81d5b6a0ff6239ab299c80e4fcceb7.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/500Medium/InstrumentSans_500Medium.e0b177a490e51f6ceac9eedac735288c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/600SemiBold/InstrumentSans_600SemiBold.b0c4d14368e931d548bddc090025985c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/700Bold/InstrumentSans_700Bold.7b231148a21889380b11d49e774202ee.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.a0147b5ab9e4946e81879aef45313def.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.3aba5b9b33104e426ed11fe6b5789753.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","calendar.html","catalog.html","challenges.html","cleanup.html","coach.html","colors.html","data.html","diet.html","edit-entry.html","exercise.html","gyms.html","habits.html","import-summary.html","import.html","index.html","insight.html","library.html","link.html","manifest.webmanifest","meals.html","measurements.html","month-share.html","month.html","more.html","my-routine.html","nutrients.html","period.html","photos.html","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","reminders.html","routine.html","session.html","strategy.html","training.html","week-share.html","wellbeing.html","workout-edit.html","workout-summary.html"];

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
