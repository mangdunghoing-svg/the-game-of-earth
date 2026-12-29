// 좌표·천문·난수 공용 함수 (메인 스레드와 워커가 함께 사용)
export const ER = 6378137, D2R = Math.PI / 180, R2D = 180 / Math.PI, WORLD = 2 * Math.PI * ER;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const fract = v => v - Math.floor(v);
export function hash2(x, y = 0, s = 0) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1274126177)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
export function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function strHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** 지역 평면 좌표계: 원점(lat0, lon0) 기준 x=동쪽(m), z=남쪽(m) */
export class Frame {
  constructor(lat0, lon0) { this.lat0 = lat0; this.lon0 = lon0; this.k = Math.cos(lat0 * D2R); this.u0 = lon0 / 360 + .5; this.v0 = Frame.v(lat0); this.S = WORLD * this.k; }
  static v(lat) { const s = Math.sin(clamp(lat, -85, 85) * D2R); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); }
  toXZ(lat, lon) { return [(lon / 360 + .5 - this.u0) * this.S, (Frame.v(lat) - this.v0) * this.S]; }
  toLL(x, z) { const u = this.u0 + x / this.S, v = this.v0 + z / this.S; return [R2D * (2 * Math.atan(Math.exp(Math.PI * (1 - 2 * v))) - Math.PI / 2), (u - .5) * 360]; }
  tileSize(z) { return this.S / 2 ** z; }
  tileAt(x, z, zoom) { const n = 2 ** zoom; return [Math.floor((this.u0 + x / this.S) * n), Math.floor((this.v0 + z / this.S) * n)]; }
  tileOrigin(tx, ty, zoom) { const n = 2 ** zoom; return [(tx / n - this.u0) * this.S, (ty / n - this.v0) * this.S]; }
}

/** 고도: z12 타일(약 30m 격자)을 쌍삼차 보간. ground = 지면, water = 수면 높이 */
export const EZ = 12;
export class Elev {
  constructor(frame) { this.f = frame; this.t = new Map(); this.px = frame.tileSize(EZ) / 256; this.last = null; }
  add(tx, ty, ground, water) { this.t.set(tx + ',' + ty, { ground, water }); this.last = null; }
  has(tx, ty) { return this.t.has(tx + ',' + ty); }
  at(gx, gy, k) { const tx = gx >> 8, ty = gy >> 8; let L = this.last; if (!L || L.tx !== tx || L.ty !== ty) { const d = this.t.get(tx + ',' + ty); if (!d) return this.fallback ?? 0; L = this.last = { tx, ty, d }; } return L.d[k][((gy & 255) << 8) | (gx & 255)]; }
  sample(x, z, k = 'ground') {
    const n = 2 ** EZ * 256, X = (this.f.u0 + x / this.f.S) * n - .5, Y = (this.f.v0 + z / this.f.S) * n - .5, ix = Math.floor(X), iy = Math.floor(Y), fx = X - ix, fy = Y - iy;
    const c = (a, b, c2, d, t) => b + .5 * t * (c2 - a + t * (2 * a - 5 * b + 4 * c2 - d + t * (3 * (b - c2) + d - a)));
    if (k === 'water') { const a = this.at(ix, iy, k), b = this.at(ix + 1, iy, k), e = this.at(ix, iy + 1, k), g = this.at(ix + 1, iy + 1, k); return lerp(lerp(a, b, fx), lerp(e, g, fx), fy); }
    const r = [0, 0, 0, 0]; for (let j = -1; j < 3; j++) r[j + 1] = c(this.at(ix - 1, iy + j, k), this.at(ix, iy + j, k), this.at(ix + 1, iy + j, k), this.at(ix + 2, iy + j, k), fx);
    return c(r[0], r[1], r[2], r[3], fy);
  }
}

// ---------- 태양 / 달 / 별 ----------
const rad = d => d * D2R, wrap = d => ((d % 360) + 360) % 360;
export const julian = ms => ms / 86400000 + 2440587.5;
export const gmst = jd => wrap(280.46061837 + 360.98564736629 * (jd - 2451545));
function eq2hor(ra, dec, lat, lon, jd) { const H = rad(wrap(gmst(jd) + lon - ra)), d = rad(dec), p = rad(lat); const alt = Math.asin(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H)); const az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.cos(H) * Math.sin(p)); return { alt, az: (az + 2 * Math.PI) % (2 * Math.PI) }; }
export function sunEq(jd) { const n = jd - 2451545, L = wrap(280.460 + .9856474 * n), g = rad(wrap(357.528 + .9856003 * n)); const l = rad(L + 1.915 * Math.sin(g) + .020 * Math.sin(2 * g)), e = rad(23.439 - 4e-7 * n); return { ra: wrap(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) * R2D), dec: Math.asin(Math.sin(e) * Math.sin(l)) * R2D, l }; }
const refr = a => { const h = a * R2D; return h < -1 ? a : a + rad(1.02 / Math.tan(rad(h + 10.3 / (h + 5.11))) / 60); };
export function sunPos(ms, lat, lon) { const jd = julian(ms), s = sunEq(jd), h = eq2hor(s.ra, s.dec, lat, lon, jd); return { alt: refr(h.alt), az: h.az }; }
export function moonPos(ms, lat, lon) {
  const jd = julian(ms), d = jd - 2451545, L = rad(wrap(218.316 + 13.176396 * d)), M = rad(wrap(134.963 + 13.064993 * d)), F = rad(wrap(93.272 + 13.229350 * d)), D = rad(wrap(297.850 + 12.190749 * d)), Ms = rad(wrap(357.529 + .98560028 * d));
  const l = L + rad(6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + .658 * Math.sin(2 * D) - .186 * Math.sin(Ms)), b = rad(5.128 * Math.sin(F) + .281 * Math.sin(M + F)), e = rad(23.4397);
  const ra = wrap(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) * R2D), dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)) * R2D; const h = eq2hor(ra, dec, lat, lon, jd);
  const ph = ((l - sunEq(jd).l) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); return { alt: h.alt - rad(.95) * Math.cos(h.alt), az: h.az, phase: ph, lit: (1 - Math.cos(ph)) / 2 };
}
/** 방위각(북=0, 시계방향)·고도 → 월드 방향 (x=동, y=위, z=남) */
export const dirOf = (alt, az) => [Math.cos(alt) * Math.sin(az), Math.sin(alt), -Math.cos(alt) * Math.cos(az)];
/** 일출·남중·일몰 (한국 표준시 날짜 기준, ms) */
export function sunTimes(ms, lat, lon) {
  const day = Math.floor((ms + 9 * 3600e3) / 86400e3) * 86400e3 - 9 * 3600e3, f = t => { const jd = julian(t), s = sunEq(jd); return eq2hor(s.ra, s.dec, lat, lon, jd).alt * R2D + .833; };
  let rise = null, set = null, noon = day, best = -99, p = f(day); for (let i = 1; i <= 288; i++) { const t = day + i * 300e3, v = f(t); if (v > best) { best = v; noon = t; } if (p < 0 && v >= 0) rise = t - 300e3 * v / (v - p); if (p >= 0 && v < 0) set = t - 300e3 * v / (v - p); p = v; }
  return { rise, set, noon };
}
export const kst = ms => new Date(ms + 9 * 3600e3); // getUTC* 로 한국 시각 읽기
export const hhmm = ms => { if (ms == null) return '--:--'; const d = kst(ms); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
