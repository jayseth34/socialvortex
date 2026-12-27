/* Social Vortex — shared site details + "Let's Talk" screen + testimonials.
   Edit the details here once and every page picks them up. */
const SITE = {
  email: "hello@socialvortex.studio",
  // Paste the full profile links here. Anything left empty shows as plain text instead of a broken link.
  social: { instagram: "", tiktok: "", linkedin: "" },
  // Add real client quotes here and the testimonials section appears on the home page:
  // { quote: "…", name: "…", role: "…, Company" }
  testimonials: [],
};

(function () {
  "use strict";
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  /* ---------- "Let's Talk" screen ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "talk";
  dlg.setAttribute("aria-labelledby", "talk-title");
  dlg.setAttribute("data-lenis-prevent", "");
  dlg.innerHTML = `
    <div class="talk-top">
      <a href="index.html" class="talk-logo">SOCIAL VORTEX</a>
      <button type="button" class="talk-close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Close</button>
    </div>
    <svg class="talk-spiral" viewBox="-50 -50 100 100" aria-hidden="true"><path/></svg>
    <div class="talk-body">
      <h2 class="talk-title" id="talk-title"><span>GOT A FEED</span><span>THAT NEEDS</span><span>FEEDING?</span></h2>
      <div class="talk-info">
        <p class="talk-label">Start a project</p>
        <a class="talk-mail" href="mailto:${SITE.email}?subject=New%20project">${SITE.email}</a>
        <p class="talk-label">We’re around</p>
        <p class="talk-text">Monday–Friday, 10:00 – 18:00</p>
        <p class="talk-label">Have a look around</p>
        <p class="talk-text"><a href="work.html">Work</a><a href="about.html">About us</a></p>
      </div>
    </div>
    <div class="talk-social"><a data-social="instagram">Instagram</a><a data-social="tiktok">TikTok</a><a data-social="linkedin">LinkedIn</a></div>`;
  document.body.appendChild(dlg);
  let d = "";
  for (let i = 0; i <= 200; i++) {
    const r = 44 - 39 * (i / 200), a = -Math.PI / 2 + (i / 200) * Math.PI * 5;
    d += (i ? "L" : "M") + (r * Math.cos(a)).toFixed(1) + " " + (r * Math.sin(a)).toFixed(1);
  }
  dlg.querySelector(".talk-spiral path").setAttribute("d", d);

  document.querySelectorAll("[data-talk]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      dlg.showModal();
      document.documentElement.classList.add("talk-open");
    })
  );
  dlg.querySelector(".talk-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => document.documentElement.classList.remove("talk-open"));

  /* ---------- social links ---------- */
  document.querySelectorAll("[data-social]").forEach((a) => {
    const url = SITE.social[a.dataset.social];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- testimonials (only when there are real ones) ---------- */
  const quotes = document.querySelector(".quotes");
  if (quotes && SITE.testimonials.length) {
    const list = quotes.querySelector(".quotes-list");
    SITE.testimonials.forEach((t) => {
      const card = make("figure", "quote-card");
      card.append(make("blockquote", "", t.quote));
      const cap = make("figcaption");
      cap.append(make("strong", "", t.name), make("span", "", t.role));
      card.append(cap);
      list.append(card);
    });
    quotes.hidden = false;
  }
})();
