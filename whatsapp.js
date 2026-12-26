// Global Vybtek WhatsApp Assistant & Mobile Sticky Conversion Bar
(function () {
  const WA_NUMBER = "918000530501";

  function trackEvent(eventName, details) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...details });
  }

  function ensureWhatsAppWidget() {
    if (document.querySelector(".floating-whatsapp")) return;
    const wrapper = document.createElement("div");
    wrapper.className = "floating-whatsapp";
    wrapper.innerHTML = `
      <div class="chat-box" id="vybtek-wa-chat" role="dialog" aria-label="Vybtek WhatsApp Quick Chat">
        <div class="chat-header">
          <img src="/images/favicon.png" alt="Vybtek IT Solutions" class="profile-picture" width="40" height="40" />
          <div class="header-info">
            <p class="account-name">Vybtek Support &amp; AI Desk</p>
            <p class="status-message">Online · Replies in minutes</p>
          </div>
          <button type="button" class="close-button" aria-label="Close WhatsApp chat">&times;</button>
        </div>
        <div class="chat-body">
          <div class="message">
            Hi! Share what you want to build (AI Agents, Custom Software, Website, or SEO &amp; GEO) and we'll connect you with a lead architect.
          </div>
          <div class="wa-quick-replies" aria-label="Quick message templates">
            <button type="button" class="wa-quick-chip" data-prefill="Hi Vybtek, I need an estimate for an AI / custom software project.">AI &amp; Software Quote</button>
            <button type="button" class="wa-quick-chip" data-prefill="Hi Vybtek, I want a Website / SEO, AEO, GEO &amp; SXO growth audit.">Search &amp; SEO Audit</button>
            <button type="button" class="wa-quick-chip" data-prefill="Hi Vybtek, I'd like to schedule a free consultation call.">Book Free Call</button>
          </div>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <a href="tel:+918000530501" style="flex:1;min-height:40px;border-radius:10px;background:#0A0C12;color:#FFFFFF;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;"><i class="fas fa-phone-alt"></i> Call Desk</a>
            <a href="/contact#consultation" style="flex:1;min-height:40px;border-radius:10px;background:#0052CC;color:#FFFFFF;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;"><i class="fas fa-calendar-check"></i> Book Call</a>
          </div>
        </div>
        <div class="chat-footer">
          <input type="text" class="chat-input" placeholder="Type your message..." aria-label="WhatsApp message text" />
          <button type="button" class="send-button" aria-label="Send message on WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </div>
      </div>
      <button type="button" class="whatsapp-button" aria-label="Open Vybtek WhatsApp chat" aria-expanded="false" aria-controls="vybtek-wa-chat">
        <span class="notification" aria-hidden="true">1</span>
        <svg class="whatsapp-icon" viewBox="0 0 448 512" aria-hidden="true">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
      </button>
    `;
    document.body.appendChild(wrapper);
  }

  function ensureMobileAppSheet() {
    if (document.getElementById("vt-app-sheet")) return;
    const backdrop = document.createElement("div");
    backdrop.id = "vt-app-sheet-backdrop";
    backdrop.className = "vt-app-sheet-backdrop";

    const sheet = document.createElement("div");
    sheet.id = "vt-app-sheet";
    sheet.className = "vt-app-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-label", "Quick App Navigator");
    sheet.innerHTML = `
      <div class="vt-app-sheet-handle" aria-hidden="true"><span></span></div>
      <div class="vt-app-sheet-head">
        <div>
          <div class="vt-app-sheet-kicker">App Navigator</div>
          <div class="vt-app-sheet-title">Jump Directly Anywhere</div>
        </div>
        <button type="button" id="vt-app-sheet-close" class="vt-app-sheet-close" aria-label="Close Navigator">&times;</button>
      </div>
      <div id="vt-app-page-jumps" class="vt-app-jump-wrap"></div>
      <div class="vt-app-tabs" role="tablist" aria-label="Quick App Categories">
        <button type="button" role="tab" class="vt-app-cat-btn is-active" data-app-tab="growth" aria-selected="true">Growth &amp; Search</button>
        <button type="button" role="tab" class="vt-app-cat-btn" data-app-tab="work" aria-selected="false">Case Studies</button>
        <button type="button" role="tab" class="vt-app-cat-btn" data-app-tab="connect" aria-selected="false">Call &amp; Consult</button>
      </div>
      <div class="vt-app-panels">
        <div class="vt-app-panel is-active" data-app-panel="growth">
          <a href="/services/digital-marketing/seo" class="vt-app-card"><strong>SEO · AEO · GEO · AIO · SXO</strong><span>Rank on Google, Snippets &amp; ChatGPT</span></a>
          <a href="/services/digital-marketing" class="vt-app-card"><strong>Performance Marketing Hub</strong><span>Paid Search, Social &amp; Revenue Funnels</span></a>
          <a href="/services/digital-marketing/ai-video" class="vt-app-card"><strong>Commercial Video &amp; Reels</strong><span>Scroll-stopping Meta &amp; YouTube ads</span></a>
          <a href="/services/website-development" class="vt-app-card"><strong>High-Speed Websites</strong><span>Conversion-tuned brand storefronts</span></a>
          <a href="/services/ai-development" class="vt-app-card"><strong>AI Agents &amp; Automation</strong><span>24/7 WhatsApp &amp; lead qualification</span></a>
        </div>
        <div class="vt-app-panel" data-app-panel="work">
          <a href="/project-sattvayoga" class="vt-app-card"><strong>Sattva Yoga (+30–40% Growth)</strong><span>Website + GMB + Ads &amp; global guests</span></a>
          <a href="/project-patientxpress" class="vt-app-card"><strong>PatientXpress (20K+ Calls/Mo)</strong><span>Dental healthcare AI + 360 marketing</span></a>
          <a href="/project-listitnow" class="vt-app-card"><strong>ListItNow (107 Cities)</strong><span>Programmatic local SEO &amp; PropTech scale</span></a>
          <a href="/project-addins" class="vt-app-card"><strong>AddinsEDU (50K+ Users)</strong><span>EdTech enrollment &amp; paid campaigns</span></a>
          <a href="/portfolio" class="vt-app-card"><strong>View All 8 Case Studies &rarr;</strong><span>Explore full proven client work</span></a>
        </div>
        <div class="vt-app-panel" data-app-panel="connect">
          <a href="/contact#consultation" class="vt-app-card"><strong>Book Free Strategy Call</strong><span>Get a tailored 5-pillar growth roadmap</span></a>
          <a href="tel:+918000530501" class="vt-app-card"><strong>Call Studio Desk</strong><span>Direct line: +91 80005 30501</span></a>
          <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Vybtek, I need help growing my business.")}" target="_blank" rel="noopener noreferrer" class="vt-app-card"><strong>Message on WhatsApp</strong><span>Instant replies from strategists</span></a>
          <a href="/faq" class="vt-app-card"><strong>FAQ &amp; Pricing Guide</strong><span>Scopes, retainers &amp; timelines</span></a>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);

    const populateSectionJumps = () => {
      const container = document.getElementById("vt-app-page-jumps");
      if (!container) return;
      const items = [];
      document.querySelectorAll("main section").forEach((sec, idx) => {
        if (idx === 0 || sec.offsetHeight < 120) return;
        const h = sec.querySelector("h2, .vt-section-label");
        if (!h) return;
        const raw = h.textContent.replace(/\s+/g, " ").trim();
        if (!raw || raw.length < 3) return;
        if (!sec.id) sec.id = "vt-sec-" + idx;
        const clean = raw.replace(/^\d+\s*\/\/\s*/, "").slice(0, 26);
        items.push({ id: sec.id, label: clean });
      });
      if (!items.length) {
        container.innerHTML = "";
        return;
      }
      container.innerHTML = `<div class="vt-app-jump-label">On This Screen</div><div class="vt-app-jump-strip">${items.slice(0, 8).map((it) => `<button type="button" class="vt-app-jump-chip" data-jump-id="${it.id}">${it.label}</button>`).join("")}</div>`;
      container.querySelectorAll("[data-jump-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.getElementById(btn.dataset.jumpId);
          closeSheet();
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    };

    const closeSheet = () => {
      sheet.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.querySelectorAll("[data-app-explore]").forEach((b) => b.setAttribute("aria-expanded", "false"));
    };
    const openSheet = () => {
      populateSectionJumps();
      sheet.classList.add("is-open");
      backdrop.classList.add("is-open");
      document.querySelectorAll("[data-app-explore]").forEach((b) => b.setAttribute("aria-expanded", "true"));
    };

    sheet._toggle = () => (sheet.classList.contains("is-open") ? closeSheet() : openSheet());
    sheet._close = closeSheet;

    backdrop.addEventListener("click", closeSheet);
    sheet.querySelector("#vt-app-sheet-close").addEventListener("click", closeSheet);
    sheet.querySelectorAll("[data-app-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.appTab;
        sheet.querySelectorAll("[data-app-tab]").forEach((b) => {
          const active = b === tab;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        sheet.querySelectorAll("[data-app-panel]").forEach((p) => {
          p.classList.toggle("is-active", p.dataset.appPanel === key);
        });
      });
    });
    sheet.querySelectorAll("a.vt-app-card").forEach((a) => {
      a.addEventListener("click", closeSheet);
    });
  }

  function ensureMobileStickyCta() {
    if (document.querySelector(".vt-mobile-cta-bar")) return;
    ensureMobileAppSheet();
    const curPath = (location.pathname || "/").replace(/\.html$/i, "") || "/";
    const isHome = curPath === "/";
    const isServices = curPath.startsWith("/services") || curPath.startsWith("/products");
    const isWork = curPath.startsWith("/portfolio") || curPath.startsWith("/project");

    const bar = document.createElement("aside");
    bar.className = "vt-mobile-cta-bar";
    bar.setAttribute("aria-label", "Mobile App Navigation");
    bar.innerHTML = `
      <a href="/" class="vt-app-tab ${isHome ? "is-active" : ""}" data-cta="app_home">
        <i class="fas fa-home" aria-hidden="true"></i><span>Home</span>
      </a>
      <a href="/services/digital-marketing" class="vt-app-tab ${isServices ? "is-active" : ""}" data-cta="app_services">
        <i class="fas fa-rocket" aria-hidden="true"></i><span>Growth</span>
      </a>
      <button type="button" class="vt-app-tab vt-app-tab-center" data-app-explore="true" aria-expanded="false" aria-controls="vt-app-sheet">
        <i class="fas fa-compass" aria-hidden="true"></i><span>Explore</span>
      </button>
      <a href="/portfolio" class="vt-app-tab ${isWork ? "is-active" : ""}" data-cta="app_work">
        <i class="fas fa-briefcase" aria-hidden="true"></i><span>Work</span>
      </a>
      <button type="button" class="vt-app-tab vt-app-tab-chat" data-app-chat="true" aria-expanded="false" aria-controls="vybtek-wa-chat">
        <i class="fab fa-whatsapp" aria-hidden="true"></i><span>Chat</span>
      </button>
    `;
    bar.querySelector("[data-app-explore]").addEventListener("click", () => {
      const chatBox = document.getElementById("vybtek-wa-chat");
      if (chatBox) chatBox.classList.remove("active");
      const sh = document.getElementById("vt-app-sheet");
      if (sh && sh._toggle) sh._toggle();
      trackEvent("mobile_app_explore_toggle", { page_path: location.pathname });
    });
    bar.querySelector("[data-app-chat]").addEventListener("click", () => {
      const sh = document.getElementById("vt-app-sheet");
      if (sh && sh._close) sh._close();
      const waBtn = document.querySelector(".whatsapp-button");
      if (waBtn) waBtn.click();
      trackEvent("mobile_app_chat_toggle", { page_path: location.pathname });
    });
    document.body.appendChild(bar);
  }

  function initWidgetHandlers() {
    ensureWhatsAppWidget();
    ensureMobileStickyCta();

    const whatsappButton = document.querySelector(".whatsapp-button");
    const chatBox = document.querySelector(".chat-box");
    const closeButton = document.querySelector(".close-button");
    const notification = document.querySelector(".notification");
    const sendButton = document.querySelector(".send-button");
    const chatInput = document.querySelector(".chat-input");

    if (!whatsappButton || !chatBox) return;

    // Normalize any legacy profile photo relative paths on existing hardcoded widgets
    const avatar = chatBox.querySelector(".profile-picture");
    if (avatar && avatar.getAttribute("src") && !avatar.getAttribute("src").startsWith("/")) {
      avatar.setAttribute("src", "/images/favicon.png");
    }

    if (notification) {
      setTimeout(() => {
        if (!chatBox.classList.contains("active")) notification.classList.add("active");
      }, 3500);
    }

    const openOrToggle = () => {
      const opening = !chatBox.classList.contains("active");
      chatBox.classList.toggle("active", opening);
      whatsappButton.setAttribute("aria-expanded", String(opening));
      if (notification) notification.classList.remove("active");
      if (opening) {
        trackEvent("whatsapp_chat_open", { page_path: location.pathname });
        if (chatInput) setTimeout(() => chatInput.focus(), 120);
      }
    };

    const closeChat = () => {
      chatBox.classList.remove("active");
      whatsappButton.setAttribute("aria-expanded", "false");
    };

    const sendToWhatsApp = (overrideMessage) => {
      const text = (overrideMessage || (chatInput ? chatInput.value : "")).trim() || "Hi Vybtek, I would like to discuss a project.";
      trackEvent("whatsapp_message_send", { page_path: location.pathname });
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    };

    whatsappButton.addEventListener("click", openOrToggle);
    if (closeButton) closeButton.addEventListener("click", closeChat);
    if (sendButton) sendButton.addEventListener("click", () => sendToWhatsApp());

    chatBox.querySelectorAll(".wa-quick-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const msg = chip.getAttribute("data-prefill") || chip.textContent;
        if (chatInput) chatInput.value = msg;
        sendToWhatsApp(msg);
      });
    });

    if (chatInput) {
      chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          sendToWhatsApp();
        } else if (e.key === "Escape") {
          closeChat();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && chatBox.classList.contains("active")) {
        closeChat();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWidgetHandlers);
  } else {
    initWidgetHandlers();
  }
})();
