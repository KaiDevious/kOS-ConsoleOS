(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const STORAGE_KEY = "kos-consoleos-v2";
  const GUIDE_KEY = "kos-consoleos-guide-v2";

  const themes = ["navy", "dark", "light", "lamplight", "glass", "pride", "bi", "trans", "pan", "nonbinary"];
  const dashboards = ["blades", "nxe", "modern", "xbox17", "series", "ps3", "ps4", "ps5", "switch", "custom"];
  const dashboardLabels = {
    blades: "Classic Blades", nxe: "New Experience", modern: "Xbox One 2013–15",
    xbox17: "Xbox One X · 2017+", series: "Xbox Series X|S", ps3: "PlayStation 3 XMB",
    ps4: "PlayStation 4", ps5: "PlayStation 5", switch: "Nintendo Switch HOME", custom: "Custom dashboard"
  };
  const themeLabels = {
    navy: "kOS Navy", dark: "Dark", light: "Light", lamplight: "Lamplight",
    glass: "Liquid Glass", pride: "Pride Spectrum", bi: "Bisexual Pride",
    trans: "Trans Pride", pan: "Pan Pride", nonbinary: "Non-binary Pride"
  };
  const accents = ["#55a7ff", "#a78bfa", "#39c6a3", "#e9ad58", "#f16f9b", "#e45b65", "#e7eaf0"];
  const wallpapers = ["theme", "aurora", "horizon", "violet", "solid"];
  const wallpaperLabels = {theme:"Theme default",aurora:"Navy aurora",horizon:"Blue horizon",violet:"Violet glow",solid:"Deep navy"};

  const defaults = { theme:"navy", accent:"#55a7ff", wallpaper:"theme", density:"comfortable", dashboard:"xbox17" };
  function safeRead(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (_) { return fallback; }
  }
  function safeWrite(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { toast("Browser storage is unavailable; changes may not persist."); return false; }
  }
  function normalizePrefs(value) {
    const source = value && typeof value === "object" ? value : {};
    return {
      theme: themes.includes(source.theme) ? source.theme : defaults.theme,
      accent: /^#[0-9a-f]{6}$/i.test(source.accent || "") ? source.accent : defaults.accent,
      wallpaper: wallpapers.includes(source.wallpaper) ? source.wallpaper : defaults.wallpaper,
      density: source.density === "compact" ? "compact" : "comfortable",
      dashboard: dashboards.includes(source.dashboard) ? source.dashboard : defaults.dashboard
    };
  }
  let prefs = normalizePrefs(safeRead(STORAGE_KEY, defaults));
  let draftDashboard = prefs.dashboard;
  let guideState = safeRead(GUIDE_KEY, null);
  if (!guideState || typeof guideState !== "object") guideState = {};
  guideState = {
    volume: Number.isFinite(Number(guideState.volume)) ? Math.min(100,Math.max(0,Number(guideState.volume))) : 70,
    muted: Boolean(guideState.muted),
    status: ["Online","Away","Busy","Offline"].includes(guideState.status) ? guideState.status : "Online",
    friends: Array.isArray(guideState.friends) ? guideState.friends.filter(x=>typeof x==="string").slice(0,50) : ["PlayerOne","PixelPilot","NovaWave"],
    notifications: Array.isArray(guideState.notifications) ? guideState.notifications.filter(x=>x&&typeof x.title==="string").slice(0,30) : [
      {title:"ConsoleOS preview ready",detail:"Your local shell is ready.",time:"Just now",read:false}
    ]
  };

  const views = ["home","library","discover","studio","personalize"];
  let activeView = "home";
  let activeBlade = "games";
  let guideOpen = false;
  let lastFocused = null;
  let toastTimer = 0;
  const backdrop = $("#guideBackdrop");

  function toast(message) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("show"), 2300);
  }
  function contrastFor(hex) {
    const n = parseInt(hex.slice(1),16);
    const r=(n>>16)&255,g=(n>>8)&255,b=n&255;
    return (0.2126*r+0.7152*g+0.0722*b)>150 ? "#07182d" : "#ffffff";
  }
  function applyPrefs(persist = true) {
    document.body.dataset.theme = prefs.theme;
    document.body.dataset.dashboard = prefs.dashboard;
    document.body.dataset.density = prefs.density;
    document.body.style.setProperty("--accent", prefs.accent);
    document.body.style.setProperty("--accent-strong", prefs.accent);
    document.body.style.setProperty("--accent-contrast", contrastFor(prefs.accent));
    const wall = {
      aurora:"radial-gradient(ellipse at 78% 12%,color-mix(in srgb,var(--accent) 28%,transparent) 0,transparent 42%),linear-gradient(135deg,var(--bg),color-mix(in srgb,var(--bg-elevated) 82%,var(--accent) 18%))",
      horizon:"linear-gradient(130deg,var(--bg),color-mix(in srgb,var(--bg-elevated) 70%,var(--accent) 30%),var(--bg-elevated))",
      violet:"radial-gradient(ellipse at 75% 20%,#633e94,transparent 42%),linear-gradient(130deg,var(--bg),var(--bg-elevated))",
      solid:"linear-gradient(135deg,var(--bg),var(--bg-elevated))"
    };
    if (prefs.wallpaper === "theme") document.body.style.removeProperty("--wallpaper");
    else document.body.style.setProperty("--wallpaper",wall[prefs.wallpaper]);
    $$("[data-theme-choice]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themeChoice===prefs.theme)));
    $$("[data-accent]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.accent===prefs.accent)));
    $$("[data-wallpaper]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.wallpaper===prefs.wallpaper)));
    $$("[data-dashboard-choice]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.dashboardChoice===draftDashboard)));
    $("#densitySelect").value = prefs.density;
    $("#currentThemeName").textContent = themeLabels[prefs.theme];
    $("#currentDashboardName").textContent = dashboardLabels[prefs.dashboard];
    $("#preferencePreviewTitle").textContent = themeLabels[prefs.theme];
    $("#settingsThemeName").textContent = themeLabels[prefs.theme];
    $("#previewDashboardName").textContent = dashboardLabels[draftDashboard];
    $("#personalizeDashboardName").textContent = dashboardLabels[prefs.dashboard];
    if (persist) safeWrite(STORAGE_KEY,prefs);
  }

  function showView(name) {
    if (!views.includes(name)) return;
    activeView = name;
    $$(".view").forEach(v=>v.classList.toggle("active",v.id===name+"View"));
    $$(".nav-button").forEach(b=>{
      if (b.dataset.view === name) b.setAttribute("aria-current","page");
      else b.removeAttribute("aria-current");
    });
    if (name === "studio") renderStudioSelection();
    if (name === "personalize") renderPreferencePreview();
    window.scrollTo(0,0);
  }
  function renderStudioSelection() {
    $$("[data-dashboard-choice]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.dashboardChoice===draftDashboard)));
    $("#previewDashboardName").textContent = dashboardLabels[draftDashboard];
    $("#dashboardDescription").textContent = dashboardDescriptions[draftDashboard];
  }
  const dashboardDescriptions = {
    blades:"Five overlapping-style category blades with a dedicated category panel and Guide shortcut.",
    nxe:"A green, block-based tile dashboard with a clean, connected home layout.",
    modern:"The original Xbox One-era composition: featured content, tile grid and pinned shortcuts.",
    xbox17:"A Fluent-era Xbox One X home with a featured area, compact content tiles and pins.",
    series:"A personalized feed with a large feature panel and grouped quick-launch tiles.",
    ps3:"A PlayStation 3 XMB-inspired horizontal category strip and vertical item list.",
    ps4:"A PlayStation 4-inspired dark home with a featured panel and broad game tiles.",
    ps5:"A PlayStation 5-inspired media/game card surface with rounded cards.",
    switch:"A bright Nintendo Switch HOME-inspired interface with clean icon tiles.",
    custom:"A personal layout slot. User-created dashboard imports are not enabled in this preview."
  };
  function renderPreferencePreview() {
    $("#preferencePreviewTitle").textContent = themeLabels[prefs.theme];
    $("#preferencePreviewText").textContent = "This preview uses the selected theme and accent.";
    $("#preferencePreview").style.setProperty("--preview-accent",prefs.accent);
  }
  function applyDashboard() {
    prefs.dashboard = draftDashboard;
    applyPrefs();
    showView("home");
    toast(dashboardLabels[prefs.dashboard]+" applied");
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function saveGuide() { safeWrite(GUIDE_KEY,guideState); updateNotificationCount(); }
  function updateNotificationCount() {
    const count=guideState.notifications.filter(n=>!n.read).length;
    const badge=$("#notificationCount");
    badge.textContent=count?String(count):"";
    badge.hidden=!count;
  }
  function guideCard(title,description,action) {
    return '<button class="guide-card" type="button" data-guide-action="'+action+'"><strong>'+safeText(title)+'</strong><small>'+safeText(description)+'</small></button>';
  }
  function renderGuide(tab="overview") {
    const content = {
      overview:["Console menu","Shortcuts and local console controls.",[
        guideCard("Home","Return to your current dashboard.","home"),
        guideCard("My games & apps","Browse the sample library.","library"),
        guideCard("Dashboard Studio","Choose a dashboard layout.","studio"),
        guideCard("Personalization","Themes, accents and wallpapers.","personalize"),
        guideCard("Notifications","Review local preview alerts.","notifications"),
        guideCard("Power options","Sleep or restart this browser shell.","power")
      ]],
      notifications:["Notifications","Alerts stored locally in this browser.",[
        '<div class="guide-list">'+(guideState.notifications.length?guideState.notifications.map((n,i)=>'<div class="guide-row '+(n.read?'read':'')+'"><div><strong>'+safeText(n.title)+'</strong><small>'+safeText(n.detail||"")+' · '+safeText(n.time||"")+'</small></div><button class="quiet-button" type="button" data-notice="'+i+'">'+(n.read?"Read":"Mark read")+'</button></div>').join(""):'<p>You are all caught up.</p>')+'</div>',
        guideCard("Clear notifications","Remove all local alerts.","clear-notifications")
      ]],
      friends:["Friends & party","A local demonstration list. No account or network service is connected.",[
        '<div class="guide-row"><label for="guideStatus">Your status</label><select id="guideStatus"><option'+(guideState.status==="Online"?" selected":"")+'>Online</option><option'+(guideState.status==="Away"?" selected":"")+'>Away</option><option'+(guideState.status==="Busy"?" selected":"")+'>Busy</option><option'+(guideState.status==="Offline"?" selected":"")+'>Offline</option></select></div>',
        '<div class="guide-list">'+guideState.friends.map((f,i)=>'<div class="guide-row"><div><strong>'+safeText(f)+'</strong><small>Local demo friend</small></div><button class="quiet-button" type="button" data-remove-friend="'+i+'">Remove</button></div>').join("")+'</div>',
        '<form class="guide-inline-form" id="addFriendForm"><input id="friendName" maxlength="20" placeholder="Display name" required><button class="secondary-button" type="submit">Add</button></form>'
      ]],
      audio:["Audio","Preview-only sound controls. This does not change the Atari VCS master volume.",[
        '<div class="settings-panel"><label for="guideVolume">Preview volume <strong id="guideVolumeValue">'+guideState.volume+'%</strong></label><input class="guide-slider" id="guideVolume" type="range" min="0" max="100" value="'+guideState.volume+'"><div style="display:flex;gap:8px;margin-top:12px"><button class="secondary-button" type="button" data-guide-action="mute">'+(guideState.muted?"Unmute":"Mute")+'</button><button class="primary-button" type="button" data-guide-action="tone">Play test tone</button></div></div>'
      ]],
      capture:["Capture & share","Actions supported by the browser preview.",[
        guideCard("Print this screen","Open the browser print dialog.","print"),
        guideCard("Copy system information","Copy the local preview details.","copy"),
        guideCard("Game recording","Requires a native capture service; not available here.","recording")
      ]],
      settings:["Quick settings","Fast access to shell preferences.",[
        guideCard("Change appearance","Open Personalization.","personalize"),
        guideCard("Change dashboard","Open Dashboard Studio.","studio"),
        guideCard("Toggle compact spacing","Switch between comfortable and compact.","density"),
        guideCard("Reset preferences","Restore the default kOS Navy layout.","reset")
      ]],
      power:["Power","These options affect only this browser preview.",[
        guideCard("Sleep console","Show the simulated CRT sleep animation.","sleep"),
        guideCard("Restart shell","Reload the browser page.","reload"),
        guideCard("Close menu","Return to the dashboard.","close")
      ]],
      credits:["Credits","Community projects that helped inform the ConsoleOS dashboard design. These are references and acknowledgements, not bundled Electron software.",[
        '<div class="guide-list"><div class="guide-row"><div><strong>Xenia Dashboard</strong><small>By ALHROOBIX · MIT licensed · A feature-rich Xenia frontend whose dashboard and theme system informed this work.<br><a href="https://github.com/ALHROOBIX/Xenia-Dashboard" target="_blank" rel="noopener noreferrer">View Xenia Dashboard on GitHub</a></small></div></div><div class="guide-row"><div><strong>Blades 2005 Theme for Xenia Dashboard</strong><small>By ALHROOBIX · MIT licensed · The direct visual and interaction reference for the classic Blades-style direction.<br><a href="https://github.com/ALHROOBIX/Blades-2005-Theme-for-Xenia-Dashboard" target="_blank" rel="noopener noreferrer">View Blades 2005 Theme on GitHub</a></small></div></div></div>',
        '<p>ConsoleOS is a separate browser-based implementation. Xenia Dashboard is an Electron application, so its runtime-specific features are not used here. Microsoft-owned branding, artwork and sounds are not being claimed as part of these projects.</p>'
      ]]
    };
    const selected=content[tab]||content.overview;
    $("#guideTitle").textContent=selected[0];
    $("#guideDescription").textContent=selected[1];
    $("#guideCards").innerHTML=selected[2].join("");
    $$(".guide-tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.guideTab===tab)));
    updateNotificationCount();
  }
  function openGuide(tab="overview") {
    if (guideOpen) { renderGuide(tab); return; }
    lastFocused=document.activeElement;
    guideOpen=true;
    renderGuide(tab);
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    $("#guideClose").focus();
  }
  function closeGuide() {
    if (!guideOpen) return;
    guideOpen=false;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
    if (lastFocused && lastFocused.isConnected) lastFocused.focus();
  }
  function playTone() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) { toast("Audio preview is not supported in this browser"); return; }
    try {
      const ctx=new Audio(),osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type="sine";osc.frequency.value=660;
      gain.gain.value=guideState.muted?0:guideState.volume/100*.12;
      osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.22);
      osc.onended=()=>ctx.close();
    } catch (_) { toast("Could not play the test tone"); }
  }
  function runGuideAction(action) {
    if (["home","library","studio","personalize","discover"].includes(action)) { closeGuide();showView(action);return; }
    if (action==="clear-notifications") { guideState.notifications=[];saveGuide();renderGuide("notifications");toast("Notifications cleared");return; }
    if (action==="mute") { guideState.muted=!guideState.muted;saveGuide();renderGuide("audio");return; }
    if (action==="tone") { playTone();return; }
    if (action==="print") { window.print();return; }
    if (action==="copy") {
      const info="kOS ConsoleOS browser preview\nDashboard: "+dashboardLabels[prefs.dashboard]+"\nTheme: "+themeLabels[prefs.theme]+"\nBrowser online: "+(navigator.onLine?"Yes":"No");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(info).then(()=>toast("System information copied")).catch(()=>toast("Clipboard permission was denied"));
      else toast("Clipboard is unavailable in this browser");
      return;
    }
    if (action==="recording") { toast("Game recording requires native OS support");return; }
    if (action==="density") { prefs.density=prefs.density==="compact"?"comfortable":"compact";applyPrefs();renderGuide("settings");toast("Spacing updated");return; }
    if (action==="reset") { prefs={...defaults};draftDashboard=prefs.dashboard;applyPrefs();renderGuide("settings");toast("Preferences reset");return; }
    if (action==="sleep") { closeGuide();showSleep();return; }
    if (action==="reload") { location.reload();return; }
    if (action==="close") { closeGuide();return; }
  }
  function showSleep() {
    if ($("#sleepScreen")) return;
    const screen=document.createElement("div");
    screen.id="sleepScreen";screen.className="sleep-screen";
    screen.innerHTML='<div class="sleep-line" aria-hidden="true"></div><div class="sleep-flash" aria-hidden="true"></div><div class="sleep-glitch" aria-hidden="true"></div><div class="sleep-content"><div class="sleep-logo">k</div><h2>kOS CONSOLEOS</h2><p>This is a simulated sleep state. Your browser session is still running.</p><button class="primary-button" id="wakeConsole" type="button">Wake console</button></div>';
    document.body.appendChild(screen);
    const wake=()=>{screen.remove();document.removeEventListener("keydown",wakeKey,true);};
    const wakeKey=e=>{if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();wake();}};
    $("#wakeConsole").addEventListener("click",wake);
    document.addEventListener("keydown",wakeKey,true);
    $("#wakeConsole").focus();
  }

  // Global navigation uses event delegation so dynamically rendered controls work too.
  document.addEventListener("click",event=>{
    const viewButton=event.target.closest("[data-view]");
    if (viewButton) { if(viewButton.tagName==="A")event.preventDefault();showView(viewButton.dataset.view);return; }
    const actionButton=event.target.closest("[data-action]");
    if (actionButton) {
      const action=actionButton.dataset.action;
      if (action==="guide") openGuide();
      else if (action==="dashboard-apply") applyDashboard();
      else if (action==="library") showView("library");
      else if (action==="discover") showView("discover");
      else if (action==="studio") { draftDashboard=prefs.dashboard;showView("studio"); }
      else if (action==="personalize") showView("personalize");
      else if (action==="profile") toast("Local profile integration is planned; no account is connected.");
      else if (action==="sample-launch") toast(actionButton.dataset.label+" is a sample tile; game launching is not connected.");
      return;
    }
    const dashboardButton=event.target.closest("[data-dashboard-choice]");
    if (dashboardButton) {
      const key=dashboardButton.dataset.dashboardChoice;
      if (!dashboards.includes(key)) return;
      draftDashboard=key;renderStudioSelection();return;
    }
    const themeButton=event.target.closest("[data-theme-choice]");
    if (themeButton) {
      if (!themes.includes(themeButton.dataset.themeChoice)) return;
      prefs.theme=themeButton.dataset.themeChoice;applyPrefs();renderPreferencePreview();return;
    }
    const accentButton=event.target.closest("[data-accent]");
    if (accentButton) { prefs.accent=accentButton.dataset.accent;applyPrefs();renderPreferencePreview();return; }
    const wallButton=event.target.closest("[data-wallpaper]");
    if (wallButton) { prefs.wallpaper=wallButton.dataset.wallpaper;applyPrefs();renderPreferencePreview();return; }
    const bladeButton=event.target.closest("[data-blade]");
    if (bladeButton) { selectBlade(bladeButton.dataset.blade,true);return; }
    const guideTab=event.target.closest("[data-guide-tab]");
    if (guideTab) { renderGuide(guideTab.dataset.guideTab);return; }
    const guideAction=event.target.closest("[data-guide-action]");
    if (guideAction) { runGuideAction(guideAction.dataset.guideAction);return; }
    const notice=event.target.closest("[data-notice]");
    if (notice) { const n=guideState.notifications[Number(notice.dataset.notice)];if(n)n.read=true;saveGuide();renderGuide("notifications");return; }
    const remove=event.target.closest("[data-remove-friend]");
    if (remove) { guideState.friends.splice(Number(remove.dataset.removeFriend),1);saveGuide();renderGuide("friends");return; }
  });

  function selectBlade(key,focus=false) {
    const order=["marketplace","xboxlive","games","media","system"];
    if (!order.includes(key)) return;
    activeBlade=key;
    const activeIndex=order.indexOf(key);
    const stage=$("#bladesStage");
    if(stage){
      stage.dataset.activeBlade=key;
      stage.style.gridTemplateColumns=order.map(item=>item===key?"minmax(0,1fr)":"var(--blade-closed)").join(" ");
    }
    $$(".blade-column").forEach(column=>{
      const columnIndex=order.indexOf(column.dataset.bladeColumn);
      column.classList.toggle("active",columnIndex===activeIndex);
      column.classList.toggle("stacked-left",columnIndex<activeIndex);
      column.classList.toggle("stacked-right",columnIndex>activeIndex);
      column.classList.remove("stack-distance-1","stack-distance-2","stack-distance-3");
      if(columnIndex!==activeIndex)column.classList.add("stack-distance-"+Math.min(Math.abs(columnIndex-activeIndex),3));
    });
    $$(".blade-spine").forEach(button=>{
      const selected=button.dataset.blade===key;
      button.setAttribute("aria-selected",String(selected));
      if(selected&&focus)button.focus();
    });
    $$(".blade-content").forEach(panel=>panel.hidden=panel.dataset.bladePanel!==key);
  }

  $("#guideClose").addEventListener("click",closeGuide);
  backdrop.addEventListener("click",event=>{if(event.target===backdrop)closeGuide();});
  
  $("#densitySelect").addEventListener("change",event=>{prefs.density=event.target.value==="compact"?"compact":"comfortable";applyPrefs();});
  $("#applyDashboard").addEventListener("click",applyDashboard);
  $("#resetPreferences").addEventListener("click",()=>{prefs={...defaults};draftDashboard=prefs.dashboard;applyPrefs();renderPreferencePreview();toast("Preferences reset");});
  $("#guideCards").addEventListener("change",event=>{
    if(event.target.id==="guideStatus"){guideState.status=event.target.value;saveGuide();toast("Status updated");}
    if(event.target.id==="guideVolume"){guideState.volume=Number(event.target.value);saveGuide();$("#guideVolumeValue").textContent=guideState.volume+"%";}
  });
  $("#guideCards").addEventListener("input",event=>{
    if(event.target.id==="guideVolume"){guideState.volume=Number(event.target.value);$("#guideVolumeValue").textContent=guideState.volume+"%";}
  });
  $("#guideCards").addEventListener("submit",event=>{
    if(event.target.id!=="addFriendForm")return;
    event.preventDefault();
    const field=$("#friendName"),name=field.value.trim();
    if(!name||guideState.friends.some(f=>f.toLowerCase()===name.toLowerCase())){toast("Enter a new display name");return;}
    if(guideState.friends.length>=50){toast("The local demo list is full");return;}
    guideState.friends.push(name);saveGuide();renderGuide("friends");toast("Friend added locally");
  });

  document.addEventListener("keydown",event=>{
    const target=event.target;
    const editing=target&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (event.key==="Escape" && guideOpen) { event.preventDefault();closeGuide();return; }
    if (editing || event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;
    if ((event.key.toLowerCase()==="d" || event.code==="KeyD") && !guideOpen) { event.preventDefault();openGuide();return; }
    if (event.key==="F1" && !guideOpen) { event.preventDefault();openGuide();return; }
    if (guideOpen && event.key==="Tab") {
      const items=$$("button:not([disabled]),input:not([disabled]),select:not([disabled])",backdrop).filter(el=>el.getClientRects().length);
      if(!items.length)return;
      const first=items[0],last=items[items.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      return;
    }
    if (activeView!=="home" || !["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) return;
    if (prefs.dashboard==="blades") {
      const order=["marketplace","xboxlive","games","media","system"];
      const delta=(event.key==="ArrowLeft"||event.key==="ArrowUp")?-1:1;
      const next=(order.indexOf(activeBlade)+delta+order.length)%order.length;
      selectBlade(order[next],true);event.preventDefault();return;
    }
    const items=$$(".dashboard-shell button",$("#homeView")).filter(el=>el.getClientRects().length);
    if(!items.length)return;
    const index=items.indexOf(document.activeElement);
    const delta=(event.key==="ArrowLeft"||event.key==="ArrowUp")?-1:1;
    items[(index+delta+items.length)%items.length].focus();event.preventDefault();
  });

  function updateClock() {
    const now=new Date();
    $("#clock").textContent=now.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})+" · "+now.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
    $("#bladesClock").textContent=now.toLocaleDateString(undefined,{month:"short",day:"numeric"})+" · "+now.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
  }

  applyPrefs(false);
  renderStudioSelection();
  renderPreferencePreview();
  updateNotificationCount();
  selectBlade(activeBlade);
  showView("home");
  updateClock();
  setInterval(updateClock,30000);
})();