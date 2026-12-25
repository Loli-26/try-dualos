(function () {
  const ns = "http://" + "www.w3.org" + "/2000/svg";
  const svg = (p) => `<svg xmlns="${ns}" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

  const apps = [
    { id: "phone", a17: "Phone", gos: "Phone", dock: true, icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>' },
    { id: "messages", a17: "Messages", gos: "Messages", dock: true, icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
    { id: "browser", a17: "Chrome", gos: "Internet", dock: true, icon: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><ellipse cx="12" cy="12" rx="4" ry="10"/>' },
    { id: "camera", a17: "Camera", gos: "Camera", dock: true, icon: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>' },
    { id: "photos", a17: "Photos", gos: "Gallery", dock: false, icon: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>' },
    { id: "weather", a17: "Pixel Weather", gos: "Weather", dock: false, icon: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>' },
    { id: "notes", a17: "Keep Notes", gos: "Notes", dock: false, icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>' },
    { id: "discover", a17: "Discover", gos: "Discover", dock: false, icon: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>' },
    { id: "ai", a17: "Gemini", gos: "Galaxy AI", dock: false, icon: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>' },
    { id: "calc", a17: "Calculator", gos: "Calculator", dock: false, icon: '<rect x="4" y="2" width="16" height="20" rx="3"/><line x1="8" y1="6" x2="16" y2="6"/>' },
    { id: "store", a17: "Play Store", gos: "Galaxy Store", dock: false, icon: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>' },
    { id: "settings", a17: "Settings", gos: "Settings", dock: false, icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' }
  ];

  let isGos = false, showSec = false;
  const shell = document.getElementById("osShell"), boot = document.getElementById("bootSheet"), lock = document.getElementById("lockSheet");

  function tick() {
    const now = new Date();
    const base = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const short = base.replace(/\s?[AP]M/i, "");
    document.getElementById("topClock").textContent = base;
    document.getElementById("lockClock").textContent = showSec ? `${short}:${String(now.getSeconds()).padStart(2, "0")}` : short;
  }
  tick(); setInterval(tick, 500);
  document.getElementById("lockClock").onclick = () => { showSec = !showSec; tick(); };

  function renderApps() {
    const grid = document.getElementById("appGrid"), dock = document.getElementById("dockGrid");
    grid.innerHTML = ""; dock.innerHTML = "";
    apps.forEach(a => {
      const label = isGos ? a.gos : a.a17;
      const b = document.createElement("button");
      b.className = "abtn";
      b.innerHTML = `<i class="orb">${svg(a.icon)}</i>${a.dock ? "" : `<span>${label}</span>`}`;
      b.onclick = () => openApp(a);
      (a.dock ? dock : grid).appendChild(b);
    });
  }

  function applyOsTheme() {
    shell.classList.toggle("gos", isGos);
    document.getElementById("switchOsBtn").textContent = isGos ? "📱 Switch to Android 17" : "🌌 Switch to Galaxy OS 1.0";
    document.getElementById("switchCardBtn").textContent = isGos ? "📱 Boot Android 17" : "🌌 Boot Galaxy OS 1.0";
    document.getElementById("dialSub").textContent = isGos ? "98% ECO" : "M3 PIXEL";
    document.getElementById("dialSub").style.color = isGos ? "#6ee7b7" : "#ffddb3";
    document.getElementById("osBadge").textContent = isGos ? "GALAXY OS 1.0 • V2.3.5 SPATIAL HORIZON" : "ANDROID 17 • MATERIAL 3 EXPRESSIVE";
    document.getElementById("heroSub").textContent = isGos ? "Sterling Heights, MI • Spatial Bento & Circular Glass Orbs" : "Sterling Heights, MI • Tap top pill to switch to Galaxy OS 1.0";
    document.getElementById("lockBadge").textContent = isGos ? "GALAXY OS 1.0 • SPATIAL HORIZON" : "ANDROID 17 • LOCKED";
    document.getElementById("lockHeaderBox").style.borderLeftColor = isGos ? "#34d399" : "#ffddb3";
    lock.style.background = isGos ? "radial-gradient(circle at 80% 18%, rgba(16,185,129,0.28), transparent 48%), #020409" : "radial-gradient(circle at 80% 18%, rgba(244,63,94,0.28), transparent 50%), #060305";
    document.getElementById("lockCardTitle").textContent = isGos ? "🌌 Galaxy AI • Spatial Horizon" : "✨ Material 3 Expressive";
    renderApps();
  }

  function switchOs(toGos) {
    isGos = toGos;
    document.getElementById("appSheet").classList.remove("open");
    const center = document.getElementById("bootCenter");
    center.innerHTML = isGos
      ? `<div class="ring"></div><div style="font-size:32px;font-weight:800;letter-spacing:3px;background:linear-gradient(90deg,#10b981,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">GALAXY OS 1.0</div><p style="margin:6px 0 0;font-size:11px;letter-spacing:2px;color:#6ee7b7;">V2.3.5 SPATIAL HORIZON</p>`
      : `<div style="font-size:64px;font-weight:800;background:linear-gradient(90deg,#ea4335,#fbbc05,#34a853,#4285f4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">G</div><p style="margin:8px 0 0;font-size:11.5px;letter-spacing:2px;color:#ffddb3;">ANDROID 17 • PIXEL</p>`;
    boot.style.display = "flex";
    applyOsTheme();
    setTimeout(() => { boot.style.display = "none"; lock.style.display = "flex"; }, 1150);
  }

  function openApp(a) {
    const label = isGos ? a.gos : a.a17;
    document.getElementById("appSheet").classList.add("open");
    document.getElementById("appTitle").textContent = label;
    const body = document.getElementById("appBody");
    if (a.id === "settings") {
      body.innerHTML = `
        <div class="row"><span>Active Operating System</span><strong>${isGos ? "Galaxy OS 1.0 (v2.3.5)" : "Android 17 (Pixel)"}</strong></div>
        <div class="row"><span>Design Architecture</span><strong>${isGos ? "Spatial Bento & Circular Orbs" : "Material 3 Expressive"}</strong></div>
        <div class="row"><span>Location</span><strong>Sterling Heights, MI • 34°F</strong></div>
        <button class="zbtn on" id="inSetSwitch" style="width:100%;padding:12px;margin-top:8px;">${isGos ? "📱 Switch Back to Android 17" : "🌌 Switch to Galaxy OS 1.0"}</button>
      `;
      body.querySelector("#inSetSwitch").onclick = () => switchOs(!isGos);
    } else {
      body.innerHTML = `<div class="stack"><span class="badge">${isGos ? "GALAXY OS 1.0" : "ANDROID 17"}</span><h3 style="margin:8px 0 4px;">${label}</h3><p style="margin:0;font-size:13px;color:#cbd5e1;">Running natively inside ${isGos ? "Galaxy OS 1.0 Spatial Horizon" : "Android 17 Material 3"}.</p></div>`;
    }
  }

  document.getElementById("switchOsBtn").onclick = () => switchOs(!isGos);
  document.getElementById("switchCardBtn").onclick = () => switchOs(!isGos);
  document.getElementById("unlockBtn").onclick = () => { lock.style.display = "none"; };
  document.getElementById("lockBtn").onclick = () => { lock.style.display = "flex"; };
  document.getElementById("closeAppBtn").onclick = () => document.getElementById("appSheet").classList.remove("open");
  document.getElementById("weatherDial").onclick = () => openApp(apps[5]);
  document.getElementById("feedBtn").onclick = () => openApp(apps[7]);

  applyOsTheme();
  setTimeout(() => { boot.style.display = "none"; }, 1100);
})();
