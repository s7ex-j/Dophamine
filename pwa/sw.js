const VERSION = "feb3b0e91a71";
const BASE = "/Dophamine/pwa/";
const SHELL = "dophamine-pwa-" + VERSION;
const IMAGES = "dophamine-pwa-imagenes";
const FILES = ["(tabs)/index.html","(tabs)/more.html","(tabs)/strategy.html","(tabs)/training.html","+not-found.html","_expo/.routes.json","_expo/static/js/web/__common-a098d041807e4e64f8284c3e03579dfd.js","_expo/static/js/web/__expo-metro-runtime-8c088df87a31e4e6accd81c554ec290d.js","_expo/static/js/web/_layout-0d8bb5b987ac5140f07ab8986caa37e5.js","_expo/static/js/web/_layout-6617c43fc2f473765d4e94e98c14701a.js","_expo/static/js/web/achievements-e759151d26c3c48ea57aeab98f2a9135.js","_expo/static/js/web/add-food-2840c6daca2a4a900dc3cb0ec41e47d0.js","_expo/static/js/web/algorithm-8a56cbfb0aefcb1ebb39f4939fa53fb3.js","_expo/static/js/web/analysis-c52b3b5079690ead9eb88c87244feb11.js","_expo/static/js/web/calendar-97e53dea462d2fdbd864439a80e83691.js","_expo/static/js/web/catalog-f1c1ebef1b7c0882120688fac15509e0.js","_expo/static/js/web/challenges-702c6b67d9d07b72ad795889c52ffb43.js","_expo/static/js/web/cleanup-5f145efbd4f676b22af91118a7182a00.js","_expo/static/js/web/coach-c67e77303f0177d53f78aded0c4145b2.js","_expo/static/js/web/data-852f290b82b8e827be00c655e77de591.js","_expo/static/js/web/diet-655c1c0b54812127d3a672f90817e378.js","_expo/static/js/web/edit-entry-e2798bd30e3831d77898454674646b57.js","_expo/static/js/web/exercise-6deee8925ca02d11b02623751a0d1920.js","_expo/static/js/web/gyms-74335a5e9b929f86ab9ae8b7c388179a.js","_expo/static/js/web/habits-19943fbe9c86437733663f1e3b566c25.js","_expo/static/js/web/health-abdbf69cda573951d7bdd5f59fcbfd1c.js","_expo/static/js/web/index-2f6f5aa0d4f864d1d0eea18c7bc51abb.js","_expo/static/js/web/index-9030f22549f2c785de80480762606371.js","_expo/static/js/web/index-eddd310ff06e3ac5b4efd7a822e01c8d.js","_expo/static/js/web/insight-5635b4caac9cd8e68a6c630bf427a599.js","_expo/static/js/web/library-8a62c71a1ca3f21f3319bdb0466f9e82.js","_expo/static/js/web/link-a606ed82aee872845672ec561943b868.js","_expo/static/js/web/meals-047fa85a6b0804b26e713706a540dddc.js","_expo/static/js/web/measurements-4b4c11730eae5d3a3246665d5db62a5d.js","_expo/static/js/web/more-9c47d586bfbee73edcfbebc5b9a50e9c.js","_expo/static/js/web/my-routine-cae11e11bfb9c9a2874da756c4d3e15c.js","_expo/static/js/web/nutrients-d8a6f49235410ddf72cb86ec5718986c.js","_expo/static/js/web/period-ea645efd8dcd215c9a58a477b15fc760.js","_expo/static/js/web/photos-a52c875f7eed36896341010913220b14.js","_expo/static/js/web/reminders-e1c7c5643549f4ecff7b2dbb32002f7a.js","_expo/static/js/web/routine-dd70650e8805f5329f83c917ee8d4961.js","_expo/static/js/web/session-5247cab80758ffd224a0e08b0485bd17.js","_expo/static/js/web/strategy-444d64c92350eae4880068b5cc0725a7.js","_expo/static/js/web/training-879a51ec4b191de74db0505d7f779853.js","_expo/static/js/web/week-share-df937490e56b3bd7ea99d0c9aedb940c.js","_expo/static/js/web/wellbeing-e76e4b1595075c39932b7d8bdabc18a2.js","_sitemap.html","achievements.html","add-food.html","algorithm.html","analysis.html","assets/assets/images/icon.21a937c12619bbe99204f01a1dfde8ec.png","assets/assets/term/amor.3ea7ae55b8ac957ef008643f6766154b.webp","assets/assets/term/concentrado.712c8924f5c9311c3dbe5ef663fcff28.webp","assets/assets/term/dormido.a75c23d2aaafe1c5860f9794dd8f0195.webp","assets/assets/term/enojado.06b5dea4f4f34bffac78c294fa2ae483.webp","assets/assets/term/error.f761411da42cd4a7b0c436b8decdfef0.webp","assets/assets/term/feliz.53ee2313906215ff3f0f15761b051008.webp","assets/assets/term/guino.8c427cf93193a80071adbe3f86290f20.webp","assets/assets/term/listo.f0358328d8039fd32326928fddf3df71.webp","assets/assets/term/muy-feliz.2b251cea0f3718be5e894531f30ceabb.webp","assets/assets/term/neutral.8a0bd8068355a4fbbb381d713ee8da57.webp","assets/assets/term/orgullo.492203aff950789bd13f458178728ca9.webp","assets/assets/term/pensando.7bf2c56f3ee53835ef40ca0cdb979c6a.webp","assets/assets/term/sorpresa.e4f12e7beb133fbc354d279742504049.webp","assets/assets/term/sospecha.ab20760b1aa99434fe8ef762123e56c0.webp","assets/assets/term/susto.4390a5f7b01e4ef453de29c3b437cb56.webp","assets/assets/term/triste.b90ea8d69db1f4b8c31cdcd987fd6c2b.webp","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/600SemiBold/BricolageGrotesque_600SemiBold.e5b5fc505484ff3ca24da73cba67c660.ttf","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/400Regular/InstrumentSans_400Regular.2b81d5b6a0ff6239ab299c80e4fcceb7.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/500Medium/InstrumentSans_500Medium.e0b177a490e51f6ceac9eedac735288c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/600SemiBold/InstrumentSans_600SemiBold.b0c4d14368e931d548bddc090025985c.ttf","assets/node_modules/@expo-google-fonts/instrument-sans/700Bold/InstrumentSans_700Bold.7b231148a21889380b11d49e774202ee.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.a0147b5ab9e4946e81879aef45313def.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.3aba5b9b33104e426ed11fe6b5789753.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","calendar.html","catalog.html","challenges.html","cleanup.html","coach.html","data.html","diet.html","edit-entry.html","exercise.html","gyms.html","habits.html","health.html","index.html","insight.html","library.html","link.html","manifest.webmanifest","meals.html","measurements.html","more.html","my-routine.html","nutrients.html","period.html","photos.html","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","reminders.html","routine.html","session.html","strategy.html","training.html","week-share.html","wellbeing.html"];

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
