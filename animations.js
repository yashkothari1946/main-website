// Performance-First Motion & Interaction Controller (LCP & Reduced-Motion Safe)
(function () {
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768;
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = hasGsap && typeof window.ScrollTrigger !== "undefined";

  function forceVisible(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }

  function initFaqAccordions() {
    const faqs = document.querySelectorAll(".faq-item");
    faqs.forEach((item) => {
      const question = item.querySelector(".faq-question");
      if (!question || question.dataset.faqBound === "true") return;
      question.dataset.faqBound = "true";
      question.setAttribute("aria-expanded", String(item.classList.contains("active")));

      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqs.forEach((f) => {
          f.classList.remove("active");
          const q = f.querySelector(".faq-question");
          if (q) q.setAttribute("aria-expanded", "false");
        });
        if (!isActive) {
          item.classList.add("active");
          question.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function initRotatingText() {
    const el = document.getElementById("rotating-text");
    if (!el || prefersReducedMotion) return;
    const words = [
      "360° Brand Authority",
      "High-Fidelity Web Design",
      "Omnipresent SEO & GEO",
      "Strategic SMM Campaigns",
      "Marketing Automations",
      "Legendary Brand Identity",
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % words.length;
      if (hasGsap) {
        gsap.to(el, {
          y: -12,
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            el.textContent = words[idx];
            gsap.fromTo(el, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" });
          },
        });
      } else {
        el.textContent = words[idx];
      }
    }, 3500);
  }

  function initCounters() {
    const counters = document.querySelectorAll(".counter[data-target]");
    if (!counters.length) return;

    const animateCounter = (el) => {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";
      const target = parseInt(el.getAttribute("data-target"), 10);
      if (isNaN(target)) return;
      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }
      if (hasGsap) {
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(proxy.val));
          },
        });
      } else {
        el.textContent = String(target);
      }
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  function initSpotlightTracking() {
    if (isMobile || prefersReducedMotion) return;
    document.querySelectorAll(".vt-bento-card, .vt-spotlight-card, .vt-card").forEach((card) => {
      if (card.dataset.spotlightBound === "true") return;
      card.dataset.spotlightBound = "true";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }

  function initAnimations() {
    // Ensure main & hero content are always immediately visible (prevents FOUC/LCP stalls)
    const main = document.querySelector("main");
    if (main) main.style.opacity = "1";
    document.documentElement.classList.add("tw-ready");

    initFaqAccordions();
    initRotatingText();
    initCounters();
    initSpotlightTracking();

    if (prefersReducedMotion || !hasGsap) {
      forceVisible(".reveal-up, .reveal-left, .reveal-right, .vt-card");
      return;
    }

    if (hasScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Lenis smooth scroll on desktop only (native touch scroll stays silky on mobile)
    if (!isMobile && typeof window.Lenis !== "undefined") {
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothTouch: false,
      });
      if (hasScrollTrigger) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }
    }

    // Animate ONLY below-the-fold reveals gracefully without leaving above-the-fold blank
    if (hasScrollTrigger) {
      const viewThreshold = window.innerHeight * 0.92;
      gsap.utils.toArray(".reveal-up, .reveal-left, .reveal-right, .vt-card").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewThreshold) {
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }
        const fromVars = el.classList.contains("reveal-left")
          ? { x: -28, opacity: 0 }
          : el.classList.contains("reveal-right")
          ? { x: 28, opacity: 0 }
          : { y: 24, opacity: 0 };

        gsap.fromTo(
          el,
          fromVars,
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: isMobile ? 0.45 : 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // Horizontal pinned scroll on wide viewports only
      if (!isMobile && window.innerWidth >= 1024) {
        const section = document.querySelector(".horizontal-scroll-container");
        const wrapper = document.querySelector(".horizontal-scroll-wrapper");
        if (section && wrapper && wrapper.scrollWidth > window.innerWidth) {
          gsap.to(wrapper, {
            x: () => -(wrapper.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 1,
              end: () => "+=" + (wrapper.scrollWidth - window.innerWidth),
              invalidateOnRefresh: true,
            },
          });
        }
      }
    } else {
      forceVisible(".reveal-up, .reveal-left, .reveal-right, .vt-card");
    }

    if (isMobile) {
      const canvas = document.getElementById("three-canvas-container");
      if (canvas) canvas.style.display = "none";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAnimations);
  } else {
    initAnimations();
  }
})();
