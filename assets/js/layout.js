
(function () {
  const script = document.currentScript || document.querySelector('script[src$="layout.js"]');
  const root = script?.dataset.root || "";
  const pageTitle = script?.dataset.title || document.title.replace("| NovaCare HIS", "").trim();
  const pageSection = script?.dataset.section || "NovaCare HIS";
  const showPatient = script?.dataset.patient === "true";
  const SESSION_KEY = "his_session_v1";

  const navGroups = [
    { label: "Overview", items: [
      { title: "Dashboard", path: "index.html", icon: "⌂" }
    ]},
    { label: "Admission", items: [
      { title: "Patient Registration", path: "admission/registration.html", icon: "+" }
    ]},
    { label: "Nursing Care", items: [
      { title: "Daily Checklist", path: "nursing-care/daily-checklist.html", icon: "✓" },
      { title: "Health Assessment", path: "nursing-care/health-assessment.html", icon: "♢" },
      { title: "Nurses’ Notes", path: "nursing-care/nurses-notes.html", icon: "✎" }
    ]},
    { label: "Monitoring", items: [
      { title: "Vital Signs", path: "monitoring/vital-signs.html", icon: "♡" },
      { title: "Intake & Output", path: "monitoring/intake-output.html", icon: "⇄" },
      { title: "IV Sheet", path: "monitoring/iv-sheet.html", icon: "∣" }
    ]},
    { label: "Orders & Meds", items: [
      { title: "Doctor’s Orders", path: "orders-and-meds/doctors-orders.html", icon: "Rx" },
      { title: "Medication Record", path: "orders-and-meds/medication-record.html", icon: "M" }
    ]},
    { label: "Diagnostics", items: [
      { title: "Laboratory", path: "diagnostics/laboratory.html", icon: "⚗" },
      { title: "Imaging", path: "diagnostics/imaging.html", icon: "▣" }
    ]},
    { label: "Discharge & Billing", items: [
      { title: "Billing", path: "discharge-and-billing/billing.html", icon: "₱" },
      { title: "Discharge", path: "discharge-and-billing/discharge.html", icon: "↗" }
    ]}
  ];

  function safeJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  }
  function initials(name) {
    return (name || "NC").split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase() || "NC";
  }
  function normalizePath(p) {
    return decodeURIComponent((p || "").replace(/\\/g, "/")).replace(/^.*NovaCare-HIS\//, "").replace(/^\/+/, "");
  }
  function isActive(itemPath) {
    const current = normalizePath(location.pathname);
    return current.endsWith(itemPath) || (itemPath === "index.html" && /(^|\/)index\.html$/.test(current));
  }
  function href(path) { return root + path; }

  window.logout = function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = href("login.html");
  };

  function renderShell() {
    const session = safeJSON(SESSION_KEY, null) || { name: "Demo User", role: "User" };
    const navHtml = navGroups.map(group => `
      <div class="nc-nav-section">${group.label}</div>
      ${group.items.map(item => `
        <a class="nc-nav-link ${isActive(item.path) ? "active" : ""}" href="${href(item.path)}">
          <span class="nc-nav-icon">${item.icon}</span>
          <span>${item.title}</span>
        </a>`).join("")}
    `).join("");

    const shell = document.getElementById("his-shell") || document.createElement("div");
    shell.id = "his-shell";
    shell.innerHTML = `
      <aside id="ncSidebar" class="nc-sidebar" aria-label="NovaCare HIS navigation">
        <div class="nc-brand">
          <div class="nc-brand-row">
            <div class="nc-logo">NC</div>
            <div>
              <div class="nc-brand-title">NovaCare HIS</div>
              <div class="nc-brand-subtitle">Offline demo hospital workflow</div>
            </div>
          </div>
          <div class="nc-demo-badge">● Academic Demo • localStorage only</div>
        </div>
        <nav class="nc-nav">${navHtml}</nav>
        <div class="nc-sidebar-footer">
          <button class="nc-logout" type="button" onclick="logout()">Logout</button>
        </div>
      </aside>
      <div id="ncOverlay" class="nc-overlay"></div>
      <header class="nc-topbar">
        <div style="display:flex;align-items:center;gap:.75rem;min-width:0;">
          <button id="ncMenuBtn" type="button" class="nc-menu-btn" aria-label="Open menu">☰</button>
          <div style="min-width:0;">
            <div class="nc-page-kicker">${pageSection}</div>
            <div class="nc-page-current">${pageTitle}</div>
          </div>
        </div>
        <div class="nc-user-pill">
          <div class="nc-avatar">${initials(session.name)}</div>
          <div style="display:none;" class="nc-user-text">
            <div class="nc-user-name">${session.name || "Demo User"}</div>
            <div class="nc-user-role">${session.role || "Student Nurse"}</div>
          </div>
        </div>
      </header>
    `;
    if (!document.getElementById("his-shell")) document.body.prepend(shell);

    const sidebar = document.getElementById("ncSidebar");
    const overlay = document.getElementById("ncOverlay");
    const menuBtn = document.getElementById("ncMenuBtn");
    function closeMenu() { sidebar.classList.remove("open"); overlay.classList.remove("show"); }
    function openMenu() { sidebar.classList.add("open"); overlay.classList.add("show"); }
    menuBtn?.addEventListener("click", openMenu);
    overlay?.addEventListener("click", closeMenu);
    document.querySelectorAll(".nc-nav-link").forEach(a => a.addEventListener("click", closeMenu));

    if (showPatient) renderPatientBanner();
  }

  function renderPatientBanner() {
    const target = document.getElementById("patient-banner");
    if (!target) return;
    const patient = safeJSON("his_patient", {});
    const fullName = patient.firstName ? `${patient.lastName || ""}, ${patient.firstName || ""}` : "No patient loaded";
    const caseNo = patient.caseNumber || patient.caseNo || "—";
    const room = patient.roomNo || "—";
    const ageSex = [patient.age, patient.sex].filter(Boolean).join(" • ") || "—";
    target.innerHTML = `
      <section class="nc-patient-card">
        <div class="nc-patient-main">
          <div class="nc-patient-icon">PT</div>
          <div>
            <div class="nc-label">Active Patient</div>
            <div class="nc-value">${fullName}</div>
            <div class="nc-muted" style="font-size:.84rem;">Loaded from Patient Registration</div>
          </div>
        </div>
        <div><div class="nc-label">Case No.</div><div class="nc-value">${caseNo}</div></div>
        <div><div class="nc-label">Room</div><div class="nc-value">${room}</div></div>
        <div><div class="nc-label">Age / Sex</div><div class="nc-value">${ageSex}</div></div>
      </section>`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderShell);
  } else {
    renderShell();
  }
})();
