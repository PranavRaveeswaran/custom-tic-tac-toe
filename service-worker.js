const CACHE_PREFIX = "custom-tic-tac-toe-";
const CACHE_VERSION = "v4";
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const APP_FILES = [
    "./index.html",

    "./manifest.json",

    "./css/themes.css",
    "./css/style.css",
    "./css/rules.css",
    "./css/splash.css",

    "./js/board.js",
    "./js/game.js",
    "./js/basic.js",
    "./js/advanced.js",
    "./js/ai.js",
    "./js/advanced-ai.js",
    "./js/storage.js",
    "./js/settings.js",
    "./js/rules.js",
    "./js/splash.js",
    "./js/main.js",

    "./assets/icons/icon-192.png",
    "./assets/icons/icon-512.png",
    "./assets/icons/icon-maskable.png"
];

const APP_URLS = new Set(
    APP_FILES.map(file =>
        new URL(file, self.registration.scope).href
    )
);


// INSTALL EVENT

self.addEventListener("install", event =>
{
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache =>
            {
                return cache.addAll(
                    Array.from(APP_URLS)
                );
            })
    );
});


// ACTIVATE EVENT

self.addEventListener("activate", event =>
{
    event.waitUntil(
        caches.keys()
            .then(cacheNames =>
            {
                return Promise.all(
                    cacheNames
                        .filter(name =>
                            name.startsWith(CACHE_PREFIX) &&
                            name !== CACHE_NAME
                        )
                        .map(name => caches.delete(name))
                );
            })
            .then(() =>
            {
                return self.clients.claim();
            })
    );
});


// FETCH EVENT

self.addEventListener("fetch", event =>
{
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET")
    {
        return;
    }

    if (url.origin !== self.location.origin)
    {
        return;
    }

    if (request.mode === "navigate")
    {
        const scopeURL = self.registration.scope;

        const indexURL = new URL(
            "./index.html",
            scopeURL
        ).href;

        if (url.pathname === new URL(scopeURL).pathname ||
            url.pathname === new URL(indexURL).pathname)
        {
            event.respondWith(
                caches.open(CACHE_NAME)
                    .then(cache =>
                    {
                        return cache.match(indexURL);
                    })
                    .then(response =>
                    {
                        return response || fetch(request);
                    })
            );

            return;
        }
    }

    if (!APP_URLS.has(url.href))
    {
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME)
            .then(cache =>
            {
                return cache.match(request);
            })
            .then(response =>
            {
                return response || fetch(request);
            })
    );
});