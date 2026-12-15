/* HK Google live-traffic overlay.
 *
 * Loaded by the web surfaces only. Nothing is requested from Google
 * until a person taps the Traffic button (or the driver app opens
 * the standalone traffic page). The browser key is replaced once,
 * at publish time, in the single constant below; it is restricted
 * to the hk-live website in Google Cloud.
 */
(function () {
  'use strict';

  var GOOGLE_MAPS_KEY ='AIzaSyCA8k0jVmuoHN2sPTUbYmIpsW0FUW-dya0';
  var loadPromise = null;
  var authFailed = false;
  var previousAuthFailure = window.gm_authFailure;

  function injectCss() {
    if (document.getElementById('hk-traffic-css')) return;
    var style = document.createElement('style');
    style.id = 'hk-traffic-css';
    style.textContent = [
      '.hk-traffic-btn{position:absolute;top:12px;inset-inline-start:12px;z-index:6;',
      'border:none;border-radius:999px;background:#fff;color:#173a35;padding:12px 16px;',
      'font:800 15px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
      'box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-btn.hk-on{background:#1a73e8;color:#fff}',
      '.hk-traffic-btn:disabled{opacity:.65;cursor:wait}',
      '.hk-traffic-overlay{position:absolute;inset:0;z-index:4;display:none;background:#e8e4e6}',
      '.hk-traffic-overlay.hk-show{display:block}',
      '.hk-traffic-msg{position:absolute;left:12px;right:12px;bottom:12px;z-index:7;',
      'display:none;background:#fff;color:#7a1f1f;border:1px solid #e3b3b3;',
      'border-radius:12px;padding:11px 13px;font:700 14px/1.4 system-ui,sans-serif;',
      'box-shadow:0 2px 10px rgba(0,0,0,.3)}',
      '.hk-traffic-msg.hk-show{display:block}'
    ].join('');
    document.head.appendChild(style);
  }

  function keyReady() {
    return GOOGLE_MAPS_KEY && GOOGLE_MAPS_KEY.indexOf('__HK_') !== 0;
  }

  function loadGoogle() {
    if (window.google && window.google.maps && window.google.maps.Map) {
      return Promise.resolve(window.google.maps);
    }
    if (authFailed) return Promise.reject(new Error('Google Maps authorisation failed'));
    if (!keyReady()) return Promise.reject(new Error('Google Maps key is not configured'));
    if (loadPromise) return loadPromise;

    loadPromise = new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        loadPromise = null;
        reject(new Error('Google Maps timed out'));
      }, 15000);

      window.__hkGoogleMapsReady = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (window.google && window.google.maps) resolve(window.google.maps);
        else reject(new Error('Google Maps did not initialise'));
      };

      window.gm_authFailure = function () {
        authFailed = true;
        loadPromise = null;
        if (typeof previousAuthFailure === 'function') {
          try { previousAuthFailure(); } catch (e) {}
        }
        document.dispatchEvent(new CustomEvent('hk-google-auth-failure'));
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(new Error('Google Maps authorisation failed'));
        }
      };

      var script = document.createElement('script');
      script.async = true;
      script.defer = true;
      script.src = 'https://maps.googleapis.com/maps/api/js?key=' +
        encodeURIComponent(GOOGLE_MAPS_KEY) +
        '&callback=__hkGoogleMapsReady&loading=async';
      script.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        loadPromise = null;
        reject(new Error('Google Maps could not load'));
      };
      document.head.appendChild(script);
    });
    return loadPromise;
  }

  function normalizeHeading(heading) {
    heading = Number(heading);
    if (!isFinite(heading)) return 0;
    return ((heading % 360) + 360) % 360;
  }

  function clampZoom(zoom) {
    zoom = Math.round(Number(zoom));
    if (!isFinite(zoom)) zoom = 12;
    return Math.max(3, Math.min(20, zoom));
  }

  function baseView(map) {
    var center = null;
    try { center = map.gl.getCenter(); } catch (e) {}
    if (!center) center = { lat: 25.27, lng: 55.35 };
    var zoom = 12;
    try { zoom = map.getZoom(); } catch (e) {}
    var heading = 0;
    try {
      heading = (typeof map.hkBearing === 'function') ? map.hkBearing() :
        ((map.gl && typeof map.gl.getBearing === 'function') ? map.gl.getBearing() : 0);
    } catch (e) {}
    return { lat: center.lat, lng: center.lng, zoom: clampZoom(zoom),
      heading: normalizeHeading(heading) };
  }

  function createGoogleMap(maps, overlay, view) {
    var options = {
      center: { lat: view.lat, lng: view.lng },
      zoom: view.zoom,
      heading: normalizeHeading(view.heading),
      gestureHandling: 'greedy',
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      zoomControl: true,
      clickableIcons: false
    };
    if (maps.RenderingType && maps.RenderingType.VECTOR) {
      options.renderingType = maps.RenderingType.VECTOR;
    }
    var gmap;
    try { gmap = new maps.Map(overlay, options); }
    catch (e) {
      delete options.renderingType;
      gmap = new maps.Map(overlay, options);
    }
    var traffic = new maps.TrafficLayer({ autoRefresh: true });
    traffic.setMap(gmap);
    return { map: gmap, traffic: traffic };
  }

  function attach(map, container) {
    if (!map || !container || container.querySelector('.hk-traffic-btn')) return null;
    injectCss();
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'hk-traffic-btn';
    button.textContent = '🚦 Traffic';
    button.title = 'Show Google live traffic';
    button.setAttribute('aria-label', 'Show Google live traffic');
    button.setAttribute('aria-pressed', 'false');
    var overlay = document.createElement('div');
    overlay.className = 'hk-traffic-overlay';
    overlay.setAttribute('aria-label', 'Google live traffic map');
    var message = document.createElement('div');
    message.className = 'hk-traffic-msg';
    message.setAttribute('role', 'status');
    container.appendChild(overlay);
    container.appendChild(button);
    container.appendChild(message);
    var visible = false;
    var googleState = null;
    var manualUntil = 0;
    var googleMovedByUser = false;
    var syncQueued = false;
    function showMessage(text) {
      message.textContent = text;
      message.classList.add('hk-show');
      setTimeout(function () { message.classList.remove('hk-show'); }, 6000);
    }
    function setVisible(on) {
      visible = on;
      overlay.classList.toggle('hk-show', on);
      button.classList.toggle('hk-on', on);
      button.textContent = on ? '✕ Traffic' : '🚦 Traffic';
      button.title = on ? 'Back to the live delivery map' : 'Show Google live traffic';
      button.setAttribute('aria-label', button.title);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && googleState) {
        setTimeout(function () {
          try {
            window.google.maps.event.trigger(googleState.map, 'resize');
            syncFromBase(true);
          } catch (e) {}
        }, 30);
      }
    }
    function syncFromBase(force) {
      if (!visible || !googleState) return;
      if (!force && Date.now() < manualUntil) return;
      var view = baseView(map);
      try {
        googleState.map.setCenter({ lat: view.lat, lng: view.lng });
        if (googleState.map.getZoom() !== view.zoom) googleState.map.setZoom(view.zoom);
        if (typeof googleState.map.setHeading === 'function') {
          googleState.map.setHeading(view.heading);
        }
      } catch (e) {}
    }
    function queueSync() {
      if (!visible || syncQueued) return;
      syncQueued = true;
      requestAnimationFrame(function () {
        syncQueued = false;
        syncFromBase(false);
      });
    }
    if (map.gl && typeof map.gl.on === 'function') {
      map.gl.on('move', queueSync);
      map.gl.on('zoom', queueSync);
      map.gl.on('rotate', queueSync);
    }
    document.addEventListener('hk-google-auth-failure', function () {
      if (!visible) return;
      setVisible(false);
      showMessage('Google traffic is unavailable right now. The live delivery map is still working.');
    });
    button.addEventListener('click', function () {
      if (visible) {
        if (googleState && googleMovedByUser) {
          try {
            var c = googleState.map.getCenter();
            if (c) map.setView([c.lat(), c.lng()], clampZoom(googleState.map.getZoom()));
          } catch (e) {}
        }
        googleMovedByUser = false;
        setVisible(false);
        return;
      }
      button.disabled = true;
      button.textContent = '🚦 Loading…';
      loadGoogle().then(function (maps) {
        if (!googleState) {
          googleState = createGoogleMap(maps, overlay, baseView(map));
          maps.event.addListener(googleState.map, 'dragstart', function () {
            manualUntil = Date.now() + 15000;
            googleMovedByUser = true;
          });
          maps.event.addListener(googleState.map, 'dblclick', function () {
            manualUntil = Date.now() + 15000;
            googleMovedByUser = true;
          });
        }
        button.disabled = false;
        setVisible(true);
      }).catch(function () {
        button.disabled = false;
        setVisible(false);
        showMessage('Google traffic could not load. The live delivery map is still working.');
      });
    });
    return {
      button: button,
      isVisible: function () { return visible; },
      sync: function () { syncFromBase(true); }
    };
  }

  function standalone(container, view) {
    injectCss();
    container.classList.add('hk-traffic-overlay', 'hk-show');
    var message = document.createElement('div');
    message.className = 'hk-traffic-msg';
    message.setAttribute('role', 'status');
    container.parentNode.appendChild(message);
    return loadGoogle().then(function (maps) {
      var state = createGoogleMap(maps, container, {
        lat: Number(view && view.lat) || 25.27,
        lng: Number(view && view.lng) || 55.35,
        zoom: clampZoom(view && view.zoom),
        heading: normalizeHeading(view && view.heading)
      });
      window.addEventListener('message', function (event) {
        var data = event && event.data;
        if (!data || data.type !== 'hk-traffic-view') return;
        var lat = Number(data.lat), lng = Number(data.lng);
        try {
          if (isFinite(lat) && isFinite(lng)) {
            state.map.setCenter({ lat: lat, lng: lng });
          }
          if (data.zoom != null) state.map.setZoom(clampZoom(data.zoom));
          if (data.heading != null && typeof state.map.setHeading === 'function') {
            state.map.setHeading(normalizeHeading(data.heading));
          }
          maps.event.trigger(state.map, 'resize');
        } catch (e) {}
      });
      return state;
    }).catch(function () {
      message.textContent = 'Google traffic could not load. Close this view and use the live delivery map.';
      message.classList.add('hk-show');
      return null;
    });
  }

  window.HKTraffic = { attach: attach, standalone: standalone };
})();
