const PROJECTS = [
 {
  "name": "CARTONIQ",
  "cat": "BUSINESS \u00b7 PACKAGING",
  "tech": [
   "ANDROID"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Corrugated packaging calculator and box designer for Android.",
  "url": "https://github.com/CartonIQ/CartonIQ-Android",
  "slug": "cartoniq"
 },
 {
  "name": "ARSHX",
  "cat": "OFFLINE AI",
  "tech": [
   "KOTLIN",
   "COMPOSE",
   "C++",
   "LLAMA.CPP"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Private on-device AI assistant for Android. Runs GGUF models locally through llama.cpp, with no cloud AI.",
  "url": "https://github.com/CartonIQ/ArshX",
  "slug": "arshx"
 },
 {
  "name": "PDF ATELIER",
  "cat": "DOCUMENT TOOLS",
  "tech": [
   "KOTLIN",
   "OFFLINE"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Convert, merge, split, sign and compress PDFs, fully offline. (Repository name: PDF-Studio.)",
  "url": "https://github.com/CartonIQ/PDF-Studio",
  "slug": "pdf"
 },
 {
  "name": "STEALTHTEXT",
  "cat": "PRIVACY \u00b7 SECURITY",
  "tech": [
   "KOTLIN",
   "AES-256"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Hide encrypted text, files and voice notes inside ordinary photos. Offline steganography.",
  "url": "https://github.com/CartonIQ/StealthText",
  "slug": "stealth"
 },
 {
  "name": "PULSE",
  "cat": "SENSORS \u00b7 UTILITY",
  "tech": [
   "KOTLIN",
   "COMPOSE"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Hardware sensor toolbox: metal detector, vibration meter, light meter and more.",
  "url": "https://github.com/CartonIQ/Pulse",
  "slug": "pulse"
 },
 {
  "name": "SENSEGUIDE",
  "cat": "GUIDANCE UTILITY",
  "tech": [],
  "status": "NO PUBLIC REPO YET",
  "desc": "Smart guidance utility. Source is not public yet, so no further details are published.",
  "url": "https://github.com/CartonIQ?tab=repositories",
  "slug": "senseguide"
 },
 {
  "name": "VOXMORPH",
  "cat": "AUDIO \u00b7 VOICE",
  "tech": [
   "KOTLIN",
   "COMPOSE",
   "PSOLA",
   "ROOM"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "30-voice changer and text-to-speech app built around a PSOLA audio engine.",
  "url": "https://github.com/CartonIQ/VoxMorph",
  "slug": "voxmorph"
 },
 {
  "name": "ECHO",
  "cat": "AUDIO \u00b7 UTILITY",
  "tech": [
   "KOTLIN",
   "COMPOSE"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Live audio amplifier and spy mic with real-time audio processing.",
  "url": "https://github.com/CartonIQ/Echo",
  "slug": "echo"
 },
 {
  "name": "SCANGENIUS",
  "cat": "SCANNER \u00b7 UTILITY",
  "tech": [
   "KOTLIN"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "QR and barcode scanner with generator and history.",
  "url": "https://github.com/CartonIQ/ScanGenius",
  "slug": "scangenius"
 },
 {
  "name": "AGEWISH",
  "cat": "LIFESTYLE \u00b7 UTILITY",
  "tech": [
   "KOTLIN"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Age calculator with birthday wishes and PDF reports.",
  "url": "https://github.com/CartonIQ/AgeWish",
  "slug": "agewish"
 },
 {
  "name": "MYHAND",
  "cat": "TYPOGRAPHY \u00b7 CREATIVE",
  "tech": [
   "KOTLIN",
   "OFFLINE"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Turns your handwriting into a custom font you can type with anywhere. Fully offline.",
  "url": "https://github.com/CartonIQ/MyHand",
  "slug": "myhand"
 },
 {
  "name": "NETMAPPER",
  "cat": "NETWORK \u00b7 TOOLKIT",
  "tech": [
   "KOTLIN",
   "COMPOSE"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Wi-Fi heatmap and network toolkit using WifiManager and TelephonyManager.",
  "url": "https://github.com/CartonIQ/NetMapper",
  "slug": "netmapper"
 },
 {
  "name": "CORRUGO",
  "cat": "UNLISTED PROJECT",
  "tech": [],
  "status": "NO PUBLIC REPO YET",
  "desc": "Source is not public yet, so no further details are published.",
  "url": "https://github.com/CartonIQ?tab=repositories",
  "slug": "corrugo"
 },
 {
  "name": "ARSHX WORKSTATION",
  "cat": "DEVELOPER TOOLS",
  "tech": [
   "TYPESCRIPT"
  ],
  "status": "PUBLIC REPOSITORY",
  "desc": "Mobile IDE for Android, web and AI projects: code editor, terminal and developer toolkit.",
  "url": "https://github.com/CartonIQ/ARSHX-Workstation",
  "slug": "workstation"
 }
];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// project grid
const grid = document.getElementById('grid');
PROJECTS.forEach(p => {
  const a = document.createElement('a');
  a.className = 'card reveal'; a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
  a.innerHTML = `<span class="cat">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p>
    <div class="chips">${(p.tech.length ? p.tech : ['DETAILS PENDING']).map(t => `<i>${t}</i>`).join('')}</div>
    <span class="status ${p.status.startsWith('PUBLIC') ? 'ok' : ''}">${p.status}</span><b class="glow"></b>`;
  if (!reduce) {
    a.addEventListener('pointermove', e => {
      const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      a.style.transform = `perspective(700px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) translateZ(0)`;
      a.style.setProperty('--mx', x * 100 + '%'); a.style.setProperty('--my', y * 100 + '%');
    });
    a.addEventListener('pointerleave', () => a.style.transform = '');
  }
  grid.appendChild(a);
});

// typing
const roles = ['ANDROID DEVELOPER', 'APP BUILDER', 'OFFLINE AI EXPLORER', 'PRODUCT CREATOR', 'FOUNDER OF CARTONIQ'];
const out = document.getElementById('role');
let ri = 0, ci = 0, del = false;
(function tick() {
  const r = roles[ri];
  if (reduce) { out.textContent = r; return; }
  ci += del ? -1 : 1; out.textContent = r.slice(0, ci);
  let t = del ? 35 : 85;
  if (!del && ci === r.length) { del = true; t = 1500; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 350; }
  setTimeout(tick, t);
})();

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// particles + moving red lines
const cv = document.getElementById('fx'), cx = cv.getContext('2d');
let W, H, P = [];
function size() { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; P = Array.from({ length: Math.min(90, W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .4, v: Math.random() * .4 + .1, red: Math.random() < .25 })); }
addEventListener('resize', size); size();
let mx = .5; addEventListener('pointermove', e => mx = e.clientX / innerWidth);
let t0 = 0;
function frame(t) {
  cx.clearRect(0, 0, W, H);
  P.forEach(p => { p.y -= p.v; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
    cx.fillStyle = p.red ? 'rgba(255,38,56,.7)' : 'rgba(201,204,211,.45)'; cx.beginPath(); cx.arc(p.x + (mx - .5) * p.r * 30, p.y, p.r, 0, 7); cx.fill(); });
  for (let i = 0; i < 4; i++) {
    const y = H * (.2 + i * .2), x = ((t * (.15 + i * .05)) % (W + 400)) - 300;
    const g = cx.createLinearGradient(x, 0, x + 300, 0); g.addColorStop(0, 'rgba(255,38,56,0)'); g.addColorStop(1, 'rgba(255,38,56,.8)');
    cx.strokeStyle = g; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + 300, y); cx.stroke();
  }
  if (!reduce) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
