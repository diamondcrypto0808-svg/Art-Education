/* =====================================================
   京都藝術通信教育部 学習管理システム
   Shared JS Layer — i18n, sidebar, helpers
   ===================================================== */

(function () {
  "use strict";

  /* ---------- i18n Dictionary ---------- */
  const dict = {
    ja: {
      "brand.jp": "京都藝術通信教育部",
      "brand.en": "Kyoto Arts Distance Learning",
      "nav.dashboard": "ダッシュボード",
      "nav.courses": "講座一覧",
      "nav.myCourses": "受講中の講座",
      "nav.messages": "メッセージ",
      "nav.meetings": "オンライン面談",
      "nav.certificates": "修了証",
      "nav.payment": "お支払い",
      "nav.profile": "プロフィール",
      "nav.admin": "管理メニュー",
      "nav.adminDash": "管理ダッシュボード",
      "nav.adminCourses": "講座管理",
      "nav.adminStudents": "受講者管理",
      "nav.adminPayments": "決済管理",
      "nav.logout": "ログアウト",
      "common.search": "検索...",
      "common.minutes": "分",
      "common.lessons": "本",
      "common.students": "名",
      "common.complete": "完了",
      "common.inProgress": "受講中",
      "common.locked": "未開講",
      "common.viewAll": "すべて見る",
      "common.detail": "詳細",
      "common.continue": "続きから受講",
      "common.start": "受講を開始",
      "common.send": "送信",
      "common.cancel": "キャンセル",
      "common.confirm": "確定する",
      "common.save": "保存",
      "common.edit": "編集",
      "common.delete": "削除",
      "common.upload": "アップロード",
      "common.download": "ダウンロード",
      "common.signin": "ログイン",
      "common.signup": "新規登録",
      "common.signout": "サインアウト",
      "common.welcome": "ようこそ"
    },
    en: {
      "brand.jp": "Kyoto Arts Online Academy",
      "brand.en": "Distance Learning Platform",
      "nav.dashboard": "Dashboard",
      "nav.courses": "Courses",
      "nav.myCourses": "My Learning",
      "nav.messages": "Messages",
      "nav.meetings": "Sessions",
      "nav.certificates": "Certificates",
      "nav.payment": "Billing",
      "nav.profile": "Profile",
      "nav.admin": "Admin",
      "nav.adminDash": "Admin Home",
      "nav.adminCourses": "Course Manager",
      "nav.adminStudents": "Students",
      "nav.adminPayments": "Payments",
      "nav.logout": "Sign out",
      "common.search": "Search...",
      "common.minutes": " min",
      "common.lessons": " lessons",
      "common.students": " students",
      "common.complete": "Completed",
      "common.inProgress": "In progress",
      "common.locked": "Locked",
      "common.viewAll": "View all",
      "common.detail": "Details",
      "common.continue": "Continue",
      "common.start": "Start learning",
      "common.send": "Send",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm",
      "common.save": "Save",
      "common.edit": "Edit",
      "common.delete": "Delete",
      "common.upload": "Upload",
      "common.download": "Download",
      "common.signin": "Sign in",
      "common.signup": "Create account",
      "common.signout": "Sign out",
      "common.welcome": "Welcome"
    }
  };

  let currentLocale = localStorage.getItem("kuad.locale") || "ja";

  function t(key) {
    return (dict[currentLocale] && dict[currentLocale][key]) || dict.ja[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
  }

  function setLocale(loc) {
    currentLocale = loc;
    localStorage.setItem("kuad.locale", loc);
    document.documentElement.setAttribute("lang", loc);
    applyTranslations();
    document.querySelectorAll(".locale-switcher__item").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-locale") === loc);
    });
    const btnLabel = document.querySelector(".locale-switcher__btn-label");
    if (btnLabel) btnLabel.textContent = loc === "ja" ? "日本語" : "English";
  }

  /* ---------- Icons (Inline SVG) ---------- */
  const icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12L12 4l9 8M5 10v10h14V10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4v16a2 2 0 002 2h14V4H6a2 2 0 00-2 2zm0 0v14"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4l14 8-14 8V4z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3v-4z"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="6"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9zM13.7 21a2 2 0 01-3.4 0"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 6l6 6-6 6"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="8" r="3"/><path d="M3 21c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2"/><path d="M21 19c0-2 -1.5-3.5-3.5-3.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 20h18M6 16v-5M11 16V8M16 16V12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M6 18L18 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18 14 14 0 010-18z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v12m-5-5l5 5 5-5M4 21h16"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12L21 4l-7 17-2-8-7-1z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    fullscreen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h6M4 4v6M4 20h6M4 20v-6M20 4h-6M20 4v6M20 20h-6M20 20v-6"/></svg>',
    volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 5L6 9H2v6h4l5 4V5zM15 9a4 4 0 010 6"/></svg>',
    speed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 14l4-4M3 12a9 9 0 1118 0H3z"/></svg>',
    yen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 4l6 8 6-8M6 12h12M6 16h12M12 12v8"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-6-6z"/><path d="M14 3v6h6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M12 11v5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.5L22 10l-5 4.5L18.5 22 12 18l-6.5 4L7 14.5 2 10l7-1.5z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21.4 11l-9.2 9.2a5 5 0 01-7-7l9.2-9.2a3.5 3.5 0 015 5L10.3 18a2 2 0 01-3-3l8-8"/></svg>',
    moreH: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v6m0 6v6M3 12h6m6 0h6M5 5l4 4m6 6l4 4M5 19l4-4m6-6l4-4"/></svg>'
  };

  /* ---------- Sidebar Render ---------- */
  function renderSidebar(activeKey, role) {
    const isAdmin = role === "admin";
    const studentLinks = [
      { key: "dashboard", href: "dashboard.html", icon: "home", label: "nav.dashboard" },
      { key: "courses", href: "courses.html", icon: "book", label: "nav.courses" },
      { key: "myCourses", href: "course-detail.html", icon: "video", label: "nav.myCourses" },
      { key: "messages", href: "messages.html", icon: "chat", label: "nav.messages", badge: 3 },
      { key: "meetings", href: "meetings.html", icon: "calendar", label: "nav.meetings" },
      { key: "certificates", href: "certificates.html", icon: "award", label: "nav.certificates" },
      { key: "payment", href: "payment.html", icon: "card", label: "nav.payment" }
    ];

    const adminLinks = [
      { key: "adminDash", href: "admin.html", icon: "chart", label: "nav.adminDash" },
      { key: "adminCourses", href: "admin-courses.html", icon: "book", label: "nav.adminCourses" },
      { key: "adminStudents", href: "admin-students.html", icon: "users", label: "nav.adminStudents" },
      { key: "adminPayments", href: "admin-payments.html", icon: "card", label: "nav.adminPayments" },
      { key: "messages", href: "messages.html", icon: "chat", label: "nav.messages" }
    ];

    const links = isAdmin ? adminLinks : studentLinks;
    const sectionLabel = isAdmin ? "ADMINISTRATION" : "LEARNING";

    const userName = isAdmin ? "藤原 美咲" : "山田 真理子";
    const userRole = isAdmin ? "事務局スタッフ" : "受講者";
    const userInitial = isAdmin ? "藤" : "山";

    return `
      <aside class="sidebar" data-sidebar>
        <div class="sidebar__brand">
          <div class="brand-mark">
            <div class="brand-mark__seal">藝</div>
            <div class="brand-mark__text">
              <div class="brand-mark__text-jp" data-i18n="brand.jp">京都藝術通信教育部</div>
              <div class="brand-mark__text-en" data-i18n="brand.en">Kyoto Arts Distance Learning</div>
            </div>
          </div>
        </div>
        <div class="sidebar__section">${sectionLabel}</div>
        <ul class="sidebar__nav">
          ${links.map((link) => `
            <li>
              <a href="${link.href}" class="sidebar__link ${link.key === activeKey ? "is-active" : ""}">
                <span class="sidebar__icon">${icons[link.icon]}</span>
                <span data-i18n="${link.label}">${t(link.label)}</span>
                ${link.badge ? `<span class="sidebar__badge">${link.badge}</span>` : ""}
              </a>
            </li>
          `).join("")}
        </ul>
        ${!isAdmin ? `
          <div class="sidebar__section">SUPPORT</div>
          <ul class="sidebar__nav">
            <li><a href="profile.html" class="sidebar__link ${activeKey === "profile" ? "is-active" : ""}"><span class="sidebar__icon">${icons.user}</span><span data-i18n="nav.profile">プロフィール</span></a></li>
            <li><a href="index.html" class="sidebar__link"><span class="sidebar__icon">${icons.settings}</span><span data-i18n="nav.logout">ログアウト</span></a></li>
          </ul>
        ` : `
          <div class="sidebar__section">系統</div>
          <ul class="sidebar__nav">
            <li><a href="dashboard.html" class="sidebar__link"><span class="sidebar__icon">${icons.user}</span>受講者画面</a></li>
            <li><a href="index.html" class="sidebar__link"><span class="sidebar__icon">${icons.settings}</span><span data-i18n="nav.logout">ログアウト</span></a></li>
          </ul>
        `}
        <div class="sidebar__footer">
          <div class="sidebar__user">
            <div class="avatar">${userInitial}</div>
            <div class="sidebar__user-info">
              <div class="sidebar__user-name">${userName}</div>
              <div class="sidebar__user-role">${userRole}</div>
            </div>
          </div>
        </div>
      </aside>
    `;
  }

  /* ---------- Topbar Render ---------- */
  function renderTopbar(opts = {}) {
    return `
      <header class="topbar">
        <button class="mobile-nav-toggle" data-nav-toggle aria-label="メニュー">${icons.menu}</button>
        <div class="topbar__search">
          <span class="topbar__search-icon">${icons.search}</span>
          <input type="text" placeholder="講座・講師を検索..." data-i18n-placeholder="common.search" />
        </div>
        <div class="topbar__actions">
          <div class="locale-switcher" data-locale-switcher>
            <button class="locale-switcher__btn" data-locale-toggle>
              ${icons.globe}
              <span class="locale-switcher__btn-label">日本語</span>
            </button>
            <div class="locale-switcher__menu">
              <div class="locale-switcher__item is-active" data-locale="ja">日本語</div>
              <div class="locale-switcher__item" data-locale="en">English</div>
            </div>
          </div>
          <div class="notif-wrapper" style="position: relative;" data-notif-wrapper>
            <button class="icon-btn" data-notif-toggle aria-label="通知">
              ${icons.bell}
              <span class="icon-btn__dot"></span>
            </button>
            <div class="notif-dropdown">
              <div class="notif-dropdown__header">
                <strong style="font-size: 14px;">通知</strong>
                <button class="text-sm" style="color: var(--color-ai);">すべて既読</button>
              </div>
              <div class="notif-dropdown__items">
                <div class="notif-item">
                  <div class="notif-item__icon">${icons.video}</div>
                  <div class="notif-item__content">
                    <div class="notif-item__title">新しい講義「侘び寂びの哲学」が公開されました</div>
                    <div class="notif-item__time">15分前</div>
                  </div>
                </div>
                <div class="notif-item">
                  <div class="notif-item__icon">${icons.chat}</div>
                  <div class="notif-item__content">
                    <div class="notif-item__title">講師の中村先生から添削が返却されました</div>
                    <div class="notif-item__time">2時間前</div>
                  </div>
                </div>
                <div class="notif-item">
                  <div class="notif-item__icon">${icons.award}</div>
                  <div class="notif-item__content">
                    <div class="notif-item__title">「書道入門」の修了証を発行しました</div>
                    <div class="notif-item__time">昨日</div>
                  </div>
                </div>
                <div class="notif-item">
                  <div class="notif-item__icon">${icons.calendar}</div>
                  <div class="notif-item__content">
                    <div class="notif-item__title">明日のオンライン面談 (14:00) のリマインダー</div>
                    <div class="notif-item__time">3時間前</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a href="profile.html" class="icon-btn" aria-label="プロフィール" style="background: var(--bg-secondary);">
            <div class="avatar avatar--sm">${opts.userInitial || "山"}</div>
          </a>
        </div>
      </header>
    `;
  }

  /* ---------- Mount Layout ---------- */
  function mountLayout(activeKey, options = {}) {
    const role = options.role || "student";
    const sidebarMount = document.querySelector("[data-mount=sidebar]");
    const topbarMount = document.querySelector("[data-mount=topbar]");
    if (sidebarMount) sidebarMount.outerHTML = renderSidebar(activeKey, role);
    if (topbarMount) topbarMount.outerHTML = renderTopbar(options);
    initInteractions();
    applyTranslations();
  }

  /* ---------- Interactions ---------- */
  function initInteractions() {
    // Mobile nav toggle
    const navToggle = document.querySelector("[data-nav-toggle]");
    const sidebar = document.querySelector("[data-sidebar]") || document.querySelector(".sidebar");
    if (navToggle && sidebar) {
      let backdrop = document.querySelector(".sidebar-backdrop");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.className = "sidebar-backdrop";
        document.body.appendChild(backdrop);
      }
      navToggle.addEventListener("click", () => {
        sidebar.classList.toggle("is-open");
        backdrop.classList.toggle("is-visible");
      });
      backdrop.addEventListener("click", () => {
        sidebar.classList.remove("is-open");
        backdrop.classList.remove("is-visible");
      });
    }

    // Locale switcher
    const localeSwitcher = document.querySelector("[data-locale-switcher]");
    const localeToggle = document.querySelector("[data-locale-toggle]");
    if (localeToggle && localeSwitcher) {
      localeToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        localeSwitcher.classList.toggle("is-open");
      });
      document.addEventListener("click", () => localeSwitcher.classList.remove("is-open"));
      document.querySelectorAll(".locale-switcher__item").forEach((item) => {
        item.addEventListener("click", () => {
          const loc = item.getAttribute("data-locale");
          setLocale(loc);
          localeSwitcher.classList.remove("is-open");
          showToast(loc === "ja" ? "日本語に切り替えました" : "Switched to English");
        });
      });
    }

    // Notifications
    const notifWrapper = document.querySelector("[data-notif-wrapper]");
    const notifToggle = document.querySelector("[data-notif-toggle]");
    if (notifToggle && notifWrapper) {
      notifToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        notifWrapper.classList.toggle("is-open");
      });
      document.addEventListener("click", (e) => {
        if (!notifWrapper.contains(e.target)) notifWrapper.classList.remove("is-open");
      });
    }

    // Set locale on init
    setLocale(currentLocale);
  }

  /* ---------- Toast ---------- */
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<span class="toast__icon">${icons.sparkle}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.3s";
    }, 2400);
    setTimeout(() => toast.remove(), 2800);
  }

  /* ---------- Helpers ---------- */
  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  function formatCurrency(amount) {
    return "¥" + amount.toLocaleString("ja-JP");
  }

  /* ---------- Sample Data (in-memory) ---------- */
  const courses = [
    {
      id: 1,
      code: "WBI-101",
      slug: "wabi-sabi",
      category: "美学・芸術思想",
      title: "侘び寂びの哲学｜日本美学入門",
      instructor: "中村 宗達 教授",
      instructorTitle: "京都藝術大学 美学研究科",
      instructorInitial: "中",
      duration: "全 12 回 (約 480 分)",
      students: 248,
      level: "初級〜中級",
      rating: 4.9,
      price: 38000,
      monthly: 4800,
      progress: 65,
      lessons: 12,
      cover: "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?auto=format&fit=crop&w=1200&q=80",
      tag: "新講座",
      description: "千利休、芭蕉、世阿弥に至る日本美学の系譜を辿りながら、現代に生きる「侘び寂び」の精神を体系的に学びます。映像資料と専門書の精読を通じ、深遠なる日本文化の核心に触れる入門講座です。"
    },
    {
      id: 2,
      code: "JCL-201",
      slug: "calligraphy",
      category: "書道・墨蹟",
      title: "書道入門｜筆の運びと心の整え",
      instructor: "白石 蘭 講師",
      instructorTitle: "毎日書道展 審査会員",
      instructorInitial: "白",
      duration: "全 10 回 (約 360 分)",
      students: 412,
      level: "初級",
      rating: 4.8,
      price: 28000,
      monthly: 3800,
      progress: 100,
      lessons: 10,
      cover: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
      tag: "人気",
      description: "毛筆の基礎から、楷書・行書・草書の実践まで。一文字に込められた呼吸を学び、心を整える書の世界へと誘います。"
    },
    {
      id: 3,
      code: "TEA-301",
      slug: "tea-ceremony",
      category: "茶道",
      title: "茶の湯の世界｜表千家流の歩み",
      instructor: "千宗 美和子 教授",
      instructorTitle: "表千家流師範",
      instructorInitial: "千",
      duration: "全 15 回 (約 600 分)",
      students: 186,
      level: "中級",
      rating: 4.9,
      price: 52000,
      monthly: 6800,
      progress: 32,
      lessons: 15,
      cover: "https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1200&q=80",
      tag: "受講中",
      description: "「和敬清寂」の精神に基づき、茶の湯の歴史・道具・点前を映像で学びます。表千家流の伝統的な作法を、自宅で丁寧に習得できる本格講座です。"
    },
    {
      id: 4,
      code: "IKE-150",
      slug: "ikebana",
      category: "華道・いけばな",
      title: "いけばな｜池坊の伝統と現代",
      instructor: "池坊 真理 講師",
      instructorTitle: "池坊華道家",
      instructorInitial: "池",
      duration: "全 8 回 (約 280 分)",
      students: 167,
      level: "初級",
      rating: 4.7,
      price: 24000,
      monthly: 3200,
      progress: 0,
      lessons: 8,
      cover: "https://images.unsplash.com/photo-1490723286627-4b66e6b2882a?auto=format&fit=crop&w=1200&q=80",
      tag: "近日開講",
      description: "草木の命を活け、空間に表現する「いけばな」。池坊の伝統技法と現代的感覚を融合した、生花の真髄を学ぶ講座です。"
    },
    {
      id: 5,
      code: "POE-220",
      slug: "haiku",
      category: "詩歌・文学",
      title: "俳句のこころ｜十七音の宇宙",
      instructor: "小林 一茶郎 教授",
      instructorTitle: "現代俳句協会 顧問",
      instructorInitial: "小",
      duration: "全 10 回 (約 320 分)",
      students: 298,
      level: "初級〜上級",
      rating: 4.8,
      price: 26000,
      monthly: 3500,
      progress: 18,
      lessons: 10,
      cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
      tag: "推薦",
      description: "芭蕉、蕪村、一茶、子規。日本人の精神を映し続けてきた俳句の歴史と作法を学び、自身の十七音を編む実践講座です。"
    },
    {
      id: 6,
      code: "ARC-301",
      slug: "architecture",
      category: "日本建築・空間",
      title: "日本建築の意匠｜数寄屋から現代まで",
      instructor: "黒川 直人 教授",
      instructorTitle: "建築史家・京都藝術大学",
      instructorInitial: "黒",
      duration: "全 14 回 (約 560 分)",
      students: 142,
      level: "中級〜上級",
      rating: 4.9,
      price: 48000,
      monthly: 6200,
      progress: 0,
      lessons: 14,
      cover: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
      tag: "新講座",
      description: "桂離宮、伊勢神宮、現代の建築まで。日本建築に通底する「間」と「素材」の美学を、豊富な映像資料とともに紐解きます。"
    }
  ];

  /* ---------- Expose Public API ---------- */
  window.KUAD = {
    t,
    setLocale,
    icons,
    mountLayout,
    initInteractions,
    showToast,
    formatTime,
    formatCurrency,
    courses
  };

  // Auto-init on DOMContentLoaded
  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
  });
})();
