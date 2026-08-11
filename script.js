const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
function link(a, cls = "") {
  return `<a class="${cls}" href="${a[1]}">${a[0]}</a>`;
}
function init() {
  const S = SITE;
  $(".topbar-inner").innerHTML =
    `<a href="mailto:${S.contact.email}"><b>Email</b>${S.contact.email}</a><a href="${S.company.website}" target="_blank" rel="noopener"><b>Website</b>${S.company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>`;
  $(".header-inner").innerHTML =
    `<a class="logo" href="index.html"><img src="${S.company.logo}" alt="${S.company.name} logo"></a><button class="menu" aria-label="Open menu" aria-expanded="false">☰</button><nav>${S.navigation.map((x, i) => `<a class="${i === 0 ? "active" : ""}" href="${x[1]}">${x[0]}</a>`).join("")}</nav>`;
  $(".hero").style.setProperty("--hero-image", `url("${S.hero.background}")`);
  $(".hero .eyebrow").textContent = S.hero.eyebrow;
  $(".hero-title").textContent = S.hero.title;
  $(".hero-highlight").textContent = S.hero.highlight;
  $(".hero-description").textContent = S.hero.description;
  $(".hero-buttons").innerHTML =
    link(S.hero.primary, "btn primary") + link(S.hero.secondary, "btn outline");
  const t = S.trustedClients;
  $(".trusted .eyebrow").textContent = t.eyebrow;
  $(".trusted h2").textContent = t.title;
  $(".trusted .more").innerHTML = link(t.view, "text-link");
  $(".client-track").innerHTML = t.items
    .map(
      (x) =>
        `<article class="client-card"><img src="${x.logo}" alt="${x.name} logo"><span>${x.name}</span></article>`,
    )
    .join("");
  const q = S.quality;
  $(".quality .eyebrow").textContent = q.eyebrow;
  $(".quality h2").textContent = q.title;
  $(".quality-description").textContent = q.description;
  $(".quality .more").innerHTML = link(q.view, "text-link");
  $(".cert-image img").src = q.certification.image;
  $(".cert-image img").alt = q.certification.name;
  $(".certification span").textContent = q.certification.name;
  $(".certification h3").textContent = q.certification.title;
  $(".certification p").textContent = q.certification.description;
  const p = S.products;
  $(".products .eyebrow").textContent = p.eyebrow;
  $(".products h2").textContent = p.title;
  $(".products .section-description").textContent = p.description;
  $(".products .more").innerHTML = link(p.view, "text-link");
  $(".product-track").innerHTML = p.items
    .map(
      (x) =>
        `<article class="card"><div class="card-image"><img src="${x.image}" alt="${x.name}" loading="lazy"></div><div class="card-body"><small>${x.short}</small><h3>${x.name}</h3><p>${x.description}</p><a class="card-link" href="${x.url}">View Product →</a></div></article>`,
    )
    .join("");
  const pr = S.projects;
  $(".projects .eyebrow").textContent = pr.eyebrow;
  $(".projects h2").textContent = pr.title;
  $(".projects .section-description").textContent = pr.description;
  $(".projects .more").innerHTML = link(pr.view, "text-link");
  $(".project-track").innerHTML = pr.items
    .map(
      (x) =>
        `<article class="card project-card"><div class="card-image"><img src="${x.image}" alt="${x.name}" loading="lazy"></div><div class="card-body"><small>${x.category}</small><h3>${x.name}</h3><p>${x.description}</p><a class="card-link" href="${x.url}">View Project →</a></div></article>`,
    )
    .join("");
  const i = S.companyIntro;
  $(".intro .eyebrow").textContent = i.eyebrow;
  $(".intro h2").textContent = i.title;
  $(".intro .lead").textContent = i.lead;
  $(".intro .description").textContent = i.description;
  $(".intro .more").innerHTML = link(i.button, "text-link");
  const w = S.whyUs;
  $(".why .eyebrow").textContent = w.eyebrow;
  $(".why h2").textContent = w.title;
  $(".why-list").innerHTML = w.items
    .map(
      (x) =>
        `<article><b>${x[0]}</b><div><h3>${x[1]}</h3><p>${x[2]}</p></div></article>`,
    )
    .join("");
  $(".cta .eyebrow").textContent = S.cta.eyebrow;
  $(".cta h2").textContent = S.cta.title;
  $(".cta .btn").outerHTML = link(S.cta.button, "btn dark-btn");
  $(".footer-grid").innerHTML =
    `<div><a class="logo footer-logo" href="index.html"><img src="${S.company.logo}" alt="${S.company.name} logo"></a><p>${S.footer.description}</p></div><div><b>QUICK LINKS</b>${S.navigation
      .slice(1, -1)
      .map((x) => `<a href="${x[1]}">${x[0]}</a>`)
      .join(
        "",
      )}</div><div><b>CONTACT</b><a href="tel:${S.contact.phone.replace(/\s/g, "")}">${S.contact.phone}</a><a href="mailto:${S.contact.email}">${S.contact.email}</a><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">${S.contact.address}</a><a href="${S.social.instagram}" target="_blank" rel="noopener">Instagram</a></div>`;
  $(".footer-bottom").innerHTML =
    `<span>© ${new Date().getFullYear()} ${S.company.name}. ${S.footer.copyright}</span><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">Location</a>`;
  $$(".slider").forEach((slider) => {
    const track = $(".track", slider);
    $$("button", slider).forEach((b) =>
      b.addEventListener("click", () =>
        track.scrollBy({
          left:
            Number(b.dataset.dir) *
            (track.firstElementChild?.getBoundingClientRect().width + 10 ||
              300),
          behavior: "smooth",
        }),
      ),
    );
  });
  const menu = $(".menu"),
    nav = $(".header-inner nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  $$("a", nav).forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );
  window.addEventListener(
    "scroll",
    () => $(".site-header").classList.toggle("scrolled", scrollY > 24),
    { passive: true },
  );
}
document.addEventListener("DOMContentLoaded", init);
