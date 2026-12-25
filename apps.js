// try-dualos v1.1: Full Interactive App Suite for Android 17 & Galaxy OS 1.0
(function () {
  const shell = document.getElementById("osShell");
  if (!shell) return;

  let dialNum = "", calcVal = "", camFilter = "50MP Natural";
  const chats = [
    { from: "Gemini / Galaxy AI", text: "Christmas Eve in Sterling Heights, MI! Tap the top pill anytime to switch between Android 17 and Galaxy OS 1.0." }
  ];
  const notesList = [
    "• Thursday, Dec 24 — Christmas Eve 🎄",
    "• Dual-OS Spatial Horizon v1.1 active"
  ];
  const galleryList = [
    "🏔️ IMG_20261224_Horizon.heic • Spatial HDR",
    "🌌 IMG_20261223_Aurora.heic • Nightography"
  ];
  const storeGames = [
    { id: "orbit", name: "Galaxy Orbit", cat: "Arcade • 42 MB", installed: false },
    { id: "neon", name: "Neon Reflex", cat: "Puzzle • 28 MB", installed: false }
  ];
  let orbitScore = 0, neonScore = 0, liveWeather = { temp: "34°F", cond: "Partly Cloudy", wind: "9 mph" };

  // Fetch live Sterling Heights, MI weather via Open-Meteo
  fetch("https://open-meteo.com")
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      if (!d) return;
      liveWeather.temp = `${Math.round(d.current.temperature_2m)}°F`;
      liveWeather.wind = `${Math.round(d.current.wind_speed_10m)} mph`;
      const dialStrong = document.querySelector("#weatherDial strong");
      if (dialStrong) dialStrong.textContent = liveWeather.temp.replace("F", "");
    }).catch(() => {});

  window.openDualOsApp = function (id, label) {
    const isGos = shell.classList.contains("gos");
    const sheet = document.getElementById("appSheet");
    const title = document.getElementById("appTitle");
    const body = document.getElementById("appBody");
    sheet.classList.add("open");
    title.textContent = label;

    if (id === "phone") {
      const keys = ["1","2","3","4","5","6","7","8","9","*","0","#"];
      body.innerHTML = `<div class="stack" style="text-align:center;"><div id="dScreen" style="font-size:26px;font-weight:700;min-height:34px;">${dialNum || "Enter number"}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;">${keys.map(k => `<button class="zbtn dBtn" style="padding:12px;font-size:16px;">${k}</button>`).join("")}</div><div style="display:flex;gap:8px;margin-top:10px;"><button class="zbtn" id="dBack" style="flex:1;">⌫</button><button class="zbtn on" id="dCall" style="flex:1.5;">📞 Call</button></div></div>`;
      body.querySelectorAll(".dBtn").forEach(b => (b.onclick = () => { dialNum += b.textContent; body.querySelector("#dScreen").textContent = dialNum; }));
      body.querySelector("#dBack").onclick = () => { dialNum = dialNum.slice(0, -1); body.querySelector("#dScreen").textContent = dialNum || "Enter number"; };
      body.querySelector("#dCall").onclick = () => { if (dialNum) body.querySelector("#dScreen").textContent = `Calling ${dialNum}...`; };
    } else if (id === "messages") {
      body.innerHTML = `${chats.map(c => `<div class="stack" style="margin-bottom:8px;"><strong>${c.from}</strong><p style="margin:4px 0 0;font-size:12.5px;color:#cbd5e1;">${c.text}</p></div>`).join("")}<div style="display:flex;gap:8px;"><input id="mInp" placeholder="Type message..." style="flex:1;padding:10px 12px;border-radius:16px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.08);color:#fff;"><button class="zbtn on" id="mSnd">Send</button></div>`;
      body.querySelector("#mSnd").onclick = () => { const v = body.querySelector("#mInp").value.trim(); if (v) { chats.push({ from: "You", text: v }); window.openDualOsApp("messages", label); } };
    } else if (id === "browser") {
      body.innerHTML = `<div class="stack"><span class="badge">${isGos ? "SAMSUNG INTERNET • SPATIAL" : "CHROME • ANDROID 17"}</span><h3 style="margin:8px 0 4px;">${isGos ? "Galaxy OS 1.0 Web Engine" : "Pixel Material 3 Browser"}</h3><p style="margin:0 0 10px;font-size:12.5px;color:#cbd5e1;">Sterling Heights, MI • ${liveWeather.temp} • Offline Cache Ready</p><button class="zbtn on" id="aiPageBtn">✨ Summarize Page with ${isGos ? "Galaxy AI" : "Gemini"}</button><p id="aiPageOut" style="margin:8px 0 0;font-size:12px;color:#6ee7b7;"></p></div>`;
      body.querySelector("#aiPageBtn").onclick = () => { body.querySelector("#aiPageOut").textContent = "✓ Summary: Dual-OS switcher running Android 17 & Galaxy OS 1.0 Spatial Horizon."; };
    } else if (id === "camera") {
      body.innerHTML = `<div class="stack" style="text-align:center;"><div style="height:185px;border-radius:22px;background:radial-gradient(circle at 50% 35%,${isGos ? "#10b981,#0f172a" : "#f43f5e,#1c1017"});display:grid;place-items:center;font-size:44px;">🏔️</div><p id="camLbl" style="margin:8px 0;font-size:12px;">${camFilter}</p><div style="display:flex;gap:8px;"><button class="zbtn" id="camMode" style="flex:1;">✨ Lens Mode</button><button class="zbtn on" id="camSnap" style="flex:1.4;">📸 Capture</button></div></div>`;
      body.querySelector("#camMode").onclick = () => { camFilter = camFilter.includes("50MP") ? "200MP Nightography AI" : "50MP Natural"; body.querySelector("#camLbl").textContent = camFilter; };
      body.querySelector("#camSnap").onclick = () => { galleryList.unshift(`📸 IMG_20261224_Snap.heic • ${isGos ? "Galaxy OS" : "Pixel"}`); body.querySelector("#camLbl").textContent = "✓ Saved to Gallery!"; };
    } else if (id === "photos") {
      body.innerHTML = `<div class="stack"><span class="badge">${isGos ? "SAMSUNG GALLERY" : "GOOGLE PHOTOS"}</span>${galleryList.map(p => `<p style="margin:8px 0 0;font-size:12.5px;">${p}</p>`).join("")}</div>`;
    } else if (id === "weather") {
      body.innerHTML = `<div class="stack" style="text-align:center;"><span class="badge">STERLING HEIGHTS, MI • LIVE</span><h2 style="font-size:46px;margin:8px 0 2px;">${liveWeather.temp}</h2><p style="margin:0;color:#cbd5e1;">${liveWeather.cond} • Wind ${liveWeather.wind}</p></div>`;
    }
    else if (id === "notes") {
      body.innerHTML = `<div class="stack" style="margin-bottom:8px;">${notesList.map(n => `<p style="margin:5px 0;font-size:12.5px;">${n}</p>`).join("")}</div><div style="display:flex;gap:8px;"><input id="nInp" placeholder="Write a note..." style="flex:1;padding:10px 12px;border-radius:16px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.08);color:#fff;"><button class="zbtn on" id="nAdd">Add</button></div>`;
      body.querySelector("#nAdd").onclick = () => { const v = body.querySelector("#nInp").value.trim(); if (v) { notesList.push("• " + v); window.openDualOsApp("notes", label); } };
    } else if (id === "discover") {
      body.innerHTML = `<div class="stack" style="margin-bottom:8px;"><span class="badge">🌐 GOOGLE DISCOVER • ACTIVE</span><h3 style="margin:8px 0 4px;">Sterling Heights, MI • ${liveWeather.temp}</h3><p style="margin:0;font-size:12.5px;color:#cbd5e1;">Default media feed across both Android 17 and Galaxy OS 1.0 (following Samsung News's Dec 21, 2026 shutdown).</p></div>`;
    } else if (id === "ai") {
      body.innerHTML = `<div class="stack"><span class="badge">${isGos ? "🌌 GALAXY AI SPATIAL CORE" : "✨ GEMINI LIVE • ANDROID 17"}</span><h3 style="margin:8px 0 4px;">How can I help on Christmas Eve?</h3><p style="margin:0 0 10px;font-size:12.5px;color:#cbd5e1;">Tap below for an instant system &amp; weather briefing.</p><button class="zbtn on" id="runAiBrief">✨ Generate Live Brief</button><p id="aiBriefRes" style="margin:8px 0 0;font-size:12px;color:#6ee7b7;"></p></div>`;
      body.querySelector("#runAiBrief").onclick = () => { body.querySelector("#aiBriefRes").textContent = `✓ Thu, Dec 24: ${liveWeather.temp} in Sterling Heights, MI. Battery at 98%.`; };
    } else if (id === "calc") {
      const btns = ["7","8","9","/","4","5","6","*","1","2","3","-","C","0","=","+"];
      body.innerHTML = `<div class="stack"><div id="cDisp" style="font-size:26px;font-weight:800;text-align:right;padding:10px;background:rgba(0,0,0,0.4);border-radius:14px;margin-bottom:10px;">${calcVal || "0"}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${btns.map(k => `<button class="zbtn ${["/","*","-","+","="].includes(k)?"on":""} cBtn" style="padding:12px;">${k}</button>`).join("")}</div></div>`;
      body.querySelectorAll(".cBtn").forEach(b => (b.onclick = () => { const v = b.textContent; if (v === "C") calcVal = ""; else if (v === "=") { try { calcVal = String(Function("return " + calcVal)()); } catch { calcVal = "Error"; } } else calcVal += v; body.querySelector("#cDisp").textContent = calcVal || "0"; }));
    } else if (id === "store") {
      body.innerHTML = `<div class="stack" style="margin-bottom:10px;"><span class="badge">${isGos ? "🛍️ GALAXY STORE" : "▶️ GOOGLE PLAY STORE"}</span><p style="margin:6px 0 0;font-size:12px;color:#cbd5e1;">Install &amp; play instant mini-games right inside your Dual-OS demo:</p></div>${storeGames.map(g => `<div class="row"><div><strong>${g.name}</strong><br><small style="opacity:0.8;">${g.cat}</small></div><button class="zbtn ${g.installed ? "" : "on"} gGet" data-id="${g.id}">${g.installed ? "▶ Play" : "⬇️ Get"}</button></div>`).join("")}<div id="miniGameStage"></div>`;
      body.querySelectorAll(".gGet").forEach(b => (b.onclick = () => {
        const gm = storeGames.find(x => x.id === b.dataset.id);
        if (!gm.installed) { b.textContent = "Installing..."; setTimeout(() => { gm.installed = true; window.openDualOsApp("store", label); }, 500); return; }
        const st = body.querySelector("#miniGameStage");
        if (gm.id === "orbit") {
          st.innerHTML = `<div class="stack" style="text-align:center;margin-top:10px;"><span class="badge">🪐 GALAXY ORBIT • SCORE: <b id="oSc">${orbitScore}</b></span><div id="oTap" style="font-size:48px;margin:12px auto;cursor:pointer;">🪐</div><small>Tap planet to boost!</small></div>`;
          st.querySelector("#oTap").onclick = () => { orbitScore++; st.querySelector("#oSc").textContent = orbitScore; };
        } else {
          let lit = Math.floor(Math.random() * 6);
          const drawN = () => {
            st.innerHTML = `<div class="stack" style="text-align:center;margin-top:10px;"><span class="badge">🟦 NEON REFLEX • SCORE: ${neonScore}</span><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;">${Array.from({length:6}).map((_,i) => `<button class="nCell" data-i="${i}" style="height:54px;border-radius:14px;border:1px solid rgba(255,255,255,0.25);background:${i===lit?"#10b981":"rgba(255,255,255,0.08)"};cursor:pointer;"></button>`).join("")}</div></div>`;
            st.querySelectorAll(".nCell").forEach(c => (c.onclick = () => { if (Number(c.dataset.i) === lit) { neonScore++; lit = Math.floor(Math.random() * 6); drawN(); } }));
          };
          drawN();
        }
      }));
    }
  };

  // Re-bind all 12 icons whenever renderApps runs so every app opens its interactive view
  const appIds = ["phone","messages","browser","camera","photos","weather","notes","discover","ai","calc","store","settings"];
  setInterval(() => {
    const allBtns = [...document.querySelectorAll("#dockGrid .abtn"), ...document.querySelectorAll("#appGrid .abtn")];
    allBtns.forEach((btn, i) => {
      const id = appIds[i];
      if (!id || id === "settings" || btn.dataset.v11Hook) return;
      btn.dataset.v11Hook = "1";
      btn.onclick = () => {
        const lbl = btn.querySelector("span")?.textContent || id.charAt(0).toUpperCase() + id.slice(1);
        window.openDualOsApp(id, lbl);
      };
    });
  }, 200);
})();
