/* GLOW CAST · AI Photo HD (glowcast.in/upscale) — owner 19 Dec 2026 "Upscaler START".
 * Everything runs in the visitor's browser: the photo never leaves the device and the site pays nothing per photo.
 * AI: Real-ESRGAN realesr-general-x4v3 / wdn (Xintao Wang et al., BSD-3-Clause) as ONNX, run by ONNX Runtime Web (MIT)
 * on WebGPU when the browser has it, else on the CPU (WebAssembly).
 * Then: the 🔍 HD look (contrast-adaptive sharpening + a gentle glossy S-curve, as in the app) and a JPG that fits
 * YouTube's 2 MB thumbnail limit (largest quality that is ≤ 1.9 MB; smaller size only if it must). */
(() => {
  const $ = (s) => document.querySelector(s);
  const te = () => document.documentElement.dataset.lang === 'te';
  const L = (en, t) => (te() ? t : en);
  const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
  const MODELS = { normal: '/assets/ai/realesr-general-x4v3.onnx', clean: '/assets/ai/realesr-general-wdn-x4v3.onnx' };
  const MODEL_MB = 4.9;
  const LIMIT = 1.9 * 1024 * 1024;           // YouTube: "under 2 MB" — keep a little room
  const PAD = 10;                             // tile overlap (input pixels) so tile edges never show

  const ui = {
    file: $('#upFile'), drop: $('#upDrop'), go: $('#upGo'), again: $('#upAgain'), bar: $('#upBar i'), msg: $('#upMsg'),
    work: $('#upWork'), result: $('#upResult'), after: $('#upAfter'), before: $('#upBefore'), cmp: $('#upCmp'),
    split: $('#upSplit'), info: $('#upInfo'), dl: $('#upDl'), look: $('#upLook'), lookV: $('#upLookV'), opts: $('#upOpts'),
    thumb: $('#upThumb'), name: $('#upName'),
  };
  if (!ui.file) return;

  let srcBitmap = null, srcName = 'photo', busy = false, outUrl = null;
  const opt = (name) => (document.querySelector(`input[name="${name}"]:checked`) || {}).value;

  /* ---------- picking a photo ---------- */
  const take = async (f) => {
    if (!f || !/^image\//.test(f.type)) { say(L('Please choose a photo (JPG, PNG or WebP).', 'దయచేసి ఫోటో ఎంచుకోండి (JPG, PNG లేదా WebP).'), true); return; }
    try {
      srcBitmap = await createImageBitmap(f, { imageOrientation: 'from-image' });
    } catch (e) {
      srcBitmap = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(f); });
    }
    srcName = (f.name || 'photo').replace(/\.[^.]+$/, '').replace(/[^\w\-]+/g, '-').slice(0, 40) || 'photo';
    const c = ui.thumb; const k = Math.min(1, 320 / Math.max(srcBitmap.width, srcBitmap.height));
    c.width = Math.round(srcBitmap.width * k); c.height = Math.round(srcBitmap.height * k);
    c.getContext('2d').drawImage(srcBitmap, 0, 0, c.width, c.height);
    ui.name.textContent = `${srcBitmap.width} × ${srcBitmap.height}`;
    ui.drop.classList.add('has'); ui.go.disabled = false; ui.result.hidden = true;
    say(L('Ready. Choose the options and tap “Make it HD”.', 'సిద్ధం. ఎంపికలు చూసి “HD చేయి” నొక్కండి.'));
  };
  ui.file.addEventListener('change', () => take(ui.file.files[0]));
  ['dragover', 'dragenter'].forEach((t) => ui.drop.addEventListener(t, (e) => { e.preventDefault(); ui.drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => ui.drop.addEventListener(t, (e) => { e.preventDefault(); ui.drop.classList.remove('over'); }));
  ui.drop.addEventListener('drop', (e) => take(e.dataTransfer.files[0]));
  window.addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files || [])][0]; if (f) take(f); });
  ui.look.addEventListener('input', () => { ui.lookV.textContent = ui.look.value + '%'; });

  const say = (t, bad) => { ui.msg.textContent = t; ui.msg.classList.toggle('bad', !!bad); };
  const prog = (p) => { ui.bar.style.width = Math.round(p * 100) + '%'; };
  const tick = () => new Promise((r) => setTimeout(r, 0));

  /* ---------- ONNX Runtime + model (cached in the browser after the first time) ---------- */
  let ortP = null, sess = {}, backend = '';
  const loadOrt = () => ortP || (ortP = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = ORT + 'ort.webgpu.min.js'; s.crossOrigin = 'anonymous';
    s.onload = () => { const o = window.ort; o.env.wasm.wasmPaths = ORT; o.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1; ok(o); };
    s.onerror = () => no(new Error('ort'));
    document.head.appendChild(s);
  }));
  const fetchModel = async (url, onPart) => {
    let cache = null;
    try { cache = await caches.open('gc-ai-v1'); const hit = await cache.match(url); if (hit) return new Uint8Array(await hit.arrayBuffer()); } catch (e) { cache = null; }
    const r = await fetch(url); if (!r.ok) throw new Error('model ' + r.status);
    const total = +r.headers.get('content-length') || MODEL_MB * 1048576;
    const rd = r.body.getReader(); const parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onPart(Math.min(1, got / total)); }
    const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
    try { if (cache) await cache.put(url, new Response(buf, { headers: { 'content-type': 'application/octet-stream' } })); } catch (e) {}
    return buf;
  };
  // a real graphics chip only: a software "GPU" (SwiftShader / fallback adapter) is far slower than the CPU path
  const hasGpu = async () => {
    try {
      const a = navigator.gpu && await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
      if (!a || a.isFallbackAdapter || (a.info && a.info.isFallbackAdapter)) return false;
      const i = a.info || {};
      return !/swiftshader|llvmpipe|software|basic render/i.test([i.vendor, i.architecture, i.device, i.description].join(' '));
    } catch (e) { return false; }
  };
  const session = async (kind, onPart) => {
    if (sess[kind]) return sess[kind];
    const ort = await loadOrt();
    const bytes = await fetchModel(MODELS[kind], onPart);
    const tries = (await hasGpu()) ? ['webgpu', 'wasm'] : ['wasm'];
    for (const ep of tries) {
      try { sess[kind] = await ort.InferenceSession.create(bytes, { executionProviders: [ep], graphOptimizationLevel: 'all' }); backend = ep; return sess[kind]; }
      catch (e) { console.warn('GLOW CAST AI: ' + ep + ' failed', e); }
    }
    throw new Error('session');
  };

  /* ---------- the steps ---------- */
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ctx2d = (c) => c.getContext('2d', { willReadFrequently: true });

  /** The part of the photo we keep: 16:9 (top / middle / bottom) or the whole photo. */
  const cropRect = (w, h, shape, pos) => {
    if (shape !== '169') return { x: 0, y: 0, w, h };
    if (w / h > 16 / 9) { const cw = Math.round(h * 16 / 9); return { x: Math.round((w - cw) / 2), y: 0, w: cw, h }; }
    const ch = Math.round(w * 9 / 16); const free = h - ch;
    return { x: 0, y: Math.round(pos === 'top' ? free * 0.1 : pos === 'bottom' ? free : free / 2), w, h: ch };
  };

  /** Final size: 3840 × 2160 for a thumbnail (YouTube's recommendation), else the long side 3840. */
  const finalSize = (r, shape) => {
    if (shape === '169') return { w: 3840, h: 2160 };
    const k = 3840 / Math.max(r.w, r.h); return { w: Math.round(r.w * k), h: Math.round(r.h * k) };
  };

  /** Real-ESRGAN ×4 in tiles (fixed tile size → the GPU compiles once), with overlap so seams never show. */
  const aiUpscale = async (inC, s, tile, onProg) => {
    const W = inC.width, H = inC.height, src = ctx2d(inC).getImageData(0, 0, W, H).data;
    const T = tile + 2 * PAD, OW = W * 4, OH = H * 4;
    const out = new Uint8ClampedArray(OW * OH * 4);
    const nx = Math.ceil(W / tile), ny = Math.ceil(H / tile); let done = 0;
    const plane = T * T, x = new Float32Array(3 * plane);
    for (let ty = 0; ty < ny; ty++) for (let tx = 0; tx < nx; tx++) {
      const x0 = tx * tile - PAD, y0 = ty * tile - PAD;
      for (let j = 0; j < T; j++) {
        const sy = Math.min(H - 1, Math.max(0, y0 + j));
        for (let i = 0; i < T; i++) {
          const sx = Math.min(W - 1, Math.max(0, x0 + i)), p = (sy * W + sx) * 4, q = j * T + i;
          x[q] = src[p] / 255; x[plane + q] = src[p + 1] / 255; x[2 * plane + q] = src[p + 2] / 255;
        }
      }
      const res = await s.run({ image: new window.ort.Tensor('float32', x, [1, 3, T, T]) });
      const y = res.hd.data, T4 = T * 4, P4 = T4 * T4;
      const cw = Math.min(tile, W - tx * tile) * 4, ch = Math.min(tile, H - ty * tile) * 4, ox = tx * tile * 4, oy = ty * tile * 4;
      for (let j = 0; j < ch; j++) {
        const yy = j + PAD * 4;
        for (let i = 0; i < cw; i++) {
          const q = yy * T4 + i + PAD * 4, o = ((oy + j) * OW + ox + i) * 4;
          out[o] = y[q] * 255 + 0.5; out[o + 1] = y[P4 + q] * 255 + 0.5; out[o + 2] = y[2 * P4 + q] * 255 + 0.5; out[o + 3] = 255;
        }
      }
      if (res.hd.dispose) res.hd.dispose();
      onProg(++done / (nx * ny)); await tick();
    }
    const c = canvas(OW, OH); c.getContext('2d').putImageData(new ImageData(out, OW, OH), 0, 0); return c;
  };

  /** 🔍 HD look: contrast-adaptive sharpening (no white halos) + a gentle glossy S-curve + a little highlight sparkle. */
  const hdLook = async (c, amt) => {
    if (amt <= 0) return;
    const W = c.width, H = c.height, g = ctx2d(c), img = g.getImageData(0, 0, W, H), d = img.data, s = new Uint8ClampedArray(d);
    const peak = -(0.125 + 0.075 * amt), curve = new Float32Array(256);
    for (let v = 0; v < 256; v++) { const t = v / 255, sc = t * t * (3 - 2 * t); curve[v] = (t + (sc - t) * 0.22 * amt + Math.max(0, (t - 0.72) / 0.28) ** 2 * 0.025 * amt) * 255; }
    for (let y = 0; y < H; y++) {
      const up = (y > 0 ? y - 1 : y) * W, dn = (y < H - 1 ? y + 1 : y) * W, row = y * W;
      for (let x = 0; x < W; x++) {
        const l = row + (x > 0 ? x - 1 : x), r = row + (x < W - 1 ? x + 1 : x), m = row + x;
        for (let k = 0; k < 3; k++) {
          const c0 = s[m * 4 + k], n = s[up * 4 + x * 4 + k], so = s[dn * 4 + x * 4 + k], e = s[r * 4 + k], w = s[l * 4 + k];
          const mn = Math.min(c0, n, so, e, w), mx = Math.max(c0, n, so, e, w);
          const a = Math.sqrt(Math.max(0, Math.min(mn, 255 - mx)) / Math.max(mx, 1));
          const wt = peak * a, v = (c0 + (n + so + e + w) * wt) / (1 + 4 * wt);
          d[m * 4 + k] = curve[v < 0 ? 0 : v > 255 ? 255 : v | 0];
        }
      }
      if ((y & 127) === 0) await tick();
    }
    g.putImageData(img, 0, 0);
  };

  /** JPG ≤ 1.9 MB: the highest quality that fits; a smaller size only if even quality 0.55 does not fit. */
  const toJpg = async (c) => {
    const blob = (cv, q) => new Promise((r) => cv.toBlob(r, 'image/jpeg', q));
    for (const w of [c.width, 2560, 1920, 1280]) {
      if (w > c.width) continue;
      const cv = w === c.width ? c : (() => { const t = canvas(w, Math.round(c.height * w / c.width)); const g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, t.width, t.height); return t; })();
      let lo = 0.55, hi = 0.95, best = null, b = await blob(cv, hi);
      if (b.size <= LIMIT) return { b, w: cv.width, h: cv.height, q: hi };
      for (let i = 0; i < 6; i++) { const q = (lo + hi) / 2; const t = await blob(cv, q); if (t.size <= LIMIT) { best = { b: t, q }; lo = q; } else hi = q; }
      if (best) return { b: best.b, w: cv.width, h: cv.height, q: best.q };
    }
    const b = await blob(c, 0.5); return { b, w: c.width, h: c.height, q: 0.5 };
  };

  /* ---------- run ---------- */
  ui.go.addEventListener('click', async () => {
    if (!srcBitmap || busy) return;
    busy = true; ui.go.disabled = true; ui.opts.classList.add('off'); ui.work.hidden = false; ui.result.hidden = true; prog(0);
    const t0 = performance.now();
    try {
      const shape = opt('upShape'), pos = opt('upPos'), mode = opt('upMode'), kind = opt('upKind'), amt = +ui.look.value / 100;
      const r = cropRect(srcBitmap.width, srcBitmap.height, shape, pos), fin = finalSize(r, shape);
      let big;
      if (mode === 'ai') {
        say(L('Loading the AI (about 5 MB, only the first time)…', 'AI లోడ్ అవుతోంది (సుమారు 5 MB, మొదటిసారి మాత్రమే)…'));
        const s = await session(kind, (p) => prog(p * 0.15));
        const gpu = backend === 'webgpu';
        // AI input: big enough for a 4× result near the final size; smaller on the CPU so it stays quick
        const cap = shape === '169' ? (gpu ? 1280 : 640) : (gpu ? 1280 : 640);
        const k = Math.min(1, cap / Math.max(r.w, r.h * (shape === '169' ? 16 / 9 : 1)), (gpu ? 1.0e6 : 2.6e5) / (r.w * r.h));
        const iw = Math.max(16, Math.round(r.w * k)), ih = Math.max(16, Math.round(r.h * k));
        const inC = canvas(iw, ih); const g = inC.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(srcBitmap, r.x, r.y, r.w, r.h, 0, 0, iw, ih);
        say(gpu ? L('Making it HD with the AI (graphics chip)…', 'AI తో HD చేస్తోంది (గ్రాఫిక్స్ చిప్)…')
                : L('Making it HD with the AI on the processor — this can take a minute on a phone…', 'AI తో HD చేస్తోంది (ప్రాసెసర్) — ఫోన్‌లో ఒక నిమిషం పట్టొచ్చు…'));
        big = await aiUpscale(inC, s, gpu ? 192 : 128, (p) => prog(0.15 + p * 0.7));
      } else {
        big = canvas(r.w, r.h); big.getContext('2d').drawImage(srcBitmap, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
        prog(0.5);
      }
      say(L('Adding the HD look…', 'HD లుక్ వేస్తోంది…'));
      const outC = canvas(fin.w, fin.h); const og = outC.getContext('2d'); og.imageSmoothingQuality = 'high'; og.drawImage(big, 0, 0, fin.w, fin.h);
      await hdLook(outC, mode === 'ai' ? amt : Math.min(1, amt + 0.25)); prog(0.92);
      say(L('Making a JPG under 2 MB for YouTube…', 'YouTube కోసం 2 MB లోపు JPG తయారు చేస్తోంది…'));
      const j = await toJpg(outC); prog(1);
      // show before / after
      const vw = Math.min(1280, j.w), vh = Math.round(j.h * vw / j.w);
      [ui.after, ui.before].forEach((c) => { c.width = vw; c.height = vh; });
      const ag = ui.after.getContext('2d'); ag.imageSmoothingQuality = 'high'; ag.drawImage(outC, 0, 0, vw, vh);
      const bg = ui.before.getContext('2d'); bg.imageSmoothingEnabled = false;
      const small = canvas(Math.max(1, Math.round(vw * Math.min(1, r.w / fin.w))), Math.max(1, Math.round(vh * Math.min(1, r.h / fin.h))));
      small.getContext('2d').drawImage(srcBitmap, r.x, r.y, r.w, r.h, 0, 0, small.width, small.height);
      bg.imageSmoothingEnabled = true; bg.drawImage(small, 0, 0, vw, vh);
      ui.split.value = 50; ui.cmp.style.setProperty('--x', '50%');
      if (outUrl) URL.revokeObjectURL(outUrl);
      outUrl = URL.createObjectURL(j.b);
      ui.dl.href = outUrl; ui.dl.download = `${srcName}-HD-${j.w}x${j.h}.jpg`;
      const mb = (j.b.size / 1048576).toFixed(2), secs = ((performance.now() - t0) / 1000).toFixed(0);
      ui.info.innerHTML = `<b>${j.w} × ${j.h}</b> · <b>${mb} MB</b> JPG · ` +
        (j.b.size <= 2 * 1048576 ? L('✅ YouTube-ready (under 2 MB)', '✅ YouTube కి రెడీ (2 MB లోపు)') : L('⚠ over 2 MB', '⚠ 2 MB కంటే ఎక్కువ')) +
        `<br><small>${mode === 'ai' ? (backend === 'webgpu' ? 'AI · WebGPU' : 'AI · CPU') : L('Quick (no AI)', 'వేగం (AI లేకుండా)')} · ${secs} s</small>`;
      ui.result.hidden = false; say(''); ui.result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      console.error(e);
      say(L('Sorry — this browser could not run the AI. Try “Quick (no AI)”, or open the page in Chrome on a computer.',
            'క్షమించండి — ఈ బ్రౌజర్‌లో AI నడవలేదు. “వేగం (AI లేకుండా)” ప్రయత్నించండి, లేదా కంప్యూటర్‌లో Chrome లో తెరవండి.'), true);
    } finally { busy = false; ui.go.disabled = false; ui.opts.classList.remove('off'); ui.work.hidden = true; }
  });

  ui.split.addEventListener('input', () => ui.cmp.style.setProperty('--x', ui.split.value + '%'));
  ui.again.addEventListener('click', () => { ui.result.hidden = true; ui.file.value = ''; ui.file.click(); });
})();
