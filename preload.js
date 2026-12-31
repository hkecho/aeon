/**
 * preload.js - Runs in <head> BEFORE the body is parsed.
 *
 * Root cause it fixes: the grayscale CSS silhouette (.tile::after / .glyph)
 * used to render instantly while real <img> tags were injected at the bottom
 * of the page by site.js and loaded asynchronously. The browser therefore
 * painted "silhouette -> image -> silhouette gone", which reads as a flash.
 *
 * Strategy: read every image URL straight from siteData and start downloading
 * them during the head phase, so by the time the body renders the images are
 * already in cache. The CSS silhouette is now hidden by default (only used as
 * an onerror fallback), so there is no frame in which it can appear.
 *
 * This file contains logic only - no copy or image paths. All URLs come from
 * siteData.js, which must be loaded before this script.
 */
(function () {
  "use strict";
  var D = window.siteData;
  if (!D) return;

  function assetUrl(src) {
    if (!src || !D.assetVersion) return src;
    if (/^(https?:)?\/\//i.test(src) || src.indexOf("data:") === 0) return src;
    return src + (src.indexOf("?") >= 0 ? "&" : "?") + "v=" + encodeURIComponent(D.assetVersion);
  }

  /* Collect every image path referenced anywhere in siteData. */
  var urls = [];
  function add(src) {
    if (!src) return;
    var u = assetUrl(src);
    if (urls.indexOf(u) < 0) urls.push(u);
  }

  if (D.products) {
    ["A", "B"].forEach(function (k) {
      var p = D.products[k];
      if (p && p.colors) p.colors.forEach(function (c) { add(c.image); });
    });
  }
  if (D.pages) {
    if (D.pages.about && D.pages.about.image) add(D.pages.about.image);
    if (D.pages.scenes && D.pages.scenes.items) {
      D.pages.scenes.items.forEach(function (x) { add(x.image); });
    }
  }

  /* Kick off all downloads now; results land in the browser cache. */
  urls.forEach(function (u) {
    var img = new Image();
    img.src = u;
  });
})();
