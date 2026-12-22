(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  const ICONS = {
    // coordinate axes on a cube → pose
    pose: '<svg viewBox="0 0 48 48"><path d="M14 18l12-6 12 6v14l-12 6-12-6z"/><path d="M14 18l12 6 12-6M26 24v14"/><path d="M26 24l-16 9M26 24V6M26 24l17 7" stroke-dasharray="2 2.5"/></svg>',
    // two fragments with a seam → assembly
    assembly: '<svg viewBox="0 0 48 48"><path d="M8 14h14l-3 7 4 6-2 7H8z"/><path d="M27 14h13v20H25l2-7-4-6z" transform="translate(3 0)"/><path d="M36 22l4-2M36 26l4 2" /></svg>',
    // butterfly-ish shape with reflection plane → symmetry
    symmetry: '<svg viewBox="0 0 48 48"><path d="M24 8v32" stroke-dasharray="3 3"/><path d="M22 24c-4-10-12-14-15-10s2 12 15 10zM26 24c4-10 12-14 15-10s-2 12-15 10z"/><path d="M22 26c-3 6-8 9-10 7s2-7 10-7zM26 26c3 6 8 9 10 7s-2-7-10-7z"/></svg>',
    // text caret morphing into a cube → text-to-3D
    gen: '<svg viewBox="0 0 48 48"><path d="M6 14h12M12 14v18"/><path d="M20 24h5l-2-2m2 2-2 2"/><path d="M29 18l8-4 8 4v10l-8 4-8-4z"/><path d="M29 18l8 4 8-4M37 22v10"/></svg>',
  };
  const TAGNAME = Object.fromEntries(S.themes.map((t) => [t.tag, t.title]));
  const SHORT = { pose: "6D Pose", assembly: "Assembly", symmetry: "Symmetry", gen: "Text-to-3D" };
  const isTodo = (u) => !u || u === "#";

  // ---------- hero ----------
  document.title = S.name;
  $("brand").textContent = S.name;
  $("foot-name").textContent = S.name;
  $("year").textContent = new Date().getFullYear();
  $("name").innerHTML = S.name + (S.nameLocal ? `<span class="local">${S.nameLocal}</span>` : "");
  $("role").textContent = S.role;
  $("bio").innerHTML = S.bio.map((p) => `<p>${p}</p>`).join("");
  $("interests").innerHTML = S.interests.map((i) => `<li>${i}</li>`).join("");
  $("links").innerHTML = S.links
    .filter((l) => !isTodo(l.url))
    .map((l) => `<li><a href="${l.url}" ${l.url.startsWith("mailto:") ? 'data-mail' : 'target="_blank" rel="noopener"'}>${l.label}</a></li>`)
    .join("");
  // light email obfuscation: the address in data.js is written with [at] in the visible string
  document.querySelectorAll("a[data-mail]").forEach((a) => {
    const href = a.getAttribute("href");
    a.removeAttribute("href");
    a.style.cursor = "pointer";
    a.addEventListener("click", () => (location.href = href));
  });

  const photo = $("photo");
  photo.parentElement.classList.add("missing");
  photo.onload = () => photo.parentElement.classList.remove("missing");
  photo.src = S.photo;

  // ---------- themes + filters ----------
  const count = (tag) => S.publications.filter((p) => p.tags.includes(tag)).length;
  $("themes").innerHTML = S.themes
    .map((t) => `<button class="theme reveal${count(t.tag) ? "" : " static"}" data-tag="${t.tag}" style="--c:var(--t-${t.tag})">
        ${ICONS[t.icon] || ""}<b>${t.title}</b><p>${t.text}</p>
        <span class="count">${count(t.tag) ? `${count(t.tag)} paper${count(t.tag) === 1 ? "" : "s"} →` : (t.note || "")}</span></button>`)
    .join("");

  $("filters").innerHTML = [["all", "All"], ...S.themes.filter((t) => count(t.tag)).map((t) => [t.tag, SHORT[t.tag] || t.title])]
    .map(([k, v]) => `<button data-f="${k}" class="${k === "all" ? "on" : ""}">${v}</button>`)
    .join("");

  function setFilter(f) {
    document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("on", b.dataset.f === f));
    document.querySelectorAll(".theme").forEach((b) => b.classList.toggle("on", b.dataset.tag === f));
    document.querySelectorAll(".pub").forEach((el) => el.classList.toggle("hidden", f !== "all" && !el.dataset.tags.split(" ").includes(f)));
  }
  $("filters").addEventListener("click", (e) => e.target.dataset.f && setFilter(e.target.dataset.f));
  $("themes").addEventListener("click", (e) => {
    const b = e.target.closest(".theme");
    if (!b || b.classList.contains("static")) return;
    setFilter(b.dataset.tag);
    $("publications").scrollIntoView();
  });

  // ---------- publications ----------
  const media = (src, cls) =>
    !src ? "" : /\.(mp4|webm)$/i.test(src)
      ? `<video class="${cls}" src="${src}" muted loop playsinline preload="none"></video>`
      : `<img class="${cls}" src="${src}" alt="" loading="lazy">`;

  const bibkey = (p) => (p.authors.split(",")[0].trim().split(" ").pop() + p.year + p.title.split(" ")[0]).toLowerCase().replace(/[^a-z0-9]/g, "");
  const bibtex = (p) => p.bibtex || `@inproceedings{${bibkey(p)},
  title     = {${p.title}},
  author    = {${p.authors.replace(/\*/g, "").split(",").map((s) => s.trim()).join(" and ")}},
  booktitle = {${({ ICCV: "Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)", CVPR: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)" })[p.venue] || p.venue}},${p.pages ? `
  pages     = {${p.pages}},` : ""}
  year      = {${p.year}}${p.doi ? `,
  doi       = {${p.doi}}` : ""}
}`;

  $("pubs").innerHTML = S.publications
    .map((p, i) => {
      const c = `var(--t-${p.tags[0]})`;
      const authors = p.authors.replace(/\*/g, '<span class="eq" title="Equal contribution">*</span>');
      const links = p.links
        .map((l) => `<a href="${l.url}" class="${isTodo(l.url) ? "todo" : ""}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${l.label}</a>`)
        .join("");
      return `<article class="pub reveal ${p.highlight ? "highlight" : ""}" data-tags="${p.tags.join(" ")}" style="--c:${c}">
        <div class="pub-media">
          <span class="venue-badge">${p.badge || (p.venue === "Preprint" ? "Preprint" : p.venue + " " + String(p.year).slice(-2))}${p.award ? " · " + p.award : ""}</span>
          ${p.media ? media(p.media, "main") : `<div class="ph">${ICONS[p.tags[0]] || ""}</div>`}
          ${media(p.mediaHover, "hover")}
        </div>
        <div>
          <p class="pub-title">${p.title}</p>
          <p class="pub-authors">${authors}</p>
          <p class="pub-venue">${p.venue}${p.venue === "Under review" ? "" : ", " + p.year}${p.award ? `<span class="award">${p.award}</span>` : ""}</p>
          <p class="pub-tldr">${p.tldr}</p>
          <div class="pub-links">${links}<button data-bib="${i}">BibTeX</button></div>
          <pre class="bibtex" id="bib-${i}">${bibtex(p)}</pre>
        </div>
      </article>`;
    })
    .join("");

  if (!S.publications.some((p) => p.authors.includes("*"))) $("eq-note").remove();

  $("pubs").addEventListener("click", (e) => {
    const i = e.target.dataset.bib;
    if (i !== undefined) $("bib-" + i).classList.toggle("open");
  });
  // video thumbnails: play on hover only
  document.querySelectorAll(".pub").forEach((el) => {
    const vids = el.querySelectorAll("video");
    if (!vids.length) return;
    el.addEventListener("mouseenter", () => vids.forEach((v) => v.play().catch(() => {})));
    el.addEventListener("mouseleave", () => vids.forEach((v) => v.pause()));
  });

  // ---------- news ----------
  const N = 5;
  $("news-list").innerHTML = S.news
    .map((n, i) => `<li class="${i >= N ? "extra" : ""}"><time>${n.date}</time><span>${n.text}</span></li>`)
    .join("");
  if (S.news.length > N) {
    const btn = $("news-more");
    btn.hidden = false;
    btn.onclick = () => {
      const all = $("news-list").classList.toggle("all");
      btn.textContent = all ? "Show less" : "Show all";
    };
  }

  // ---------- cv ----------
  const tl = (arr) => arr.map((e) => `<li><div class="period">${e.period}</div><div class="t">${e.title}</div><div class="p">${e.place}</div></li>`).join("");
  const real = (arr) => arr.filter((e) => !/TODO|20xx/.test(JSON.stringify(e)));
  S.education = real(S.education); S.experience = real(S.experience);
  if (!S.education.length && !S.experience.length && !S.awards.length && !S.service.length) {
    $("cv").remove(); document.querySelector('.nav a[href="#cv"]').remove();
  }
  if ($("cv")) {
    $("education").innerHTML = tl(S.education);
    if (S.experience.length) $("experience").innerHTML = tl(S.experience);
    else $("exp-wrap").remove();
    let extra = "";
    if (S.awards.length) extra += `<h3 style="margin-top:2rem">Awards</h3><ul>${S.awards.map((a) => `<li>${a.date} — ${a.text}</li>`).join("")}</ul>`;
    if (S.service.length) extra += `<h3 style="margin-top:2rem">Service</h3><ul>${S.service.map((s) => `<li>${s}</li>`).join("")}</ul>`;
    $("extra").innerHTML = extra;
  }

  // ---------- theme toggle ----------
  $("theme-toggle").onclick = () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
  };

  // ---------- nav: brand shows after hero, active section ----------
  const brand = $("brand");
  new IntersectionObserver(([e]) => brand.classList.toggle("show", !e.isIntersecting)).observe($("name"));
  const navLinks = [...document.querySelectorAll(".nav nav a")];
  const secObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => secObs.observe(s));

  // ---------- reveal on scroll ----------
  const rev = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
})();
