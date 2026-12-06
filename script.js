"use strict";

/* ===== NASTAVITVE (urejaj tukaj) ===== */
const CONFIG = {
  cvUrl: "",            // npr. "cv/nikola-marinkovic-cv.pdf". Dokler je prazno, je gumb za CV skrit.
  skrijZaupne: false    // true = skrije zaupni projekt (predračuni)
};

const KATEGORIJE = {
  software: "Razvoj programske opreme",
  web: "Spletne strani",
  graphic: "Grafično oblikovanje",
  photo: "Fotografija",
  video: "Video in animacija",
  innovation: "Inovacije in prototipi"
};
const PLACEHOLDER = "placeholder.svg"; // datoteka je v korenski mapi; ko ustvariš mapo assets/projects, jo lahko premakneš tja in popraviš pot

/* ===== PROJEKTI =====
   Nov projekt dodaš tako, da kopiraš en blok in ga urediš.
   slika: pot do sličice (če datoteke ni, se prikaže placeholder).
   galerija: seznam posnetkov zaslona, npr. [{src:"blagajna-1.jpg", alt:"Opis"}]
   dolgo: dodatni odstavki za podrobnosti. */
const PROJEKTI = [
  { id: "blagajna", naslov: "Blagajna", kat: "software",
    opis: "Poslovna aplikacija v PHP in MySQL z upravljanjem izdelkov in kategorij, uporabniškimi vlogami, popusti in izdelavo ponudb v obliki PDF.",
    tehn: ["PHP", "MySQL"], povezave: [], slika: "blagajna.jpg", dolgo: [], galerija: [{ src: "blagajna-1.jpg", alt: "Zaslon aplikacije Blagajna: izpis predračuna, kategorije in izdelki" }] },
  { id: "domovi-za-ostarele", naslov: "Domovi za ostarele", kat: "software",
    opis: "Namizna aplikacija v Javi za upravljanje in pregledovanje domov za ostarele ter njihovih storitev, z uporabniškimi računi, administratorskimi funkcijami in povezavo s podatkovno bazo.",
    tehn: ["Java", "Podatkovna baza"], povezave: [{ t: "Koda na GitHubu", u: "https://github.com/Nikola57ma/SchoolProject" }],
    slika: "domovi-za-ostarele.jpg", dolgo: [], galerija: [{ src: "domovi-za-ostarele-1.jpg", alt: "Aplikacija Domovi za ostarele: seznam domov ter komentarji in storitve izbranega doma" }] },
  { id: "napake-na-cestah", naslov: "Sistem za evidentiranje napak na cestah", kat: "software",
    opis: "Digitalna rešitev za beleženje in označevanje cestnih poškodb ter težav na infrastrukturi.",
    tehn: [], povezave: [], slika: "napake-na-cestah.jpg", dolgo: [/* DODAJ: podrobnejši opis, tehnologije */], galerija: [] },
  { id: "dzems-plesk", naslov: "Džems Plesk – spletna stran", kat: "web",
    opis: "Poslovna spletna stran, izdelana za podjetje Džems Plesk.",
    tehn: ["HTML", "CSS", "JavaScript"], povezave: [{ t: "Obišči spletno stran", u: "https://dzemsplesk.eu" }],
    slika: "dzems-plesk.jpg", dolgo: [], galerija: [{ src: "dzems-plesk-1.jpg", alt: "Spletna stran Džems Plesk na namizju, tablici in telefonu" }] },
  { id: "predracuni", naslov: "Sistem za izdelavo predračunov", kat: "software", zaupno: true,
    opis: "Namenska poslovna aplikacija za izdelavo, upravljanje, iskanje in arhiviranje predračunov.",
    tehn: [], povezave: [], slika: "predracuni.jpg",
    dolgo: ["Zaupni projekt za naročnika. Izvorna koda, poslovni podatki in dostop do aplikacije niso javni. Posnetek zaslona prikazuje prazen obrazec z vzorčnimi vnosi."], galerija: [{ src: "predracuni-1.jpg", alt: "Obrazec za izdelavo predračuna s pregledom zneska (prazen primer)" }] },
  { id: "nikolamarinkovic-si", naslov: "nikolamarinkovic.si", kat: "web",
    opis: "Moja osebna spletna stran in strokovni portfolio, ki ga razvijam in vzdržujem samostojno.",
    tehn: ["HTML", "CSS", "JavaScript", "GitHub Pages"], povezave: [{ t: "Koda na GitHubu", u: "https://github.com/Nikola57mar/nikolamarinkovic.si" }],
    slika: "nikolamarinkovic-si.jpg", dolgo: [], galerija: [{ src: "nikolamarinkovic-si-1.jpg", alt: "Spletna stran nikolamarinkovic.si na namizju, tablici in telefonu" }] },
  { id: "old-pocket-watch", naslov: "The Old Pocket Watch", kat: "video",
    opis: "Animirani kratki film, ustvarjen kot zaključni projekt srednje šole z uporabo programa Blender in multimedijskih orodij.",
    tehn: ["Blender"], povezave: [], slika: "old-pocket-watch.jpg", dolgo: ["Premiera: 13. 5. 2025, Dom kulture Velenje.", "Režija, scenarij, animacija in zvok: Nikola Marinković. Nastopajo: Nikola Marinković, Ema Škruba in Valentin Ozimic. Glasba: Valentin Ozimic. Mentor: Peter Vrčkovnik."], galerija: [{ src: "old-pocket-watch-1.jpg", alt: "Plakat za kratki animirani film The Old Pocket Watch" }, { src: "old-pocket-watch-2.jpg", alt: "Vabilo na premiero filma The Old Pocket Watch" }] },
  { id: "horoskop", naslov: "Horoskop – dvojnost človeške osebnosti", kat: "photo", status: "V izdelavi",
    opis: "Fakultetni fotografski projekt, ki skozi portretno fotografijo, osvetlitev, barve in vizualno simboliko raziskuje pozitivne in negativne osebnostne lastnosti dvanajstih znamenj zodiaka.",
    tehn: [], povezave: [], slika: "horoskop.jpg", dolgo: [], galerija: [] },
  { id: "osebni-logotip", naslov: "Osebni logotip", kat: "graphic", logo: true,
    opis: "Črka M, ki se razpre v obraz lisice. Minimalističen znak, zasnovan kot podpis mojih projektov.",
    tehn: [], povezave: [], slika: "logo-m.png", alt: "Logotip: črka M, ki se razpre v obraz lisice", dolgo: [], galerija: [] },
  { id: "gates-team", naslov: "Gates Team", kat: "innovation",
    opis: "Inovacijski tekmovalni projekt, ki je vključeval reševanje problemov, razvoj konceptov, predstavitev in izdelavo prototipa.",
    tehn: [], povezave: [{ t: "Poglej prototip v Figmi", u: "https://www.figma.com/proto/YXroyJyU0chLooTEpjZN9Y/Untitled?node-id=3-19&starting-point-node-id=3%3A19&t=yYrofIa0vIevQWSC-1" }], slika: "gates-team.jpg", dolgo: ["Prototip mobilne aplikacije PARK200 za trajnostno parkiranje v Novi Gorici."], galerija: [{ src: "gates-team-1.jpg", alt: "Prototip aplikacije PARK200: začetni zaslon" }] }
];

/* ===== LOGIKA ===== */
const $ = (s, r = document) => r.querySelector(s);
const seznam = PROJEKTI.filter(p => !(p.zaupno && CONFIG.skrijZaupne));
const mreza = $("#mreza"), filtri = $("#filtri"), stevec = $("#stevec"), modal = $("#modal"), vsebina = $("#m-vsebina");
let aktivna = "all", zadnjiGumb = null;

const slikaHtml = (p, lazy) =>
  `<img src="${p.slika}" alt="${p.alt || ""}" ${lazy ? 'loading="lazy"' : ""} width="640" height="400" onerror="this.onerror=null;this.src='${PLACEHOLDER}';this.classList.add('is-ph')">`;

function izrisiFiltre() {
  const vse = [["all", "Vsi projekti"], ...Object.entries(KATEGORIJE)];
  filtri.innerHTML = vse.map(([k, ime]) => {
    const n = k === "all" ? seznam.length : seznam.filter(p => p.kat === k).length;
    return `<button type="button" data-kat="${k}" aria-pressed="${k === aktivna}">${ime} <span>${n}</span></button>`;
  }).join("");
}

function izrisiMrezo() {
  const vidni = seznam.filter(p => aktivna === "all" || p.kat === aktivna);
  mreza.innerHTML = vidni.map(p => `
    <article class="card${p.logo ? " card--logo" : ""}">
      <div class="thumb">${slikaHtml(p, true)}</div>
      <div class="card-body">
        <p class="cat">${KATEGORIJE[p.kat]}${p.status ? ` <span class="badge">${p.status}</span>` : ""}${p.zaupno ? ' <span class="badge">Zaupno</span>' : ""}</p>
        <h3><button type="button" class="card-open" data-id="${p.id}">${p.naslov}</button></h3>
        <p>${p.opis}</p>
        ${p.tehn.length ? `<ul class="tags">${p.tehn.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}
      </div>
    </article>`).join("");
  stevec.textContent = vidni.length ? "" : "V tej kategoriji še ni projektov.";
  opazuj();
}

function odpri(id, gumb) {
  const p = seznam.find(x => x.id === id);
  if (!p) return;
  zadnjiGumb = gumb || null;
  const vizual = p.galerija.length
    ? `<div class="gallery">${p.galerija.map(g => `<img src="${g.src}" alt="${g.alt || ""}">`).join("")}</div>`
    : `<div class="m-thumb${p.logo ? " m-thumb--logo" : ""}">${slikaHtml(p, false)}</div>`;
  vsebina.innerHTML = `
    ${vizual}
    <p class="cat">${KATEGORIJE[p.kat]}${p.status ? ` <span class="badge">${p.status}</span>` : ""}${p.zaupno ? ' <span class="badge">Zaupno</span>' : ""}</p>
    <h2 id="m-naslov">${p.naslov}</h2>
    <p>${p.opis}</p>
    ${p.dolgo.map(o => `<p>${o}</p>`).join("")}
    ${p.tehn.length ? `<h3>Uporabljene tehnologije</h3><ul class="tags">${p.tehn.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}
    ${p.povezave.length ? `<p class="actions">${p.povezave.map(l => `<a class="btn" href="${l.u}" target="_blank" rel="noopener">${l.t}</a>`).join("")}</p>` : ""}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  history.replaceState(null, "", "#projekt-" + id);
}

function opazuj() {
  const els = document.querySelectorAll(".reveal:not(.in), .card:not(.reveal)");
  els.forEach(e => e.classList.add("reveal"));
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach(e => e.classList.add("in")); return;
  }
  const io = new IntersectionObserver(zapisi => zapisi.forEach(z => {
    if (z.isIntersecting) { z.target.classList.add("in"); io.unobserve(z.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(e => io.observe(e));
}

filtri.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  aktivna = b.dataset.kat; izrisiFiltre(); izrisiMrezo();
});
mreza.addEventListener("click", e => {
  const b = e.target.closest(".card-open"); if (b) odpri(b.dataset.id, b);
});
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".close")) modal.close(); });
modal.addEventListener("close", () => {
  history.replaceState(null, "", location.pathname + "#projekti");
  if (zadnjiGumb) zadnjiGumb.focus();
});

const cv = $("#cv");
if (CONFIG.cvUrl) { cv.href = CONFIG.cvUrl; cv.hidden = false; }

izrisiFiltre(); izrisiMrezo();
const h = location.hash.match(/^#projekt-(.+)$/);
if (h) odpri(h[1]);
