/* HK Google live-traffic overlay.
 *
 * Loaded by the web surfaces only. Customer viewer auto-opens it
 * on link load (autoOpen); other surfaces wait for the Traffic
 * button (or the driver app opens the standalone traffic page). The browser key is replaced once,
 * at publish time, in the single constant below; it is restricted
 * to the hk-live website in Google Cloud.
 */
(function () {
  'use strict';

  var GOOGLE_MAPS_KEY = 'AIzaSyCmWdSyHBY496RSz1mNFfDR9A5bY1YRqu0';
  /* Driver UI language (parent passes ?lang=ar); default English.
     Customer/panel attach surfaces keep English unless lang=ar. */
  var TT_LANG = 'en';
  try { var _lm = /[?&]lang=(en|ar|bn|hi|ml|zh)\b/.exec(window.location.search); if (_lm) TT_LANG = _lm[1]; } catch (e) {}
  var TT = {
    en: { searchPh:'Search a place…', search:'Search', searching:'🔍 Searching…',
      noPlace:'No place found — try shop name + area, e.g. Al Manhal Abu Dhabi',
      searchOffline:'Search needs internet — tap map to drop a pin.',
      openingLink:'Opening this link in HK…',
      pasteLink:'Paste this link in the HK app search — the pin falls there.',
      mapType:'Map type', mapDefault:'🗺️ Default', mapSatellite:'🛰️ Satellite',
      mapTerrain:'⛰️ Terrain', mapTraffic:'🚦 Traffic', mapStreetView:'🧍 Street View',
      mapBuildings:'🏢 Raised buildings', streetViewNone:'No Street View photo near here.',
      jamToGo:'🚦 ~{t} to go', jamPlus:'🚦 {t} • traffic +{d} min', noJam:'🚦 {t} • no traffic delay', jamNoTraffic:'🚦 ~{t} (no traffic data)',
      savedBy:'Saved by {name}', sharedCustomer:'⭐ Shared customer',
      fullScreen:'Full screen', zoomIn:'Zoom in', zoomOut:'Zoom out',
      backMap:'Back to the delivery map', backLive:'Back to live position',
      newPin:'📌 New pin', pinNamePh:'Pin name (optional)', savePin:'💾 Save pin',
      addDelivery:'➕ Add delivery', deletePin:'🗑 Delete pin',
      addedDelivery:'✓ Added to delivery', pinSaved:'✓ Pin saved', pinRetry:'⚠ Not saved yet — press Save/Add again',
      blueLine:'Blue line drawn. Press Save pin / Add delivery on the card.',
      trafficShow:'Show Google live traffic', trafficLoading:'🚦 Loading…',
      trafficUnavailable:'Google traffic could not load. The live delivery map is still working.',
      trafficFail:'Google traffic could not load. Close this view and use the live delivery map.' },
    ar: { searchPh:'ابحث عن مكان…', search:'بحث', searching:'🔍 جارٍ البحث…',
      noPlace:'لم يُعثر على مكان — جرّب اسم المحل + المنطقة',
      searchOffline:'البحث يحتاج إلى الإنترنت — اضغط على الخريطة لوضع دبوس.',
      openingLink:'جارٍ فتح هذا الرابط في HK…',
      pasteLink:'الصق هذا الرابط في بحث تطبيق HK — سيقع الدبوس هناك.',
      mapType:'نوع الخريطة', mapDefault:'🗺️ افتراضي', mapSatellite:'🛰️ قمر صناعي',
      mapTerrain:'⛰️ تضاريس', mapTraffic:'🚦 حركة المرور', mapStreetView:'🧍 عرض الشارع',
      mapBuildings:'🏢 مبانٍ مرتفعة', streetViewNone:'لا توجد صورة عرض شارع قرب هنا.',
      jamToGo:'🚦 ~{t} للوصول', jamPlus:'🚦 {t} • ازدحام +{d} دقيقة', noJam:'🚦 {t} • لا تأخير ازدحام', jamNoTraffic:'🚦 ~{t} (بدون بيانات ازدحام)',
      savedBy:'حفظه {name}', sharedCustomer:'⭐ عميل مشترك',
      fullScreen:'ملء الشاشة', zoomIn:'تكبير', zoomOut:'تصغير',
      backMap:'عودة إلى خريطة التوصيل', backLive:'عودة إلى الموقع المباشر',
      newPin:'📌 دبوس جديد', pinNamePh:'اسم الدبوس (اختياري)', savePin:'💾 حفظ الدبوس',
      addDelivery:'➕ إضافة توصيل', deletePin:'🗑 حذف الدبوس',
      addedDelivery:'✓ أُضيف إلى التوصيل', pinSaved:'✓ حُفظ الدبوس', pinRetry:'⚠ لم يُحفظ بعد — اضغط حفظ/إضافة مرة أخرى',
      blueLine:'رُسم الخط الأزرق. اضغط حفظ الدبوس / إضافة للتوصيل في البطاقة.',
      trafficShow:'إظهار حركة مرور Google المباشرة', trafficLoading:'🚦 جارٍ التحميل…',
      trafficUnavailable:'تعذّر تحميل حركة مرور Google. خريطة التوصيل المباشرة تعمل.',
      trafficFail:'تعذّر تحميل حركة مرور Google. أغلق هذا العرض واستخدم خريطة التوصيل المباشرة.' },
    bn: { searchPh:'জায়গা খুঁজুন…', search:'খুঁজুন', searching:'🔍 খোঁজা হচ্ছে…',
      noPlace:'জায়গা পাওয়া যায়নি — দোকানের নাম + এলাকা দিয়ে চেষ্টা করুন',
      searchOffline:'Search-এর জন্য internet লাগবে — map-এ চাপ দিয়ে pin ফেলুন।',
      openingLink:'এই link HK-তে খোলা হচ্ছে…',
      pasteLink:'এই link HK app-এর search-এ paste করুন — pin সেখানে পড়বে।',
      mapType:'Map-এর ধরন', mapDefault:'🗺️ সাধারণ', mapSatellite:'🛰️ স্যাটেলাইট',
      mapTerrain:'⛰️ ভূখণ্ড', mapTraffic:'🚦 ট্রাফিক', mapStreetView:'🧍 Street View দেখুন',
      mapBuildings:'🏢 উঁচু ভবন', streetViewNone:'কাছে Street View ছবি নেই।',
      jamToGo:'🚦 ~{t} বাকি', jamPlus:'🚦 {t} • jam +{d} মিনিট', noJam:'🚦 {t} • jam-এ দেরি নেই', jamNoTraffic:'🚦 ~{t} (jam-এর হিসাব ছাড়া)',
      savedBy:'{name} save করেছেন', sharedCustomer:'⭐ Shared customer (সবার)',
      fullScreen:'Full screen করুন', zoomIn:'Zoom in (বড়)', zoomOut:'Zoom out (ছোট)',
      backMap:'Delivery map-এ ফিরুন', backLive:'Live অবস্থানে ফিরুন',
      newPin:'📌 নতুন pin', pinNamePh:'Pin-এর নাম (ইচ্ছা হলে)', savePin:'💾 Pin save করুন',
      addDelivery:'➕ Delivery যোগ করুন', deletePin:'🗑 Pin মুছুন',
      addedDelivery:'✓ Delivery-তে যোগ হয়েছে', pinSaved:'✓ Pin save হয়েছে', pinRetry:'⚠ এখনো save হয়নি — আবার Save/Add চাপুন',
      blueLine:'নীল line আঁকা হয়েছে। Card-এ Save pin / Add delivery চাপুন।',
      trafficShow:'Google live traffic দেখান', trafficLoading:'🚦 Loading হচ্ছে…',
      trafficUnavailable:'Google traffic load হয়নি। Live delivery map চলছে।',
      trafficFail:'Google traffic load হয়নি। এই view বন্ধ করে live delivery map ব্যবহার করুন।' },
    hi: { searchPh:'जगह खोजें…', search:'खोजें', searching:'🔍 खोजा जा रहा है…',
      noPlace:'जगह नहीं मिली — दुकान का नाम + इलाका लिखकर कोशिश करें',
      searchOffline:'Search के लिए internet चाहिए — map पर tap करके pin डालें।',
      openingLink:'यह link HK में खुल रहा है…',
      pasteLink:'यह link HK app के search में paste करें — pin वहीं गिरेगा।',
      mapType:'Map का प्रकार', mapDefault:'🗺️ सामान्य', mapSatellite:'🛰️ सैटेलाइट',
      mapTerrain:'⛰️ भूभाग', mapTraffic:'🚦 ट्रैफ़िक', mapStreetView:'🧍 Street View देखें',
      mapBuildings:'🏢 ऊँची इमारतें', streetViewNone:'पास में Street View photo नहीं है।',
      jamToGo:'🚦 ~{t} बाकी', jamPlus:'🚦 {t} • jam +{d} मिनट', noJam:'🚦 {t} • jam देरी नहीं', jamNoTraffic:'🚦 ~{t} (jam डेटा बिना)',
      savedBy:'{name} ने save किया', sharedCustomer:'⭐ Shared customer (सभी के लिए)',
      fullScreen:'Full screen करें', zoomIn:'Zoom in (बड़ा)', zoomOut:'Zoom out (छोटा)',
      backMap:'Delivery map पर वापस', backLive:'Live स्थिति पर वापस',
      newPin:'📌 नया pin', pinNamePh:'Pin का नाम (इच्छा हो तो)', savePin:'💾 Pin save करें',
      addDelivery:'➕ Delivery जोड़ें', deletePin:'🗑 Pin हटाएँ',
      addedDelivery:'✓ Delivery में जोड़ा गया', pinSaved:'✓ Pin save हो गया', pinRetry:'⚠ अभी save नहीं हुआ — फिर Save/Add दबाएँ',
      blueLine:'नीली line बन गई। Card पर Save pin / Add delivery दबाएँ।',
      trafficShow:'Google live traffic दिखाएँ', trafficLoading:'🚦 Loading हो रहा है…',
      trafficUnavailable:'Google traffic load नहीं हुआ। Live delivery map चल रहा है।',
      trafficFail:'Google traffic load नहीं हुआ। यह view बंद करके live delivery map इस्तेमाल करें।' },
    ml: { searchPh:'സ്ഥലം തിരയൂ…', search:'തിരയൂ', searching:'🔍 തിരയുന്നു…',
      noPlace:'സ്ഥലം കണ്ടെത്തിയില്ല — കടയുടെ പേരും പ്രദേശവും ചേർത്ത് ശ്രമിക്കൂ',
      searchOffline:'Search-ന് internet വേണം — map-ൽ അമർത്തി pin ഇടൂ.',
      openingLink:'ഈ link HK-യിൽ തുറക്കുന്നു…',
      pasteLink:'ഈ link HK app search-ൽ paste ചെയ്യൂ — pin അവിടെ വീഴും.',
      mapType:'Map തരം', mapDefault:'🗺️ സാധാരണ', mapSatellite:'🛰️ സാറ്റലൈറ്റ്',
      mapTerrain:'⛰️ ഭൂപ്രദേശം', mapTraffic:'🚦 ട്രാഫിക്', mapStreetView:'🧍 Street View കാണുക',
      mapBuildings:'🏢 ഉയർന്ന കെട്ടിടങ്ങൾ', streetViewNone:'അടുത്ത് Street View photo ഇല്ല.',
      jamToGo:'🚦 ~{t} ബാക്കി', jamPlus:'🚦 {t} • jam +{d} മിനിറ്റ്', noJam:'🚦 {t} • jam കാലതാമസമില്ല', jamNoTraffic:'🚦 ~{t} (jam ഡാറ്റയില്ലാതെ)',
      savedBy:'{name} save ചെയ്തു', sharedCustomer:'⭐ Shared customer (എല്ലാവർക്കും)',
      fullScreen:'Full screen ആക്കുക', zoomIn:'Zoom in (വലുത്)', zoomOut:'Zoom out (ചെറുത്)',
      backMap:'Delivery map-ലേക്ക് മടങ്ങൂ', backLive:'Live സ്ഥാനത്തേക്ക് മടങ്ങൂ',
      newPin:'📌 പുതിയ pin', pinNamePh:'Pin പേര് (ഇഷ്ടമെങ്കിൽ)', savePin:'💾 Pin save ചെയ്യൂ',
      addDelivery:'➕ Delivery ചേർക്കൂ', deletePin:'🗑 Pin നീക്കൂ',
      addedDelivery:'✓ Delivery-യിൽ ചേർത്തു', pinSaved:'✓ Pin save ചെയ്തു', pinRetry:'⚠ ഇതുവരെ save ആയില്ല — വീണ്ടും Save/Add അമർത്തൂ',
      blueLine:'നീല line വരച്ചു. Card-ൽ Save pin / Add delivery അമർത്തൂ.',
      trafficShow:'Google live traffic കാണിക്കൂ', trafficLoading:'🚦 Loading ആകുന്നു…',
      trafficUnavailable:'Google traffic load ആയില്ല. Live delivery map പ്രവർത്തിക്കുന്നു.',
      trafficFail:'Google traffic load ആയില്ല. ഈ view അടച്ച് live delivery map ഉപയോഗിക്കൂ.' },
    zh: { searchPh:'搜索地点…', search:'搜索', searching:'🔍 正在搜索…',
      noPlace:'未找到地点 — 请尝试店名加区域',
      searchOffline:'搜索需要网络 — 点击地图放置图钉。',
      openingLink:'正在 HK 中打开此链接…',
      pasteLink:'将此链接粘贴到 HK 应用搜索中 — 图钉会落在那里。',
      mapType:'地图类型', mapDefault:'🗺️ 默认', mapSatellite:'🛰️ 卫星',
      mapTerrain:'⛰️ 地形', mapTraffic:'🚦 交通', mapStreetView:'🧍 街景',
      mapBuildings:'🏢 立体建筑', streetViewNone:'附近没有街景照片。',
      jamToGo:'🚦 还需约 {t}', jamPlus:'🚦 {t} • 拥堵 +{d} 分钟', noJam:'🚦 {t} • 无拥堵延误', jamNoTraffic:'🚦 ~{t}（无拥堵数据）',
      savedBy:'由 {name} 保存', sharedCustomer:'⭐ 共享客户',
      fullScreen:'全屏', zoomIn:'放大', zoomOut:'缩小',
      backMap:'返回配送地图', backLive:'返回实时位置',
      newPin:'📌 新图钉', pinNamePh:'图钉名称（可选）', savePin:'💾 保存图钉',
      addDelivery:'➕ 添加配送', deletePin:'🗑 删除图钉',
      addedDelivery:'✓ 已添加到配送', pinSaved:'✓ 图钉已保存', pinRetry:'⚠ 尚未保存 — 请再按保存/加入',
      blueLine:'已画出蓝线。点击卡片上的保存图钉/加入配送。',
      trafficShow:'显示 Google 实时交通', trafficLoading:'🚦 加载中…',
      trafficUnavailable:'Google 交通无法加载。实时配送地图仍在运行。',
      trafficFail:'Google 交通无法加载。请关闭此视图并使用实时配送地图。' }
  };
  function hkSetLang(l){ TT_LANG = TT[l] ? l : 'en';
    try { document.documentElement.lang = TT_LANG;
      document.documentElement.dir = (TT_LANG === 'ar') ? 'rtl' : 'ltr'; } catch (e) {} }
  function tt(k, vals){ var v = (TT[TT_LANG] && TT[TT_LANG][k]) || TT.en[k] || k;
    if (vals) for (var x in vals) v = v.split('{' + x + '}').join(vals[x] == null ? '' : vals[x]);
    return v; }
  var loadPromise = null;
  var authFailed = false;
  var previousAuthFailure = window.gm_authFailure;

  function injectCss() {
    if (document.getElementById('hk-traffic-css')) return;
    var style = document.createElement('style');
    style.id = 'hk-traffic-css';
    style.textContent = [
      '.hk-traffic-btn{position:absolute;top:12px;inset-inline-start:12px;z-index:50;',
      'border:none;border-radius:999px;background:#fff;color:#173a35;padding:8px 12px;min-height:38px;',
      'font:800 14px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
      'box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-btn.hk-on{background:#1a73e8;color:#fff}',
      '.hk-traffic-btn:disabled{opacity:.65;cursor:wait}',
      '.hk-traffic-overlay{position:absolute;inset:0;z-index:40;display:none;background:#e8e4e6;touch-action:none;overscroll-behavior:none}',
      '.hk-traffic-open .hk-layers-btn,.hk-traffic-open .hk-layers-panel,.hk-traffic-open .hk-marker,.hk-traffic-open .maplibregl-marker,.hk-traffic-open .maplibregl-popup,.hk-traffic-open .hk-map-ctls,.hk-traffic-open .maplibregl-ctrl,.hk-traffic-open .map-search,.hk-traffic-open #speedPill{display:none!important}',
      '.hk-ctl-stack{position:absolute;right:12px;top:64px;z-index:999;display:none;flex-direction:column;gap:12px;align-items:center}',
      '.hk-traffic-open .hk-ctl-stack,.hk-ctl-stack.hk-always{display:flex}',
      '.hk-traffic-open .hk-traffic-btn{display:none!important}',
      '.hk-traffic-close{position:static;flex:none;width:44px;height:44px;border:none;border-radius:50%;background:#1a73e8;color:#fff;font-size:20px;font-weight:800;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-recenter{position:static;flex:none;display:none;width:44px;height:44px;border:none;border-radius:50%;background:#fff;color:#1a73e8;font-size:22px;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-recenter.hk-show{display:block;animation:hkRecPulse 1.6s ease-in-out infinite}',
      '@keyframes hkRecPulse{0%,100%{box-shadow:0 2px 10px rgba(0,0,0,.35)}50%{box-shadow:0 0 0 7px rgba(26,115,232,.35)}}',
      '.hk-traffic-fs{position:static;flex:none;display:none;width:44px;height:44px;border:none;border-radius:50%;background:#fff;color:#173a35;font-size:20px;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-traffic-fs.hk-show{display:block}',
      '.hk-traffic-zoom{position:static;flex:none;width:44px;height:44px;border:none;border-radius:50%;background:#fff;color:#173a35;font-size:24px;font-weight:800;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}', /* v9.2 */
      '.hk-full{position:fixed!important;inset:0!important;z-index:9999!important;width:100%!important;height:100%!important;background:#fff}',
      '.hk-traffic-overlay.hk-show{display:block}',
      '.hk-traffic-msg{position:absolute;left:12px;right:12px;bottom:12px;z-index:55;',
      'display:none;background:#fff;color:#7a1f1f;border:1px solid #e3b3b3;z-index:55;',
      'border-radius:12px;padding:11px 13px;font:700 14px/1.4 system-ui,sans-serif;',
      'box-shadow:0 2px 10px rgba(0,0,0,.3)}',
      '.hk-traffic-msg.hk-show{display:block}',
      '.hk-pin-card{position:absolute;left:50%;transform:translateX(-50%);width:min(300px,calc(100% - 24px));bottom:10px;z-index:55;display:none;background:#fff;border-radius:12px;padding:9px;box-shadow:0 2px 14px rgba(0,0,0,.4);font:600 13px system-ui,sans-serif;color:#173a35}',
      '.hk-pin-card.hk-show{display:block}',
      '.hk-pin-card input{width:100%;box-sizing:border-box;padding:7px;border:1px solid #bbb;border-radius:8px;font-size:16px;margin:6px 0}',
      '.hk-pin-card .hk-pin-row{display:flex;gap:8px}',
      '.hk-pin-card button{flex:1;min-height:40px;border:none;border-radius:9px;font-weight:800;font-size:14px;cursor:pointer}',
      '.hk-pin-save{background:#0b5fa5;color:#fff}.hk-pin-del{background:#1a73e8;color:#fff}.hk-pin-cancel{background:#eee;color:#333}',
      '.hk-gvan{position:absolute;width:80px;height:80px;overflow:visible;pointer-events:none;z-index:999;will-change:transform}',
      '.hk-gvan-rot{width:80px;height:80px;overflow:visible;transform-origin:50% 50%}',
      '.hk-van-wrap{position:relative;width:80px;height:80px;overflow:visible;line-height:1}',
      '.hk-van-top{position:absolute;left:20px;top:4px; /* v10.97 medium van 40x72 centred in 80 wrap, fully inside = never cut */display:block;transform-origin:50% 50%;/* v10.5 JS heading already smoothed */filter:drop-shadow(0 3px 3px rgba(15,23,42,.35))}',
      '.hk-van-photo{position:absolute;left:54px;top:2px;z-index:3;width:18px;height:18px;border-radius:50%;object-fit:cover;border:1.5px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.45);background:#dfeae8}',
      '.hk-van-plate{position:absolute;left:50%;bottom:1px;transform:translateX(-50%);width:max-content;max-width:118px;white-space:normal;word-break:break-word;text-align:center;background:#fff;color:#111;border:1.5px solid #333;border-radius:3px;padding:1px 5px;font-size:7px;font-weight:900;letter-spacing:.2px;line-height:1.25;box-shadow:0 1px 4px rgba(0,0,0,.45)}',
      '.hk-van-name{position:absolute;left:50%;top:-14px;transform:translateX(-50%);width:max-content;max-width:130px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#173a35;color:#fff;border-radius:999px;padding:1px 7px;font-size:10px;font-weight:900;line-height:1.4;box-shadow:0 1px 4px rgba(0,0,0,.45)}',
      '.hk-alt-pill{background:#fff;border:2px solid #7a7a7a;border-radius:999px;padding:5px 10px;box-shadow:0 1px 5px rgba(0,0,0,.35)}',
      '.hk-jam-pill{position:absolute;left:12px;top:54px;z-index:50;display:none;pointer-events:none;background:rgba(127,29,29,.92);color:#fff;border-radius:999px;padding:6px 13px;font:800 15px system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35)}',
      '.hk-speed-pill{position:absolute;left:12px;bottom:12px;z-index:50;pointer-events:none;background:rgba(10,40,35,.88);color:#fff;border-radius:999px;padding:6px 13px;font:800 15px system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35)}',
      '.hk-gsearch{position:absolute;top:8px;left:8px;right:64px;z-index:50;display:flex;gap:6px}',
      '.hk-gsearch input{flex:1;min-width:0;height:38px;border:none;border-radius:999px;padding:0 14px;font-size:15px;box-shadow:0 2px 10px rgba(0,0,0,.35);outline:none}',
      '.hk-layers-btn{position:static;flex:none;width:44px;height:44px;border:none;border-radius:50%;background:#fff;color:#173a35;font-size:20px;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-layers-panel{position:absolute;right:68px;top:64px;z-index:1000;display:none;background:#fff;border-radius:14px;padding:10px;box-shadow:0 2px 14px rgba(0,0,0,.4);font:700 14px system-ui,sans-serif;color:#173a35;min-width:190px}',
      '.hk-layers-panel.hk-show{display:block}',
      '.hk-layers-panel button{display:block;width:100%;text-align:left;border:none;background:none;padding:10px 8px;border-radius:9px;font:inherit;cursor:pointer;color:#173a35}',
      '.hk-layers-panel button.hk-on{background:#e3f0ff;color:#0b5fa5}',
      '.hk-gsearch-res{position:absolute;top:46px;left:0;right:0;z-index:60;display:none;background:#fff;border-radius:14px;box-shadow:0 2px 14px rgba(0,0,0,.4);overflow-x:hidden;overflow-y:auto;max-height:52dvh;overscroll-behavior:contain}','.hk-gsearch-msg{padding:12px 14px;font:700 14px system-ui,sans-serif;color:#173a35}','.hk-gsearch-item{display:block;width:100%;height:auto;box-sizing:border-box;text-align:left;border:none;border-radius:0;background:#fff;padding:11px 14px;cursor:pointer;border-top:1px solid #eee;white-space:normal;overflow-wrap:anywhere}','.hk-gs-t{display:block;font:800 15px/1.35 system-ui,sans-serif;color:#173a35;white-space:normal;overflow-wrap:anywhere}','.hk-gs-s{display:block;font:600 13px/1.4 system-ui,sans-serif;color:#43554f;margin-top:3px;white-space:normal;overflow-wrap:anywhere}','.hk-gsearch>button{flex:none;width:38px;height:38px;border:none;border-radius:50%;background:#fff;font-size:16px;box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}',
      '.hk-sv-open .hk-gsearch,.hk-sv-open .hk-speed-pill{display:none!important}'
    ].join('');
    document.head.appendChild(style);
  }

  function keyReady() {
    return GOOGLE_MAPS_KEY && GOOGLE_MAPS_KEY.indexOf('__HK_') !== 0;
  }

  function loadGoogle() {
    /* Auth can fail AFTER the ready callback: google.maps then
       exists but is dead, so the failure check must come first
       or every reopen resolves the broken map as if healthy. */
    if (authFailed) return Promise.reject(new Error('Google Maps authorisation failed'));
    if (window.google && window.google.maps && window.google.maps.Map) {
      return Promise.resolve(window.google.maps);
    }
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
        '&callback=__hkGoogleMapsReady&loading=async&libraries=maps'; /* v10.32 maps lib: RenderingType/vector heading */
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

  function liveView(map, opts) {
    var v = baseView(map);
    try {
      var live = (opts && typeof opts.getLive === 'function') ? opts.getLive() : null;
      if (live && isFinite(live.lat) && isFinite(live.lng)) {
        v.lat = Number(live.lat); v.lng = Number(live.lng);
        if (isFinite(live.heading)) v.heading = normalizeHeading(live.heading);
        v.speed = live.speed; v.van = live.van;
      }
    } catch (e) {}
    return v;
  }
  var TRAFFIC_ZOOM = 17.2; var LIVE_ZOOM = 17.2; /* v10.95 ONE stable street zoom: open/recenter/heal all 17.2, no 18.2 street jump */ var FOLLOW_ZOOM_MIN = 16.2, FOLLOW_ZOOM_MAX = 17.8; /* v10.95 follow band street-only */ /* v10.42 follow +/- clamp must not pull live-pin zoom back */ /* v10.28 pinch zoom in/out must work, no clamp fight */ /* v10.7 data drastic: ~4x less Google tile area */ /* v10.4 data: jam lines still visible, ~4x less tile area */ /* street level: traffic lines visible */

  /* v9.1 Google Maps navigation style (Jahid video 2026-12-17
     19:39): van anchored in the LOWER third pointing UP, road
     ahead fills the top of the screen, map slides down/behind
     the van and rotates with heading on turns so the nose
     always points up. Camera centre = a point AHEAD of the van
     along heading; offset sized from zoom + screen height so
     the van sits at ~72% of screen height at any zoom. */
  /* HEAT 2026-12-28: aggressive heat fixes. HK_PAUSED = standalone
     parent pause; document.hidden pauses the same way. All loops
     below are setTimeout-gated to 100ms (10fps), never rAF 60/s. */
  var HK_PAUSED = false, HK_OSRM_LAST = 0, HK_OSRM_BACKOFF_UNTIL = 0, HK_SHARED_BUSY = false;
  /* v10.71 eco: thermal from parent (Android status: 2=moderate,
     3=severe). Glide/follower gate 100ms normal (10fps), 125ms
     moderate (8fps), 200ms severe (5fps). Severe also forces the
     Google TrafficLayer OFF (wrapper below blocks every re-attach
     until thermal drops; ETA badge/line/van keep working). */
  var HK_THERMAL = 0, HK_TRAFFIC_STATES = [], HK_MOVING_UNTIL = 0;
  /* v10.83 smooth glide: light styles kept, but 6fps made the van
     jerk/stick while driving. Moving (>=5km/h, held 4s through GPS
     gaps) = 50ms/20fps interpolation between fixes; parked stays
     167ms eco; hot caps moving at 8fps moderate / 6fps severe. */
  function hkNoteMoving(speedKmh) {
    if (speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) >= 5)
      HK_MOVING_UNTIL = Date.now() + 4000;
  }
  function hkMoving() { return Date.now() < HK_MOVING_UNTIL; }
  function hkGlideMs() { /* v11.05: 20fps normal, 15fps moderate, 10fps severe; parked 5/4/3fps */
    if (HK_THERMAL >= 3) return hkMoving() ? 125 : 333;
    if (HK_THERMAL >= 2) return hkMoving() ? 100 : 250;
    return hkMoving() ? 67 : 200; /* v11.06 heat: 15fps moving glide (was 20), van still interpolated smooth */
  }
  function hkSetThermal(level) {
    var v = Number(level) || 0;
    if (v === HK_THERMAL) return;
    HK_THERMAL = v;
    HK_TRAFFIC_STATES.forEach(function (st) {
      try {
        /* Severe thermal state releases the heaviest optional overlay;
           it is restored automatically after the phone cools. */
        if (st.trafficOn && !document.hidden && st.visible !== false && HK_THERMAL < 3) st.traffic.setMap(st.map);
        else st.traffic.setMap(null);
      } catch (e) {}
    });
  }
  function hkHeatOff() { return HK_PAUSED || document.hidden; }
  function hkCamSkip(last, center, heading, lastHeading) {
    if (!last || !center) return false;
    var dy = (center.lat - last.lat) * 111320;
    var dx = (center.lng - last.lng) * 111320 * Math.cos(center.lat * Math.PI / 180);
    var dh = Math.abs(((heading - (lastHeading || 0) + 540) % 360) - 180);
    /* v10.83: 5m skip made camera jump ~360ms steps at speed;
       moving skip only <1m/<0.5deg so camera glides with van,
       parked keeps 5m/2deg eco skip. */
    return hkMoving() ? false /* v11.01 0.5m skip stepped camera ~28Hz while van glided 60 = shake; moveCamera every frame */
                      : (Math.hypot(dx, dy) < 5 && dh < 2);
  }
  var NAV_ANCHOR_Y = 0.72;
  function navAnchor(gmap, el, pos, heading) {
    if (!pos || !isFinite(pos.lat) || !isFinite(pos.lng)) return pos;
    var hPx = (el && el.clientHeight) || 600;
    var zoom = TRAFFIC_ZOOM;
    try { if (gmap && gmap.getZoom()) zoom = gmap.getZoom(); } catch (e) {}
    var mpp = 156543.03392 * Math.cos(pos.lat * Math.PI / 180) / Math.pow(2, zoom);
    var ahead = Math.min(450, (NAV_ANCHOR_Y - 0.5) * hPx * mpp);
    var hr = normalizeHeading(heading || 0) * Math.PI / 180;
    return {
      lat: pos.lat + ahead * Math.cos(hr) / 111320,
      lng: pos.lng + ahead * Math.sin(hr) /
        (111320 * Math.max(0.2, Math.cos(pos.lat * Math.PI / 180)))
    };
  }
  /* v10.28 atomic camera: setCenter+setHeading separately made
     Google jam map judder/stop; moveCamera moves+rotates in
     one frame like the free map. */
  function camMove(gmap, center, heading) {
    try {
      if (gmap.moveCamera) { gmap.moveCamera({ center: center, heading: normalizeHeading(heading) }); return; }
    } catch (e) {}
    try { gmap.setCenter(center); if (gmap.setHeading) gmap.setHeading(normalizeHeading(heading)); } catch (e) {}
  }
  function createGoogleMap(maps, overlay, view) {
    var options = {
      center: navAnchor(null, overlay, view, view.heading), /* v9.1 lower-third van */
      zoom: TRAFFIC_ZOOM,
      heading: normalizeHeading(view.heading),
      gestureHandling: 'greedy',
      mapTypeControl: false,
      streetViewControl: false, /* pegman duplicated layers Street View + overlapped our buttons */
      fullscreenControl: false, /* our own ⛶ in the spaced stack */
      zoomControl: false, /* pinch / double-tap zoom; native +/- overlapped stack */
      clickableIcons: false,
      keyboardShortcuts: false, /* v10.82 light */
      headingInteractionEnabled: true, /* v10.29 hand two-finger rotate */
      tiltInteractionEnabled: false, /* v10.82 light: flat map, no 3D tilt render */
      tilt: 0,
      rotateControl: false,
      /* v10.82 light Jam: POI/transit/labels off, road + traffic
         layer + blue line + van only. Arterial road names kept. */
      styles: [
        { featureType: 'poi', stylers: [{ visibility: 'off' }] },
        { featureType: 'transit', stylers: [{ visibility: 'off' }] },
        { featureType: 'administrative', elementType: 'labels', stylers: [{ visibility: 'off' }] },
        { featureType: 'landscape.man_made', elementType: 'labels', stylers: [{ visibility: 'off' }] },
        { featureType: 'water', elementType: 'labels', stylers: [{ visibility: 'off' }] },
        { featureType: 'road.local', elementType: 'labels', stylers: [{ visibility: 'off' }] },
        { featureType: 'road', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] }
      ]
    };
    /* Heading rotation needs Google's vector map. No Map ID is
       needed for this; if vector creation is unavailable, fall
       back to the normal map. */
    /* v10.32: async load left RenderingType undefined -> raster
       map -> setHeading/hand rotate silently ignored. String
       value works even if the enum is not loaded yet. */
    options.renderingType = (maps.RenderingType && maps.RenderingType.VECTOR) || 'VECTOR';
    var gmap;
    try { gmap = new maps.Map(overlay, options); }
    catch (e) {
      delete options.renderingType;
      gmap = new maps.Map(overlay, options);
    }
    /* v10.29 rotate: heading only works on vector map; force it
       + heading interaction on (was silently north-locked). */
    try{ if(gmap.getRenderingType && gmap.getRenderingType()!=='VECTOR' && gmap.setRenderingType) gmap.setRenderingType((maps.RenderingType&&maps.RenderingType.VECTOR)||'VECTOR'); }catch(e){} /* v10.32 */
    try{ if(gmap.setHeadingInteractionEnabled) gmap.setHeadingInteractionEnabled(true); }catch(e){}
    try{ if(gmap.setTiltInteractionEnabled) gmap.setTiltInteractionEnabled(false); if(gmap.setTilt) gmap.setTilt(0); }catch(e){} /* v10.82 light flat */
    var traffic = new maps.TrafficLayer({ autoRefresh: true }) /* v11.00 Google live jam lines auto-refresh, always visible */;
    var _trafficSetMap = traffic.setMap.bind(traffic);
    traffic.setMap = function (m) { _trafficSetMap(m); }; /* v11.00 never thermal-kill live jam lines */
    traffic.setMap(document.hidden || HK_THERMAL >= 3 ? null : gmap); /* HEAT: no layer while hidden/severely hot */
    var state = { map: gmap, traffic: traffic, trafficOn: true, buildings: false, mapType: 'default' };
    HK_TRAFFIC_STATES.push(state); /* v10.71 eco: thermal restore registry */
    try {
      /* v10.82 light: always open plain roadmap (hybrid/terrain
         tiles heavy); layers button can still switch manually. */
      /* v8.9: jam red/green lines ALWAYS on when this map opens.
         A saved '0' from an old layers tap hid them forever. */
      traffic.setMap(document.hidden || HK_THERMAL >= 3 ? null : gmap); state.trafficOn = true; /* HEAT */
      try { localStorage.removeItem('hkGoogleTraffic'); } catch (e2) {}
      state.buildings = false; /* v10.82 light: no auto raised buildings */
    } catch (e) {}
    /* v10.7 data: traffic refresh 5-min, visible only; hidden = layer off */
    var trafficTimer = setInterval(function(){ try{ if(document.hidden||HK_THERMAL>=3||!state.trafficOn||state.visible===false) return; if(traffic.getMap&&traffic.getMap()!==gmap) traffic.setMap(gmap); }catch(e){} }, 60000);
    function onTrafficVisChange(){ try{ traffic.setMap((document.hidden||state.visible===false||HK_THERMAL>=3)?null:(state.trafficOn?gmap:null)); }catch(e){} }
    document.addEventListener('visibilitychange', onTrafficVisChange);
    /* Dead-map teardown (auth failure): no interval/listener may
       keep refreshing a map nobody can use. Idempotent. */
    state.destroy = function(){
      var _ti = HK_TRAFFIC_STATES.indexOf(state); if (_ti >= 0) HK_TRAFFIC_STATES.splice(_ti, 1); /* v10.71 eco */
      clearInterval(trafficTimer);
      document.removeEventListener('visibilitychange', onTrafficVisChange);
      try { traffic.setMap(null); } catch (e) {}
    };
    return state;
  }




  /* HK van marker v7.8: top-down van (nose up), photo badge,
     plate number only. One marker only, smooth glide; nose
     rotates heading-mapHeading, along the road like Google. */
  var FALLBACK_VAN = '<svg class="hk-van-top" width="40" height="72" viewBox="0 0 42 76" aria-hidden="true"><ellipse cx="21" cy="40" rx="17" ry="34" fill="rgba(15,23,42,.28)"/><rect x="1" y="13" width="6" height="13" rx="2" fill="#1f2937"/><rect x="35" y="13" width="6" height="13" rx="2" fill="#1f2937"/><rect x="1" y="51" width="6" height="13" rx="2" fill="#1f2937"/><rect x="35" y="51" width="6" height="13" rx="2" fill="#1f2937"/><rect x="5" y="3" width="32" height="70" rx="9" fill="#ffffff" stroke="#173a35" stroke-width="2"/><path d="M9 18 Q21 8 33 18 L32 27 L10 27 Z" fill="#263746"/><rect x="8" y="29" width="4" height="18" rx="2" fill="#9fc3cf"/><rect x="30" y="29" width="4" height="18" rx="2" fill="#9fc3cf"/><rect x="10" y="62" width="22" height="6" rx="2" fill="#9fc3cf"/><circle cx="11" cy="7" r="2.4" fill="#ffe58a"/><circle cx="31" cy="7" r="2.4" fill="#ffe58a"/><rect x="8" y="50" width="26" height="4" fill="#0b5fa5"/><text x="21" y="45" font-size="12" font-weight="900" fill="#0b5fa5" text-anchor="middle">HK</text></svg>';
  function escA(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');}
  function safeImgSrc(v){v=String(v||'');return /^(data:image\/|https:\/\/)/.test(v)?v:'';}
  function vanHtml(van){
    van=van||{};var src=safeImgSrc(van.src),photo=safeImgSrc(van.photo),car=String(van.car||'').slice(0,40);
    var nm=String(van.name||'').slice(0,40);
    var mk=String(van.mark||'HK').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase(); if(mk==='HK'||!mk)mk='HK';
    return '<div class="hk-van-wrap"'+(van.offline?' style="opacity:.82;filter:grayscale(1)"':'')+'>'+FALLBACK_VAN.replace('>HK<','>'+mk+'<')+
      (nm?'<span class="hk-van-name"'+(van.offline?' style="background:#5b6570"':'')+'>'+escA(nm)+(van.offline?' ⚫':'')+'</span>':'')+
      (photo?'<img class="hk-van-photo" src="'+escA(photo)+'" alt="">':'')+
      (car?'<span class="hk-van-plate">'+escA(car)+'</span>':'')+'</div>';
  }
  function makeVan(maps,gmap,pos,heading){
    /* v11.03 SIMPLE MARKER van: pinned-puck overlay removed.
       v11.01/v11.02 van invisible on phone (pane pixel math).
       A plain google.maps.Marker at the van lat/lng always
       shows. Icon = van SVG data-URI, rotated in 5deg buckets
       only when heading really changes (heat). */
    var cur={lat:pos.lat,lng:pos.lng},target={lat:pos.lat,lng:pos.lng};
    var curH=normalizeHeading(heading||0),targetH=curH,vanSig='',glideTimer=null,lastT=0,lockUp=false;
    var mark='HK',plate='',photo='',iconDeg=null;
    function iconFor(deg){
      /* v11.04: ONE marker icon 120x120, anchor = van centre
         (60,44). Van rotates; plate pill BELOW van and driver
         photo circle BESIDE van (top-right) stay upright.
         v11.03 used marker label = plate printed OVER the van
         and dropped the photo entirely. Photo is a data: URI
         (96px identity photo) so it embeds in the SVG icon. */
      var inner=FALLBACK_VAN.replace('>HK<','>'+mark+'<')
        .replace(/<svg[^>]*>/,'').replace('</svg>','');
      var pw=Math.min(116,Math.max(64,plate.length*7.4+16));
      var plateSvg=plate?('<g><rect x="'+(60-pw/2)+'" y="84" width="'+pw+'" height="19" rx="4" fill="#ffffff" stroke="#333333" stroke-width="1.6"/>'+
        '<text x="60" y="98" font-family="system-ui,sans-serif" font-size="11.5" font-weight="800" fill="#111827" text-anchor="middle">'+escA(plate)+'</text></g>'):'';
      var photoSvg=photo?('<defs><clipPath id="hkpc"><circle cx="90" cy="17" r="13"/></clipPath></defs>'+
        '<circle cx="90" cy="17" r="14.5" fill="#ffffff"/>'+
        '<image href="'+escA(photo)+'" x="77" y="4" width="26" height="26" preserveAspectRatio="xMidYMid slice" clip-path="url(#hkpc)"/>'):'';
      var svg='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">'+
        '<g transform="rotate('+deg+' 60 44) translate(39 6)">'+inner+'</g>'+plateSvg+photoSvg+'</svg>';
      return {url:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg),
        scaledSize:new maps.Size(120,120),anchor:new maps.Point(60,44)};
    }
    var marker=new maps.Marker({map:gmap,position:cur,icon:iconFor(0),
      zIndex:9999,optimized:false,clickable:false});
    function draw(){
      var mh=0;try{mh=(typeof gmap.getHeading==='function'&&gmap.getHeading())||0;}catch(e){}
      var rel=lockUp?0:normalizeHeading(curH-mh);
      var bucket=Math.round(rel/5)*5%360;
      if(bucket!==iconDeg){iconDeg=bucket;try{marker.setIcon(iconFor(bucket));}catch(e){}}
      try{marker.setPosition(cur);}catch(e){}
      if(!marker.getMap()){try{marker.setMap(gmap);}catch(e){}} /* never invisible */
    }
    function step(){
      glideTimer=null;if(hkHeatOff()){lastT=0;return;}
      var now=Date.now();
      var dt=lastT?Math.min(250,Math.max(1,now-lastT)):100;lastT=now;
      var k=1-Math.exp(-dt/280);
      cur.lat+=(target.lat-cur.lat)*k;cur.lng+=(target.lng-cur.lng)*k;
      var dh=((targetH-curH+540)%360)-180;var _vs=dh*(1-Math.exp(-dt/300));var _vc=90*dt/1000;if(_vs>_vc)_vs=_vc;else if(_vs<-_vc)_vs=-_vc;if(Math.abs(dh)<2)_vs=0;curH=normalizeHeading(curH+_vs);
      draw();
      if(Math.abs(target.lat-cur.lat)>1e-7||Math.abs(target.lng-cur.lng)>1e-7||Math.abs(dh)>0.5)
        kick();else lastT=0;
    }
    function kick(){if(glideTimer||hkHeatOff())return;
      var wait=lastT?Math.max(0,hkGlideMs()-(Date.now()-lastT)):0;
      glideTimer=setTimeout(step,wait);}
    draw();
    return {
      setPosition:function(p){if(p&&isFinite(p.lat)&&isFinite(p.lng)){lockUp=false;target={lat:p.lat,lng:p.lng};kick();}},
      setPositionExact:function(p,h,lock){if(p&&isFinite(p.lat)&&isFinite(p.lng)){lockUp=!!lock;cur={lat:p.lat,lng:p.lng};target={lat:p.lat,lng:p.lng};
        if(h!=null&&isFinite(Number(h))){curH=normalizeHeading(h);targetH=curH;}
        if(glideTimer){clearTimeout(glideTimer);glideTimer=null;} lastT=0;draw();}},
      setHeading:function(h){if(h!=null&&isFinite(Number(h))){lockUp=false;targetH=normalizeHeading(h);kick();}},
      setVan:function(van){if(!van)return;var ph=safeImgSrc(van.photo);
        var sig=JSON.stringify([van.car||'',van.mark||'',van.offline?1:0,ph.length,ph.slice(-24)]);
        if(sig===vanSig)return;vanSig=sig;
        mark=String(van.mark||'HK').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase();if(mark!=='JD')mark='HK';
        plate=String(van.car||'').slice(0,40);
        photo=(ph.indexOf('data:image/')===0)?ph:''; /* https cannot embed in SVG-as-img */
        try{marker.setLabel(null);}catch(e){} /* plate is in icon, below van */
        iconDeg=null;draw();},
      redraw:function(){draw();kick();},
      resume:function(){draw();kick();},
      remove:function(){if(glideTimer){clearTimeout(glideTimer);glideTimer=null;}
        try{marker.setMap(null);}catch(e){}}
    };
  }
  /* Smooth speed pill, same rolling number as base map. */
  function makeSpeedPill(parent){
    var el=document.createElement('div');el.className='hk-speed-pill';el.textContent='0 km/h';
    parent.appendChild(el);
    var shown=0,target=0,timer=null,lastT=0,lastText='0 km/h'; /* HEAT */
    function write(){var t=Math.round(shown)+' km/h';
      if(t!==lastText){lastText=t;el.textContent=t;}} /* HEAT: write only on change */
    function step(){timer=null;if(hkHeatOff()){lastT=0;return;} /* HEAT: 100ms gate */
      var now=Date.now();
      var dt=lastT?Math.min(250,Math.max(1,now-lastT)):100;lastT=now;
      var want=shown+(target-shown)*(1-Math.exp(-dt/450));
      var maxStep=(target>shown?45:55)*dt/1000;
      shown+=Math.max(-maxStep,Math.min(maxStep,want-shown));
      if(Math.abs(target-shown)<0.4)shown=target;
      write();
      if(shown!==target)kick();else lastT=0;}
    function kick(){if(timer||hkHeatOff()||shown===target)return;
      var wait=lastT?Math.max(0,hkGlideMs()-(Date.now()-lastT)):0; /* v10.71 eco */
      timer=setTimeout(step,wait);}
    return {set:function(kmh){if(kmh==null||!isFinite(Number(kmh))){target=0;shown=0;
        if(timer){clearTimeout(timer);timer=null;} lastT=0;lastText='';el.textContent='';el.style.display='none';return;}
      el.style.display='';target=Math.min(160,Math.max(0,Number(kmh)));
      if(target<3){target=0;shown=0;write();} /* v8.0 sane speed */
      kick();},
      stop:function(){if(timer){clearTimeout(timer);timer=null;} lastT=0;}, /* HEAT: pause/hidden */
      el:el};
  }

  /* v7.2 place search: shop names (Al Manhal cosmetics etc) are
     often missing from one free index, so search Nominatim +
     Photon + Overpass name index together, UAE only, biased to
     here, merged/deduped, shown as a tappable list. Known HK
     customer places seed the list. Google Places added v10.0. v7.6: tap result -> place shown zoomed (ring +
     name), NO pin by itself; pin drops only when the driver taps
     the map himself -> Add delivery = route. */
  var HK_KNOWN_PLACES=[];
  function hkNorm(s){return String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\p{M} ]+/gu,' ').replace(/\s+/g,' ').trim();}
  function hkCore(q){var stop={cosmetics:1,cosmetic:1,trading:1,salon:1,equipment:1,equipments:1,company:1,llc:1,shop:1,store:1,general:1,the:1,and:1,uae:1,dubai:1,sharjah:1,abu:1,dhabi:1};
    var w=hkNorm(q).split(' ').filter(function(x){return x&&!stop[x];});
    return w.length?w:hkNorm(q).split(' ').filter(function(x){return !!x;});}
  function hkDistKm(a,b){if(!a||!b)return 9999;var R=6371,dLa=(b.lat-a.lat)*Math.PI/180,dLo=(b.lng-a.lng)*Math.PI/180;
    var h=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLo/2)*Math.sin(dLo/2);
    return 2*R*Math.asin(Math.sqrt(h));}
  /* v7.5 Google-style instant search: suggestions while typing.
     Local (known + recent + cache) shows at once, Photon (built
     for autocomplete) lands first, Nominatim + Overpass shop
     index stream in after — results render as each source
     arrives, never waiting for the slowest (that was the stuck
     "Searching…": Promise.all + 9-12s Overpass). Superseded
     searches are aborted, every source has a short hard
     timeout, whole search caps at 6.5s. Google Places added v10.0. */
  var HK_SEARCH_CACHE={}, HK_SEARCH_CTLS=[];
  function hkFetchJson(url,opts,ms,track){opts=opts||{};var ctl=null,timer=null;
    if(typeof AbortController!=='undefined'){ctl=new AbortController();opts.signal=ctl.signal;
      if(track)HK_SEARCH_CTLS.push(ctl); /* only search jobs: a new search must never abort route/jam fetches */
      timer=setTimeout(function(){try{ctl.abort();}catch(e){}},ms||3000);}
    function done(){if(timer)clearTimeout(timer);
      if(ctl){var i=HK_SEARCH_CTLS.indexOf(ctl);if(i>=0)HK_SEARCH_CTLS.splice(i,1);}}
    return fetch(url,opts).then(function(r){done();
        if(!r.ok)return r.text().then(function(t){var e=new Error('http '+r.status);
          e.status=r.status;e.body=String(t||'').slice(0,500);throw e;});
        return r.json();},
      function(e){done();throw e;});}
  function hkRecentPlaces(){try{var a=JSON.parse(localStorage.getItem('hk_recent_places')||'[]');
    return (Array.isArray(a)?a:[]).filter(function(x){return x&&x.name&&isFinite(Number(x.lat))&&isFinite(Number(x.lng));});}catch(e){return[];}}
  function hkSaveRecentPlace(p){if(!p||!isFinite(p.lat)||!isFinite(p.lng))return;
    try{var a=hkRecentPlaces().filter(function(x){return hkNorm(x.name)!==hkNorm(p.name);});
      a.unshift({name:p.name,sub:p.sub||'',lat:p.lat,lng:p.lng,recent:1});
      localStorage.setItem('hk_recent_places',JSON.stringify(a.slice(0,8)));}catch(e){}}
  /* v8.4 shared customer places in Google search + star markers.
     Enabled only on driver standalone + GM/warehouse panels
     (opts.sharedPlaces) — never on the customer viewer. */
  var HK_SHARED_ON=false, HK_SHARED_CACHE=[], HK_SHARED_AT=0;
  function hkSharedLoadT(){
    if(!HK_SHARED_ON || typeof fetch!=='function' || hkHeatOff() || HK_SHARED_BUSY) return; /* HEAT */
    if(Date.now()-HK_SHARED_AT<60000) return; /* HEAT: 60s throttle even when cache empty */
    HK_SHARED_AT=Date.now(); HK_SHARED_BUSY=true;
    fetch('https://hk-cosmetics-live-default-rtdb.firebaseio.com/live/hk-shared-places-v1.json',
      { signal: (typeof AbortSignal!=='undefined' && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined })
      .then(function(r){return r.ok?r.json():null;})
      .then(function(j){ HK_SHARED_BUSY=false; if(!j||typeof j!=='object') return; /* HEAT */ /* transient HTTP error: keep last good shared places, never wipe cache */
        var list=[];
        Object.keys(j).forEach(function(k){var o=j[k];
          if(o&&o.name&&isFinite(Number(o.lat))&&isFinite(Number(o.lng))&&
             Number(o.lat)>22.4&&Number(o.lat)<26.6&&Number(o.lng)>51&&Number(o.lng)<56.6)
            list.push({id:k,name:String(o.name).slice(0,80),lat:Number(o.lat),lng:Number(o.lng),
              savedByName:String(o.savedByName||'').slice(0,40)});});
        HK_SHARED_CACHE=list;
        try{localStorage.setItem('hk_shared_places_v1',JSON.stringify(list));}catch(e){}
        hkSharedDrawAll();
      }).catch(function(){ HK_SHARED_BUSY=false; /* HEAT */
        try{var _sc=JSON.parse(localStorage.getItem('hk_shared_places_v1')||'[]');
          HK_SHARED_CACHE=Array.isArray(_sc)?_sc.filter(function(pl){return pl&&pl.name&&isFinite(Number(pl.lat))&&isFinite(Number(pl.lng))&&Number(pl.lat)>22.4&&Number(pl.lat)<26.6&&Number(pl.lng)>51&&Number(pl.lng)<56.6;}).map(function(pl){pl.lat=Number(pl.lat);pl.lng=Number(pl.lng);pl.name=String(pl.name).slice(0,80);return pl;}):[];}catch(e){}
      });
  }
  try{HK_SHARED_CACHE=JSON.parse(localStorage.getItem('hk_shared_places_v1')||'[]');
      if(!Array.isArray(HK_SHARED_CACHE))HK_SHARED_CACHE=[];}catch(e){HK_SHARED_CACHE=[];}
  HK_SHARED_CACHE=HK_SHARED_CACHE.filter(function(pl){return pl&&pl.name&&isFinite(Number(pl.lat))&&isFinite(Number(pl.lng))&&Number(pl.lat)>22.4&&Number(pl.lat)<26.6&&Number(pl.lng)>51&&Number(pl.lng)<56.6;})
    .map(function(pl){pl.lat=Number(pl.lat);pl.lng=Number(pl.lng);pl.name=String(pl.name).slice(0,80);return pl;});
  var HK_SHARED_MAPS=[];
  function hkSharedDrawAll(){
    HK_SHARED_MAPS.forEach(function(entry){
      entry.markers.forEach(function(m){try{m.setMap(null);}catch(e){}});
      entry.markers=HK_SHARED_CACHE.map(function(pl){
        var m=new entry.maps.Marker({map:entry.gmap,position:{lat:pl.lat,lng:pl.lng},
          zIndex:800,title:'⭐ '+pl.name,
          label:{text:'⭐',fontSize:'22px'}});
        var iwBox=document.createElement('div');
        var iwTitle=document.createElement('strong');
        iwTitle.textContent='⭐ '+pl.name; iwBox.appendChild(iwTitle);
        if(pl.savedByName){ iwBox.appendChild(document.createElement('br'));
          iwBox.appendChild(document.createTextNode(tt('savedBy',{name:pl.savedByName}))); }
        if(window.parent&&window.parent!==window){
          iwBox.appendChild(document.createElement('br'));
          var iwAdd=document.createElement('button'); iwAdd.type='button';
          iwAdd.className='hk-shared-add-del'; iwAdd.textContent=tt('addDelivery');
          iwAdd.style.cssText='margin:8px 0 2px;padding:10px 16px;border:none;border-radius:8px;background:#e65100;color:#fff;font-weight:800;cursor:pointer';
          iwAdd.addEventListener('click',function(){
            try{window.parent.postMessage({type:'hk-traffic-pin-delivery',
              lat:pl.lat,lng:pl.lng,name:pl.name},'*');}catch(e){}
            iwAdd.disabled=true; iwAdd.textContent=tt('addedDelivery');
          });
          iwBox.appendChild(iwAdd);
        }
        var iw=new entry.maps.InfoWindow({content:iwBox});
        m.addListener('click',function(){
          window.__hkSharedTapAt = Date.now(); /* star tap is for the star: standalone must not also drop a pin card under it */
          iw.open(entry.gmap,m);
        });
        return m;});
    });
  }
  function hkSharedRegister(maps,gmap){
    if(!HK_SHARED_ON) return null;
    var entry = {maps:maps,gmap:gmap,markers:[]};
    HK_SHARED_MAPS.push(entry);
    hkSharedLoadT(); hkSharedDrawAll();
    return entry;
  }
  function hkSharedUnregister(entry){
    if(!entry) return;
    var i = HK_SHARED_MAPS.indexOf(entry);
    if(i >= 0) HK_SHARED_MAPS.splice(i, 1);
    entry.markers.forEach(function(m){ try{m.setMap(null);}catch(e){} });
    entry.markers = [];
  }
  function hkRankPlaces(out,core,bias,q){
    var seen=[],res=[],phrase=hkNorm(q);
    out.forEach(function(p){if(!isFinite(p.lat)||!isFinite(p.lng))return;
      if(p.lat<22.4||p.lat>26.6||p.lng<51||p.lng>56.6)return;
      var n=hkNorm(p.name);
      p.score=(p.shared?200:0)+(p.known?100:0)+(p.google?90:0)+(p.recent?60:0)
        +(phrase&&n.indexOf(phrase)===0?50:(phrase&&n.indexOf(phrase)>=0?30:0))
        +core.reduce(function(s,w){return s+(n.indexOf(w)===0?25:(n.indexOf(w)>=0?15:0));},0)
        -Math.min(40,hkDistKm(bias,p)/10);
      res.push(p);});
    res.sort(function(a,b){return b.score-a.score;});
    /* dedupe AFTER scoring: shared customer wins over same-name twin */
    res=res.filter(function(p){var n=hkNorm(p.name);
      if(seen.some(function(s){return hkDistKm(s,p)<0.15&&hkNorm(s.name)===n;}))return false;
      seen.push(p);return true;});
    return res.slice(0,8);}
  /* v10.0 Google Places (New) Text Search: shop name -> address
     + exact place, like Google Maps. ONLY addition; free sources
     below stay as fallback if Places is off/quota-full/fails.
     Quota-abuse guard (this page can be embedded by strangers
     with a 'null' origin, and localStorage may be blocked or
     partitioned there, so the daily counter alone is not
     enough): >=3 chars, max 120 network calls per page session,
     max 200/day on this device, and network calls start at
     least 500ms apart. A call inside that gap is not dropped:
     only the newest queued query fires when the gap ends
     (superseded ones resolve [] and spend nothing), so normal
     typing — 180ms Jam / 350ms base debounce — still gets its
     final query answered, at most 500ms late. Same query+bias
     within 60s reuses the result for free (focus/Enter re-go).
     Real hard cap = Google Cloud quota; this only stops casual
     embedding loops and runaway callers burning it fast. */
  var hkPlacesSessionN = 0; /* in-memory cap: localStorage may be unavailable (sandboxed frame) */
  var hkPlacesLastAt = 0, hkPlacesPending = null, hkPlacesCache = {};
  function hkPlacesFire(q,bias,ck){
    hkPlacesLastAt = Date.now();
    if(++hkPlacesSessionN>120)return Promise.resolve([]);
    try{var _d=new Date();var day=_d.getFullYear()+'-'+(_d.getMonth()+1)+'-'+_d.getDate();
      var used=null;try{used=JSON.parse(localStorage.getItem('hk_places_day')||'{}');}catch(e2){used=null;}
      if(!used||used.day!==day||!isFinite(Number(used.n)))used={day:day,n:0};
      if(used.n>=200)return Promise.resolve([]);
      used.n++;try{localStorage.setItem('hk_places_day',JSON.stringify(used));}catch(e3){}}catch(e){}
    var body={textQuery:q,regionCode:'AE',languageCode:(TT_LANG==='zh'?'zh-CN':TT_LANG),pageSize:8,
      locationBias:bias?{circle:{center:{latitude:bias.lat,longitude:bias.lng},radius:50000}}
        :{rectangle:{low:{latitude:22.4,longitude:51.0},high:{latitude:26.6,longitude:56.6}}}};
    var p = hkFetchJson('https://places.googleapis.com/v1/places:searchText',{
      method:'POST',headers:{'Content-Type':'application/json',
        'X-Goog-Api-Key':GOOGLE_MAPS_KEY,
        'X-Goog-FieldMask':'places.id,places.displayName,places.formattedAddress,places.location'},
      body:JSON.stringify(body)},4000)
      .then(function(j){return ((j&&j.places)||[]).map(function(pl){
        return {name:(pl.displayName&&pl.displayName.text)||q,
          sub:((pl.formattedAddress||'UAE')+' · Google'),
          lat:Number(pl.location&&pl.location.latitude),
          lng:Number(pl.location&&pl.location.longitude),google:1};});})
      .catch(function(){return [];});
    hkPlacesCache[ck] = { t: Date.now(), promise: p };
    var _pk = Object.keys(hkPlacesCache);
    if (_pk.length > 40) delete hkPlacesCache[_pk[0]];
    /* Empty/failed answers are not cached: a retry may succeed. */
    p.then(function(res){ if(!res.length && hkPlacesCache[ck] &&
      hkPlacesCache[ck].promise === p) delete hkPlacesCache[ck]; });
    return p;
  }
  /* Cancel the queued (not yet fired) query: it must not spend
     quota after the caller has moved on. A queued copy of the
     SAME query adopts the cache hit instead of resolving []. */
  function hkPlacesCancelPending(ck,hitPromise){
    if(!hkPlacesPending)return;
    var pend=hkPlacesPending; hkPlacesPending=null;
    pend.resolve((hitPromise&&pend.key===ck)?hitPromise:[]);
  }
  function hkGooglePlaces(q,bias){
    if(!keyReady()||typeof fetch!=='function')return Promise.resolve([]);
    q=String(q||'').slice(0,120);
    if(q.trim().length<3){ hkPlacesCancelPending(); return Promise.resolve([]); } /* deleted back to short: queued longer query must not fire */
    if(bias){ var _blat=Number(bias.lat), _blng=Number(bias.lng);
      bias=(isFinite(_blat)&&isFinite(_blng)&&Math.abs(_blat)<=90&&Math.abs(_blng)<=180
        &&!(_blat===0&&_blng===0)) /* 0,0 = no GPS fix, not a place to bias to */
        ? {lat:_blat,lng:_blng} : null; }
    var ck=hkNorm(q)+'|'+TT_LANG+'|'+
      (bias?(Math.round(bias.lat*10)/10)+','+(Math.round(bias.lng*10)/10):'');
    var hit=hkPlacesCache[ck];
    /* Cache BEFORE the session cap: a cached repeat spends no
       quota, so the cap must not refuse it. Cache hit also
       cancels any different queued query. */
    if(hit&&Date.now()-hit.t<60000){ hkPlacesCancelPending(ck,hit.promise); return hit.promise; }
    if(hkPlacesSessionN>=120){ hkPlacesCancelPending(); return Promise.resolve([]); }
    var wait=hkPlacesLastAt+500-Date.now();
    if(wait>0){
      if(hkPlacesPending&&hkPlacesPending.key===ck)
        return hkPlacesPending.promise; /* same query already queued */
      if(hkPlacesPending)hkPlacesPending.resolve([]); /* superseded: no quota spent */
      var pend={key:ck};
      pend.promise=new Promise(function(r){pend.resolve=r;});
      hkPlacesPending=pend;
      setTimeout(function(){
        if(hkPlacesPending!==pend)return; /* superseded: already resolved [], spend nothing */
        hkPlacesPending=null;
        pend.resolve(hkPlacesFire(q,bias,ck));
      },wait);
      return pend.promise;
    }
    return hkPlacesFire(q,bias,ck);
  }
  function hkSearchPlaces(q,bias,onPartial){
    if(bias){ var _sbLat=Number(bias.lat), _sbLng=Number(bias.lng);
      bias=(isFinite(_sbLat)&&isFinite(_sbLng)&&Math.abs(_sbLat)<=90&&Math.abs(_sbLng)<=180
        &&!(_sbLat===0&&_sbLng===0)) /* 0,0 = no fix: never bias Photon/Nominatim/rank there */
        ? {lat:_sbLat,lng:_sbLng} : null; }
    HK_SEARCH_CTLS.forEach(function(c){try{c.abort();}catch(e){}});HK_SEARCH_CTLS=[];
    var core=hkCore(q),out=[],done=false,lastSig='';
    function emit(final){var res=hkRankPlaces(out.slice(),core,bias,q);
      var sig=res.map(function(x){return x.name+'@'+x.lat+','+x.lng;}).join('|');
      if(onPartial&&(res.length||final)&&sig!==lastSig){lastSig=sig;onPartial(res,!!final);}
      else if(onPartial&&final&&!res.length)onPartial(res,true);
      return res;}
    var ck=hkNorm(q)+'|'+TT_LANG+'|'+(bias?(Math.round(bias.lat*10)/10)+','+(Math.round(bias.lng*10)/10):''),hit=HK_SEARCH_CACHE[ck]; /* bias/lang change = different ranking/language */
    if(hit&&Date.now()-hit.t<600000){if(onPartial)onPartial(hit.res,true);
      return Promise.resolve(hit.res);}
    HK_KNOWN_PLACES.forEach(function(p){var n=hkNorm(p.name);
      if(core.every(function(w){return n.indexOf(w)>=0;}))
        out.push({name:p.name,sub:p.sub,lat:p.lat,lng:p.lng,known:1});});
    hkRecentPlaces().forEach(function(p){var n=hkNorm(p.name);
      if(core.every(function(w){return n.indexOf(w)>=0;}))
        out.push({name:p.name,sub:p.sub,lat:p.lat,lng:p.lng,recent:1});});
    if(HK_SHARED_ON){ hkSharedLoadT();
      HK_SHARED_CACHE.forEach(function(p){var n=hkNorm(p.name);
        if(core.every(function(w){return n.indexOf(w)>=0;}))
          out.push({name:p.name,sub:tt('sharedCustomer')+(p.savedByName?' · '+tt('savedBy',{name:p.savedByName}):''),
            lat:p.lat,lng:p.lng,shared:1,sharedId:p.id});}); }
    if(out.length)emit(false);
    var jobs=[];
    /* Photon first: purpose-built autocomplete, usually <0.5s. */
    jobs.push(hkFetchJson('https://photon.komoot.io/api/?limit=8&lang=en&bbox=51.0,22.4,56.6,26.6&q='+
        encodeURIComponent(q)+(bias?('&lat='+bias.lat+'&lon='+bias.lng):''),null,2500,true)
      .then(function(j){((j&&j.features)||[]).forEach(function(f){var p=f.properties||{},c=(f.geometry||{}).coordinates||[];
        if(p.countrycode&&p.countrycode!=='AE')return;
        var sub=[p.street,p.district,p.city,p.state].filter(Boolean).join(', ');
        out.push({name:p.name||[p.street,p.city].filter(Boolean).join(', ')||q,sub:sub,lat:Number(c[1]),lng:Number(c[0])});});
        emit(false);})
      .catch(function(){}));
    if(q.length>=3){
      jobs.push(hkGooglePlaces(q,bias).then(function(a){
        a.forEach(function(p){out.push(p);});emit(false);}));
    }
    if(q.length>=3){
      var vb=bias?('&viewbox='+(bias.lng-0.6)+','+(bias.lat+0.45)+','+(bias.lng+0.6)+','+(bias.lat-0.45)+'&bounded=0'):'';
      jobs.push(hkFetchJson('https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=ae&limit=6&addressdetails=1&dedupe=1&q='+
          encodeURIComponent(q)+vb,null,3500,true)
        .then(function(a){(a||[]).forEach(function(it){var parts=String(it.display_name||'').split(',');
          out.push({name:String(it.name||parts[0]||q).trim(),sub:parts.slice(1).join(',').trim(),lat:Number(it.lat),lng:Number(it.lon)});});
          emit(false);})
        .catch(function(){}));
    }
    /* Overpass shop-name index last and only for real words —
       "b b l" style queries made it scan the whole UAE. */
    if(q.length>=4&&core.some(function(w){return w.length>=3;})){
      var rx=core.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('.*');
      var oq='[out:json][timeout:5];(node["name"~"'+rx+'",i](22.4,51.0,26.6,56.6);'+
        'way["name"~"'+rx+'",i](22.4,51.0,26.6,56.6););out center 8;';
      jobs.push(hkFetchJson('https://overpass-api.de/api/interpreter',{method:'POST',
          headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(oq)},6000,true)
        .then(function(j){((j&&j.elements)||[]).forEach(function(e){var t=e.tags||{};
          var la=e.lat!=null?e.lat:(e.center&&e.center.lat),lo=e.lon!=null?e.lon:(e.center&&e.center.lon);
          var sub=[t['addr:street'],t['addr:suburb'],t['addr:city']].filter(Boolean).join(', ');
          out.push({name:t.name||t['name:en']||q,sub:sub,lat:Number(la),lng:Number(lo)});});
          emit(false);})
        .catch(function(){}));
    }
    var cap=new Promise(function(r){setTimeout(r,6500);});
    return Promise.race([Promise.all(jobs),cap]).then(function(){
      if(done)return hkRankPlaces(out.slice(),core,bias,q);done=true;
      var res=emit(true);
      if(res.length){HK_SEARCH_CACHE[ck]={t:Date.now(),res:res};var _ck=Object.keys(HK_SEARCH_CACHE);if(_ck.length>60)delete HK_SEARCH_CACHE[_ck[0]];}
      return res;});
  }
  /* v7.6 searched-place highlight: blue ring, NOT a pin, never
     clickable — the map tap passes through and THAT drops the pin. */
  function makeSearchHighlight(maps,gmap){
    var circle=null;
    return {
      show:function(lat,lng){
        try{
          if(!circle) circle=new maps.Circle({map:gmap,center:{lat:lat,lng:lng},radius:55,
            strokeColor:'#1a73e8',strokeOpacity:.95,strokeWeight:3,
            fillColor:'#1a73e8',fillOpacity:.18,clickable:false,zIndex:900});
          else { circle.setCenter({lat:lat,lng:lng}); circle.setMap(gmap); }
        }catch(e){}
      },
      clear:function(){ try{ if(circle) circle.setMap(null); }catch(e){} }
    };
  }

  /* v10.30 Jahid: searched a location on the Jam map and NO
     line came. Search only drew a ring (v7.6); the blue route
     line van -> searched place now draws at once, like Google.
     OSRM road geometry (same free router as the base map);
     straight fallback line if OSRM fails, never no line. */
  /* v11.00 Jam SINGLE ENGINE: Jam fetches its own road route
     (origin + destination stops from parent, nothing else).
     Urgent reroute bypasses the 15s eco floor (that floor was
     why the line never changed on the other road); starts are
     still spaced >=2.5s and one fetch at a time is enforced by
     the caller queue, so no hammering. */
  function hkOsrmRoute(waypoints, wantAlts, urgent) {
    var wps = (waypoints || []).filter(function (q) {
      return q && isFinite(q.lat) && isFinite(q.lng); }).slice(0, 26);
    if (wps.length < 2) return Promise.resolve(null);
    if (hkHeatOff()) return Promise.resolve(null);
    var _now = Date.now();
    var _floor = urgent ? 1200 : 15000; /* v11.06 other-road reroute starts sooner */
    var _wait = Math.max(HK_OSRM_LAST + _floor - _now,
      urgent ? 0 : HK_OSRM_BACKOFF_UNTIL - _now, 0);
    if (_wait > 0) return new Promise(function (res) {
      setTimeout(function () { res(hkOsrmRoute(wps, wantAlts, urgent)); }, _wait);
    });
    HK_OSRM_LAST = _now;
    var url = 'https://router.project-osrm.org/route/v1/driving/' +
      wps.map(function (q) { return q.lng + ',' + q.lat; }).join(';') +
      '?overview=full&geometries=geojson&steps=false' +
      (wantAlts && wps.length === 2 ? '&alternatives=2' : '');
    return hkFetchJson(url, null, 7000).then(function (j) { /* v11.06 stale OSRM must not block reroute queue 12s */
      var c = j && j.routes && j.routes[0] && j.routes[0].geometry &&
        j.routes[0].geometry.coordinates;
      if (!c || c.length < 2) { HK_OSRM_BACKOFF_UNTIL = Date.now() + 5000; return null; }
      var _alts = (j.routes || []).slice(1, 3).map(function (r) {
        return { min: Math.max(1, Math.round(r.duration / 60)),
                 pts: ((r.geometry && r.geometry.coordinates) || []).map(function (q) { return { lat: q[1], lng: q[0] }; }) };
      }).filter(function (a) { return a.pts.length > 1; });
      var _main = { pts: c.map(function (q) { return { lat: q[1], lng: q[0] }; }),
               min: Math.max(1, Math.round(j.routes[0].duration / 60)), alts: _alts, fallback: false };
      if (wantAlts && wps.length > 2 && !_alts.length) {
        /* v11.06 multi-stop delivery had NO alternates (OSRM
           alternatives only for 2 coords): fetch first-leg
           alternates origin->stop1, splice main tail after stop1. */
        var _au = 'https://router.project-osrm.org/route/v1/driving/' +
          wps[0].lng + ',' + wps[0].lat + ';' + wps[1].lng + ',' + wps[1].lat +
          '?overview=full&geometries=geojson&steps=false&alternatives=2';
        return hkFetchJson(_au, null, 7000).then(function (aj) {
          var _tail = _main.pts, _bd = Infinity, _bi = 0;
          for (var _ti = 0; _ti < _main.pts.length; _ti++) {
            var _td = hkDistToRouteM(wps[1], [_main.pts[_ti]]);
            if (_td < _bd) { _bd = _td; _bi = _ti; }
          }
          _tail = _main.pts.slice(_bi + 1);
          _main.alts = ((aj && aj.routes) || []).slice(1, 3).map(function (r) {
            var _ap = ((r.geometry && r.geometry.coordinates) || []).map(function (q) { return { lat: q[1], lng: q[0] }; });
            return { min: Math.max(1, Math.round(r.duration / 60)) +
                           Math.max(0, _main.min - Math.round(((aj.routes[0] || {}).duration || 0) / 60)),
                     pts: _ap.concat(_tail) };
          }).filter(function (a) { return a.pts.length > 1; });
          return _main;
        }).catch(function () { return _main; });
      }
      return _main;
    }).catch(function () { HK_OSRM_BACKOFF_UNTIL = Date.now() + 5000; return null; });
  }
  function hkSearchRouteLine(from, to) {
    if (!from || !to) return Promise.resolve(null);
    return hkOsrmRoute([from, to], true, true).then(function (r) {
      return (r && r.pts && r.pts.length > 1) ? r
        : { pts: [{ lat: from.lat, lng: from.lng }, { lat: to.lat, lng: to.lng }], alts: [], fallback: true };
    });
  }
  /* v11.00 pure reroute decision (sim-tested): other road
     (>25m off) or opposite direction = reroute NOW, queued
     behind an in-flight fetch, never dropped, never starved. */
  function hkEngDecide(o) {
    if (!o.hasDest) return 'clear';
    if (!o.hasPts) return o.busy ? 'queue' : 'fetch';
    if (o.destChanged) return o.busy ? 'queue' : 'fetch';
    if ((o.offM > 18 || o.opposite) && o.speedKmh > 3) /* v11.06 parallel/other road ~20m away never rerouted at 25 */
      return o.busy ? 'queue' : 'fetch';
    return 'hold';
  }
  function hkDistToRouteM(p, pts, limit) { /* v10.48 lighten: early exit */
    /* v10.39 segment distance, not vertex-only: sparse highway
       geometry made off-road detection late (other road, line
       stayed) and false (on road but far from a vertex). */
    var best = Infinity, kx = 111320 * Math.cos(p.lat * Math.PI / 180);
    pts = pts || [];
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)];
      var ax = (a.lng - p.lng) * kx, ay = (a.lat - p.lat) * 111320;
      var ex = (b.lng - a.lng) * kx, ey = (b.lat - a.lat) * 111320;
      var len2 = ex * ex + ey * ey;
      var tt = len2 ? Math.max(0, Math.min(1, -(ax * ex + ay * ey) / len2)) : 0;
      var d = Math.hypot(ax + ex * tt, ay + ey * tt);
      if (d < best) { best = d; if (limit != null && best <= limit) return best; }
    }
    return best;
  }

  /* v10.81 van nose = route segment bearing. Parked/slow:
     dispHeading null + stale heading 0 made van vertical on a
     diagonal NW-SE road. Bearing from nearest route point to
     a point 30m ahead along the route (stable on curves). */
  function hkRouteBearing(p, pts) {
    if (!p || !pts || pts.length < 2) return null;
    var kx = 111320 * Math.cos(p.lat * Math.PI / 180);
    var bd = Infinity, bi = 0, btt = 0;
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1];
      if (!isFinite(a.lat) || !isFinite(b.lat)) continue;
      var ax = (a.lng - p.lng) * kx, ay = (a.lat - p.lat) * 111320;
      var ex = (b.lng - a.lng) * kx, ey = (b.lat - a.lat) * 111320;
      var len2 = ex * ex + ey * ey; if (!len2) continue;
      var tt = Math.max(0, Math.min(1, -(ax * ex + ay * ey) / len2));
      var d = Math.hypot(ax + ex * tt, ay + ey * tt);
      if (d < bd) { bd = d; bi = i; btt = tt; }
    }
    if (bd > 100) return null; /* off route: travel heading wins */
    function ptAt(i, tt) { var a = pts[i], b = pts[i + 1];
      return { x: (a.lng + (b.lng - a.lng) * tt - p.lng) * kx,
               y: (a.lat + (b.lat - a.lat) * tt - p.lat) * 111320 }; }
    var from = ptAt(bi, btt), ahead = null, need = 30;
    for (var j = bi; j + 1 < pts.length && !ahead; j++) {
      var seg = Math.hypot((pts[j + 1].lng - pts[j].lng) * kx,
                           (pts[j + 1].lat - pts[j].lat) * 111320);
      var start = (j === bi) ? btt : 0, remain = seg * (1 - start);
      if (remain >= need) ahead = ptAt(j, start + need / seg);
      else need -= remain;
    }
    if (!ahead) { /* near route end: bearing of last stretch */
      var last = pts[pts.length - 1];
      ahead = { x: (last.lng - p.lng) * kx, y: (last.lat - p.lat) * 111320 };
      if (Math.hypot(ahead.x - from.x, ahead.y - from.y) < 3) return null;
    }
    return normalizeHeading(Math.atan2(ahead.x - from.x, ahead.y - from.y) * 180 / Math.PI);
  }
  /* v10.43 van nose opposite route direction? Movement
     vector vs route direction at nearest segment. Same-road
     opposite driving keeps distance ~0, so distance-only
     reroute never fired and line stayed behind him. */
  function hkRouteOpposite(me, prev, pts) {
    if (!me || !prev || !pts || pts.length < 2) return false;
    var kx = 111320 * Math.cos(me.lat * Math.PI / 180);
    var mvx = (me.lng - prev.lng) * kx, mvy = (me.lat - prev.lat) * 111320;
    var ml = Math.hypot(mvx, mvy); if (ml < 15) return false; /* v25 anchor window */
    var bd = Infinity, bi = 0, btt = 0;
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1];
      var ax = (a.lng - me.lng) * kx, ay = (a.lat - me.lat) * 111320;
      var ex = (b.lng - a.lng) * kx, ey = (b.lat - a.lat) * 111320;
      var l2 = ex * ex + ey * ey;
      var tt = l2 ? Math.max(0, Math.min(1, -(ax * ex + ay * ey) / l2)) : 0;
      var d = Math.hypot(ax + ex * tt, ay + ey * tt);
      if (d < bd) { bd = d; bi = i; btt = tt; }
    }
    /* v25 ESCAPE: single segment >=12m never fired on dense city
       geometry. Direction over >=30m span from projection. */
    var sa = pts[bi], sb = pts[Math.min(bi + 1, pts.length - 1)];
    var proj = { lat: sa.lat + (sb.lat - sa.lat) * btt, lng: sa.lng + (sb.lng - sa.lng) * btt };
    var far = proj, acc = 0;
    for (var fi = bi + 1; fi < pts.length && acc < 30; fi++) {
      acc += hkDistToRouteM(far, [pts[fi]]); far = pts[fi];
    }
    var brx = (far.lng - proj.lng) * kx, bry = (far.lat - proj.lat) * 111320;
    var rl = Math.hypot(brx, bry);
    return !!(rl >= 20 && bd < 80 && (mvx * brx + mvy * bry) / (ml * rl) < -0.5);
  }

  /* v10.36 Jahid: jam area shows red but not HOW MANY minutes.
     TrafficLayer has no duration data. Ask Google Routes API
     with live traffic (duration vs staticDuration
     = jam delay minutes) for van -> next stop, throttled hard
     (2 min / dest change / 500m move) for data+billing. If
     Routes API is unavailable (API not enabled), fall back to
     free OSRM total minutes, labelled approx - never fake jam. */
  function hkFmtMin(sec) {
    var m = Math.max(1, Math.round(sec / 60));
    var U = { bn:['ঘণ্টা','মিনিট'], ar:['ساعة','دقيقة'], hi:['घंटा','मिनट'],
      ml:['മണിക്കൂർ','മിനിറ്റ്'], zh:['小时','分钟'] }[TT_LANG] || [' hr','min'];
    return m >= 60 ? Math.floor(m / 60) + U[0] + ' ' + (m % 60) + ' ' + U[1] : m + ' ' + U[1];
  }
  /* Routes API duration strings look like "3720s" (may be fractional). */
  function hkParseDur(v) {
    var n = parseFloat(String(v == null ? '' : v).replace(/s$/, ''));
    return isFinite(n) && n > 0 ? n : 0;
  }

  /* v11.10 Free-map traffic time: same Google Routes traffic
     duration as the Jam badge, for the driver app base (free)
     map via the hidden places bridge. Same quota guards as
     Jam: cache 4 min, floor 45s, denied backoff. Time only —
     no map load, no extra heat. */
  var hkTtCache={}, hkTtLastAt=0, hkTtDeniedUntil=0, hkTtBusy=false;
  function hkTrafficTime(origin,dest){
    if(!keyReady()||typeof fetch!=='function')return Promise.resolve(null);
    if(!origin||!dest||!isFinite(Number(origin.lat))||!isFinite(Number(dest.lat)))return Promise.resolve(null);
    origin={lat:Number(origin.lat),lng:Number(origin.lng)}; dest={lat:Number(dest.lat),lng:Number(dest.lng)};
    var ck=origin.lat.toFixed(3)+','+origin.lng.toFixed(3)+'>'+dest.lat.toFixed(4)+','+dest.lng.toFixed(4);
    var hit=hkTtCache[ck], now=Date.now();
    if(hit&&now-hit.at<240000)return Promise.resolve(hit.res);
    if(hkTtBusy||now<hkTtDeniedUntil||now-hkTtLastAt<45000)return Promise.resolve(hit?hit.res:null);
    hkTtBusy=true; hkTtLastAt=now;
    var rbody={origin:{location:{latLng:{latitude:origin.lat,longitude:origin.lng}}},
      destination:{location:{latLng:{latitude:dest.lat,longitude:dest.lng}}},
      travelMode:'DRIVE',routingPreference:'TRAFFIC_AWARE',computeAlternativeRoutes:false,
      departureTime:new Date(Date.now()+120000).toISOString(),units:'METRIC'};
    return hkFetchJson('https://routes.googleapis.com/directions/v2:computeRoutes',{
      method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':GOOGLE_MAPS_KEY,
        'X-Goog-FieldMask':'routes.duration,routes.staticDuration,routes.distanceMeters'},
      body:JSON.stringify(rbody)},8000).then(function(j){
      hkTtBusy=false;
      var r=j&&j.routes&&j.routes[0]; var total=hkParseDur(r&&r.duration);
      if(!(total>0)){hkTtDeniedUntil=Date.now()+300000;return null;}
      var normal=hkParseDur(r&&r.staticDuration); if(!(normal>0))normal=total;
      var delay=Math.max(0,Math.round((total-normal)/60));
      var res={totalMin:Math.max(1,Math.round(total/60)),delayMin:delay,
        text:delay>=2?tt('jamPlus',{d:delay,t:hkFmtMin(total)}):tt('noJam',{t:hkFmtMin(total)})};
      hkTtCache[ck]={at:Date.now(),res:res};
      var ks=Object.keys(hkTtCache); if(ks.length>20)delete hkTtCache[ks[0]];
      return res;
    }).catch(function(){hkTtBusy=false;hkTtDeniedUntil=Date.now()+600000;return null;});
  }
  function makeJamTime(parent, getCustomerEta, onTraffic) {
    var el = document.createElement('div');
    el.className = 'hk-jam-pill'; parent.appendChild(el);
    /* ETA fix 2026-12-28: badge + alternate pills = Google
       traffic time (Routes API duration), like Google Maps.
       Quota guard: ONE computeRoutes request (alternatives in the
       same request) on route start / dest change / reroute /
       alternate tap (force), then refresh at most every 4 min.
       NEVER per GPS tick, never on mere movement. Cache key =
       rounded origin+dest. Any failure -> OSRM free-flow total,
       clearly labelled "(no traffic data)", never blank. */
    var REFRESH_MS = 240000, FLOOR_MS = 45000;
    var lastAt = 0, lastDest = null, busy = false, deniedUntil = 0, jamSeq = 0;
    var cache = {}; /* key -> {at, text, altMins} */
    function show(t) { if (el.textContent !== t) el.textContent = t; el.style.display = 'block'; } /* HEAT */
    function cacheKey(o, d) {
      return o.lat.toFixed(3) + ',' + o.lng.toFixed(3) + '>' +
             d.lat.toFixed(4) + ',' + d.lng.toFixed(4);
    }
    function osrmTotal(origin, dest, seq) {
      if (hkHeatOff()) { busy = false; return; } /* HEAT: no fetch while paused/hidden */
      var url = 'https://router.project-osrm.org/route/v1/driving/' +
        origin.lng + ',' + origin.lat + ';' + dest.lng + ',' + dest.lat +
        '?overview=false&steps=false';
      hkFetchJson(url, null, 6000).then(function (j) {
        if (seq != null && seq !== jamSeq) return;
        busy = false;
        var d = j && j.routes && j.routes[0] && j.routes[0].duration;
        if (d > 0) show(tt('jamNoTraffic', { t: hkFmtMin(d) }));
      }).catch(function () { if (seq == null || seq === jamSeq) busy = false; });
    }
    return {
      hide: function () { el.style.display = 'none'; },
      update: function (maps, origin, dest, force) {
        if (hkHeatOff()) return; /* HEAT: badge kept, no Routes/OSRM fetch while paused/hidden */
        if (typeof getCustomerEta === 'function') {
          var cm = null; try { cm = getCustomerEta(); } catch (e) {}
          if (cm != null && cm > 0) show(tt('jamToGo', { t: hkFmtMin(cm * 60) }));
          else el.style.display = 'none';
          return;
        }
        if (!origin || !dest || !isFinite(origin.lat) || !isFinite(dest.lat)) {
          el.style.display = 'none'; return;
        }
        var now = Date.now();
        var destMoved = !lastDest || hkDistToRouteM(dest, [lastDest]) > 200;
        var hit = cache[cacheKey(origin, dest)];
        if (!force && !destMoved && hit && now - hit.at < REFRESH_MS) {
          show(hit.text); return; /* cached: zero quota */
        }
        if (busy) return;
        if (!force && !destMoved && now - lastAt < REFRESH_MS) return;
        if (now - lastAt < FLOOR_MS && lastAt) return; /* reroute/alt tap-spam floor: max ~1.3/min worst, normally 1/4min */
        busy = true; lastAt = now; var myJamSeq = ++jamSeq;
        setTimeout(function () { busy = false; }, 12000);
        lastDest = { lat: dest.lat, lng: dest.lng };
        if (now >= deniedUntil && keyReady()) {
          /* Routes API computeRoutes (legacy Directions API cannot
             be enabled on this project). One request returns main +
             alternatives, traffic-aware. duration = with traffic,
             staticDuration = free-flow; delay = difference. */
          /* departureTime MUST be in the future when Google receives
             it: new Date() is already past on arrival -> HTTP 400
             INVALID_ARGUMENT every time. +2 min buffer (also covers
             phone clock skew); traffic is still "now" for ETA. */
          var rbody = {
            origin: { location: { latLng: { latitude: Number(origin.lat), longitude: Number(origin.lng) } } },
            destination: { location: { latLng: { latitude: Number(dest.lat), longitude: Number(dest.lng) } } },
            travelMode: 'DRIVE',
            routingPreference: 'TRAFFIC_AWARE',
            computeAlternativeRoutes: true,
            departureTime: new Date(Date.now() + 120000).toISOString(),
            units: 'METRIC'
          };
          hkFetchJson('https://routes.googleapis.com/directions/v2:computeRoutes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json',
              'X-Goog-Api-Key': GOOGLE_MAPS_KEY,
              'X-Goog-FieldMask': 'routes.duration,routes.staticDuration,routes.distanceMeters' },
            body: JSON.stringify(rbody)
          }, 8000).then(function (j) {
            if (myJamSeq !== jamSeq) return;
            var routes = ((j && j.routes) || []).map(function (r) {
              return { total: hkParseDur(r && r.duration),
                       normal: hkParseDur(r && r.staticDuration) };
            }).filter(function (r) { return r.total > 0; });
            if (routes.length) {
              busy = false;
              try { window.__hkJamLastError = ''; el.title = ''; } catch (e2) {}
              routes.sort(function (a, b) { return a.total - b.total; });
              var total = routes[0].total;
              var normal = routes[0].normal > 0 ? routes[0].normal : total;
              var delay = Math.max(0, Math.round((total - normal) / 60));
              var text = delay >= 2
                ? tt('jamPlus', { d: delay, t: hkFmtMin(total) })
                : tt('noJam', { t: hkFmtMin(total) });
              var altMins = routes.slice(1).map(function (r) {
                return Math.max(1, Math.round(r.total / 60));
              });
              cache[cacheKey(origin, dest)] = { at: Date.now(), text: text, altMins: altMins };
              show(text);
              if (typeof onTraffic === 'function') {
                try { onTraffic(altMins); } catch (e) {}
              }
            } else {
              deniedUntil = Date.now() + 300000;
              if (typeof onTraffic === 'function') { try { onTraffic(null); } catch (e) {} }
              osrmTotal(origin, dest, myJamSeq);
            }
          }).catch(function (err) {
            if (myJamSeq !== jamSeq) return;
            try { var _m = ((err && err.message) || 'error') + ' ' + ((err && err.body) || '');
              if (GOOGLE_MAPS_KEY) _m = _m.split(GOOGLE_MAPS_KEY).join('[key]');
              window.__hkJamLastError = _m.slice(0, 300); el.title = window.__hkJamLastError;
              if (window.console) console.warn('[jam-eta]', window.__hkJamLastError);
            } catch (e2) {}
            /* quota / API off / key restriction: back off, honest fallback */
            deniedUntil = Date.now() + 600000;
            if (typeof onTraffic === 'function') { try { onTraffic(null); } catch (e) {} }
            osrmTotal(origin, dest, myJamSeq);
          });
          return;
        }
        osrmTotal(origin, dest, myJamSeq);
      }
    };
  }

  /* v7.7 Google Maps link pasted into search: coordinates and
     plus codes open right here (ring + name, tap map for pin);
     short links (maps.app.goo.gl) go to the HK app parent,
     which resolves them natively and drops the pin in HK —
     never in Google Maps. */
  function hkPlusDecode(code){
    var A='23456789CFGHJMPQRVWX',c=String(code).replace('+','').toUpperCase();
    if(c.length<4)return null;
    for(var k=0;k<c.length;k++)if(A.indexOf(c[k])<0)return null;
    var lat=-90,lng=-180,place=20,i=0,last=place;
    while(i+1<c.length&&i<10){lat+=A.indexOf(c[i])*place;lng+=A.indexOf(c[i+1])*place;
      last=place;place/=20;i+=2;}
    var h=last,w=last;
    while(i<c.length){var v=A.indexOf(c[i]);h/=5;w/=4;
      lat+=Math.floor(v/4)*h;lng+=(v%4)*w;i++;}
    return {lat:lat+h/2,lng:lng+w/2};
  }
  function hkLinkPlace(q){
    var m=String(q).match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||
          String(q).match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||
          String(q).match(/[?&](?:ll|q|query|destination)=(-?\d+\.\d+),(-?\d+\.\d+)/)||
          String(q).match(/^geo:(-?\d+\.\d+),(-?\d+\.\d+)/);
    if(m){var la=parseFloat(m[1]),lo=parseFloat(m[2]);
      if(isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180&&!(la===0&&lo===0))return {lat:la,lng:lo,name:''};}
    var pm=String(q).toUpperCase().match(/([23456789CFGHJMPQRVWX]{8}\+[23456789CFGHJMPQRVWX]{2,3})/);
    if(pm){var d=hkPlusDecode(pm[1]);if(d)return {lat:d.lat,lng:d.lng,name:pm[1]};}
    return null;
  }
  function hkIsMapLink(q){
    return /^(geo:|https?:\/\/)/i.test(q)&&
      /(maps\.app\.goo\.gl|goo\.gl\/maps|share\.google|maps\.google\.|google\.[a-z.]+\/maps|waze\.com\/ul|^geo:)/i.test(q);
  }
  function makeSearch(parent,onPlace,getBias){
    var wrap=document.createElement('div');wrap.className='hk-gsearch';
    wrap.innerHTML='<input type="search" placeholder="'+escA(tt('searchPh'))+'" aria-label="'+escA(tt('searchPh'))+'"><button type="button" aria-label="'+escA(tt('search'))+'">🔍</button><div class="hk-gsearch-res"></div>';
    parent.appendChild(wrap);
    var input=wrap.querySelector('input'),resBox=wrap.querySelector('.hk-gsearch-res'),seq=0,timer=null;
    function showMsg(t){resBox.innerHTML='';var d=document.createElement('div');d.className='hk-gsearch-msg';d.textContent=t;resBox.appendChild(d);resBox.style.display='block';}
    function renderRes(res,bias){resBox.innerHTML='';
      res.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='hk-gsearch-item';
        var t=document.createElement('span');t.className='hk-gs-t';t.textContent=(p.shared?'⭐ ':(p.recent?'🕘 ':'📍 '))+p.name;
        var s=document.createElement('span');s.className='hk-gs-s';
        s.textContent=(bias?((hkDistKm(bias,p)<1?Math.round(hkDistKm(bias,p)*1000)+' m':(Math.round(hkDistKm(bias,p)*10)/10)+' km')+' · '):'')+(p.sub||'UAE');
        b.appendChild(t);b.appendChild(s);
        b.addEventListener('click',function(){resBox.style.display='none';input.value=p.name;
          hkSaveRecentPlace(p);
          try{input.blur();}catch(e){} onPlace(p.lat,p.lng,p.name);});
        resBox.appendChild(b);});
      resBox.style.display='block';}
    function go(){if(hkHeatOff())return; /* HEAT */ var q=input.value.trim();if(q.length<2){resBox.style.display='none';return;}
      if(hkIsMapLink(q)){
        var lp=hkLinkPlace(q);
        if(lp){resBox.style.display='none';try{input.blur();}catch(e){}
          onPlace(lp.lat,lp.lng,lp.name);return;}
        if(window.parent&&window.parent!==window){
          showMsg(tt('openingLink'));
          try{window.parent.postMessage({type:'hk-map-link',url:q},'*');}catch(e){}
          return;
        }
        showMsg(tt('pasteLink'));
        return;
      }
      var my=++seq;
      /* keep old suggestions on screen (Google-style, no flicker);
         "Searching…" only when nothing is showing yet */
      if(!resBox.querySelector('.hk-gsearch-item'))showMsg(tt('searching'));
      var bias=null;try{bias=getBias?getBias():null;}catch(e){}
      hkSearchPlaces(q,bias,function(res,final){
        if(my!==seq)return;
        if(res.length){renderRes(res,bias);return;}
        if(final)showMsg(tt((typeof navigator!=='undefined'&&navigator.onLine===false)?'searchOffline':'noPlace'));
      }).catch(function(){if(my===seq&&!resBox.querySelector('.hk-gsearch-item'))
        showMsg(tt('searchOffline'));});}
    wrap.querySelector('button').addEventListener('click',go);
    input.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(timer)clearTimeout(timer);go();}});
    input.addEventListener('input',function(){if(timer)clearTimeout(timer);
      if(input.value.trim().length<2){seq++;resBox.style.display='none';return;}
      timer=setTimeout(go,180);});
    input.addEventListener('focus',function(){
      if(input.value.trim().length>=2){go();return;}
      var rec=hkRecentPlaces();if(!rec.length)return;
      var bias=null;try{bias=getBias?getBias():null;}catch(e){}
      renderRes(rec,bias);});
    ['pointerdown','touchstart'].forEach(function(ev){wrap.addEventListener(ev,function(e){e.stopPropagation();},true);});
    return wrap;
  }


  /* Delivery route inside the Google map: purple polyline from the
     live GPS dot through the delivery stops, with numbered stop
     markers. Sits above the traffic lines, below the van and
     the tap pin; markers are not clickable so pin tap still works. */
  /* v6.6 Google map types: Default / Satellite (hybrid, labels) /
     Terrain / Traffic on-off / Street View / Raised buildings
     (45° tilt). Choice remembered. */
  function makeLayers(parent, maps, state, onMsg, panelParent) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'hk-layers-btn'; btn.textContent = '🗺️';
    btn.title = tt('mapType'); btn.setAttribute('aria-label', tt('mapType'));
    var panel = document.createElement('div');
    panel.className = 'hk-layers-panel';
    panel.innerHTML = '<div style="padding:2px 8px 6px">' + escA(tt('mapType')) + '</div>' +
      '<button type="button" data-t="default">' + escA(tt('mapDefault')) + '</button>' +
      '<button type="button" data-t="satellite">' + escA(tt('mapSatellite')) + '</button>' +
      '<button type="button" data-t="terrain">' + escA(tt('mapTerrain')) + '</button>' +
      '<button type="button" data-t="traffic">' + escA(tt('mapTraffic')) + '</button>' +
      '<button type="button" data-t="streetview">' + escA(tt('mapStreetView')) + '</button>' +
      '<button type="button" data-t="buildings">' + escA(tt('mapBuildings')) + '</button>';
    function mark() {
      panel.querySelectorAll('button').forEach(function (b) {
        var t = b.getAttribute('data-t');
        b.classList.toggle('hk-on', t === state.mapType ||
          (t === 'traffic' && state.trafficOn) ||
          (t === 'buildings' && state.buildings));
      });
    }
    function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); panel.classList.toggle('hk-show'); mark();
    });
    panel.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = b.getAttribute('data-t'), g = state.map;
        try {
          var pano0 = g.getStreetView && g.getStreetView();
          if (t !== 'streetview' && pano0) { pano0.setVisible(false); document.body.classList.remove('hk-sv-open'); if(panelParent) panelParent.classList.remove('hk-sv-open'); }
          if (t === 'default' || t === 'satellite' || t === 'terrain') {
            g.setMapTypeId(t === 'satellite' ? 'hybrid' : (t === 'terrain' ? 'terrain' : 'roadmap'));
            state.mapType = t; save('hkGoogleMapType', t);
          } else if (t === 'traffic') {
            state.trafficOn = !state.trafficOn;
            state.traffic.setMap((state.trafficOn && !document.hidden && state.visible !== false) ? g : null); /* HEAT */
            /* v8.9: off is this-session only; reopening = jam on */
            try { localStorage.removeItem('hkGoogleTraffic'); } catch (e3) {}
          } else if (t === 'buildings') {
            state.buildings = !state.buildings;
            if (g.setTilt) g.setTilt(state.buildings ? 45 : 0);
            if (state.buildings && g.getZoom && g.getZoom() < 17) g.setZoom(17);
            save('hkGoogleBuildings', state.buildings ? '1' : '0');
          } else if (t === 'streetview') {
            var c = g.getCenter();
            var pano = g.getStreetView();
            /* NO extra Google pano buttons (phone/zoom/compass/address
               overlapped our spaced stack): turn every native pano
               control OFF. Exit via layers Default; drag/pinch work. */
            if (pano && pano.setOptions) pano.setOptions({addressControl:false,fullscreenControl:false,zoomControl:false,panControl:false,motionTrackingControl:false,linksControl:false,enableCloseButton:false,clickToGo:true,scrollwheel:true});
            function showPano(){ pano.setVisible(true); document.body.classList.add('hk-sv-open'); if(panelParent) panelParent.classList.add('hk-sv-open'); }
            if (maps.StreetViewService && c) {
              new maps.StreetViewService().getPanorama(
                { location: c, radius: 150 }, function (data, status) {
                  if (status === 'OK' && data && data.location) {
                    pano.setPano(data.location.pano); showPano();
                  } else if (onMsg) onMsg(tt('streetViewNone'));
                });
            } else if (pano) { pano.setPosition(c); showPano(); }
          }
        } catch (err) {}
        mark();
        if (t !== 'traffic' && t !== 'buildings') panel.classList.remove('hk-show');
      });
    });
    ['pointerdown', 'touchstart'].forEach(function (ev) {
      btn.addEventListener(ev, function (e) { e.stopPropagation(); }, true);
      panel.addEventListener(ev, function (e) { e.stopPropagation(); }, true);
    });
    parent.appendChild(btn); (panelParent || parent).appendChild(panel);
    return { btn: btn, panel: panel,
      relabel: function () {
        btn.title = tt('mapType'); btn.setAttribute('aria-label', tt('mapType'));
        if (panel.children[0]) panel.children[0].textContent = tt('mapType');
        var keys = ['mapDefault','mapSatellite','mapTerrain','mapTraffic','mapStreetView','mapBuildings'];
        panel.querySelectorAll('button').forEach(function (b, i) { b.textContent = tt(keys[i]); });
      },
      setVisible: function (on) {
        btn.style.display = on ? '' : 'none';
        if (!on) panel.classList.remove('hk-show');
        panel.style.display = on ? '' : 'none';
      } };
  }

  function makeRouteDrawer(maps, gmap) {
    var line = null, casing = null, stopMarkers = [], lastSig = '', lastPts = null, lastStopsSig = ''; /* v10.33 */
    var headPos = null, headIn = false, headAt = 0, headFloor = null, headApplied = null; /* v10.46 */ /* v10.45 furthest van progress: line never behind it */
    var emptySince = 0; /* v10.54 empty route (weak signal/replan) holds last line */
    var _travX = 0, _travY = 0, _travAnchor = null; /* v11.09 van travel direction for behind sweep */
    var lastFallback = false; /* display snap: straight fallback line is not road geometry */
    /* v10.26 line head = smoothed van pos, updated every frame:
       line never torn/behind/side of the van. */
    /* v10.38 Jahid: blue line ran BESIDE/above the green traffic
       line, stuck behind at turns, shook. Cause: line head was
       the raw smoothed GPS pos (lateral GPS offset = spur beside
       the road, shaking with noise) and passed corner points
       stayed in the path. Fix: project head ONTO the route
       polyline (the road itself, same line green traffic sits
       on) and drop path points behind the projection. Search
       only first ~400m of route so a parallel return road later
       in the route can never steal the head. */
    function projectOnRoute(pts, pos) {
      var best = null, cum = 0, kx = 111320 * Math.cos(pos.lat * Math.PI / 180);
      for (var i = 0; i + 1 < pts.length && cum < 1500; i++) {
        var a = pts[i], b = pts[i + 1];
        var ax = (a.lng - pos.lng) * kx, ay = (a.lat - pos.lat) * 111320;
        var bx = (b.lng - pos.lng) * kx, by = (b.lat - pos.lat) * 111320;
        var ex = bx - ax, ey = by - ay, len2 = ex * ex + ey * ey;
        var segLen = Math.sqrt(len2);
        var tt = len2 ? Math.max(0, Math.min(1, -(ax * ex + ay * ey) / len2)) : 0;
        var px = ax + ex * tt, py = ay + ey * tt, d = Math.hypot(px, py);
        /* score penalises progress along route: parallel return
           road later in route cannot steal head from outbound.
           v10.45 Jahid screenshot: free map no line behind van,
           Jam Map blue line BEHIND van. Penalty was 0.05, so a
           segment already passed (endpoint behind him, small
           progress) beat the segment he is ON (progress penalty)
           and the head stuck behind him, growing at speed.
           0.005 keeps a small anti-steal guard, head stays AT van. */
        var score = d + (cum + segLen * tt) * 0.005;
        var progVal = cum + segLen * tt; /* v10.49 prog was overstated by segLen: long highway segment falsely tripped the >300 guard, drop stayed 0, passed point stayed behind van */
        cum += segLen;
        if (!best || score < best.score) best = { d: d, score: score, seg: i, t: tt, prog: progVal,
          pt: { lat: a.lat + (b.lat - a.lat) * tt, lng: a.lng + (b.lng - a.lng) * tt } };
      }
      return best;
    }
    function applyHead() {
      if (!headPos || (!line && !casing)) return;
      /* v10.48 Jahid 2026-12-24 17:17: Jam line appeared then
         disappeared, van froze/stopped; free map line ok.
         Cause: v10.46 rebuilt + setPath() the ENTIRE remaining
         route (up to ~4000 pts, both polylines) on every frame /
         every 3m at speed - main thread blocked, follower/van
         froze and Google kept re-rendering the whole line.
         Also a far parallel/loop segment could steal the head
         projection (prog hundreds of m) and truncating to it
         deleted the line near the van. Fix ONLY this: skip
         until head moved >=3m (before any projection), mutate
         only the head point incrementally (remove passed pts +
         setAt(0)) like v10.45, and ignore a stolen far
         projection. Behind-line/headFloor logic unchanged. */
      if (headApplied && headIn) {
        var _sdy = (headPos.lat - headApplied.lat) * 111320;
        var _sdx = (headPos.lng - headApplied.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180);
        var _floorFar = false;
        if (headFloor) {
          var _fdy = (headFloor.lat - headApplied.lat) * 111320;
          var _fdx = (headFloor.lng - headApplied.lng) * 111320 * Math.cos(headFloor.lat * Math.PI / 180);
          _floorFar = Math.hypot(_fdx, _fdy) > 12;
        }
        if (!_floorFar && Math.hypot(_sdx, _sdy) < 3) return;
      }
      try {
        var hpPos = headPos, drop = 0;
        var ref = line || casing, rp = ref.getPath();
        if (rp && rp.getLength() > 1) {
          var arr = [];
          for (var i = 0; i < Math.min(rp.getLength(), 250); i++) /* v10.48 lighten */ {
            var q = rp.getAt(i);
            arr.push({ lat: (typeof q.lat === 'function') ? q.lat() : q.lat,
                       lng: (typeof q.lng === 'function') ? q.lng() : q.lng });
          }
          var prRaw = projectOnRoute(arr, headPos);
          var pr = prRaw;
          /* v10.56 Jahid 2026-12-25 17:36 screenshots 92-99km/h:
             blue line BEHIND van again, to screen edge, Google
             line never does this. Deadlock: weak signal / GPS
             jump returns van far past path[1]; seg0 (stale head
             -> path[1]) is then >300m so prog>300 nulled the
             projection (drop=0), and the v10.54 sweep cap
             (<=350m) refused to drop the passed point once it
             was >350m behind - behind line grew forever.
             Fix ONLY behind: a projection on the first segments
             (seg<=2, route start at the van, cannot be a stolen
             parallel return segment later in the route) is
             genuine however long seg0 grew, so keep it; the
             >300 anti-steal guard still applies beyond that. */
          if (pr && pr.prog > 300 && pr.seg > 2) pr = null; /* v10.48 stolen far segment: never truncate line away */
          var vanPr = pr; /* v10.55 line head stays AT van, kept */
          if (headFloor) {
            var prF = projectOnRoute(arr, headFloor);
            if (prF && prF.prog <= 300 && (!pr || prF.prog > pr.prog)) pr = prF;
          }
          /* v10.55 Jahid screenshot: blue line cut just ahead of
             van, gap van->line start. Cause: headFloor (trimmed
             route head, can sit ahead of van) replaced pr, and
             hpPos=pr.pt put line head at that ahead point.
             Fix ONLY this: headFloor may still decide how many
             passed points to drop (no behind line), but the
             drawn head point is always the VAN projection
             (or raw van pos), so line is attached to van with
             no gap ahead. Behind/lighten/hold logic unchanged. */
          if (pr) { drop = pr.seg; if (vanPr && vanPr.d < 60) hpPos = vanPr.pt; }
          /* v10.49 Jahid 2026-12-25 screenshot 93km/h: good first,
             then blue line behind van again. Even with prog fixed,
             a long segment can trip the >300 anti-steal guard
             (pr=null, drop=0) after the van passes path[1]; that
             passed point then stays behind the van and the line
             runs van -> behind point -> ahead. Sweep ONLY points
             the van has already passed along the route direction
             (same test as trimBehind); ahead line untouched,
             lighten caps unchanged. */
          /* v10.56 behind NEVER, like Google: sweep every
             consecutive point the van has passed, with NO
             distance cap (the <=350 cap was the deadlock
             above). A point is passed when it lies behind the
             van along the route direction at the van (plane
             test, curve-proof) or the old segment test. Plane
             direction only from a genuine near-van projection
             (prog<=300 or seg<=2), never a stolen far segment,
             so ahead line can never be swept. Ahead head
             (v10.55 hpPos=vanPr.pt), hold, lighten unchanged. */
          var _dirX = 0, _dirY = 0;
          if (prRaw && (prRaw.prog <= 300 || prRaw.seg <= 2) && arr[prRaw.seg + 1]) {
            var _da = arr[prRaw.seg], _db = arr[prRaw.seg + 1];
            _dirY = (_db.lat - _da.lat) * 111320;
            _dirX = (_db.lng - _da.lng) * 111320 * Math.cos(_da.lat * Math.PI / 180);
            var _dl = Math.hypot(_dirX, _dirY);
            if (_dl > 0) { _dirX /= _dl; _dirY /= _dl; } else { _dirX = 0; _dirY = 0; }
          }
          /* v11.09 Jahid: Jam line behind van comes and goes,
             stuck a while then clears (interchange/ramp shots).
             The sweep above only had a direction when the head
             projection was near (prog<=300 or seg<=2); after a
             reroute redraw / far projection _dir stayed 0 and the
             segment test breaks where the route curves back
             (ramp/loop), so passed points stayed behind the van
             until the projection caught up. Fix ONLY this: also
             sweep consecutive points behind the van along its
             own travel direction, but only while travel still
             points along the route ahead (never in reverse, so
             a U-turn/reverse can never eat the ahead line). */
          if (!_travAnchor) _travAnchor = { lat: headPos.lat, lng: headPos.lng };
          else {
            var _tdy = (headPos.lat - _travAnchor.lat) * 111320;
            var _tdx = (headPos.lng - _travAnchor.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180);
            var _tdl = Math.hypot(_tdx, _tdy);
            if (_tdl >= 8) {
              var _nx = _tdx / _tdl, _ny = _tdy / _tdl;
              if (_travX || _travY) { _nx = _travX * 0.5 + _nx * 0.5; _ny = _travY * 0.5 + _ny * 0.5;
                var _nl = Math.hypot(_nx, _ny); if (_nl > 0) { _nx /= _nl; _ny /= _nl; } }
              _travX = _nx; _travY = _ny;
              _travAnchor = { lat: headPos.lat, lng: headPos.lng };
            }
          }
          var _travOk = false;
          if (_travX || _travY) {
            var _far = null, _cumF = 0;
            for (var _fi = drop + 1; _fi < arr.length && _cumF < 800; _fi++) {
              var _fplane0 = (arr[_fi].lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180) * _travX +
                (arr[_fi].lat - headPos.lat) * 111320 * _travY;
              if (_fplane0 > 25) { _far = arr[_fi]; break; } /* first truly ahead point, past any behind cluster */
              if (_fi + 1 < arr.length) _cumF += Math.hypot((arr[_fi + 1].lng - arr[_fi].lng) * 111320 * Math.cos(arr[_fi].lat * Math.PI / 180),
                (arr[_fi + 1].lat - arr[_fi].lat) * 111320);
            }
            if (_far) {
              var _fdy2 = (_far.lat - headPos.lat) * 111320;
              var _fdx2 = (_far.lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180);
              var _fdl = Math.hypot(_fdx2, _fdy2);
              _travOk = _fdl > 20 && ((_fdx2 / _fdl) * _travX + (_fdy2 / _fdl) * _travY) > 0.3;
            }
          }
          while (drop + 2 < arr.length) {
            var _bp = arr[drop + 1], _bn = arr[drop + 2];
            var _bdy = (headPos.lat - _bp.lat) * 111320;
            var _bdx = (headPos.lng - _bp.lng) * 111320 * Math.cos(_bp.lat * Math.PI / 180);
            var _bey = (_bn.lat - _bp.lat) * 111320;
            var _bex = (_bn.lng - _bp.lng) * 111320 * Math.cos(_bp.lat * Math.PI / 180);
            var _behindPlane = (_dirX || _dirY) && ((_bp.lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180) * _dirX +
              (_bp.lat - headPos.lat) * 111320 * _dirY) < -2;
            var _behindTrav = _travOk && Math.hypot(_bdx, _bdy) < 500 &&
              ((_bp.lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180) * _travX +
              (_bp.lat - headPos.lat) * 111320 * _travY) < -3;
            if (Math.hypot(_bdx, _bdy) > 5 && (_behindPlane || _behindTrav || (_bdx * _bex + _bdy * _bey) > 0)) drop++;
            else break;
          }
        }
        /* v10.97 line behind van: if the first kept point still
           lies behind the van along route direction, drop it too
           (segment head hp replaces it, no behind spur). */
        try{ if(drop + 1 < arr.length){
          var _fp = arr[drop + 1];
          var _fplane = (_dirX || _dirY) ? ((_fp.lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180) * _dirX +
            (_fp.lat - headPos.lat) * 111320 * _dirY) : 0;
          var _fplaneT = (typeof _travOk !== 'undefined' && _travOk) ?
            ((_fp.lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180) * _travX +
            (_fp.lat - headPos.lat) * 111320 * _travY) : 0;
          if(_fplane < -2 || _fplaneT < -3) drop++;
        } }catch(e){}
        var hp = (maps.LatLng) ? new maps.LatLng(hpPos.lat, hpPos.lng) : hpPos;
        [casing, line].forEach(function (pl) {
          if (!pl) return;
          var path = pl.getPath();
          if (!path || !path.getLength()) return;
          var d = Math.min(drop, Math.max(0, path.getLength() - 2));
          for (var k = 0; k < d; k++) path.removeAt(0);
          if (headIn || d > 0) path.setAt(0, hp); else path.insertAt(0, hp);
        });
        headApplied = { lat: hpPos.lat, lng: hpPos.lng };
        headIn = true;
      } catch (e) {}
    }
    /* v10.27 erase trail behind van: drop route points the van
       has already passed (progress along route direction). */
    function trimBehind(pts, head) {
      var guard = 0;
      while (pts.length > 2 && guard++ < 1500) { /* v10.56 was 40: dense points behind after weak signal stayed behind van */
        var a = pts[1], b = pts[2];
        var dy = (head.lat - a.lat) * 111320, dx = (head.lng - a.lng) * 111320 * Math.cos(a.lat * Math.PI / 180);
        var ey = (b.lat - a.lat) * 111320, ex = (b.lng - a.lng) * 111320 * Math.cos(a.lat * Math.PI / 180);
        if (Math.hypot(dx, dy) > 5 && (dx * ex + dy * ey) > 0) pts.splice(1, 1); else break;
      }
      return pts;
    }
    var _headAt = 0, _headGuard = null, _headFlush = null;
    function setHead(pos) {
      if (!pos || !isFinite(pos.lat) || !isFinite(pos.lng)) return;
      /* v11.07 line BEHIND van (Jahid screenshots): v11.06 cap
         refreshed headPos on throttled frames, then the 2.5m
         guard measured only one glide frame of travel (~1-2m)
         and returned EVERY time = applyHead never ran while
         driving, line head stuck behind, growing. Guard now
         measures from the last APPLIED head, cap stays 10/s,
         and a flush timer lands the final head when van stops. */
      headPos = { lat: pos.lat, lng: pos.lng };
      var _nowH = Date.now();
      if (_nowH - _headAt < 100) {
        if (!_headFlush) _headFlush = setTimeout(function () {
          _headFlush = null; if (headPos) setHead(headPos);
        }, 110);
        return;
      }
      if (_headGuard) {
        var _dy = (pos.lat - _headGuard.lat) * 111320;
        var _dx = (pos.lng - _headGuard.lng) * 111320 * Math.cos(pos.lat * Math.PI / 180);
        if (Math.hypot(_dx, _dy) < 2.5) return; /* v11.01 jitter skip, from applied head */
      }
      _headAt = _nowH;
      _headGuard = { lat: pos.lat, lng: pos.lng };
      applyHead();
    }
    function clean(pts) {
      var out = [];
      (pts || []).forEach(function (q) {
        if (!q) return;
        var lat = Number(q.lat), lng = Number(q.lng);
        if (isFinite(lat) && isFinite(lng)) out.push({ lat: lat, lng: lng });
      });
      if (out.length > 2) { /* v10.24 no shake: drop jitter points */
        var sm = [out[0]];
        for (var si = 1; si < out.length - 1; si++) {
          var dy = (out[si].lat - sm[sm.length-1].lat) * 111320;
          var dx = (out[si].lng - sm[sm.length-1].lng) * 111320 * Math.cos(out[si].lat * Math.PI / 180);
          if (Math.hypot(dx, dy) >= 1.5) sm.push(out[si]); /* v10.40 keep road curve points: dropping = crooked line at zoom */
        }
        sm.push(out[out.length - 1]); out = sm;
      }
      if (out.length >= 3 && out.length <= 500) /* v10.48 lighten: chaikin doubles pts x2 */ { /* v10.41 smooth, not crooked: Chaikin corner-cut, capped 12m, stays on Google road line */
        for (var _it = 0; _it < 2; _it++) {
          var _sm = [out[0]];
          for (var _i = 0; _i + 1 < out.length; _i++) {
            var _a = out[_i], _b = out[_i + 1];
            var _dy = (_b.lat - _a.lat) * 111320;
            var _dx = (_b.lng - _a.lng) * 111320 * Math.cos(_a.lat * Math.PI / 180);
            var _seg = Math.hypot(_dx, _dy);
            if (_seg < 8) { _sm.push(_b); continue; }
            var _f = Math.min(0.25, 12 / _seg);
            _sm.push({ lat: _a.lat + (_b.lat - _a.lat) * _f, lng: _a.lng + (_b.lng - _a.lng) * _f });
            _sm.push({ lat: _b.lat - (_b.lat - _a.lat) * _f, lng: _b.lng - (_b.lng - _a.lng) * _f });
          }
          _sm.push(out[out.length - 1]);
          out = _sm;
        }
      }
      if (out.length > 1500) { /* v10.48 lighten: 1500 pts, street-zoom same */
        var step = Math.ceil(out.length / 1500), slim = [];
        for (var i = 0; i < out.length; i += step) slim.push(out[i]);
        if (slim[slim.length - 1] !== out[out.length - 1]) slim.push(out[out.length - 1]);
        out = slim;
      }
      return out;
    }
    var altLines = [], altLabels = [], altTrafficMins = null; /* ETA fix: Google traffic mins for pills */
    var lastAltSig = null, lastAltOpts = null, lastPreSig = ''; /* HEAT */
    function altSigOf(opts) { /* HEAT: sampled signature, cheap per message */
      var parts = [altTrafficMins ? altTrafficMins.join(',') : ''];
      ((opts && opts.alts) || []).forEach(function (a) {
        if (!a || !a.pts || !a.pts.length) { parts.push('x'); return; }
        var p = a.pts, s = a.min + '/' + p.length;
        var step = Math.max(1, Math.floor(p.length / 16));
        for (var i = 0; i < p.length; i += step)
          s += ';' + Number(p[i].lat).toFixed(5) + ',' + Number(p[i].lng).toFixed(5);
        var last = p[p.length - 1];
        s += ';' + Number(last.lat).toFixed(5) + ',' + Number(last.lng).toFixed(5);
        parts.push(s);
      });
      return parts.join('|');
    }
    function drawAlts(opts, force) { /* v25 grey alternates + minute pills, tap choose */
      var _asig = altSigOf(opts); lastAltOpts = opts;
      if (!force && _asig === lastAltSig) return; /* HEAT: signature BEFORE alt redraw */
      lastAltSig = _asig;
      altLines.forEach(function (l) { try { l.setMap(null); } catch (e) {} });
      altLabels.forEach(function (l) { try { l.setMap(null); } catch (e) {} });
      altLines = []; altLabels = [];
      (opts.alts || []).forEach(function (a, ai) {
        if (!a || !a.pts || a.pts.length < 2) return;
        var pl = new maps.Polyline({ path: a.pts, map: gmap, clickable: true, geodesic: true,
          zIndex: 890, strokeColor: '#7a7a7a', strokeWeight: 7, strokeOpacity: 0.85 });
        pl.addListener('click', function () { if (opts.onAlt) opts.onAlt(ai); });
        altLines.push(pl);
        var mid = a.pts[Math.floor(a.pts.length * 0.55)];
        var lab = new maps.Marker({ map: gmap, position: mid, clickable: true, zIndex: 960,
          icon: { path: maps.SymbolPath.CIRCLE, scale: 0 },
          label: { text: ' ' + ((altTrafficMins && altTrafficMins[ai] > 0) ? altTrafficMins[ai] + ' min' : '~' + a.min + ' min') + ' ', color: '#333333', fontSize: '15px', fontWeight: '800',
                   className: 'hk-alt-pill' } });
        lab.addListener('click', function () { if (opts.onAlt) opts.onAlt(ai); });
        altLabels.push(lab);
      });
    }
    function update(route, stops, opts) {
      opts = opts || {};
      /* HEAT: per-message churn gate. Identical route+stops+alts
         (sampled signature) = move head only, no clean/project/
         alt redraw. Any real change misses the signature and the
         full path below runs unchanged. */
      if (route && route.length > 1 && !opts.clear && line) {
        var _ps = route.length + '|' + JSON.stringify(stops || []) + '|' +
          (opts.fallback ? 1 : 0) + (opts.rerouting ? 1 : 0) + (opts.color || '') +
          '|' + altSigOf(opts);
        var _step = Math.max(1, Math.floor(route.length / 24));
        for (var _pi = 0; _pi < route.length; _pi += _step)
          _ps += ';' + Number(route[_pi].lat).toFixed(5) + ',' + Number(route[_pi].lng).toFixed(5);
        var _pl = route[route.length - 1];
        _ps += ';' + Number(_pl.lat).toFixed(5) + ',' + Number(_pl.lng).toFixed(5);
        if (_ps === lastPreSig) { lastAltOpts = opts; applyHead(); return; } /* HEAT */
        lastPreSig = _ps;
      } else if (!route || route.length <= 1 || opts.clear) lastPreSig = '';
      if (opts.clear) drawAlts({ alts: [] }, true); else drawAlts(opts); /* HEAT */
      var pts = clean(route);
      /* v10.54 Jahid 2026-12-25: Jam line vanished on weak
         signal / GPS jump, Google line never does. Cause: every
         700ms tick with an empty/short route (replan _awaitRoad,
         opposite-road clear, mirror empty, GPS not real) called
         update([]) and the drawer setMap(null) erased the line
         until a new route landed. Fix ONLY this: an empty route
         is NOT an erase while a destination is still active
         (undone stop) - hold the last drawn line like Google
         during reroute; with no stop info hold 45s for weak
         signal. Erase only on explicit opts.clear (reached /
         delivery ended / customer clearRoute) or all stops done. */
      if (pts.length <= 1 && !opts.clear && line && lastPts && lastPts.length > 1) {
        var _activeStop = (stops || []).some(function (q) { return q && !q.done; });
        var _allDone = !!(stops && stops.length && !_activeStop);
        if (!_allDone) {
          if (!emptySince) emptySince = Date.now();
          if ((_activeStop && !opts.rerouting) || Date.now() - emptySince < (opts.rerouting ? 6000 : 45000)) { /* v25 behind line must not hold forever during reroute */
            line.setMap(gmap); if (casing) casing.setMap(gmap);
            applyHead(); return; /* last line stays, head still glued */
          }
        }
      }
      if (pts.length > 1) { emptySince = 0; lastFallback = !!opts.fallback; }
      /* v10.28: route[0] is raw GPS; smoothed head replaces it.
         Keeping both drew a spur/trail behind the van and the
         changing raw point forced a full path redraw every tick. */
      if (headPos && pts.length > 1) {
        var _hdy = (pts[0].lat - headPos.lat) * 111320;
        var _hdx = (pts[0].lng - headPos.lng) * 111320 * Math.cos(headPos.lat * Math.PI / 180);
        if (Math.hypot(_hdx, _hdy) < 80) pts.shift();
        pts = trimBehind([headPos].concat(pts), headPos).slice(1);
      }
      if (headPos && pts.length === 1) pts = [headPos, pts[0]]; /* v10.32 never no line */
      /* v10.38 start line exactly on road at van progress:
         projection replaces raw-GPS spur, behind points gone */
      if (headPos && pts.length > 1) {
        var _pr = projectOnRoute(pts, headPos);
        if (_pr && (_pr.prog <= 300 || _pr.seg <= 2) && pts.length - (_pr.seg + 1) >= 1) pts = [(_pr.d < 60 ? _pr.pt : headPos)].concat(pts.slice(_pr.seg + 1)); /* v10.39 no behind line; v10.56 seg<=2 genuine after GPS jump, behind pts dropped; far stolen segment still guarded */
      }
      /* v10.33 line stuck/shake: every 700ms tick trimBehind
         shortened pts, sig changed, whole polyline was redrawn
         (setOptions) = flicker/shake, and on road change the
         redraw fought the new route. If new pts are just the
         trimmed suffix of the drawn line (same road ahead) and
         stops unchanged, keep the drawn line, move only head. */
      if (pts.length > 1) headFloor = { lat: pts[0].lat, lng: pts[0].lng }; /* v10.45 trimmed-at-van head */
      var stopsSig = JSON.stringify([stops || [], !!opts.fallback, opts.color || '']);
      /* v10.36 line shake: clean() resamples points from a
         shifting start every 700ms tick, so the strict 2m
         suffix match failed and the WHOLE polyline redrew
         (setOptions) every tick = blue line shaking. Same
         road ahead (sampled points near drawn line, same
         end) = keep drawn line, move only the head. */
      if (line && lastPts && pts.length > 1 && stopsSig === lastStopsSig) {
        var _endD = hkDistToRouteM(pts[pts.length - 1], [lastPts[lastPts.length - 1]]);
        if (_endD < 30) {
          var _same = true, _step = Math.max(1, Math.floor(pts.length / 24));
          for (var _ci = 0; _ci < pts.length; _ci += _step) {
            if (hkDistToRouteM(pts[_ci], lastPts, 6) > 6) { _same = false; break; } /* v10.38 was 18m: old line kept beside green line */
          }
          if (_same && hkDistToRouteM(pts[pts.length - 1], lastPts, 6) > 6) _same = false;
          if (_same) { /* v10.43 reversed new line must not keep old behind line */
            var _dir = function (q) {
              for (var _di = 1; _di < q.length; _di++) {
                var _dy2 = (q[_di].lat - q[0].lat) * 111320;
                var _dx2 = (q[_di].lng - q[0].lng) * 111320 * Math.cos(q[0].lat * Math.PI / 180);
                var _l3 = Math.hypot(_dx2, _dy2);
                if (_l3 > 30) return [_dx2 / _l3, _dy2 / _l3];
              }
              return null;
            };
            var _dn = _dir(pts), _do = _dir(lastPts);
            if (_dn && _do && (_dn[0] * _do[0] + _dn[1] * _do[1]) < 0.5) _same = false;
          }
          if (_same) { applyHead(); return; } /* lastPts stays: drawn line untouched */
        }
      }
      var sig = JSON.stringify([pts, stops || [], !!opts.fallback, opts.color || '']);
      if (sig === lastSig) { applyHead(); return; }
      lastSig = sig; lastPts = pts; lastStopsSig = stopsSig; headIn = false; headApplied = null; /* v10.46 */
      var color = opts.color || '#0a4fc4'; /* v10.39 darker blue, clearer (Jahid) */
      if (pts.length > 1) {
        /* v10.37 Jahid: red/yellow jam must sit ON TOP of the
           blue delivery line. Google TrafficLayer has no zIndex
           and always renders BELOW polylines, and the old white
           casing (weight 8, opacity .55) + solid blue (opacity 1)
           hid the jam colour on the route road completely. So the
           line is now translucent: pale blue underlay + half-
           opacity solid blue + solid blue dashes with gaps. Jam
           red/yellow shows through the solid part and full-strength
           in the dash gaps, on top of the blue; blue route still
           clearly readable on clear roads. */
        var casingOpts = { path: pts, map: gmap, clickable: false, geodesic: true, /* v10.40 smooth on Google road line */
          zIndex: 899, strokeColor: color,
          strokeWeight: 10, strokeOpacity: 0.30 }; /* v10.39 darker underlay, jam still shows through */
        if (!casing) casing = new maps.Polyline(casingOpts);
        else casing.setOptions(casingOpts);
        casing.setMap(gmap);
        var lineOpts = {
          path: pts, map: gmap, clickable: false, zIndex: 900, geodesic: true, /* v10.40 smooth, no crooked/shake */
          strokeColor: color, strokeWeight: 6, /* v10.37 wider + translucent: jam colour on top */
          strokeOpacity: opts.fallback ? 0.55 : 0.78 /* v10.39 darker/clearer blue; red/yellow jam still shows through on top */
        };
        if (!line) line = new maps.Polyline(lineOpts);
        else line.setOptions(lineOpts);
        line.setMap(gmap);
        applyHead(); /* v10.32 head glued AFTER both lines exist */
      } else { if (line) line.setMap(null); if (casing) casing.setMap(null); lastPts = null; lastSig = ''; headFloor = null; emptySince = 0; lastFallback = false; } /* v10.54 explicit clear only */
      var list = (stops || []).filter(function (q) {
        return q && isFinite(Number(q.lat)) && isFinite(Number(q.lng));
      });
      list.forEach(function (q, i) {
        var pos = { lat: Number(q.lat), lng: Number(q.lng) };
        var mk = stopMarkers[i];
        var icon = {
          path: (maps.SymbolPath && maps.SymbolPath.CIRCLE) || 0,
          scale: 13, fillColor: q.done ? '#9ca3af' : color, fillOpacity: 1,
          strokeColor: '#ffffff', strokeWeight: 2.5
        };
        var label = { text: String(q.n != null ? q.n : i + 1),
          color: '#ffffff', fontSize: '13px', fontWeight: '800' };
        if (!mk) {
          mk = new maps.Marker({ map: gmap, position: pos, clickable: false,
            zIndex: 950, icon: icon, label: label,
            title: q.name || ('Delivery ' + label.text) });
          mk.__hkSig = pos.lat.toFixed(5) + ',' + pos.lng.toFixed(5) + '|' + label.text + '|' + icon.fillColor + '|' + (q.name || '');
          stopMarkers[i] = mk;
        } else {
          /* v10.36: rewriting marker every 700ms tick flickered
             the line area; only touch it when it really changed */
          var _msig = pos.lat.toFixed(5) + ',' + pos.lng.toFixed(5) + '|' + label.text + '|' + icon.fillColor + '|' + (q.name || '');
          if (mk.__hkSig !== _msig) {
            mk.__hkSig = _msig;
            mk.setPosition(pos); mk.setIcon(icon); mk.setLabel(label); mk.setMap(gmap);
            if (mk.setTitle) mk.setTitle(q.name || ('Delivery ' + label.text));
          }
        }
      });
      for (var j = list.length; j < stopMarkers.length; j++) {
        if (stopMarkers[j]) stopMarkers[j].setMap(null);
      }
      stopMarkers.length = list.length;
    }
    return { update: update, setHead: setHead,
      setAltTrafficMins: function (mins) { /* HEAT: redraw pills only when mins really change */
        var next = (mins && mins.length) ? mins.slice() : null;
        if ((next ? next.join(',') : '') === (altTrafficMins ? altTrafficMins.join(',') : '')) return;
        altTrafficMins = next;
        if (lastAltOpts && lastAltOpts.alts && lastAltOpts.alts.length) drawAlts(lastAltOpts);
      },
      routePts: function () { /* active drawn route geometry for display snap only */
        return (!lastFallback && line && lastPts && lastPts.length > 1) ? lastPts : null; },
      count: function () { return stopMarkers.length; },
      hasLine: function () { return !!(line && line.getMap && line.getMap() && lastPts && lastPts.length > 1); } /* v10.93 line object survives setMap(null): old !!line blocked need-route forever */ };
  }



  /* Display-only van snap (parked van off the blue line in Jam):
     raw GPS stays the truth for reroute/off-route/ETA/search;
     ONLY the van marker + camera/follower target use this.
     Within 60m of the active route polyline the display pos is
     the nearest point ON the route and dead-reckons ALONG the
     polyline (arc length, segment direction, current speed)
     between fixes like Google Maps - never straight-line GPS
     lerp across a curve. A new fix re-projects and the along-
     track error eases out over ~400ms (rate-capped, no teleport
     unless >60m off route / confirmed big jump). Parked: the
     snapped point anchors, GPS jitter does not drift the van.
     No timers/loops: posAt() is driven by the follower tick. */
  function makeVanSnap() {
    var pts = null, cum = null, total = 0, active = false, anchor = null;
    var sDisp = 0, sFix = 0, prevSFix = null, dir = 1, speedMs = 0;
    var lastFixT = 0, lastPosT = 0, lastRaw = null, lastRawT = 0, pending = null;
    var corr = { lat: 0, lng: 0 }, dispPos = null, dispHeading = null;
    var useGpsHeading = false, gpsHeading = null, lastEffKmh = 0, anchorMoveN = 0;
    function distM(a, b) {
      var dy = (a.lat - b.lat) * 111320;
      var dx = (a.lng - b.lng) * 111320 * Math.cos(a.lat * Math.PI / 180);
      return Math.hypot(dx, dy);
    }
    function setPts(p) {
      pts = p; cum = [0]; total = 0;
      for (var i = 0; i + 1 < pts.length; i++) { total += distM(pts[i], pts[i + 1]); cum.push(total); }
    }
    function pointAt(s) {
      s = Math.max(0, Math.min(total, s));
      var lo = 0, hi = cum.length - 1;
      while (lo < hi - 1) { var mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
      var a = pts[lo], b = pts[Math.min(lo + 1, pts.length - 1)];
      var segLen = cum[Math.min(lo + 1, cum.length - 1)] - cum[lo];
      var t = segLen > 0 ? (s - cum[lo]) / segLen : 0;
      return { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t, seg: lo };
    }
    function headingAt(s) {
      /* v10.98 chord behind12->ahead30: stable tangent, slight
         turn anticipation; 25m-ahead-only swung on dense points */
      var a, b;
      if (dir >= 0) { a = pointAt(Math.max(0, s - 15)); b = pointAt(Math.min(total, s + 18)); } /* v10.99 nose on road, no early turn */
      else { a = pointAt(Math.min(total, s + 15)); b = pointAt(Math.max(0, s - 18)); }
      if (distM(a, b) < 0.5) return dispHeading;
      return normalizeHeading(Math.atan2((b.lng - a.lng) * Math.cos(a.lat * Math.PI / 180), b.lat - a.lat) * 180 / Math.PI);
    }
    function project(p, expectedS, heading, effKmh) {
      var best = null, kx = 111320 * Math.cos(p.lat * Math.PI / 180);
      for (var i = 0; i + 1 < pts.length; i++) {
        var a = pts[i], b = pts[i + 1];
        var ax = (a.lng - p.lng) * kx, ay = (a.lat - p.lat) * 111320;
        var ex = (b.lng - a.lng) * kx, ey = (b.lat - a.lat) * 111320;
        var len2 = ex * ex + ey * ey;
        var t = len2 ? Math.max(0, Math.min(1, -(ax * ex + ay * ey) / len2)) : 0;
        var d = Math.hypot(ax + ex * t, ay + ey * t);
        var s = cum[i] + Math.sqrt(len2) * t;
        /* continuity: a parallel return leg later in the route
           must not steal the van from the leg it is travelling */
        var score = d + (expectedS != null ? Math.min(80, Math.abs(s - expectedS) * 0.03) : s * 0.005);
        if (expectedS == null && heading != null && isFinite(Number(heading)) && effKmh > 8 && len2 > 0) {
          var segH = Math.atan2(ex, ey) * 180 / Math.PI;
          var dh = Math.abs(((segH - Number(heading) + 540) % 360) - 180);
          score += 25 * (1 - Math.cos(dh * Math.PI / 180)) / 2;
        }
        if (!best || score < best.score) best = { d: d, score: score, s: s, seg: i,
          pt: { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t },
          segHeading: len2 ? normalizeHeading(Math.atan2(ex, ey) * 180 / Math.PI) : null };
      }
      return best;
    }
    function reset() {
      active = false; anchor = null; pending = null; dispPos = null;
      pts = null; cum = null; total = 0; corr = { lat: 0, lng: 0 };
      prevSFix = null; anchorMoveN = 0; useGpsHeading = false;
    }
    function advance(now) {
      if (!active || !pts) return null;
      var dt = (now - lastPosT) / 1000;
      if (!(dt > 0)) dt = 0; if (dt > 2) dt = 2; /* pause: never leap */
      lastPosT = now;
      var decay = Math.exp(-dt / 0.4);
      corr.lat *= decay; corr.lng *= decay;
      if (anchor) {
        dispPos = { lat: anchor.pos.lat + corr.lat, lng: anchor.pos.lng + corr.lng };
        return { pos: dispPos, heading: dispHeading, vel: { lat: 0, lng: 0 } };
      }
      /* substep <=100ms: one big step with end-of-interval error
         overshoots the dead-reckoned target and oscillates */
      var steps = Math.max(1, Math.ceil(dt / 0.1)), h = dt / steps, rate = 0;
      for (var si = 0; si < steps; si++) {
        var ageRaw = Math.max(0, (now - (steps - si - 1) * h * 1000 - lastFixT) / 1000);
        var effAge = ageRaw <= 1.2 ? ageRaw : 1.2 + 0.6 * (1 - Math.exp(-(ageRaw - 1.2) / 0.6));
        var speedFactor = ageRaw <= 1.2 ? 1 : Math.exp(-(ageRaw - 1.2) / 0.6);
        /* v11.06 Jahid: van ran far ahead of live location, re-entry
           correct then drifted ahead again. Prediction horizon was
           effAge(up to 4.6s)+1.2s lead at full speed, and no-reverse
           rate floor kept the overshoot. Cap horizon ~1.8s+0.3 lead,
           hard-clamp display arc to fix + speed*2s (max +60m). */
        var targetS = Math.max(0, Math.min(total, sFix + dir * speedMs * (effAge + 0.3)));
        var _aheadCap = sFix + dir * Math.min(60, speedMs * 2 + 10);
        if (dir >= 0) targetS = Math.min(targetS, _aheadCap); else targetS = Math.max(targetS, _aheadCap);
        var err = targetS - sDisp;
        var maxCorr = Math.max(2.5, Math.min(6, speedMs * 0.35 + 1.5)); /* v10.99 cap 1.8 = van crawled slow after turn/reroute, real speed never reached */
        rate = dir * speedMs * speedFactor +
          Math.max(-maxCorr, Math.min(maxCorr, err / 0.9)); /* v10.99 */
        /* v11.06 far ahead of target: van waits (rate->0) for real
           GPS to catch up instead of holding overshoot; small err
           keeps old no-visible-reverse floor. */
        if (dir >= 0) rate = Math.max(rate, err < -25 ? 0 : -2.5);
        else rate = Math.min(rate, err > 25 ? 0 : 2.5);
        sDisp = Math.max(0, Math.min(total, sDisp + rate * h));
      }
      if ((sDisp <= 0 && rate < 0) || (sDisp >= total && rate > 0)) rate = 0;
      var rp = pointAt(sDisp);
      dispPos = { lat: rp.lat + corr.lat, lng: rp.lng + corr.lng };
      if (!useGpsHeading) { var hh = headingAt(sDisp); if (hh != null) dispHeading = hh; }
      else if (gpsHeading != null) dispHeading = gpsHeading;
      var a = pts[rp.seg], b = pts[Math.min(rp.seg + 1, pts.length - 1)];
      var ex = (b.lng - a.lng) * 111320 * Math.cos(a.lat * Math.PI / 180);
      var ey = (b.lat - a.lat) * 111320, el = Math.hypot(ex, ey);
      var vel = el > 0 ? { lat: (ey / el) * rate / 111320,
        lng: (ex / el) * rate / (111320 * Math.max(0.2, Math.cos(a.lat * Math.PI / 180))) }
        : { lat: 0, lng: 0 };
      return { pos: dispPos, heading: dispHeading, vel: vel };
    }
    function out() {
      return dispPos ? { lat: dispPos.lat, lng: dispPos.lng, heading: dispHeading,
        snapped: true, parked: !!anchor } : null;
    }
    return {
      fix: function (raw, heading, speedKmh, routePts, now) {
        now = now || Date.now();
        if (!raw || !isFinite(raw.lat) || !isFinite(raw.lng) ||
            !routePts || routePts.length < 2) { reset(); lastRaw = null; return null; }
        var rawC = { lat: Number(raw.lat), lng: Number(raw.lng) };
        var dtRaw = lastRawT ? (now - lastRawT) / 1000 : 0;
        var rawJump = lastRaw ? distM(rawC, lastRaw) : 0;
        if (heading != null && isFinite(Number(heading))) gpsHeading = normalizeHeading(heading);
        /* single teleport fix must not drag the van along the
           route: hold display snap until a second fix confirms */
        if (pending) {
          if (distM(rawC, pending) <= 80) pending = null;
          else { pending = rawC; lastRaw = rawC; lastRawT = now; return null; }
        } else if (active && lastRaw && rawJump > 180 && dtRaw > 0 && dtRaw < 4) {
          pending = rawC; active = false; anchor = null; dispPos = null;
          lastRaw = rawC; lastRawT = now; return null;
        }
        if (active && !anchor) advance(now); /* settle sDisp at now, old geometry */
        var geomChanged = routePts !== pts;
        if (geomChanged) setPts(routePts);
        var givenKmh = (speedKmh != null && isFinite(Number(speedKmh))) ?
          Math.max(0, Math.min(160, Number(speedKmh))) : null;
        var predictedS = (active && !geomChanged) ?
          sDisp + dir * speedMs * Math.min(Math.max(0, (now - lastFixT) / 1000), 3) : null;
        var pr = project(rawC, predictedS, gpsHeading, givenKmh != null ? givenKmh : lastEffKmh);
        if (!pr || pr.d > 60) { /* off route: true GPS display */
          reset(); lastRaw = rawC; lastRawT = now; return null;
        }
        var effKmh;
        var _moveKmh = (dtRaw >= 1.0 && lastRaw) ? Math.min(160, rawJump / dtRaw * 3.6) : null; /* v11.06 burst fixes inflated speed -> prediction overshoot */
        if (givenKmh != null) effKmh = givenKmh;
        else if (prevSFix != null && dtRaw >= 0.4 && !geomChanged)
          effKmh = Math.min(160, Math.abs(pr.s - prevSFix) / dtRaw * 3.6);
        else effKmh = lastEffKmh;
        /* v10.94 speed pill lags/reads 0 while driving (screenshots):
           real movement wins, else anchor froze van then jump = stop-go */
        if (_moveKmh != null && _moveKmh > effKmh)
          effKmh = (givenKmh != null && givenKmh > 3) ? Math.min(_moveKmh, givenKmh * 1.6 + 20) : _moveKmh; /* v11.06 */
        lastEffKmh = effKmh;
        if (active && !geomChanged && predictedS != null &&
            Math.abs(pr.s - predictedS) > 150 && rawJump > 100 && dtRaw > 0 && dtRaw < 4) {
          pending = rawC; active = false; anchor = null; dispPos = null;
          lastRaw = rawC; lastRawT = now; return null;
        }
        if (anchor) {
          var fromAnchor = distM(rawC, anchor.raw);
          anchorMoveN = effKmh >= 3 ? anchorMoveN + 1 : 0;
          var release = effKmh > 8 || fromAnchor >= 8 || /* v10.94 */ /* v10.86 parent speed may lag 0: real movement releases */
            (effKmh >= 3 && fromAnchor >= 15) || anchorMoveN >= 2;
          if (!release) { /* parked jitter <15m (or slow drift): hold */
            prevSFix = pr.s; lastRaw = rawC; lastRawT = now; lastFixT = now; lastPosT = now;
            dispPos = { lat: anchor.pos.lat, lng: anchor.pos.lng };
            return out();
          }
          anchor = null; anchorMoveN = 0; /* sDisp stays at anchor: ease from there */
        }
        if (!active) {
          active = true; sDisp = pr.s; corr = { lat: 0, lng: 0 };
        } else if (geomChanged && dispPos) {
          var prD = project(dispPos, pr.s, null, 0);
          if (prD && prD.d <= 60) {
            sDisp = prD.s;
            var rp0 = pointAt(sDisp);
            corr = { lat: dispPos.lat - rp0.lat, lng: dispPos.lng - rp0.lng };
          } else { sDisp = pr.s; var rp1 = pointAt(sDisp); corr = { lat: dispPos.lat - rp1.lat, lng: dispPos.lng - rp1.lng }; } /* v10.95 ease to new geometry, no van jump */
        }
        /* v10.96 GPS noise filter: raw fix jumps +-15m each second
           and shook the van; measurement eases 40% toward each fix
           from its dead-reckoned prediction instead of teleporting */
        if (active && !geomChanged && dtRaw >= 0.4 && dtRaw <= 4 && speedMs > 1) {
          var _predS = sFix + dir * speedMs * dtRaw;
          sFix = _predS + 0.55 * (pr.s - _predS); /* v10.99 0.4 lagged van behind real place */
        } else sFix = pr.s;
        prevSFix = pr.s;
        var dhSeg = (pr.segHeading != null && gpsHeading != null) ?
          Math.abs(((pr.segHeading - gpsHeading + 540) % 360) - 180) : 0;
        useGpsHeading = dhSeg > 120 && effKmh > 3; /* travelling against route */
        dir = (dhSeg > 120 && effKmh > 8) ? -1 : 1;
        speedMs = Math.min(55, effKmh / 3.6);
        lastFixT = now; lastPosT = now; lastRaw = rawC; lastRawT = now;
        if (effKmh < 3 && rawJump < 3) { /* v10.94 parked only if truly still: anchor, no drift */
          sDisp = sFix; speedMs = 0;
          var ap = pointAt(sDisp);
          anchor = { pos: { lat: ap.lat, lng: ap.lng }, raw: rawC };
          anchorMoveN = 0;
          dispHeading = useGpsHeading ? gpsHeading : headingAt(sDisp);
          dispPos = { lat: ap.lat + corr.lat, lng: ap.lng + corr.lng };
          return out();
        }
        dispHeading = useGpsHeading ? gpsHeading : headingAt(sDisp);
        var rp = pointAt(sDisp);
        dispPos = { lat: rp.lat + corr.lat, lng: rp.lng + corr.lng };
        return out();
      },
      posAt: function (now) { return advance(now || Date.now()); },
      current: function () { return active ? out() : null; },
      reset: reset
    };
  }

  /* Smooth follow engine (v7.1): GPS fixes arrive ~700ms apart in
     jumps; the van and the camera must glide together or the van
     drives off a still map. Velocity from the last fixes predicts
     the position between fixes (capped 1.4s, so lost GPS stops the
     van instead of running away), an exponential glide smooths it,
     and ONE smoothed position drives both van (exact) and camera
     (short lag) — map moves behind, van stays centred, no pulsing
     jump-stop-jump. */
  function makeFollower(onFrame) {
    var cur = null, target = null, vel = { lat: 0, lng: 0 }, curVel = { lat: 0, lng: 0 }; /* v10.35 van's own continuous velocity */
    var curH = 0, targetH = 0, lastFixT = 0, lastDistinctT = 0, timer = null, lastT = 0, active = false; /* v10.34 */
    var parkedSince = 0, lastSpeedKmh = null; /* HEAT */
    var snapFn = null; /* display snap: pred/vel/heading along route */
    var snapOwnsHeading = false; /* v10.96 one heading writer */
    function distM(a, b) {
      var dy = (a.lat - b.lat) * 111320;
      var dx = (a.lng - b.lng) * 111320 * Math.cos(a.lat * Math.PI / 180);
      return Math.hypot(dx, dy);
    }
    function kick() { /* v10.88 vsync rAF frame-skip: same fps caps
         (moving 20/parked 6/thermal less) but frames land ON
         vsync = Google-smooth, no timer judder; rAF auto-pauses
         hidden. Timer wakeups gone. */
      if (!active || timer || hkHeatOff()) return;
      var frames = Math.max(1, Math.round(hkGlideMs() / 16.7)), n = 0;
      var raf = function () {
        if (++n < frames) { timer = requestAnimationFrame(raf); return; }
        timer = null; step();
      };
      timer = requestAnimationFrame(raf);
    }
    function step() {
      timer = null;
      if (!active || !cur || !target || hkHeatOff()) { lastT = 0; return; } /* HEAT paused/hidden/manual-off */
      var now = Date.now();
      var dt = lastT ? Math.min(250, Math.max(1, now - lastT)) : 100; lastT = now;
      var ageRaw = Math.max((Date.now() - lastFixT) / 1000, 0);
      var age = ageRaw <= 1.2 ? ageRaw : 1.2 + 0.6 * (1 - Math.exp(-(ageRaw - 1.2) / 0.6)); /* v11.06 prediction cap: van must not run ahead of live fix */
      var dAge = ageRaw <= 1.2 ? 1 : Math.exp(-(ageRaw - 1.2) / 0.6);
      var snap = null;
      try { snap = snapFn ? snapFn(now) : null; } catch (e) {}
      var pred = (snap && snap.pos) ? snap.pos :
        { lat: target.lat + vel.lat * (age + 0.1), lng: target.lng + vel.lng * (age + 0.1) }; /* v11.06 lead cut */
      var velEffLat = (snap && snap.vel) ? snap.vel.lat : vel.lat * dAge;
      var velEffLng = (snap && snap.vel) ? snap.vel.lng : vel.lng * dAge;
      snapOwnsHeading = !!(snap && snap.pos);
      if (snap && snap.heading != null && isFinite(Number(snap.heading)))
        targetH = normalizeHeading(snap.heading);
      if (distM(cur, pred) > 500) { cur = pred; curVel = { lat: vel.lat, lng: vel.lng }; } /* teleport / big jump: snap, no long swoop */
      /* v10.35 Jahid: still slight stick/slow <1s. Old exponential
         glide set van speed = (pred-cur)/450ms, so every GPS fix
         (pred jumps a few m) changed van speed instantly = stick,
         then surge. Critically-damped spring (tau 750ms) with
         velocity feed-forward: van velocity itself is continuous,
         a fix can only bend it gradually. Same pos drives camera. */
      var tau = (snap && snap.pos) ? 240 : 520, /* v10.99 snap already dead-reckons smooth; tau520 on top = double lag, van slow vs real 50km/h. No-snap keeps 520 anti-shake */ /* v10.94 snap posAt already smooth: light spring only, no triple lag */ steps /* v10.38 van a bit faster, critically damped smooth */ /* v10.37 Jahid: van too slow; spring quicker to real speed, still critically damped = smooth, no stick/surge */ = Math.max(1, Math.ceil(dt / 16.7)), h = dt / steps;
      for (var i = 0; i < steps; i++) {
        var aLat = (pred.lat - cur.lat) * 1000000 / (tau * tau) + 2 * (velEffLat - curVel.lat) * 1000 / tau;
        var aLng = (pred.lng - cur.lng) * 1000000 / (tau * tau) + 2 * (velEffLng - curVel.lng) * 1000 / tau;
        curVel.lat += aLat * h / 1000; curVel.lng += aLng * h / 1000;
        var vMs = Math.hypot(curVel.lat * 111320, curVel.lng * 111320 * Math.cos(cur.lat * Math.PI / 180));
        if (vMs > 55) { var sc = 55 / vMs; curVel.lat *= sc; curVel.lng *= sc; } /* catch-up cap, no swoop */
        cur.lat += curVel.lat * h / 1000; cur.lng += curVel.lng * h / 1000;
      }
      var dh = ((targetH - curH + 540) % 360) - 180;
      var _hs = dh * (1 - Math.exp(-dt / 300)); /* v10.98 tau300: snap road heading is clean, tau650 lagged nose off road on curves */
      var _hcap = 75 * dt / 1000; if (_hs > _hcap) _hs = _hcap; else if (_hs < -_hcap) _hs = -_hcap;
      if (Math.abs(dh) < 0.8) _hs = 0; /* v10.98 deadband */
      curH = normalizeHeading(curH + _hs);
      onFrame({ lat: cur.lat, lng: cur.lng }, curH);
      /* HEAT: stop when converged + parked (speed<1 km/h, dist<0.5m)
         for >3s. Parked duplicate fixes no longer keep this alive
         (fix() below does not kick when converged); a distinct fix
         or recenter restarts it. Moving (vel>=1m/s) keeps rolling
         through GPS gaps up to 6s, as before. */
      var _velMs = Math.hypot(curVel.lat * 111320, curVel.lng * 111320 * Math.cos(cur.lat * Math.PI / 180));
      if (_velMs >= 1.4) HK_MOVING_UNTIL = now + 4000; /* v10.83 vel-based moving */
      var _speedEff = lastSpeedKmh != null ? lastSpeedKmh : _velMs * 3.6;
      var _distPred = distM(cur, pred);
      if (_speedEff < 1 && _distPred < 0.5 && Math.abs(dh) <= 0.5) {
        if (!parkedSince) parkedSince = now;
        if (now - parkedSince > 3000 || now - (lastDistinctT || lastFixT) > 3000) {
          cur = { lat: pred.lat, lng: pred.lng };
          vel = { lat: 0, lng: 0 }; curVel = { lat: 0, lng: 0 };
          parkedSince = 0; lastT = 0; return; /* HEAT: fully stopped */
        }
      } else parkedSince = 0;
      if ((_velMs >= 1 && ageRaw < 6) || _distPred > 0.3 || Math.abs(dh) > 0.5 || parkedSince) kick();
      else lastT = 0;
    }
    return {
      fix: function (p, heading, speedKmh, fixTs) { /* v10.94 fixTs: prediction age from real fix time */
        if (!p || !isFinite(p.lat) || !isFinite(p.lng)) return;
        if (speedKmh != null && isFinite(Number(speedKmh))) lastSpeedKmh = Number(speedKmh); /* HEAT */
        if (target && lastFixT) { var _mdt = (Date.now() - lastFixT) / 1000;
          if (_mdt > 0.2 && _mdt < 8) { var _mk = distM(p, target) / _mdt * 3.6;
            if (_mk > (lastSpeedKmh || 0) && _mk < 160) lastSpeedKmh = _mk; } } /* v10.94 movement speed truth */
        speedKmh = lastSpeedKmh;
        hkNoteMoving(speedKmh); if(target&&lastFixT){var _dtm=(Date.now()-lastFixT)/1000; if(_dtm>0.2&&_dtm<8) hkNoteMoving(distM(p,target)/_dtm*3.6);} /* v10.85 chip 0 holeo movement=moving */
        var now = Date.now();
        if (!cur) { cur = { lat: p.lat, lng: p.lng }; curH = targetH = normalizeHeading(heading || 0); }
        else if (target && lastFixT && distM(p, target) < 0.5) {
          /* v10.34 Jahid: van stopped 1-2s then moved. Parent sends
             same coords every 700ms between real GPS fixes; treating
             each duplicate as a stop (vel*=0.4 + clock reset) froze
             the van, next real fix surged it. Stale duplicate while
             moving: keep velocity + prediction clock, van rolls on.
             Duplicate >=4s or speed <3km/h = real stop, fall through. */
          var _velMs = Math.hypot(vel.lat * 111320, vel.lng * 111320 * Math.cos(p.lat * Math.PI / 180));
          var _slow = speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) < 3;
          if (_velMs > 1.5 && !_slow && now - (lastDistinctT || lastFixT) < 4000) {
            if (heading != null && isFinite(Number(heading)) && !snapOwnsHeading) targetH = normalizeHeading(heading); /* v10.96 */
            kick(); return;
          }
          vel.lat *= 0.4; vel.lng *= 0.4; /* real stop: ease to the fix */
          target = { lat: p.lat, lng: p.lng }; lastFixT = now;
          /* HEAT: parked duplicate must not resurrect a stopped
             follower every tick; only kick if van is not converged. */
          if (!cur || distM(cur, p) > 0.5) kick();
          return;
        }
        else if (target && lastFixT) {
          var dt = (now - lastFixT) / 1000;
          if (dt > 0.2 && dt < 8) { /* v10.84 vel refresh even after a delayed fix */
            var v = { lat: (p.lat - target.lat) / dt, lng: (p.lng - target.lng) / dt };
            var sp = distM(p, target) / dt; /* m/s */
            if ((sp < 1.5 || distM(p, target) < 3) && !(speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) >= 5)) { vel.lat *= 0.4; vel.lng *= 0.4; } /* v10.34 moving speed: tiny fix must not kill rolling velocity */
            else if (sp < 45) { var w = Math.max(0.28, Math.min(0.60, dt / (dt + 0.7))); /* v10.87 velocity reaches real speed faster */ vel.lat = vel.lat * (1 - w) + v.lat * w; vel.lng = vel.lng * (1 - w) + v.lng * w;
              /* v10.84 continuous velocity: chip speed is truth for
                 magnitude; fix-to-fix direction kept. Van rolls at
                 real speed between 1s fixes, no stand-then-surge. */
              if (speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) >= 5) {
                var _vm = Math.hypot(vel.lat * 111320, vel.lng * 111320 * Math.cos(p.lat * Math.PI / 180));
                var _want = Math.min(45, Number(speedKmh) / 3.6);
                if (_vm > 1) { vel.lat *= _want / _vm; vel.lng *= _want / _vm; }
              } }
            else { vel = { lat: 0, lng: 0 }; }
          }
        }
        /* v8.0: single teleport fix (>180 km/h implied) does not
           move the van; a second consistent fix confirms it. */
        /* v8.5: accept plausible movement from the suspect or a
           15 s hold — a moving van must never stay stuck. */
        var susOk = false;
        if (this._suspect) {
          var dS = distM(p, this._suspect);
          var dtS = (now - (this._suspectT || now)) / 1000;
          susOk = dS < 80 || (dtS > 0.2 && dtS < 30 && dS / dtS < 50) ||
            (now - (this._suspectT0 || now) > 15000);
        }
        if (target && lastFixT && (now - lastFixT) < 30000 &&
            distM(p, target) / Math.max(0.2, (now - lastFixT) / 1000) > 50 &&
            !susOk) {
          if (!this._suspect) this._suspectT0 = now;
          this._suspect = { lat: p.lat, lng: p.lng }; this._suspectT = now;
          kick(); return;
        }
        this._suspect = null;
        /* v10.29 auto nose-up: heading from actual movement.
           Parent heading can arrive 0/stale (north mode) and the
           jam map never rotated. Moving >=10m: travel bearing
           is truth. Standing: keep last heading steady. */
        var _mvB = null;
        if (target && distM(p, target) >= 10) {
          var _dy = p.lat - target.lat;
          var _dx = (p.lng - target.lng) * Math.cos(p.lat * Math.PI / 180);
          _mvB = normalizeHeading(Math.atan2(_dx, _dy) * 180 / Math.PI);
        }
        if (!target || distM(p, target) >= 0.5) { lastDistinctT = now; parkedSince = 0; } /* v10.34 + HEAT */
        target = { lat: p.lat, lng: p.lng };
        if (_mvB != null && heading == null && !(speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) < 3)) {
          targetH = _mvB; /* v10.94 movement bearing only when no road heading: writers fighting = dance */
        } else if (heading != null && isFinite(Number(heading)) && !snapOwnsHeading &&
            !(speedKmh != null && isFinite(Number(speedKmh)) && Number(speedKmh) < 3)) { /* v10.96 snap heading wins, fix heading never fights it */
          targetH = normalizeHeading(heading);
        }
        lastFixT = (fixTs && Math.abs(now - fixTs) < 10000) ? fixTs : now; kick(); /* v10.94 */
      },
      snap: function (p, heading) {
        if (!p || !isFinite(p.lat) || !isFinite(p.lng)) return;
        cur = { lat: p.lat, lng: p.lng }; target = { lat: p.lat, lng: p.lng };
        vel = { lat: 0, lng: 0 }; curVel = { lat: 0, lng: 0 }; lastFixT = Date.now(); lastDistinctT = lastFixT; parkedSince = 0; lastSpeedKmh = null; /* v10.34/v10.35 + HEAT */
        if (heading != null && isFinite(Number(heading))) { curH = targetH = normalizeHeading(heading); }
        onFrame({ lat: cur.lat, lng: cur.lng }, curH); kick();
      },
      setActive: function (on) { active = !!on; /* HEAT: off cancels pending frame at once */
        if (!active && timer) { try { cancelAnimationFrame(timer); } catch (e) {} clearTimeout(timer); timer = null; lastT = 0; }
        if (active) kick(); },
      current: function () { return cur; },
      setSnapProvider: function (fn) { snapFn = fn; },
      heading: function () { return curH; } /* v9.1 smoothed heading for anchor */
    };
  }
  /* Camera lag state: camera eases toward the smoothed van pos, so
     after a pinch/touch it glides back to centre instead of snapping. */
  function camStep(camCur, vanPos, dtMs) {
    if (!camCur) return { lat: vanPos.lat, lng: vanPos.lng };
    var dy = (vanPos.lat - camCur.lat) * 111320;
    var dx = (vanPos.lng - camCur.lng) * 111320 * Math.cos(vanPos.lat * Math.PI / 180);
    if (Math.hypot(dx, dy) > 400) return { lat: vanPos.lat, lng: vanPos.lng };
    var k = 1 - Math.exp(-(dtMs || 16.7) / 180);
    return { lat: camCur.lat + (vanPos.lat - camCur.lat) * k,
             lng: camCur.lng + (vanPos.lng - camCur.lng) * k };
  }
  /* v10.26 turn zoom: right/left/roundabout within 350m ->
     zoom OUT a little so the turn is seen; turn passed ->
     zoom back in on the van. Smooth steps, never a jump. */
  function makeTurnZoom(gmap, isFollow) {
    var base = null, active = false, timer = null, target = null, lastAnimAt = 0;
    function animateTo(z) {
      target = z; lastAnimAt = Date.now();
      if (timer) return;
      timer = setInterval(function () {
        if (hkHeatOff()) { clearInterval(timer); timer = null; return; } /* HEAT */
        try {
          var cur = gmap.getZoom() || target;
          var d = target - cur;
          lastAnimAt = Date.now();
          if (Math.abs(d) < 0.04) { gmap.setZoom(target); clearInterval(timer); timer = null; return; }
          gmap.setZoom(cur + Math.max(-0.18, Math.min(0.18, d * 0.35))); /* v10.95 gentle, never a jump */
        } catch (e) { clearInterval(timer); timer = null; }
      }, 100);
    }
    return {
      /* v10.95 smooth heal to stable street zoom (city/street jump fix) */
      to: function (z) { if (isFollow()) animateTo(z); },
      update: function (distM) {
        if (!isFollow()) {
          active = false; base = null;
          if (timer) { clearInterval(timer); timer = null; }
          return;
        }
        if (distM != null && isFinite(distM) && distM <= 350 && distM > 35 && !active) {
          base = Math.max(16.4, Math.min(TRAFFIC_ZOOM, gmap.getZoom() || TRAFFIC_ZOOM));
          active = true;
          animateTo(Math.max(16.4, base - 0.8)); /* v10.95 small turn dip, street stays */
        } else if (active && (distM == null || !isFinite(distM) || distM > 500)) {
          active = false;
          if (base != null) animateTo(base);
        }
      },
      userZoom: function () { active = false; base = null; if (timer) { clearInterval(timer); timer = null; } },
      animating: function () { return !!timer || (Date.now() - lastAnimAt < 2500); } /* v10.95 cooldown: late zoom_changed is ours, not hand */
    };
  }
  function vanOffScreen(gmap, pos) {
    try {
      var b = gmap.getBounds();
      if (!b || !pos) return false;
      if (!b.contains({ lat: pos.lat, lng: pos.lng })) return true;
      /* v8.1: near edge counts too - resume before it disappears */
      var ne = b.getNorthEast(), sw = b.getSouthWest();
      var fx = (pos.lng - sw.lng()) / Math.max(1e-9, ne.lng() - sw.lng());
      var fy = (pos.lat - sw.lat()) / Math.max(1e-9, ne.lat() - sw.lat());
      return fx < 0.15 || fx > 0.85 || fy < 0.15 || fy > 0.85;
    } catch (e) { return false; }
  }

  /* Hand drag/pinch detector on the overlay itself, capture phase,
     so it fires before Google handles the gesture. Sync pauses the
     instant a finger lands (no fighting the drag) and latches OFF
     once the hand actually moves/pinches, until explicit recenter. */
  function watchManual(el, state, onManual, onTap, onRotate) { /* v10.29 two-finger rotate */
    var startX = 0, startY = 0, pointers = {}; var rotLast = null, rotAcc = 0, rotOn = false;
    var tapAt = 0, tapMoved = false, tapMulti = false;
    function count() { return Object.keys(pointers).length; }
    function down(x, y, id) {
      pointers[id] = { x: x, y: y };
      if (count() === 1) { startX = x; startY = y; tapAt = Date.now(); tapMoved = false; tapMulti = false; }
      state.touching = true; state.touchAt = Date.now(); if (count() === 1) state.dragging = false; /* v9.0: finger resting on map must NOT freeze camera (Google-like); only a real drag pauses */
      if (count() > 1) { tapMulti = true; state.pinching = true; state.pinchAt = Date.now(); rotLast = null; rotAcc = 0; rotOn = false; } /* v10.26 pinch zoom: follow stays */
    }
    function move(x, y, id) {
      if (!pointers[id]) return;
      pointers[id] = { x: x, y: y }; state.touchAt = Date.now(); if (count() > 1) { state.pinching = true; state.pinchAt = Date.now();
        /* v10.29 two-finger rotate: Google heading gesture does
           not fire in this WebView/iframe, so rotate by hand:
           finger-pair angle delta -> map heading. >4deg total
           before latching, so pinch zoom alone never triggers. */
        if (false && onRotate && count() === 2) { /* v10.32 touch detector below (pointercancel killed rotate) */
          var _ks = Object.keys(pointers), _a = pointers[_ks[0]], _b = pointers[_ks[1]];
          var _ang = Math.atan2(_b.y - _a.y, _b.x - _a.x) * 180 / Math.PI;
          if (rotLast != null) {
            var _d = ((_ang - rotLast + 540) % 360) - 180;
            rotAcc += _d;
            if (rotOn || Math.abs(rotAcc) > 4) { rotOn = true; onRotate(_d); }
          }
          rotLast = _ang;
        }
      }
      if (Math.hypot(x - startX, y - startY) > 14) tapMoved = true;
      /* v10.26 pinch: no manual latch - only single-finger drag pan latches */
      if (count() === 1 && Math.hypot(x - startX, y - startY) > 12) { state.dragging = true; state.dragAt = Date.now(); onManual(); }
    }
    function up(id, x, y, cancelled) {
      var wasSingle = count() === 1 && !!pointers[id];
      delete pointers[id];
      if (count() === 1) {
        /* Pinch ended, one finger left: re-anchor HERE. Without
           this the leftover finger is measured from the pre-pinch
           start, reads as a drag, and follow dies after every
           pinch — van then drives off the still map. */
        var rest = pointers[Object.keys(pointers)[0]];
        startX = rest.x; startY = rest.y; tapMoved = true;
      }
      if (count() < 2) { rotLast = null; rotAcc = 0; rotOn = false; }
      if (count() === 0) {
        state.touching = false; state.dragging = false; state.pinching = false; state.pinchAt = Date.now();
        /* Short single-finger tap only: drag/pinch/long-press no pin.
           Exact release point (falls back to down point). */
        if (!cancelled && wasSingle && !tapMulti && !tapMoved &&
            Date.now() - tapAt <= 550) {
          var tx = isFinite(x) ? x : startX, ty = isFinite(y) ? y : startY;
          state.lastTapAt = Date.now();
          state.lastTapX = tx; state.lastTapY = ty;
          if (onTap) onTap(tx, ty);
        }
      }
    }
    el.addEventListener('pointerdown', function (e) { down(e.clientX, e.clientY, e.pointerId); }, true);
    el.addEventListener('pointermove', function (e) { move(e.clientX, e.clientY, e.pointerId); }, true);
    el.addEventListener('pointerup', function (e) { up(e.pointerId, e.clientX, e.clientY, false); }, true);
    el.addEventListener('pointercancel', function (e) { up(e.pointerId, e.clientX, e.clientY, true); }, true);
    /* Stuck-touch guard ONLY in bubble phase: a capture-phase
       window pointerup fires BEFORE the overlay's own handler and
       wipes `pointers`, so the tap was never seen and no pin ever
       dropped. Bubble runs after the overlay handler; it only
       clears state when the finger was released outside. */
    window.addEventListener('pointerup',function(){pointers={};state.touching=false;state.dragging=false;state.pinching=false;},false);
    window.addEventListener('pointercancel',function(){pointers={};state.touching=false;state.dragging=false;state.pinching=false;},false);
    /* Finger released outside the iframe / app switched: touching
       must never stick, or the camera freezes and the van leaves. */
    window.addEventListener('blur',function(){pointers={};state.touching=false;state.dragging=false;state.pinching=false;},false);
    document.addEventListener('visibilitychange',function(){if(document.hidden){pointers={};state.touching=false;state.dragging=false;state.pinching=false;}},false);
    /* v10.32 hand rotate via TOUCH always: Android WebView fires
       pointercancel for the 2nd finger when Google grabs the
       pinch, so pointer-based rotate never accumulated. Touch
       angle delta -> onRotate. Single-finger tap/drag untouched:
       this listener only acts with exactly 2 touches. */
    var tRotLast = null, tRotAcc = 0, tRotOn = false, tPinchLast = null;
    el.addEventListener('touchmove', function (e) {
      if (!onRotate || !e.touches || e.touches.length !== 2) { tRotLast = null; tPinchLast = null; return; }
      var a = e.touches[0], b = e.touches[1];
      var ang = Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) * 180 / Math.PI;
      /* v10.36 Jahid: after rotate/move, zoom in/out did not
         work. setHeading on every touchmove cancels Google's
         own pinch zoom; report finger-distance zoom delta so
         the surface applies zoom itself in manual view. */
      var dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
      var zDelta = (tPinchLast && dist > 0) ? Math.log(dist / tPinchLast) / Math.LN2 : 0;
      tPinchLast = dist;
      if (tRotLast != null) {
        var d = ((ang - tRotLast + 540) % 360) - 180;
        tRotAcc += d;
        if (tRotOn) onRotate(d, zDelta, true);
        else if (Math.abs(tRotAcc) > 2) { tRotOn = true; onRotate(tRotAcc, zDelta, true); }
        else if (zDelta) onRotate(0, zDelta, false);
      } else if (zDelta) onRotate(0, zDelta, false);
      tRotLast = ang;
    }, { capture: true, passive: true });
    ['touchend','touchcancel'].forEach(function (ev) {
      el.addEventListener(ev, function (e) {
        if (!e.touches || e.touches.length < 2) { tRotLast = null; tRotAcc = 0; tRotOn = false; tPinchLast = null; }
      }, { capture: true, passive: true });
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
        for (var i = 0; i < e.changedTouches.length; i++) {
          var t = e.changedTouches[i];
          up('t' + t.identifier, t.clientX, t.clientY, ev === 'touchcancel');
        }
      }, { capture: true, passive: true });
    });
  }

  /* Attach a Traffic toggle to an existing MapLibre-backed HK map.
     The existing map keeps running underneath, so live markers,
     follow-camera, chat and polling are untouched. */
  function attach(map, container, opts) {
    opts = opts || {};
    if (opts.lang) hkSetLang(opts.lang);
    if (opts.sharedPlaces) HK_SHARED_ON = true;
    if (!map || !container || container.querySelector('.hk-traffic-btn')) return null;
    injectCss();
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'hk-traffic-btn';
    button.textContent = tt('mapTraffic');
    button.title = tt('trafficShow');
    button.setAttribute('aria-label', tt('trafficShow'));
    button.setAttribute('aria-pressed', 'false');

    var overlay = document.createElement('div');
    overlay.className = 'hk-traffic-overlay';
    overlay.setAttribute('aria-label', 'Google live traffic map');

    var message = document.createElement('div');
    var msgTimer2 = null;
    function showMsg2(t, ms){ message.textContent = t; message.classList.add('hk-show');
      if (msgTimer2) clearTimeout(msgTimer2);
      msgTimer2 = setTimeout(function(){ message.classList.remove('hk-show'); }, ms || 6000); }
    message.className = 'hk-traffic-msg';
    message.setAttribute('role', 'status');

    container.appendChild(overlay);
    container.appendChild(button);
    container.appendChild(message);

    var visible = false;
    var openGen = 0, openPendingGen = 0; /* close() bumps openGen: a pending open must not resurrect */
    var googleState = null;
    /* v9.3 GM/warehouse fleet: ALL drivers on jam map, and a hand
       drag/zoom STAYS where the GM put it (no auto-resume yank).
       Customer viewer keeps auto-follow (van never disappears). */
    var fleetMode = !!(opts.fleet && typeof opts.getFleet === 'function');
    var fleetVans = {}, googleMapsRef = null, zoomPauseUntil = 0;
    /* v9.9: opening panel jam fits EVERY driver (online, Live
       OFF, offline grey) in view once; hand drag/zoom/rotate
       after that stays exactly where the GM put it. */
    function fitFleetJam(){
      if(!fleetMode || !googleState || !googleMapsRef) return false;
      var list=[]; try{ list=opts.getFleet()||[]; }catch(e){}
      var pts=list.filter(function(q){ return q && isFinite(Number(q.lat)) && isFinite(Number(q.lng)); });
      if(!pts.length) return false;
      updateFleet();
      try{
        if(googleState.map.setHeading) googleState.map.setHeading(0);
        zoomGuardUntil = Date.now() + 800; userZoomed = false;
        if(pts.length===1){ var _p1={lat:Number(pts[0].lat),lng:Number(pts[0].lng)}; if(googleState.map.setHeading) googleState.map.setHeading(normalizeHeading(pts[0].heading||0)); googleState.map.setCenter(navAnchor(googleState.map, overlay, _p1, pts[0].heading||0)); googleState.map.setZoom(14); } /* v10.7 data */ /* v10.3 single van lower-third nose-up */
        else{
          var b=new googleMapsRef.LatLngBounds();
          pts.forEach(function(q){ b.extend({lat:Number(q.lat),lng:Number(q.lng)}); });
          googleState.map.fitBounds(b, 60);
          /* v10.8 far driver (Bangladesh + Dubai): fit everyone at
             area zoom, never world zoom. Zoom floor 4 still spans
             Dubai..Bangladesh on a phone; heading stays north. */
          try{ googleMapsRef.event.addListenerOnce(googleState.map,'idle',function(){
            try{ if(googleState.map.getZoom() < 4){ googleState.map.setCenter(b.getCenter()); googleState.map.setZoom(4); }
              if(googleState.map.setHeading) googleState.map.setHeading(0); }catch(e){}
          }); }catch(e){}
        }
        if(googleState.traffic && !document.hidden && visible) googleState.traffic.setMap(googleState.map); /* HEAT */
      }catch(e){ return false; }
      return true;
    }
    function updateFleet(){
      if(!fleetMode || !googleState || !googleMapsRef) return;
      var list=[]; try{ list=opts.getFleet()||[]; }catch(e){}
      var seen={};
      list.forEach(function(q){
        if(!q || q.id==null || !isFinite(Number(q.lat)) || !isFinite(Number(q.lng))) return;
        var id=String(q.id); seen[id]=1;
        var v=fleetVans[id];
        if(!v){ v=makeVan(googleMapsRef, googleState.map, {lat:Number(q.lat),lng:Number(q.lng)}, q.heading); fleetVans[id]=v; }
        v.setPosition({lat:Number(q.lat),lng:Number(q.lng)});
        v.setHeading(q.heading);
        v.setVan({photo:q.photo||'',car:q.car||'',name:q.name||'',offline:!q.online});
      });
      Object.keys(fleetVans).forEach(function(id){
        if(!seen[id]){ fleetVans[id].remove(); delete fleetVans[id]; }
      });
    }
    /* Free-map behaviour: Google map owns its camera. NO repeated
       sync from the base map ever. Follow ON only pans to the dot;
       any hand gesture turns follow OFF permanently until ◎. */
    var follow = !fleetMode; /* v9.9 panel jam: manual view stays, no follow yank */
    var lastManualAt = 0;
    var gesture = { touching: false };
    var googleMovedByUser = false;
    var dot = null, dotTimer = null, speedPill = null, searchEl = null;
    var routeDrawer = null, pendingRoute = null, layersCtl = null;
    var jamTime = fleetMode ? null : makeJamTime(container, opts.getCustomerEta, function (mins) { if (routeDrawer) routeDrawer.setAltTrafficMins(mins); }); /* ETA fix */
    var searchHi = null, searchPlace = null; /* v7.6 ring only, no pin */
    /* v10.30 search route line (attach): parent empty-route
       updates must not erase it; a real delivery/nav route wins. */
    var searchRouteDest = null, searchRoutePts = null, searchPrevPos = null, searchAlts = [], searchMainMin = 0; /* v25 */
    var searchRouteSeq = 0, searchRouteAt = 0, searchRouteBusy = false, searchOffN = 0; /* v22 */
    function chooseSearchAlt(ai) { /* v25 tap/drive-onto alternate in Jam */
      var a = searchAlts[ai]; if (!a || !searchRouteDest || !routeDrawer) return;
      var old = { pts: searchRoutePts, min: searchMainMin };
      searchRoutePts = a.pts; searchMainMin = a.min;
      searchAlts = searchAlts.filter(function (x) { return x !== a; }).concat(old.pts ? [old] : []);
      searchOffN = 0; searchPrevPos = null;
      routeDrawer.update([liveView(map, opts)].concat(searchRoutePts),
        [{ lat: searchRouteDest.lat, lng: searchRouteDest.lng, n: 1, name: searchRouteDest.name || '', done: false }],
        { alts: searchAlts, onAlt: function (i2) { chooseSearchAlt(i2); } });
    }
    function drawSearchRoute() {
      if (!searchRouteDest || fleetMode || !routeDrawer || !visible || hkHeatOff() || (searchRouteBusy && Date.now() - searchRouteAt < 8000) /* v10.99 never restart in-flight OSRM: starvation = line never changed; next fix retries after it lands */) return; /* HEAT */
      var dest = searchRouteDest, seq = ++searchRouteSeq;
      searchRouteAt = Date.now(); searchRouteBusy = true;
      var view = liveView(map, opts);
      hkSearchRouteLine(view, dest).then(function (r) {
        if (seq !== searchRouteSeq || searchRouteDest !== dest || !r || !routeDrawer) { if (seq === searchRouteSeq) searchRouteBusy = false; return; } /* v22 busy must never stick */
        searchRouteBusy = false;
        searchRoutePts = r.pts; searchAlts = r.alts || []; searchMainMin = r.min || 0;
        if (!visible || hkHeatOff()) return; /* HEAT: landed while hidden/closed; redraw on reopen */
        routeDrawer.update([liveView(map, opts)].concat(r.pts),
          [{ lat: dest.lat, lng: dest.lng, n: 1, name: dest.name || '', done: false }],
          { fallback: r.fallback, alts: searchAlts, onAlt: function (ai) { chooseSearchAlt(ai); } });
      });
    }
    var recenterBtn = document.createElement('button');
    recenterBtn.type = 'button';
    recenterBtn.className = 'hk-traffic-recenter';
    recenterBtn.textContent = '◎';
    recenterBtn.title = tt('backLive');
    recenterBtn.setAttribute('aria-label', tt('backLive'));
    var ctlStack = document.createElement('div');
    ctlStack.className = 'hk-ctl-stack';
    container.appendChild(ctlStack);
    var fsBtn = document.createElement('button');
    fsBtn.type='button'; fsBtn.className='hk-traffic-fs'; fsBtn.textContent='⛶';
    fsBtn.title=tt('fullScreen'); fsBtn.setAttribute('aria-label',tt('fullScreen'));
    fsBtn.classList.add('hk-show'); /* customer/panel: always visible */
    var zinBtn=document.createElement('button'); zinBtn.type='button'; zinBtn.className='hk-traffic-zoom'; zinBtn.textContent='+'; zinBtn.title=tt('zoomIn'); zinBtn.setAttribute('aria-label',tt('zoomIn'));
    var zoutBtn=document.createElement('button'); zoutBtn.type='button'; zoutBtn.className='hk-traffic-zoom'; zoutBtn.textContent='−'; zoutBtn.title=tt('zoomOut'); zoutBtn.setAttribute('aria-label',tt('zoomOut'));
    function zoomBtn(d){ if(!googleState){ showMsg2(tt('trafficLoading'), 3000); return; } userZoomed=true; if(turnZoom) turnZoom.userZoom();
      var _z=(googleState.map.getZoom()||LIVE_ZOOM)+d;
      /* v10.36 Jahid: after rotate/move away, +/- zoom did not
         work: manual view was clamped to follow band 14.8-18
         and yanked back to van/heading. Manual = zoom in
         place, wide range, heading/centre untouched. */
      if(fleetMode || !follow){ googleState.map.setZoom(Math.max(3,Math.min(20,_z))); if(fleetMode) setFollow(false); return; }
      googleState.map.setZoom(Math.max(FOLLOW_ZOOM_MIN,Math.min(FOLLOW_ZOOM_MAX,_z))); /* v10.27 hand zoom stays 300-500m ahead band */
      /* v10.27 +/- zoom: follow STAYS, NO snap (snap shook/stopped van); follower re-anchors next frame, map keeps moving */
      zoomPauseUntil=0; if(!follow) setFollow(true); camCur=null; camSent=null; /* HEAT */
      try{ var _fp=follower&&follower.current(); if(_fp) camMove(googleState.map, navAnchor(googleState.map, overlay, _fp, follower.heading()), follower.heading()); }catch(e){} /* v10.28 van stays lower-third at new zoom, map keeps moving */ }
    zinBtn.addEventListener('click',function(){ zoomBtn(1); });
    zoutBtn.addEventListener('click',function(){ zoomBtn(-1); });
    ctlStack.appendChild(zinBtn); ctlStack.appendChild(zoutBtn);
    ctlStack.appendChild(fsBtn);
    ctlStack.appendChild(recenterBtn);
    var closeBtn = document.createElement('button');
    closeBtn.type='button'; closeBtn.className='hk-traffic-close'; closeBtn.textContent='✕';
    closeBtn.title=tt('backMap'); closeBtn.setAttribute('aria-label',tt('backMap'));
    ctlStack.appendChild(closeBtn);
    closeBtn.addEventListener('click', function(){ setVisible(false); });
    fsBtn.addEventListener('click', function(){
      var full = container.classList.toggle('hk-full');
      try{ if(full && container.requestFullscreen) container.requestFullscreen().catch(function(){}); else if(!full && document.fullscreenElement) document.exitFullscreen(); }catch(e){}
      if(fleetMode) setFollow(false); /* v10.16 fullscreen never ends manual view; only live/dot tap returns */
      setTimeout(function(){ try{ if(googleState) window.google.maps.event.trigger(googleState.map,'resize'); }catch(e){} if(!fleetMode && follow) centerOnDot(false); },80);
    });
    document.addEventListener('fullscreenchange', function(){ if(!document.fullscreenElement) container.classList.remove('hk-full'); if(fleetMode) setFollow(false); setTimeout(function(){ try{ if(googleState) window.google.maps.event.trigger(googleState.map,'resize'); }catch(e){} if(!fleetMode && follow) centerOnDot(false); },80); }); /* v10.16 manual stays */
    function setFollow(on) {
      if (!on) { googleMovedByUser = true; lastManualAt = Date.now(); } /* v8.2: was after follow=on, never recorded */
      follow = on;
      if (on && googleState) {
        try { var c0 = googleState.map.getCenter(); camCur = c0 ? { lat: c0.lat(), lng: c0.lng() } : null; } catch (e) { camCur = null; }
        camSent = null; /* HEAT: next follow frame always moves camera */
      }
      /* HEAT: manual mode deactivates follower/camera work entirely;
         dotTick moves van (glide) + route head per tick instead. */
      if (follower) follower.setActive(visible && !document.hidden); /* v10.96 follower = single van writer, manual too (camera still follow-only) */
      if (!on && turnZoom) turnZoom.userZoom(); /* HEAT: stop turn-zoom interval */
      recenterBtn.classList.toggle('hk-show', !on && visible);
    }
    recenterBtn.addEventListener('click', function () {
      if(fleetMode){ setFollow(false); fitFleetJam(); return; } /* v9.9 ◎ = everyone */
      setFollow(true);
      centerOnDot(true);
    });
    watchManual(overlay, gesture, function () { setFollow(false); if (turnZoom) turnZoom.userZoom(); }, null, function (d, zDelta, rotating) {
      if (!googleState) return;
      if (zDelta) userZoomed = true; /* v10.95 hand pinch */
      if (turnZoom) turnZoom.userZoom(); /* v10.36 hand wins over turn zoom */
      var wasManual = !follow;
      if (rotating) setFollow(false); /* hand rotate stays until dot */
      try {
        var h = normalizeHeading((googleState.map.getHeading() || 0) - (d || 0));
        /* manual pinch: apply zoom ourselves (native pinch is
           cancelled by heading calls); follow pinch: native */
        if ((wasManual || rotating) && zDelta) {
          var z = Math.max(3, Math.min(20, (googleState.map.getZoom() || LIVE_ZOOM) + zDelta));
          userZoomed = true;
          if (googleState.map.moveCamera) googleState.map.moveCamera({ heading: h, zoom: z });
          else { googleState.map.setHeading(h); googleState.map.setZoom(z); }
        } else if (d) googleState.map.setHeading(h);
      } catch (e) {}
    }); /* v10.29/v10.36 */
    /* Camera moves ONLY here: explicit open / ◎ recenter, or
       follow-pan to the van. Zoom is never touched after open. */
    var zoomGuardUntil = 0; var userZoomed = false; /* v9.2 */
    function centerOnDot(zoomStreet) {
      if (!visible || !googleState) return;
      var view = liveView(map, opts); /* raw GPS: logic keeps this */
      snapDisp = fleetMode ? null : vanSnap.fix(view, view.heading, view.speed,
        routeDrawer ? routeDrawer.routePts() : null, Date.now());
      var disp = snapDisp || view;
      var dispH = (snapDisp && snapDisp.heading != null) ? snapDisp.heading : view.heading;
      var _rb = (dispH == null) ? hkRouteBearing(disp, routeDrawer ? routeDrawer.routePts() : null) : null; /* v10.94 one heading writer */
      if (_rb != null) dispH = _rb;
      if (follower) follower.snap(disp, dispH);
      try {
        if (zoomStreet) {
          zoomGuardUntil = Date.now() + 800; userZoomed = false;
          googleState.map.setZoom(LIVE_ZOOM); /* v10.24 dot: 200-300m on van */
          if (googleState.traffic && !document.hidden) googleState.traffic.setMap(googleState.map); /* HEAT */
        }
        camCur = navAnchor(googleState.map, overlay, disp, dispH);
        camSent = camCur; camSentH = dispH; /* HEAT */
        googleState.map.setCenter(camCur); /* van lower-third at final zoom */
        if (typeof googleState.map.setHeading === 'function') {
          googleState.map.setHeading(dispH);
        }
      } catch (e) {}
    }
    function vanFromDom() {
      var wrap = container.querySelector('.hk-van-wrap'); if (!wrap) return null;
      var imgs = wrap.querySelectorAll('img'), plate = wrap.querySelector('.hk-van-plate');
      return { src: '', photo: imgs[0] ? imgs[0].src : '', /* base van = SVG + ONE photo img: photo was read as src and dropped */
        car: plate ? plate.textContent.trim() : '' };
    }
    var camCur = null, camLastT = 0, camSent = null, camSentH = null; /* HEAT */
    var turnZoom = null;
    var vanSnap = makeVanSnap(), snapDisp = null; /* display-only */
    var follower = makeFollower(function (pos, heading) {
      if (!visible || !googleState || document.hidden) return; /* HEAT */
      if (routeDrawer) routeDrawer.setHead(pos); /* v10.26 line attached to van */
      if (dot) dot.setPositionExact(pos, heading, follow); /* v11.03 simple marker van */
      if (!follow) return; /* camera follow-only */
      if (gesture.dragging || gesture.pinching || Date.now()<zoomPauseUntil) { camLastT = 0; return; } /* v9.3 pinch/zoom: never fight hand */
      var anch = navAnchor(googleState.map, overlay, pos, heading); /* v10.28 camera = same smoothed pos as van */
      if (hkCamSkip(camSent, anch, heading, camSentH)) return; /* HEAT: <2m/<1deg, no moveCamera */
      camCur = anch; camSent = anch; camSentH = heading;
      camMove(googleState.map, camCur, heading); /* v10.28 map moves+rotates one frame */
    });
    follower.setSnapProvider(function (now) { return vanSnap.posAt(now); });
    function dotTick() {
      if (!visible || !googleState || document.hidden) return; /* HEAT: hidden = paused */
      updateFleet(); /* v9.3 all drivers, online+offline */
      var view = liveView(map, opts); /* raw GPS: ETA/reroute/off-route keep this */
      snapDisp = fleetMode ? null : vanSnap.fix(view, view.heading, view.speed,
        routeDrawer ? routeDrawer.routePts() : null, Date.now());
      var disp = snapDisp || view;
      if(!fleetMode) follower.fix(disp,
        (snapDisp && snapDisp.heading != null) ? snapDisp.heading : view.heading,
        view.speed); /* fleet: camera never yanked */
      if (!follow && routeDrawer) routeDrawer.setHead(disp); /* HEAT: manual head per tick, follower off */
      /* v10.33 raw GPS head overwrote smoothed head = line shake; follower frame owns head */
      if(turnZoom && !fleetMode) turnZoom.update(opts.getTurnDist ? opts.getTurnDist() : (pendingRoute && pendingRoute.opts ? pendingRoute.opts.turnDistM : null));
      if (jamTime) { /* v10.36 jam minutes to next stop */
        var _jd = searchRouteDest || null;
        if (!_jd && pendingRoute && pendingRoute.stops) {
          for (var _ji = 0; _ji < pendingRoute.stops.length; _ji++)
            if (!pendingRoute.stops[_ji].done) { _jd = pendingRoute.stops[_ji]; break; }
        }
        if (!_jd && pendingRoute && pendingRoute.route && pendingRoute.route.length > 1)
          _jd = pendingRoute.route[pendingRoute.route.length - 1];
        jamTime.update(googleMapsRef, view, _jd);
      }
      if (dot) {
        if (!follow && fleetMode) { dot.setPosition({ lat: disp.lat, lng: disp.lng }); dot.setHeading((snapDisp && snapDisp.heading != null) ? snapDisp.heading : view.heading); } /* v10.96 own van: follower only, no makeVan glide writer */
        dot.setVan(view.van || vanFromDom());
      }
      if (speedPill) speedPill.set(view.speed == null ? null : Number(view.speed));
      /* Customer link (autoOpen): if follow got turned off and the
         van has left the screen with no hand on the map for 15s,
         come back to the van — it must never just disappear.
         Panel/warehouse inspecting the fleet: never yanked. */
      /* v8.7 jam-stuck guard: a lost pointerup must never freeze
         the camera forever; stale touch clears itself. */
      if (gesture.touching && Date.now() - (gesture.touchAt || 0) > 2500)
        { gesture.touching = false; gesture.dragging = false; gesture.pinching = false; }
      if (gesture.dragging || gesture.pinching) lastManualAt = Date.now();
      /* v10.16: hand drag/pinch/zoom STAYS forever until live/dot tap. No van-off-screen, no 4/8s auto return. */
      /* v8.7: camera guarantee - even if rAF/follower stalls in
         the iframe, follow keeps the van centred on every tick. */
      if (follow && !gesture.dragging && !gesture.pinching && Date.now()>=zoomPauseUntil) {
        try {
          /* v8.9 Google-like: jam lines on, street zoom (at city
             zoom the map looks stuck), van never off centre. */
          if (googleState.trafficOn && googleState.traffic && visible && !document.hidden &&
              googleState.traffic.getMap() !== googleState.map)
            googleState.traffic.setMap(googleState.map); /* HEAT: never re-attach while hidden/closed */
          if (!fleetMode && !userZoomed && turnZoom &&
              (googleState.map.getZoom() < 16.0 || googleState.map.getZoom() > 17.8))
            turnZoom.to(TRAFFIC_ZOOM); /* v10.95 smooth back to stable street, hand zoom stays */
          var cc = googleState.map.getCenter();
          var anch = navAnchor(googleState.map, overlay, follower.current() || view, follower.heading()); /* v10.33 guard on smoothed pos, no snap */
          var dy = (anch.lat - cc.lat()) * 111320;
          var dx = (anch.lng - cc.lng()) * 111320 * Math.cos(view.lat * Math.PI / 180);
          if (Math.hypot(dx, dy) > 140) { /* v10.27 was 25m: guard snapped camera while driving = shake */
            camCur = anch; camSent = anch; camSentH = follower.heading(); /* HEAT */
            camMove(googleState.map, camCur, follower.heading()); /* v10.29 heading too */
          }
        } catch (e) {}
      }
    }

    function showMessage(text) {
      message.textContent = text;
      message.classList.add('hk-show');
      setTimeout(function () { message.classList.remove('hk-show'); }, 6000);
    }

    function setVisible(on) {
      visible = on;
      if (googleState) googleState.visible = on;
      if (!on && dotTimer) { clearInterval(dotTimer); dotTimer = null; }
      container.classList.toggle('hk-traffic-open', on);
      overlay.classList.toggle('hk-show', on);
      button.classList.toggle('hk-on', on);
      button.textContent = on ? '✕ ' + tt('mapTraffic').replace(/^\S+\s/, '') : tt('mapTraffic');
      button.title = on ? tt('backMap') : tt('trafficShow');
      button.setAttribute('aria-label', button.title);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      recenterBtn.classList.toggle('hk-show', on && !follow);
      fsBtn.classList.add('hk-show');
      if (speedPill) speedPill.el.style.display = on ? '' : 'none';
      if (layersCtl) layersCtl.setVisible(on);
      if (searchEl) searchEl.style.display = on ? '' : 'none';
      if (jamTime && !on) jamTime.hide(); /* v10.36 */
      gesture.touching = false; /* no stuck touch across open/close */
      if (follower) follower.setActive(on && follow && !document.hidden); /* HEAT */
      if (!on) { if (speedPill && speedPill.stop) speedPill.stop(); if (turnZoom) turnZoom.userZoom(); } /* HEAT */
      if (googleState && googleState.traffic) { try { googleState.traffic.setMap(on && googleState.trafficOn && !document.hidden ? googleState.map : null); } catch(e){} } /* v10.4 + HEAT */
      if (on) setFollow(!fleetMode); /* opening Traffic = explicit live view; fleet fits everyone */
      if (on && googleState) {
        /* The overlay was display:none; let Google measure it again. */
        setTimeout(function () {
          if (!visible) return; /* closed again within the 30ms */
          try {
            window.google.maps.event.trigger(googleState.map, 'resize');
            if(fleetMode) fitFleetJam(); else centerOnDot(true); /* v9.9 all drivers in view */
            /* HEAT: apply latest route/search line stored while closed/hidden */
            if (searchRouteDest && searchRoutePts && routeDrawer)
              routeDrawer.update([liveView(map, opts)].concat(searchRoutePts),
                [{ lat: searchRouteDest.lat, lng: searchRouteDest.lng, n: 1, name: searchRouteDest.name || '', done: false }],
                { alts: searchAlts, onAlt: function (ai) { chooseSearchAlt(ai); } });
            else if (searchRouteDest && !searchRoutePts) drawSearchRoute();
            else if (pendingRoute && routeDrawer)
              routeDrawer.update(pendingRoute.route, pendingRoute.stops, pendingRoute.opts);
          } catch (e) {}
        }, 30);
      }
    }

    document.addEventListener('visibilitychange', function () { /* HEAT: hidden = pause, visible = resume if open */
      if (document.hidden) {
        if (follower) follower.setActive(false);
        if (speedPill && speedPill.stop) speedPill.stop();
        if (turnZoom) turnZoom.userZoom();
      } else if (visible) {
        if (follower) follower.setActive(follow);
        if (googleState && googleState.traffic && googleState.trafficOn)
          try { googleState.traffic.setMap(googleState.map); } catch (e) {}
        hkSharedLoadT(); /* HEAT: throttled */
        if (searchRouteDest && !searchRoutePts) drawSearchRoute();
        else if (pendingRoute && routeDrawer)
          routeDrawer.update(pendingRoute.route, pendingRoute.stops, pendingRoute.opts);
      }
    });
    document.addEventListener('hk-google-auth-failure', function () {
      if (!visible) return;
      setVisible(false);
      showMessage(tt('trafficUnavailable'));
    });

    function openTraffic() {
      if (visible) return;
      if (button.disabled && openPendingGen === openGen) return; /* a live open is already pending */
      var myGen = ++openGen; openPendingGen = myGen;
      button.disabled = true;
      button.textContent = tt('trafficLoading');
      loadGoogle().then(function (maps) {
        if (myGen !== openGen) return; /* close() meanwhile (sign-out): never setVisible(true) */
        openPendingGen = 0;
        if (!googleState) {
          var v0 = liveView(map, opts);
          googleState = createGoogleMap(maps, overlay, v0);
          googleMapsRef = maps;
          if (fleetMode) { dot = null; updateFleet(); } /* fleet vans replace single dot: no duplicate */
          else { dot = makeVan(maps, googleState.map, v0, v0.heading); dot.setVan(v0.van || vanFromDom()); }
          speedPill = makeSpeedPill(container);
          searchHi = makeSearchHighlight(maps, googleState.map);
          searchEl = makeSearch(container, function (lat, lng, name) {
            /* v7.6: show the place zoomed with a ring — no pin. */
            setFollow(false);
            searchPlace = { lat: lat, lng: lng, name: name || '' };
            try { googleState.map.setCenter({ lat: lat, lng: lng }); googleState.map.setZoom(17); } catch (e) {}
            if (searchHi) searchHi.show(lat, lng);
            if (name) showMessage(name);
            /* v10.30 blue line van -> searched place at once */
            if (!fleetMode) {
              searchRouteDest = { lat: lat, lng: lng, name: name || '' };
              searchRoutePts = null; searchPrevPos = null; drawSearchRoute();
            }
          }, function(){ var c=googleState.map.getCenter(); return c?{lat:c.lat(),lng:c.lng()}:null; });
          hkSharedRegister(maps, googleState.map);
          routeDrawer = makeRouteDrawer(maps, googleState.map);
          layersCtl = makeLayers(ctlStack, maps, googleState, showMessage, container);
          ctlStack.insertBefore(layersCtl.btn, recenterBtn); /* fs / layers / recenter, 12px gaps */
          if (pendingRoute) routeDrawer.update(pendingRoute.route, pendingRoute.stops, pendingRoute.opts);
          maps.event.addListener(googleState.map, 'dragstart', function () { if (gesture.pinching || Date.now() - (gesture.pinchAt || 0) < 1500) return; setFollow(false); }); /* v10.27 pinch fires dragstart: was killing follow, map froze */
          turnZoom = makeTurnZoom(googleState.map, function(){ return follow && !fleetMode; });
          maps.event.addListener(googleState.map, 'zoom_changed', function () { if (Date.now() > zoomGuardUntil && !(turnZoom && turnZoom.animating()) && fleetMode) setFollow(false); }); /* v10.95 userZoomed = hand only (+/-/pinch), never zoom_changed */ /* v10.28 pinch zoom: follow stays, NO clamp fight (clamp froze map mid-pinch) */
          /* zoom is never set programmatically after open, so any
             zoom change is the hand (+/- buttons, pinch, dblclick) */
          /* zoom +/- or pinch-zoom keeps follow: van stays centred */
        }
        if (!dotTimer) dotTimer = setInterval(dotTick, 1500) /* v9.8 heat */;
        button.disabled = false;
        setVisible(true);
      }).catch(function () {
        if (myGen !== openGen) return; /* closed meanwhile: no message on the signed-out screen */
        openPendingGen = 0;
        button.disabled = false;
        setVisible(false);
        showMessage(tt('trafficUnavailable'));
      });
    }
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
      openTraffic();
    });
    /* Customer link: jam map directly on load, no tap needed. */
    if (opts.autoOpen) { var autoGen = openGen;
      setTimeout(function () { if (autoGen === openGen) openTraffic(); }, 0); } /* close() before the tick cancels auto-open too */

    return {
      button: button,
      open: openTraffic,
      close: function () {
        openGen++; /* cancel any pending openTraffic/autoOpen */
        button.disabled = false; /* not stuck on Loading until the dead load settles */
        setVisible(false);
        if (jamTime) jamTime.hide();
        if (speedPill) speedPill.set(null);
        /* Programmatic close = sign-out / delivery ended: leave no
           fleet vans, searched place or route behind for the next
           sign-in on this screen. Manual ✕ uses setVisible only. */
        Object.keys(fleetVans).forEach(function(id){ fleetVans[id].remove(); delete fleetVans[id]; });
        searchPlace = null; searchRouteDest = null; searchRoutePts = null; searchRouteSeq++; searchRouteBusy = false;
        pendingRoute = null;
        if (searchHi) searchHi.clear();
        if (routeDrawer) routeDrawer.update([], [], { clear: true });
        if (dot) dot.setVan({});
        if (searchEl) { var _inp = searchEl.querySelector('input'); if (_inp) _inp.value = '';
          var _res = searchEl.querySelector('.hk-gsearch-res'); if (_res) { _res.innerHTML = ''; _res.style.display = 'none'; } }
        message.classList.remove('hk-show');
        try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
        container.classList.remove('hk-full');
      },
      setLang: function (l) {
        hkSetLang(l);
        button.textContent = visible ? '✕ ' + tt('mapTraffic').replace(/^\S+\s/, '') : tt('mapTraffic');
        button.title = visible ? tt('backMap') : tt('trafficShow');
        button.setAttribute('aria-label', button.title);
        closeBtn.title = tt('backMap'); closeBtn.setAttribute('aria-label', tt('backMap'));
        fsBtn.title = tt('fullScreen'); fsBtn.setAttribute('aria-label', tt('fullScreen'));
        zinBtn.title = tt('zoomIn'); zinBtn.setAttribute('aria-label', tt('zoomIn'));
        zoutBtn.title = tt('zoomOut'); zoutBtn.setAttribute('aria-label', tt('zoomOut'));
        recenterBtn.title = tt('backLive'); recenterBtn.setAttribute('aria-label', tt('backLive'));
        if (searchEl) { var inp = searchEl.querySelector('input');
          if (inp) { inp.placeholder = tt('searchPh'); inp.setAttribute('aria-label', tt('searchPh')); } }
        if (layersCtl && layersCtl.relabel) layersCtl.relabel();
      },
      isVisible: function () { return visible; },
      sync: function () { if(fleetMode){ setFollow(false); fitFleetJam(); } else { setFollow(true); centerOnDot(true); } },
      setRoute: function (route, stops, opts) {
        if (!visible || document.hidden) { /* HEAT: store latest only, no drawer/fetch churn */
          if (route && route.length > 1) pendingRoute = { route: route, stops: stops, opts: opts };
          else if (!searchRouteDest) pendingRoute = { route: route, stops: stops, opts: opts };
          return;
        }
        /* v10.30: empty parent route must not erase the search
           line; a real delivery/nav route replaces it. */
        if (route && route.length > 1) {
          searchRouteDest = null; searchRoutePts = null; searchRouteSeq++; searchRouteBusy = false;
        } else if (searchRouteDest) {
          var _sv = liveView(map, opts);
          if (hkDistToRouteM(_sv, [searchRouteDest]) <= 40) {
            /* v10.43 reached searched place: line+pill gone, no leftover behind */
            searchRouteDest = null; searchRoutePts = null; searchRouteSeq++; searchRouteBusy = false;
            if (jamTime) jamTime.hide();
            pendingRoute = { route: [], stops: [], opts: opts };
            if (routeDrawer) routeDrawer.update([], [], { clear: true }); /* v10.54 reached: explicit erase */
            return;
          }
          var _offS = searchRoutePts ? hkDistToRouteM(_sv, searchRoutePts, 20) : 0;
          searchOffN = _offS > 25 ? 2 : 0; /* v10.88 >25m other road: ONE fix instant */
          var _busyOk = !searchRouteBusy || Date.now() - searchRouteAt > 13000; /* v25 watchdog */
          var _onAltS = -1;
          if (_offS > 25) for (var _aiS = 0; _aiS < searchAlts.length; _aiS++) {
            var _adS = hkDistToRouteM(_sv, searchAlts[_aiS].pts, 20);
            if (_adS < 20 && _adS < _offS - 10) { _onAltS = _aiS; break; }
          }
          if (_onAltS >= 0) chooseSearchAlt(_onAltS); /* v25 drove onto alternate */
          else if (((searchRoutePts && searchOffN >= 2) ||
              (searchRoutePts && _busyOk && hkRouteOpposite(_sv, searchPrevPos, searchRoutePts))) &&
              Date.now() - searchRouteAt >= ((_offS > 25) ? 3000 : 15000)) { /* v10.88 >25m: reroute now, 3s hammer guard only */
            searchOffN = 0; drawSearchRoute();
          }
          if (!searchPrevPos || hkDistToRouteM(_sv, [searchPrevPos]) >= 15)
            searchPrevPos = { lat: _sv.lat, lng: _sv.lng }; /* v25 anchor */
          return;
        }
        pendingRoute = { route: route, stops: stops, opts: opts };
        if (routeDrawer) routeDrawer.update(route, stops, opts);
      }
    };
  }

  /* Standalone page used inside the driver app iframe. The page
     itself is only loaded after the driver taps Traffic, so Google
     is still lazy. Its https origin satisfies the key restriction. */
  function standalone(container, view) {
    if (view && view.lang) hkSetLang(view.lang);
    HK_SHARED_ON = true; /* driver app traffic page */
    if (container.__hkStandalone) return container.__hkStandalone;
    injectCss();
    container.classList.add('hk-traffic-overlay', 'hk-show');
    var message = document.createElement('div');
    message.className = 'hk-traffic-msg';
    message.setAttribute('role', 'status');
    container.parentNode.appendChild(message);
    var msgTimerS = null;
    function showMsg2(t, ms){ /* was missing here: search select + Street-View-none threw ReferenceError */
      message.textContent = t; message.classList.add('hk-show');
      if (msgTimerS) clearTimeout(msgTimerS);
      msgTimerS = setTimeout(function(){ message.classList.remove('hk-show'); }, ms || 6000);
    }

    var ctlStack2 = document.createElement('div');
    ctlStack2.className = 'hk-ctl-stack hk-always';
    container.parentNode.appendChild(ctlStack2);
    var fsBtn2 = document.createElement('button');
    fsBtn2.type='button'; fsBtn2.className='hk-traffic-fs hk-show'; fsBtn2.textContent='⛶';
    fsBtn2.title=tt('fullScreen'); fsBtn2.setAttribute('aria-label',tt('fullScreen'));
    var zoomFn2=null;
    var zinBtn2=document.createElement('button'); zinBtn2.type='button'; zinBtn2.className='hk-traffic-zoom'; zinBtn2.textContent='+'; zinBtn2.title=tt('zoomIn'); zinBtn2.setAttribute('aria-label',tt('zoomIn'));
    var zoutBtn2=document.createElement('button'); zoutBtn2.type='button'; zoutBtn2.className='hk-traffic-zoom'; zoutBtn2.textContent='−'; zoutBtn2.title=tt('zoomOut'); zoutBtn2.setAttribute('aria-label',tt('zoomOut'));
    zinBtn2.addEventListener('click',function(){ if(zoomFn2) zoomFn2(1); else showMsg2(tt('trafficLoading'), 3000); });
    zoutBtn2.addEventListener('click',function(){ if(zoomFn2) zoomFn2(-1); else showMsg2(tt('trafficLoading'), 3000); });
    ctlStack2.appendChild(zinBtn2); ctlStack2.appendChild(zoutBtn2);
    ctlStack2.appendChild(fsBtn2);
    var closeBtn2 = document.createElement('button');
    closeBtn2.type='button'; closeBtn2.className='hk-traffic-close'; closeBtn2.textContent='✕';
    closeBtn2.title=tt('backMap'); closeBtn2.setAttribute('aria-label',tt('backMap'));
          closeBtn2.style.display='none'; /* parent app shows its own blue X above the iframe: one X only, never two */ /* top-level: no parent to close */
      ctlStack2.appendChild(closeBtn2);
    fsBtn2.addEventListener('click', function(){
      try{ window.parent.postMessage({ type:'hk-traffic-fullscreen' }, '*'); }catch(e){}
      if(window.parent === window){
        try{ if(document.fullscreenElement) document.exitFullscreen();
             else if(container.parentNode.requestFullscreen) container.parentNode.requestFullscreen().catch(function(){}); }catch(e){}
      }
    });
    closeBtn2.addEventListener('click', function(){
      if(window.parent===window) return;
      try{ window.parent.postMessage({ type:'hk-traffic-close' }, '*'); }catch(e){}
    });
    /* Google can call gm_authFailure AFTER the ready callback
       (bad/referrer-blocked key): the map then sits grey/dead
       while the parent still believes hk-traffic-ready and
       keeps this iframe alive forever. Mirror the load-failure
       catch below whenever auth fails, before or after ready:
       show trafficFail, tell the parent hk-traffic-failed (its
       next Traffic tap then reloads this page fresh), and clear
       the cached standalone so a retry is not handed the dead
       map. Once only, and only for THIS standalone attempt: a
       stale listener from an earlier attempt on the same
       container must not clear or fail a newer one. */
    var standalonePromise = null, standaloneFailed = false;
    var standaloneTeardown = null; /* set once the map machinery exists */
    function failStandalone() {
      document.removeEventListener('hk-google-auth-failure', failStandalone);
      if (standalonePromise && container.__hkStandalone !== standalonePromise)
        return; /* a newer attempt owns the container now */
      container.__hkStandalone = null; /* a retry may load Google again */
      if (standaloneFailed) return; /* catch + auth event: tell parent once */
      standaloneFailed = true;
      if (msgTimerS) { clearTimeout(msgTimerS); msgTimerS = null; } /* must not hide the fail text */
      /* Dead standalone teardown: stop the GPS handler, guard
         interval, follower, traffic refresh and search/pin UI
         instead of leaving them running on the grey map until
         the parent reloads this page. */
      if (standaloneTeardown) { var _td = standaloneTeardown;
        standaloneTeardown = null; try { _td(); } catch (e) {} }
      message.textContent = tt('trafficFail');
      message.classList.add('hk-show');
      if (window.parent !== window) {
        try { window.parent.postMessage({ type: 'hk-traffic-failed' }, '*'); } catch (e) {}
      }
    }
    document.addEventListener('hk-google-auth-failure', failStandalone);
    standalonePromise = loadGoogle().then(function (maps) {
      if (standaloneFailed) return null; /* auth failed after ready, before this ran: build nothing */
      var _vLat = Number(view && view.lat), _vLng = Number(view && view.lng);
      if (!isFinite(_vLat) || Math.abs(_vLat) > 90 || (_vLat === 0 && _vLng === 0)) _vLat = 25.27;
      if (!isFinite(_vLng) || Math.abs(_vLng) > 180 || (_vLat === 25.27 && _vLng === 0)) _vLng = 55.35;
      var state = createGoogleMap(maps, container, {
        lat: _vLat,
        lng: _vLng,
        zoom: TRAFFIC_ZOOM,
        heading: normalizeHeading(view && view.heading)
      });
      /* Free-map behaviour, like the free map: this Google map
         owns its camera. Parent sends GPS position only — never
         camera view. Follow ON pans to the van + heading; ANY
         hand drag/pinch/zoom turns follow OFF permanently until
         the ◎ button. Zoom is never set after initial centre. */
      state.visible = true; /* HEAT: standalone starts visible; pause/hidden flips it */
      if (document.hidden && state.traffic) try { state.traffic.setMap(null); } catch (e) {}
      var follow2 = true;
      var paused2 = false, parentPaused2 = false, hiddenPaused2 = false, pendingMsg2 = null; /* HEAT */
      var guardTimer2 = null; /* HEAT */
      if (document.hidden) { hiddenPaused2 = true; paused2 = true; HK_PAUSED = true; state.visible = false; } /* HEAT: built hidden = paused, visible resumes */
      var gotRealFix2 = !!(view && (view.real || (isFinite(Number(view.lat)) && isFinite(Number(view.lng)) && !(Math.abs(Number(view.lat)-25.27)<1e-9 && Math.abs(Number(view.lng)-55.35)<1e-9)))); /* v10.76 URL coords = phone place even if page drops real flag; Dubai default is not the phone */
      if (!gotRealFix2) { try { state.map.setZoom(10); } catch (e) {} } /* no fix yet: area view, never Dubai street zoom as if the van were there */
      var manualPan2 = false; /* v10.2: hand drag stays until ◎ Back to live */
      var lastManualAt2 = 0;
      try { state.map.setOptions({ draggable: true, gestureHandling: 'greedy' }); } catch (e) {}
      var gesture2 = { touching: false };
      var lastPos = { lat: _vLat, lng: _vLng };
      var lastHeading2 = normalizeHeading(view && view.heading);
      var dot2 = makeVan(maps, state.map, lastPos, view && view.heading);
      /* v10.8: no real GPS yet = no van drawn at the Dubai default.
         The van appears only on the phone's real fix, any country. */
      var dot2Shown = gotRealFix2;
      if(!dot2Shown){ try{ dot2.remove(); }catch(e){} }
      var camCur2 = null, camLastT2 = 0, camSent2 = null, camSentH2 = null; /* HEAT */
      var turnZoom2 = makeTurnZoom(state.map, function(){ return follow2; });
      var vanSnap2 = makeVanSnap(), snapDisp2 = null, lastSpeed2 = null, lastDisp2 = null; /* display-only; v10.80 parent free-map snapped pos */
      var follower2 = makeFollower(function (pos, heading) {
        if (paused2 || document.hidden) return; /* HEAT */
        if (routeDrawer2) routeDrawer2.setHead(pos); /* v10.26 line attached */
        if (!follow2) return;
        dot2.setPositionExact(pos, heading, true); /* v11.03 simple marker van */
        if (gesture2.dragging || gesture2.pinching) { camLastT2 = 0; return; } /* v9.2 */
        lastHeading2 = heading;
        var anch2f = navAnchor(state.map, container, pos, heading); /* v10.28 camera = same smoothed pos as van */
        if (hkCamSkip(camSent2, anch2f, heading, camSentH2)) return; /* HEAT: <2m/<1deg */
        camCur2 = anch2f; camSent2 = anch2f; camSentH2 = heading;
        camMove(state.map, camCur2, heading); /* v10.28 map moves+rotates one frame */
      });
      follower2.setSnapProvider(function (now) { return vanSnap2.posAt(now); });
      follower2.setActive(true);
      follower2.snap(lastPos, view && view.heading);
      var speedPill2 = makeSpeedPill(container.parentNode);
      var jamTime2 = makeJamTime(container.parentNode, null, function (mins) { if (routeDrawer2) routeDrawer2.setAltTrafficMins(mins); }); /* ETA fix */
      var searchHi2 = makeSearchHighlight(maps, state.map);
      var searchPlace2 = null; /* v7.6 ring only until he taps the map */
      /* v10.30 search route line (driver jam): parent sends an
         empty route every 700ms when no delivery/nav run - that
         must not erase the search line. Real route wins. */
      var searchRouteDest2 = null, searchRoutePts2 = null, searchPrevPos2 = null, searchAlts2 = [], searchMainMin2 = 0; /* v25 */
      var searchRouteSeq2 = 0, searchRouteAt2 = 0, searchRouteBusy2 = false, searchOffN2 = 0; /* v22 */ var needRouteAt2 = 0; var jamOpenAt2 = Date.now(); /* v10.90 */
      function chooseSearchAlt2(ai) {
        var a = searchAlts2[ai]; if (!a || !searchRouteDest2) return;
        var old = { pts: searchRoutePts2, min: searchMainMin2 };
        searchRoutePts2 = a.pts; searchMainMin2 = a.min;
        searchAlts2 = searchAlts2.filter(function (x) { return x !== a; }).concat(old.pts ? [old] : []);
        searchOffN2 = 0; searchPrevPos2 = null;
        if (jamTime2) jamTime2.update(maps, lastPos, searchRouteDest2, true); /* ETA fix: alt tap */
        routeDrawer2.update([{ lat: lastPos.lat, lng: lastPos.lng }].concat(searchRoutePts2),
          [{ lat: searchRouteDest2.lat, lng: searchRouteDest2.lng, n: 1, name: searchRouteDest2.name || '', done: false }],
          { alts: searchAlts2, onAlt: function (i2) { chooseSearchAlt2(i2); } });
      }
      var searchRoutePending2 = false;
      function drawSearchRoute2() {
        if (!searchRouteDest2 || !gotRealFix2 || paused2 || document.hidden) return; /* HEAT */
        if (searchRouteBusy2 && Date.now() - searchRouteAt2 < 8000) { searchRoutePending2 = true; return; } /* v10.99 queue while OSRM in flight: restart at 3s starved reroute, line never changed */
        var dest = searchRouteDest2, seq = ++searchRouteSeq2;
        searchRouteAt2 = Date.now(); searchRouteBusy2 = true;
        hkSearchRouteLine({ lat: lastPos.lat, lng: lastPos.lng }, dest)
          .then(function (r) {
            if (seq !== searchRouteSeq2 || searchRouteDest2 !== dest || !r) { if (seq === searchRouteSeq2) { searchRouteBusy2 = false; if (searchRoutePending2) { searchRoutePending2 = false; setTimeout(drawSearchRoute2, 1000); } } return; } /* v10.95 queued reroute retries after fail */
            searchRouteBusy2 = false;
            searchRoutePts2 = r.pts; searchAlts2 = r.alts || []; searchMainMin2 = r.min || 0;
            if (searchRoutePending2) { searchRoutePending2 = false; setTimeout(drawSearchRoute2, 50); } /* v10.95 queued reroute from here now */
            if (paused2 || document.hidden) return; /* HEAT: landed while paused; resume redraws */
            routeDrawer2.update([{ lat: lastPos.lat, lng: lastPos.lng }].concat(r.pts),
              [{ lat: dest.lat, lng: dest.lng, n: 1, name: dest.name || '', done: false }],
              { fallback: r.fallback, alts: searchAlts2, onAlt: function (ai) { chooseSearchAlt2(ai); } });
          });
      }
      var searchEl2 = makeSearch(container.parentNode, function (lat, lng, name) {
        /* v7.6 Jahid: search tap only SHOWS the place zoomed
           (ring + name). NO pin falls by itself — pin drops
           only when he taps the map himself. */
        manualDrag2();
        searchPlace2 = { lat: lat, lng: lng, name: name || '' };
        try { state.map.setCenter({ lat: lat, lng: lng }); state.map.setZoom(17); } catch (e) {}
        searchHi2.show(lat, lng);
        /* Search tap = chosen place: pin card opens NOW with the
           name filled, Save/Add one tap away (ring-only left the
           delivery list empty while the driver thought pin done).
           showPin is defined below; hoisted function declaration. */
        setTimeout(function(){ try{ showPin(lat, lng, name || ''); }catch(e){} }, 350);
        /* v10.30 blue line van -> searched place at once */
        searchRouteDest2 = { lat: lat, lng: lng, name: name || '' };
        searchRoutePts2 = null; searchPrevPos2 = null; drawSearchRoute2();
        showMsg2((name ? name + ' — ' : '') + tt('blueLine'), 6000);
      }, function(){ return lastPos; });
      var sharedEntry2 = hkSharedRegister(maps, state.map);
      var routeDrawer2 = makeRouteDrawer(maps, state.map);
      /* v11.00 Jam SINGLE ENGINE: parent sends ONLY GPS +
         destination stops. Jam owns route fetch, line, van
         snap, alternates and reroute. No parent route mirror,
         no free-map display pos, no competing writers. */
      var engStops2 = [], engPts2 = null, engAlts2 = [], engMainMin2 = 0;
      var engBusy2 = false, engQueued2 = false, engSeq2 = 0, engSig2 = '', engPrev2 = null;
      function engDraw2() {
        if (!engPts2 || searchRouteDest2) return;
        routeDrawer2.update([{ lat: lastPos.lat, lng: lastPos.lng }].concat(engPts2),
          engStops2, { alts: engAlts2, onAlt: function (ai) { chooseEngAlt2(ai); } });
      }
      function chooseEngAlt2(ai) {
        var a = engAlts2[ai]; if (!a) return;
        var old = { pts: engPts2, min: engMainMin2 };
        engPts2 = a.pts; engMainMin2 = a.min;
        engAlts2 = engAlts2.filter(function (x) { return x !== a; }).concat(old.pts ? [old] : []);
        engPrev2 = null; engDraw2();
        var u = engStops2.filter(function (q) { return !q.done; })[0];
        if (u && jamTime2) jamTime2.update(maps, lastPos, u, true);
      }
      function engFetch2() {
        var undone = engStops2.filter(function (q) { return !q.done; });
        if (!undone.length || !gotRealFix2 || paused2 || document.hidden) return;
        if (engBusy2) { engQueued2 = true; return; }
        engBusy2 = true;
        var seq = ++engSeq2, origin = { lat: lastPos.lat, lng: lastPos.lng };
        hkOsrmRoute([origin].concat(undone), true, !!engPts2) /* v11.06 alternates also multi-stop */
          .then(function (r) {
            engBusy2 = false;
            if (seq !== engSeq2) return;
            if (r && r.pts && r.pts.length > 1) {
              engPts2 = r.pts; engAlts2 = r.alts || []; engMainMin2 = r.min || 0;
              engDraw2();
            }
            if (engQueued2) { engQueued2 = false; engFetch2(); }
          });
      }
      function engTurnDist2() {
        var pts = searchRoutePts2 || engPts2;
        if (!pts || pts.length < 3) return null;
        var kx = 111320 * Math.cos(lastPos.lat * Math.PI / 180), cum = 0, started = false;
        var prevB = null;
        for (var i = 0; i + 1 < pts.length && cum < 1200; i++) {
          var a = pts[i], b = pts[i + 1];
          var dx = (b.lng - a.lng) * kx, dy = (b.lat - a.lat) * 111320;
          var seg = Math.hypot(dx, dy); if (seg < 3) continue;
          var dVan = Math.hypot((a.lng - lastPos.lng) * kx, (a.lat - lastPos.lat) * 111320);
          if (!started) { if (dVan > 80 && cum > 0) continue; started = true; }
          var brg = Math.atan2(dx, dy) * 180 / Math.PI;
          if (prevB != null && cum > 20) {
            var dh = Math.abs(((brg - prevB + 540) % 360) - 180);
            if (dh > 35) return cum;
          }
          prevB = brg; cum += seg;
        }
        return null;
      }
      function engOnGps2(data) {
        var stops = (data.stops || []).filter(function (q) {
          return q && isFinite(Number(q.lat)) && isFinite(Number(q.lng));
        }).map(function (q) { return { lat: Number(q.lat), lng: Number(q.lng),
          n: q.n, name: q.name || '', done: !!q.done }; });
        var undone = stops.filter(function (q) { return !q.done; });
        var sig = undone.map(function (q) { return q.lat.toFixed(5) + ',' + q.lng.toFixed(5); }).join('|');
        var changed = sig !== engSig2; engSig2 = sig; engStops2 = stops;
        if (!undone.length) {
          engPts2 = null; engAlts2 = [];
          if (!searchRouteDest2) { routeDrawer2.update([], [], { clear: true }); if (jamTime2) jamTime2.hide(); }
          return;
        }
        if (changed && searchRouteDest2) {
          searchRouteDest2 = null; searchRoutePts2 = null; searchRouteSeq2++; searchRouteBusy2 = false;
        }
        var _etaF = !!(data.etaForce && data.etaForce !== window.__hkEtaForce2);
        if (data.etaForce) window.__hkEtaForce2 = data.etaForce;
        if (!searchRouteDest2 && jamTime2) jamTime2.update(maps, lastPos, undone[0], _etaF);
        if (searchRouteDest2) { /* search line owns Jam; own reroute too */
          if (hkDistToRouteM(lastPos, [searchRouteDest2]) <= 40) {
            searchRouteDest2 = null; searchRoutePts2 = null; searchRouteSeq2++; searchRouteBusy2 = false;
            if (jamTime2) jamTime2.hide();
            routeDrawer2.update([], [], { clear: true });
            engFetch2();
          } else if (searchRoutePts2) {
            var _so = hkDistToRouteM(lastPos, searchRoutePts2, 20);
            var _sopp = engPrev2 ? hkRouteOpposite(lastPos, engPrev2, searchRoutePts2) : false;
            if ((_so > 25 || _sopp) && (Number(data.speedKmh) || 0) > 3) drawSearchRoute2();
            if (!engPrev2 || hkDistToRouteM(lastPos, [engPrev2]) >= 15)
              engPrev2 = { lat: lastPos.lat, lng: lastPos.lng };
          }
          return;
        }
        var off = engPts2 ? hkDistToRouteM(lastPos, engPts2, 20) : 999;
        var opp = (engPts2 && engPrev2) ? hkRouteOpposite(lastPos, engPrev2, engPts2) : false;
        if (off > 25) for (var ai = 0; ai < engAlts2.length; ai++) {
          var ad = hkDistToRouteM(lastPos, engAlts2[ai].pts, 20);
          if (ad < 20 && ad < off - 10) { chooseEngAlt2(ai); off = ad; break; }
        }
        var act = hkEngDecide({ hasDest: true, hasPts: !!engPts2, destChanged: changed,
          offM: off, opposite: opp, speedKmh: Number(data.speedKmh) || 0, busy: engBusy2 });
        if (act === 'fetch') engFetch2();
        else if (act === 'queue') engQueued2 = true;
        else if (changed) engDraw2();
        if (!engPrev2 || hkDistToRouteM(lastPos, [engPrev2]) >= 15)
          engPrev2 = { lat: lastPos.lat, lng: lastPos.lng };
      }

      var layersCtl2 = makeLayers(ctlStack2, maps, state, function (t) {
        showMsg2(t, 5000);
      }, container.parentNode);
      ctlStack2.insertBefore(layersCtl2.btn, fsBtn2);
      var recenter2 = document.createElement('button');
      recenter2.type = 'button';
      recenter2.className = 'hk-traffic-recenter';
      recenter2.textContent = '◎';
      recenter2.title = tt('backLive');
      recenter2.setAttribute('aria-label', tt('backLive'));
      ctlStack2.insertBefore(recenter2, fsBtn2); /* serial: layers/recenter/fs/X, 12px gaps */
      function setFollow2(on) {
        if (on) manualPan2 = false; /* v10.2 only ◎/recenter ends manual pan */
        if (!on) lastManualAt2 = Date.now(); /* v8.2 order bug fix */
        follow2 = on;
        if (on) {
          try { var c0 = state.map.getCenter(); camCur2 = c0 ? { lat: c0.lat(), lng: c0.lng() } : null; } catch (e) { camCur2 = null; }
          camSent2 = null; /* HEAT */
          follower2.setActive(!paused2 && !document.hidden); /* HEAT */
        } else {
          follower2.setActive(false); /* HEAT: manual = no follower/camera work */
          turnZoom2.userZoom(); /* HEAT: stop turn-zoom interval */
        }
        recenter2.classList.toggle('hk-show', !on);
        try { window.parent.postMessage(
          { type: on ? 'hk-traffic-live' : 'hk-traffic-manual' }, '*'); } catch (e) {}
      }
      function manualDrag2() {
        manualPan2 = true; lastManualAt2 = Date.now();
        if (follow2) setFollow2(false);
        recenter2.classList.add('hk-show'); /* Back to live appears */
      }
      var zoomGuard2Until = 0; var userZoomed2 = false; zoomFn2=function(d){ userZoomed2=true; turnZoom2.userZoom();
        /* v10.36 after rotate/move: zoom in place, wide range;
           follow band clamp made +/- do nothing when inspecting */
        if(!follow2 || manualPan2){ state.map.setZoom(Math.max(3,Math.min(20,(state.map.getZoom()||LIVE_ZOOM)+d))); return; }
        state.map.setZoom(Math.max(FOLLOW_ZOOM_MIN,Math.min(FOLLOW_ZOOM_MAX,(state.map.getZoom()||LIVE_ZOOM)+d))); /* v10.27 300-500m ahead band */
        if(follow2 && !manualPan2){ camCur2=null; camSent2=null; /* HEAT */
          try{ var _fp2=follower2.current(); if(_fp2) camMove(state.map, navAnchor(state.map, container, _fp2, follower2.heading()), follower2.heading()); }catch(e){}
        } }; /* v10.28 +/- zoom: follow stays, van lower-third, map+van keep moving */
      function centerOnDot2(heading, zoomStreet) {
        snapDisp2 = vanSnap2.fix(lastDisp2 || lastPos,
          (lastDisp2 && lastDisp2.heading != null) ? lastDisp2.heading :
            (heading != null ? heading : lastHeading2), lastSpeed2,
          routeDrawer2 ? routeDrawer2.routePts() : null, Date.now());
        var disp2 = snapDisp2 || lastDisp2 || lastPos; /* v10.80 on line even if Jam snap cannot fire */
        var dispH2 = (snapDisp2 && snapDisp2.heading != null) ? snapDisp2.heading :
          ((lastDisp2 && lastDisp2.heading != null) ? lastDisp2.heading : heading);
        if (dispH2 != null && isFinite(Number(dispH2))) lastHeading2 = normalizeHeading(dispH2);
        follower2.snap(disp2, dispH2);
        try {
          if (zoomStreet) {
            zoomGuard2Until = Date.now() + 2500; userZoomed2 = false; /* v10.90 slow zoom_changed after 800ms marked userZoomed = stuck city zoom */
            state.map.setZoom(LIVE_ZOOM); /* v10.24 dot: 200-300m on van */
            if (state.traffic && !paused2 && !document.hidden) state.traffic.setMap(state.map); /* HEAT */
          }
          camCur2 = navAnchor(state.map, container, disp2, lastHeading2);
          camSent2 = camCur2; camSentH2 = lastHeading2; /* HEAT */
          state.map.setCenter(camCur2); /* van lower-third at final zoom */
          if (dispH2 != null && typeof state.map.setHeading === 'function') {
            state.map.setHeading(normalizeHeading(dispH2));
          }
        } catch (e) {}
      }
      recenter2.addEventListener('click', function () {
        setFollow2(true);
        centerOnDot2(null, true);
      });
      /* ONE van marker only (dot2 above). Pin is a separate RED
         marker shown HERE in the Google map with its own
         Save / Add-delivery card — tapping never leaves this
         map or returns to the old location. */
      var pinMarker = null, pinPos = null, pinClickAt = 0;
      var pinCard = document.createElement('div');
      pinCard.className = 'hk-pin-card';
      pinCard.innerHTML = '<div style="font-weight:800">' + escA(tt('newPin')) + '</div>' +
        '<input type="text" maxlength="80" placeholder="' + escA(tt('pinNamePh')) + '" />' +
        '<div class="hk-pin-row">' +
        '<button type="button" class="hk-pin-save">' + escA(tt('savePin')) + '</button>' +
        '<button type="button" class="hk-pin-del">' + escA(tt('addDelivery')) + '</button>' +
        '<button type="button" class="hk-pin-cancel">✕</button></div>' +
        '<div class="hk-pin-row hk-pin-delete-row" style="margin-top:8px;display:none"><button type="button" class="hk-pin-delete" style="background:#c62828;color:#fff">' + escA(tt('deletePin')) + '</button></div>' +
        '<div class="hk-pin-done" style="display:none;color:#0b5fa5;font-weight:800;margin-top:8px"></div>';
      container.parentNode.appendChild(pinCard);
      var pinInput = pinCard.querySelector('input');
      var pinDone = pinCard.querySelector('.hk-pin-done');
      var pinDeleteRow = pinCard.querySelector('.hk-pin-delete-row');
      var pinSent = {}; var pinAckTimer = null;
      function showPin(lat, lng, name) {
        /* v7.6: pin from his own map tap. Near the searched
           place -> its name pre-fills; ring goes away. */
        if (!name && searchPlace2 && hkDistKm(searchPlace2, { lat: lat, lng: lng }) < 0.3)
          name = searchPlace2.name;
        searchPlace2 = null; searchHi2.clear();
        message.classList.remove('hk-show');
        /* Pinning = inspecting this exact place: stop follow so
           GPS recentering cannot carry the map (and pin) away
           while the driver names/saves it. ◎ resumes follow. */
        manualDrag2();
        pinSent = {};
        if (pinDeleteRow) pinDeleteRow.style.display = 'none'; /* Delete only after Save/Add succeeds in THIS card: a fresh tap near a saved pin must not delete that saved pin */
        pinPos = { lat: lat, lng: lng }; pinPos.at = Date.now();
        if (!pinMarker) {
          pinMarker = new maps.Marker({ map: state.map, position: pinPos,
            zIndex: 1000, title: tt('newPin') });
        } else { pinMarker.setPosition(pinPos); pinMarker.setMap(state.map); }
        if (pinInput) pinInput.value = name || ''; /* old pin name must not ride to a new pin */
        pinDone.style.display = 'none';
        pinCard.classList.add('hk-show');
        /* exact tap point stays visible; camera does not move */
        try { window.parent.postMessage({ type: 'hk-traffic-pin',
          lat: lat, lng: lng }, '*'); } catch (e) {}
      }
      function sendPin(kind) {
        if (!pinPos) return;
        var _pn = pinInput.value.trim().slice(0, 80);
        if (pinSent[kind] === _pn) return; /* double-tap same name: no duplicate; renamed pin may save again */
        pinSent[kind] = _pn;
        try { window.parent.postMessage({ type: kind,
          lat: pinPos.lat, lng: pinPos.lng,
          name: _pn }, '*'); } catch (e) {}
        /* Do NOT claim saved yet: parent acks only after the pin
           is really in its list. No ack in 3s = allow retry. */
        pinDone.textContent = '…';
        pinDone.style.display = 'block';
        clearTimeout(pinAckTimer);
        pinAckTimer = setTimeout(function(){
          if (pinSent[kind] === _pn) { delete pinSent[kind];
            pinDone.textContent = tt('pinRetry'); }
        }, 3000);
      }
      pinCard.querySelector('.hk-pin-save').addEventListener('click', function () { sendPin('hk-traffic-pin-save'); });
      pinCard.querySelector('.hk-pin-del').addEventListener('click', function () { sendPin('hk-traffic-pin-delivery'); });
      pinCard.querySelector('.hk-pin-delete').addEventListener('click', function () {
        /* Delete only what THIS card saved/added (pinSent):
           parent removes that pin + delivery stop at these coords. */
        if (!Object.keys(pinSent).length) return;
        if (pinPos) { try { window.parent.postMessage({ type: 'hk-traffic-pin-delete',
          lat: pinPos.lat, lng: pinPos.lng }, '*'); } catch (e) {} }
        pinCard.classList.remove('hk-show');
        if (pinMarker) pinMarker.setMap(null);
        pinPos = null; pinSent = {};
        manualDrag2(); /* v10.16 pin done: map stays, live/dot tap returns */
      });
      pinCard.querySelector('.hk-pin-cancel').addEventListener('click', function () {
        pinCard.classList.remove('hk-show');
        if (pinMarker) pinMarker.setMap(null);
        pinPos = null;
        manualDrag2(); /* v10.16 pin cancelled: map stays until live/dot tap */
      });
      /* projection fallback if Google click does not fire */
      var projOverlay = null;
      try {
        projOverlay = new maps.OverlayView();
        projOverlay.onAdd = function () {};
        projOverlay.draw = function () {};
        projOverlay.setMap(state.map);
      } catch (e) { projOverlay = null; }
      watchManual(container, gesture2, manualDrag2,
        function (x, y) {
          if (window.__hkSharedTapAt && Date.now() - window.__hkSharedTapAt < 800) return; /* shared star tap */
          var tapAt = Date.now();
          setTimeout(function () {
            if (pinClickAt >= tapAt) return; /* Google click handled it */
            try {
              var proj = projOverlay && projOverlay.getProjection();
              var rect = container.getBoundingClientRect();
              if (!proj) return;
              var ll = proj.fromContainerPixelToLatLng(
                new maps.Point(x - rect.left, y - rect.top));
              if (ll) showPin(ll.lat(), ll.lng());
            } catch (e) {}
          }, 350);
        }, function (d, zDelta, rotating) {
          if (zDelta) userZoomed2 = true; /* v10.95 hand pinch */
          turnZoom2.userZoom(); /* v10.36 hand wins over turn zoom */
          var wasManual2 = !follow2 || manualPan2;
          if (rotating) manualDrag2(); /* hand rotate stays until dot */
          try {
            var h2 = normalizeHeading((state.map.getHeading() || 0) - (d || 0));
            if ((wasManual2 || rotating) && zDelta) {
              var z2 = Math.max(3, Math.min(20, (state.map.getZoom() || LIVE_ZOOM) + zDelta));
              userZoomed2 = true;
              if (state.map.moveCamera) state.map.moveCamera({ heading: h2, zoom: z2 });
              else { state.map.setHeading(h2); state.map.setZoom(z2); }
            } else if (d) state.map.setHeading(h2);
          } catch (e) {}
        }); /* v10.29/v10.36 two-finger rotate + manual pinch zoom */
      maps.event.addListener(state.map, 'click', function (e) {
        if (!e || !e.latLng) return;
        if (window.__hkSharedTapAt && Date.now() - window.__hkSharedTapAt < 800) return; /* shared star tap */
        if (!gesture2.lastTapAt || Date.now() - gesture2.lastTapAt > 700) return;
        gesture2.lastTapAt = 0;
        pinClickAt = Date.now();
        showPin(e.latLng.lat(), e.latLng.lng());
      });
      maps.event.addListener(state.map, 'dragstart', function () { if (gesture2.pinching || Date.now() - (gesture2.pinchAt || 0) < 1500) return; manualDrag2(); }); /* v10.27 pinch fires dragstart: was killing follow, map froze, trail behind */
      maps.event.addListener(state.map, 'zoom_changed', function () {}); /* v10.95 userZoomed2 = hand only (+/-/pinch); zoom_changed also fires for our heal/turn zoom, latching it stuck Jam at city zoom */ /* v10.28 pinch zoom: follow stays, NO clamp fight */
      /* zoom never set programmatically => any zoom change = hand */
      /* zoom_changed also fires on fullscreen resize: never kill follow (van would drive off). Drag/pinch-drag handled by watchManual/dragstart. */
      /* HEAT: true pause. Parent hk-traffic-pause and document.hidden
         both stop follower, guard interval, speed pill, turn-zoom,
         traffic layer and all new fetches (HK_PAUSED/hkHeatOff);
         GPS/route messages store latest only. Resume (parent resume
         and/or visible, whichever source cleared last) restarts
         everything and processes the stored latest message once. */
      function startGuard2() {
        if (guardTimer2 || paused2) return;
        guardTimer2 = setInterval(function () { /* HEAT: 700ms -> 2000ms */
          if (standaloneFailed || paused2 || document.hidden) return; /* HEAT */
          if (gesture2.touching && Date.now() - (gesture2.touchAt || 0) > 2500)
            { gesture2.touching = false; gesture2.dragging = false; gesture2.pinching = false; }
          if (gesture2.dragging || gesture2.pinching) return;
          try {
            if (follow2) {
              var cc3 = state.map.getCenter();
              if (cc3) {
                var _gp = follower2.current() || snapDisp2 || lastPos;
                var anch3 = navAnchor(state.map, container, _gp, follower2.heading());
                var dy3 = (anch3.lat - cc3.lat()) * 111320;
                var dx3 = (anch3.lng - cc3.lng()) * 111320 * Math.cos(_gp.lat * Math.PI / 180);
                if (Math.hypot(dx3, dy3) > 140) { camCur2 = anch3; camSent2 = anch3; camSentH2 = follower2.heading(); camMove(state.map, camCur2, camSentH2); }
              }
            }
          } catch (e) {}
        }, 2000);
      }
      function stopGuard2() { if (guardTimer2) { clearInterval(guardTimer2); guardTimer2 = null; } }
      function applyPause2() {
        var eff = parentPaused2 || hiddenPaused2;
        if (eff && !paused2) {
          paused2 = true; HK_PAUSED = true; state.visible = false;
          try { if (state.traffic) state.traffic.setMap(null); } catch (e) {}
          follower2.setActive(false);
          if (speedPill2 && speedPill2.stop) speedPill2.stop();
          turnZoom2.userZoom();
          stopGuard2();
        } else if (!eff && paused2) {
          paused2 = false; HK_PAUSED = false; state.visible = true;
          try { if (state.trafficOn && state.traffic && !document.hidden) state.traffic.setMap(state.map); } catch (e) {}
          startGuard2();
          if (dot2 && dot2.resume) dot2.resume();
          hkSharedLoadT(); /* HEAT: throttled/in-flight guarded */
          if (searchRouteDest2 && searchRoutePts2)
            routeDrawer2.update([{ lat: lastPos.lat, lng: lastPos.lng }].concat(searchRoutePts2),
              [{ lat: searchRouteDest2.lat, lng: searchRouteDest2.lng, n: 1, name: searchRouteDest2.name || '', done: false }],
              { alts: searchAlts2, onAlt: function (ai) { chooseSearchAlt2(ai); } });
          else if (searchRouteDest2 && !searchRoutePts2) drawSearchRoute2();
          if (follow2) follower2.setActive(true);
          var pm = pendingMsg2; pendingMsg2 = null;
          if (pm) onStandaloneMessage({ source: window.parent, data: pm }); /* latest only, once */
        }
      }
      function onVisChange2() { hiddenPaused2 = !!document.hidden; applyPause2(); } /* HEAT */
      document.addEventListener('visibilitychange', onVisChange2);
      function onStandaloneMessage(event) {
        if (standaloneFailed) return; /* dead map: GPS must not drive it */
        if (event.source !== window.parent) return;
        var data = event && event.data;
        if (!data) return;
        /* Old camera-sync messages are ignored completely. */
        if (data.type === 'hk-traffic-view') return;
        if (data.type === 'hk-traffic-thermal') { hkSetThermal(data.thermal); return; } /* v10.71 eco */
        if (data.type === 'hk-traffic-pause') { parentPaused2 = true; applyPause2(); return; } /* HEAT: true pause */
        if (data.type === 'hk-traffic-resume') { if (data.thermal != null) hkSetThermal(data.thermal); parentPaused2 = false; applyPause2(); return; } /* HEAT: resume if not hidden */
        if (data.type === 'hk-traffic-clear-places') {
          try { localStorage.removeItem('hk_shared_places_v1'); } catch(e) {}
          try { localStorage.removeItem('hk_recent_places'); } catch(e) {}
          HK_SHARED_CACHE = []; try { hkSharedDrawAll(); } catch(e) {}
          return;
        }
        if (data.type === 'hk-traffic-pin-ack') {
          clearTimeout(pinAckTimer);
          pinDone.textContent = tt(data.kind === 'hk-traffic-pin-delivery' ? 'addedDelivery' : 'pinSaved');
          pinDone.style.display = 'block';
          if (pinDeleteRow) pinDeleteRow.style.display = '';
          return;
        }
        if (data.thermal != null) hkSetThermal(data.thermal); /* v10.71 eco: thermal rides GPS/recenter */
        if (data.type !== 'hk-traffic-gps' &&
            data.type !== 'hk-traffic-recenter' &&
            data.type !== 'hk-traffic-route') return;
        if (paused2) { pendingMsg2 = data; return; } /* HEAT: store latest only, no processing */
        /* Delivery route line + numbered stops, updated live with
           every GPS message from the parent. */
        if ((data.route || data.stops) && !data.engine) { /* v11.00 engine: Jam owns route */
          { /* v10.36 jam minutes to next stop. Origin = THIS
               message's fix: lastPos here is still the previous
               tick (or the Dubai default on the first tick), so
               the pill quoted minutes from the wrong place. */
            var _jd2 = searchRouteDest2 || null;
            if (!_jd2 && data.stops) for (var _j2 = 0; _j2 < data.stops.length; _j2++)
              if (!data.stops[_j2].done) { _jd2 = data.stops[_j2]; break; }
            if (!_jd2 && data.route && data.route.length > 1) _jd2 = data.route[data.route.length - 1];
            var _origin2 = (data.real !== false && isFinite(Number(data.lat)) && isFinite(Number(data.lng)))
              ? { lat: Number(data.lat), lng: Number(data.lng) }
              : (gotRealFix2 ? lastPos : null);
            var _etaForce2 = !!(data.etaForce && data.etaForce !== window.__hkEtaForce2);
            if (data.etaForce) window.__hkEtaForce2 = data.etaForce;
            if (_origin2) jamTime2.update(maps, _origin2, _jd2, _etaForce2);
          }
          if (data.route && data.route.length > 1) {
            /* real delivery/nav route replaces the search line */
            searchRouteDest2 = null; searchRoutePts2 = null; searchRouteSeq2++; searchRouteBusy2 = false;
            routeDrawer2.update(data.route, data.stops,
              { fallback: !!data.fallback, rerouting: !!data.rerouting, alts: data.alts || [],
                onAlt: function (ai) { try { parent.postMessage({ type: 'hk-traffic-alt', i: ai }, '*'); } catch (e) {} } });
          } else if (data.route === null && !searchRouteDest2 && routeDrawer2 && !routeDrawer2.hasLine() && Date.now() - needRouteAt2 > 3000) { needRouteAt2 = Date.now(); try { parent.postMessage({ type: 'hk-traffic-need-route' }, '*'); } catch (e) {} } /* v10.90 route:null but this Jam never got the line */
          else if (!searchRouteDest2 && data.route !== null) { /* v10.88 route:null = unchanged, keep line */
            routeDrawer2.update(data.route, data.stops,
              { fallback: !!data.fallback, clear: !!data.clear, rerouting: !!data.rerouting, alts: data.alts || [],
                onAlt: function (ai) { try { parent.postMessage({ type: 'hk-traffic-alt', i: ai }, '*'); } catch (e) {} } });
          } else {
            var _cur2 = (data.real !== false && isFinite(Number(data.lat)) && isFinite(Number(data.lng)))
              ? { lat: Number(data.lat), lng: Number(data.lng) } : lastPos;
            if (hkDistToRouteM(_cur2, [searchRouteDest2]) <= 40) {
              /* v10.43 reached searched place: line+pill gone, no leftover behind */
              searchRouteDest2 = null; searchRoutePts2 = null; searchRouteSeq2++; searchRouteBusy2 = false;
              if (jamTime2) jamTime2.hide();
              routeDrawer2.update([], [], { clear: true }); /* v10.54 reached searched place */
            } else {
              var _offS2 = searchRoutePts2 ? hkDistToRouteM(_cur2, searchRoutePts2, 20) : 0;
              searchOffN2 = _offS2 > 25 ? 2 : 0; /* v10.88 >25m other road: ONE fix instant */
              var _busyOk2 = !searchRouteBusy2 || Date.now() - searchRouteAt2 > 13000;
              var _onAlt2 = -1;
              if (_offS2 > 25) for (var _ai2 = 0; _ai2 < searchAlts2.length; _ai2++) {
                var _ad2 = hkDistToRouteM(_cur2, searchAlts2[_ai2].pts, 20);
                if (_ad2 < 20 && _ad2 < _offS2 - 10) { _onAlt2 = _ai2; break; }
              }
              if (_onAlt2 >= 0) chooseSearchAlt2(_onAlt2);
              else if (((searchRoutePts2 && searchOffN2 >= 2) ||
                  (searchRoutePts2 && hkRouteOpposite(_cur2, searchPrevPos2, searchRoutePts2))) &&
                  Date.now() - searchRouteAt2 >= ((_offS2 > 25) ? 3000 : 15000) &&
                  (_offS2 > 25 || _busyOk2)) { /* v10.88 >25m parallel/other road: reroute now, no 15s floor */
                searchOffN2 = 0; drawSearchRoute2();
              }
            }
            if (!searchPrevPos2 || hkDistToRouteM(_cur2, [searchPrevPos2]) >= 15)
              searchPrevPos2 = { lat: _cur2.lat, lng: _cur2.lng };
          }
        }
        turnZoom2.update(data.engine ? engTurnDist2() : (data.turnDistM != null ? Number(data.turnDistM) : null)); /* v11.00 own-route turn */
        var lat = Number(data.lat), lng = Number(data.lng);
        var firstReal2 = false, bigJump2 = false;
        if (data.real === false) { /* v10.6 no phone fix yet: never feed Dubai default as GPS */ }
        else if (isFinite(lat) && isFinite(lng)) {
          var _dy2 = (lat - lastPos.lat) * 111320;
          var _dx2 = (lng - lastPos.lng) * 111320 * Math.cos(lastPos.lat * Math.PI / 180);
          bigJump2 = Math.hypot(_dx2, _dy2) > 50000; /* country change */
          if (data.real && !gotRealFix2) { gotRealFix2 = true; firstReal2 = true; }
          var _mvDist2 = Math.hypot((lat - lastPos.lat) * 111320, (lng - lastPos.lng) * 111320 * Math.cos(lat * Math.PI / 180));
          var _mvHead2 = _mvDist2 >= 12 ? normalizeHeading(Math.atan2((lng - lastPos.lng) * Math.cos(lat * Math.PI / 180), lat - lastPos.lat) * 180 / Math.PI) : null; /* v10.95 travel bearing truth */
          lastPos = { lat: lat, lng: lng }; /* raw GPS: ETA/reroute/off-route keep this */
          lastSpeed2 = data.speedKmh;
          /* v10.80 van snap like free map: parent sends its
             display-snapped pos + road heading. Jam routePts is
             trimmed/stale/fallback-null, so Jam-only snap often
             never fired = van off line, tilted, line behind. */
          if (data.engine) engOnGps2(data); /* v11.00 single engine: route/reroute/ETA here */
          lastDisp2 = (!data.engine && isFinite(Number(data.dispLat)) && isFinite(Number(data.dispLng)))
            ? { lat: Number(data.dispLat), lng: Number(data.dispLng),
                heading: (data.dispHeading != null && isFinite(Number(data.dispHeading))) ? Number(data.dispHeading) : null }
            : null;
          var _vanIn2 = lastDisp2 || lastPos;
          var _vanH2 = (lastDisp2 && lastDisp2.heading != null) ? lastDisp2.heading : data.heading;
          /* v10.95 heading reversed fix: parent dispHeading = route
             heading; on other/return road nose pointed route-way,
             opposite travel. Real movement bearing wins at speed. */
          if (_mvHead2 != null && Number(data.speedKmh) > 8 &&
              (_vanH2 == null || Math.abs(((_mvHead2 - Number(_vanH2) + 540) % 360) - 180) > 60))
            _vanH2 = _mvHead2;
          var _fixTs2 = (data.fixTs && Math.abs(Date.now() - data.fixTs) < 10000) ? data.fixTs : Date.now(); /* v10.94 */
          snapDisp2 = vanSnap2.fix(_vanIn2, _vanH2, data.speedKmh,
            routeDrawer2 ? routeDrawer2.routePts() : null, _fixTs2);
          var disp2 = snapDisp2 || _vanIn2;
          var dispH2 = (snapDisp2 && snapDisp2.heading != null) ? snapDisp2.heading : _vanH2;
          /* v10.81 nose along route segment, never stale north.
             Driving opposite the line (>120deg at speed) keeps
             travel heading until reroute lands. */
          var _rb2 = (dispH2 == null) ? hkRouteBearing(disp2, data.engine
            ? (searchRoutePts2 || engPts2)
            : ((data.route && data.route.length > 1) ? data.route
            : (searchRoutePts2 || (routeDrawer2 ? routeDrawer2.routePts() : null)))) : null; /* v10.94 one heading writer: route-bearing flip each msg = dance */
          if (_rb2 != null) {
            var _sp2 = Number(data.speedKmh) || 0;
            var _dh2 = Math.abs(((_rb2 - Number(dispH2 || 0) + 540) % 360) - 180);
            if (!(_sp2 > 8 && _dh2 > 120)) dispH2 = _rb2;
          }
          if(!dot2Shown){ dot2Shown = true; dot2 = makeVan(maps, state.map, disp2, dispH2); if(data.van) dot2.setVan(data.van); }
          follower2.fix(disp2, dispH2, data.speedKmh, _fixTs2); /* v10.94 always track, even inspecting */
          /* v10.33 raw head removed: follower smoothed head only */
          if (searchRouteDest2 && !searchRoutePts2) drawSearchRoute2(); /* v10.30 */
          if (!follow2 && dot2) { dot2.setPosition(disp2); dot2.setHeading(dispH2); }
          if (!follow2 && routeDrawer2) routeDrawer2.setHead(disp2); /* HEAT: manual head per message, follower off */
          if ((firstReal2 || bigJump2) && !pinPos && !manualPan2) { /* v10.16 manual view never yanked */
            /* v10.6 first real fix / new country: street zoom on
               the phone wherever it is, even if he had zoomed
               out to world looking for it. */
            userZoomed2 = false;
            if (!follow2) setFollow2(true);
            centerOnDot2(data.heading, true);
          }
        }
        if (data.van && dot2) dot2.setVan(data.van);
        if (data.speedKmh != null && data.real !== false) speedPill2.set(data.speedKmh);
        else if ('speedKmh' in data || data.real === false) speedPill2.set(null); /* stale/no-fix: last speed must not stay live */
        if (data.type === 'hk-traffic-recenter') {
          setFollow2(true);
          /* No real fix yet: do not street-zoom the Dubai default
             as if the van were there; first real fix centres. */
          if (gotRealFix2) centerOnDot2(data.heading, true);
          return;
        }
        /* GPS update: follower glides van+camera together in
           follow. If follow was turned off (drag/pin/search) and
           the van has left the screen with no hand on the map for
           15s and no pin card open, come back to the van — while
           driving it must never just disappear. ◎ resumes sooner. */
        if (gesture2.touching && Date.now() - (gesture2.touchAt || 0) > 2500)
          { gesture2.touching = false; gesture2.dragging = false; gesture2.pinching = false; }
        if (gesture2.dragging || gesture2.pinching) lastManualAt2 = Date.now();
        /* v10.16: no edge/timer auto return — only live/dot tap. */
        if (follow2 && !gesture2.dragging && !gesture2.pinching) {
          try {
            /* v8.9 Google-like: jam lines on, street zoom, centred */
            if (state.trafficOn && state.traffic && !paused2 && !document.hidden &&
                state.traffic.getMap() !== state.map)
              state.traffic.setMap(state.map); /* HEAT: never re-attach while paused/hidden */
            if (!userZoomed2 && !manualPan2 && (state.map.getZoom() < 16.0 || state.map.getZoom() > 17.8)) turnZoom2.to(TRAFFIC_ZOOM); /* v10.95 smooth heal to stable street 17.2, never instant city<->street jump; hand zoom/pan wins */
            var cc2 = state.map.getCenter();
            var anch2 = navAnchor(state.map, container, follower2.current() || lastPos, lastHeading2); /* v10.33 */
            var dy2 = (anch2.lat - cc2.lat()) * 111320;
            var dx2 = (anch2.lng - cc2.lng()) * 111320 * Math.cos(lastPos.lat * Math.PI / 180);
            if (Math.hypot(dx2, dy2) > 140) { /* v10.27 no camera snap while driving */
              camCur2 = anch2; camSent2 = anch2; camSentH2 = lastHeading2; /* HEAT */
              camMove(state.map, camCur2, lastHeading2); /* v10.29 heading too */
            }
          } catch (e) {}
        }
      }
      window.addEventListener('message', onStandaloneMessage);
      setFollow2(true); /* start following: ◎ hidden, van centred */
      if (gotRealFix2) centerOnDot2(view && view.heading, true); /* v10.90 Jam opens street zoom on van, never city */
      /* v10.16: guard only keeps camera centred while following;
         manual view is never pulled back to live. */
      startGuard2(); /* HEAT: guard 2000ms, stopped while paused/hidden */
      standaloneTeardown = function () {
        window.removeEventListener('message', onStandaloneMessage);
        document.removeEventListener('visibilitychange', onVisChange2); /* HEAT */
        stopGuard2(); pendingMsg2 = null; paused2 = false; HK_PAUSED = false; /* HEAT */
        try { follower2.setActive(false); } catch (e) {}
        try { turnZoom2.userZoom(); } catch (e) {} /* stops its interval */
        searchRouteSeq2++; searchRouteBusy2 = false; engSeq2++; engQueued2 = false; /* in-flight route draw lands nowhere */
        try { jamTime2.hide(); } catch (e) {}
        try { speedPill2.set(null); } catch (e) {}
        if (searchEl2) searchEl2.style.display = 'none'; /* no Places spend from a dead map */
        pinCard.classList.remove('hk-show'); pinPos = null; pinSent = {};
        if (pinMarker) { try { pinMarker.setMap(null); } catch (e) {} }
        hkSharedUnregister(sharedEntry2); sharedEntry2 = null;
        if (dot2) { try { dot2.remove(); } catch (e) {} }
        if (state.destroy) state.destroy(); /* traffic interval + visibility listener */
      };
      return state;
    }).then(function (state) {
      /* Tell the driver app the Jam map really loaded, so a
         failed first load (offline) is retried on reopen
         instead of the kept-alive iframe staying dead. */
      if (state && !standaloneFailed && window.parent !== window) { /* auth may have failed after build */
        try { window.parent.postMessage({ type: 'hk-traffic-ready' }, '*'); } catch (e) {}
      }
      return state;
    }).catch(function () {
      failStandalone();
      return null;
    });
    container.__hkStandalone = standalonePromise;
    if (standaloneFailed) container.__hkStandalone = null;
    return standalonePromise;
  }

  window.HKTraffic = { attach: attach, standalone: standalone, placesSearch: hkGooglePlaces, trafficTime: hkTrafficTime, _engDecide: hkEngDecide, _osrmRoute: hkOsrmRoute,
    clearSharedCache: function () { HK_SHARED_CACHE = []; HK_SHARED_AT = 0;
      try { localStorage.removeItem('hk_shared_places_v1'); } catch (e) {}
      try { localStorage.removeItem('hk_recent_places'); } catch (e) {}
      hkSharedDrawAll(); } };
})();
