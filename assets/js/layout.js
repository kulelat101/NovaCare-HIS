(function () {
  var script = document.currentScript || document.querySelector('script[src$="layout.js"]');
  var root = (script && script.dataset.root) || "";
  var pageTitle = (script && script.dataset.title) || document.title.replace("| NovaCare HIS", "").trim();
  var pageSection = (script && script.dataset.section) || "NovaCare HIS";
  var showPatient = (script && script.dataset.patient) === "true";
  var SESSION_KEY = "his_session_v1";

  var ICONS = {
    dashboard: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    registration: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
    checklist: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    assessment: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    notes: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    vitals: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    io: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    iv: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2l4 4-9.5 9.5-4-4z"/><path d="M10.5 11.5L2 20"/><path d="M14 6l4 4"/></svg>',
    orders: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    medication: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    lab: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v11l-5 5h16l-5-5V3"/></svg>',
    imaging: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/></svg>',
    billing: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    discharge: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    logout: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
  };

  var navGroups = [
    { id: "overview", label: "Overview", items: [
      { title: "Dashboard", path: "index.html", icon: ICONS.dashboard }
    ]},
    { id: "admission", label: "Admission", items: [
      { title: "Patient Registration", path: "admission/registration.html", icon: ICONS.registration }
    ]},
    { id: "nursing", label: "Nursing Care", items: [
      { title: "Daily Checklist",   path: "nursing-care/daily-checklist.html",   icon: ICONS.checklist },
      { title: "Health Assessment", path: "nursing-care/health-assessment.html", icon: ICONS.assessment },
      { title: "Nurses' Notes",     path: "nursing-care/nurses-notes.html",      icon: ICONS.notes }
    ]},
    { id: "monitoring", label: "Monitoring", items: [
      { title: "Vital Signs",     path: "monitoring/vital-signs.html",   icon: ICONS.vitals },
      { title: "Intake & Output", path: "monitoring/intake-output.html", icon: ICONS.io },
      { title: "IV Sheet",        path: "monitoring/iv-sheet.html",      icon: ICONS.iv }
    ]},
    { id: "orders", label: "Orders & Meds", items: [
      { title: "Doctor's Orders",   path: "orders-and-meds/doctors-orders.html",    icon: ICONS.orders },
      { title: "Medication Record", path: "orders-and-meds/medication-record.html", icon: ICONS.medication }
    ]},
    { id: "diagnostics", label: "Diagnostics", items: [
      { title: "Laboratory", path: "diagnostics/laboratory.html", icon: ICONS.lab },
      { title: "Imaging",    path: "diagnostics/imaging.html",    icon: ICONS.imaging }
    ]},
    { id: "billing", label: "Discharge & Billing", items: [
      { title: "Billing",   path: "discharge-and-billing/billing.html",   icon: ICONS.billing },
      { title: "Discharge", path: "discharge-and-billing/discharge.html", icon: ICONS.discharge }
    ]}
  ];

  function safeJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch (e) { return fallback; }
  }
  function initials(name) {
    return ((name || "NC").split(/\s+/).filter(Boolean).slice(0, 2).map(function(s){ return s[0]; }).join("").toUpperCase()) || "NC";
  }
  function normalizePath(p) {
    return decodeURIComponent((p || "").replace(/\\/g, "/")).replace(/^.*NovaCare-HIS\//, "").replace(/^\/+/, "");
  }
  function isActive(itemPath) {
    var current = normalizePath(location.pathname);
    return current.endsWith(itemPath) || (itemPath === "index.html" && /(^|\/)index\.html$/.test(current));
  }
  function href(path) { return root + path; }

  function getGroupState(id) {
    try {
      var s = JSON.parse(sessionStorage.getItem("nc_nav_groups") || "{}");
      return s[id] !== false;
    } catch(e) { return true; }
  }
  function setGroupState(id, open) {
    try {
      var s = JSON.parse(sessionStorage.getItem("nc_nav_groups") || "{}");
      s[id] = open;
      sessionStorage.setItem("nc_nav_groups", JSON.stringify(s));
    } catch(e) {}
  }

  window.logout = function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = href("login.html");
  };

  window.ncToast = function(message, type) {
    type = type || "info";
    var container = document.getElementById("nc-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "nc-toast-container";
      document.body.appendChild(container);
    }
    var icons = { success: "&#10003;", error: "&#10005;", warning: "&#9888;", info: "&#8505;" };
    var item = document.createElement("div");
    item.className = "nc-toast-item " + type;
    item.innerHTML =
      '<div class="nc-toast-icon">' + (icons[type] || icons.info) + '</div>' +
      '<div class="nc-toast-msg">' + message + '</div>' +
      '<button class="nc-toast-close" aria-label="Close">&times;</button>';
    container.appendChild(item);
    var close = item.querySelector(".nc-toast-close");
    function dismiss() {
      item.classList.add("dismissing");
      setTimeout(function(){ if (item.parentNode) item.parentNode.removeChild(item); }, 220);
    }
    close.addEventListener("click", dismiss);
    setTimeout(dismiss, 3500);
  };

  // Clinical Decision Support Functions
  window.calculateBMI = function(weight, height) {
    if (!weight || !height) return null;
    var bmi = weight / ((height / 100) * (height / 100));
    return Math.round(bmi * 10) / 10;
  };

  window.getBMICategory = function(bmi) {
    if (bmi < 18.5) return { category: "Underweight", class: "warning" };
    if (bmi < 25) return { category: "Normal", class: "success" };
    if (bmi < 30) return { category: "Overweight", class: "warning" };
    return { category: "Obese", class: "danger" };
  };

  window.checkCriticalValues = function(type, value) {
    var criticals = {
      temp: { low: 35, high: 39.5 },
      bp_sys: { low: 90, high: 180 },
      bp_dia: { low: 60, high: 110 },
      hr: { low: 50, high: 120 },
      rr: { low: 12, high: 25 },
      o2sat: { low: 90, high: 100 }
    };
    
    var range = criticals[type];
    if (!range || !value) return null;
    
    if (value < range.low) return { status: "low", critical: true };
    if (value > range.high) return { status: "high", critical: true };
    return { status: "normal", critical: false };
  };

  window.getTrendIndicator = function(current, previous) {
    if (!current || !previous) return { trend: "stable", arrow: "stable" };
    
    var diff = current - previous;
    var percentChange = Math.abs(diff / previous) * 100;
    
    if (percentChange < 5) return { trend: "stable", arrow: "stable" };
    if (diff > 0) return { trend: "up", arrow: "up" };
    return { trend: "down", arrow: "down" };
  };

  // Session Management
  var sessionTimer;
  var sessionWarningShown = false;
  
  function startSessionTimer() {
    var SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
    var WARNING_TIME = 5 * 60 * 1000; // 5 minutes before timeout
    
    clearTimeout(sessionTimer);
    sessionTimer = setTimeout(function() {
      showSessionWarning();
    }, SESSION_TIMEOUT - WARNING_TIME);
  }

  function showSessionWarning() {
    if (sessionWarningShown) return;
    sessionWarningShown = true;
    
    var warning = document.createElement("div");
    warning.className = "session-warning";
    warning.innerHTML = 
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>' +
      '<div>Session expires in <span class="session-timer" id="sessionTimer">5:00</span></div>' +
      '<button onclick="extendSession()" class="btn-sm btn-primary">Extend</button>';
    
    document.body.appendChild(warning);
    
    var timeLeft = 5 * 60; // 5 minutes in seconds
    var timerElement = document.getElementById("sessionTimer");
    
    var countdown = setInterval(function() {
      timeLeft--;
      var minutes = Math.floor(timeLeft / 60);
      var seconds = timeLeft % 60;
      timerElement.textContent = minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
      
      if (timeLeft <= 0) {
        clearInterval(countdown);
        logout();
      }
    }, 1000);
  }

  window.extendSession = function() {
    sessionWarningShown = false;
    var warning = document.querySelector(".session-warning");
    if (warning) warning.remove();
    startSessionTimer();
    ncToast("Session extended for 30 minutes", "success");
  };

  // Auto-complete functionality
  window.setupAutoComplete = function(inputId, suggestions) {
    var input = document.getElementById(inputId);
    if (!input) return;
    
    var dropdown = document.createElement("div");
    dropdown.className = "auto-complete-dropdown";
    dropdown.style.display = "none";
    input.parentNode.appendChild(dropdown);
    
    input.addEventListener("input", function() {
      var value = this.value.toLowerCase();
      if (value.length < 2) {
        dropdown.style.display = "none";
        return;
      }
      
      var matches = suggestions.filter(function(item) {
        return item.toLowerCase().includes(value);
      });
      
      if (matches.length === 0) {
        dropdown.style.display = "none";
        return;
      }
      
      dropdown.innerHTML = matches.slice(0, 5).map(function(item) {
        return '<div class="auto-complete-item">' + item + '</div>';
      }).join("");
      
      dropdown.style.display = "block";
      
      dropdown.querySelectorAll(".auto-complete-item").forEach(function(item) {
        item.addEventListener("click", function() {
          input.value = this.textContent;
          dropdown.style.display = "none";
        });
      });
    });
    
    document.addEventListener("click", function(e) {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = "none";
      }
    });
  };

  function renderShell() {
    var session = safeJSON(SESSION_KEY, null) || { name: "Demo User", role: "User" };

    var navHtml = navGroups.map(function(group) {
      var isOpen = getGroupState(group.id);
      var itemsHtml = group.items.map(function(item) {
        return '<a class="nc-nav-link ' + (isActive(item.path) ? "active" : "") + '" href="' + href(item.path) + '">' +
          '<span class="nc-nav-icon">' + item.icon + '</span>' +
          '<span>' + item.title + '</span>' +
          '</a>';
      }).join("");
      var maxH = isOpen ? (group.items.length * 44 + 8) + "px" : "0px";
      return '<div class="nc-nav-group' + (isOpen ? "" : " collapsed") + '" data-group="' + group.id + '">' +
        '<div class="nc-nav-section"><span>' + group.label + '</span><span class="nc-nav-section-arrow">&#9660;</span></div>' +
        '<div class="nc-nav-items" style="max-height:' + maxH + '">' + itemsHtml + '</div>' +
        '</div>';
    }).join("");

    var shell = document.getElementById("his-shell");
    if (!shell) { shell = document.createElement("div"); shell.id = "his-shell"; document.body.prepend(shell); }

    shell.innerHTML =
      '<aside id="ncSidebar" class="nc-sidebar" aria-label="NovaCare HIS navigation">' +
        '<div class="nc-brand">' +
          '<div class="nc-brand-row">' +
            '<div class="nc-logo">NC</div>' +
            '<div><div class="nc-brand-title">NovaCare HIS</div><div class="nc-brand-subtitle">Offline demo system</div></div>' +
          '</div>' +
          '<div class="nc-demo-badge">&#9679; BSN210 Academic Demo</div>' +
        '</div>' +
        '<nav class="nc-nav">' + navHtml + '</nav>' +
        '<div class="nc-sidebar-footer">' +
          '<button class="nc-logout" type="button" onclick="logout()">' + ICONS.logout + ' <span>Logout</span></button>' +
        '</div>' +
      '</aside>' +
      '<div id="ncOverlay" class="nc-overlay"></div>' +
      '<header class="nc-topbar">' +
        '<div style="display:flex;align-items:center;gap:.75rem;min-width:0;">' +
          '<button id="ncMenuBtn" type="button" class="nc-menu-btn" aria-label="Open menu">' + ICONS.menu + '</button>' +
          '<div style="min-width:0;">' +
            '<div class="nc-page-kicker">' + pageSection + '</div>' +
            '<div class="nc-page-current">' + pageTitle + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="nc-user-pill">' +
          '<div class="nc-avatar">' + initials(session.name) + '</div>' +
          '<div class="nc-user-text">' +
            '<div class="nc-user-name">' + (session.name || "Demo User") + '</div>' +
            '<div class="nc-user-role">' + (session.role || "Student Nurse") + '</div>' +
          '</div>' +
        '</div>' +
      '</header>';

    var sidebar = document.getElementById("ncSidebar");
    var overlay = document.getElementById("ncOverlay");
    var menuBtn = document.getElementById("ncMenuBtn");
    function closeMenu() { sidebar.classList.remove("open"); overlay.classList.remove("show"); }
    function openMenu()  { sidebar.classList.add("open");    overlay.classList.add("show"); }
    if (menuBtn) menuBtn.addEventListener("click", openMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);
    document.querySelectorAll(".nc-nav-link").forEach(function(a) { a.addEventListener("click", closeMenu); });

    document.querySelectorAll(".nc-nav-group").forEach(function(group) {
      var section = group.querySelector(".nc-nav-section");
      var items   = group.querySelector(".nc-nav-items");
      var id      = group.dataset.group;
      if (!section || !items) return;
      section.addEventListener("click", function() {
        var isCollapsed = group.classList.contains("collapsed");
        if (isCollapsed) {
          group.classList.remove("collapsed");
          items.style.maxHeight = (group.querySelectorAll(".nc-nav-link").length * 44 + 8) + "px";
          setGroupState(id, true);
        } else {
          group.classList.add("collapsed");
          items.style.maxHeight = "0px";
          setGroupState(id, false);
        }
      });
    });

    if (showPatient) renderPatientBanner();
  }

  function renderPatientBanner() {
    var target = document.getElementById("patient-banner");
    if (!target) return;
    var p = safeJSON("his_patient", {});
    var fullName = p.firstName ? ((p.lastName || "") + ", " + (p.firstName || "")) : "No patient loaded";
    var caseNo   = p.caseNumber || p.caseNo || "&#8212;";
    var room     = p.roomNo || "&#8212;";
    var ageSex   = [p.age, p.sex].filter(Boolean).join(" &bull; ") || "&#8212;";
    var dx       = p.admittingDx ? (p.admittingDx.length > 70 ? p.admittingDx.slice(0, 70) + "&#8230;" : p.admittingDx) : "&#8212;";
    
    // Check for clinical alerts
    var alerts = [];
    var hasAlerts = false;
    
    // Check allergies
    if (p.allergies && p.allergies.trim()) {
      alerts.push('<div class="allergy-alert">⚠ ALLERGY: ' + p.allergies + '</div>');
      hasAlerts = true;
    }
    
    // Check for fall risk (example logic)
    if (p.age && parseInt(p.age) > 65) {
      alerts.push('<div class="fall-risk-high">FALL RISK</div>');
    }
    
    // Check for isolation precautions (example)
    if (p.admittingDx && p.admittingDx.toLowerCase().includes("infection")) {
      alerts.push('<div class="isolation-precaution">CONTACT PRECAUTIONS</div>');
    }
    
    var alertsHtml = alerts.length > 0 ? '<div class="patient-alerts">' + alerts.join('') + '</div>' : '';
    var cardClass = hasAlerts ? "nc-patient-card has-alerts" : "nc-patient-card";
    
    target.innerHTML =
      '<section class="' + cardClass + '" style="margin-bottom:1.25rem;">' +
        '<div class="nc-patient-main">' +
          '<div class="nc-patient-icon">PT</div>' +
          '<div>' +
            '<div class="nc-label">Active Patient</div>' +
            '<div class="nc-value" style="font-size:1.05rem;">' + fullName + '</div>' +
            '<div class="nc-muted" style="font-size:.8rem;margin-top:.15rem;">' + dx + '</div>' +
          '</div>' +
        '</div>' +
        '<div><div class="nc-label">Case No.</div><div class="nc-value">' + caseNo + '</div></div>' +
        '<div><div class="nc-label">Room</div><div class="nc-value">' + room + '</div></div>' +
        '<div><div class="nc-label">Age / Sex</div><div class="nc-value">' + ageSex + '</div></div>' +
        alertsHtml +
      '</section>';
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      renderShell();
      startSessionTimer();
      setupKeyboardShortcuts();
    });
  } else {
    renderShell();
    startSessionTimer();
    setupKeyboardShortcuts();
  }

  // Global keyboard shortcuts
  function setupKeyboardShortcuts() {
    document.addEventListener("keydown", function(e) {
      // Only trigger if not in an input field
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") {
        return;
      }
      
      // Ctrl/Cmd + shortcuts
      if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
          case "h": // Home/Dashboard
            e.preventDefault();
            window.location.href = href("index.html");
            break;
          case "r": // Registration
            e.preventDefault();
            window.location.href = href("admission/registration.html");
            break;
          case "v": // Vital Signs
            e.preventDefault();
            window.location.href = href("monitoring/vital-signs.html");
            break;
          case "s": // Save (if on a form page)
            e.preventDefault();
            if (window.saveRegistration) saveRegistration();
            if (window.ncToast) ncToast("Keyboard shortcut: Ctrl+S", "info");
            break;
        }
      }
      
      // Function key shortcuts
      switch(e.key) {
        case "F2": // Quick patient search (demo)
          e.preventDefault();
          if (window.ncToast) ncToast("F2: Patient search (demo feature)", "info");
          break;
        case "F3": // Quick orders (demo)
          e.preventDefault();
          window.location.href = href("orders-and-meds/doctors-orders.html");
          break;
        case "Escape": // Close modals/dropdowns
          var dropdown = document.querySelector(".auto-complete-dropdown");
          if (dropdown) dropdown.style.display = "none";
          var warning = document.querySelector(".session-warning");
          if (warning) warning.remove();
          break;
      }
    });
  }
})();