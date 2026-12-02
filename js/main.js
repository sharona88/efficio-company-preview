(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hdr = document.getElementById("hdr");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const darkTargets = [...document.querySelectorAll(".contact, .ftr")];
  const overlaps = (a, b) => a && b && a.top < b.bottom && a.bottom > b.top;

  const syncHeader = () => {
    if (!hdr) return;
    const scrolled = window.scrollY > 8;
    hdr.classList.toggle("scrolled", scrolled);
    const menuOpen = !!(nav && nav.classList.contains("open"));
    if (menuOpen || !darkTargets.length) {
      hdr.classList.remove("on-dark");
      return;
    }
    const hr = hdr.getBoundingClientRect();
    hdr.classList.toggle("on-dark", darkTargets.some((el) => overlaps(hr, el.getBoundingClientRect())));
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);

  const setMenu = (open) => {
    if (!nav || !burger || !hdr) return;
    nav.classList.toggle("open", open);
    hdr.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "סגירת תפריט" : "פתיחת תפריט");
    document.body.style.overflow = open ? "hidden" : "";
    syncHeader();
  };
  if (burger) burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  if (nav) nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -2% 0px", threshold: 0.01 });
    els.forEach((el, i) => {
      el.style.transitionDelay = (el.closest(".caps,.steps,.uses,.tracks,.store-grid,.faq-list") ? (i % 4) * 80 : 0) + "ms";
      io.observe(el);
    });
  } else els.forEach((el) => el.classList.add("in"));

  const WA_BASE = "https://wa.me/972528051763?text=";
  const form = document.getElementById("contactForm");
  if (!form) return;
  const err = document.getElementById("formError");
  const PHONE_RE = /^(\+972|0)([23489]|5\d|7\d)\d{7}$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = "";
    const fd = new FormData(form);
    if (String(fd.get("website") || "").trim()) return;
    const name = String(fd.get("fullName") || "").trim();
    const business = String(fd.get("business") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (name.length < 2) { err.textContent = "נא למלא שם מלא"; form.fullName.focus(); return; }
    if (!message) { err.textContent = "נא לכתוב במה אפשר לעזור"; form.message.focus(); return; }
    const phoneNorm = phone.replace(/[\s\-().]/g, "");
    if (!phone && !email) { err.textContent = "נא למלא טלפון או אימייל"; form.phone.focus(); return; }
    if (phone && !PHONE_RE.test(phoneNorm)) { err.textContent = "מספר הטלפון אינו תקין"; form.phone.focus(); return; }
    if (email && !EMAIL_RE.test(email)) { err.textContent = "כתובת האימייל אינה תקינה"; form.email.focus(); return; }
    const parts = [`היי, אני ${name}` + (business ? ` מ-${business}` : "") + ". אשמח לקבוע שיחת היכרות."];
    parts.push(message);
    if (phone) parts.push("טלפון: " + phone);
    if (email) parts.push("אימייל: " + email);
    window.open(WA_BASE + encodeURIComponent(parts.join("\n")), "_blank", "noopener");
  });
})();
