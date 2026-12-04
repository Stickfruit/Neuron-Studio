export const NEURON_LOGO_PATH =
  "/assets/aistudio/Captura_de_pantalla_2026-11-01_182029_593dadaf.png";

export type IntroSpeed = "brief" | "standard" | "cinematic";

export const INTRO_DURATION_MS: Record<IntroSpeed, number> = {
  brief: 2500,
  standard: 3300,
  cinematic: 4200,
};

export interface UploadedImageItem {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string;
  role: "reference" | "include";
}

const INTRO_START_MARKER = "<!-- NEURON_INTRO_START -->";
const INTRO_END_MARKER = "<!-- NEURON_INTRO_END -->";
const WATERMARK_START_MARKER = "<!-- NEURON_WATERMARK_START -->";
const WATERMARK_END_MARKER = "<!-- NEURON_WATERMARK_END -->";

function stripMarkerBlock(
  html: string,
  startMarker: string,
  endMarker: string
): string {
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return (
      html.slice(0, startIdx) + html.slice(endIdx + endMarker.length)
    ).trim();
  }
  return html;
}

export function stripNeuronIntro(html: string): string {
  let result = stripMarkerBlock(html, INTRO_START_MARKER, INTRO_END_MARKER);
  result = stripMarkerBlock(result, WATERMARK_START_MARKER, WATERMARK_END_MARKER);
  return result;
}

export function buildNeuronWatermarkSnippet(
  logoSrc: string = NEURON_LOGO_PATH
): string {
  const escapedLogo = logoSrc.replace(/"/g, "&quot;");
  return `${WATERMARK_START_MARKER}
<style id="neuron-permanent-watermark-style">
  #neuron-permanent-watermark {
    position: fixed !important;
    right: 16px !important;
    bottom: 16px !important;
    z-index: 2147483647 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding: 7px 12px 7px 8px !important;
    border-radius: 9999px !important;
    background: rgba(9, 11, 19, 0.88) !important;
    border: 1px solid rgba(167, 139, 250, 0.34) !important;
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.32), 0 0 18px rgba(139, 92, 246, 0.22) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    color: #f8fafc !important;
    font-family: 'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    letter-spacing: 0.02em !important;
    line-height: 1 !important;
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: none !important;
    user-select: none !important;
    transform: none !important;
  }
  #neuron-permanent-watermark img {
    width: 20px !important;
    height: 20px !important;
    border-radius: 9999px !important;
    object-fit: cover !important;
    display: block !important;
    border: 1px solid rgba(167, 139, 250, 0.45) !important;
    background: #090812 !important;
  }
</style>
<div id="neuron-permanent-watermark" data-neuron-locked="true" aria-label="Made By Neuron">
  <img src="${escapedLogo}" alt="Neuron logo" />
  <span>Made By Neuron</span>
</div>
<script id="neuron-permanent-watermark-guard">
(function() {
  var LOGO = "${escapedLogo}";
  var ID = "neuron-permanent-watermark";
  function createNode() {
    var el = document.createElement("div");
    el.id = ID;
    el.setAttribute("data-neuron-locked", "true");
    el.setAttribute("aria-label", "Made By Neuron");
    var img = document.createElement("img");
    img.src = LOGO;
    img.alt = "Neuron logo";
    var span = document.createElement("span");
    span.textContent = "Made By Neuron";
    el.appendChild(img);
    el.appendChild(span);
    return el;
  }
  function ensure() {
    if (!document.body) return;
    var existing = document.getElementById(ID);
    if (!existing) {
      document.body.appendChild(createNode());
      return;
    }
    var cs = window.getComputedStyle(existing);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.9) {
      existing.setAttribute("style", "display:inline-flex !important;visibility:visible !important;opacity:1 !important;position:fixed !important;right:16px !important;bottom:16px !important;z-index:2147483647 !important;");
    }
  }
  if (typeof MutationObserver !== "undefined" && document.documentElement) {
    var obs = new MutationObserver(ensure);
    obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  }
  setInterval(ensure, 1200);
})();
</script>
${WATERMARK_END_MARKER}`;
}

export function buildNeuronIntroSnippet(
  durationMs: number = INTRO_DURATION_MS.standard,
  logoSrc: string = NEURON_LOGO_PATH,
  skipLabel: string = "Skip intro",
  previewInstanceToken?: string,
  previewSkipImmediately: boolean = false
): string {
  const safeDuration = Math.max(1800, Math.min(6000, Math.round(durationMs)));
  const escapedLogo = logoSrc.replace(/"/g, "&quot;");
  const safeSkip = skipLabel.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeToken = (previewInstanceToken || "").replace(/[^a-zA-Z0-9_-]/g, "");

  if (previewSkipImmediately) {
    return `${INTRO_START_MARKER}
<script id="neuron-intro-form-guard">
(function() {
  document.addEventListener('submit', function(e) {
    if (!e.defaultPrevented && e.target && !e.target.hasAttribute('data-neuron-allow-submit')) {
      e.preventDefault();
    }
  }, false);
})();
</script>
${INTRO_END_MARKER}`;
  }

  return `${INTRO_START_MARKER}
<style id="neuron-intro-styles">
  #neuron-intro-root {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    background: #06070c;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: 'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif;
    transition: opacity 420ms cubic-bezier(0.16, 1, 0.3, 1), transform 420ms cubic-bezier(0.16, 1, 0.3, 1), visibility 420ms;
    will-change: opacity, transform;
  }
  #neuron-intro-root.neuron-exit {
    opacity: 0 !important;
    transform: scale(1.025) !important;
    pointer-events: none !important;
    visibility: hidden !important;
  }
  #neuron-intro-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }
  #neuron-intro-center {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    pointer-events: none;
    padding: 24px;
  }
  #neuron-intro-logo-wrap {
    position: relative;
    width: 112px;
    height: 112px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transform: scale(0.76);
    transition: opacity 650ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  #neuron-intro-logo-wrap.neuron-visible {
    opacity: 1;
    transform: scale(1);
  }
  #neuron-intro-logo-halo {
    position: absolute;
    inset: -28px;
    border-radius: 9999px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.42) 0%, rgba(56, 189, 248, 0.16) 44%, rgba(6, 7, 12, 0) 72%);
    filter: blur(12px);
    pointer-events: none;
  }
  #neuron-intro-logo-frame {
    position: relative;
    width: 104px;
    height: 104px;
    border-radius: 9999px;
    overflow: hidden;
    box-shadow: 0 0 42px rgba(139, 92, 246, 0.45), 0 0 80px rgba(56, 189, 248, 0.18), inset 0 0 18px rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(167, 139, 250, 0.28);
    background: #090812;
  }
  #neuron-intro-logo-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.08);
    display: block;
    -webkit-mask-image: radial-gradient(circle, #000 58%, rgba(0,0,0,0.8) 72%, transparent 100%);
    mask-image: radial-gradient(circle, #000 58%, rgba(0,0,0,0.8) 72%, transparent 100%);
  }
  #neuron-intro-text {
    margin-top: 22px;
    font-size: clamp(1.125rem, 2.2vw, 1.5rem);
    font-weight: 600;
    letter-spacing: 0.16em;
    color: #f8fafc;
    opacity: 0;
    transform: translateY(10px);
    text-shadow: 0 0 28px rgba(139, 92, 246, 0.55);
    transition: opacity 620ms cubic-bezier(0.16, 1, 0.3, 1), transform 620ms cubic-bezier(0.16, 1, 0.3, 1), letter-spacing 750ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  #neuron-intro-text.neuron-visible {
    opacity: 1;
    transform: translateY(0);
    letter-spacing: 0.08em;
  }
  #neuron-intro-skip {
    position: absolute;
    bottom: 24px;
    right: 24px;
    z-index: 3;
    padding: 7px 14px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: rgba(226, 232, 240, 0.72);
    background: rgba(15, 23, 42, 0.55);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 8px;
    backdrop-filter: blur(8px);
    cursor: pointer;
    transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease;
  }
  #neuron-intro-skip:hover {
    color: #ffffff;
    background: rgba(30, 41, 59, 0.78);
    border-color: rgba(167, 139, 250, 0.4);
  }
</style>
<div id="neuron-intro-root" role="region" aria-label="Made By Neuron introduction">
  <canvas id="neuron-intro-canvas"></canvas>
  <div id="neuron-intro-center">
    <div id="neuron-intro-logo-wrap">
      <div id="neuron-intro-logo-halo"></div>
      <div id="neuron-intro-logo-frame">
        <img id="neuron-intro-logo-img" src="${escapedLogo}" alt="Neuron logo" />
      </div>
    </div>
    <div id="neuron-intro-text">Made By Neuron</div>
  </div>
  <button id="neuron-intro-skip" type="button" aria-label="${safeSkip}">${safeSkip}</button>
</div>
<script id="neuron-intro-script">
(function() {
  // Prevent accidental native form submissions inside previewed pages from reloading the document and re-triggering the intro
  document.addEventListener('submit', function(e) {
    if (!e.defaultPrevented && e.target && !e.target.hasAttribute('data-neuron-allow-submit')) {
      e.preventDefault();
    }
  }, false);

  var root = document.getElementById('neuron-intro-root');
  var canvas = document.getElementById('neuron-intro-canvas');
  var logoWrap = document.getElementById('neuron-intro-logo-wrap');
  var textEl = document.getElementById('neuron-intro-text');
  var skipBtn = document.getElementById('neuron-intro-skip');
  if (!root || !canvas) return;

  var PREVIEW_TOKEN = "${safeToken}";
  if (PREVIEW_TOKEN && window.self !== window.top && window.name === "neuron_done_" + PREVIEW_TOKEN) {
    if (root.parentNode) root.parentNode.removeChild(root);
    var earlyStyle = document.getElementById('neuron-intro-styles');
    if (earlyStyle && earlyStyle.parentNode) earlyStyle.parentNode.removeChild(earlyStyle);
    return;
  }

  var TOTAL_MS = ${safeDuration};
  var finished = false;
  var rafId = 0;

  function removeIntroNodes() {
    if (root && root.parentNode) {
      root.parentNode.removeChild(root);
    }
    var styleEl = document.getElementById('neuron-intro-styles');
    if (styleEl && styleEl.parentNode) {
      styleEl.parentNode.removeChild(styleEl);
    }
  }

  function finishIntro(immediate) {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (PREVIEW_TOKEN && window.self !== window.top) {
      try { window.name = "neuron_done_" + PREVIEW_TOKEN; } catch (e) {}
    }
    if (skipBtn) {
      skipBtn.disabled = true;
      skipBtn.blur();
      skipBtn.style.pointerEvents = 'none';
      skipBtn.style.display = 'none';
      if (skipBtn.parentNode) skipBtn.parentNode.removeChild(skipBtn);
    }
    root.style.pointerEvents = 'none';
    if (immediate) {
      root.style.display = 'none';
      removeIntroNodes();
      return;
    }
    root.classList.add('neuron-exit');
    setTimeout(function() {
      root.style.display = 'none';
      removeIntroNodes();
    }, 440);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      finishIntro(true);
    });
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    if (logoWrap) logoWrap.classList.add('neuron-visible');
    if (textEl) textEl.classList.add('neuron-visible');
    setTimeout(function() { finishIntro(false); }, 1200);
    return;
  }

  var gl = null;
  try {
    gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    gl = null;
  }

  if (gl) {
    var vsSource = '#version 300 es\\n' +
      'in vec2 a_pos;\\n' +
      'out vec2 v_uv;\\n' +
      'void main() {\\n' +
      '  v_uv = a_pos;\\n' +
      '  gl_Position = vec4(a_pos, 0.0, 1.0);\\n' +
      '}';

    var fsSource = '#version 300 es\\n' +
      'precision highp float;\\n' +
      'in vec2 v_uv;\\n' +
      'out vec4 fragColor;\\n' +
      'uniform vec2 u_res;\\n' +
      'uniform float u_p;\\n' +
      '\\n' +
      'float easeOutExpo(float x) { return x >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * x); }\\n' +
      'float easeInOutCubic(float x) { return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0)/2.0; }\\n' +
      '\\n' +
      'vec3 sphereColor(int i) {\\n' +
      '  if (i == 0) return vec3(0.545, 0.361, 0.965);\\n' +
      '  if (i == 1) return vec3(0.220, 0.741, 0.973);\\n' +
      '  if (i == 2) return vec3(0.925, 0.282, 0.600);\\n' +
      '  if (i == 3) return vec3(0.490, 0.380, 0.980);\\n' +
      '  if (i == 4) return vec3(0.320, 0.810, 0.950);\\n' +
      '  if (i == 5) return vec3(0.750, 0.520, 0.990);\\n' +
      '  if (i == 6) return vec3(0.950, 0.450, 0.720);\\n' +
      '  return vec3(0.650, 0.720, 0.980);\\n' +
      '}\\n' +
      '\\n' +
      'vec3 spherePos(int i, float p) {\\n' +
      '  float fi = float(i);\\n' +
      '  float mergeT = clamp(p / 0.44, 0.0, 1.0);\\n' +
      '  float collapse = 1.0 - easeInOutCubic(mergeT);\\n' +
      '  float angle = fi * 0.785398 + p * (2.6 + mod(fi, 3.0) * 0.45) + (1.0 - collapse) * 2.4;\\n' +
      '  float rad = (0.72 + mod(fi * 0.37, 0.65)) * collapse;\\n' +
      '  float tilt = (fi - 3.5) * 0.28;\\n' +
      '  float x = cos(angle) * rad;\\n' +
      '  float y = sin(angle) * rad * cos(tilt) + sin(fi * 1.7 + p * 3.0) * 0.12 * collapse;\\n' +
      '  float z = sin(angle) * rad * sin(tilt) - 0.15 * collapse;\\n' +
      '  return vec3(x, y, z);\\n' +
      '}\\n' +
      '\\n' +
      'void main() {\\n' +
      '  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);\\n' +
      '  vec3 ro = vec3(0.0, 0.0, 2.85);\\n' +
      '  vec3 rd = normalize(vec3(uv, -1.65));\\n' +
      '\\n' +
      '  float bgGrad = exp(-dot(uv, uv) * 1.8);\\n' +
      '  vec3 col = mix(vec3(0.020, 0.024, 0.042), vec3(0.055, 0.036, 0.105), bgGrad);\\n' +
      '\\n' +
      '  float ignite = smoothstep(0.32, 0.48, u_p);\\n' +
      '  float settle = 1.0 - 0.28 * smoothstep(0.55, 0.90, u_p);\\n' +
      '  float dCenter = length(uv);\\n' +
      '  float coreGlow = exp(-dCenter * 4.4) * ignite * settle;\\n' +
      '  float haloGlow = exp(-dCenter * 1.85) * ignite * settle;\\n' +
      '  col += vec3(0.55, 0.32, 0.98) * haloGlow * 0.52;\\n' +
      '  col += vec3(0.24, 0.72, 0.98) * exp(-dCenter * 2.9) * ignite * 0.25;\\n' +
      '  col += vec3(0.95, 0.88, 1.00) * coreGlow * 0.65;\\n' +
      '\\n' +
      '  float waveT = clamp((u_p - 0.39) / 0.36, 0.0, 1.0);\\n' +
      '  if (waveT > 0.0 && waveT < 1.0) {\\n' +
      '    float ringR = easeOutExpo(waveT) * 0.78;\\n' +
      '    float ringD = abs(dCenter - ringR);\\n' +
      '    float ring = exp(-ringD * 42.0) * (1.0 - waveT) * 0.65;\\n' +
      '    col += vec3(0.62, 0.48, 1.0) * ring;\\n' +
      '  }\\n' +
      '\\n' +
      '  float tMin = 100.0;\\n' +
      '  vec3 hitCol = vec3(0.0);\\n' +
      '  float hitAlpha = 0.0;\\n' +
      '  float sphereFade = 1.0 - smoothstep(0.42, 0.56, u_p);\\n' +
      '\\n' +
      '  vec3 keyDir = normalize(vec3(1.8, 2.2, 2.8));\\n' +
      '  vec3 fillDir = normalize(vec3(-2.0, -1.2, 1.6));\\n' +
      '  vec3 glowAccum = vec3(0.0);\\n' +
      '\\n' +
      '  for (int i = 0; i < 8; i++) {\\n' +
      '    vec3 c = spherePos(i, u_p);\\n' +
      '    float baseR = 0.068 + mod(float(i) * 0.017, 0.036);\\n' +
      '    float r = baseR * mix(0.45, 1.0, sphereFade);\\n' +
      '    vec3 sCol = sphereColor(i);\\n' +
      '\\n' +
      '    float dRay = length(cross(c - ro, rd));\\n' +
      '    glowAccum += sCol * exp(-dRay * 14.0) * 0.18 * sphereFade;\\n' +
      '\\n' +
      '    if (sphereFade > 0.01) {\\n' +
      '      vec3 oc = ro - c;\\n' +
      '      float b = dot(oc, rd);\\n' +
      '      float cc = dot(oc, oc) - r * r;\\n' +
      '      float h = b * b - cc;\\n' +
      '      if (h > 0.0) {\\n' +
      '        float t = -b - sqrt(h);\\n' +
      '        if (t > 0.0 && t < tMin) {\\n' +
      '          tMin = t;\\n' +
      '          vec3 pHit = ro + rd * t;\\n' +
      '          vec3 n = normalize(pHit - c);\\n' +
      '          vec3 v = -rd;\\n' +
      '          float diffKey = max(dot(n, keyDir), 0.0);\\n' +
      '          float diffFill = max(dot(n, fillDir), 0.0);\\n' +
      '          vec3 halfV = normalize(keyDir + v);\\n' +
      '          float spec = pow(max(dot(n, halfV), 0.0), 56.0);\\n' +
      '          float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);\\n' +
      '          vec3 base = mix(vec3(0.08, 0.09, 0.15), sCol * 0.72, 0.45 + 0.55 * diffKey);\\n' +
      '          base += sCol * diffFill * 0.25;\\n' +
      '          base += vec3(0.96, 0.98, 1.0) * spec * 1.15;\\n' +
      '          base += mix(sCol, vec3(0.85, 0.92, 1.0), 0.35) * fresnel * 0.95;\\n' +
      '          hitCol = base;\\n' +
      '          hitAlpha = sphereFade;\\n' +
      '        }\\n' +
      '      }\\n' +
      '    }\\n' +
      '  }\\n' +
      '\\n' +
      '  col += glowAccum;\\n' +
      '  col = mix(col, hitCol, hitAlpha);\\n' +
      '\\n' +
      '  float streak = exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 2.2) * ignite * (1.0 - smoothstep(0.45, 0.85, u_p));\\n' +
      '  col += vec3(0.68, 0.56, 1.0) * streak * 0.48;\\n' +
      '\\n' +
      '  col = col / (col + vec3(0.85));\\n' +
      '  col = pow(col, vec3(0.92));\\n' +
      '  fragColor = vec4(col, 1.0);\\n' +
      '}';

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        return null;
      }
      return s;
    }

    var vs = compile(gl.VERTEX_SHADER, vsSource);
    var fs = compile(gl.FRAGMENT_SHADER, fsSource);
    var prog = null;
    if (vs && fs) {
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
    }

    if (prog) {
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      var uRes = gl.getUniformLocation(prog, 'u_res');
      var uP = gl.getUniformLocation(prog, 'u_p');

      function resizeGL() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = Math.floor(window.innerWidth * dpr);
        var h = Math.floor(window.innerHeight * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      resizeGL();
      window.addEventListener('resize', resizeGL);

      var start = performance.now();
      var logoShown = false;
      var textShown = false;

      function frame(now) {
        if (finished) return;
        var p = Math.min((now - start) / TOTAL_MS, 1);
        resizeGL();
        gl.useProgram(prog);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uP, p);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        if (!logoShown && p >= 0.41) {
          logoShown = true;
          if (logoWrap) logoWrap.classList.add('neuron-visible');
        }
        if (!textShown && p >= 0.50) {
          textShown = true;
          if (textEl) textEl.classList.add('neuron-visible');
        }
        if (p >= 0.90) {
          finishIntro(false);
          return;
        }
        rafId = requestAnimationFrame(frame);
      }
      rafId = requestAnimationFrame(frame);
      return;
    }
  }

  var ctx = canvas.getContext('2d');
  if (!ctx) {
    if (logoWrap) logoWrap.classList.add('neuron-visible');
    if (textEl) textEl.classList.add('neuron-visible');
    setTimeout(function() { finishIntro(false); }, 1400);
    return;
  }

  var start2d = performance.now();
  var logoShown2d = false;
  var textShown2d = false;

  function frame2d(now) {
    if (finished) return;
    var p = Math.min((now - start2d) / TOTAL_MS, 1);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth;
    var h = window.innerHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#06070c';
    ctx.fillRect(0, 0, w, h);

    var cx = w / 2;
    var cy = h / 2;
    var scale = Math.min(w, h) * 0.32;
    var mergeT = Math.min(p / 0.44, 1);
    var collapse = 1 - (mergeT < 0.5 ? 4 * mergeT * mergeT * mergeT : 1 - Math.pow(-2 * mergeT + 2, 3) / 2);

    if (p > 0.34) {
      var glowAlpha = Math.min((p - 0.34) / 0.16, 1) * (1 - 0.25 * Math.max(0, (p - 0.6) / 0.4));
      var g = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.1);
      g.addColorStop(0, 'rgba(224, 210, 255, ' + (0.65 * glowAlpha) + ')');
      g.addColorStop(0.28, 'rgba(139, 92, 246, ' + (0.45 * glowAlpha) + ')');
      g.addColorStop(0.6, 'rgba(56, 189, 248, ' + (0.16 * glowAlpha) + ')');
      g.addColorStop(1, 'rgba(6, 7, 12, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    var sphereFade = 1 - Math.max(0, Math.min((p - 0.42) / 0.14, 1));
    if (sphereFade > 0.01) {
      var palette = ['#8b5cf6', '#38bdf8', '#ec4899', '#818cf8', '#22d3ee', '#c084fc', '#f472b6', '#a5b4fc'];
      var spheres = [];
      for (var i = 0; i < 8; i++) {
        var angle = i * 0.785398 + p * (2.6 + (i % 3) * 0.45) + (1 - collapse) * 2.4;
        var rad = (0.72 + ((i * 0.37) % 0.65)) * collapse;
        var tilt = (i - 3.5) * 0.28;
        var sx = Math.cos(angle) * rad;
        var sy = Math.sin(angle) * rad * Math.cos(tilt);
        var sz = Math.sin(angle) * rad * Math.sin(tilt);
        var persp = 2.6 / (2.6 - sz);
        spheres.push({
          x: cx + sx * scale * persp,
          y: cy + sy * scale * persp,
          r: (14 + (i % 3) * 4) * persp * (0.45 + 0.55 * sphereFade),
          z: sz,
          color: palette[i]
        });
      }
      spheres.sort(function(a, b) { return a.z - b.z; });
      for (var j = 0; j < spheres.length; j++) {
        var s = spheres[j];
        var sg = ctx.createRadialGradient(s.x - s.r * 0.32, s.y - s.r * 0.32, s.r * 0.08, s.x, s.y, s.r);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.28, s.color);
        sg.addColorStop(0.85, '#120f24');
        sg.addColorStop(1, 'rgba(139, 92, 246, 0.35)');
        ctx.globalAlpha = sphereFade;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    if (!logoShown2d && p >= 0.41) {
      logoShown2d = true;
      if (logoWrap) logoWrap.classList.add('neuron-visible');
    }
    if (!textShown2d && p >= 0.50) {
      textShown2d = true;
      if (textEl) textEl.classList.add('neuron-visible');
    }
    if (p >= 0.90) {
      finishIntro(false);
      return;
    }
    rafId = requestAnimationFrame(frame2d);
  }
  rafId = requestAnimationFrame(frame2d);
})();
</script>
${INTRO_END_MARKER}`;
}

export function injectNeuronIntro(
  rawHtml: string,
  durationMs: number = INTRO_DURATION_MS.standard,
  logoSrc: string = NEURON_LOGO_PATH,
  introEnabled: boolean = true,
  skipLabel: string = "Skip intro",
  previewInstanceToken?: string,
  previewSkipImmediately: boolean = false
): string {
  const cleanHtml = stripNeuronIntro(rawHtml);
  const snippet = introEnabled
    ? buildNeuronIntroSnippet(
        durationMs,
        logoSrc,
        skipLabel,
        previewInstanceToken,
        previewSkipImmediately
      )
    : buildNeuronWatermarkSnippet(logoSrc);

  const bodyOpenMatch = cleanHtml.match(/<body\b[^>]*>/i);
  if (bodyOpenMatch && bodyOpenMatch.index !== undefined) {
    const insertPos = bodyOpenMatch.index + bodyOpenMatch[0].length;
    return (
      cleanHtml.slice(0, insertPos) +
      "\n" +
      snippet +
      "\n" +
      cleanHtml.slice(insertPos)
    );
  }

  return `${snippet}\n${cleanHtml}`;
}

export function embedUploadedImages(
  html: string,
  images: UploadedImageItem[]
): string {
  const included = images.filter((img) => img.role === "include");
  if (included.length === 0) return html;

  let updated = html;
  const unembedded: UploadedImageItem[] = [];

  included.forEach((img, index) => {
    const token = `{{NEURON_IMAGE_${index + 1}}}`;
    if (updated.includes(token)) {
      updated = updated.split(token).join(img.dataUrl);
    } else {
      unembedded.push(img);
    }
  });

  // Fallback: if the model didn't reference an "include" image token directly,
  // append a clean responsive showcase figure so the user's uploaded addition always appears.
  if (unembedded.length > 0) {
    const figureHtml = `
<section aria-label="Uploaded Visual Additions" style="max-width:1120px;margin:40px auto;padding:0 24px;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;">
    ${unembedded
      .map(
        (img) => `<figure style="margin:0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.22);">
      <img src="${img.dataUrl}" alt="${img.name.replace(/"/g, "&quot;")}" style="width:100%;height:260px;object-fit:cover;display:block;" />
    </figure>`
      )
      .join("\n")}
  </div>
</section>`;

    const bodyCloseIdx = updated.toLowerCase().lastIndexOf("</body>");
    if (bodyCloseIdx !== -1) {
      updated =
        updated.slice(0, bodyCloseIdx) +
        figureHtml +
        "\n" +
        updated.slice(bodyCloseIdx);
    } else {
      updated += figureHtml;
    }
  }

  return updated;
}

let cachedLogoDataUrl: string | null = null;

export async function getLogoDataUrl(): Promise<string> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const response = await fetch(NEURON_LOGO_PATH);
    if (!response.ok) return NEURON_LOGO_PATH;
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : NEURON_LOGO_PATH);
      reader.onerror = () => resolve(NEURON_LOGO_PATH);
      reader.readAsDataURL(blob);
    });
    cachedLogoDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return NEURON_LOGO_PATH;
  }
}
