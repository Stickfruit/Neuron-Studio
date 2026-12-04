export interface StarterTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  accentHex: string;
  html: string;
}

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: "aetheris-acoustics",
    title: "Aetheris Acoustics",
    category: "Hardware Launch",
    description:
      "Flagship spatial studio monitor showcase with interactive acoustic room calibration simulator and finish switcher.",
    accentHex: "#8B5CF6",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aetheris Acoustics — Reference Spatial Monitors</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'DM Sans', system-ui, sans-serif; background: #0b0d13; color: #f1f5f9; }
    h1, h2, h3, .font-display { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    .tabular { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="antialiased">
  <header class="border-b border-white/10 px-6 lg:px-12 py-5 flex items-center justify-between gap-8 max-w-7xl mx-auto">
    <a href="#" class="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">Aetheris</a>
    <nav class="hidden md:flex items-center gap-8 text-sm text-slate-300">
      <a href="#architecture" class="hover:text-white transition-colors whitespace-nowrap shrink-0">Architecture</a>
      <a href="#calibration" class="hover:text-white transition-colors whitespace-nowrap shrink-0">Calibration</a>
      <a href="#specs" class="hover:text-white transition-colors whitespace-nowrap shrink-0">Specifications</a>
      <a href="#reserve" class="hover:text-white transition-colors whitespace-nowrap shrink-0">Studio Trials</a>
    </nav>
    <a href="#reserve" class="px-4 py-2 text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors whitespace-nowrap shrink-0">Reserve Pair</a>
  </header>

  <main class="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 space-y-24">
    <section class="grid lg:grid-cols-12 gap-12 items-stretch">
      <div class="lg:col-span-6 flex flex-col justify-center space-y-6">
        <p class="text-xs font-medium tracking-wide text-violet-300">Munich Acoustic Lab · Series M1</p>
        <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]" style="text-wrap: balance;">
          Phase-coherent studio monitoring without room coloration.
        </h1>
        <p class="text-base text-slate-300 leading-relaxed max-w-xl">
          Engineered with a machined magnesium waveguide and dual opposed force-canceling woofers, the Aetheris M1 delivers flat response from 28 Hz to 34 kHz in untreated rooms.
        </p>
        <div class="flex flex-wrap items-center gap-4 pt-2">
          <a href="#calibration" class="px-5 py-2.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors">Explore Room DSP</a>
          <button id="finish-toggle" type="button" class="px-5 py-2.5 text-sm font-medium border border-white/15 hover:border-white/30 text-slate-200 rounded-lg transition-colors">Finish: Obsidian Anodized</button>
        </div>
      </div>

      <div class="lg:col-span-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#141824] to-[#0d1018] p-8 flex items-center justify-center relative overflow-hidden min-h-[360px]">
        <svg id="speaker-svg" viewBox="0 0 360 360" class="w-full max-w-[320px] h-auto transition-all duration-300" aria-label="Aetheris M1 Monitor Illustration">
          <defs>
            <radialGradient id="cabinetGrad" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stop-color="#2e3447" />
              <stop offset="100%" stop-color="#11141d" />
            </radialGradient>
            <radialGradient id="driverGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#475569" />
              <stop offset="65%" stop-color="#0f172a" />
              <stop offset="100%" stop-color="#020617" />
            </radialGradient>
          </defs>
          <rect x="70" y="24" width="220" height="312" rx="28" fill="url(#cabinetGrad)" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
          <circle cx="180" cy="106" r="36" fill="#0b0e17" stroke="rgba(167,139,250,0.45)" stroke-width="1.5" />
          <circle cx="180" cy="106" r="14" fill="#8b5cf6" opacity="0.85" />
          <circle cx="180" cy="236" r="76" fill="url(#driverGrad)" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
          <circle cx="180" cy="236" r="52" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5" />
          <circle cx="180" cy="236" r="24" fill="#1e293b" stroke="rgba(167,139,250,0.5)" stroke-width="1.5" />
        </svg>
      </div>
    </section>

    <section id="specs" class="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-white/10 py-10">
      <div>
        <div class="tabular text-2xl font-semibold text-white">28 Hz – 34 kHz</div>
        <div class="text-xs text-slate-400 mt-1">Free-field response (±1.2 dB)</div>
      </div>
      <div>
        <div class="tabular text-2xl font-semibold text-white">118 dB SPL</div>
        <div class="text-xs text-slate-400 mt-1">Peak stereo output at 1m</div>
      </div>
      <div>
        <div class="tabular text-2xl font-semibold text-white">0.08 ms</div>
        <div class="text-xs text-slate-400 mt-1">FIR phase alignment latency</div>
      </div>
      <div>
        <div class="tabular text-2xl font-semibold text-white">720 W</div>
        <div class="text-xs text-slate-400 mt-1">Tri-amplified Class-D per unit</div>
      </div>
    </section>

    <section id="calibration" class="space-y-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="text-2xl font-semibold text-white">Interactive Acoustic Profile</h2>
          <p class="text-sm text-slate-400 mt-1">Select a placement mode to inspect real-time boundary compensation.</p>
        </div>
        <div class="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10">
          <button type="button" data-profile="free" class="profile-btn px-3 py-1.5 text-xs font-medium rounded-md bg-violet-600 text-white">Free Field</button>
          <button type="button" data-profile="desk" class="profile-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-300 hover:text-white">Console Bridge</button>
          <button type="button" data-profile="wall" class="profile-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-300 hover:text-white">Near Wall</button>
        </div>
      </div>
      <div class="rounded-2xl border border-white/10 bg-[#121622] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 max-w-md">
          <h3 id="profile-title" class="text-lg font-semibold text-white">Free Field Reference Curve</h3>
          <p id="profile-desc" class="text-sm text-slate-300 leading-relaxed">
            Zero low-shelf attenuation. Optimized for treated mastering suites with speakers positioned more than 1.2 meters from boundary walls.
          </p>
        </div>
        <div class="tabular text-sm text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-xl px-5 py-4">
          <div id="profile-eq">LF Trim: 0.0 dB · HF Trim: 0.0 dB · Q: 0.71</div>
        </div>
      </div>
    </section>

    <section id="reserve" class="rounded-2xl border border-white/10 bg-[#121622] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
      <div class="space-y-2 max-w-xl">
        <h2 class="text-2xl font-semibold text-white">Book a 14-Day Studio Audition</h2>
        <p class="text-sm text-slate-300">Delivered calibrated in flight cases to verified recording facilities.</p>
      </div>
      <form id="trial-form" class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
        <input id="trial-email" type="email" required placeholder="engineer@studio.com" class="px-4 py-2.5 text-sm bg-[#0b0d13] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-400 min-w-[240px]" />
        <button type="submit" class="px-5 py-2.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors whitespace-nowrap">Request Dispatch</button>
      </form>
    </section>
  </main>

  <script>
    (function() {
      var finishes = [
        { name: 'Finish: Obsidian Anodized', stroke: 'rgba(167,139,250,0.45)', dot: '#8b5cf6' },
        { name: 'Finish: Brushed Titanium', stroke: 'rgba(56,189,248,0.55)', dot: '#38bdf8' },
        { name: 'Finish: Matte Graphite', stroke: 'rgba(226,232,240,0.45)', dot: '#cbd5e1' }
      ];
      var fIdx = 0;
      var finishBtn = document.getElementById('finish-toggle');
      var svg = document.getElementById('speaker-svg');
      if (finishBtn && svg) {
        finishBtn.addEventListener('click', function() {
          fIdx = (fIdx + 1) % finishes.length;
          finishBtn.textContent = finishes[fIdx].name;
          var circles = svg.querySelectorAll('circle');
          if (circles[1]) circles[1].setAttribute('fill', finishes[fIdx].dot);
          if (circles[0]) circles[0].setAttribute('stroke', finishes[fIdx].stroke);
        });
      }

      var profiles = {
        free: {
          title: 'Free Field Reference Curve',
          desc: 'Zero low-shelf attenuation. Optimized for treated mastering suites with speakers positioned more than 1.2 meters from boundary walls.',
          eq: 'LF Trim: 0.0 dB · HF Trim: 0.0 dB · Q: 0.71'
        },
        desk: {
          title: 'Console Meter-Bridge Compensation',
          desc: 'Applies a precision notch at 165 Hz to cancel desk-surface comb filtering while preserving vocal midrange clarity.',
          eq: '165 Hz Notch: -2.8 dB · HF Trim: +0.5 dB · Q: 1.40'
        },
        wall: {
          title: 'Near-Boundary Bass Control',
          desc: 'Engages a smooth 2nd-order shelf below 90 Hz to counter +6 dB quarter-space acoustic loading near studio walls.',
          eq: 'LF Shelf: -4.2 dB · Sub Cut: 28 Hz · Q: 0.65'
        }
      };

      var btns = document.querySelectorAll('.profile-btn');
      btns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var key = btn.getAttribute('data-profile');
          var data = profiles[key];
          if (!data) return;
          btns.forEach(function(b) {
            b.className = 'profile-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-300 hover:text-white';
          });
          btn.className = 'profile-btn px-3 py-1.5 text-xs font-medium rounded-md bg-violet-600 text-white';
          document.getElementById('profile-title').textContent = data.title;
          document.getElementById('profile-desc').textContent = data.desc;
          document.getElementById('profile-eq').textContent = data.eq;
        });
      });

      var form = document.getElementById('trial-form');
      if (form) {
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          var input = document.getElementById('trial-email');
          var btn = form.querySelector('button[type="submit"]');
          if (btn && input) {
            btn.textContent = 'Request Logged';
            btn.classList.remove('bg-violet-600', 'hover:bg-violet-500');
            btn.classList.add('bg-emerald-600');
            input.value = '';
          }
        });
      }
    })();
  </script>
</body>
</html>`,
  },
  {
    id: "vespera-architecture",
    title: "Vespera Architecture",
    category: "Editorial Portfolio",
    description:
      "Minimalist architectural practice monograph with interactive project index and daylighting study switcher.",
    accentHex: "#0F172A",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vespera Studio — Architecture & Timber Craft</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'DM Sans', sans-serif; background: #f8f7f4; color: #18181b; }
    h1, h2, .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
  </style>
</head>
<body class="antialiased">
  <header class="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between gap-8 border-b border-stone-200">
    <a href="#" class="serif text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0">Vespera</a>
    <nav class="hidden md:flex items-center gap-8 text-sm text-stone-600">
      <a href="#works" class="hover:text-stone-950 whitespace-nowrap shrink-0">Selected Works</a>
      <a href="#practice" class="hover:text-stone-950 whitespace-nowrap shrink-0">Practice</a>
      <a href="#materials" class="hover:text-stone-950 whitespace-nowrap shrink-0">Materials</a>
      <a href="#contact" class="hover:text-stone-950 whitespace-nowrap shrink-0">Commission</a>
    </nav>
    <a href="#contact" class="px-4 py-2 text-xs font-medium bg-stone-900 text-stone-50 rounded-md hover:bg-stone-800 whitespace-nowrap shrink-0">Inquire</a>
  </header>
  <main class="max-w-6xl mx-auto px-6 py-20 space-y-24">
    <section class="grid lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        <p class="text-xs text-stone-500">Zurich & Kyoto · Civic & Residential Timber</p>
        <h1 class="text-5xl sm:text-6xl font-medium leading-[1.04] tracking-tight" style="text-wrap: balance;">
          Quiet permanence shaped by cedar, limestone, and daylight.
        </h1>
        <p class="text-base text-stone-600 max-w-xl leading-relaxed">
          Vespera designs low-embodied-carbon cultural pavilions and private residences calibrated to seasonal solar angles.
        </p>
      </div>
      <div class="lg:col-span-5 aspect-[4/5] rounded-xl bg-stone-200/70 border border-stone-300/70 p-8 flex flex-col justify-between">
        <svg viewBox="0 0 240 220" class="w-full h-auto" aria-label="Architectural Elevation Drawing">
          <rect x="20" y="40" width="200" height="150" fill="none" stroke="#292524" stroke-width="1.5" />
          <line x1="20" y1="95" x2="220" y2="95" stroke="#78716c" stroke-width="1" />
          <rect x="52" y="95" width="44" height="95" fill="#d6d3d1" stroke="#292524" stroke-width="1.2" />
          <rect x="130" y="58" width="60" height="37" fill="#e7e5e4" stroke="#292524" stroke-width="1.2" />
          <circle cx="176" cy="24" r="10" fill="none" stroke="#a8a29e" stroke-width="1.2" />
        </svg>
        <div class="text-xs text-stone-600 flex justify-between border-t border-stone-300 pt-4">
          <span>Pavilion IV · Lake Zug</span>
          <span>Completed 2026</span>
        </div>
      </div>
    </section>

    <section id="works" class="space-y-8">
      <div class="flex items-center justify-between border-b border-stone-200 pb-4">
        <h2 class="text-3xl font-medium">Selected Commissions</h2>
        <div class="flex gap-2">
          <button type="button" data-cat="all" class="work-filter px-3 py-1 text-xs rounded bg-stone-900 text-white">All</button>
          <button type="button" data-cat="civic" class="work-filter px-3 py-1 text-xs rounded text-stone-600 hover:bg-stone-200">Civic</button>
          <button type="button" data-cat="residential" class="work-filter px-3 py-1 text-xs rounded text-stone-600 hover:bg-stone-200">Residential</button>
        </div>
      </div>
      <div id="works-list" class="divide-y divide-stone-200">
        <div data-cat="civic" class="work-row py-5 flex items-center justify-between gap-4">
          <div>
            <h3 class="text-lg font-medium text-stone-900">01. Engadin Reading Room</h3>
            <p class="text-sm text-stone-500">Civic · Cross-laminated larch & quarry slate</p>
          </div>
          <span class="text-xs text-stone-500">1,420 m² · Graubünden</span>
        </div>
        <div data-cat="residential" class="work-row py-5 flex items-center justify-between gap-4">
          <div>
            <h3 class="text-lg font-medium text-stone-900">02. Arashiyama Courtyard House</h3>
            <p class="text-sm text-stone-500">Residential · Charred hinoki & lime plaster</p>
          </div>
          <span class="text-xs text-stone-500">340 m² · Kyoto</span>
        </div>
        <div data-cat="civic" class="work-row py-5 flex items-center justify-between gap-4">
          <div>
            <h3 class="text-lg font-medium text-stone-900">03. Basel Acoustic Conservatory</h3>
            <p class="text-sm text-stone-500">Civic · Suspended beechwood baffle hall</p>
          </div>
          <span class="text-xs text-stone-500">2,180 m² · Basel</span>
        </div>
      </div>
    </section>

    <section id="contact" class="border-t border-stone-200 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div>
        <h2 class="text-2xl font-medium">Discuss a 2027 Commission</h2>
        <p class="text-sm text-stone-600 mt-1">studio@vespera-arch.example · Talstrasse 44, Zurich</p>
      </div>
      <button id="dossier-btn" type="button" class="px-5 py-2.5 text-sm font-medium bg-stone-900 text-white rounded-md hover:bg-stone-800 transition-colors">Request Monograph PDF</button>
    </section>
  </main>
  <script>
    (function() {
      var btns = document.querySelectorAll('.work-filter');
      var rows = document.querySelectorAll('.work-row');
      btns.forEach(function(b) {
        b.addEventListener('click', function() {
          var cat = b.getAttribute('data-cat');
          btns.forEach(function(x) { x.className = 'work-filter px-3 py-1 text-xs rounded text-stone-600 hover:bg-stone-200'; });
          b.className = 'work-filter px-3 py-1 text-xs rounded bg-stone-900 text-white';
          rows.forEach(function(r) {
            r.style.display = (cat === 'all' || r.getAttribute('data-cat') === cat) ? 'flex' : 'none';
          });
        });
      });
      var dBtn = document.getElementById('dossier-btn');
      if (dBtn) {
        dBtn.addEventListener('click', function() {
          dBtn.textContent = 'Monograph Dispatched';
        });
      }
    })();
  </script>
</body>
</html>`,
  },
  {
    id: "meridian-analytics",
    title: "Meridian Cloud",
    category: "SaaS Product",
    description:
      "Clean infrastructure observability SaaS landing page with interactive latency tier calculator.",
    accentHex: "#0284C7",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Meridian Cloud — Distributed Trace Telemetry</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'DM Sans', sans-serif; background: #ffffff; color: #0f172a; }
    h1, h2, h3 { font-family: 'Outfit', sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="antialiased">
  <header class="border-b border-slate-200 px-6 lg:px-12 py-4 flex items-center justify-between gap-8 max-w-7xl mx-auto">
    <a href="#" class="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">Meridian</a>
    <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
      <a href="#pipeline" class="hover:text-slate-900 whitespace-nowrap shrink-0">Pipeline</a>
      <a href="#estimator" class="hover:text-slate-900 whitespace-nowrap shrink-0">Pricing</a>
      <a href="#security" class="hover:text-slate-900 whitespace-nowrap shrink-0">Compliance</a>
      <a href="#docs" class="hover:text-slate-900 whitespace-nowrap shrink-0">Documentation</a>
    </nav>
    <a href="#estimator" class="px-4 py-2 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-lg whitespace-nowrap shrink-0">Estimate Cost</a>
  </header>
  <main class="max-w-7xl mx-auto px-6 lg:px-12 py-16 space-y-20">
    <section class="max-w-3xl space-y-5">
      <p class="text-xs font-medium text-sky-700">OpenTelemetry Native · Zero Sampling Loss</p>
      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08]" style="text-wrap: balance;">
        Query every distributed span across 40 regions in under 180 ms.
      </h1>
      <p class="text-base text-slate-600 leading-relaxed">
        Meridian indexes high-cardinality trace attributes directly in columnar object storage so engineering teams debug production incidents without dropping telemetry.
      </p>
    </section>

    <section id="estimator" class="rounded-2xl border border-slate-200 bg-slate-50 p-8 space-y-6">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-semibold text-slate-900">Ingestion Volume Estimator</h2>
          <p class="text-sm text-slate-600">Drag to calculate predictable monthly span retention pricing.</p>
        </div>
        <div class="mono text-3xl font-semibold text-slate-950" id="est-price">$420 / mo</div>
      </div>
      <input id="span-slider" type="range" min="100" max="2000" step="100" value="600" class="w-full accent-sky-600 cursor-pointer" />
      <div class="flex items-center justify-between text-xs text-slate-600 mono">
        <span id="est-volume">600 GB / month ingested</span>
        <span>30-day hot index · Unlimited seats</span>
      </div>
    </section>
  </main>
  <script>
    (function() {
      var slider = document.getElementById('span-slider');
      var price = document.getElementById('est-price');
      var vol = document.getElementById('est-volume');
      if (slider && price && vol) {
        slider.addEventListener('input', function() {
          var gb = Number(slider.value);
          var cost = Math.round(gb * 0.7);
          price.textContent = '$' + cost.toLocaleString() + ' / mo';
          vol.textContent = gb + ' GB / month ingested';
        });
      }
    })();
  </script>
</body>
</html>`,
  },
  {
    id: "kestrel-roastery",
    title: "Kestrel Roastery",
    category: "Specialty Retail",
    description:
      "Small-batch coffee roastery storefront with interactive brew ratio calculator and origin notes.",
    accentHex: "#B45309",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kestrel Coffee Roasters — Single-Origin Micro-Lots</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Fraunces:wght@500;600&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'DM Sans', sans-serif; background: #faf8f5; color: #1c1917; }
    h1, h2, h3 { font-family: 'Fraunces', Georgia, serif; }
    .mono { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="antialiased">
  <header class="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-stone-200">
    <a href="#" class="text-xl font-semibold tracking-tight whitespace-nowrap shrink-0">Kestrel Roasters</a>
    <nav class="hidden md:flex items-center gap-7 text-sm text-stone-600">
      <a href="#lots" class="hover:text-stone-900 whitespace-nowrap shrink-0">Current Lots</a>
      <a href="#brew" class="hover:text-stone-900 whitespace-nowrap shrink-0">Brew Ratio</a>
      <a href="#sourcing" class="hover:text-stone-900 whitespace-nowrap shrink-0">Sourcing</a>
    </nav>
    <a href="#brew" class="px-4 py-2 text-xs font-medium bg-amber-800 text-white rounded-md hover:bg-amber-700 whitespace-nowrap shrink-0">Brew Guide</a>
  </header>
  <main class="max-w-6xl mx-auto px-6 py-16 space-y-20">
    <section class="max-w-2xl space-y-5">
      <p class="text-xs text-amber-800 font-medium">Portland Roastery · Roasted Mondays & Thursdays</p>
      <h1 class="text-4xl sm:text-5xl font-semibold leading-tight" style="text-wrap: balance;">
        Washed high-elevation micro-lots roasted for clarity.
      </h1>
      <p class="text-base text-stone-600 leading-relaxed">
        Every lot is air-roasted in 12 kg batches and shipped within 24 hours of peak resting profile.
      </p>
    </section>
    <section id="brew" class="rounded-2xl border border-stone-200 bg-white p-8 grid md:grid-cols-2 gap-8 items-center">
      <div class="space-y-3">
        <h2 class="text-2xl font-semibold">Pour-Over Ratio Calculator</h2>
        <p class="text-sm text-stone-600">Adjust coffee dose in grams for a balanced 1:16 extraction.</p>
        <input id="dose-input" type="range" min="12" max="40" value="18" class="w-full accent-amber-700" />
      </div>
      <div class="grid grid-cols-2 gap-4 mono text-center">
        <div class="p-4 rounded-xl bg-stone-50 border border-stone-200">
          <div id="dose-val" class="text-2xl font-semibold">18 g</div>
          <div class="text-xs text-stone-500 mt-1">Ground Coffee</div>
        </div>
        <div class="p-4 rounded-xl bg-stone-50 border border-stone-200">
          <div id="water-val" class="text-2xl font-semibold">288 ml</div>
          <div class="text-xs text-stone-500 mt-1">93°C Water</div>
        </div>
      </div>
    </section>
  </main>
  <script>
    (function() {
      var input = document.getElementById('dose-input');
      var dVal = document.getElementById('dose-val');
      var wVal = document.getElementById('water-val');
      if (input && dVal && wVal) {
        input.addEventListener('input', function() {
          var g = Number(input.value);
          dVal.textContent = g + ' g';
          wVal.textContent = (g * 16) + ' ml';
        });
      }
    })();
  </script>
</body>
</html>`,
  },
];
