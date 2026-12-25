// try-dualos v1.3: Adaptive Swipe-Down Control Center (Android 17 M3 Quick Settings <-> Galaxy OS 1.0 Fluid Panel)
(function () {
  const shell = document.getElementById("osShell");
  const topBar = document.querySelector(".topbar");
  if (!shell || !topBar) return;

  const state = { wifi: true, bt: true, data: true, eco: true, flash: false, dnd: false, brt: 95, vol: 80, playing: true };

  const ccSheet = document.createElement("section");
  ccSheet.id = "dualCcSheet";
  ccSheet.className = "sheet";
  ccSheet.style.cssText = "z-index:68;transform:translateY(-104%);transition:transform 0.32s cubic-bezier(0.22,1,0.36,1),opacity 0.2s ease;";
  shell.appendChild(ccSheet);

  function openCc() {
    renderCc();
    ccSheet.style.transform = "translateY(0)";
    ccSheet.style.opacity = "1";
    ccSheet.style.pointerEvents = "auto";
  }

  function closeCc() {
    ccSheet.style.transform = "translateY(-104%)";
    ccSheet.style.opacity = "0";
    ccSheet.style.pointerEvents = "none";
  }

  function renderCc() {
    const isGos = shell.classList.contains("gos");

    if (!isGos) {
      // Android 17 Material 3 Expressive Quick Settings Layout
      ccSheet.innerHTML = `
        <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span class="badge">ANDROID 17 • M3 QUICK SETTINGS</span>
          <button class="zbtn" id="ccCloseBtn">✕</button>
        </header>
        <div class="stack" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>☀️ Display Brightness</span><span id="m3BrtVal">${state.brt}%</span></div>
          <input type="range" id="m3BrtRng" min="45" max="100" value="${state.brt}" style="width:100%;margin-top:8px;accent-color:#ffddb3;" />
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:12px;">
          <button class="zbtn ${state.wifi ? "on" : ""} ccTog" data-k="wifi" style="padding:14px;border-radius:24px;text-align:left;">📶 Internet<br><small style="opacity:0.8;">5G UW • Connected</small></button>
          <button class="zbtn ${state.bt ? "on" : ""} ccTog" data-k="bt" style="padding:14px;border-radius:24px;text-align:left;">🔵 Bluetooth<br><small style="opacity:0.8;">Pixel Buds Pro</small></button>
          <button class="zbtn ${state.flash ? "on" : ""} ccTog" data-k="flash" style="padding:14px;border-radius:24px;text-align:left;">🔦 Flashlight<br><small style="opacity:0.8;">${state.flash ? "On" : "Off"}</small></button>
          <button class="zbtn ${state.dnd ? "on" : ""} ccTog" data-k="dnd" style="padding:14px;border-radius:24px;text-align:left;">🌙 Do Not Disturb<br><small style="opacity:0.8;">${state.dnd ? "Active" : "Off"}</small></button>
        </div>
        <div class="stack" style="display:flex;flex-direction:row;justify-content:space-between;align-items:center;">
          <div><strong style="font-size:13.5px;">🎵 Midnight City</strong><small style="display:block;color:#cbd5e1;font-size:11px;">Pixel Media Player</small></div>
          <button class="zbtn on" id="ccPlayBtn">${state.playing ? "⏸ Pause" : "▶ Play"}</button>
        </div>
        <div style="display:flex;gap:8px;margin-top:auto;">
          <button class="zbtn on" id="ccSwitchOs" style="flex:1;padding:12px;">🌌 Switch to Galaxy OS 1.0</button>
          <button class="zbtn" id="ccLockBtn" style="padding:12px 16px;">🔒</button>
        </div>
      `;
    } else {
      // Galaxy OS 1.0 (v2.3.5 Spatial Horizon) Fluid Control Center Layout
      ccSheet.innerHTML = `
        <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span class="badge">GALAXY OS 1.0 • FLUID CONTROL CENTER</span>
          <button class="zbtn" id="ccCloseBtn">✕</button>
        </header>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
          <div class="stack" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;place-items:center;padding:14px;">
            <button class="zbtn ${state.wifi ? "on" : ""} ccTog" data-k="wifi" style="width:48px;height:48px;padding:0;font-size:18px;">📶</button>
            <button class="zbtn ${state.bt ? "on" : ""} ccTog" data-k="bt" style="width:48px;height:48px;padding:0;font-size:18px;">🔵</button>
            <button class="zbtn ${state.data ? "on" : ""} ccTog" data-k="data" style="width:48px;height:48px;padding:0;font-size:18px;">📡</button>
            <button class="zbtn ${state.eco ? "on" : ""} ccTog" data-k="eco" style="width:48px;height:48px;padding:0;font-size:18px;">🍃</button>
          </div>
          <div class="stack" style="justify-content:space-between;text-align:center;">
            <small style="color:#6ee7b7;font-weight:800;font-size:10px;">SPATIAL AUDIO</small>
            <div><strong style="font-size:14px;display:block;">Midnight City</strong><small style="font-size:10.5px;color:#cbd5e1;">Dolby Atmos</small></div>
            <button class="zbtn on" id="ccPlayBtn" style="padding:6px 12px;">${state.playing ? "⏸ Pause" : "▶ Play"}</button>
          </div>
        </div>
        <div class="stack" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>☀️ Fluid Brightness</span><span id="m3BrtVal">${state.brt}%</span></div>
          <input type="range" id="m3BrtRng" min="45" max="100" value="${state.brt}" style="width:100%;margin:8px 0 12px;accent-color:#10b981;" />
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>🔊 Spatial Volume</span><span id="gosVolVal">${state.vol}%</span></div>
          <input type="range" id="gosVolRng" min="0" max="100" value="${state.vol}" style="width:100%;margin-top:8px;accent-color:#0284c7;" />
        </div>
        <div style="display:flex;justify-content:space-around;margin-bottom:12px;">
          <button class="zbtn ${state.flash ? "on" : ""} ccTog" data-k="flash" style="width:52px;height:52px;padding:0;font-size:19px;">🔦</button>
          <button class="zbtn ${state.dnd ? "on" : ""} ccTog" data-k="dnd" style="width:52px;height:52px;padding:0;font-size:19px;">🌙</button>
          <button class="zbtn" id="ccLockBtn" style="width:52px;height:52px;padding:0;font-size:19px;">🔒</button>
        </div>
        <button class="zbtn on" id="ccSwitchOs" style="width:100%;padding:12px;margin-top:auto;">📱 Switch Back to Android 17</button>
      `;
    }

    ccSheet.querySelector("#ccCloseBtn").onclick = closeCc;
    ccSheet.querySelector("#ccPlayBtn").onclick = () => { state.playing = !state.playing; renderCc(); };
    ccSheet.querySelector("#ccLockBtn").onclick = () => { closeCc(); document.getElementById("lockSheet").style.display = "flex"; };
    ccSheet.querySelector("#ccSwitchOs").onclick = () => { closeCc(); document.getElementById("switchOsBtn")?.click(); };

    ccSheet.querySelector("#m3BrtRng").oninput = (e) => {
      state.brt = Number(e.target.value);
      ccSheet.querySelector("#m3BrtVal").textContent = state.brt + "%";
      shell.style.filter = `brightness(${state.brt}%)`;
    };
    if (ccSheet.querySelector("#gosVolRng")) {
      ccSheet.querySelector("#gosVolRng").oninput = (e) => {
        state.vol = Number(e.target.value);
        ccSheet.querySelector("#gosVolVal").textContent = state.vol + "%";
      };
    }

    ccSheet.querySelectorAll(".ccTog").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.k;
        state[k] = !state[k];
        if (k === "flash") {
          shell.style.boxShadow = state.flash ? "inset 0 0 95px rgba(254,240,138,0.42)" : "none";
        }
        renderCc();
      };
    });
  }

  // Tap clock or battery on top bar to open Adaptive Control Center
  document.getElementById("topClock")?.addEventListener("click", openCc);
  document.getElementById("topBat")?.addEventListener("click", openCc);

  // Swipe down from top area to open; swipe up to close
  let sy = 0;
  shell.addEventListener("touchstart", (e) => { if (e.touches[0]) sy = e.touches[0].clientY; }, { passive: true });
  shell.addEventListener("touchend", (e) => {
    if (!e.changedTouches[0]) return;
    const dy = e.changedTouches[0].clientY - sy;
    if (sy < 240 && dy > 36 && ccSheet.style.pointerEvents !== "auto") openCc();
    else if (ccSheet.style.pointerEvents === "auto" && dy < -45) closeCc();
  }, { passive: true });
})();
