// Discord visitor tracker (via Cloudflare Worker)
//  - 방문 알림: 세션당 1회 (/visit)
//  - 세션 요약: 본 페이지·프로젝트·머문 시간을 사이트를 떠날 때 전송 (/summary)
//  - 내 방문 제외: 주소 뒤에 ?notrack 을 붙여 한 번 접속하면 이 브라우저는 이후 알림 없음 (?track 으로 해제)
(function () {
  var ENDPOINT = "https://discord-notifier.ford6313.workers.dev";

  var store = function (storage, key, value) {
    try {
      if (value === undefined) return storage.getItem(key);
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
    } catch (e) {}
    return null;
  };

  // ---------------------------------------------------------------
  // 1. 내 방문 제외 (?notrack / ?track)
  // ---------------------------------------------------------------
  var params = new URLSearchParams(location.search);
  if (params.has("notrack") || params.has("track")) {
    store(localStorage, "visitor_notrack", params.has("notrack") ? "1" : null);
    console.info(params.has("notrack") ? "[visitor] 이 브라우저는 방문 알림에서 제외됩니다." : "[visitor] 방문 알림 제외가 해제되었습니다.");
    params.delete("notrack");
    params.delete("track");
    var query = params.toString();
    history.replaceState(history.state, "", location.pathname + (query ? "?" + query : "") + location.hash);
  }
  if (store(localStorage, "visitor_notrack") === "1") return;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") return;

  // ---------------------------------------------------------------
  // 2. 봇 거르기
  // ---------------------------------------------------------------
  var ua = navigator.userAgent;
  if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|python|curl|wget/i.test(ua)) return;

  // ---------------------------------------------------------------
  // 3. 기기 / OS / 브라우저 판별 (앱 내 브라우저 포함)
  // ---------------------------------------------------------------
  var isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var device = "Desktop (PC)";
  if (isIPad || /Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) device = "Tablet";
  else if (/Mobi|Android|iPhone/i.test(ua)) device = "Mobile";

  if (isIPad) device += " / iPadOS";
  else if (/iPhone/i.test(ua)) device += " / iOS";
  else if (/Android/i.test(ua)) device += " / Android";
  else if (/Macintosh/i.test(ua)) device += " / macOS";
  else if (/Windows/i.test(ua)) device += " / Windows";
  else if (/CrOS/i.test(ua)) device += " / ChromeOS";
  else if (/Linux/i.test(ua)) device += " / Linux";

  var browser = "기타 브라우저";
  var browsers = [
    [/KAKAOTALK/i, "카카오톡 앱"],
    [/LinkedInApp/i, "LinkedIn 앱"],
    [/Instagram/i, "Instagram 앱"],
    [/FBAN|FBAV|FB_IAB/i, "Facebook 앱"],
    [/NAVER\(inapp|NAVER\//i, "네이버 앱"],
    [/DaumApps/i, "다음 앱"],
    [/\bLine\//i, "LINE 앱"],
    [/Slack/i, "Slack 앱"],
    [/Discord/i, "Discord 앱"],
    [/Whale/i, "Naver Whale"],
    [/SamsungBrowser/i, "Samsung Internet"],
    [/Edg(e|A|iOS)?\//i, "Microsoft Edge"],
    [/OPR\/|Opera/i, "Opera"],
    [/FxiOS|Firefox/i, "Firefox"],
    [/CriOS|Chrome/i, "Chrome"],
    [/Safari/i, "Safari"]
  ];
  for (var i = 0; i < browsers.length; i++) {
    if (browsers[i][0].test(ua)) { browser = browsers[i][1]; break; }
  }

  var post = function (path, data, useBeacon) {
    var body = JSON.stringify(data);
    // text/plain → CORS 사전 요청 없이 전송, 페이지를 떠나는 중에도 전송되도록 sendBeacon 우선
    if (useBeacon && navigator.sendBeacon) {
      try {
        if (navigator.sendBeacon(ENDPOINT + path, new Blob([body], { type: "text/plain" }))) return;
      } catch (e) {}
    }
    fetch(ENDPOINT + path, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: body,
      keepalive: true
    }).catch(function () {});
  };

  // ---------------------------------------------------------------
  // 4. 세션 상태 (같은 탭 안에서 페이지를 옮겨도 유지)
  // ---------------------------------------------------------------
  var SESSION_KEY = "visitor_session";
  var session = null;
  try { session = JSON.parse(store(sessionStorage, SESSION_KEY) || "null"); } catch (e) {}
  var isNewSession = !session;
  if (isNewSession) {
    session = {
      sid: Math.random().toString(36).slice(2, 8),
      start: Date.now(),
      entry: location.href,
      title: document.title || "Jay Portfolio",
      referrer: document.referrer || "",
      pages: [],
      projects: {},
      order: [],
      sentSig: ""
    };
  }
  var save = function () { store(sessionStorage, SESSION_KEY, JSON.stringify(session)); };

  var page = location.pathname.replace(/index\.html$/, "");
  if (session.pages[session.pages.length - 1] !== page) session.pages.push(page);
  save();

  // ---------------------------------------------------------------
  // 5. 방문 알림 (세션당 1회)
  // ---------------------------------------------------------------
  if (isNewSession) {
    var totalVisits = parseInt(store(localStorage, "total_site_visits") || "0", 10) + 1;
    store(localStorage, "total_site_visits", String(totalVisits));
    session.visitCount = totalVisits;
    save();

    post("/visit", {
      sid: session.sid,
      url: location.href,
      title: session.title,
      referrer: session.referrer,
      device: device,
      browser: browser,
      screen: screen.width + "x" + screen.height,
      lang: navigator.language || "ko-KR",
      visitCount: totalVisits
    });
  }

  // ---------------------------------------------------------------
  // 6. 프로젝트 열람 기록 (팝업 열림 ~ 닫힘 시간)
  // ---------------------------------------------------------------
  var openProject = null; // { id, name, since }
  var closeProject = function () {
    if (!openProject) return;
    var record = session.projects[openProject.id];
    record.sec += Math.round((Date.now() - openProject.since) / 1000);
    openProject = null;
    save();
  };

  document.addEventListener("click", function (event) {
    var card = event.target.closest && event.target.closest(".project[data-project]");
    if (!card) return;
    closeProject();
    var id = card.dataset.project;
    var heading = card.querySelector("h3");
    var name = (heading && heading.textContent.trim()) || id;
    if (!session.projects[id]) {
      session.projects[id] = { name: name, sec: 0, views: 0 };
      session.order.push(id);
    }
    session.projects[id].views += 1;
    openProject = { id: id, since: Date.now() };
    save();
  });

  var dialog = document.querySelector("#project-dialog");
  if (dialog) dialog.addEventListener("close", closeProject);

  // ---------------------------------------------------------------
  // 7. 세션 요약 (사이트를 떠나거나 탭을 숨길 때)
  // ---------------------------------------------------------------
  // 사이트 안에서 페이지를 옮길 때는 요약을 보내지 않음
  var internalNavAt = 0;
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link || link.target === "_blank") return;
    try {
      var dest = new URL(link.href, location.href);
      if (dest.origin === location.origin && dest.pathname !== location.pathname) internalNavAt = Date.now();
    } catch (e) {}
  }, true);

  var sendSummary = function () {
    if (Date.now() - internalNavAt < 3000) return;

    // 아직 열려 있는 프로젝트는 지금까지의 시간을 포함
    var projects = session.order.map(function (id) {
      var p = session.projects[id];
      var sec = p.sec + (openProject && openProject.id === id ? Math.round((Date.now() - openProject.since) / 1000) : 0);
      return { name: p.name, sec: sec, views: p.views };
    });
    var totalSec = Math.round((Date.now() - session.start) / 1000);

    // 프로젝트를 안 봤고 5초 미만이면 생략, 내용이 바뀌지 않았으면 중복 전송 안 함
    if (!projects.length && totalSec < 5) return;
    var sig = session.pages.join(",") + "|" + projects.map(function (p) { return p.name + ":" + p.views; }).join(",");
    if (sig === session.sentSig) return;
    var isUpdate = !!session.sentSig;
    session.sentSig = sig;
    save();

    post("/summary", {
      sid: session.sid,
      url: session.entry,
      title: session.title,
      device: device,
      browser: browser,
      visitCount: session.visitCount || 1,
      totalSec: totalSec,
      pages: session.pages,
      projects: projects,
      update: isUpdate
    }, true);
  };

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") sendSummary();
  });
  window.addEventListener("pagehide", sendSummary);
})();
