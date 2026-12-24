(function(G) {
  "use strict";
  const VS = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
  const FS = `#version 300 es
precision highp float;
uniform float uT; uniform vec4 uV; uniform float uH;
uniform sampler2D uSea, uLow, uShip, uMap, uNz;
out vec4 o;
const vec2 S = vec2(820., 941.);
const vec2 D = vec2(.773, -.634);   // 船首 → 船尾
const vec2 N = vec2(.634, .773);    // 船体から右下へ離れる向き
const float T = 6.4;
vec4 nz(vec2 q){ return texture(uNz, q); }
vec2 hs(float i){ return fract(sin(vec2(i * 12.9898, i * 78.233)) * 43758.5453) - .5; }
// 波の高さ（見下ろしの遠近に合わせて縦を縮める）
float wv(vec2 q, float t){
  return textureLod(uNz, q / 980. + vec2(.0052, -.0088) * t, 1.6).x * .50
       + textureLod(uNz, q / 460. + vec2(-.0125, -.0150) * t, 1.6).y * .34
       + textureLod(uNz, vec2(q.x / 300., q.y / 210.) + vec2(.0240, -.0330) * t, 1.4).z * .16;
}
void main(){
  vec2 f = vec2(gl_FragCoord.x, uH - gl_FragCoord.y);
  vec2 p = f * uV.x + uV.yz;
  float t = uT;
  // ドローンから見ているような、ごくゆっくりした揺れ
  p = (p - S * .5) / 1.022 + S * .5 + vec2(sin(t * .19) * 4.2 + sin(t * .083) * 2.6, cos(t * .157) * 3.4);
  vec3 m = texture(uMap, p / S).rgb;
  float s = mix(.46, 1.18, clamp((p.y - 120.) / 780., 0., 1.));
  vec2 q = vec2(p.x, p.y * 1.75) / s;
  vec2 drift = vec2(D.x, D.y * 1.75) * 30. * t;
  // 波：傾きで、うねりの明暗と、水面のゆらぎを出す
  vec2 w0 = q - drift;
  float h0 = wv(w0, t), hx = wv(w0 + vec2(5., 0.), t) - h0, hy = wv(w0 + vec2(0., 5.), t) - h0;
  // 流れ
  float side = dot(p - vec2(118., 858.), N);
  float spd = 33. * s;
  vec2 fl = D * spd + N * (side > 0. ? 1. : -1.) * spd * .20 * m.g;
  vec2 e1 = (nz(w0 / 1700.).xy - .5);
  vec2 e2 = (nz(w0 / 900. + t * .004).zw - .5);
  vec2 wob = (e1 * 16. + e2 * 9.) * s * (.35 + .65 * m.g) + vec2(hx, hy) * 14. * s * (1. - .6 * m.g);
  float ph = t / T + (sin(p.x / 270. + 1.3) + sin(p.y / 310. + p.x / 640.)) * .15;
  float a = fract(ph), b = fract(ph + .5), wa = 1. - abs(2. * a - 1.), wb = 1. - wa;
  float da = (a - .5) * T, db = (b - .5) * T, lim = 1. - .45 * m.b;
  da = da > 0. ? da * lim : da; db = db > 0. ? db * lim : db;
  vec2 ja = hs(floor(ph)), jb = hs(floor(ph + .5) + 37.);
  float hold = 1. - .60 * smoothstep(125., 25., distance(p, vec2(98., 812.)));   // 船首の白波は、その場でわき立つ
  vec2 qa = p + (wob * (.35 + a) - fl * da + (D * ja.x * 34. + N * ja.y * 7.) * s * lim) * hold;
  vec2 qb = p + (wob * (.35 + b) - fl * db + (D * jb.x * 34. + N * jb.y * 7.) * s * lim) * hold;
  vec3 lo = texture(uLow, p / S).rgb;
  vec3 ha = texture(uSea, qa / S).rgb - texture(uLow, qa / S).rgb;
  vec3 hb = texture(uSea, qb / S).rgb - texture(uLow, qb / S).rgb;
  vec3 col = lo + (ha * wa + hb * wb) / sqrt(wa * wa + wb * wb);
  // うねりの明暗（日は右上から）
  float sh = (hx * .8 - hy * .6);
  col *= 1. + clamp(sh * 3.0, -.20, .24) * (1. - .75 * m.g);
  col += vec3(.030, .055, .085) * smoothstep(.03, .12, sh) * (1. - m.g) * .5;
  // 泡：わき立つ明暗
  float bo = nz(w0 / 420. + vec2(.0, t * .012)).x * nz(w0 / 230. - vec2(t * .016, 0.)).y;
  col += m.g * (bo - .25) * .34 * smoothstep(.25, .75, dot(col, vec3(.33)));
  // 日の当たる海面のきらめき
  float gold = clamp((lo.r - lo.b * .72) * 2.4, 0., 1.) + .10 * clamp((lo.r - .16) * 3., 0., 1.);
  float gl = nz(w0 / 118. + vec2(.052, .031) * t).x * nz(w0 / 87. - vec2(.043, .057) * t).z;
  col += vec3(1., .80, .50) * smoothstep(.37, .52, gl) * gold * .85;
  float gw = nz(w0 / 150. + vec2(-.021, .036) * t).y * nz(w0 / 96. + vec2(.036, -.027) * t).w;
  col += vec3(.55, .70, .85) * smoothstep(.42, .56, gw) * .16 * (1. - m.g);
  // 船：上下・縦の傾き・横の傾き
  vec2 c = vec2(430., 600.), r = p - c;
  float al = dot(r, D) / 400.;
  float an = .0030 * sin(t * .52 + .6) + .0012 * sin(t * .91);
  vec2 ps = c + vec2(r.x + r.y * an, r.y - r.x * an);
  ps.y += 1.5 * sin(t * .70) + .6 * sin(t * 1.13 + 1.) + al * (2.3 * sin(t * .61 + 1.9));
  ps.x += .8 * sin(t * .52 + 2.1);
  vec4 sp = texture(uShip, ps / S);
  float wl = texture(uMap, ps / S).r;
  float lap = nz((ps - D * 30. * t) / 420. + vec2(0., t * .02)).x * .6 + nz((ps - D * 24. * t) / 170.).y * .4;
  float cut = smoothstep(.80, 1.06, wl * .82 + (lap - .5) * .85 + .10 * sin(t * .70));
  float k = sp.a * (1. - cut);
  vec3 foam = mix(vec3(.80, .84, .88), vec3(.97, .98, 1.), lap);
  col = mix(col, foam, cut * sp.a * .85);
  col = mix(col, sp.rgb, k);
  col += (fract(sin(dot(f + fract(t) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
  o = vec4(clamp(col, 0., 1.), 1.);
}`;
  function noise() {
    const n = 256, d = new Uint8Array(n * n * 4);
    let sd = 7;
    const R = () => {
      sd = sd * 16807 % 2147483647;
      return sd / 2147483647;
    };
    for (let c = 0; c < 4; c++) {
      const v = new Float32Array(n * n);
      for (const [g, am] of [[16, 0.5], [32, 0.27], [64, 0.15], [128, 0.08]]) {
        const A = Float32Array.from({ length: g * g }, () => R() * 6.2832), z = n / g, F = (u) => u * u * u * (u * (u * 6 - 15) + 10);
        const G2 = (i, x, y) => Math.cos(A[i]) * x + Math.sin(A[i]) * y;
        for (let y = 0; y < n; y++) {
          const fy = y / z, y0 = Math.floor(fy), ty = fy - y0, uy = F(ty), a = y0 * g, b = (y0 + 1) % g * g;
          for (let x = 0; x < n; x++) {
            const fx = x / z, x0 = Math.floor(fx), tx = fx - x0, ux = F(tx), j = (x0 + 1) % g;
            v[y * n + x] += am * ((G2(a + x0, tx, ty) * (1 - ux) + G2(a + j, tx - 1, ty) * ux) * (1 - uy) + (G2(b + x0, tx, ty - 1) * (1 - ux) + G2(b + j, tx - 1, ty - 1) * ux) * uy);
          }
        }
      }
      let lo = 9, hi = -9;
      for (const x of v) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
      }
      for (let i = 0; i < v.length; i++) d[i * 4 + c] = Math.round((v[i] - lo) / (hi - lo) * 255);
    }
    return { n, d };
  }
  async function start(cv, o) {
    const gl = cv.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: !o.force, preserveDrawingBuffer: !!o.force });
    if (!gl) throw new Error("webgl2");
    const sh = (t, s) => {
      const x = gl.createShader(t);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      return x;
    };
    const pg = gl.createProgram();
    gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS));
    const fs = sh(gl.FRAGMENT_SHADER, FS);
    gl.attachShader(pg, fs);
    gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw new Error("link " + gl.getShaderInfoLog(fs));
    gl.useProgram(pg);
    gl.bindVertexArray(gl.createVertexArray());
    const bm = await Promise.all(["sea.webp", "low.png", "ship.webp", "map.webp"].map((f) => fetch(o.base + f + o.q).then((r) => {
      if (!r.ok) throw new Error(f);
      return r.blob();
    }).then((b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }))));
    const U = (n) => gl.getUniformLocation(pg, n);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    bm.concat(noise()).forEach((x, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      if (x.d) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, x.n, x.n, 0, gl.RGBA, gl.UNSIGNED_BYTE, x.d);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, x);
      const mip = i === 0 || i === 2 || i === 4;
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const wr = i === 4 ? gl.REPEAT : i === 2 ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr);
      gl.uniform1i(U(["uSea", "uLow", "uShip", "uMap", "uNz"][i]), i);
      if (x.close) x.close();
    });
    const uT = U("uT"), uV = U("uV"), uH = U("uH");
    let W = 1, H = 1, fy = 0.5, run = true, last = 0, clock = 20, slow = 0, seen = 0, rs = 1;
    const size = (w, h, f) => {
      W = Math.max(1, w);
      H = Math.max(1, h);
      fy = f == null ? 0.5 : f;
      fit();
    };
    const fit = () => {
      cv.width = Math.round(W * rs);
      cv.height = Math.round(H * rs);
    };
    const draw = (t) => {
      const w = cv.width, h = cv.height, k = Math.min(820 / w, 941 / h);
      gl.viewport(0, 0, w, h);
      gl.uniform1f(uT, t);
      gl.uniform1f(uH, h);
      gl.uniform4f(uV, k, (820 - w * k) / 2, (941 - h * k) * fy, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    size(o.w, o.h, o.fy);
    const raf = G.requestAnimationFrame ? G.requestAnimationFrame.bind(G) : (f) => setTimeout(() => f(performance.now()), 33);
    let live = true;
    const tick = (now) => {
      if (!live) return;
      raf(tick);
      if (!run) {
        last = now;
        return;
      }
      const dt = now - last;
      if (dt < 30) return;
      last = now;
      clock += Math.min(dt, 100) / 1e3;
      draw(clock);
      if (++seen > 20 && seen < 400) {
        if (dt > 62) {
          if (++slow > 25) {
            slow = 0;
            if (rs > 0.5) {
              rs *= 0.75;
              fit();
            } else {
              live = false;
              o.onslow && o.onslow();
            }
          }
        }
      }
    };
    draw(clock);
    if (!o.manual) raf(tick);
    return { size, draw, run: (x) => {
      run = !!x;
    }, stop: () => {
      live = false;
      try {
        gl.getExtension("WEBGL_lose_context").loseContext();
      } catch (e) {
      }
    } };
  }
  if (typeof document === "undefined") {
    let A = null;
    const Q = [];
    const act = (d) => {
      if (d.k === "size") A.size(d.w, d.h, d.fy);
      else if (d.k === "run") A.run(d.v);
      else if (d.k === "stop") {
        A.stop();
        G.close();
      }
    };
    G.onmessage = (e) => {
      const d = e.data || {};
      if (d.k !== "init") {
        if (A) act(d);
        else Q.push(d);
        return;
      }
      d.o.onslow = () => G.postMessage({ k: "slow" });
      start(d.cv, d.o).then((a) => {
        A = a;
        Q.splice(0).forEach(act);
        G.postMessage({ k: "ready" });
      }, (x) => G.postMessage({ k: "err", m: String(x && x.message || x) }));
    };
  } else G.LG29SEA = start;
})(self);
