// Discord visitor tracker (via Cloudflare Worker)
(function () {
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") return;

  // 세션당 1회 알림 (새로고침 도배 방지)
  try {
    if (sessionStorage.getItem("visited_discord_notified")) return;
    sessionStorage.setItem("visited_discord_notified", "true");
  } catch (e) {}

  // 방문 횟수 누적 (로컬 스토리지)
  var totalVisits = 1;
  try {
    totalVisits = parseInt(localStorage.getItem("total_site_visits") || "0", 10) + 1;
    localStorage.setItem("total_site_visits", String(totalVisits));
  } catch (e) {}

  // 기기 / OS 판별
  var ua = navigator.userAgent;
  var device = "Desktop (PC)";
  if (/Mobi|Android|iPhone|iPad/i.test(ua)) {
    device = /iPad|Tablet/i.test(ua) ? "Tablet" : "Mobile";
  }
  if (/iPhone/i.test(ua)) device += " / iOS";
  else if (/Android/i.test(ua)) device += " / Android";
  else if (/Macintosh/i.test(ua)) device += " / macOS";
  else if (/Windows/i.test(ua)) device += " / Windows";
  else if (/Linux/i.test(ua)) device += " / Linux";

  // 브라우저 판별
  var browser = "기타 브라우저";
  if (/Whale/i.test(ua)) browser = "Naver Whale";
  else if (/Edg/i.test(ua)) browser = "Microsoft Edge";
  else if (/Chrome/i.test(ua)) browser = "Chrome";
  else if (/Safari/i.test(ua)) browser = "Safari";
  else if (/Firefox/i.test(ua)) browser = "Firefox";

  fetch("https://discord-notifier.ford6313.workers.dev/visit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: JSON.stringify({
      url: location.href,
      title: document.title || "Jay Portfolio",
      referrer: document.referrer || "",
      device: device,
      browser: browser,
      screen: screen.width + "x" + screen.height,
      lang: navigator.language || "ko-KR",
      visitCount: totalVisits
    })
  }).catch(function () {});
})();
