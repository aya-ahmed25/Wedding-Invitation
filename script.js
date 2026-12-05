/* =====================================================
   1. CONFIGURATION — edit this block for each client
   ===================================================== */
const CONFIG = {
  bride: "Sara",
  groom: "Ali",
  weddingDate: "2026-12-10T17:00:00",   // YYYY-MM-DDTHH:MM:SS (local time)
  locale: "en-US",
  venueName: "La Amour Wedding Hall",
  venueAddress: "New Damietta, Damietta",
  venueImage: "assets/venue.jpg",      // photo of the hall (leave empty for a plain card)
  mapsLink: "https://maps.app.goo.gl/YXPomPuzzLjarEeb6",
  music: "audio/music.mp3",             // put your file in the audio folder
  musicStart: 0,                        // start position in seconds (e.g. 125 = start at 2:05)
  envelopeImage: "assets/envelope.jpg",   // closed envelope photo, cut into 4 flaps by CSS
  heroImage: "assets/backdrop.jpg",
  story: "We met on a rainy autumn afternoon, shared one umbrella, and never really stopped walking together. Years later, we are ready to begin our greatest chapter.",
  message: "Your presence is the most beautiful gift we could ask for.",
  coupleNote: "أحبّتنا الأعزاء، بقلوبٍ يملؤها الفرح ندعوكم لمشاركتنا أجمل أيام عمرنا، فحضوركم هو أجمل هدية وأغلى ذكرى نحملها معنا.",  // Arabic letter (RTL)
  schedule: [   // hall entrance time (add more rows if needed)
    { time: "5:00 PM", title: "Doors Open", desc: "Guests are welcomed into the hall." }
  ],
  closing: "With love and gratitude, we can't wait to celebrate with you.",
  gallery: [
    { src: "assets/gallery/1.jpg", alt: "Holding hands with the bridal bouquet", w: 720, h: 960 },
    { src: "assets/gallery/2.jpg", alt: "Clasped hands", w: 720, h: 960 },
    { src: "assets/gallery/3.jpg", alt: "Overlooking the lake at sunset", w: 720, h: 1079 },
    { src: "assets/gallery/4.jpg", alt: "Her hand on his lapel", w: 735, h: 909 },
    { src: "assets/gallery/5.jpg", alt: "Lace gloves and white bouquet", w: 675, h: 1200 },
    { src: "assets/gallery/6.jpg", alt: "Bridal shoes and bouquet on the veil", w: 736, h: 1113 },
    { src: "assets/gallery/7.jpg", alt: "Bouquet and jewelry before the wedding", w: 736, h: 1292 }
  ]
};

/* =====================================================
   2. FILL THE PAGE FROM CONFIG
   ===================================================== */
const $ = (s, r = document) => r.querySelector(s);
const date = new Date(CONFIG.weddingDate);
const text = {
  names: `${CONFIG.bride} & ${CONFIG.groom}`,
  dateLong: date.toLocaleDateString(CONFIG.locale, { dateStyle: "long" }),
  weekday: date.toLocaleDateString(CONFIG.locale, { weekday: "long" }),
  time: date.toLocaleTimeString(CONFIG.locale, { hour: "numeric", minute: "2-digit" }),
  venue: CONFIG.venueName, venueEn: CONFIG.venueName, address: CONFIG.venueAddress, story: CONFIG.story,
  message: CONFIG.message, coupleNote: CONFIG.coupleNote, coupleSign: `With love, ${CONFIG.bride} & ${CONFIG.groom}`, initials: `${CONFIG.bride[0]} & ${CONFIG.groom[0]}`, closing: CONFIG.closing
};
document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = text[el.dataset.bind] ?? ""; });
document.title = `${text.names} — Wedding Invitation`;
$("#heroImg").src = CONFIG.heroImage;
$("#intro").style.setProperty("--env-img", `url("${CONFIG.envelopeImage}")`);
$("#timeline").innerHTML = CONFIG.schedule.map(s =>
  `<li><time>${s.time}</time><div><h3>${s.title}</h3><p>${s.desc}</p></div></li>`).join("");
const vc = $("#venueCard");
vc.href = CONFIG.mapsLink;
if (CONFIG.venueImage) { vc.style.setProperty("--venue-img", `url("${CONFIG.venueImage}")`); vc.classList.add("has-img"); }

/* =====================================================
   3. OPENING ANIMATION + MUSIC
   ===================================================== */
const audio = new Audio(CONFIG.music);
audio.volume = 0.5; audio.preload = "auto";
audio.addEventListener("loadedmetadata", () => { if (CONFIG.musicStart) audio.currentTime = CONFIG.musicStart; });
audio.addEventListener("ended", () => { audio.currentTime = CONFIG.musicStart || 0; audio.play().catch(() => {}); });  // loop from the chosen start
const musicBtn = $("#musicBtn");

function setPlaying(on) {
  musicBtn.classList.toggle("playing", on);
  musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
}
musicBtn.addEventListener("click", () => {
  if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
  else { audio.pause(); setPlaying(false); }
});

$("#openBtn").addEventListener("click", () => {
  const intro = $("#intro");
  intro.classList.add("opening");                              // seal fades, flaps slide open
  // "unlock" audio during the tap (browsers require it), but stay silent until the invitation appears
  let started = false;
  audio.muted = true;
  audio.play().then(() => { if (!started) { audio.pause(); audio.muted = false; audio.currentTime = CONFIG.musicStart || 0; } })
              .catch(() => { audio.muted = false; });
  setTimeout(() => {                                           // the photo animates in behind the flaps
    document.body.classList.remove("locked");
    document.body.classList.add("revealed");
    musicBtn.hidden = false;
    started = true; audio.muted = false;                       // music starts once we are inside the invitation
    audio.play().then(() => setPlaying(true)).catch(() => {});
    window.scrollTo(0, 0);
  }, 1600);
  setTimeout(() => { intro.hidden = true; }, 4300);
});

/* =====================================================
   4. COUNTDOWN
   ===================================================== */
function tick() {
  const diff = date - new Date();
  if (diff <= 0) {
    $("#count").hidden = true;
    $("#cd-note").textContent = "Today is the day. Thank you for celebrating with us.";
    return clearInterval(timer);
  }
  const pad = n => String(n).padStart(2, "0");
  $("#cd-d").textContent = Math.floor(diff / 864e5);
  $("#cd-h").textContent = pad(Math.floor(diff / 36e5) % 24);
  $("#cd-m").textContent = pad(Math.floor(diff / 6e4) % 60);
  $("#cd-s").textContent = pad(Math.floor(diff / 1e3) % 60);
}
const timer = setInterval(tick, 1000);
tick();

/* =====================================================
   5. GALLERY + LIGHTBOX
   ===================================================== */
const grid = $("#galleryGrid");
CONFIG.gallery.forEach((g, i) => {
  const fig = document.createElement("figure");
  fig.tabIndex = 0;
  fig.innerHTML = `<img src="${g.src}" alt="${g.alt}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">`;
  fig.addEventListener("click", () => openLb(i));
  fig.addEventListener("keydown", e => { if (e.key === "Enter") openLb(i); });
  grid.appendChild(fig);
});

const lb = $("#lightbox"), lbImg = $("#lbImg");
let current = 0;
function showLb(i) {
  current = (i + CONFIG.gallery.length) % CONFIG.gallery.length;
  lbImg.src = CONFIG.gallery[current].src.replace("w=800", "w=1600");
  lbImg.alt = CONFIG.gallery[current].alt;
}
function openLb(i) { showLb(i); lb.hidden = false; document.body.classList.add("locked"); }
function closeLb() { lb.hidden = true; document.body.classList.remove("locked"); }
$("#lbClose").onclick = closeLb;
$("#lbPrev").onclick = () => showLb(current - 1);
$("#lbNext").onclick = () => showLb(current + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showLb(current - 1);
  if (e.key === "ArrowRight") showLb(current + 1);
});

/* =====================================================
   7. SCROLL REVEAL
   ===================================================== */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
