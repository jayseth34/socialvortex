/* Social Vortex — shared site details + "Let's Talk" screen + testimonials.
   Edit the details here once and every page picks them up. */
const SITE = {
  email: "hello@socialvortex.studio",
  // Paste the full profile links here. Anything left empty shows as plain text instead of a broken link.
  social: { instagram: "", tiktok: "", linkedin: "" },
  // PLACEHOLDERS: replace each one with a real client quote, and delete any you don't need.
  // photo is optional ("assets/people/name.webp"); without it the card shows the person's initials.
  // With an empty list, the whole section disappears from the home page.
  testimonials: [
    { title: "Client headline goes here, one or two lines that sum it up", quote: "Placeholder. Swap this for a real quote from a client: two to four sentences about what it was like to work together, in their own words.", name: "Client name", role: "Role, Company", photo: "" },
    { title: "The best quotes are specific", quote: "Placeholder. What was the problem, what changed and how did it feel along the way? A small, true detail beats a big compliment every time.", name: "Client name", role: "Role, Company", photo: "" },
    { title: "A longer headline works too, as long as it sounds like a real person", quote: "Placeholder. Ask the client for permission to use their name, role and photo before this one goes in.", name: "Client name", role: "Role, Company", photo: "" },
    { title: "Short and sweet", quote: "Placeholder. Add as many cards as you like, or delete the ones you don’t need. The pile adjusts by itself.", name: "Client name", role: "Role, Company", photo: "" },
  ],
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

  /* ---------- testimonials (the click-through pile lives in main.js) ---------- */
  const quotes = document.querySelector(".quotes");
  if (quotes && SITE.testimonials.length) {
    const list = quotes.querySelector(".quotes-list");
    const dots = quotes.querySelector(".quotes-dots");
    SITE.testimonials.forEach((t) => {
      const card = make("figure", "quote-card");
      const who = make("figcaption", "quote-who");
      const pic = make("span", "quote-pic", t.photo ? "" : t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase());
      if (t.photo) { const img = make("img"); img.src = t.photo; img.alt = ""; pic.append(img); }
      else pic.setAttribute("aria-hidden", "true");
      who.append(pic, make("strong", "", t.name), make("span", "quote-role", t.role));
      card.append(make("h3", "quote-title", t.title), who, make("blockquote", "", t.quote));
      list.append(card);
      const dot = make("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show testimonial ${dots.children.length + 1}`);
      dots.append(dot);
    });
    quotes.hidden = false;
  }
})();
