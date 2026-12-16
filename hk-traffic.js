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
      'border:none;border-radius:999px;background:#fff;color:#173a35;padding:12px 16px;min-height:44px;',
      'font:800 14px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
      'box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-btn.hk-on{background:#1a73e8;color:#fff}',
      '.hk-traffic-btn:disabled{opacity:.65;cursor:wait}',
      '.hk-traffic-overlay{position:absolute;inset:0;z-index:4;display:none;background:#e8e4e6;touch-action:none;overscroll-behavior:none}',
      '.hk-traffic-recenter{position:absolute;right:12px;bottom:44px;z-index:8;display:none;width:48px;height:48px;border:none;border-radius:50%;background:#1a73e8;color:#fff;font-size:22px;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-recenter.hk-show{display:block}',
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
    zoom = Number(zoom); /* keep fractional pinch zoom */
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
      clickableIcons: false,
      headingInteractionEnabled: true,
      tiltInteractionEnabled: true
    };
    /* Heading rotation needs Google's vector map. No Map ID is
       needed for this; if vector creation is unavailable, fall
       back to the normal map. */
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


  /* Hand drag/pinch detector on the overlay itself, capture phase,
     so it fires before Google handles the gesture. Sync pauses the
     instant a finger lands (no fighting the drag) and latches OFF
     once the hand actually moves/pinches, until explicit recenter. */
  function watchManual(el, state, onManual) {
    var startX = 0, startY = 0, pointers = {};
    var tapAt = 0, tapMoved = false, tapMulti = false;
    function count() { return Object.keys(pointers).length; }
    function down(x, y, id) {
      pointers[id] = { x: x, y: y };
      if (count() === 1) { startX = x; startY = y; tapAt = Date.now(); tapMoved = false; tapMulti = false; }
      state.touching = true;
      if (count() > 1) { tapMulti = true; onManual(); }
    }
    function move(x, y, id) {
      if (!pointers[id]) return;
      pointers[id] = { x: x, y: y };
      if (Math.hypot(x - startX, y - startY) > 14) tapMoved = true;
      if (count() > 1 || Math.hypot(x - startX, y - startY) > 8) onManual();
    }
    function up(id) {
      var wasSingle = count() === 1 && !!pointers[id];
      delete pointers[id];
      if (count() === 0) {
        state.touching = false;
        /* Short single-finger tap only: drag/pinch/long-press no pin. */
        if (wasSingle && !tapMulti && !tapMoved && Date.now() - tapAt <= 550) {
          state.lastTapAt = Date.now();
        }
      }
    }
    el.addEventListener('pointerdown', function (e) { down(e.clientX, e.clientY, e.pointerId); }, true);
    el.addEventListener('pointermove', function (e) { move(e.clientX, e.clientY, e.pointerId); }, true);
    ['pointerup','pointercancel'].forEach(function (ev) {
      el.addEventListener(ev, function (e) { up(e.pointerId); }, true);
    });
    if (typeof window !== 'undefined' && window.PointerEvent) return;
    el.addEventListener('touchstart', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i]; down(t.clientX, t.clientY, 't' + t.identifier);
      }
    }, { capture: true, passive: true });
    el.addEventListener('touchmove', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i]; move(t.clientX, t.clientY, 't' + t.identifier);
      }
    }, { capture: true, passive: true });
    ['touchend','touchcancel'].forEach(function (ev) {
      el.addEventListener(ev, function (e) {
        for (var i = 0; i < e.changedTouches.length; i++) up('t' + e.changedTouches[i].identifier);
      }, { capture: true, passive: true });
    });
  }

  /* Attach a Traffic toggle to an existing MapLibre-backed HK map.
     The existing map keeps running underneath, so live markers,
     follow-camera, chat and polling are untouched. */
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
    var manual = false; /* hand moved Google map: sync OFF until recenter */
    var gesture = { touching: false };
    var lastSyncAt = 0;
    var googleMovedByUser = false;
    var syncQueued = false;
    var recenterBtn = document.createElement('button');
    recenterBtn.type = 'button';
    recenterBtn.className = 'hk-traffic-recenter';
    recenterBtn.textContent = '◎';
    recenterBtn.title = 'Back to live position';
    recenterBtn.setAttribute('aria-label', 'Back to live position');
    container.appendChild(recenterBtn);
    function setManual(on) {
      manual = on;
      if (on) googleMovedByUser = true;
      recenterBtn.classList.toggle('hk-show', on && visible);
    }
    recenterBtn.addEventListener('click', function () {
      setManual(false);
      syncFromBase(true);
    });
    watchManual(overlay, gesture, function () { setManual(true); });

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
      recenterBtn.classList.toggle('hk-show', on && manual);
      if (on) setManual(false); /* opening Traffic = explicit live view */
      if (on && googleState) {
        /* The overlay was display:none; let Google measure it again. */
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
      if (force) setManual(false);
      if (manual || gesture.touching) return; /* never fight the hand */
      lastSyncAt = Date.now();
      var view = baseView(map);
      googleState._hkSyncing = true;
      try {
        googleState.map.setCenter({ lat: view.lat, lng: view.lng });
        if (googleState.map.getZoom() !== view.zoom) googleState.map.setZoom(view.zoom);
        if (typeof googleState.map.setHeading === 'function') {
          googleState.map.setHeading(view.heading);
        }
      } catch (e) {}
      setTimeout(function(){ if(googleState) googleState._hkSyncing = false; }, 400);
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
        /* Return to the place the person was inspecting in Google. */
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
          maps.event.addListener(googleState.map, 'dragstart', function () { setManual(true); });
          maps.event.addListener(googleState.map, 'dblclick', function () { setManual(true); });
          ['zoom_changed','heading_changed'].forEach(function(ev){
            maps.event.addListener(googleState.map, ev, function(){
              if(visible && googleState._hkSyncing !== true &&
                 Date.now() - lastSyncAt > 450) setManual(true);
            });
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

  /* Standalone page used inside the driver app iframe. The page
     itself is only loaded after the driver taps Traffic, so Google
     is still lazy. Its https origin satisfies the key restriction. */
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
      /* The driver app keeps this iframe alive between opens (one
         Google load) and sends the current delivery-map view here. */
      var manual2 = false, syncing2 = false, lastSync2 = 0;
      var gesture2 = { touching: false };
      var recenter2 = document.createElement('button');
      recenter2.type = 'button';
      recenter2.className = 'hk-traffic-recenter';
      recenter2.textContent = '◎';
      recenter2.title = 'Back to live position';
      recenter2.setAttribute('aria-label', 'Back to live position');
      container.parentNode.appendChild(recenter2);
      function setManual2(on) {
        manual2 = on;
        recenter2.classList.toggle('hk-show', on);
        try { window.parent.postMessage(
          { type: on ? 'hk-traffic-manual' : 'hk-traffic-live' }, '*'); } catch (e) {}
      }
      recenter2.addEventListener('click', function () { setManual2(false); });
      watchManual(container, gesture2, function () { if (!manual2) setManual2(true); });
      maps.event.addListener(state.map, 'click', function (e) {
        if (!e || !e.latLng) return;
        if (!gesture2.lastTapAt || Date.now() - gesture2.lastTapAt > 700) return;
        gesture2.lastTapAt = 0;
        try { window.parent.postMessage({ type: 'hk-traffic-pin',
          lat: e.latLng.lat(), lng: e.latLng.lng() }, '*'); } catch (err) {}
      });
      maps.event.addListener(state.map, 'dragstart', function () { if (!manual2) setManual2(true); });
      ['zoom_changed','heading_changed'].forEach(function(ev){
        maps.event.addListener(state.map, ev, function(){
          if(!syncing2 && Date.now() - lastSync2 > 450 && !manual2) setManual2(true);
        });
      });
      window.addEventListener('message', function (event) {
        if (event.source !== window.parent) return;
        var data = event && event.data;
        if (!data || (data.type !== 'hk-traffic-view' &&
                      data.type !== 'hk-traffic-recenter')) return;
        if (data.type === 'hk-traffic-recenter') setManual2(false);
        if (manual2 || gesture2.touching) return; /* hand wins, no snap-back */
        lastSync2 = Date.now();
        var lat = Number(data.lat), lng = Number(data.lng);
        syncing2 = true;
        try {
          if (isFinite(lat) && isFinite(lng)) {
            state.map.setCenter({ lat: lat, lng: lng });
          }
          if (data.zoom != null) state.map.setZoom(clampZoom(data.zoom));
          if (data.heading != null && typeof state.map.setHeading === 'function') {
            state.map.setHeading(normalizeHeading(data.heading));
          }
        } catch (e) {}
        setTimeout(function(){ syncing2 = false; }, 400);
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
