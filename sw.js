/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-990a494f'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "402b66900e731ca748771b6fc5e7a068"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "ef12d94caeb6a67116a94fda13f01efc"
  }, {
    "url": "pwa-512x512.png",
    "revision": "3357d3ad6e127e20c3acbcec738c2473"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a5b7e0c16f9586d14b9bd42227dfed9d"
  }, {
    "url": "index.html",
    "revision": "bf1ed2b1f684fb3f4e9e05defada6e33"
  }, {
    "url": "favicon-32x32.png",
    "revision": "9780bf6eb271f719151ab4366bc90a3a"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "639c45ac28dcc5b3391f927987439897"
  }, {
    "url": "assets/index-C3Svb3pd.css",
    "revision": null
  }, {
    "url": "assets/index-BigiOXck.js",
    "revision": null
  }, {
    "url": "assets/aistudio/logo_f3a287d3.png",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "639c45ac28dcc5b3391f927987439897"
  }, {
    "url": "favicon-32x32.png",
    "revision": "9780bf6eb271f719151ab4366bc90a3a"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a5b7e0c16f9586d14b9bd42227dfed9d"
  }, {
    "url": "pwa-512x512.png",
    "revision": "3357d3ad6e127e20c3acbcec738c2473"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "ef12d94caeb6a67116a94fda13f01efc"
  }, {
    "url": "manifest.webmanifest",
    "revision": "8d1dba012ea5a136576d6eea683a47df"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/\/config\.js$/i, new workbox.NetworkFirst({
    "cacheName": "stockflow-config-cache",
    "networkTimeoutSeconds": 3,
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 2,
      maxAgeSeconds: 86400
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
